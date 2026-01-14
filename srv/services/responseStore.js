const responseStore = {};

/**
 * Store full API response by referenceId
 * example: setResponse("getAllTasks", [...])
 */
const setResponse = (key, value) => {
  responseStore[key] = value;
};

/**
 * Get full response by referenceId
 * example: getResponse("getAllTasks")
 */
const getResponse = (key) => {
  return responseStore[key];
};

/**
 * Get nested value using path syntax
 * example: getAccessToken./access_token
 */
const getResponseByPath = (expression) => {
  if (!expression) return undefined;

  const [ref, path] = expression.split("./");

  let data = responseStore[ref];
  if (!data) return undefined;

  if (!path) return data;

  return path.split("/").reduce((acc, key) => acc?.[key], data);
};

/**
 * Debug helper (optional)
 */
const getAllResponses = () => responseStore;

module.exports = {
  setResponse,
  getResponse,
  getResponseByPath,
  getAllResponses
};
