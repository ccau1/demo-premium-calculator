#!/bin/bash

NAME=$1
PID_DIR=$2

PID_FILE="$PID_DIR/$NAME.pid"

if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if kill -0 "$PID" 2>/dev/null; then
        echo "Stopping $NAME (PID: $PID)..."
        # Kill child processes first, then the main process
        pkill -P "$PID" 2>/dev/null || true
        kill "$PID" 2>/dev/null || true
    else
        echo "$NAME is not running (stale PID file)"
    fi
    rm -f "$PID_FILE"
else
    echo "$NAME is not running"
fi
