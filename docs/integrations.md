# Integrations

External integrations for AZYL. Currently: Strava. Future integrations noted.

---

## Strava

Players can optionally connect their Strava account and sync completed runs as Strava activities.

### User Flow

1. Player opens Settings → "Połącz ze Stravą"
2. App opens Strava OAuth2 authorization URL in a browser (or in-app browser)
3. Player grants permission on Strava
4. Strava redirects to app deep link with `code` parameter
5. App sends `code` to API → `POST /integrations/strava/connect`
6. API exchanges code for `access_token` + `refresh_token`, stores in `strava_connections` table
7. Player sees "Strava połączona" in settings

### OAuth2 Flow

```
GET https://www.strava.com/oauth/authorize
  ?client_id={STRAVA_CLIENT_ID}
  &redirect_uri={APP_DEEP_LINK}/strava-callback
  &response_type=code
  &scope=activity:write,read
```

Required scope: `activity:write` (to post runs). `read` is optional (for future use).

After authorization:
```
POST https://www.strava.com/oauth/token
  client_id={STRAVA_CLIENT_ID}
  client_secret={STRAVA_CLIENT_SECRET}
  code={authorization_code}
  grant_type=authorization_code
```

Response contains `access_token`, `refresh_token`, `expires_at`. Store all three.

### Posting a Run

After a mission is completed, if the player has Strava connected and the "Sync to Strava" setting is enabled:

```
POST https://www.strava.com/api/v3/activities
Authorization: Bearer {access_token}
```

Request body:

```json
{
  "name": "AZYL: Pierwsze Wyjście",
  "type": "Run",
  "sport_type": "Run",
  "start_date_local": "2026-04-08T09:30:00Z",
  "elapsed_time": 1247,
  "description": "Misja: Pierwsze Wyjście\nAZYL Audio Running Game",
  "distance": 4200,
  "trainer": false,
  "commute": false
}
```

| Field | Source |
|---|---|
| `name` | `"AZYL: {mission.title}"` |
| `start_date_local` | `run.started_at` (ISO 8601) |
| `elapsed_time` | `run.elapsed_seconds` |
| `distance` | `run.distance_m` (0 if GPS unavailable) |

**GPS-less runs:** If the player ran without GPS permissions, `distance` is 0. Strava accepts this — the activity will show duration but no distance or map. This is acceptable behavior.

**GPS runs (v2):** If GPS track is available (`run.gps_track` as array of lat/lon/timestamp), post as a GPX file instead of a simple activity. This shows the route on Strava's map.

```
POST https://www.strava.com/api/v3/uploads
Content-Type: multipart/form-data

file: {gpx_file}
data_type: gpx
name: "AZYL: {mission.title}"
description: "..."
```

### Token Refresh

Strava access tokens expire every 6 hours. Refresh before posting if `expires_at < now() + 300` (5-minute buffer):

```
POST https://www.strava.com/oauth/token
  client_id={STRAVA_CLIENT_ID}
  client_secret={STRAVA_CLIENT_SECRET}
  refresh_token={stored_refresh_token}
  grant_type=refresh_token
```

Store the new `access_token`, `refresh_token`, and `expires_at`.

### Offline Sync Queue

If the app is offline when a mission completes, the Strava sync is queued. On next connectivity:

1. `POST /runs` → server syncs AZYL world state first
2. Server checks `strava_connections` for the user
3. If connected and sync enabled: post to Strava
4. If Strava post fails: log error, retry once after 10 minutes. If second attempt fails: mark as `sync_failed`, notify user in app.

### Database

```sql
-- strava_connections table
id            uuid primary key
user_id       uuid references users(id)
access_token  text not null
refresh_token text not null
expires_at    timestamptz not null
scope         text not null
created_at    timestamptz default now()
updated_at    timestamptz default now()
```

### Environment Variables

```
STRAVA_CLIENT_ID=
STRAVA_CLIENT_SECRET=
STRAVA_REDIRECT_URI=azyl://strava-callback
```

### Disconnecting Strava

```
DELETE /integrations/strava
```

Deletes the `strava_connections` row. Does not revoke the Strava token server-side (Strava allows users to revoke from their own settings). Optionally call `POST https://www.strava.com/oauth/deauthorize` to fully revoke.

---

## Future Integrations (Not Specced)

These are noted for awareness, not implementation.

| Integration | Notes |
|---|---|
| Apple Health | iOS only. Write workouts via HealthKit. Requires `expo-health` or native module. |
| Google Fit | Android. Write activities via Fitness API. |
| Garmin Connect | Requires Garmin Connect IQ SDK or FIT file upload. Complex — defer. |
| Polar / Suunto | Similar to Garmin. Defer. |

For any future integration: follow the same pattern as Strava — OAuth in settings, queue sync after mission complete, graceful failure handling.
