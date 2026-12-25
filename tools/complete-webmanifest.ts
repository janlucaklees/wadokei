// Adds what RealFaviconGenerator leaves out of public/site.webmanifest: where
// the installed app starts and which pages belong to it. Without them an app
// installed from the home screen opens the site's root, not /wadokei/.
// Run by `mise run generate:favicon` right after the generator.

const path = 'public/site.webmanifest';
const manifest = await Bun.file(path).json();
manifest.id = '/wadokei/';
manifest.start_url = '/wadokei/';
manifest.scope = '/wadokei/';
await Bun.write(path, JSON.stringify(manifest, null, '\t') + '\n');
