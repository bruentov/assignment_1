import crypto from 'node:crypto';
import { readAll, writeAll } from './storage.js';
import { validateEvent } from './validate.js';
import { parseBody, sendError, sendJson } from './utils.js';

export function getInfo(req, res) {
  sendJson(res, 200, {
    fullName: 'Alizhan Rashid',
    group: 'SE-2535',
    variant: 5,
    resource: 'events',
    endpoints: [
      'GET /',
      'GET /api/events',
      'GET /api/events/:id',
      'POST /api/events',
      'PUT /api/events/:id',
      'PATCH /api/events/:id',
      'DELETE /api/events/:id'
    ]
  });
}

export async function listEvents(req, res, url) {
  const items = await readAll();
  const cityFilter = url.searchParams.get('city');

  const filtered = cityFilter
    ? items.filter((item) => String(item.city).toLowerCase() === cityFilter.toLowerCase())
    : items;

  sendJson(res, 200, { count: filtered.length, data: filtered });
}

export async function getEventById(req, res, id) {
  const items = await readAll();
  const item = items.find((e) => e.id === id);

  if (!item) {
    return sendError(res, 404, 'Event not found');
  }

  sendJson(res, 200, { data: item });
}

export async function createEvent(req, res) {
  const body = await parseBody(req);
  const { errors, clean } = validateEvent(body, 'create');

  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const newItem = {
    id: crypto.randomUUID(),
    ...clean,
    createdAt: now,
    updatedAt: now
  };

  const items = await readAll();
  items.push(newItem);
  await writeAll(items);

  sendJson(res, 201, { data: newItem }, { Location: `/api/events/${newItem.id}` });
}

export async function replaceEvent(req, res, id) {
  const items = await readAll();
  const index = items.findIndex((e) => e.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Event not found');
  }

  const body = await parseBody(req);
  const { errors, clean } = validateEvent(body, 'replace');

  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const updated = {
    id: items[index].id,
    ...clean,
    createdAt: items[index].createdAt,
    updatedAt: new Date().toISOString()
  };

  items[index] = updated;
  await writeAll(items);

  sendJson(res, 200, { data: updated });
}

export async function patchEvent(req, res, id) {
  const items = await readAll();
  const index = items.findIndex((e) => e.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Event not found');
  }

  const body = await parseBody(req);
  const { errors, clean } = validateEvent(body, 'patch');

  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const updated = {
    ...items[index],
    ...clean,
    id: items[index].id,
    createdAt: items[index].createdAt,
    updatedAt: new Date().toISOString()
  };

  items[index] = updated;
  await writeAll(items);

  sendJson(res, 200, { data: updated });
}

export async function deleteEvent(req, res, id) {
  const items = await readAll();
  const index = items.findIndex((e) => e.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Event not found');
  }

  items.splice(index, 1);
  await writeAll(items);

  res.writeHead(204);
  res.end();
}
