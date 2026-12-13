import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

import { PAGE_PATHS, type Language, type PublicPage } from './src/constants/routes';
import { openGraphLocaleByLanguage, seoByPage, seoTranslations } from './src/localization/seo';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const siteOrigin = 'https://tandrei.pro';

const escapeHtml = (value: string) =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('"', '&quot;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');

const replaceRequired = (html: string, pattern: RegExp, replacement: string) => {
	if (!pattern.test(html)) throw new Error(`Missing HTML template element: ${pattern}`);
	return html.replace(pattern, () => replacement);
};

const localizedSeoPages = (): Plugin => ({
	name: 'localized-seo-pages',
	apply: 'build',
	async closeBundle() {
		const outputDirectory = path.resolve(__dirname, 'dist');
		const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');

		for (const language of Object.keys(PAGE_PATHS) as Language[]) {
			for (const page of Object.keys(PAGE_PATHS[language]) as PublicPage[]) {
				const pathname = PAGE_PATHS[language][page];
				const url = new URL(pathname, siteOrigin).href;
				const { titleKey, descriptionKey } = seoByPage[page];
				const translations = seoTranslations[language];
				const title = translations.browserTabs[titleKey];
				const description = translations.seoDescriptions[descriptionKey];
				const image = new URL(`/social-preview-${language}.jpg`, siteOrigin).href;
				let html = replaceRequired(template, /<html lang="[^"]*">/, `<html lang="${language}">`);
				html = replaceRequired(
					html,
					/<title>[^<]*<\/title>/,
					`<title>${escapeHtml(title)}</title>`
				);

				for (const [attribute, key, value] of [
					['name', 'description', description],
					['property', 'og:url', url],
					['property', 'og:locale', openGraphLocaleByLanguage[language]],
					['property', 'og:title', title],
					['property', 'og:description', description],
					['property', 'og:image', image],
					['property', 'og:image:alt', translations.socialImageAlt],
					['name', 'twitter:title', title],
					['name', 'twitter:description', description],
					['name', 'twitter:image', image],
					['name', 'twitter:image:alt', translations.socialImageAlt],
				]) {
					html = replaceRequired(
						html,
						new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/>`),
						`<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`
					);
				}

				html = replaceRequired(
					html,
					/<link rel="canonical" href="[^"]*" \/>/,
					`<link rel="canonical" href="${escapeHtml(url)}" />`
				);
				const alternates = (Object.keys(PAGE_PATHS) as Language[])
					.map((alternateLanguage) => {
						const href = new URL(PAGE_PATHS[alternateLanguage][page], siteOrigin).href;
						return `<link rel="alternate" hreflang="${alternateLanguage}" href="${escapeHtml(href)}" />`;
					})
					.concat(
						`<link rel="alternate" hreflang="x-default" href="${escapeHtml(new URL(PAGE_PATHS.es[page], siteOrigin).href)}" />`
					);
				html = replaceRequired(html, /<\/head>/, `${alternates.join('\n\t\t')}\n\t</head>`);

				const outputFile =
					pathname === '/'
						? path.join(outputDirectory, 'index.html')
						: path.join(outputDirectory, `${pathname.slice(1)}.html`);
				await mkdir(path.dirname(outputFile), { recursive: true });
				await writeFile(outputFile, html);
			}
		}
	},
});

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), localizedSeoPages()],
	resolve: {
		alias: {
			'@assets': path.resolve(__dirname, './src/assets'),
			'@components': path.resolve(__dirname, './src/components'),
			'@context': path.resolve(__dirname, './src/context'),
			'@constants': path.resolve(__dirname, './src/constants'),
			'@hooks': path.resolve(__dirname, './src/hooks'),
			'@localization': path.resolve(__dirname, './src/localization'),
			'@models': path.resolve(__dirname, './src/models'),
			'@pages': path.resolve(__dirname, './src/pages'),
			'@routes': path.resolve(__dirname, './src/routes'),
			'@store': path.resolve(__dirname, './src/store'),
			'@utils': path.resolve(__dirname, './src/utils'),
		},
	},
});
