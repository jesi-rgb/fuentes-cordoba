// font-gen.js
const fontnik = require('fontnik');
const { mkdirSync, readFileSync, writeFileSync } = require('fs');

const fontFile = process.argv[2];
const fontBuffer = readFileSync(fontFile);

for (let start = 0; start < 65536; start += 256) {
	const end = start + 255;

	fontnik.range({ font: fontBuffer, start, end }, (err, result) => {
		if (err) throw err;

		const dir = `static/fonts/${result.fontstack}`;
		mkdirSync(dir, { recursive: true });
		writeFileSync(`${dir}/${start}-${end}.pbf`, result.glyphs);
		console.log(`Generated ${start}-${end}.pbf`);
	});
}
