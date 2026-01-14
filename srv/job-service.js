const cds = require("@sap/cds");
const path = require("path");
const { loadYaml } = require("./utils/yaml.util");
const { executeComposite } = require("./services/compositeExecutor");
const { mapTableRows } = require("./services/dbMapper");

module.exports = cds.service.impl(async function () {
  const db = cds.db;

  this.on("runJob", async (req) => {
    const { jobName } = req.data;

    // respond immediately (CAP-style)
    setImmediate(async () => {
      try {
        // 1. load job config
        const systemJobConfig = loadYaml(
          path.join(__dirname, "../applicationConfig/systemJobConfig.yml")
        );

        const jobConfig = systemJobConfig[jobName];
        if (!jobConfig) throw new Error("Job not found");

        // 2. composite execution
        const compositeConfig = loadYaml(
          path.join(
            __dirname,
            `../composite/${jobConfig.compositeApiName}.yml`
          )
        );

        await executeComposite(compositeConfig);

        // 3. DB mapping
        const dbConfig = loadYaml(
          path.join(
            __dirname,
            `../dbStructureConfig/${jobConfig.dbStructureFileName}.yml`
          )
        );

        for (const tableName in dbConfig) {
          const rows = mapTableRows(tableName, dbConfig[tableName]);
          if (rows.length) {
            await db.run(INSERT.into(`db.${tableName}`).entries(rows));
          }
        }

        console.log(`Job ${jobName} completed successfully`);
      } catch (err) {
        console.error(`Job ${jobName} failed`, err.message);
      }
    });

    return `Job ${jobName} accepted`;
  });
});
