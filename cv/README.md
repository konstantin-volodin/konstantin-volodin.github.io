# CV

`cv.tex` pulls in `sections/*.tex` and is styled by `TLCresume.sty`.

With Docker running, from the repo root:

```bash
npm run cv
```

This builds the CV and copies it to `public/cv.pdf`, which the site serves at `/cv.pdf`.
The first run downloads the LaTeX image (about 3 GB).

## Credit

Based on Timmy Chan's [data-science-tech-resume-template](https://github.com/TimmyChan/data-science-tech-resume-template) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), with my edits.
