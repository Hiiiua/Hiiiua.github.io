.PHONY: photo articles blog all

photo:
	Rscript -e "setwd('photo'); source('build.R')"

articles:
	quarto render

blog:
	quarto render blog/

all: articles photo