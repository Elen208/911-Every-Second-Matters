# 911: Every Second Matters

This project includes two ways to play the emergency call scenarios:

## Browser interface

Run the Python server:

```text
python3 server.py
```

Then open [http://localhost:8000](http://localhost:8000). The browser interface is served by Python and uses ordinary HTML forms and CSS. It does not use JavaScript. Keep the server running while playing.

The browser version uses Python's built-in HTTP server modules. Its interactive layout is not a console-only project, so use `main.py` for the rubric's console-app requirement.

## Console version

```text
python3 main.py
```

The console version uses `print()` and `input()` for its menu, stories, choices, and status display.

## Calls

1. Silent Emergency
2. Trapped on the Balcony
3. The Confession
4. The Party Call
5. The Crying House

## Project files

- `server.py` serves the browser interface and handles its form submissions in Python.
- `web/style.css` styles the browser pages.
- `main.py` is the console version.
- `scenarios.py` contains scenario reference data and image mappings.
- `functions.py` contains helper-function examples.
- `assets/images/` contains the supplied title and scenario pictures.
- `assets/fonts/` contains supplied font files.
- `outputs/911_Every_Second_Matters_Project_Report.pdf` contains the project report.
- `call_history.txt` is created after a call is completed and stores call outcomes.

No additional software needs to be installed.

## Source language mix

Measured by source-file bytes, excluding images, fonts, the report, README, and voice script:

- Python: 76.2% (`main.py`, `server.py`, `scenarios.py`, `functions.py`)
- CSS: 23.8% (`web/style.css`)
- JavaScript: 0%
- HTML files: 0% (the Python server writes the page markup in its responses)
