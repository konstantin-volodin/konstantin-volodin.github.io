#!/usr/bin/env bash
# Builds cv.tex with LaTeX in Docker and publishes it to public/cv.pdf.
set -euo pipefail
cd "$(dirname "$0")"

docker run --rm --user "$(id -u):$(id -g)" --env HOME=/tmp --volume "$PWD:/cv" --workdir /cv \
  texlive/texlive latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=build cv.tex

cp build/cv.pdf ../../../public/cv.pdf
