#!/bin/bash
# commit-hypothesis.sh
# Genera un commit estandarizado ligado a una hipótesis activa
# Uso: ./scripts/commit-hypothesis.sh H001 "reduce layout shift on EON change"

HYPOTHESIS=${1:-"H001"}
DESCRIPTION=${2:-"intervention"}

if [ -z "$2" ]; then
  echo "Uso: $0 <hypothesis> <descripción>"
  echo "Ejemplo: $0 H001 'remove node animation on EON change'"
  exit 1
fi

cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "Estado del repositorio:"
git status --short
echo ""

COMMIT_MSG="${HYPOTHESIS}: ${DESCRIPTION}

Hypothesis: ${HYPOTHESIS} — Invariant Territory
Distinction: Territory ↔ Observer
Transition: Operational → Perceivable
"

echo "Mensaje de commit:"
echo "---"
echo "$COMMIT_MSG"
echo "---"
echo ""
read -p "¿Confirmar commit? (s/n): " CONFIRM

if [ "$CONFIRM" = "s" ] || [ "$CONFIRM" = "S" ]; then
  git add -A
  git commit -m "$COMMIT_MSG"
  echo "Commit realizado."
else
  echo "Cancelado."
fi
