#!/usr/bin/env bash
set -euo pipefail
for suite in snapshot local dialogue evidence recovery style; do
  bun "server/verify-$suite.mts"
done
node_modules/.bin/vitest run --environment happy-dom widget/src
