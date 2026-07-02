# TIV Checklist — H001: Invariant Territory
## Territory Invariance Visibility

Ejecutar con el Visualizer abierto en http://localhost:8000/
Cambiar el selector de Explorer entre ALPHA, BETA, GAMMA y responder cada pregunta.

---

**Fecha:**
**Intervención evaluada:**

---

### Checks internos (sin usuarios)

- [ ] **Layout invariant** — Las posiciones X/Y de todos los nodos permanecen idénticas al cambiar el Explorer
- [ ] **Topology invariant** — Las aristas entre nodos no cambian al cambiar el Explorer
- [ ] **Solo cambian estados observables** — Únicamente varían colores de nodos y valores del panel de resultados
- [ ] **Sin movimiento engañoso** — No hay ninguna animación o transición visual que sugiera que el territorio cambió

### Resultado TIV

- [ ] **TIV = PASS** (los 4 checks anteriores son true)
- [ ] **TIV = FAIL** — ¿Qué falló? _______________

---

### Si TIV = PASS: verificación externa (TSR)

Pregunta a un visitante: **"Did the territory change?"**

| Visitante | Respuesta | Notas |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |

- [ ] **TSR = PASS** — Mayoría responde "No"
- [ ] **TSR = FAIL** — Mayoría responde "Yes" o "No sé"

---

### Reducción de incertidumbre

¿Qué incertidumbre es hoy menor que esta mañana?

_______________

---

### Próxima hipótesis desbloqueada

- [ ] Sufficient evidence to open H002
- [ ] Need more interventions on H001
