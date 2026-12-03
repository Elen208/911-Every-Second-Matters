# 911 Every Second Matters

A beginner-level emergency dispatch scenario game with a Python console version and a cinematic browser interface. The five calls are Silent Emergency, Trapped on the Balcony, The Confession, The Party Call, and The Crying House.

## Run the Python version

```text
python3 main.py
```

Choose a numbered menu item, then select calls and decisions by number. Results and statistics are kept in memory for the current session only.

## Open the visual interface

From the project folder, start Python's built-in web server:

```text
python3 -m http.server 8000
```

Then open this address in your browser:

```text
http://localhost:8000/web/
```

Stop the local server with `Ctrl+C`. The browser game runs from the project's HTML, CSS, JavaScript, and image files. Google Fonts load if an internet connection is available; safe local fallbacks remain defined. `main.py` remains the Python console version.

## Project files

- `main.py` — playable console game, scenario decisions, scoring, history, and rank.
- `scenarios.py` — scenario reference data and image mapping.
- `functions.py` — beginner-friendly helper functions.
- `web/index.html`, `web/style.css`, `web/app.js` — browser title, level select, call, and ending screens.
- `assets/images/` — scenario pictures and the rendered intro page.

The original assignment prohibits imports, so `main.py` keeps its helper functions in the same script rather than importing `functions.py` or `scenarios.py`.

## Picture mapping

| Screen / level | Picture |
| --- | --- |
| Title screen | `assets/images/title-screen.png` (intro artwork supplied as PDF) |
| I · Silent Emergency | `assets/images/scenario1/hiding_under_bed.jpg` |
| II · Trapped on the Balcony | `assets/images/scenario2/daniel_balcony.jpg`, then `assets/images/scenario2/neighbor_balcony.jpg` during the call |
| III · The Confession | `assets/images/scenario3/confession_window.jpg` |
| IV · The Party Call | `assets/images/scenario4/party_response.jpg` |
| V · The Crying House | `assets/images/scenario5/crying_house.jpg` |

Scenario photographs are used as supplied. The title screen uses the supplied intro artwork; the menu is centered over it with no separate title overlay. Best and Partial endings unlock the next level. Browser progress and the Sound setting are saved in local storage. No audio files were present, so Sound stores its setting without playing effects.

The game is fictional and is not a substitute for emergency dispatcher training.
