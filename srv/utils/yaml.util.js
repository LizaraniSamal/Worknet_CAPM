const fs = require("fs");
const yaml = require("js-yaml");

const loadYaml = (filePath) => {
  return yaml.load(fs.readFileSync(filePath, "utf8"));
};

module.exports = {
  loadYaml
};
