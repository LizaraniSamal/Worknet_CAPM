const cds = require("@sap/cds");
const db = require("../config/hana");
module.exports = cds.service.impl(function () {

  // This runs WHENEVER /Tasks endpoint is called
  this.on("READ", "Tasks", async (req) => {
    console.log("👉 /Tasks endpoint was called");
    const result = "Hii";

    return result;
  });

});
