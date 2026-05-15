#!/bin/bash
PORT=$1
if command -v lsof >/dev/null 2>&1; then
  PID=$(lsof -ti tcp:$PORT 2>/dev/null)
  if [ -n "$PID" ]; then
    echo "Killing process on port $PORT (PID: $PID)..."
    kill -9 $PID 2>/dev/null || true
  fi
fi
