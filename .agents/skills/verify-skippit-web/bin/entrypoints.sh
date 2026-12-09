#!/usr/bin/env bash
# entrypoints.sh: print every screen as <path><TAB><file>: each page of the Next.js pages router (src/pages), with its
# dynamic segments in brackets (/profiles/[id], /messages/[[...id]]). The backend's /api routes belong to skippit-backend.
set -euo pipefail
cd "$(dirname "$0")/../../../.."
find src/pages -name '*.tsx' ! -name '_*.tsx' | sort | while IFS= read -r file; do
  route=${file#src/pages}
  route=${route%.tsx}
  route=${route%/index}
  printf '%s\t%s\n' "${route:-/}" "$file"
done
