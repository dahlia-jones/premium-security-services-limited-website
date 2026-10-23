
#!/usr/bin/env bash

# =====================================
# PSSL WEBSITE - RENDER BUILD SCRIPT
# =====================================

set -o errexit

# Install Python dependencies
python -m pip install -r requirements.txt

# Collect CSS, JavaScript, images and SVGs
python manage.py collectstatic --noinput

echo "PSSL build completed successfully."
