project_report.pdf: project_report.tex refs.bib ./static/miscellaneous/githistory.png
	pdflatex project_report
	bibtex project_report
	pdflatex project_report
	pdflatex project_report