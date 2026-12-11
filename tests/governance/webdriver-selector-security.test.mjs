import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const webdriver = createRequire(require.resolve("webdriverio"));
const cheerio = createRequire(webdriver.resolve("cheerio"));
const selectors = createRequire(cheerio.resolve("cheerio-select"));
const { load } = webdriver("cheerio");
const { parse, stringify } = selectors("css-what");

test("WebdriverIO's Cheerio graph retains compound, relative and escaped selectors", () => {
  const $ = load(`
    <main>
      <article class="contact primary" id="x:y"><a href="/contact/1">Avery</a></article>
      <article class="contact"><a href="https://example.test">Other</a></article>
      <article class="contact disabled"><span>Disabled</span></article>
    </main>
  `);
  assert.equal(
    $("article.contact:is(.primary):has(a[href^='/'])").text(),
    "Avery",
  );
  assert.equal($("#x\\:y > a").text(), "Avery");
  assert.equal($("main > article:not(.disabled):nth-child(2)").text(), "Other");
  assert.equal($("article").filter(":has(> a)").length, 2);
});

test("the installed selector parser serializes deep nesting without stack exhaustion", () => {
  const selector = ":not(".repeat(2000) + "a" + ")".repeat(2000);
  assert.equal(stringify(parse(selector)), selector);
});
