# 911: Every Second Matters

A console-based emergency call simulator written in Python. The operator reads each call update, presses Enter to reveal its response options, then chooses with 1, 2, or 3. Choices affect caller safety, delay, information, trust, score, and ending.

## Run

From this project folder, enter:

```text
python3 main.py
```

The program uses built-in Python only. It does not use imports, JavaScript, a browser interface, or GUI libraries.

## Calls

1. Silent Emergency
2. Trapped on the Balcony
3. The Confession
4. The Party Call
5. The Crying House

## Files

- `main.py` contains the playable console interface, branching scenarios, scoring, menu, and statistics.
- `scenarios.py` contains scenario reference data and image mapping.
- `functions.py` contains beginner-level helper function examples.
- `assets/images/` contains the supplied title and scenario pictures. The console displays call narration as text; it cannot place photographs behind text.
- `assets/fonts/` contains the supplied font files for reference.
- `outputs/911_Every_Second_Matters_Project_Report.pdf` contains the project report.
- `call_history.txt` is created beside `main.py` after a call is completed. The game reads it at startup and appends each result, so history and statistics carry across runs.

The menu runs until Exit is selected. Numbered input is checked, and file/input errors are handled without a traceback. The scenarios are fictional and are not a substitute for emergency dispatcher training.


## Source language mix

Measured by source-file bytes in the current working copy, excluding images, fonts, reports, README, and voice script:

- Python: 76.2%
- CSS: 23.8%
- JavaScript: 0%
- HTML files: 0% (Python builds the page markup in server responses)
