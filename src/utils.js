export function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders
  });
  res.end(JSON.stringify(payload));
}

export function sendError(res, statusCode, message, details) {
  const error = { status: statusCode, message };
  if (details && details.length > 0) {
    error.details = details;
  }
  sendJson(res, statusCode, { error });
}

export function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';

    req.on('data', (chunk) => {
      raw += chunk.toString('utf8');
    });

    req.on('end', () => {
      if (!raw.trim()) {
        const err = new Error('Request body is required');
        err.statusCode = 400;
        return reject(err);
      }

      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        const err = new Error('Invalid JSON');
        err.statusCode = 400;
        return reject(err);
      }

      if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
        const err = new Error('Body must be a JSON object');
        err.statusCode = 400;
        return reject(err);
      }

      resolve(parsed);
    });

    req.on('error', reject);
  });
}
