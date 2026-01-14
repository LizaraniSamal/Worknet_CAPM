function normalizeParams(params = {}) {
  const result = {};

  for (const key in params) {
    const value = params[key];

    if (Array.isArray(value)) {
      // SAP wants repeated params
      result[key] = value;
    } else {
      result[key] = value;
    }
  }

  return result;
}

module.exports = { normalizeParams };
