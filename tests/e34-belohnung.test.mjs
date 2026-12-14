// =============================================================================
// e34-belohnung.test.mjs — E34 (Richard 13.11.2026) auf der Seite /empfehlen-dashboard
// (Pruefung P30, Fund F1). Laeuft mit node --test, ohne neue Abhaengigkeiten.
//
// Die Seite versprach «Für jeden Freund, der sich anmeldet und abonniert,
// erhältst du 1 Monat gratis». Laut Backend (imploya-supabase master) qualifiziert
// Anmelden und Abonnieren nichts; einen Gratismonat gibt es nur ueber eine
// Demo-Buchung, und die kann heute niemand machen.
// =============================================================================
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sfc = readFileSync(join(here, "..", "src", "wwElement.vue"), "utf8");
const template = sfc.slice(0, sfc.indexOf("<script>"));
const zaehle = (t) => template.split(t).length - 1;

test("E34: kein Gratismonat-Versprechen mehr", () => {
  assert.equal(zaehle("Empfehle imploya weiter und profitiere"), 0);
  assert.equal(zaehle("1 Monat gratis"), 0);
});

test("E34: Satz nach Canon steht genau einmal", () => {
  assert.equal(zaehle("Teile deinen persönlichen Link mit anderen Betrieben. Wir freuen uns über jede Empfehlung, auch wenn es dafür im Moment keinen Gratismonat gibt."), 1);
});

test("E34: kein ß im Template", () => {
  assert.equal(zaehle("ß"), 0);
});

// Canon-Hinweis P30: «Meldungen» in der Teilen-Mail meint Krank- und Unfallmeldung.
// Beide sind ausgeblendet (startseite DEFAULT_HIDDEN), Corina Karte 708 / Antwort 415:
// «überall herausnehmen, bis die Funktion sichtbar ist».
test("Teilen-Mail nennt keine Meldungen mehr", () => {
  assert.equal(sfc.split("Verträge, Zeugnisse, Meldungen").length - 1, 0);
  assert.equal(sfc.split("HR-Dokumente (Verträge, Zeugnisse).").length - 1, 1);
});

// ─── X2 Design-Funde (referral-dashboard): Quelltext-Prüfung, kein DOM nötig ───────────────
{
  const { test: x2test } = await import("node:test");
  const { default: x2assert } = await import("node:assert/strict");
  const { readFileSync: x2read } = await import("node:fs");
  const x2sfc = x2read(new URL("../src/wwElement.vue", import.meta.url), "utf8");
  x2test("X2/F4: Zustand «nicht angemeldet» bietet einen sichtbaren Link «Anmelden» mit ?next=", () => {
    x2assert.match(x2sfc, /<a class="hrk-anmelden" :href="anmeldenHref">Anmelden<\/a>/);
    x2assert.match(x2sfc, /'\/anmelden\?next=' \+ encodeURIComponent/);
    x2assert.match(x2sfc, /\.hrk-anmelden \{[^}]*min-height: var\(--hrk-tap-min, 44px\)[^}]*border-bottom: 2px solid var\(--hrk-gold/);
    x2assert.doesNotMatch(x2sfc.match(/\.hrk-anmelden \{[^}]*\}/)[0], /background:\s*(?:#|var|rgb)/);
  });
  x2test("X2/F20: Link-Feld hat 16 px (iPhone zoomt nicht)", () => {
    x2assert.match(x2sfc, /\.ref-dash__link-input \{[^}]*font-size: 16px/);
  });

}
