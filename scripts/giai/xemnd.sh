#!/bin/bash
# Xem mọi hình của các mã: scripts/giai/xemnd.sh 10-15 10-16 → /tmp/xemnd.png
cd "$(dirname "$0")/../.." || exit 1
: > /tmp/xemnd.txt; for m in "$@"; do grep -E '^V |\|\| ' "scripts/giai/noi-dung/$m.txt" | sed -E 's/^V //; s/^.* \|\| //' >> /tmp/xemnd.txt; done
node scripts/giai/xem.mjs /tmp/xemnd.txt /tmp/xemnd.html 5 && python3 /tmp/chup.py /tmp/xemnd.html /tmp/xemnd.png 2400
