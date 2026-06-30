from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "PipeVision AI"
    database_url: str = "sqlite:///./pipevision.sqlite3"
    storage_dir: Path = Path("app/storage")
    allowed_image_types: set[str] = {"image/jpeg", "image/png"}
    max_upload_mb: int = 12

    @property
    def upload_dir(self) -> Path:
        return self.storage_dir / "uploads"

    @property
    def output_dir(self) -> Path:
        return self.storage_dir / "outputs"


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    settings.output_dir.mkdir(parents=True, exist_ok=True)
    return settings
