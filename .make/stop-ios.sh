#!/bin/bash

PID_DIR=$1
PID_FILE="$PID_DIR/ios.pid"

if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if kill -0 "$PID" 2>/dev/null; then
        echo "Stopping iOS build process (PID: $PID)..."
        kill "$PID" 2>/dev/null || true
    fi
    rm -f "$PID_FILE"
fi

# Shut down the booted simulator if any
if command -v xcrun >/dev/null 2>&1; then
    echo "Shutting down iOS simulator..."
    xcrun simctl shutdown booted 2>/dev/null || true
fi
