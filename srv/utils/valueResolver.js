const { getResponseByPath } = require("../services/responseStore");

const resolveValue = (value) => {
  if (value === undefined || value === null) return value;

  if (typeof value !== "string") return value;

  let resolved = value;

  // 1️⃣ Resolve embedded ENV vars → ${VAR}
  resolved = resolved.replace(/\$\{([^}]+)\}/g, (_, envKey) => {
    return process.env[envKey];
  });

  // 2️⃣ Resolve embedded response refs → @(getAccessToken./access_token)
  resolved = resolved.replace(/@\(([^)]+)\)/g, (_, expr) => {
    return getResponseByPath(expr);
  });

  // 3️⃣ Convert literals
  if (resolved === "true") return true;
  if (resolved === "false") return false;
  if (!isNaN(resolved)) return Number(resolved);

  return resolved;
};

module.exports = { resolveValue };
