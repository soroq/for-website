function json(res, statusCode, body) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

function methodNotAllowed(req, res, methods) {
  res.setHeader("Allow", methods.join(", "));
  json(res, 405, { error: `Method ${req.method} is not allowed.` });
}

function notConfigured(res, error) {
  // The control plane answered, just not with success: pass on what it said. "Not configured" is only for
  // this site's own setup.
  if (Number.isInteger(error.statusCode)) {
    const said = error.body && typeof error.body.error === "string" ? error.body.error : error.message;
    json(res, error.statusCode >= 500 ? 502 : error.statusCode, { error: said });
    return;
  }
  json(res, 500, {
    error: "Hosted operator surface is not configured yet.",
    detail: error.message,
  });
}

module.exports = {
  json,
  methodNotAllowed,
  notConfigured,
};
