/*
  LISTA GIER
  ==========
  To jedyny plik, który zmieniasz, gdy dodajesz nową grę.

  1. Wgraj folder z grą do folderu „gry”, np. gry/moja-gra/
     (w środku: index.html, okladka.jpg i folder szkice).
  2. Skopiuj WZÓR poniżej, wklej go zaraz pod linią „const GRY = [”
     i zmień teksty. Gra na górze listy jest na górze strony.

  WZÓR:

  {
    folder: "moja-gra",
    okladka: "okladka.jpg",
    tytul: { pl: "Moja gra", en: "My game" },
    opis: { pl: "O czym jest gra.", en: "What the game is about." },
    uwaga: { pl: "", en: "The game is in Polish." },
    szkice: [
      { plik: "bohater.jpg", wGrze: "bohater-w-grze.jpg", nazwa: { pl: "Bohater", en: "Hero" } },
    ],
  },

  „wGrze” to obrazek tej samej rzeczy z gry. Jeśli go nie masz, usuń ten kawałek.
  Pamiętaj o przecinku po każdej klamrze }, i o cudzysłowach.
*/

const GRY = [
  {
    folder: "legendy-ostrza",
    okladka: "okladka.jpg",
    tytul: { pl: "Legendy Ostrza", en: "Legendy Ostrza (Legends of the Blade)" },
    opis: {
      pl: "Shogun Cienia, Kolczak, Czarnoksiężnik, smok i Diabeł z ognistej katedry władają krainą. Odbierz im broń.",
      en: "The Shadow Shogun, Kolczak the Spiked, the Warlock, a dragon and the Devil of the burning cathedral rule the land. Take their weapons from them.",
    },
    uwaga: {
      pl: "Gra 3D na komputer i telefon.",
      en: "3D game for computer and phone. The game itself is in Polish.",
    },
    szkice: [
      { plik: "katedra.jpg", wGrze: "katedra-w-grze.jpg", nazwa: { pl: "Katedra Diabła", en: "The Devil's Cathedral" } },
      { plik: "smok.jpg", wGrze: "smok-w-grze.jpg", nazwa: { pl: "Smok", en: "The dragon" } },
      { plik: "kolczak.jpg", wGrze: "kolczak-w-grze.jpg", nazwa: { pl: "Kolczak", en: "Kolczak the Spiked" } },
      { plik: "wieza.jpg", wGrze: "wieza-w-grze.jpg", nazwa: { pl: "Wieża Czarnoksiężnika", en: "The Warlock's Tower" } },
    ],
  },
];
