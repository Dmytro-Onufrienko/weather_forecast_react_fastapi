# API contract

The endpoints the client (`client/`) expects. The reference implementation is `server-deprecated/`
(NestJS). Any new backend — FastAPI, Django, anything else — must serve exactly this.

The client reads the base URL from `VITE_BASE_URL`. Every request is sent with
`credentials: "include"`, so CORS needs `allow_credentials` and an explicit origin (not `*`).

---

## Authentication

Tokens never appear in a response body — they live in cookies. `/auth/login` and
`/auth/refresh-token` set two cookies:

| Cookie | Flags | Purpose |
|---|---|---|
| `accessToken` | httpOnly, secure, sameSite | access JWT |
| `refreshToken` | httpOnly, secure, sameSite | refresh JWT |

`/auth/logout` deletes both. (The old Nest server also set `loggedIn`, but the client never reads it.)

JWT claims: `sub` (user id), `type` (`access` / `refresh`), `exp`, `aud`, `iss`. The refresh token
also carries `jti` (uuid), stored in Redis: that is what lets logout revoke a session.
A refresh token is single-use, and the `type` claim stops it from passing as an access token.

Protected endpoints read `accessToken` from the cookie. Failure → 401.

---

## Endpoints

| Method | Path | Auth | Input | Output |
|---|---|---|---|---|
| POST | `/user` | — | `{email, password}` | 201 |
| GET | `/user` | ✓ | — | `User` |
| POST | `/auth/login` | — | `{email, password}` | **200** + cookies |
| POST | `/auth/logout` | — | `refreshToken` cookie | 200, cookies cleared |
| POST | `/auth/refresh-token` | — | `refreshToken` cookie | **200** + cookies |
| GET | `/user/cities` | ✓ | — | `City[]` |
| GET | `/cities?prefix=&limit=` | ✓ | query | `City[]` |
| POST | `/cities/add` | ✓ | `{cityId}` | 200 |
| PUT | `/cities/remove` | ✓ | `{cityId}` | 200 |
| GET | `/weather/current/{cityId}` | ✓ | — | `WeatherData` |
| GET | `/weather/hourly/{cityId}` | ✓ | — | `Forecast` |

### Details

**POST `/user`** — sign-up. `email` must be valid, `password` at least 6 characters.
Email taken → 400. The password is hashed (argon2) and never appears in a response.

**POST `/auth/login`** — status must be **200**, not 201. On failure: 401 with the text
exactly `Email or password are incorrect!` (see "Three traps" below).

**POST `/auth/refresh-token`** — status must be **200**. The client checks
`response.status === 200`, not the body. The old refresh token is revoked and a new pair issued.

**GET `/cities`** — `limit` defaults to 10. Prefix search via Open-Meteo Geocoding
(`https://geocoding-api.open-meteo.com/v1/search?name=&count=`, no key needed).
Empty `prefix` → empty array. Nothing is persisted: a city reaches the database
only once a user adds it.

Open-Meteo quirks: when nothing matches, the response has **no `results` key at all**
(not an empty array); 1-character queries return nothing.

**POST `/cities/add`** — body `{cityId}`, where `cityId` is the `geonamesId` (a number from Open-Meteo).
The city is created in the database if missing, then linked to the user through `user_city`.
Limit: 10 cities per user (the client shows `Favorites n/10` and hides the Add button at 10).

**PUT `/cities/remove`** — PUT, not DELETE. Removes only the link; the city stays.

**GET `/weather/*`** — `cityId` is the `geonamesId` here too. Data comes from OpenWeather 2.5
by lat/lon (`/data/2.5/weather` and `/data/2.5/forecast`) and is cached in Redis.

---

## Models

```
City        { id, geonamesId, name, country, countryCode,
              state, latitude, longitude, createdAt, updatedAt }
User        { id, email, cities: City[] }
WeatherData { weather, icon, temperature, feelsLike, humidity,
              pressure, wind, weatherTime }
Forecast    { weatherForecast: WeatherData[], updatedAt, city }
```

Every entity's `id` is a **UUID**. The external `geonamesId` is stored as a separate field and
is never the primary key: using someone else's id as your own is an antipattern.

`latitude` / `longitude` are numbers. `password` is never present in a response.

---

## Three traps that break the client

1. **camelCase in responses.** Python writes `snake_case`, so serialization needs an automatic
   renamer (Pydantic `alias_generator=to_camel` / a DRF camelCase renderer).

2. **The server does not send `hour`.** The client adds it itself in `parseDaylieForecast`.

3. **The login error text.** The 401 must carry exactly `Email or password are incorrect!`.
   The client compares it literally: on a match it shows the error; otherwise it assumes the
   access token expired and calls `/auth/refresh-token`. Any other text → an endless refresh loop.

The client reads the error message from both `{message}` (Nest) and `{detail}` (FastAPI) —
see `client/src/store/baseApiSlice.ts`. Django REST's `{detail}` works too.

---

## Env

```
DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_NAME
REDIS_HOST, REDIS_PORT
JWT_SECRET, JWT_AUDIENCE, JWT_ISSUER, JWT_TTL, JWT_REFRESH_TTL
OPEN_WEATHER_API_KEY
CORS_ORIGIN
```

`JWT_TTL` / `JWT_REFRESH_TTL` are in seconds.

---

## Client ids

`IUser.id` and `ICity.id` are UUID strings. A city coming out of `/cities` has no
`id` at all - it is not in the database yet - so `ICity` extends `Partial<IBaseEntity>`.

Everything the client sends or queries by uses `geonamesId`, never `id`:
`addCity`, `removeCity`, `/weather/current`, `/weather/hourly`, and the
"is this city already a favorite" comparisons.
