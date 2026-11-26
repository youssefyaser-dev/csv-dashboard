# csv-dashboard

A single-page dashboard for any CSV file. Open `index.html`, choose a file, pick a category column and a numeric column, and it shows the total, row count, average, a bar chart of the top categories and a totals table. It runs entirely in the browser; the file is never uploaded.

## Usage

Open `index.html` in a browser and select `sample.csv` (or your own file). No build step, no dependencies.

## Details

- The parser handles quoted fields, commas inside quotes, escaped quotes, CRLF line endings and blank lines.
- Values like `1,440.00` or `$12` are read as numbers. Rows where the chosen value is not a number are skipped and counted in a message.
- `dashboard.js` holds the logic and has no DOM code, so it is tested with Node:

      node test.js

  `output.txt` is a test run.

`sample.csv` is a small hand-written file.

