import { computerGuides } from "./computerGuides.js";

// Each row shows an input, an operation and its result.
export const traces = {
  "js-variables": [
    ["start", "const", "10"],
    ["stand", "let", "10"],
    ["stand", "+ 5", "15"],
  ],
  "css-selector": [
    ["p", "Klasse", "info"],
    [".info", "trifft", "p"],
  ],
  "sql-where": [
    ["17", "≥ 18", "nein"],
    ["18", "≥ 18", "ja"],
    ["25", "≥ 18", "ja"],
  ],
  "react-state": [
    ["Start", "Wert", "0"],
    ["1. Update", "+ 1", "1"],
    ["2. Update", "+ 1", "2"],
  ],
  "angular-binding": [
    ["false", "disabled", "aktiv"],
    ["true", "disabled", "gesperrt"],
  ],
  "spring-get": [
    ["GET", "/info", "Methode"],
    ["Text", "Antwort", "OK"],
  ],
  "c-pointer": [
    ["x", "Wert", "7"],
    ["p", "Adresse", "&x"],
    ["*p", "Wert", "7"],
  ],
  "docker-from": [
    ["FROM", "wählt", "Basis"],
    ["COPY", "ergänzt", "Datei"],
  ],
  "linux-terminal": [
    ["Fenster", "Terminal", "Text"],
    ["Befehl", "Shell", "Aktion"],
  ],
  "macos-terminal": [
    ["Fenster", "Terminal", "Text"],
    ["Befehl", "zsh", "Aktion"],
  ],
  "windows-shell": [
    ["Terminal", "Tab 1", "cmd"],
    ["Terminal", "Tab 2", "PowerShell"],
  ],
  "electrical-voltage": [
    ["5 V", "− 2 V", "3 V"],
    ["5 V", "− 5 V", "0 V"],
  ],
  "networking-packets": [
    ["Text", "teilen", "A B"],
    ["Pakete", "senden", "B A"],
    ["Ordnen", "TCP", "A B"],
  ],
  "cloud-models": [
    ["IaaS", "mieten", "VM"],
    ["PaaS", "nutzen", "Plattform"],
    ["SaaS", "nutzen", "App"],
  ],
  "cybersecurity-goals": [
    ["Geheim", "lesen", "wer?"],
    ["Korrekt", "ändern", "wer?"],
    ["Online", "Zugriff", "wann?"],
  ],
  "reverse-purpose": [
    ["Eingabe", "Beispiel", "3"],
    ["Ausgabe", "beobachten", "6"],
    ["Annahme", "testen", "× 2?"],
  ],

  "js-map": [
    ["1", "× 2", "2"],
    ["2", "× 2", "4"],
    ["3", "× 2", "6"],
  ],
  "js-filter": [
    ["1", "gerade?", "nein"],
    ["2", "gerade?", "ja"],
    ["3", "gerade?", "nein"],
    ["4", "gerade?", "ja"],
  ],
  "js-array-reduce": [
    ["0", "+ 1", "1"],
    ["1", "+ 2", "3"],
    ["3", "+ 3", "6"],
  ],
  "js-for": [
    ["i = 0", "i < 2", "ja"],
    ["i = 1", "i < 2", "ja"],
    ["i = 2", "i < 2", "nein"],
  ],
  "python-variables": [
    ["Start", "punkte", "3"],
    ["3", "+ 2", "5"],
    ["5", "print", "5"],
  ],
  "java-hello": [
    ["main", "startet", "Code"],
    ["Text", "println", "Zeile"],
  ],
  "computer-bit": [
    ["1 Bit", "2¹", "2"],
    ["2 Bit", "2²", "4"],
    ["3 Bit", "2³", "8"],
  ],
  "computer-binary": [
    ["1", "× 4", "4"],
    ["0", "× 2", "0"],
    ["1", "× 1", "1"],
  ],
  "physics-units": [
    ["Strecke", "Meter", "m"],
    ["Zeit", "Sekunde", "s"],
    ["Masse", "Kilo­gramm", "kg"],
  ],
};
export function stepsFor(l) {
  const guide = l.guide || computerGuides[l.id];
  if (guide?.[1]?.length)
    return guide[1].map((text, i) => [String(i + 1), text]);
  return l.parts.length ? l.parts : [["1", l.description]];
}
export function mapResult(value) {
  const m = value
    .trim()
    .replaceAll("−", "-")
    .match(/^(preis|\d{1,5})\s*([+*-])\s*(preis|\d{1,5})$/);
  if (!m) return null;
  return [4, 7, 10].map((price) => {
    const a = m[1] === "preis" ? price : Number(m[1]),
      b = m[3] === "preis" ? price : Number(m[3]);
    return m[2] === "+" ? a + b : m[2] === "-" ? a - b : a * b;
  });
}
const warmups = {
  "js-variables": [
    "let x = 7; x = x + 3; Welchen Wert hat x jetzt?",
    ["7", "10", "3"],
    1,
    "Die zweite Zuweisung verwendet den bisherigen Wert 7.",
  ],
  "java-hello": [
    "Was trennt zwei Aufrufe von println in der Konsole?",
    ["Leerzeichen", "Zeilenumbruch", "Komma"],
    1,
    "println wechselt nach dem Text in die nächste Zeile.",
  ],
  "python-variables": [
    "punkte = 8. Was zeigt print(punkte + 2)?",
    ["10", "8", "punkte"],
    0,
    "Die Summe wird vor der Ausgabe berechnet.",
  ],
  "physics-units": [
    "Die Stoppuhr zeigt 12 s. Wofür steht die 12?",
    ["Einheit", "Messgerät", "Zahlenwert"],
    2,
    "s ist die Einheit. Die Zahl davor gibt an, wie viele Sekunden es sind.",
  ],
  "computer-bit": [
    "Wie viele verschiedene Muster haben vier Schalter mit je zwei Zuständen?",
    ["8", "16", "4"],
    1,
    "Jeder Schalter verdoppelt die Anzahl. Rechne 2 × 2 × 2 × 2.",
  ],
  "sql-where": [
    "WHERE alter >= 18. Welche Werte bleiben aus 16, 18 und 22?",
    ["22", "16, 18", "18, 22"],
    2,
    "Das Gleichheitszeichen schließt den Grenzwert ein.",
  ],
  "css-selector": [
    "Welcher Selektor trifft die Klasse warnung?",
    ["#warnung", ".warnung", "warnung"],
    1,
    "Der Punkt markiert eine Klasse, die Raute eine ID.",
  ],
  "react-state": [
    "Ein Zähler startet bei 5. Jeder Klick erhöht ihn um 1. Was siehst du nach zwei Klicks?",
    ["7", "5", "6"],
    0,
    "Beide Klicks erhöhen den letzten Stand um eins.",
  ],
  "angular-binding": [
    "[disabled] ist true. Ist der Button bedienbar?",
    ["Ja", "Nein"],
    1,
    "true aktiviert die Sperre.",
  ],
  "spring-get": [
    'Welche Anfrage passt zu @GetMapping("/info") ohne weiteren Pfadpräfix?',
    ["POST /info", "GET /start", "GET /info"],
    2,
    "HTTP-Methode und Pfad müssen beide passen.",
  ],
  "c-pointer": [
    "int x = 9; int *p = &x; Welchen Wert hat *p?",
    ["9", "Die Adresse von x"],
    0,
    "p enthält die Adresse. *p liest den Wert an dieser Adresse.",
  ],
  "docker-from": [
    "Welche Anweisung wählt das Basis-Image einer Build-Stufe?",
    ["COPY", "FROM", "RUN"],
    1,
    "COPY fügt Dateien hinzu. FROM beginnt die Stufe.",
  ],
  "linux-terminal": [
    "Wer wertet einen eingegebenen Shell-Befehl aus?",
    ["Terminalfenster", "Shell"],
    1,
    "Das Terminal zeigt Text an. Die Shell interpretiert die Eingabe.",
  ],
  "macos-terminal": [
    "Welches davon ist eine Shell?",
    ["zsh", "Terminal.app"],
    0,
    "Terminal.app stellt das Fenster für die Shell bereit.",
  ],
  "windows-shell": [
    "Worin kannst du cmd und PowerShell in zwei Tabs öffnen?",
    ["Editor", "Windows Terminal"],
    1,
    "Windows Terminal kann verschiedene Shells beherbergen.",
  ],
  "electrical-voltage": [
    "Punkt A liegt bei 9 V und B bei 4 V. Was ergibt A minus B?",
    ["13 V", "4 V", "5 V"],
    2,
    "Die Differenz der Potenziale ist 9 V minus 4 V.",
  ],
  "networking-packets": [
    "Zwei TCP-Segmente kommen vertauscht an. Was hilft beim Sortieren?",
    ["Sequenznummern", "Bildschirmgröße"],
    0,
    "Sequenznummern beschreiben die Position der Daten im Bytestrom.",
  ],
  "cloud-models": [
    "Du nutzt eine fertige Mail-App im Browser. Welches Modell passt?",
    ["IaaS", "SaaS", "PaaS"],
    1,
    "Du verwendest fertige Software.",
  ],
  "cybersecurity-goals": [
    "Eine Datei wurde unbemerkt verändert. Welches Schutzziel ist verletzt?",
    ["Verfügbarkeit", "Vertraulichkeit", "Integrität"],
    2,
    "Integrität schützt vor unbemerkten unzulässigen Änderungen.",
  ],
  "reverse-purpose": [
    "Auf 3 folgt 6. Was unterscheidet die Regeln +3 und ×2?",
    ["Noch einmal 3 eingeben", "Mit 4 testen"],
    1,
    "Bei 4 liefern die Regeln 7 und 8.",
  ],
};

export function practiceFor(l) {
  if (warmups[l.id]) {
    const [source, choices, index, hint] = warmups[l.id];
    return { kind: "warmup", source, choices, answer: choices[index], hint };
  }
  if (l.id === "js-map") return { kind: "map" };
  const sample = l.challenge?.sample || l.tests?.[0];
  if (
    l.course === "js" &&
    !l.browser &&
    !l.testWorkshop &&
    sample &&
    sample.expected !== undefined &&
    JSON.stringify(sample.expected).length < 65 &&
    JSON.stringify(sample.input ?? null).length < 200
  ) {
    return {
      kind: "predict",
      input: JSON.stringify(sample.input ?? null),
      answer: JSON.stringify(sample.expected),
    };
  }
  const terms = (l.terms || []).filter(
    ([key, text]) => key.length < 35 && text.length < 230,
  );
  if (terms.length >= 2) {
    const choices = [...new Set(terms.map((t) => t[0]))].slice(0, 3);
    const index =
      [...l.id].reduce((n, c) => n + c.charCodeAt(0), 0) % choices.length;
    const answer = choices[index];
    if (choices.length > 1)
      return {
        kind: "term",
        choices,
        answer,
        source: terms.find((t) => t[0] === answer)[1],
      };
  }
  // Recall a missing term from the preceding example. Use a sentence when
  // the source contains long programs or multiple project files.
  const source =
    [l.example, l.description, ...stepsFor(l).map((s) => s[1])].find(
      (s) =>
        typeof s === "string" &&
        s.length < 360 &&
        !/^Von [0-9]/.test(s) &&
        /[\p{L}]{3}/u.test(s),
    ) || l.description;
  const tokens = [...source.matchAll(/[\p{L}_][\p{L}\d_]{2,}/gu)];
  const skip =
    /^(der|die|das|eine?|einer|einem|mit|bei|und|oder|wird|ist|werden|von|für|ohne|als|aus|den|dem|des|sind|auf|wenn|nicht|dann|wie|nur|zum|dass|kann|sich|durch|auch|unter|über|nach|dein|deine|einen|deinen|the|einfach)$/i;
  const useful = tokens.filter((t) => !skip.test(t[0]));
  const chosen =
    useful.find((t) => l.title.toLowerCase().includes(t[0].toLowerCase())) ||
    useful.find((t) => t[0].length >= 5) ||
    useful[0] ||
    tokens[0];
  if (!chosen)
    return { kind: "recall", source: l.title, answer: l.description };
  const answer = chosen[0],
    alternatives = [
      ...new Set(useful.map((t) => t[0]).filter((t) => t !== answer)),
    ].slice(0, 2);
  const choices = [...alternatives];
  choices.splice(
    [...l.id].reduce((a, c) => a + c.charCodeAt(0), 0) %
      (alternatives.length + 1),
    0,
    answer,
  );
  return {
    kind: "gap",
    before: source.slice(0, chosen.index),
    after: source.slice(chosen.index + answer.length),
    answer,
    choices,
  };
}
