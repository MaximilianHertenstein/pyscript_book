// Führt die Beispiele und Musterlösungen aus: mdbook build && node tests/browser.mjs
import { testBook } from './firefox.mjs';

await testBook(async ({ open, inPage, until }) => {
  const openPage = async (page, editors) => {
    await open(page);
    await until(new RegExp(`^${editors}$`), () => document.querySelectorAll('.mpy-editor-run-button').length);
  };
  const code = (editor) => inPage((i) => document.querySelectorAll('script[type="mpy-editor-active"]')[i].code, editor);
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
    await until(expected, (id) => document.getElementById(id).innerText, target);
    await until(error, () => {
      const box = document.querySelector('.error-box');
      return box.hidden ? '' : box.innerText;
    });
  };

  await openPage('start.html', 2);
  await run(0);
  await until(/^Hallo Ada!\s*$/, output, 0);
  await run(1);
  await until(/^40\n80\n100\n140\s*$/, output, 1);

  await openPage('klicks.html', 2);
  await check({}, 'hello', 'greeting', /^$/);
  await run(0);
  await check({}, 'hello', 'greeting', /^Hallo Welt!$/);
  await run(0, await solution('Aufgabe 1'));
  await check({}, 'hello', 'greeting', /^Hallo Ada!$/);
  await run(1, await solution('Aufgabe 2'));
  await check({}, 'morning', 'daytime', /^Guten Morgen!$/);
  await check({}, 'evening', 'daytime', /^Gute Nacht!$/);

  await openPage('eingaben.html', 1);
  await run(0);
  await check({ days: 7 }, 'calculate', 'answer', /^Das kostet 230 €\.$/);
  await check({ days: -5 }, 'calculate', 'answer', /^Das kostet -200 €\.$/);
  await check({ days: '' }, 'calculate', 'answer', /-200/, /^Zeile \d+: ValueError: invalid syntax for integer/);
  // Nach einem neuen Start darf der alte Code nicht mehr auf Klicks reagieren.
  await run(0, await solution('Aufgabe 1'));
  await check({ days: '' }, 'calculate', 'answer', /^Bitte gib eine Anzahl ein\.$/);
  await check({ days: 0 }, 'calculate', 'answer', /^Du musst mindestens 1 Tag mieten\.$/);
  await run(0, `${(await code(0)).split('def rental_car_cost')[0]}\n${await solution('Aufgabe 2')}`);
  await check({ days: 3 }, 'calculate', 'answer', /^Das kostet 100 €\.$/);

  await openPage('schleifen.html', 2);
  await run(0);
  await check({}, 'show-prices', 'prices', /^40 €\n80 €\n120 €\n160 €\n200 €$/);
  await run(0, `${await code(0)}\n${await solution('Aufgabe 1')}`);
  await check({ 'max-days': 3 }, 'show-prices', 'prices', /^40 €\n80 €\n100 €$/);
  await run(1);
  await check({ product: 'Brot' }, 'add-product', 'shopping-list', /^Brot$/);
  await check({ product: 'Milch' }, 'add-product', 'shopping-list', /^Brot\nMilch$/);
  await run(1, (await code(1)).replace(/@when[^]*?\n\n\n/, `${await solution('Aufgabe 3')}\n\n`));
  await check({ product: 'Eier' }, 'add-product', 'shopping-list', /^Eier$/);
  await check({ product: '' }, 'add-product', 'shopping-list', /^Eier$/);

  await openPage('aufgaben.html', 6);
  for (const [i, tests] of [
    ['check', 'feedback', [{ turns: 10 }, /^Super/], [{ turns: 9 }, /^Weiter/]],
    ['show-table', 'times-table', [{}, /^1 · 7\s+7\n[^]*\n10 · 7\s+70$/]],
    ['buy', 'message', [{ tickets: '' }, /^Bitte/], [{ tickets: 0 }, /mindestens 1/], [{ tickets: 11 }, /höchstens 10/], [{ tickets: 10 }, /90 €/]],
    ['grade-button', 'grade', [{ s1: 95, s2: 90, s3: 85 }, /A$/], [{ s1: 60, s2: 60, s3: 59 }, /F$/]],
    ['compute', 'result', [{ a: 6, b: 3 }, /: 9$/], [{ operator: '/', b: 0 }, /^Durch 0/], [{ operator: '/', b: 4 }, /: 1\.5$/]],
    ['play', 'winner', [{}, /^Unentschieden!$/], [{ p2: 'Papier' }, /^Spieler 1 gewinnt!$/], [{ p2: 'Stein' }, /^Spieler 2 gewinnt!$/]],
  ].entries()) {
    const [button, target, ...cases] = tests;
    await run(i, await solution(`${i + 1}.`));
    for (const [inputs, expected] of cases) await check(inputs, button, target, expected);
  }

  await open('javascript.html');
  await check({ 'js-days': 7 }, 'js-calculate', 'js-answer', /^Das kostet 230 €\.$/);

  await open('beispiele/mietwagen.html');
  await until(/^Das kostet 100 €\.$/, () => {
    document.getElementById('days').value = 3;
    document.getElementById('calculate').click();
    return document.getElementById('answer').innerText;
  });
});
