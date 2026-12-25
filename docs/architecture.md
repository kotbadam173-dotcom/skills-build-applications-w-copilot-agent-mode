# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

- Presentation tier decision: React + React Router (`HashRouter`) SPA in `octofit-tracker/frontend` using a shared `src/api/client.ts` fetch client and route views (`Activities`, `Teams`, `Leaderboard`, `Workouts`) with loading (`role="status"`), empty, and error (`role="alert"`) states.
- Logic tier decision: Express REST API in `octofit-tracker/backend` mounted at `/api` with thin route handlers in `src/routes/api.ts`, domain logic and validation in `src/services/octofitService.ts`, and HTTP status codes (`400`, `404`, `409`).
- Data tier decision: MongoDB with Mongoose schemas (`User`, `Team`, `Activity`, `Workout`) enforcing required fields, unique `email` and `Team.name` indexes, `ObjectId` references, and an idempotent `seed()` script in `src/scripts/seed.ts`.
- Activity tracking approach: `GET /api/activities` lists activities with populated user and team fields sorted newest-first; `POST /api/activities` validates `type`, `user`, `team`, `minutes > 0`, and `points >= 0`, verifies referenced records exist, and persists new activities.
- Team management approach: `GET /api/teams` returns teams with member references; `POST /api/teams` validates `name` and `mascot`, rejects duplicate team names with `409`, and initializes `members` as an array.
- Leaderboard approach: `GET /api/leaderboard` aggregates `Activity` points by `team`, joins `Team` metadata (`name`, `mascot`), includes teams with zero points, and sorts descending by `totalPoints`.
- Workout suggestions approach: `GET /api/workouts/suggestions/:userEmail` resolves the user by email (`404` if not found), considers their `fitnessGoal` and logged activities, and returns ranked `Workout` suggestions.

## Test plan

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend` (verifies Mongoose schema validation and idempotent `seed()` against MongoDB).
- API command: `npm run test:api --prefix octofit-tracker/backend` (verifies `/api` endpoints, validation errors, leaderboard aggregation, and workout suggestions).
- Frontend command: `npm test --prefix octofit-tracker/frontend` (verifies navigation, data rendering, creation flows, and loading/empty/error states).
- Backend build command: `npm run build --prefix octofit-tracker/backend` (verifies TypeScript compilation via `tsc --noEmit`).
- Frontend build command: `npm run build --prefix octofit-tracker/frontend` (verifies TypeScript compilation and Vite production bundle).
