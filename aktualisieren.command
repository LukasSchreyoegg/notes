#!/bin/bash
# Doppelklick: kopiert den aktuellen Stand von "Physik Notes Student" in dieses Repo.
# Danach in GitHub Desktop committen und pushen – die Seite baut sich automatisch neu.
QUELLE="$HOME/Desktop/Physik/Physik Notes Student/"
ZIEL="$(cd "$(dirname "$0")" && pwd)/content/"
rsync -a --delete --exclude ".obsidian" --exclude ".DS_Store" --exclude "index.md" "$QUELLE" "$ZIEL"
echo "Fertig: Notes nach content/ kopiert. Jetzt in GitHub Desktop committen und pushen."
