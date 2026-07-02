#!/bin/bash
# start-visualizer.sh
# Arranca el servidor HTTP para el Visualizer de Freedeon
# Uso: ./scripts/start-visualizer.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VISUALIZER_DIR="$SCRIPT_DIR/../visualizer"

echo "Freedeon Visualizer"
echo "-------------------"
echo "Directorio: $VISUALIZER_DIR"
echo "URL:        http://localhost:8000/"
echo ""
echo "IMPORTANTE: usa Cmd+Shift+R (hard refresh) si los cambios"
echo "en scenario.py o engine.py no se reflejan."
echo ""
echo "Ctrl+C para parar el servidor."
echo ""

cd "$VISUALIZER_DIR" && python3 -m http.server 8000
