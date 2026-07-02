# API Design Notes

## Style

- REST for MVP
- JSON request/response payloads
- `zod` validation at the route edge
- Cursor-based pagination for feed-style endpoints
- DTO responses rather than raw ORM records

## Authenticated resources

- `/api/me`
- `/api/profile/me`
- `/api/resumes`
- `/api/scans`
- `/api/recommendations`
- `/api/applications`
- `/api/dashboard`
- `/api/goals/current`
- `/api/events`

## Public resources

- `/api/public/profiles/:slug`

## Important behaviors

- `POST /api/scans` should enqueue work and return `202 Accepted`
- `POST /api/resumes/upload-url` should return signed upload metadata only
- `GET /api/recommendations` should support filter and sort query params
- `POST /api/jobs/:id/feedback` should become the primary signal for tuning ranking quality
- `POST /api/events` should be fire-and-forget with sampling/rate limiting if volume grows

## Rate limiting priorities

1. Auth endpoints
2. Public profile reads
3. Resume upload URL generation
4. Scan creation
5. Event ingestion
