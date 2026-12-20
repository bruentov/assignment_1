# Assignment 1 - Events JSON API (Pure Node.js)

- Student: Alizhan Rashid
- Group: SE-2535
- Student ID: 251685
- Variant: 5 (Events, /api/events)

## Run
npm install
npm start
npm run dev

## Endpoints
| Method | Path | Example |
|---|---|---|
| GET | / | `curl http://localhost:3000/` |
| GET | /api/events | `curl "http://localhost:3000/api/events?city=Astana"` |
| GET | /api/events/:id | `curl http://localhost:3000/api/events/<id>` |
| POST | /api/events | `curl -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d "{\"title\":\"Test\",\"city\":\"Astana\",\"date\":\"2026-12-30\",\"capacity\":50}"` |
| PUT | /api/events/:id | `curl -X PUT http://localhost:3000/api/events/<id> -H "Content-Type: application/json" -d "{\"title\":\"Updated\",\"city\":\"Astana\",\"date\":\"2026-12-30\",\"capacity\":70}"` |
| PATCH | /api/events/:id | `curl -X PATCH http://localhost:3000/api/events/<id> -H "Content-Type: application/json" -d "{\"capacity\":100}"` |
| DELETE | /api/events/:id | `curl -X DELETE http://localhost:3000/api/events/<id>` |

## AI Usage
Used AI to scaffold the initial Node.js modules and examples; reviewed and tested manually.
