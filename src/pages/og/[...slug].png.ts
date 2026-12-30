import { getCollection } from 'astro:content';
import type { APIRoute } from "astro";
import { satoriAstroOG } from "satori-astro";
import { html } from "satori-html";
import fs from "fs";
import { projectSection, projectUrl } from '@utils/projects';
import { me } from '@utils/site';

export async function getStaticPaths() {
	const allProjects = await Promise.all([
		getCollection('sideProjects'),
		getCollection('clientWork')
	]);
	// Every image gets the same props, so GET doesn't need to know whether it's the home page or a project.
	// The home page narrows the title so "Isaac" and "Maier" stack on two lines, like the home hero.
	const home = {
		params: { slug: 'home' },
		props: {
			title: me.name,
			subtitle: me.jobTitle,
			titleWidth: 620,
		},
	};
  return [home, ...allProjects.flat().map(project => ({
    params: { slug: projectUrl(project) },
    props: {
			title: project.data.title,
			subtitle: `${me.name} · ${projectSection(project)}`,
		},
  }))];
}

const colours = { hero: '#1d2b4f', accent: '#e8b04a', dark: '#161616', light: '#f4efe6' };

// Shrink the title so its longest word fits the 1040px between the side margins.
// Hanken Grotesk 900 at this letter spacing averages about 0.45em per character.
// Titles that wrap onto two lines go a bit smaller, so they don't crowd the subtitle.
function titleSize(title: string) {
	const longestWord = Math.max(...title.split(' ').map((word) => word.length));
	const size = Math.min(168, Math.floor(1040 / (longestWord * 0.45)));
	const wraps = title.length * 0.45 * size > 1040;
	return wraps ? Math.min(size, 148) : size;
}

export const GET: APIRoute = async ({ props, site }) => {
	const { title, subtitle, titleWidth = 1050 } = props as { title: string; subtitle: string; titleWidth?: number };
	// The domain in the corner, from `site` in astro.config.mjs.
	const domain = site?.host ?? '';

	const [font900, font700, font500] = await Promise.all([
		fs.promises.readFile('node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-900-normal.woff'),
		fs.promises.readFile('node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-700-normal.woff'),
		fs.promises.readFile('node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff'),
	]);

	return await satoriAstroOG({
		// Satori needs display: flex on anything with more than one child, and inline styles only.
		// The negative left margins cancel the letters' built-in side space, so the name,
		// role, and logo all line up at 80px.
		template: html`<div style="display: flex; flex-direction: column; width: 100%; height: 100%; padding: 64px 80px; background-color: ${colours.hero}; color: ${colours.light}; font-family: Hanken Grotesk;">
			<div style="display: flex; flex-wrap: wrap; width: 96px; height: 96px; border: 4px solid ${colours.light};">
				<div style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; background-color: ${colours.accent}; color: ${colours.dark}; font-size: 24px; font-weight: 700;">I</div>
				<div style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; font-size: 24px; font-weight: 700;">M</div>
				<div style="display: flex; width: 44px; height: 44px;"></div>
				<div style="display: flex; width: 44px; height: 44px; background-color: ${colours.light};"></div>
			</div>
			<div style="display: flex; flex-wrap: wrap; width: ${titleWidth}px; margin: 52px 0 0 -10px; font-size: ${titleSize(title)}px; font-weight: 900; line-height: 0.82; letter-spacing: -0.055em; text-shadow: 6px 6px 0 ${colours.dark};">${title}</div>
			<div style="display: flex; position: absolute; left: 78px; bottom: 64px; font-size: 34px; font-weight: 500;">${subtitle}</div>
			<div style="display: flex; position: absolute; right: 80px; bottom: 64px; font-size: 26px; font-weight: 700; color: ${colours.accent};">${domain}</div>
		</div>`,
		width: 1200,
		height: 630,
	}).toResponse({
		satori: {
			fonts: [
				{
					name: "Hanken Grotesk",
					data: font900,
					weight: 900,
					style: "normal",
				},
				{
					name: "Hanken Grotesk",
					data: font700,
					weight: 700,
					style: "normal",
				},
				{
					name: "Hanken Grotesk",
					data: font500,
					weight: 500,
					style: "normal",
				},
			],
		},
	});
};
