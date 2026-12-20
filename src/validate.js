const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function validateEvent(body, mode = 'create') {
  const errors = [];
  const clean = {};

  const checkField = (field) => {
    if (field === 'title') {
      if (typeof body.title !== 'string' || body.title.trim().length === 0) {
        errors.push('title must be a non-empty string');
      } else {
        clean.title = body.title.trim();
      }
    }

    if (field === 'city') {
      if (typeof body.city !== 'string' || body.city.trim().length === 0) {
        errors.push('city must be a non-empty string');
      } else {
        clean.city = body.city.trim();
      }
    }

    if (field === 'date') {
      if (typeof body.date !== 'string' || !DATE_REGEX.test(body.date)) {
        errors.push('date must be in YYYY-MM-DD format');
      } else {
        clean.date = body.date;
      }
    }

    if (field === 'capacity') {
      if (typeof body.capacity !== 'number' || !Number.isInteger(body.capacity) || body.capacity <= 0) {
        errors.push('capacity must be an integer greater than 0');
      } else {
        clean.capacity = body.capacity;
      }
    }
  };

  if (mode === 'create' || mode === 'replace') {
    for (const field of ['title', 'city', 'date', 'capacity']) {
      if (!(field in body) || body[field] === undefined) {
        errors.push(`${field} is required`);
      } else {
        checkField(field);
      }
    }
  } else if (mode === 'patch') {
    const fields = ['title', 'city', 'date', 'capacity'];
    const sentFields = fields.filter((f) => f in body && body[f] !== undefined);
    if (sentFields.length === 0) {
      errors.push('at least one valid field is required for PATCH');
    }
    for (const field of sentFields) {
      checkField(field);
    }
  }

  return { errors, clean };
}
