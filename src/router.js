import {
  createEvent,
  deleteEvent,
  getEventById,
  getInfo,
  listEvents,
  patchEvent,
  replaceEvent
} from './handlers.js';
import { sendError } from './utils.js';

export async function handleRoute(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method;

  if (pathname === '/') {
    if (method === 'GET') return getInfo(req, res);
    res.setHeader('Allow', 'GET');
    return sendError(res, 405, 'Method not allowed');
  }

  if (pathname === '/api/events') {
    if (method === 'GET') return listEvents(req, res, url);
    if (method === 'POST') return createEvent(req, res);
    res.setHeader('Allow', 'GET, POST');
    return sendError(res, 405, 'Method not allowed');
  }

  const match = pathname.match(/^\/api\/events\/([^/]+)$/);
  if (match) {
    const id = match[1];
    if (method === 'GET') return getEventById(req, res, id);
    if (method === 'PUT') return replaceEvent(req, res, id);
    if (method === 'PATCH') return patchEvent(req, res, id);
    if (method === 'DELETE') return deleteEvent(req, res, id);
    res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
    return sendError(res, 405, 'Method not allowed');
  }

  return sendError(res, 404, 'Not found');
}
