const cds = require("@sap/cds");
async function getDB(){
    const db = await cds.connect.to("db");
    return db;
}
module.exports={getDB};