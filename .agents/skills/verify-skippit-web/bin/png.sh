#!/usr/bin/env bash
# png.sh <name> <rrggbb>: print the path of a 64x64 solid-colour PNG, .cache/fixtures/<name>.png, made on first use.
# Example: png.sh wizard-licence-photo 2f6f9f
set -euo pipefail
: "${VERIFY_SKILL:=$(cd "$(dirname "$0")/.." && pwd)}"
name=${1:?usage: png.sh <name> <rrggbb>} rgb=${2:?usage: png.sh <name> <rrggbb>}
fixtures=$VERIFY_SKILL/.cache/fixtures
file=$fixtures/$name.png
mkdir -p "$fixtures"
if [[ ! -s $file ]]; then
  temporary=$(mktemp "$fixtures/.png.XXXXXX")
  python3 -I - "$temporary" "$rgb" << 'PYTHON'
import struct, sys, zlib
path, rgb = sys.argv[1], bytes.fromhex(sys.argv[2])
size = 64
def chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data) & 0xffffffff)
rows = b''.join(b'\x00' + rgb * size for _ in range(size))
with open(path, 'wb') as out:
    out.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0))
              + chunk(b'IDAT', zlib.compress(rows)) + chunk(b'IEND', b''))
PYTHON
  mv "$temporary" "$file"
fi
echo "$file"
