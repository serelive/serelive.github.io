#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p .build/cv
# Some minimal TeX Live installations lack their generated filename databases,
# format, and font maps. Use installed sources without changing system files.
if ! kpsewhich pdflatex.fmt >/dev/null 2>&1; then
  export TEXMF='{/usr/share/texlive/texmf-dist,/usr/share/texmf}'
  export TEXFORMATS='.build/cv:'
  if [ ! -f .build/cv/pdflatex.fmt ]; then
    pdftex -ini -etex -jobname=pdflatex -output-directory=.build/cv -interaction=nonstopmode pdflatex.ini
  fi
fi
# Explicit Latin Modern map also supports installations without pdftex.map.
latexmk -pdf -g -interaction=nonstopmode -halt-on-error -outdir=.build/cv -pdflatex='pdflatex %O "\pdfmapfile{+lm.map}\input{%S}"' materials/Resume.tex
cp .build/cv/Resume.pdf documents/Resume.pdf
