from redis.asyncio import Redis

from src.core.config import settings

# Connects lazily on the first command, so importing this is free.
redis = Redis.from_url(settings.redis_url, decode_responses=True)
