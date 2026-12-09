#!/usr/bin/env bash
# after-feature.sh: close the browser sessions the finished feature opened.
exec "$(dirname "$0")/pw-close" feature
