#!/bin/bash
set -e

DIR=$1
PID_DIR=$2

LOG_FILE="../../$PID_DIR/ios.log"
PID_FILE="../../$PID_DIR/ios.pid"

cd "$DIR" || exit 1

# Wait a moment for Metro to be ready
sleep 3

echo "Launching iOS simulator..."
# Launch in background so make doesn't block indefinitely
pnpm ios > "$LOG_FILE" 2>&1 &
PID=$!

echo "$PID" > "$PID_FILE"
echo "Started iOS build (PID: $PID)"
