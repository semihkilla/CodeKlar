// Short examples for the visual walkthrough. The assessed task still uses
// the original lesson. A target can specify an occurrence for repeated code.
const demos = {
  "js-variables": [
    "const start = 10;\nlet stand = start;\nstand = stand + 5;",
    ["const start = 10", "let stand = start", "stand + 5"],
  ],
  "js-map": [
    "const zahlen = [1, 2, 3];\nconst neu = zahlen.map(\n  zahl => zahl * 2\n);",
    ["1", "2", "3"],
  ],
  "js-filter": [
    "const zahlen = [1, 2, 3, 4];\nconst gerade = zahlen.filter(\n  zahl => zahl % 2 === 0\n);",
    ["1", "2", "3", "4"],
  ],
  "js-array-reduce": [
    "const summe = [1, 2, 3].reduce(\n  (s, n) => s + n, 0\n);",
    ["1", "2", "3"],
  ],
  "js-for": [
    "for (let i = 0; i < 2; i++) {\n  console.log(i);\n}",
    ["let i = 0", "i++", "i < 2"],
  ],
  "python-variables": [null, ["punkte = 3", "punkte + 2", "print(punkte)"]],
  "java-hello": [
    null,
    ["main(String[] args)", 'System.out.println("Hallo Java")'],
  ],
  "css-selector": [
    '<p class="info">Hallo</p>\n<style>\n  .info { color: orange; }\n</style>',
    ['class="info"', ".info"],
  ],
  "sql-where": [
    "-- Alter: 17, 18, 25\nSELECT name FROM personen\nWHERE alter >= 18;",
    ["17", "18", "25"],
  ],
  "react-state": [
    null,
    [
      "useState(0)",
      "setZahl(vorher => vorher + 1)",
      ["setZahl(vorher => vorher + 1)", 1],
    ],
  ],
  "angular-binding": [
    '<button [disabled]="gesperrt">OK</button>\n\n// false → aktiv\n// true → gesperrt',
    ["false", "true"],
  ],
  "spring-get": [
    '@GetMapping("/info")\nString info() {\n  return "OK";\n}',
    ['@GetMapping("/info")', 'return "OK"'],
  ],
  "c-pointer": [
    'int x = 7;\nint *p = &x;\nprintf("%d", *p);',
    ["int x = 7", "&x", ["*p", 1]],
  ],
  "docker-from": [null, ["FROM python:3.12-slim", "COPY app.py ."]],
  "linux-terminal": [
    "Terminalfenster\nShell-Befehl: pwd\nAusgabe: /home/alex",
    ["Terminalfenster", "pwd"],
  ],
  "macos-terminal": [
    "Terminal.app\nzsh-Befehl: pwd\nAusgabe: /Users/alex",
    ["Terminal.app", "pwd"],
  ],
  "windows-shell": [
    "Windows Terminal\nTab 1 · cmd\nTab 2 · PowerShell",
    ["cmd", "PowerShell"],
  ],
  "computer-bit": [
    "1 Bit  → 2 Möglichkeiten\n2 Bits → 4 Möglichkeiten\n3 Bits → 8 Möglichkeiten",
    ["1 Bit", "2 Bits", "3 Bits"],
  ],
  "computer-binary": [
    "101₂ = 1 × 4 + 0 × 2 + 1 × 1\n     = 5",
    ["1 × 4", "0 × 2", "1 × 1"],
  ],
  "physics-units": [
    "Strecke s = 10 m\nZeit t = 2 s\nMasse m = 3 kg",
    ["10 m", "2 s", "3 kg"],
  ],
  "electrical-voltage": [
    "U = 5 V − 2 V = 3 V\nU = 5 V − 5 V = 0 V",
    ["5 V − 2 V", "5 V − 5 V"],
  ],
  "networking-packets": [
    "Nachricht: A B\nAnkunft:   B A\nTCP ordnet: A B",
    ["Nachricht: A B", "Ankunft:   B A", "TCP ordnet: A B"],
  ],
  "cloud-models": [null, ["IaaS", "PaaS", "SaaS"]],
  "cybersecurity-goals": [
    null,
    [
      "Nur Berechtigte lesen",
      "Änderungen sind kontrolliert",
      "Dienst bleibt nutzbar",
    ],
  ],
  "reverse-purpose": [
    "Eingabe: 3\nAusgabe: 6\nVermutung: × 2 oder + 3?",
    ["Eingabe: 3", "Ausgabe: 6", "× 2 oder + 3"],
  ],
};
const targets = {
  "java-variables": ["int", "punkte = 3", "punkte = punkte + 2"],
  "java-for": ["int i = 0", "i < 3", "i++"],
  "java-if": ["saldo = 8", "saldo >= 10", "else"],
  "python-if": ["punkte >= 90", "elif punkte >= 60", "else"],
  "python-closure": ["multiplikator(2)", "multiplikator(3)", "n * faktor"],
  "js-while": ["while (i <= n)", "ergebnis += i", "i++"],
  "js-if": ["if", "return 0;", "else"],
};
export function stepExample(l, index, [label, text], original = false) {
  const demo = original ? null : demos[l.id];
  const code = demo?.[0] ?? l.example;
  const target = (demo?.[1] ?? targets[l.id])?.[index];
  if (target) {
    const [term, n] = Array.isArray(target) ? target : [target, 0];
    const start = n
      ? code.indexOf(term, code.indexOf(term) + term.length)
      : code.indexOf(term);
    if (start >= 0) return { code, start, term };
  }
  // Prefer literal expressions and identifiers with whole-token boundaries.
  // Do not infer a line number from the position of a prose explanation.
  const word = /[\p{L}\p{N}_$]+/gu;
  const skip =
    /^(der|die|das|eine?|einem|einer|einen|den|dem|des|mit|als|zum|zur|und|oder|ist|bei|für|aus|auf|von|nach|wird|vor|nur|sie|hier|dann|wie|sind|ohne|nicht|man|derzeit|sich|kann|durch|auch|wenn|the|das|der|wieder|dieser|diese|wird|du|wir|einfach|ihre|unter|text|wert|beispiel|begriff|merke|einordnung)$/i;
  const explicit = !/^\d+$/.test(label) && !skip.test(label);
  const tokens = [...text.matchAll(word)]
    .filter(([w]) => w.length >= 3 && !skip.test(w))
    .sort((a, b) => b[0].length - a[0].length);
  const options = [
    ...(explicit ? [label] : []),
    ...(text.match(/[\w.]+\s*(?:===|!==|>=|<=|==|!=|<|>|\+=)\s*[\w.]+/g) || []),
    ...tokens.map((t) => t[0]),
  ];
  for (const term of options) {
    if (!term || !code.includes(term)) continue;
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = code.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}_$])" + escaped + "(?![\\p{L}\\p{N}_$])",
        "u",
      ),
    );
    if (match) return { code, start: match.index, term };
  }
  return { code, start: -1, term: explicit ? label : tokens[0]?.[0] };
}

export function exampleCaption(id, index, [start, action, end]) {
  const descriptions = {
    "css-selector": [
      "Das Element p trägt die Klasse info.",
      "Der Punkt vor info wählt alle Elemente dieser Klasse aus.",
    ][index],
    "angular-binding": [
      "Bei false bleibt der Button aktiv.",
      "Bei true sperrt disabled den Button.",
    ][index],
    "spring-get": [
      "Eine GET-Anfrage an /info startet diese Methode.",
      "Die Methode liefert den Text OK zurück.",
    ][index],
    "docker-from": [
      "FROM legt das Basis-Image fest.",
      "COPY kopiert app.py in das Arbeitsverzeichnis.",
    ][index],
    "linux-terminal": [
      "Das Terminalfenster zeigt Ein- und Ausgaben.",
      "Die Shell führt pwd aus und zeigt den aktuellen Pfad.",
    ][index],
    "macos-terminal": [
      "Terminal.app öffnet das Fenster.",
      "In zsh zeigt pwd den aktuellen Pfad an.",
    ][index],
    "windows-shell": [
      "Im ersten Tab läuft cmd.",
      "Im zweiten Tab läuft PowerShell.",
    ][index],
    "networking-packets": [
      "Die Nachricht besteht aus A und B.",
      "B kann vor A ankommen.",
      "TCP rekonstruiert die ursprüngliche Reihenfolge.",
    ][index],
    "reverse-purpose": [
      "Wir geben 3 ein.",
      "Das Programm liefert 6.",
      "Beide Regeln passen. Eine weitere Eingabe kann sie unterscheiden.",
    ][index],
    "js-map": `Für zahl = ${start} entsteht ${end}. Das Original bleibt [1, 2, 3].`,
    "js-filter": `${start} ist ${end === "ja" ? "gerade und bleibt im Ergebnis" : "ungerade und fällt heraus"}.`,
    "js-array-reduce": `Zur bisherigen Summe ${start} kommt ${index + 1} hinzu. Die neue Summe ist ${end}.`,
    "js-for": [
      "Die Schleife startet mit i = 0.",
      "i++ erhöht i von 0 auf 1.",
      "Bei i = 2 ist i < 2 falsch. Die Schleife endet.",
    ][index],
    "react-state": [
      "Der Startwert ist 0.",
      "Die erste Aktualisierung erhöht 0 auf 1.",
      "Die zweite Aktualisierung verwendet 1 und liefert 2.",
    ][index],
    "java-hello": [
      "Java startet in der Methode main.",
      "println gibt Hallo Java aus und wechselt die Zeile.",
    ][index],
    "python-variables": [
      "punkte erhält den Startwert 3.",
      "punkte + 2 ergibt 5. Der neue Wert wird gespeichert.",
      "print(punkte) gibt 5 aus.",
    ][index],
    "js-variables": [
      "const bindet start an 10.",
      "let legt die veränderliche Variable stand an.",
      "stand + 5 ergibt 15 und ersetzt den alten Wert.",
    ][index],
    "sql-where": `Alter ${start} erfüllt die Bedingung ≥ 18${end === "ja" ? "" : " nicht"}.`,
    "computer-binary": `Die Ziffer ${start} trägt ${end} zur Summe bei. Insgesamt ergibt sich 4 + 0 + 1 = 5.`,
    "computer-bit": `${start} erlaubt ${end} unterschiedliche Muster.`,
    "physics-units": `Die Einheit für ${start} ist ${action}. Ihr Zeichen ist ${end}.`,
    "electrical-voltage": `Die Spannungsdifferenz beträgt ${start} ${action} = ${end}.`,
    "c-pointer": [
      "x speichert die Zahl 7.",
      "&x liefert die Adresse von x. Der Zeiger p speichert sie.",
      "*p liest den Wert an dieser Adresse, also 7.",
    ][index],
  };
  return descriptions[id];
}
