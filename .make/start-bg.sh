#!/bin/bash
set -e

NAME=$1
DIR=$2
CMD=$3
PID_DIR=$4

mkdir -p "$PID_DIR"

cd "$DIR" || exit 1

LOG_FILE="../../$PID_DIR/$NAME.log"
PID_FILE="../../$PID_DIR/$NAME.pid"

# Start the command in background
eval "$CMD" > "$LOG_FILE" 2>&1 &
PID=$!

echo "$PID" > "$PID_FILE"
echo "Started $NAME (PID: $PID)"
