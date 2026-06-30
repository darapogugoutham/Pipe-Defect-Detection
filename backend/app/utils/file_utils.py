from pathlib import Path
from uuid import uuid4

from fastapi import HTTPException, UploadFile, status

from app.config import get_settings

settings = get_settings()


def validate_upload(file: UploadFile) -> None:
    if file.content_type not in settings.allowed_image_types:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="Only JPG, JPEG, and PNG images are supported.",
        )


async def save_upload(file: UploadFile) -> Path:
    validate_upload(file)
    suffix = Path(file.filename or "upload.jpg").suffix.lower() or ".jpg"
    target = settings.upload_dir / f"{uuid4().hex}{suffix}"
    content = await file.read()
    max_bytes = settings.max_upload_mb * 1024 * 1024
    if len(content) > max_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Upload exceeds {settings.max_upload_mb} MB.",
        )
    target.write_bytes(content)
    return target


def storage_url(path: Path) -> str:
    storage_root = settings.storage_dir.resolve()
    relative = path.resolve().relative_to(storage_root)
    return f"/storage/{relative.as_posix()}"
