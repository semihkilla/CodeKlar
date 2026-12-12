import { useState } from "react";
import { groupTopics } from "../topicGroups";

const pageSize = 5;

export function FocusPath({ list, current, solved, openLesson }) {
  const groups = groupTopics(current.course, list);
  const [topic, setTopic] = useState(current.category);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(() =>
    Math.floor(
      list.filter((l) => l.category === current.category).indexOf(current) /
        pageSize,
    ),
  );
  const group = groups.find((g) => g.categories.includes(topic));
  const search = query.trim().toLowerCase();
  const matches = search
    ? list.filter((l) =>
        [l.title, l.name, l.category].join(" ").toLowerCase().includes(search),
      )
    : group.lessons.filter((l) => l.category === topic);
  const start = page * pageSize;
  function choose(category) {
    setTopic(category);
    setPage(0);
  }
  return (
    <div className="fc-browser">
      <input
        type="search"
        aria-label="Alle Lektionen im Fach durchsuchen"
        placeholder="Im ganzen Fach suchen"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(0);
        }}
      />
      {!search && (
        <>
          {groups.length > 1 && (
            <label>
              Kapitel
              <select
                value={group.id}
                onChange={(e) =>
                  choose(
                    groups.find((g) => g.id === e.target.value).categories[0],
                  )
                }
              >
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {group.categories.length > 1 && (
            <label>
              Thema
              <select value={topic} onChange={(e) => choose(e.target.value)}>
                {group.categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          )}
        </>
      )}
      <div className="fc-row" aria-live="polite">
        <span>
          {search
            ? matches.length + " Treffer"
            : matches.filter((l) => solved[l.id]).length +
              " von " +
              matches.length +
              " gelöst"}
        </span>
        {(search ||
          topic !== current.category ||
          page !== Math.floor(matches.indexOf(current) / pageSize)) && (
          <button
            className="fc-link"
            onClick={() => {
              setQuery("");
              setTopic(current.category);
              setPage(
                Math.floor(
                  list
                    .filter((l) => l.category === current.category)
                    .indexOf(current) / pageSize,
                ),
              );
            }}
          >
            Zur aktuellen Lektion
          </button>
        )}
      </div>
      <div className="fc-list">
        {matches.slice(start, start + pageSize).map((item, i) => (
          <button
            key={item.id}
            aria-current={item.id === current.id ? "step" : undefined}
            onClick={(e) => {
              e.currentTarget.closest("details").open = false;
              openLesson(item.id);
            }}
          >
            <span>
              {solved[item.id] ? "✓" : String(start + i + 1).padStart(2, "0")}
            </span>
            <div>
              {search && <small>{item.category}</small>}
              {item.title}
            </div>
          </button>
        ))}
        {!matches.length && (
          <p>Kein Treffer. Probiere einen kürzeren Suchbegriff.</p>
        )}
      </div>
      {matches.length > pageSize && (
        <div className="fc-row fc-pager">
          <button
            className="fc-link"
            disabled={!page}
            onClick={() => setPage(page - 1)}
          >
            ← Zurück
          </button>
          <span>
            {page + 1} / {Math.ceil(matches.length / pageSize)}
          </span>
          <button
            className="fc-link"
            disabled={start + pageSize >= matches.length}
            onClick={() => setPage(page + 1)}
          >
            Weiter →
          </button>
        </div>
      )}
    </div>
  );
}
