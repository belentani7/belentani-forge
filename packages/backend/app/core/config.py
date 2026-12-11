"""
Configuration management for BELENTANI Backend.
All secrets via environment variables. No hardcoded values.
"""

from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional


class Settings(BaseSettings):
    # Application
    PROJECT_NAME: str = "BELENTANI Backend API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    ENVIRONMENT: str = "development"  # development, staging, production

    # Database
    DATABASE_URL: str = "postgresql+asyncpg://belentani:belentani@localhost:5432/belentani_db"
    DATABASE_POOL_SIZE: int = 10
    DATABASE_MAX_OVERFLOW: int = 20

    # Security
    SECRET_KEY: str = "CHANGE_ME_IN_PRODUCTION_USE_KEYROTOR"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # CORS
    CORS_ORIGINS: list[str] = ["http://localhost:3000", "http://localhost:5173", "https://belentani.es"]

    # MCP Server
    MCP_SERVER_NAME: str = "belentani-university"
    MCP_TRANSPORT: str = "stdio"  # stdio, sse

    # RAG / Embeddings
    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"  # Local sentence-transformers model
    EMBEDDING_DIM: int = 384
    VECTOR_SIMILARITY_THRESHOLD: float = 0.75
    MAX_RAG_RESULTS: int = 5

    # Offline-first: no external CDN, all assets local
    OFFLINE_MODE: bool = True
    ASSETS_BASE_URL: str = "/assets"

    # Rate limiting
    RATE_LIMIT_REQUESTS: int = 100
    RATE_LIMIT_WINDOW: int = 60  # seconds

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()