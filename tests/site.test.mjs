import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const home = await read("../dist/index.html");
const order = await read("../dist/order/index.html");
const css = await read("../src/styles/site.css");

test("home is one screen with the headline, one button to the form, and the footer", () => {
  assert.match(home, /A website that <em[^>]*>looks like you\.<\/em>/);
  assert.match(home, /وب‌سایتی که <em[^>]*>شبیه شماست\.<\/em>/);
  assert.match(home, /class="button-lime cta[^"]*" href="\/order"/);
  assert.ok(home.includes("وب‌سایت پورتفولیوی خودتان را بسازید"));
  assert.ok(home.includes("Build your portfolio website"));
});

test("both pages share the footer links and credit", () => {
  for (const page of [home, order]) {
    assert.match(page, /href="https:\/\/baharemampour\.vercel\.app"/);
    assert.match(page, /href="https:\/\/www\.instagram\.com\/bahar_explores\/"/);
    assert.match(page, /Designed by Bahar Emampour/);
  }
});

test("the order form is bilingual, requires name and contact, and sends via Telegram", () => {
  assert.match(order, /data-set-lang="en"[\s\S]*data-set-lang="fa"/);
  for (const step of ["About you", "Colors", "Fonts and logo", "Photos and files"]) assert.ok(order.includes(step), step);
  assert.ok(order.includes("رنگ‌ها"));
  assert.match(order, /<input[^>]*id="name"[^>]*required/);
  assert.match(order, /<input[^>]*id="contact"[^>]*required/);
  assert.match(order, /id="send-telegram" href="https:\/\/t\.me\/baharep92"/);
});

test("the theme is dark + lime and keeps text readable", () => {
  const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[\\da-f]{6})`, "i"))[1];
  const lum = (hex) => {
    const [r, g, b] = hex.match(/[a-f\d]{2}/gi).map((c) => {
      const v = parseInt(c, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  for (const fg of ["ink", "ink-soft", "muted", "lime"]) {
    for (const bg of ["bg", "surface"]) assert.ok(contrast(token(fg), token(bg)) >= 4.5, `${fg} on ${bg}`);
  }
  assert.ok(contrast(token("bg"), token("lime")) >= 7, "dark text on lime buttons");
});
