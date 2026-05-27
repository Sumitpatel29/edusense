# TODO - EduSense Django Fix + Setup Docs

- [x] Fix `manage.py` to use correct `DJANGO_SETTINGS_MODULE` (EduSense.settings)
- [x] Fix `EduSense/urls.py` to include Auth routes (replace missing `api.urls`)
- [x] Fix `REST_FRAMEWORK` authentication class import path in `settings.py` (Auth.authentication)
- [x] Hardcode secret keys + DB settings in `EduSense/settings.py` for now (no env vars)
- [x] Create `README.md` with full setup steps + commands (venv, install, MySQL create DB/user, migrations, runserver)
- [x] (Post-check) Run migrations to confirm project boots

- [x] Update `README.md` to describe full lifecycle: create Django project → create Auth app → configure settings/urls → MySQL setup → migrations → runserver → auth endpoint tests (cookies) → frontend integration (CORS + base URLs)


