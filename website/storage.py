
from django.conf import settings
from django.core.files.storage import FileSystemStorage


# ==========================================
# PRIVATE RESUME FILE STORAGE
# ==========================================

private_resume_storage = FileSystemStorage(
    location=settings.PRIVATE_RESUME_ROOT,
    base_url=None,
)
