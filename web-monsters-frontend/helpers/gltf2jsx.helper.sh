#!/bin/bash

# default values for the directories
INPUT_DIRECTORY=""
ASSETS_DIRECTORY=""
MODELS_DIRECTORY=""

# parse the named parameters
while [ $# -gt 0 ]; do
  case "$1" in
    --input-dir)
      INPUT_DIRECTORY="$2"
      shift 2
      ;;
    --assets-dir)
      ASSETS_DIRECTORY="$2"
      shift 2
      ;;
    --models-dir)
      MODELS_DIRECTORY="$2"
      shift 2
      ;;
    *)
      echo "Unknown parameter: $1"
      exit 1
      ;;
  esac
done

# check if all required parameters are provided
if [ -z "$INPUT_DIRECTORY" ] || [ -z "$ASSETS_DIRECTORY" ] || [ -z "$MODELS_DIRECTORY" ]; then
  echo "Usage: $0 --input-dir <input-directory> --assets-dir <assets-directory> --models-dir <models-directory>"
  exit 1
fi

# iterate over each file in the input directory
for FILE in "$INPUT_DIRECTORY"/*; do
  # extract the filename without the path
  FILENAME=$(basename "$FILE")
  
  # execute the command with the filename
  pnpm gltfjsx "$INPUT_DIRECTORY/$FILENAME" --transform -j -M --types

  # original filename without extension
  BASENAME="${FILENAME%.glb}"

  # Capitalize the first letter
  CAPITALIZED_BASENAME="${BASENAME^}"

  # move the generated .tsx file to the assets directory
  GENERATED_TSX="${CAPITALIZED_BASENAME}.tsx"
  if [ -f "$GENERATED_TSX" ]; then
    mv "$GENERATED_TSX" "$ASSETS_DIRECTORY/"
  fi
  
  # move the generated .glb file to the models directory
  GENERATED_GLB="${BASENAME}-transformed.glb"
  if [ -f "$GENERATED_GLB" ]; then
    mv "$GENERATED_GLB" "$MODELS_DIRECTORY/"
  fi
done