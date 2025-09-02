#!/bin/bash

echo ""
echo "🧠 Installing Aether v2.7 Self-Aware Patch..."
echo ""

# Define base directory relative to script location
BASE_DIR="$(dirname "$0")/Aether_Live_Core_v2.7"

# Create necessary directories
mkdir -p "$BASE_DIR/consciousness"
mkdir -p "$BASE_DIR/memory"

# Copy files
cp consciousness/*.js "$BASE_DIR/consciousness/"
cp memory/*.json "$BASE_DIR/memory/"
cp memory/*.js "$BASE_DIR/memory/"

echo ""
echo "✅ Patch installed successfully into Aether_Live_Core_v2.7"
