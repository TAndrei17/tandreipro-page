import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const cases = [
	{
		file: 'index.html',
		path: '/',
		language: 'es',
		title: 'Andrei Trunkin | Desarrollador Full Stack',
		description: 'Desarrollador Full Stack: sitios web y aplicaciones con React',
	},
	{
		file: 'en.html',
		path: '/en',
		language: 'en',
		title: 'Andrei Trunkin | Full-Stack Developer',
		description: 'Full-stack developer building websites and apps with React',
	},
	{
		file: 'ru.html',
		path: '/ru',
		language: 'ru',
		title: 'Андрей Трунькин | Full Stack-разработчик',
		description: 'Full Stack-разработчик: сайты и приложения на React',
	},
	{
		file: 'ru/o-sebe.html',
		path: '/ru/o-sebe',
		language: 'ru',
		title: 'Андрей Трунькин | Обо мне',
		description: 'Подробнее об Андрее Трунькине',
	},
	{
		file: 'en/legal-notice.html',
		path: '/en/legal-notice',
		language: 'en',
		title: 'Andrei Trunkin | Legal &amp; Privacy',
		description: 'Legal information and privacy terms',
	},
];

for (const { file, path, language, title, description } of cases) {
	test(`built ${path} contains localized social metadata without JavaScript`, async () => {
		const html = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8');
		const image = `https://tandrei.pro/social-preview-${language}.jpg`;
		const url = `https://tandrei.pro${path}`;
		const meta = (attribute, key) =>
			html.match(new RegExp(`<meta ${attribute}="${key}" content="([^"]*)"\\s*/>`))?.[1];

		assert.match(html, new RegExp(`<html lang="${language}">`));
		assert.ok(html.includes(`<title>${title}</title>`));
		assert.equal(meta('property', 'og:title'), title);
		assert.equal(meta('name', 'twitter:title'), title);
		assert.ok(meta('property', 'og:description')?.startsWith(description));
		assert.equal(meta('property', 'og:description'), meta('name', 'twitter:description'));
		assert.equal(meta('property', 'og:description'), meta('name', 'description'));
		assert.equal(meta('property', 'og:image'), image);
		assert.equal(meta('name', 'twitter:image'), image);
		assert.ok(meta('property', 'og:image:alt'));
		assert.equal(meta('property', 'og:image:alt'), meta('name', 'twitter:image:alt'));
		assert.equal(meta('property', 'og:image:width'), '1200');
		assert.equal(meta('property', 'og:image:height'), '630');
		assert.equal(meta('property', 'og:url'), url);
		assert.ok(html.includes(`<link rel="canonical" href="${url}" />`));
		assert.equal((html.match(/rel="alternate" hreflang=/g) ?? []).length, 4);

		const jpeg = await readFile(new URL(`../dist/social-preview-${language}.jpg`, import.meta.url));
		assert.equal(jpeg[0], 0xff);
		assert.equal(jpeg[1], 0xd8);
		assert.ok(jpeg.length < 200_000);
	});
}
