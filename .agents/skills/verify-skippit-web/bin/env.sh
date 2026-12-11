# env.sh: the run's values for recipes and helpers, read from .cache/runs/<run id>/stack.env, which launch.sh writes:
# WEB (the frontend), API (the backend, for /api and /authentication), PAGE_API (the origin through which a page in the
# browser calls the backend: WEB on next dev, API on the production build), MAIL (Mailpit's UI and API), MEDIA (uploaded
# media), PASSWORD (every account the helpers create). Sourced by bin/verify before each recipe and by every helper.
: "${VERIFY_SKILL:=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
: "${VERIFY_RUN_ID:=$(cat "$VERIFY_SKILL/.cache/run-id" 2> /dev/null || echo none)}"
VERIFY_RUN_DIR=$VERIFY_SKILL/.cache/runs/$VERIFY_RUN_ID
if [[ -f $VERIFY_RUN_DIR/stack.env ]]; then
  source "$VERIFY_RUN_DIR/stack.env"
  WEB=$SKIPPIT_WEB_URL
  API=$BACKEND_SKIPPIT_API_URL
  PAGE_API=$API
  [[ $(cat "$VERIFY_RUN_DIR/app-mode") == build ]] || PAGE_API=$WEB
  MAIL=$BACKEND_SKIPPIT_MAIL_UI_URL
  MEDIA=$BACKEND_SKIPPIT_MEDIA_URL
fi
PASSWORD=Verify-Pass-1234
export VERIFY_SKILL VERIFY_RUN_ID VERIFY_RUN_DIR PASSWORD WEB API PAGE_API MAIL MEDIA
