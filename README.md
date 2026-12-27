# Compare Columns

Web app that compares two CSV files cell by cell and lists every value that differs. The files are read in the browser
and are not sent anywhere.

**Live:** [https://diegochagas.github.io/compare-columns](https://diegochagas.github.io/compare-columns)

## How to use it

1. Choose the first `.csv` file and the second one.
2. Click **Compare columns**.
3. The text box lists each difference, with the column name and the value in each file, or says that there are none.

## What to know about the files

- The first line must have the column names.
- Rows and columns are matched by position, so both files need the same order. The second file needs at least as many
  rows as the first.
- Values are split at every comma: a quoted value with a comma inside is not supported.
- Lines of 12 characters or fewer are treated as empty and skipped.
- The first row after the column names is currently not compared.

## Run it locally

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm test` | Runs the tests |
| `npm run build` | Builds the site |
| `npm run deploy` | Builds and publishes to GitHub Pages |

## Used technologies

- React
- Vite and Vitest
- HTML
- CSS
- JavaScript

## License

[MIT](LICENSE)
