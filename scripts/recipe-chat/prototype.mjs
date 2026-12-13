import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { marketRecipes } from '../../app/market-recipes.ts';

const recipe = marketRecipes.find(({ slug }) => slug === 'spargelspaghetti');
const copy = recipe.text.de;
const art = await readFile(new URL(`../../public/recipe-illustrations/${recipe.photo}.webp`, import.meta.url));
const escape = (text) => text.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const ingredients = copy.items.map((item, index) => {
  const amount = recipe.amounts[index];
  return amount === '–' ? item : `${amount} ${item}`;
});

const values = {
  title: escape(copy.title),
  portions: escape(copy.portions),
  art: `<img width="900" height="700" alt="" src="data:image/webp;base64,${art.toString('base64')}" />`,
  ingredients: ingredients.map((item) => `<li>${escape(item)}</li>`).join(''),
  steps: copy.steps.map(([title, step]) => `<li><strong>${escape(title)}</strong> ${escape(step)}</li>`).join(''),
};

const template = await readFile(new URL('./card.html', import.meta.url), 'utf8');
const card = template.replace(/{{(\w+)}}/g, (_, key) => values[key]);

const resourceUri = 'ui://notes-on-seasonal-things/spargelspaghetti.html';
const mimeType = 'text/html;profile=mcp-app';

export function createRecipeServer() {
  const server = new McpServer({ name: 'notes-on-seasonal-things', version: '0.1.0' });
  server.registerResource('spargelspaghetti-card', resourceUri, { mimeType }, () => ({
    contents: [{ uri: resourceUri, mimeType, text: card }],
  }));
  server.registerTool('show_spargelspaghetti_card', {
    title: 'Illustrierte Karte für Spargelspaghetti',
    description: 'Zeigt Isabellas Spargelspaghetti mit grünem Spargel, Zitrone und Crème fraîche für zwei Personen.',
    annotations: { readOnlyHint: true },
    _meta: { ui: { resourceUri }, 'openai/outputTemplate': resourceUri },
  }, () => ({
    content: [{ type: 'text', text: copy.title }],
    structuredContent: { title: copy.title, portions: copy.portions, ingredients, steps: copy.steps },
  }));
  return server;
}

if (process.argv[2] === '--export-preview') {
  await writeFile(process.argv[3], card);
}

if (process.argv[2] === '--export-card') {
  const printableCard = card
    .replace('<details>', '<div>')
    .replace('</details>', '</div>')
    .replace(/    <summary>.*?<\/summary>\n/, '')
    .replace(/    <button.*?<\/button>\n/, '')
    .replace(/    <p class="seasonal-chat-status".*?<\/p>\n/, '')
    .replace(/<script>[\s\S]*?<\/script>/, '');
  await writeFile(process.argv[3], `<!doctype html>
<html lang="de">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(copy.title)}</title>
<style>
  body { max-width: 720px; margin: 24px auto; padding: 0 12px; }
  @media print { body { margin: 0 auto; } article { break-inside: avoid; } }
</style>
${printableCard}
</html>`);
}

if (process.argv[2] === '--serve') {
  const port = Number(process.env.RECIPE_CHAT_PORT ?? 8787);
  const localHosts = [`127.0.0.1:${port}`, `localhost:${port}`];
  const testHost = process.env.RECIPE_CHAT_HTTPS_HOST;
  createServer(async (req, res) => {
    if (req.url !== '/mcp') {
      res.writeHead(404).end();
      return;
    }
    const server = createRecipeServer();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
      enableDnsRebindingProtection: true,
      allowedHosts: testHost ? [...localHosts, testHost] : localHosts,
      allowedOrigins: [],
    });
    res.once('close', () => void server.close());
    await server.connect(transport);
    await transport.handleRequest(req, res);
  }).listen(port, '127.0.0.1', () => {
    console.log(`Recipe MCP prototype running at http://127.0.0.1:${port}/mcp`);
  });
}
