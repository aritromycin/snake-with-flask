report.pdf: report.tex refs.bib ./static/miscellaneous/githistory.png
	pdflatex report
	bibtex report
	pdflatex report
	pdflatex report