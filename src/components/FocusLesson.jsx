import { stepExample, exampleCaption } from "../stepFocus";
import { FocusPath } from "./FocusPath";
import { useState } from "react";
import { courses, lessons } from "../data";
import { stepsFor, traces, practiceFor, mapResult } from "../focusModel";
import { reviewQueue } from "../review";
import { Playground } from "./Playground";
import { Highlight } from "./CodeEditor";
import { Quiz } from "./Learning";
import { ComplexityCheck, ChallengeClock } from "./ChallengeTools";
import "../focus.css";

function MarkedCode({ code, start, term, syntax }) {
  const paint = (value) => (syntax ? <Highlight code={value} /> : value);
  if (start < 0) return <pre>{paint(code)}</pre>;
  const from = code.lastIndexOf("\n", start - 1) + 1;
  const newline = code.indexOf("\n", start + term.length);
  const to = newline < 0 ? code.length : newline;
  const line = (
    <span className="fc-line">
      {paint(code.slice(from, start))}
      <mark>{term}</mark>
      {paint(code.slice(start + term.length, to))}
    </span>
  );
  if (code.length > 400 || code.split("\n").length > 10) {
    const number = code.slice(0, from).split("\n").length;
    return (
      <>
        <small>Zeile {number}</small>
        <pre>{line}</pre>
        <details>
          <summary>Ganzes Beispiel ansehen</summary>
          <pre>
            {paint(code.slice(0, from))}
            {line}
            {paint(code.slice(to))}
          </pre>
        </details>
      </>
    );
  }
  return (
    <pre>
      {paint(code.slice(0, from))}
      {line}
      {paint(code.slice(to))}
    </pre>
  );
}

function Example({ lesson: l }) {
  const [index, setIndex] = useState(0);
  const trace = traces[l.id];
  const steps = stepsFor(l);
  const rows = trace || steps;
  const [start, action, end] = rows[index];
  const [sample, setSample] = useState(0);
  const tests =
    l.course === "js" && !l.browser && !l.testWorkshop && !trace
      ? l.tests
          .filter((t) => JSON.stringify([t.input, t.expected]).length < 160)
          .slice(1, 4)
      : [];

  const map = l.id === "js-map";
  const focus = stepExample(l, index, steps[index] || rows[index]);
  const { code, term } = focus;
  const caption =
    (trace && exampleCaption(l.id, index, rows[index])) ||
    steps[index]?.[1] ||
    [start, action, end].join(" → ");
  const emphasis =
    term && caption.includes(term) ? term : trace ? start : undefined;
  const offset = emphasis ? caption.indexOf(emphasis) : -1;
  const short =
    focus.start >= 0 || (code.split("\n").length <= 10 && code.length <= 400);
  const snippet = (
    <MarkedCode
      {...focus}
      syntax={["java", "js", "python"].includes(l.course)}
    />
  );
  return (
    <>
      <p>
        {map
          ? "Jeder Wert wird verdoppelt. Tippe auf eine Spalte und verfolge die Rechnung."
          : l.description}
      </p>
      <section className="fc-box">
        <div className="fc-row">
          <small>
            {map
              ? "Original → Neues Array"
              : trace
                ? "Ein kurzes Beispiel"
                : "Schritt für Schritt"}
          </small>
          <b>
            {index + 1} / {rows.length}
          </b>
        </div>
        <div className={trace ? "fc-trace" : "fc-parts"}>
          {rows.map(([a, b, c], i) => (
            <button
              type="button"
              key={i}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {trace ? (
                <>
                  <strong>{a}</strong>
                  <span>↓ {b}</span>
                  <b>{c}</b>
                </>
              ) : (
                a
              )}
            </button>
          ))}
        </div>
        <div className="fc-explain" aria-live="polite" aria-atomic="true">
          {offset < 0 ? (
            caption
          ) : (
            <>
              {caption.slice(0, offset)}
              <mark>{emphasis}</mark>
              {caption.slice(offset + emphasis.length)}
            </>
          )}
        </div>
        {rows.length > 1 && (
          <div className="fc-row">
            <button
              className="fc-link"
              disabled={!index}
              onClick={() => setIndex(index - 1)}
            >
              ← Zurück
            </button>
            <button
              className="fc-link"
              onClick={() => setIndex((index + 1) % rows.length)}
            >
              {index === rows.length - 1 ? "Von vorne ↺" : "Weiter →"}
            </button>
          </div>
        )}
        {short ? (
          snippet
        ) : (
          <details>
            <summary>Ganzes Beispiel ansehen</summary>
            {snippet}
          </details>
        )}
        {tests.length > 0 && (
          <details>
            <summary>Ein- und Ausgabe ausprobieren</summary>
            <p>{l.task}</p>
            <div className="fc-parts">
              {tests.map((t, i) => (
                <button
                  key={i}
                  aria-pressed={i === sample}
                  onClick={() => setSample(i)}
                >
                  Fall {i + 1}
                </button>
              ))}
            </div>
            <div className="fc-flow" aria-live="polite">
              <code>{JSON.stringify(tests[sample].input)}</code>
              <span>↓ {l.functionName} ↓</span>
              <code>{JSON.stringify(tests[sample].expected)}</code>
            </div>
          </details>
        )}
        {!trace && rows.length > 1 && (
          <div className="fc-meter" aria-hidden="true">
            {steps.map((_, i) => (
              <i key={i} className={index >= i ? "lit" : ""} />
            ))}
          </div>
        )}
      </section>
      <details>
        <summary>
          {map ? "Was bedeutet der Pfeil =>?" : "Mehr zum Beispiel"}
        </summary>
        {map ? (
          <p>
            Links steht der Parameter. Rechts steht der Ausdruck, den die
            Funktion zurückgibt. Mit geschweiften Klammern brauchst du ein
            ausdrückliches return.
          </p>
        ) : (
          <p>{l.useCase || l.detail || l.note}</p>
        )}
        {l.pitfall && <p>{l.pitfall}</p>}
        {l.terms?.map(([term, text], i) => (
          <p key={i}>
            <b>{term}</b> · {text}
          </p>
        ))}
      </details>
    </>
  );
}

function Practice({ lesson: l, next }) {
  const q = practiceFor(l);
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [hint, setHint] = useState(false);
  const map = q.kind === "map",
    predict = q.kind === "predict";
  function check(v) {
    let ok = v.trim() === q.answer;
    let message =
      q.hint || "Schau dir das Beispiel im ersten Schritt noch einmal an.";
    if (map) {
      const result = mapResult(v);
      ok = result?.join(",") === "7,10,13";
      message = !result
        ? "Nutze preis, einen Operator (+, − oder *) und eine ganze Zahl."
        : "Dein Ergebnis ist [" +
          result.join(", ") +
          "]. " +
          (v.includes("*")
            ? "Du multiplizierst. Der Aufschlag soll immer gleich bleiben."
            : "Vergleiche den ersten Preis mit dem Ziel. Von 4 bis 7 fehlen 3.");
    } else if (predict) {
      try {
        ok ||=
          JSON.stringify(JSON.parse(v)) === q.answer ||
          JSON.parse(q.answer) === v.trim();
      } catch {}
      message = l.hints?.[0] || "Gehe die Eingabe Schritt für Schritt durch.";
    } else if (q.kind === "term")
      message = "Vergleiche die Begriffe unter „Mehr zum Beispiel“.";
    setFeedback({
      ok,
      message: ok
        ? map
          ? "Richtig. Jeder Preis steigt um genau 3 €."
          : "Richtig. Jetzt kannst du dein Wissen selbst testen."
        : message,
    });
  }
  return (
    <section className="fc-box">
      <h2>
        {map
          ? "Preise um 3 € erhöhen"
          : predict
            ? "Welches Ergebnis erwartest du?"
            : q.kind === "term"
              ? "Welcher Begriff passt?"
              : q.kind === "warmup"
                ? "Probiere es aus"
                : "Was fehlt im Beispiel?"}
      </h2>
      {map ? (
        <>
          <p>Ergänze die Rechnung für einen einzelnen Preis.</p>
          <pre>
            const preise = [4, 7, 10];{"\n"}preise.map(preis =&gt; _____);
          </pre>
          <p>
            Ziel <b>[7, 10, 13]</b>
          </p>
        </>
      ) : predict ? (
        <>
          <p>{l.task}</p>
          <small>Eingabe</small>
          <pre>{q.input}</pre>
        </>
      ) : q.kind === "gap" ? (
        <pre>
          {q.before}
          <b>_____</b>
          {q.after}
        </pre>
      ) : (
        <p>{q.source}</p>
      )}
      {q.choices?.length > 1 ? (
        <div className="fc-parts">
          {q.choices.map((c) => (
            <button
              key={c}
              aria-pressed={value === c}
              onClick={() => {
                setValue(c);
                check(c);
              }}
            >
              {c}
            </button>
          ))}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            check(value);
          }}
        >
          <input
            aria-label="Deine Antwort"
            placeholder={
              map
                ? "preis …"
                : predict
                  ? "Rückgabe als JSON"
                  : "Fehlender Begriff"
            }
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setFeedback(null);
            }}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
          />
          <button className="fc-primary" disabled={!value.trim()}>
            Antwort prüfen
          </button>
        </form>
      )}
      {feedback && (
        <p role="status" className={feedback.ok ? "fc-good" : "fc-error"}>
          {feedback.message}
        </p>
      )}
      {feedback?.ok ? (
        <button className="fc-primary" onClick={next}>
          Zum Check →
        </button>
      ) : (
        <>
          <button className="fc-link" onClick={() => setHint(!hint)}>
            {hint ? "Hinweis ausblenden" : "Hinweis anzeigen"}
          </button>
          {hint && (
            <p>
              {map
                ? "Addiere einen festen Betrag."
                : predict
                  ? "Erwarteter Datentyp: " +
                    (Array.isArray(JSON.parse(q.answer))
                      ? "Array"
                      : typeof JSON.parse(q.answer))
                  : q.hint || l.description}
            </p>
          )}
          {feedback && (
            <details>
              <summary>Auflösung</summary>
              <pre>{map ? "preis + 3" : q.answer}</pre>
            </details>
          )}
        </>
      )}
    </section>
  );
}

export function FocusLesson({
  lesson: l,
  initialTab,
  progress,
  record,
  openLesson,
  classic,
}) {
  const [phase, setPhase] = useState(initialTab === "task" ? 2 : 0);
  const [visited, setVisited] = useState(initialTab === "task");
  const [passed, setPassed] = useState(false);
  const [pathOpen, setPathOpen] = useState(false);
  const list = lessons.filter((item) => item.course === l.course);
  const position = list.indexOf(l);
  const queue = reviewQueue(list, progress);
  const js = l.course === "js";
  const next = list[position + 1];
  function change(i) {
    if (i === 2) setVisited(true);
    setPhase(i);
    window.scrollTo(0, 0);
  }
  function verify(id, result) {
    record(id, result);
    setPassed(result);
  }
  return (
    <div className="fc">
      <div className="fc-row">
        <small>
          {courses.find((c) => c.id === l.course).name} / {l.category}
        </small>
        <span>
          {position + 1} von {list.length}
        </span>
      </div>
      <details
        className="fc-path"
        onToggle={(e) => setPathOpen(e.currentTarget.open)}
      >
        <summary>
          Lernpfad & Themen{progress.solved[l.id] ? " · ✓ Gelöst" : ""}
        </summary>
        {pathOpen && (
          <FocusPath
            list={list}
            current={l}
            solved={progress.solved}
            openLesson={openLesson}
          />
        )}
      </details>
      <div className="fc-tabs">
        {["Verstehen", "Üben", "Prüfen"].map((label, i) => (
          <button
            key={label}
            aria-pressed={phase === i}
            onClick={() => change(i)}
          >
            {i + 1} {label}
          </button>
        ))}
      </div>
      <h1>{l.id === "js-map" ? "Was macht .map()?" : l.title}</h1>
      <div hidden={phase !== 0}>
        <Example lesson={l} />
        <button className="fc-primary" onClick={() => change(1)}>
          Jetzt selbst ausprobieren →
        </button>
      </div>
      <div hidden={phase !== 1}>
        <Practice lesson={l} next={() => change(2)} />
      </div>
      <div hidden={phase !== 2}>
        {visited &&
          (js ? (
            <>
              <p>{l.task}</p>
              {l.challenge && <ChallengeClock lesson={l} />}
              <Playground lesson={l} tab="task" record={verify} />
              {l.challenge && <ComplexityCheck lesson={l} />}
            </>
          ) : (
            <>
              <details open>
                <summary>Beispiel zur Frage</summary>
                <pre>{l.example}</pre>
              </details>
              <Quiz lesson={l} record={verify} />
            </>
          ))}
        {!passed &&
          l.hints?.map((hint, i) => (
            <details key={i}>
              <summary>Hinweis {i + 1}</summary>
              <p>{hint}</p>
            </details>
          ))}
        {passed && next && (
          <button className="fc-primary" onClick={() => openLesson(next.id)}>
            Weiter mit {next.name} →
          </button>
        )}
      </div>
      <div className="fc-actions">
        <div className="fc-bottom">
          <button className="fc-link" onClick={classic}>
            Ausführliche Ansicht & Labore
          </button>
        </div>
        {queue.length > 0 && !(phase === 2 && queue[0].lesson.id === l.id) && (
          <button
            className="fc-link"
            onClick={() =>
              queue[0].lesson.id === l.id
                ? change(2)
                : openLesson(queue[0].lesson.id, "task")
            }
          >
            {queue.length} fällig · {queue[0].lesson.name} wiederholen
          </button>
        )}
        <div className="fc-neighbors">
          <button
            className="fc-link"
            hidden={!position}
            onClick={() => openLesson(list[position - 1].id)}
          >
            ← Vorige Lektion
          </button>
          {next && !(phase === 2 && passed) && (
            <button className="fc-link" onClick={() => openLesson(next.id)}>
              Nächste Lektion →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
