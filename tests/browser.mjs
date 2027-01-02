// Führt die Beispiele und Musterlösungen aus: mdbook build && node tests/browser.mjs
import { setTimeout as sleep } from 'node:timers/promises';
import { testBook } from './firefox.mjs';

await testBook(async ({ open, inPage, until }) => {
  const openPage = async (page, editors) => {
    await open(page);
    await until(new RegExp(`^${editors}$`), () => document.querySelectorAll('.mpy-editor-run-button').length);
  };
  const solution = (heading) => inPage((heading) => {
    let element = [...document.querySelectorAll('h2')].find((h2) => h2.innerText.trim().startsWith(heading));
    while (!element.querySelector?.('summary')?.innerText.startsWith('Lösung')) element = element.nextElementSibling;
    return [...element.querySelectorAll('code.language-python')].map((block) => block.textContent).join('\n');
  }, heading);
  const run = async (editor, text = null) => {
    await inPage((i, text) => {
      if (text !== null) document.querySelectorAll('script[type="mpy-editor-active"]')[i].code = text;
      document.querySelectorAll('.mpy-editor-run-button')[i].click();
    }, editor, text);
    await until(/false/, (i) => document.querySelectorAll('.mpy-editor-run-button')[i].classList.contains('running'), editor);
  };
  const output = (i) => document.querySelectorAll('.mpy-editor-output')[i].innerText;
  // Trägt die Eingaben ein, klickt und prüft den Text des Ausgabeelements. Fehlermeldungen dürfen nur erscheinen, wenn sie erwartet werden.
  const check = async (inputs, button, target, expected, error = /^$/) => {
    await inPage((inputs, button) => {
      for (const [id, value] of Object.entries(inputs)) document.getElementById(id).value = value;
      document.getElementById(button).click();
    }, inputs, button);
    // Der Python-Code läuft in einem Worker und liest die Eingaben erst kurz nach dem Klick.
    await sleep(200);
    await until(expected, (id) => document.getElementById(id).innerText, target);
    await until(error, () => {
      const box = document.querySelector('.error-box');
      return box.hidden ? '' : box.innerText;
    });
  };

  await openPage('start.html', 1);
  await run(0);
  await until(/^Hallo Ada!\s*$/, output, 0);

  await openPage('klicks.html', 5);
  await run(0);
  await until(/^<p object at \w+>\s*$/, output, 0);
  await inPage(() => { document.getElementById('username').value = 'Ida'; });
  await run(1);
  await until(/^Hallo Welt!\nHallo <b>Welt<\/b>!\nIda\s*$/, output, 1);
  await run(2);
  await until(/^Hallo Ada!$/, (id) => document.getElementById(id).innerText, 'message');
  await check({}, 'hello', 'greeting', /^$/);
  await run(3);
  await check({}, 'hello', 'greeting', /^Hallo Welt!$/);
  await run(3, await solution('Aufgabe 1'));
  await check({}, 'hello', 'greeting', /^Hallo Ada!$/);
  await run(4, await solution('Aufgabe 2'));
  await check({}, 'morning', 'daytime', /^Guten Morgen!$/);
  await check({}, 'evening', 'daytime', /^Gute Nacht!$/);

  await openPage('eingaben.html', 3);
  await run(0);
  await check({ username: 'Ida' }, 'greet', 'greeting', /^Hallo Ida!$/);
  await run(1);
  await check({ days: 3 }, 'calculate', 'answer', /^Das kostet 120 €\.$/);
  await check({ days: '' }, 'calculate', 'answer', /120/, /^Zeile \d+: ValueError: invalid syntax for integer/);
  await run(1, await solution('Aufgabe 1'));
  await check({ days: 3 }, 'calculate', 'answer', /^Das kostet 135 €\.$/);
  await run(2, await solution('Aufgabe 2'));
  await check({ width: 3, height: 4 }, 'show-area', 'area', /^Die Fläche beträgt 12 m²\.$/);

  await openPage('listen.html', 2);
  await run(0);
  await check({ username: 'Ada' }, 'add', 'names', /^\['Ada'\]$/);
  await check({ username: 'Ida' }, 'add', 'names', /^\['Ada', 'Ida'\]$/);
  await run(1, await solution('Aufgabe'));
  await check({ product: 'Brot' }, 'add-product', 'products', /^\['Brot'\]$/);
  await check({}, 'clear-products', 'products', /^\[\]$/);

  await openPage('aufgaben.html', 8);
  // Nach einem neuen Start darf der alte Code nicht mehr auf Klicks reagieren.
  await run(0, 'from pyscript import web, when\n\n\n@when("click", "#check")\ndef old(event) -> None:\n    int("alt")\n');
  await check({}, 'check', 'feedback', /^$/, /ValueError/);
  for (const [i, tests] of [
    ['check', 'feedback', [{ turns: 10 }, /^Super/], [{ turns: 9 }, /^Weiter/]],
    ['calculate', 'answer', [{ days: 2 }, / 80 €/], [{ days: 3 }, / 100 €/], [{ days: 7 }, / 230 €/]],
    ['show-table', 'times-table', [{}, /^1 · 7\s+7\n[^]*\n10 · 7\s+70$/]],
    ['buy', 'message', [{ tickets: '' }, /^Bitte/], [{ tickets: 0 }, /mindestens 1/], [{ tickets: 11 }, /höchstens 10/], [{ tickets: 10 }, /90 €/]],
    ['grade-button', 'grade', [{ s1: 95, s2: 90, s3: 85 }, /A$/], [{ s1: 60, s2: 60, s3: 59 }, /F$/]],
    ['compute', 'result', [{ a: 6, b: 3 }, /: 9$/], [{ operator: '/', b: 0 }, /^Durch 0/], [{ operator: '/', b: 4 }, /: 1\.5$/]],
    ['play', 'winner', [{}, /^Unentschieden!$/], [{ p2: 'Papier' }, /^Spieler 1 gewinnt!$/], [{ p2: 'Stein' }, /^Spieler 2 gewinnt!$/]],
    ['add-product', 'shopping-list', [{ product: 'Brot' }, /^Brot$/], [{ product: '' }, /^Brot$/], [{ product: 'Milch' }, /^Brot\nMilch$/]],
  ].entries()) {
    const [button, target, ...cases] = tests;
    await run(i, await solution(`${i + 1}.`));
    for (const [inputs, expected] of cases) await check(inputs, button, target, expected);
  }

  await open('beispiele/mietwagen.html');
  await until(/^Das kostet 120 €\.$/, () => {
    document.getElementById('days').value = 3;
    document.getElementById('calculate').click();
    return document.getElementById('answer').innerText;
  });
});
