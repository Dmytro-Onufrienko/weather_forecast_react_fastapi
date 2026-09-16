# План порту: NestJS → FastAPI

Мета — перенести бекенд, зберігши модульну архітектуру Nest і не зачепивши контракт з клієнтом.
Референс: `../server-deprecated/src`. Клієнт уже готовий і працює по контракту нижче.

Написано з розрахунку, що Python і FastAPI для вас нові, а Nest — рідний. Тому спершу
словник понять, потім архітектура, потім кроки з прикладами ідіом.

---

## Контракт (не рухаємо)

| Метод | Шлях | Вхід | Вихід |
|---|---|---|---|
| POST | `/auth/login` | `{email, password}` | 200, ставить куки |
| POST | `/auth/logout` | — | 200 |
| POST | `/auth/refresh-token` | кука `refreshToken` | 200 (саме 200, не 204) |
| GET | `/user` | — | `{id, email, cities}` |
| GET | `/user/cities` | — | `City[]` |
| GET | `/cities?prefix=` | `prefix`, `limit?` | `City[]` |
| POST | `/cities/add` | `{cityId}` | — |
| PUT | `/cities/remove` | `{cityId}` | — (саме PUT) |
| GET | `/weather/current/{cityId}` | — | `WeatherData` |
| GET | `/weather/hourly/{cityId}` | — | `{weatherForecast, updatedAt}` |

```
City        { id, geonamesId, name, country, countryCode,
              state, latitude, longitude, createdAt, updatedAt }
User        { id, email, cities }
WeatherData { weather, icon, temperature, feelsLike, humidity,
              pressure, wind, weatherTime }
```

Три речі, на яких клієнт зламається, якщо їх не дотримати:

- **camelCase у відповідях.** У Python усе пишеться `snake_case`, тож потрібен автоматичний
  перейменувач на виході (як саме — у кроці 1).
- **`hour` сервер не шле.** Клієнт додає це поле сам у `parseDaylieForecast`.
- **Текст помилки логіну.** 401 має нести рядок `Email or password are incorrect!` —
  клієнт порівнює його буквально і лише тоді не йде на refresh.

---

## Nest → FastAPI: словник

| Nest / TS | FastAPI / Python | Коментар |
|---|---|---|
| `@Controller('auth')` | `APIRouter(prefix="/auth")` | роутер підключається в `main.py` |
| `@Get('x')` | `@router.get("/x")` | |
| `@Injectable()` + конструктор | функція-провайдер + `Depends()` | DI-контейнера немає, збирання явне |
| `@Body() dto: SignInDto` | `payload: SignInRequest` | тип у сигнатурі = валідація |
| `class-validator` + `class-transformer` | Pydantic | одна бібліотека замість двох |
| DTO | Pydantic-модель (`schemas.py`) | |
| TypeORM Entity | SQLAlchemy-модель (`models.py`) | |
| `Repository<T>` | свій клас-репозиторій над `AsyncSession` | |
| TypeORM міграції | Alembic | |
| `ConfigService` | `pydantic-settings` | |
| `@UseGuards(AccessTokenGuard)` | `Depends(current_user_id)` | гард і є залежністю |
| `ExceptionFilter` | `@app.exception_handler(...)` | |
| `OnApplicationBootstrap` / `Shutdown` | `lifespan` | один асинхронний контекст на весь застосунок |
| `HttpService` (axios) | `httpx.AsyncClient` | |
| `ioredis` | `redis.asyncio` | |
| `npm run start:dev` | `make dev` | |

**Що працює так само:** `async`/`await`, промиси (тут вони звуться корутинами),
декоратори, тайпгінти. Ментальна модель ендпоінта не змінюється.

---

## Python за п'ять хвилин

Мінімум, щоб не спотикатись на синтаксисі:

- Блоки задаються **відступами**, а не фігурними дужками. Чотири пробіли, не таби.
- Метод класу першим параметром явно приймає `self` — це аналог `this`, але його
  треба писати руками: `def sign_in(self, payload):`.
- `None` замість `null`. Аналога `undefined` немає взагалі.
- Тайпгінти **не перевіряються в рантаймі** — це підказки для IDE й mypy.
  Виняток — Pydantic і FastAPI: вони читають анотації й реально валідують по них.
- Іменування: `snake_case` для змінних, функцій, полів; `PascalCase` для класів.
- Тека стає пакетом, коли в ній є файл `__init__.py` (може бути порожній).
- `Optional[X]` = `X | None`. Пишіть друге, воно сучасніше.
- Класична пастка: **мутабельне значення за замовчуванням**. `def f(items=[])` створює
  список один раз на всю програму, а не на кожен виклик. Пишуть `def f(items=None)`.
- Немає приватності. Підкреслення на початку імені (`_secret`) — лише домовленість.

Усі команди запускаються через `uv run …`, бо залежності живуть у `.venv` проєкту.
Makefile це вже загортає: `make dev`, `make migrate` і так далі.

---

## Архітектура

Модуль Nest = пакет тут. Шар контролер → сервіс → репозиторій зберігаємо.

```
src/
  __init__.py
  main.py              # create_app: lifespan, middleware, handlers, include_router
  core/
    config.py          # Settings (pydantic-settings) — замість ConfigService
    database.py        # async engine, sessionmaker, залежність get_session
    redis.py           # клієнт Redis + залежність get_redis
    security.py        # argon2 hash/verify, JWT encode/decode
    exceptions.py      # доменні помилки + їх перетворення в HTTP
  common/
    model.py           # Base + міксин id/created_at/updated_at (= BaseEntity)
    schema.py          # CamelModel — базова схема відповіді
  modules/
    auth/       router.py  service.py  schemas.py  dependencies.py  token_storage.py
    user/       router.py  service.py  repository.py  models.py  schemas.py
    cities/     router.py  service.py  repository.py  models.py  schemas.py  geocoding.py
    forecast/   router.py  service.py  schemas.py  open_weather.py  cache.py
migrations/            # Alembic
```

Правила, які тримають чистоту:

- **router** знає лише HTTP: статуси, куки, залежності. Жодного SQL і жодних правил.
- **service** знає бізнес-логіку і не знає про `Request`/`Response`. Куки ставить роутер.
- **repository** знає SQLAlchemy. Тільки він імпортує моделі таблиць.
- **зовнішні API** — по одному клієнту на провайдера (`geocoding.py`, `open_weather.py`).
  Сервіси не працюють з `httpx` напряму.
- **схеми ≠ моделі**: `models.py` — таблиці, `schemas.py` — те, що бачить клієнт.
- помилки кидаємо доменні (`InvalidCredentials`, `CityNotFound`), у HTTP їх перетворює
  один handler у `main.py`.

### Як влаштована DI

У Nest контейнер сам знаходив залежності по типах. Тут збирання явне — на кожен сервіс
пишеться маленька функція-провайдер, і саме вона підставляється в роут:

```python
# modules/user/dependencies.py
def get_user_service(session: AsyncSession = Depends(get_session)) -> UserService:
    return UserService(UserRepository(session))
```

```python
# modules/user/router.py
@router.get("")
async def get_user(
    user_id: int = Depends(current_user_id),
    service: UserService = Depends(get_user_service),
) -> UserResponse:
    return await service.get_by_id(user_id)
```

FastAPI сам розв'яже весь ланцюжок: `get_user_service` → `get_session` → сесія БД.
Це і є заміна `@Injectable()`.

Щоб не повторювати `= Depends(...)` у кожній сигнатурі, у сучасному FastAPI роблять аліаси:

```python
SessionDep = Annotated[AsyncSession, Depends(get_session)]
CurrentUserId = Annotated[int, Depends(current_user_id)]


async def get_user(user_id: CurrentUserId, service: UserServiceDep) -> UserResponse: ...
```

---

## Кроки

### 1. Фундамент

**Залежності**

```
uv add 'sqlalchemy[asyncio]' asyncpg alembic pydantic-settings pyjwt argon2-cffi redis
# лапки обов'язкові: у zsh квадратні дужки — це глоб
```

(`httpx` і `email-validator` уже приїхали з `fastapi[standard]`.)

**Конфіг** — `core/config.py`. Один клас, поля якого автоматично читаються зі змінних
оточення за іменем (регістр не важливий, тож `DB_HOST` потрапляє в `db_host`):

```python
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    db_host: str = "localhost"
    db_port: int = 5432
    ...
    jwt_ttl: int = 900

    @property
    def database_url(self) -> str:
        return f"postgresql+asyncpg://{self.db_username}:{self.db_password}@{self.db_host}:{self.db_port}/{self.db_name}"


settings = Settings()
```

Змінні вже описані в `.env.sample`; `make env` створює з нього `.env`.
Драйвер обов'язково вказується в URL — `postgresql+asyncpg://`, інакше SQLAlchemy
візьме синхронний драйвер і асинхронні виклики впадуть.

**Підключення до БД** — `core/database.py`:

```python
engine = create_async_engine(settings.database_url)
SessionFactory = async_sessionmaker(engine, expire_on_commit=False)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    async with SessionFactory() as session:
        yield session
```

`expire_on_commit=False` тут не косметика: без нього SQLAlchemy після коміту скидає
завантажені об'єкти й наступне звернення до їхніх полів піде в базу — а в асинхронному
коді це впаде з помилкою про lazy load.

`yield` замість `return` робить із функції залежність із прибиранням: усе після `yield`
виконається, коли запит завершиться. Це аналог `finally`.

**Моделі** — `common/model.py` + `models.py` у модулях:

```python
class Base(DeclarativeBase):
    pass


class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        server_default=func.now(), onupdate=func.now()
    )
```

Три таблиці, один в один зі старими сутностями:

- `user` — `id` (UUID), `email` (unique), `password`, таймстемпи.
- `city` — `id` (UUID) як власний ключ, а GeoNames id — окрема колонка
  `geonames_id BIGINT UNIQUE`. Координати — `float` (у Nest вони були рядками).
- `user_city` — зв'язка, з `UniqueConstraint("user_id", "city_id")`, щоб одне місто
  не додалося двічі.

**Міграції** — Alembic з асинхронним шаблоном (`alembic init -t async migrations`).
Уже налаштовано: `migrations/env.py` бере метадані з `src.models` і URL із `settings`,
а `sqlalchemy.url` в `alembic.ini` лишено порожнім, щоб джерело правди було одне.
Робочий цикл — `make revision m="опис"` і `make migrate`.


**Складання застосунку** — `main.py`. Довгоживучі клієнти (Redis, HTTP) створюються
один раз на старті й закриваються на зупинці — це заміна `OnApplicationBootstrap`
і `OnApplicationShutdown`:

```python
@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.redis = Redis.from_url(settings.redis_url, decode_responses=True)
    app.state.http = httpx.AsyncClient(timeout=10)
    yield
    await app.state.http.aclose()
    await app.state.redis.aclose()
```

CORS обов'язково з `allow_credentials=True`, інакше браузер не покладе куки.
Wildcard `"*"` разом із credentials не працює — тільки явний origin.

**Базова схема відповіді** — `common/schema.py`. Це те, що дає camelCase назовні:

```python
class CamelModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )
```

`alias_generator` перетворює `country_code` → `countryCode` на виході.
`from_attributes=True` дозволяє віддати схемі SQLAlchemy-об'єкт напряму, без ручного
перекладання полів — аналог `class-transformer`.

**Готово коли:** `make up && make migrate` створює три таблиці, `make dev` піднімає
сервер, `/docs` відкривається (це вбудований Swagger, безкоштовно).

---

### 2. Auth

Найтонший крок. Тут найлегше зробити «майже так само» і потім півдня ловити
нескінченний редірект на `/login`.

**Як це працює.** Пара JWT, обидва HS256 на `JWT_SECRET`, з клеймами `aud` та `iss`.
Payload access-токена — `{userId}`, refresh додатково несе `refreshTokenId` (uuid4).
Цей uuid лежить у Redis під ключем `user-{userId}`, тобто активна рівно одна сесія
на користувача.

**Хешування паролів** — `core/security.py`:

```python
hasher = PasswordHasher()  # argon2id за замовчуванням


def hash_password(raw: str) -> str:
    return hasher.hash(raw)


def verify_password(hashed: str, raw: str) -> bool:
    try:
        return hasher.verify(hashed, raw)
    except VerifyMismatchError:
        return False
```

`verify` не повертає `False`, а **кидає виняток** — це відрізняється від node-івського
`argon2`. Не забудьте перехопити, інакше замість 401 полетить 500.

**Токени** — там же:

```python
def encode_token(payload: dict, ttl: int) -> str:
    return jwt.encode(
        {
            **payload,
            "exp": datetime.now(tz=UTC) + timedelta(seconds=ttl),
            "aud": settings.jwt_audience,
            "iss": settings.jwt_issuer,
        },
        settings.jwt_secret,
        algorithm="HS256",
    )
```

На декодуванні `audience` та `issuer` передаються обов'язково, інакше PyJWT їх не звірить.
Прострочений токен кидає `ExpiredSignatureError`, будь-яка інша проблема —
`InvalidTokenError`; перший є підкласом другого, тож ловіть конкретніший першим.

**Сховище refresh-id** — `token_storage.py`, три методи поверх Redis:
`insert(user_id, token_id)`, `validate(user_id, token_id)`, `invalidate(user_id)`.
Дослівний порт `refreshTokenIds.storage.ts`.

**Ротація** на `/auth/refresh-token`: верифікувати refresh → звірити `refreshTokenId`
з тим, що в Redis → видалити старий → видати нову пару. Розбіжність або порожній
ключ = 401. Саме на цю відповідь клієнт робить `clearUser` і йде на `/login`.

**Куки** ставить роутер, не сервіс:

```python
response.set_cookie(
    "accessToken",
    tokens.access_token,
    httponly=True,
    samesite="lax",
    secure=False,
    max_age=settings.jwt_ttl,
    path="/",
)
```

У Nest стояло `secure=True, samesite="none"` — локально ця пара ламається.
Беріть `lax` без `secure`: `localhost:5173` і `localhost:8000` — це один site
(порт для SameSite не рахується), тож Lax проходить. У проді — `none` + `secure`.
Куку `loggedIn` не переносимо, клієнт її ніде не читає.

**Заміна гарда** — `dependencies.py`:

```python
async def current_user_id(
    access_token: str | None = Cookie(default=None, alias="accessToken"),
) -> int:
    if access_token is None:
        raise Unauthorized("have no token")
    return decode_access_token(access_token)["userId"]
```

`alias="accessToken"` потрібен, бо ім'я куки в camelCase, а параметра — у snake_case.

У Nest це були два окремі шматки: `AccessTokenGuard` перевіряв підпис, а декоратор
`UserIdFromCookies` **декодував токен удруге вже без перевірки**. Тут одна залежність
робить обидві справи, і верифікація не опційна.

**Готово коли:** логін кладе дві куки, `/user` без них дає 401, а повторний
`refresh-token` зі старою кукою — теж 401.

```
curl -i -c jar -X POST localhost:8000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"me@test.dev","password":"secret123"}'
```

---

### 3. User

Маленький крок з однією пасткою: без нього ви не створите жодного акаунта.

- `POST /user` — реєстрація. **Зберегти обов'язково**: у клієнта немає сторінки
  реєстрації (посилання в `LoginForm` веде на неіснуючий `/registration`), тож перший
  акаунт створюється через `/docs` або curl.
- `GET /user` → `{id, email, cities}`.
- Мігрувати нічого: користувачів у базі немає, паролі хешуються наново.

Запити в репозиторії пишуться через `select`, а не через методи репозиторію як у TypeORM:

```python
async def get_by_email(self, email: str) -> User | None:
    result = await self.session.execute(select(User).where(User.email == email))
    return result.scalar_one_or_none()
```

`scalar_one_or_none()` = `findOne`. Є ще `scalars().all()` для списку і `scalar_one()`,
який кидає виняток, якщо нічого не знайшлось.

Поле `password` **ніколи не має потрапити у відповідь**. У Nest це робилось через
`@Column({select: false})`, тут — простіше й надійніше: у схемі `UserResponse` просто
немає такого поля, а FastAPI віддає рівно те, що описано в `response_model`.

Окремо: у Nest `GET /user` насправді **ніколи не повертав міста** — запит ішов без
`relations`, і клієнт тягнув їх окремим `/user/cities`. Або заповнюйте `cities`
по-справжньому, або віддавайте порожній список, але свідомо.

**Готово коли:** створили користувача, залогінились ним, клієнт пускає на `/forecast`.

---

### 4. Cities

Тут зникає потреба в сіді: пошук іде в зовнішній геокодер, а в базі осідають лише
ті міста, які хтось реально додав.

**Open-Meteo Geocoding** — без ключа й реєстрації:

```
GET geocoding-api.open-meteo.com/v1/search?name={prefix}&count=10&language=uk
GET geocoding-api.open-meteo.com/v1/get?id={geonamesId}
```

Мапінг на модель: `id → id`, `country_code → countryCode`, `admin1 → state`,
решта збігається за назвою.

**Три перевірені особливості API**, на яких легко спіткнутись:

- Коли нічого не знайдено, у відповіді **немає ключа `results`** — не порожній масив,
  а просто `{"generationtime_ms": …}`. Читайте `data.get("results", [])`, інакше
  `KeyError` на кожному невдалому пошуку.
- Запит з одного символу теж повертає порожньо. Клієнт шле кожен дебаунснутий префікс,
  включно з першою літерою — це не помилка.
- `/get` з невідомим id віддає **400** і `{"reason": "...", "error": true}`.
  Перетворюйте на 404.

**Розподіл обов'язків:**

- `GET /cities?prefix=` — проксі на `/search`, **у базу нічого не пишемо**.
  Результат кешуємо в Redis: той самий префікс набирають постійно.
- `POST /cities/add {cityId}` — ось тут upsert міста (дані з `/get`) і рядок
  у `user_city`. Повторне додавання не має падати — у PostgreSQL це робиться одним
  запитом: `insert(...).on_conflict_do_nothing()` з `sqlalchemy.dialects.postgresql`.
- `PUT /cities/remove {cityId}` — знімає лише зв'язку, місто лишається в таблиці.

**Про роутери та шляхи.** Контракт не збігається з модулями: `/user/cities` логічно
належить містам, але починається з `/user`. Не заганяйте це в префікс силоміць —
оголосіть роутер без префікса й пропишіть повні шляхи явно, як це зроблено
в `cities.controller.ts` зі `@Controller()` без аргументу.

**Тіло запиту** — навіть на одне поле потрібна схема, «голий» параметр не підійде:

```python
class CityIdRequest(CamelModel):
    city_id: int  # завдяки alias_generator приймає cityId з клієнта
```

**Готово коли:** підказки в пошуку працюють, додане місто переживає перезавантаження.

---

### 5. Forecast

Логіка переноситься майже дослівно з `open-weather.service.ts`. Змінюється лише
адресація міста.

Старий код бив у OpenWeather параметром `id={openWeatherId}` — це legacy-механізм,
який і тягнув за собою потребу в дампі міст. Тепер є координати з геокодера:

```
GET api.openweathermap.org/data/2.5/weather?lat=&lon=&units=metric&appid=
GET api.openweathermap.org/data/2.5/forecast?lat=&lon=&units=metric&appid=
```

Формат відповіді не змінюється — зразок лежить у `../exampleApi.json`.
Перетворення в `WeatherData` дослівно повторює `formatHourlyForecast`:
`main.temp → temperature`, `main.feels_like → feelsLike`, `wind.speed → wind`,
`weather[0].main → weather`, `weather[0].icon → icon`, `dt_txt → weatherTime`.

`/weather/hourly` віддає `{weatherForecast: [...], updatedAt}` — клієнт сам ріже
масив на дні й відкидає все після четвертої доби.

**Кеш** — `cache.py`. Redis зберігає рядки, тож об'єкт треба серіалізувати:

```python
await redis.set(f"city-{city_id}", forecast.model_dump_json(), ex=settings.forecast_ttl)
```

`model_dump_json()` — це Pydantic-івський `JSON.stringify`. На читанні —
`Model.model_validate_json(raw)`. Ключ для поточної погоди має бути **інший**,
і читатись тим самим ключем, яким писався (у Nest тут була помилка, див. нижче).

**Готово коли:** картка й погодинна стрічка малюються; другий запит підряд не йде
в OpenWeather — перевірте через `make redis` і `KEYS '*'`.

---

### 6. Перемикання

- `client/.env` → `VITE_BASE_URL` на порт uvicorn (зараз там `8000`).
- Пройти клієнтом увесь шлях: логін → пошук міста → додати → погода → видалити →
  логаут → повторний вхід.
- Дочекатись протухання access-токена (`JWT_TTL`), зробити будь-який запит:
  refresh має спрацювати тихо, без викидання на `/login`.
- Зіпсувати `refreshToken` у DevTools — клієнт має коректно вийти.
- `server-deprecated/` перейменувати в `reference/` або видалити.

---

## Не переносити зі старого коду

1. **`signOut` декодує refresh без верифікації** (`auth.service.ts`) — дістає `userId`
   з непідписаного payload і гасить сесію в Redis. Підробленою кукою можна було
   розлогінити довільного користувача. Тільки `verify`, ніколи `decode`.
2. **Кеш поточної погоди не працює** (`forecast.service.ts`): читання за ключем
   `openWeatherId`, запис за `cityId`. Кожен запит ішов у OpenWeather.
3. **TTL з неіснуючої змінної**: `TREE_HOURS_IN_MILISECONDS` немає в `.env.sample`,
   на виході `NaN`. Тримайте TTL у секундах і не рахуйте його з мілісекунд.
4. **`synchronize: true`** замість міграцій — беремо Alembic з першого дня.
5. **Координати рядками** (`IsNumberString` у `CityDto`) — тільки `float`.
6. **Захардкоджені порт 3000 і CORS origin** у `main.ts` — обидва в конфіг.
