/* eslint-disable @typescript-eslint/no-require-imports -- Standalone CommonJS harness for the plugin entrypoint. */
const assert = require("node:assert/strict");
const test = require("node:test");
const { W, H, BODY_FONT, DISPLAY_FONT, sections, screens, buildFigma } = require("./code.js");
const manifest = require("./manifest.json");
/* eslint-enable @typescript-eslint/no-require-imports */

function descendants(list) {
  return list.flatMap(layer => [layer, ...descendants(layer.children || [])]);
}

test("all frames fit the canvas and the three demo flows have valid destinations", () => {
  const arranged = sections.flatMap(section => section.rows);
  assert.equal(arranged.length, 17);
  assert.deepEqual([...arranged].sort(), Object.keys(screens).sort());
  for (const screen of Object.values(screens)) {
    function check(layers, w, h) {
      for (const node of layers) {
        assert.ok(node.x >= 0 && node.y >= 0 && node.x + node.w <= w && node.y + node.h <= h, `${screen.id}: ${node.name}`);
        if (node.to) assert.ok(screens[node.to], node.to);
        if (node.children) check(node.children, node.w, node.h);
      }
    }
    check(screen.layers, W, H);
  }
  for (const path of [
    ["welcome", "home", "search", "product", "payment", "product", "shop"],
    ["welcome", "register", "seller", "new", "published"],
    ["system", "verify", "verified"],
  ]) {
    path.slice(1).forEach((destination, i) => {
      assert.ok(descendants(screens[path[i]].layers).some(node => node.to === destination), path.join(" → "));
    });
  }
});

function mockFigma({ displayAvailable = true } = {}) {
  let id = 0;
  const node = type => ({
    type, id: String(++id), children: [],
    appendChild(n) { this.children.push(n); },
    resize(w, h) { this.width = w; this.height = h; },
    setPluginData(key, value) { this[key] = value; },
    async setReactionsAsync(reactions) { this.reactions = reactions; },
    remove() { this.removed = true; },
  });
  const api = {
    currentPage: node("PAGE"), viewport: { scrollAndZoomIntoView() {} },
    base64Decode: value => Buffer.from(value, "base64"),
    createImage(bytes) {
      assert.deepEqual([...bytes.subarray(0, 3)], [255, 216, 255]);
      return { hash: "palais-jpeg" };
    },
    listAvailableFontsAsync: async () => displayAvailable ? [{ fontName: { family: DISPLAY_FONT, style: "SemiBold" } }] : [],
    loadFontAsync: async () => {},
    createPage() { return (this.created = node("PAGE")); },
    setCurrentPageAsync: async page => { api.currentPage = page; },
    createFrame: () => node("FRAME"),
    createText: () => node("TEXT"),
    createRectangle: () => node("RECTANGLE"),
    createNodeFromSvg: () => node("VECTOR"),
  };
  return api;
}

test("the manifest and Figma builder produce native frames, text and reactions", async () => {
  assert.equal(manifest.main, "code.js");
  assert.deepEqual(manifest.networkAccess.allowedDomains, ["none"]);
  const { page, count, links, displayFont } = await buildFigma(mockFigma());
  const frames = page.children.filter(n => n.type === "FRAME");
  const frameIds = new Set(frames.map(n => n.id));
  assert.equal(count, 17);
  assert.equal(frames.length, count);
  assert.equal(page.flowStartingPoints.length, 3);
  assert.ok(page.flowStartingPoints.every(point => frameIds.has(point.nodeId)));
  assert.ok(frames.every(n => n.width === W && n.height === H && n.route));
  const descendants = list => list.flatMap(node => [node, ...descendants(node.children)]);
  const layers = descendants(frames);
  assert.equal(displayFont, DISPLAY_FONT);
  assert.ok(layers.some(n => n.type === "TEXT" && n.characters === "Palais PM цүнх" && n.fontName.family === DISPLAY_FONT));
  assert.ok(layers.some(n => n.type === "TEXT" && n.characters === "4,850,000₮" && n.fontName.family === BODY_FONT));
  assert.ok(layers.some(n => n.name === "Louis Vuitton Palais PM" && n.fills[0].imageHash === "palais-jpeg"));
  const reactions = layers.flatMap(n => n.reactions ?? []);
  assert.equal(reactions.length, links);
  assert.ok(links > 40);
  assert.ok(reactions.every(r => r.trigger.type === "ON_CLICK" && frameIds.has(r.actions[0].destinationId)));
});

test("the payment sheet displays the shop's registered data and a sample label", () => {
  const payment = descendants(screens.payment.layers).filter(node => node.type === "text").map(node => node.value);
  const settings = descendants(screens.settings.layers).filter(node => node.type === "text").map(node => node.value);
  assert.ok(payment.includes("ХААН Банк") && settings.includes("ХААН Банк"));
  const formatted = payment.find(value => /^\d{4} \d{4} \d{2}$/.test(value));
  assert.ok(formatted && settings.includes(formatted.replaceAll(" ", "")));
  assert.ok(payment.some(value => value.includes("БОДИТ ДАНС БИШ")));
});

test("the builder still creates the design if the display font is unavailable", async () => {
  const { count, displayFont } = await buildFigma(mockFigma({ displayAvailable: false }));
  assert.equal(count, 17);
  assert.equal(displayFont, BODY_FONT);
});

test("if frame generation fails, the builder restores the original page", async () => {
  const api = mockFigma();
  const original = api.currentPage;
  api.createNodeFromSvg = () => { throw Error("SVG import failed"); };
  await assert.rejects(() => buildFigma(api), /SVG import failed/);
  assert.equal(api.currentPage, original);
  assert.equal(api.created.removed, true);
});
