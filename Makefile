.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara851 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara851 demo

grafico:
	./bin/ara851 grafico assets/grafico.svg

serve:
	./bin/ara851 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara851 grafico $${TMPDIR:-/tmp}/ara851-grafico-check.svg
	diff assets/grafico.svg $${TMPDIR:-/tmp}/ara851-grafico-check.svg
	./bin/ara851 demo > /dev/null
	./bin/ara851 retrato exemplo/retrato.json > /dev/null

clean:
	rm -rf node_modules dist
