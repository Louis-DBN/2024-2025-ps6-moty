# Maquette (Matrio)

Static HTML/CSS UI mockup built with [Matrio](https://github.com/HouriRuben/Matrio).

## Prerequisites

- **Python 3.9+** (`python --version`) and **pip** (`pip --version`)

## Setup

1. Make sure the `Matrio` submodule is initialized (from the repository root):

   ```bash
   git submodule update --init --recursive
   ```

2. From the `maquette/` directory, install Matrio's Python dependencies:

   ```bash
   pip install -r Matrio/requirements.txt
   ```

   > If you get an `externally-managed-environment` error, create and activate a virtual environment first (`python -m venv venv` then activate it).

## Run

From the `maquette/` directory:

```bash
python Matrio/matrio.py
```

On Windows PowerShell/CMD you can also run:

```powershell
python .\Matrio\matrio.py
```

Matrio generates the site from `src/` into `dist/` and serves it at `http://localhost:4200/` with live reload.

## Structure

- `src/pages/` — Mockup pages (`main-menu`, `settings`, `game-race`, `statistics`)
- `src/components/` — Reusable HTML/CSS components
- `src/assets/` — Static assets (images, icons, etc.)
- `src/scripts/` — Client-side scripts
- `Matrio/` — Submodule for the [Matrio](https://github.com/HouriRuben/Matrio) generator (see its [README](https://github.com/HouriRuben/Matrio/blob/main/README.md) for `<matrio>` tag syntax)
