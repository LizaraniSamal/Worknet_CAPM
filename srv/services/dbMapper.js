const { getResponse } = require("./responseStore");

const { resolveValue } = require("../utils/valueResolver");

const SYSTEM_USER = "SYSTEM";

function resolveColumnValue(mapping, item) {

  // System user
  if (mapping === "_name") {
    return SYSTEM_USER;
  }

  // Static or @(...) values
  if (mapping.startsWith("@(")) {
    return resolveValue(mapping);
  }

  // OR condition a||b
  if (mapping.includes("||")) {
    const parts = mapping.split("||");
    for (const part of parts) {
      const val = resolveColumnValue(part, item);
      if (val !== undefined && val !== null) {
        return val;
      }
    }
    return null;
  }

  // API mapping getAllTasks./field/subfield
  if (mapping.includes("./")) {
    const path = mapping.split("./")[1];
    return path.split("/").reduce((acc, key) => acc?.[key], item);
  }

  return null;
}

const mapTableRows = (tableName, tableConfig) => {
  // Example mapping value: getAllTasks./id
  const firstMapping = Object.values(tableConfig)[0];
  const sourceRef = firstMapping.split("./")[0];

  const sourceData = getResponse(sourceRef);

  // 🔥 SAP returns ARRAY directly
  if (!Array.isArray(sourceData)) {
    console.log(`No array data found for ${sourceRef}`);
    return [];
  }

  const rows = [];

  for (const item of sourceData) {

    // ===== ATTRIBUTES TABLE (array flattening) =====
    if (tableName === "CW_ITM_WN_TASK_ATTRIBUTES") {
      const attributes = item.attributes || [];
      for (const attr of attributes) {
        const row = {};
        for (const col in tableConfig) {
          const mapping = tableConfig[col];
          row[col] = resolveColumnValue(
            mapping,
            { ...item, attributes: attr }
          );
        }
        rows.push(row);
      }
      continue;
    }

    // ===== OWNERS TABLE (arrays) =====
    if (tableName === "CW_ITM_WN_TASK_OWNERS") {
      const owners = [
        ...(item.recipientUsers || []),
        ...(item.recipientGroups || [])
      ];

      for (const owner of owners) {
        const row = {};
        for (const col in tableConfig) {
          if (col === "OWNER_ID") {
            row[col] = owner;
          } else {
            row[col] = resolveColumnValue(tableConfig[col], item);
          }
        }
        rows.push(row);
      }
      continue;
    }

    // ===== NORMAL TABLES (TASKS / PROCESS) =====
    const row = {};
    for (const col in tableConfig) {
      row[col] = resolveColumnValue(tableConfig[col], item);
    }
    rows.push(row);
  }

  return rows;
};

module.exports = {
  mapTableRows
};
