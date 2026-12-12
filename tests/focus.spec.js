import { test, expect } from "@playwright/test";
import { lessons } from "../src/data.js";
import { mapResult, practiceFor, stepsFor } from "../src/focusModel.js";

test("Every lesson has a usable practice and a check", () => {
  for (const lesson of lessons) {
    const q = practiceFor(lesson);
    expect(stepsFor(lesson).length, lesson.id).toBeGreaterThan(0);
    if (q.kind !== "map") expect(q.answer.trim(), lesson.id).toBeTruthy();
    if (q.choices) expect(q.choices, lesson.id).toContain(q.answer);
    if (lesson.course === "js") expect(lesson.tests.length).toBeGreaterThan(0);
    else expect(lesson.options[lesson.answer]).toBeDefined();
  }
  expect(mapResult("preis + 3")).toEqual([7, 10, 13]);
  expect(mapResult("preis * 2")).toEqual([8, 14, 20]);
  expect(mapResult("preis +")).toBeNull();
});
test("Mobile learning keeps practice separate from code tests", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const button = (name) => page.getByRole("button", { name, exact: true });
  await button("2 Üben").click();
  await page.getByLabel("Deine Antwort").fill("preis + 3");
  await button("Antwort prüfen").click();
  await button("Zum Check →").click();
  const editor = page.getByLabel("JavaScript-Code");
  const solution = "function verdoppeln(zahlen){return zahlen.map(n=>n*2)}";
  await editor.fill(solution);
  await button("1 Verstehen").click();
  await button("3 Prüfen").click();
  await expect(editor).toHaveValue(solution);
  await button("Lösung prüfen").click();
  await expect(page.getByText(/Geschafft! Dein Fortschritt/)).toBeVisible();
  await button("Weiter mit .filter() →").click();
  await page.reload();
  await expect(page.locator(".fc h1")).toContainText(".filter");
});

test("Neutral dark mode, individual tasks and timed rounds", async ({ page }) => {
  await page.setViewportSize({width:402,height:730});
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS("background-color","rgb(32, 33, 36)");
  const nav = page.getByLabel("Schnellnavigation");
  await nav.getByRole("button",{name:"Übungen"}).click();
  await expect(page.getByText("Lern- & Prüfungsmodus →")).toHaveCount(0);
  await expect(page.getByLabel("Status filtern")).toBeVisible();
  await nav.getByRole("button",{name:"Runden"}).click();
  await page.getByLabel("Modus der Runde").selectOption("exam");
  await expect(page.getByLabel("Zeitlimit")).toBeVisible();
});

test("Every visual step points into its own example", async () => {
  const {stepExample} = await import("../src/stepFocus.js");
  const {traces} = await import("../src/focusModel.js");
  for (const l of lessons) {
    const steps=stepsFor(l);
    for(const [index,row] of (traces[l.id] || steps).entries()){
      const {code,start,term}=stepExample(l,index,steps[index] || row);
      if(traces[l.id]) expect(start,l.id).toBeGreaterThanOrEqual(0);
      if(start>=0) expect(code.slice(start,start+term.length)).toBe(term);
    }
  }
});

test("The active input follows the selected map step",async({page})=>{
  await page.goto("/");
  const active=page.locator(".fc-box pre mark");
  await expect(active).toHaveText("1");
  await page.getByRole("button",{name:"Weiter →",exact:true}).click();
  await expect(active).toHaveText("2");
  await page.locator(".fc-trace button").last().click();
  await expect(active).toHaveText("3");
});
