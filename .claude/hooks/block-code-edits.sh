#!/bin/bash
# Blocks Claude from editing site code. Mack writes 100% of it.
# Claude Code sends the tool call as JSON on stdin; exit 2 = block.

file=$(jq -r '.tool_input.file_path // .tool_input.notebook_path // empty')

case "$file" in
    *.html|*.css|*.js|*.py)
        echo "Blocked: Mack writes all site code. Teach him instead of editing $file." >&2
        exit 2
        ;;
esac

exit 0
