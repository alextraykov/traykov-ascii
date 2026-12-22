// Search on the notes index. Typing is keyboard work done over and over, so rows appear and
// disappear at once: no stagger, no fade.
const query = document.querySelector("[data-notes-query]");
const list = document.querySelector("[data-notes-list]");
const count = document.querySelector("[data-notes-count]");
const empty = document.querySelector("[data-notes-empty]");

if (
  query instanceof HTMLInputElement &&
  list instanceof HTMLElement &&
  count instanceof HTMLOutputElement &&
  empty instanceof HTMLElement
) {
  const items = Array.from(list.querySelectorAll("[data-note-slug]"));
  let indexPromise;
  let filterVersion = 0;

  const normalize = (value) =>
    value
      .toLocaleLowerCase()
      .normalize("NFKD")
      .replace(/\p{Diacritic}/gu, "");

  const loadIndex = () => {
    indexPromise ??= fetch("/notes/search.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Search index returned ${response.status}`);
        return response.json();
      })
      .then((entries) =>
        new Map(
          entries.map((entry) => [
            entry.slug,
            normalize([entry.title, entry.summary, entry.tags.join(" "), entry.text].join(" "))
          ])
        )
      );

    return indexPromise;
  };

  const filter = async () => {
    const version = ++filterVersion;
    const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    let index;
    try {
      index = terms.length > 0 ? await loadIndex() : new Map();
    } catch (error) {
      if (version === filterVersion) throw error;
      return;
    }
    if (version !== filterVersion) return;

    let visible = 0;
    items.forEach((item) => {
      const haystack = index.get(item.getAttribute("data-note-slug") ?? "") ?? "";
      item.hidden = !terms.every((term) => haystack.includes(term));
      if (!item.hidden) visible += 1;
    });

    count.hidden = terms.length === 0;
    count.value = terms.length === 0 ? "" : visible === 0 ? "No notes match" : `${visible} ${visible === 1 ? "note" : "notes"}`;
    empty.hidden = visible > 0;
    const emptyText = empty.querySelector("[data-notes-empty-text]");
    if (emptyText) emptyText.textContent = `No notes about “${query.value.trim()}” yet. Try a shorter word.`;
  };

  query.addEventListener("input", () => {
    filter().catch(() => {
      count.hidden = false;
      count.value = "Search isn’t available right now";
    });
  });

  const disclosure = query.closest("details");
  disclosure?.addEventListener("toggle", () => {
    if (disclosure.open || !query.value) return;
    query.value = "";
    filter().catch(() => {
      count.hidden = true;
      count.value = "";
    });
  });
}
