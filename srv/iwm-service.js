const cds = require("@sap/cds");
const { getDB } = require("../modules/iwm/config/hana");

module.exports = cds.service.impl(function () {

  this.on("READ", "Execute", async () => {
    try {
      const db = await getDB(); // connect to HANA

      return [{
        ID: "1",
        message: "Connected to DB successfully"
      }];

    } catch (err) {
      console.error("DB connection failed:", err);

      return [{
        ID: "1",
        message: "DB connection failed"
      }];
    }
  });

  //db connectivity check
   this.before("READ", "Tasks", async (req) => {
    try {
      const tx = cds.tx(req);
      await tx.run("SELECT 1 FROM DUMMY");

    } catch (err) {
      console.error("DB not connected:", err);
      req.reject(500, "Database is not connected. Please try again later.");
    }
  });

//Actual task read
  this.on("READ", "Tasks", async (req) => {

 
    if (!req.query.SELECT.limit) {
      req.query.SELECT.limit = { rows: 100, offset: 0 };
    }

    
    return await cds.tx(req).run(req.query);
  });

});
