const { forwardRaw } = require("./control-plane");
const { json, methodNotAllowed, notConfigured } = require("./http");

function queryValue(req, key) {
  const raw = req.query?.[key];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return typeof value === "string" ? value.trim() : "";
}

function requestSearch(req) {
  const parsed = new URL(req.url || "", "https://soroq.local");
  return parsed.search;
}

async function handlePatchArtifact(req, res, artifact) {
  const patchID = queryValue(req, "id");
  if (!patchID) {
    json(res, 400, { error: "patch id is required." });
    return;
  }

  const encodedPatchID = encodeURIComponent(patchID);
  const upstreamPath = `/v1/patches/${encodedPatchID}/${artifact}`;

  try {
    if (req.method === "GET") {
      await forwardRaw(res, `${upstreamPath}${requestSearch(req)}`, {
        method: "GET",
        accept: req.headers.accept,
        range: req.headers.range,
      });
      return;
    }

    methodNotAllowed(req, res, ["GET"]);
  } catch (error) {
    notConfigured(res, error);
  }
}

module.exports = {
  handlePatchArtifact,
};
