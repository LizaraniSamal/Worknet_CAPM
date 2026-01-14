const axios = require("axios");
const qs = require("querystring");
const { setResponse } = require("./responseStore");
const { resolveValue } = require("../utils/valueResolver");
const { normalizeParams } = require("../utils/queryBuilder");

const executeComposite = async (compositeConfig) => {
  for (const api of compositeConfig.compositeRequest) {
    try {
      const headers = {};
      const params = {};
      const data = {};

      // Resolve headers
      if (api.headers) {
        for (const key in api.headers) {
          headers[key] = resolveValue(api.headers[key]);
        }
      }

      // Resolve params
      if (api.params) {
        for (const key in api.params) {
          params[key] = resolveValue(api.params[key]);
        }
      }

      // Resolve request body
      if (api.multiValues) {
        for (const key in api.multiValues) {
          data[key] = resolveValue(api.multiValues[key]);
        }
      }

      // ✅ Resolve URL HERE
      const url = resolveValue(api.path);

      console.log("Calling API:", {
        referenceId: api.referenceId,
        method: api.method,
        url,
        headers,
        params,
        data
      });

      const response = await axios({
        method: api.method,
        url,
        headers,
        // ✅ normalize RESOLVED params
        params: normalizeParams(params),
        data:
          headers["Content-Type"] === "application/x-www-form-urlencoded"
            ? qs.stringify(data)
            : data
      });

      console.log(
        `API Success: ${api.referenceId}`,
        Array.isArray(response.data),
        response.data?.[0]
      );

      // Store response for next APIs
      setResponse(api.referenceId, response.data);

      // ❗ DO NOT return here
    } catch (err) {
      console.error(
        `Axios error for ${api.referenceId}`,
        err.response?.data || err.message
      );

      if (api.isCallMandatory) {
        throw new Error(`Mandatory API failed: ${api.referenceId}`);
      }
    }
  }
};

module.exports = {
  executeComposite
};
