import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

// Use an external Playwright installation so the site needs no browser test dependencies.
const [baseUrl, playwrightEntry, executablePath] = process.argv.slice(2);
assert(
	baseUrl && playwrightEntry && executablePath,
	'Pass the site URL, Playwright entry and Chromium executable.'
);
const { chromium } = await import(pathToFileURL(playwrightEntry).href);
const browser = await chromium.launch({ executablePath });
const projects = [
	['rakentaminen', 12],
	['remontit-ja-korjaukset', 27],
	['terassit-ja-ulkorakennukset', 10],
	['saunat', 10]
];
const viewports = [
	{ width: 390, height: 844 },
	{ width: 768, height: 1024 },
	{ width: 1440, height: 900 }
];

async function expectFocus(control, visible = true) {
	const state = await control.evaluate((button) => ({
		focused: button === document.activeElement,
		pageFocused: document.hasFocus(),
		enabled: !button.disabled,
		visible:
			button.matches(':focus-visible') && parseFloat(getComputedStyle(button).outlineWidth) >= 3
	}));
	assert(
		state.focused && state.pageFocused && state.enabled && (!visible || state.visible),
		JSON.stringify(state)
	);
}

async function expectImage(dialog, number, total) {
	const counter = dialog.locator('[aria-live="polite"]');
	assert.equal((await counter.textContent()).trim(), `${number} / ${total}`);
}

async function checkBoundary(page, group, total, last, key) {
	const dialog = page.locator('dialog[open]');
	const close = dialog.getByRole('button', { name: 'Sulje kuvagalleria' });
	const previous = dialog.getByRole('button', { name: 'Edellinen kuva' });
	const next = dialog.getByRole('button', { name: 'Seuraava kuva' });
	const origin = group.getByRole('button', { name: /^Avaa kuva 2\// });
	await origin.focus();
	await page.keyboard.press('Enter');
	await expectFocus(close);
	await expectImage(dialog, 2, total);

	if (last) {
		for (let number = 3; number < total; number++) {
			await page.keyboard.press('ArrowRight');
			await expectImage(dialog, number, total);
		}
	}
	const outgoing = last ? next : previous;
	const incoming = last ? previous : next;
	await page.keyboard.press(last ? 'Shift+Tab' : 'Tab');
	await expectFocus(outgoing);
	await page.keyboard.press(key);
	await expectImage(dialog, last ? total : 1, total);
	assert(await outgoing.isDisabled());
	await expectFocus(incoming);
	await dialog.locator('img').evaluate((img) => img.decode());

	await page.keyboard.press('Tab');
	await expectFocus(close);
	await page.keyboard.press('Shift+Tab');
	await expectFocus(incoming);
	await page.keyboard.press('Escape');
	await dialog.waitFor({ state: 'hidden' });
	await page.waitForFunction(
		(label) => document.activeElement?.getAttribute('aria-label') === label,
		await origin.getAttribute('aria-label')
	);
	await expectFocus(origin);
}

const failures = [];
try {
	for (const viewport of viewports) {
		const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
		for (const [id, total] of projects) {
			for (const [last, keys] of [
				[false, ['Enter', 'ArrowLeft']],
				[true, ['Enter', 'ArrowRight']]
			]) {
				for (const key of keys) {
					const label = `${viewport.width}px ${id} ${last ? 'last' : 'first'} via ${key}`;
					try {
						await page.goto(new URL('/referenssit', baseUrl).href);
						await checkBoundary(page, page.locator(`#${id}`), total, last, key);
						console.log(`PASS ${label}`);
					} catch (error) {
						failures.push(label);
						console.error(`FAIL ${label}\n${error.message}`);
					}
				}
			}
		}
		await page.close();
	}
} finally {
	await browser.close();
}
assert.deepEqual(
	failures,
	[],
	'Keyboard focus must remain in the dialog at both image boundaries.'
);
