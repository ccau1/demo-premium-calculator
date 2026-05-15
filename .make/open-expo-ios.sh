#!/bin/bash
DIR=$1

cd "$DIR" || exit 1

# Kill any background Metro processes (not running inside Terminal.app).
# Terminal Metro is left alone so the user can press 'i' in it.
for pid in $(pgrep -f "expo start" 2>/dev/null); do
  is_terminal=false
  current_pid=$pid
  while [ "$current_pid" -ne 1 ] && [ "$current_pid" -ne 0 ]; do
    parent_pid=$(ps -o ppid= -p "$current_pid" 2>/dev/null | tr -d ' ')
    if [ -z "$parent_pid" ]; then
      break
    fi
    parent_comm=$(ps -o comm= -p "$parent_pid" 2>/dev/null)
    if echo "$parent_comm" | grep -q "Terminal"; then
      is_terminal=true
      break
    fi
    current_pid=$parent_pid
  done

  if [ "$is_terminal" = false ]; then
    kill -9 "$pid" 2>/dev/null || true
  fi
done

# If a Terminal window is already running expo start, just remind the user.
if pgrep -f "expo start" > /dev/null 2>&1; then
  echo "Expo is already running in a Terminal window."
  echo "Press 'i' in that window to open/reopen the iOS simulator."
  exit 0
fi

osascript <<EOF
tell application "Terminal"
  activate
  if (count of windows) = 0 then
    do script "cd $(pwd) && npx expo start --ios"
  else
    do script "cd $(pwd) && npx expo start --ios" in front window
  end if
end tell
EOF

echo "Opened Expo iOS in a new Terminal window"
