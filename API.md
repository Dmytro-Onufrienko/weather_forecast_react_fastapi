# API contract

Опис ендпоінтів, які очікує клієнт (`client/`). Референсна реалізація — `server-deprecated/`
(NestJS). Будь-який новий бекенд (FastAPI, Django, що завгодно) має віддавати рівно це.

Base URL клієнт бере з `VITE_BASE_URL`. Усі запити йдуть з `credentials: "include"`,
тож CORS має бути з `allow_credentials` і конкретним origin (не `*`).

---

## Автентифікація

Токенів у тілі відповіді немає — вони в куках. `/auth/login` і `/auth/refresh-token`
виставляють три куки:

| Кука | Прапорці | Призначення |
|---|---|---|
| `accessToken` | httpOnly, secure, sameSite | JWT доступу |
| `refreshToken` | httpOnly, secure, sameSite | JWT оновлення |
| `loggedIn` | **не** httpOnly | прапорець для клієнта, `true` / `false` |

`/auth/logout` виставляє ті самі куки порожніми і `loggedIn=false`.

JWT payload: `userId`, `exp`, `aud`, `iss`. У refresh-токені додатково `refreshTokenId` (uuid),
який зберігається в Redis — це дозволяє інвалідувати сесію на логауті.

Захищені ендпоінти читають `accessToken` з куки. Помилка — 401.

---

## Ендпоінти

| Метод | Шлях | Auth | Вхід | Вихід |
|---|---|---|---|---|
| POST | `/user` | — | `{email, password}` | 201 |
| GET | `/user` | ✓ | — | `User` |
| POST | `/auth/login` | — | `{email, password}` | **200** + куки |
| POST | `/auth/logout` | — | кука `refreshToken` | 200 + порожні куки |
| POST | `/auth/refresh-token` | — | кука `refreshToken` | **200** + куки |
| GET | `/user/cities` | ✓ | — | `City[]` |
| GET | `/cities?prefix=&limit=` | ✓ | query | `City[]` |
| POST | `/cities/add` | ✓ | `{cityId}` | 200 |
| PUT | `/cities/remove` | ✓ | `{cityId}` | 200 |
| GET | `/weather/current/{cityId}` | ✓ | — | `WeatherData` |
| GET | `/weather/hourly/{cityId}` | ✓ | — | `Forecast` |

### Деталі

**POST `/user`** — реєстрація. `email` валідний, `password` мінімум 6 символів.
Email зайнятий → 400. Пароль хешується (argon2), у відповідь ніколи не потрапляє.

**POST `/auth/login`** — статус саме **200**, не 201. При невдачі 401 з текстом
рівно `Email or password are incorrect!` (див. «Три пастки» нижче).

**POST `/auth/refresh-token`** — статус саме **200**. Клієнт перевіряє
`response.status === 200`, а не тіло. Старий `refreshTokenId` інвалідується,
видається нова пара.

**GET `/cities`** — `limit` за замовчуванням 10. Пошук міст за префіксом через Open-Meteo Geocoding
(`https://geocoding-api.open-meteo.com/v1/search?name=&count=`, ключ не потрібен).
Порожній `prefix` → порожній масив. Відповідь не персиститься — у базу місто
потрапляє лише коли користувач його додав.

Особливості Open-Meteo: коли нічого не знайдено, ключа `results` у відповіді **немає
взагалі** (не порожній масив); запити з 1 символу нічого не повертають.

**POST `/cities/add`** — тіло `{cityId}`, де `cityId` — це `geonamesId` (число з Open-Meteo).
Місто створюється в базі, якщо його там ще немає, і лінкується до користувача
через `user_city`. Ліміт — 10 міст на користувача (клієнт показує `Favorites n/10` і ховає кнопку Add на 10).

**PUT `/cities/remove`** — саме PUT, не DELETE. Прибирає лише зв'язок, місто лишається.

**GET `/weather/*`** — `cityId` тут теж `geonamesId`. Дані з OpenWeather 2.5 по lat/lon
(`/data/2.5/weather` і `/data/2.5/forecast`), результат кешується в Redis.

---

## Моделі

```
City        { id, geonamesId, name, country, countryCode,
              state, latitude, longitude, createdAt, updatedAt }
User        { id, email, cities: City[] }
WeatherData { weather, icon, temperature, feelsLike, humidity,
              pressure, wind, weatherTime }
Forecast    { weatherForecast: WeatherData[], updatedAt, city }
```

`id` усіх сутностей — **UUID**. Зовнішній `geonamesId` зберігається окремим полем і
ніколи не є первинним ключем: використовувати чужий id як свій — антипатерн.

`latitude` / `longitude` — числа. `password` у відповідях відсутній завжди.

---

## Три пастки, на яких клієнт ламається

1. **camelCase у відповідях.** Python пише `snake_case` — потрібен автоматичний
   перейменувач на серіалізації (Pydantic `alias_generator=to_camel` /
   DRF-серіалізатор з camelCase-рендерером).

2. **Поле `hour` сервер не шле.** Клієнт додає його сам у `parseDaylieForecast`.

3. **Текст помилки логіну.** 401 має нести рядок рівно `Email or password are incorrect!`.
   Клієнт порівнює його буквально: якщо збігся — показує помилку, якщо ні — вважає,
   що протух access-токен, і йде на `/auth/refresh-token`. Інший текст → нескінченний
   цикл рефрешу.

Клієнт читає повідомлення про помилку і з `{message}` (Nest), і з `{detail}` (FastAPI) —
див. `client/src/store/baseApiSlice.ts`. Django REST з `{detail}` теж підходить.

---

## Env

```
DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_NAME
REDIS_HOST, REDIS_PORT
JWT_SECRET, JWT_AUDIENCE, JWT_ISSUER, JWT_TTL, JWT_REFRESH_TTL
OPEN_WEATHER_API_KEY
CORS_ORIGINS
```

`JWT_TTL` / `JWT_REFRESH_TTL` — у секундах.

---

## Що на клієнті ще не приведено до UUID

Було вирішено після того, як клієнт уже написали, тож лишилось:

- `IUser.id` і `ICity.id` — досі `number`, мають стати `string`
- `citiesApi`: `addCity` шле `city.id`, має слати `city.geonamesId`
- `CurrentWeatherCard` / `HourlyWeather` — запитувати по `geonamesId`
- `AddCityButton` / `CitiesRadioGroup` — порівнювати по `geonamesId`
