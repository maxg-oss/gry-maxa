// Silnik strony. Żeby dodać grę, zmień tylko plik gry.js.
{
const TEKSTY = {
  pl: {
    marka: "Gry Maxa",
    h1: "Nazywam się Max, mam 10\u00a0lat i\u00a0tworzę gry.",
    p1: "Wymyślam moje światy i ich mechaniki.",
    p2: "Używam Claude + Higgsfield AI, ale w każdej grze sam projektuję postacie i ważne obiekty.",
    szkic: "Mój szkic", wgrze: "W grze", suwak: "Przesuń między szkicem a grą",
    gry: "Gry", zagraj: "Zagraj", szkiceAutora: "Szkice autora", szkiceDo: "Szkice do gry",
    wroc: "Wszystkie gry", brak: "Nie ma takiej gry.",
    blad: "Lista gier się nie wczytała. Sprawdź przecinki, klamry i cudzysłowy w pliku gry.js.",
  },
  en: {
    marka: "Max's Games",
    h1: "My name is Max, I'm 10\u00a0years old and I make games.",
    p1: "I invent my own worlds and how they work.",
    p2: "I use Claude + Higgsfield AI, but in every game I design the characters and important objects myself.",
    szkic: "My sketch", wgrze: "In the game", suwak: "Slide between the sketch and the game",
    gry: "Games", zagraj: "Play", szkiceAutora: "Author's sketches", szkiceDo: "Sketches for",
    wroc: "All games", brak: "There is no such game.",
    blad: "The list of games did not load. Check the commas, braces and quotes in gry.js.",
  },
};
const parametry = new URLSearchParams(location.search);
const zapisany = () => { try { return localStorage.getItem("strona-jezyk"); } catch { return null; } };
let jezyk = [parametry.get("lang"), zapisany(), "pl"].find(j => Object.hasOwn(TEKSTY, j ?? ""));
const t = klucz => TEKSTY[jezyk][klucz];
const tekst = x => typeof x === "string" ? x : x?.[jezyk] || x?.pl || "";

const el = (znacznik, atrybuty = {}, ...dzieci) => {
  const e = document.createElement(znacznik);
  for (const [k, v] of Object.entries(atrybuty)) e.setAttribute(k, v);
  e.append(...dzieci);
  return e;
};
const gry = typeof GRY === "undefined" ? null : GRY;
const adres = gra => `gry/${encodeURIComponent(gra.folder)}/`;
const plik = (gra, nazwa) => adres(gra) + "szkice/" + encodeURIComponent(nazwa);
// index.html w adresie: działa też po otwarciu strony z dysku
const graj = gra => el("a", { class: "graj", href: adres(gra) + "index.html", "aria-label": `${t("zagraj")}: ${tekst(gra.tytul)}` }, t("zagraj"));

const pokazListe = lista => {
  if (!gry) return lista.replaceChildren(el("p", {}, t("blad")));
  lista.replaceChildren(...gry.map(gra => {
    const szkice = gra.szkice || [];
    const opis = el("div", {}, el("h3", {}, tekst(gra.tytul)), el("p", {}, tekst(gra.opis)));
    if (tekst(gra.uwaga)) opis.append(el("p", { class: "uwaga" }, tekst(gra.uwaga)));
    const wiersz = el("article", { class: "gra" },
      el("a", { class: "okladka", href: adres(gra) + "index.html", tabindex: "-1", "aria-hidden": "true" },
        el("img", { src: adres(gra) + encodeURIComponent(gra.okladka), alt: "" })));
    wiersz.append(el("a", { class: "kartka", href: "szkice.html?gra=" + encodeURIComponent(gra.folder) },
      el("span", { class: "rysunki" }, ...szkice.slice(0, 4).map(s => el("img", { src: plik(gra, s.plik), alt: "", loading: "lazy" }))),
      el("strong", {}, t("szkiceAutora"))));
    wiersz.append(el("div", { class: "opis" }, opis, graj(gra)));
    return wiersz;
  }));
};

const pokazSzkice = strona => {
  const gra = gry?.find(g => g.folder === parametry.get("gra"));
  const wroc = el("a", { class: "wroc", href: "index.html#gry" }, t("wroc"));
  if (!gra) return strona.replaceChildren(el("h1", {}, t(gry ? "brak" : "blad")), el("div", { class: "pod" }, wroc));
  const naglowek = `${t("szkiceDo")} ${tekst(gra.tytul)}`;
  document.title = `${naglowek} | ${t("marka")}`;
  const obraz = (nazwa, podpis, opis) => el("figure", {},
    el("a", { href: plik(gra, nazwa) }, el("img", { src: plik(gra, nazwa), alt: opis })), el("figcaption", {}, podpis));
  strona.replaceChildren(el("h1", {}, naglowek), el("div", { class: "pod" }, graj(gra), wroc),
    ...(gra.szkice || []).map(s => {
      const nazwa = tekst(s.nazwa);
      const dwa = el("div", { class: s.wGrze ? "dwa" : "dwa jeden" }, obraz(s.plik, t("szkic"), `${nazwa}: ${t("szkic")}`));
      if (s.wGrze) dwa.append(obraz(s.wGrze, t("wgrze"), `${nazwa}: ${t("wgrze")}`));
      return el("section", { class: "para" }, el("h2", {}, nazwa), dwa);
    }));
};

const pokaz = () => {
  document.documentElement.lang = jezyk;
  document.title = t("marka");
  for (const e of document.querySelectorAll("[data-t]")) e.textContent = t(e.dataset.t);
  for (const e of document.querySelectorAll("[data-aria]")) e.setAttribute("aria-label", t(e.dataset.aria));
  for (const b of document.querySelectorAll("[data-jezyk]")) b.setAttribute("aria-pressed", b.dataset.jezyk === jezyk);
  const lista = document.getElementById("lista"), szkice = document.getElementById("szkice");
  if (lista) pokazListe(lista);
  if (szkice) pokazSzkice(szkice);
};
for (const b of document.querySelectorAll("[data-jezyk]")) b.addEventListener("click", () => {
  jezyk = b.dataset.jezyk;
  try { localStorage.setItem("strona-jezyk", jezyk); } catch {}
  pokaz();
});

const suwak = document.getElementById("suwak");
if (suwak) {
  const ustaw = () => suwak.parentElement.style.setProperty("--x", suwak.value + "%");
  suwak.addEventListener("input", ustaw);
  ustaw();
}

// Łańcuch z nierównych kółek, rysowany jak kredką
const sekcja = document.querySelector(".gry");
if (sekcja) {
  const los = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
  let kolka = "";
  for (let i = 0; i < 180; i++) {
    const x = i * 17, y = 15 + (los(i) - .5) * 5;
    kolka += `<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="${(10 + los(i + 200) * 2.5).toFixed(1)}" ry="${(8 + los(i + 400) * 2.5).toFixed(1)}" transform="rotate(${(-35 + los(i + 600) * 30).toFixed(0)} ${x} ${y.toFixed(1)})"/>`;
  }
  sekcja.insertAdjacentHTML("afterbegin", `<svg class="lancuch" aria-hidden="true"><g fill="none" stroke="#f0531c" stroke-width="3">${kolka}</g></svg>`);
}
pokaz();
}
