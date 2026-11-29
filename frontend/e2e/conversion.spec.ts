import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("a hand-built suffix DFA explains empty results and converts after accepting states and edges are fixed", async ({
  page,
}) => {
  await page.goto("/editor");
  await page.getByRole("button", { name: "New machine" }).click();
  const add = page.getByRole("button", { name: "Add state" });
  await add.click();
  await add.click();
  const destinations = [
    ["q0", "q1", "q0"],
    ["q1", "q1", "q2"],
    ["q2", "q2", "q0"],
  ];
  for (const [state, zero, one] of destinations) {
    await page.getByLabel(`Destination from ${state} on 0`).selectOption(zero);
    await page.getByLabel(`Destination from ${state} on 1`).selectOption(one);
  }
  const validate = page.getByRole("button", { name: "Validate machine" });
  const convert = page.getByRole("button", { name: "Convert machine" });
  const operation = page.getByLabel("Conversion", { exact: true });
  const expression = page.getByLabel("Expression", { exact: true });
  const missingFinals = page.getByText("No accepting states are marked.", {
    exact: false,
  });
  const emptyLanguage = page.getByText(
    "No accepting state is reachable from the start. The source rejects every string.",
  );

  await expect(missingFinals).toBeVisible();
  await validate.click();
  await convert.click();
  await expect(
    page.getByRole("heading", { name: "Result · 1 state" }),
  ).toBeVisible();
  await expect(emptyLanguage).toBeVisible();
  await operation.selectOption("dfa_to_regex");
  await convert.click();
  await expect(expression).toHaveValue("∅");
  await expect(emptyLanguage).toBeVisible();

  await page.getByLabel("Selected state").selectOption("q2");
  await page.getByLabel("Accepting state", { exact: true }).check();
  await page.getByLabel("Destination from q2 on 0").selectOption("q1");
  await expect(missingFinals).toHaveCount(0);
  await validate.click();
  await convert.click();
  await expect(
    page.getByRole("heading", { name: "Result · 3 states" }),
  ).toBeVisible();
  await operation.selectOption("dfa_to_regex");
  await convert.click();
  await expect(
    page.getByRole("heading", { name: "Canonical minimal DFA · 3 states" }),
  ).toBeVisible();
  const regex = new RegExp(`^(?:${await expression.inputValue()})$`);
  for (const input of ["", "0", "1", "01", "101", "010", "0101"]) {
    expect(regex.test(input), input || "empty string").toBe(
      input.endsWith("01"),
    );
  }

  for (const state of ["q0", "q1"]) {
    await page.getByLabel("Selected state").selectOption(state);
    await page.getByLabel("Accepting state", { exact: true }).check();
  }
  await validate.click();
  await convert.click();
  await expect(
    page.getByRole("heading", { name: "Result · 1 state" }),
  ).toBeVisible();
  await expect(
    page.getByText("The source accepts every string over the declared alphabet", {
      exact: false,
    }),
  ).toBeVisible();
});

test("verified regex copy/download retain full alphabet and an exactly equivalent canonical DFA", async ({
  page,
  request,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/editor");
  await page.getByRole("button", { name: "Validate machine" }).click();
  await expect(page.getByText("All formal checks passed.")).toBeVisible();
  await page
    .getByLabel("Conversion", { exact: true })
    .selectOption("dfa_to_regex");
  await page.getByRole("button", { name: "Convert machine" }).click();
  await expect(
    page.getByText("Exactly verified", { exact: true }),
  ).toBeVisible();
  const expression = await page
    .getByLabel("Expression", { exact: true })
    .inputValue();
  await page.getByRole("button", { name: "Copy expression" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    expression,
  );
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download regex JSON" }).click();
  const download = await downloadPromise;
  const artifact = JSON.parse(await readFile((await download.path())!, "utf8"));
  expect(artifact.regex).toBe(expression);
  expect(artifact.alphabet).toEqual(["0", "1"]);
  expect(artifact.verification.equivalent).toBe(true);
  const source = JSON.parse(
    await readFile("../contracts/fixtures/D01.json", "utf8"),
  ).machine;
  const comparison = await request.post(
    "http://127.0.0.1:8000/api/v1/equivalence",
    { data: { left: source, right: artifact.canonicalDfa } },
  );
  expect((await comparison.json()).equivalent).toBe(true);
  await page
    .locator(".conversion")
    .screenshot({ path: "/tmp/transivium-trn12-export.png" });
  await page.getByRole("button", { name: "Add state" }).click();
  await expect(
    page.getByRole("button", { name: "Download regex JSON" }),
  ).toHaveCount(0);
});

test("comparison supports equivalent machines and shortest empty witness replay", async ({
  page,
}) => {
  page.on("dialog", (dialog) => dialog.accept());
  await page.goto("/compare");
  await page.getByRole("button", { name: "Validate left" }).click();
  await page.getByRole("button", { name: "Validate right" }).click();
  const compare = page
    .locator(".compare-result")
    .getByRole("button", { name: "Compare languages", exact: true });
  await expect(compare).toBeEnabled();
  await compare.click();
  await expect(
    page.getByText("Equivalent languages", { exact: true }),
  ).toBeVisible();
  await page.getByLabel("Load left example").selectOption("D03");
  await page.getByLabel("Load right example").selectOption("D04");
  await page.getByRole("button", { name: "Validate left" }).click();
  await page.getByRole("button", { name: "Validate right" }).click();
  await expect(compare).toBeEnabled();
  await compare.click();
  await expect(
    page.getByText("ε (empty string)", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Run witness on both" }).click();
  await expect(
    page.getByText("Simulation confirms: left accepted, right rejected."),
  ).toBeVisible();
  await page.screenshot({
    path: "/tmp/transivium-trn12-compare.png",
    fullPage: true,
  });
  await page.getByLabel("left alphabet").fill("a");
  await expect(compare).toBeDisabled();
  await expect(
    page.getByText("Different languages", { exact: true }),
  ).toHaveCount(0);
});

test("mobile comparison and export controls do not overflow the page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/compare");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await page.goto("/editor");
  await page.getByRole("button", { name: "Validate machine" }).click();
  await page
    .getByLabel("Conversion", { exact: true })
    .selectOption("dfa_to_regex");
  await page.getByRole("button", { name: "Convert machine" }).click();
  await expect(
    page.getByText("Exactly verified", { exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await page
    .locator(".conversion")
    .screenshot({ path: "/tmp/transivium-trn12-mobile-export.png" });
});
