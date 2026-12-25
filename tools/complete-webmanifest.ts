// Adds what RealFaviconGenerator leaves out of public/site.webmanifest: where
// the installed app starts and which pages belong to it, and icons of purpose
// "any". Without them an app
// installed from the home screen opens the site's root, not /wadokei/.
// Run by `mise run generate:favicon` right after the generator.

const path = 'public/site.webmanifest';
const manifest = await Bun.file(path).json();
manifest.id = '/wadokei/';
manifest.start_url = '/wadokei/';
manifest.scope = '/wadokei/';
// The generator marks every icon maskable only, but Chrome offers to install
// the site only with an icon of purpose "any"; list each again as that.
type Icon = { src: string; sizes: string; type: string; purpose?: string };
const icons: Array<Icon> = manifest.icons.filter(
	(icon: Icon) => icon.purpose === 'maskable',
);
manifest.icons = [
	...icons.map(({ purpose: _purpose, ...icon }) => icon),
	...icons,
];
await Bun.write(path, JSON.stringify(manifest, null, '\t') + '\n');
