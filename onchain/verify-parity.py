"""Compare the browser model signature with the Python reference engine."""

from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
namespace = {}
exec((ROOT / "engine.py").read_text(), namespace)
exec((ROOT / "visualizer" / "scenario.py").read_text(), namespace)

browser_signature_path = Path(
    sys.argv[1] if len(sys.argv) > 1 else "/private/tmp/freedeon-browser-signature.txt"
)
browser_signature = browser_signature_path.read_text().strip()

explorer_map = {
    "VOID": "ALPHA",
    "SCOUT": "BETA",
    "KEEPER": "GAMMA",
}

signature = []
for browser_name in ("VOID", "SCOUT", "KEEPER"):
    eon = namespace["eons"][explorer_map[browser_name]]
    for origin in namespace["state_ids"]:
        for destination in namespace["state_ids"]:
            signature.append(
                "1"
                if namespace["exists_path"](
                    namespace["transitions"], origin, destination
                )
                else "0"
            )
            signature.append(
                "1"
                if namespace["can_reach"](
                    eon, namespace["transitions"], origin, destination
                )
                else "0"
            )
            signature.append(
                "1"
                if namespace["can_discover"](
                    eon, namespace["information_set"], origin, destination
                )
                else "0"
            )

reference_signature = "".join(signature)
if browser_signature != reference_signature:
    raise SystemExit("FAIL: browser model differs from Python reference")

print(
    "PASS: 147 explorer/origin/destination cases "
    "(441 boolean results) match the Python reference."
)
