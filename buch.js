// Zeigt unter jedem Codeblock `html,demo` die Webseite an, die er beschreibt.
document.querySelectorAll("code.demo").forEach((code) => {
  const demo = document.createElement("div");
  demo.className = "demo";
  demo.innerHTML = code.textContent;
  code.closest("pre").after(demo);
});

// Fehler, die erst beim Klicken auftreten, zeigt PyScript nur in der Konsole.
// Dieses Skript zeigt sie zusätzlich unten auf der Seite an.
const errorBox = document.createElement("div");
errorBox.className = "error-box";
errorBox.setAttribute("role", "alert");
errorBox.hidden = true;
document.body.append(errorBox);

function showError(error) {
  const text = String((error && error.message) || error);
  if (!text.includes("Traceback")) return;
  const lines = text.trim().split("\n");
  const numbers = [...text.matchAll(/"<stdin>", line (\d+)/g)];
  const place = numbers.length ? "Zeile " + numbers[numbers.length - 1][1] + ": " : "";
  errorBox.innerText = place + lines[lines.length - 1];
  errorBox.hidden = false;
}

window.addEventListener("error", (event) => showError(event.error || event.message));
window.addEventListener("unhandledrejection", (event) => showError(event.reason));

window.addEventListener("click", (event) => {
  errorBox.hidden = true;
  const button = event.target.closest(".mpy-editor-run-button");
  if (!button) return;
  // Der Code vom letzten Start hängt noch an den Elementen und würde bei jedem Klick mitlaufen.
  // Eine Kopie der Webseite über dem Editor hat keine Listener mehr.
  const demo = [...document.querySelectorAll("div.demo")]
    .filter((demo) => demo.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING)
    .pop();
  if (demo) demo.replaceWith(demo.cloneNode(true));
}, true);
