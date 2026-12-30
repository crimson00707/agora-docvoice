#!/usr/bin/env bash
set -euo pipefail
node --test tools/weights.test.mjs
for suite in snapshot local dialogue evidence recovery style preview cloud p0 actions; do
  bun "server/verify-$suite.mts"
done
node_modules/.bin/vitest run --environment happy-dom --exclude ".agent/**" widget/src
