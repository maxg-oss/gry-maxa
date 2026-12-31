# Gry Maxa

Strona z grami przeglądarkowymi i autorskimi szkicami. Po polsku i po angielsku.

## Jak włączyć stronę na GitHubie (raz)

1. Na github.com kliknij **New repository**. Wpisz nazwę, np. `gry-maxa`, zaznacz **Public** i kliknij **Create repository**.
   Nazwa konta będzie widoczna w adresie strony, więc lepiej, żeby nie zawierała nazwiska.
2. Kliknij **uploading an existing file** i przeciągnij tam **zawartość** tego folderu (nie sam folder). Plik `index.html` ma być na samej górze. Kliknij **Commit changes**.
3. Wejdź w **Settings → Pages**. W **Source** wybierz **Deploy from a branch**, potem gałąź **main** i folder **/ (root)**. Kliknij **Save**.
4. Po kilku minutach strona będzie pod adresem `https://NAZWA-KONTA.github.io/gry-maxa/`.

## Jak dodać nową grę

1. Przygotuj folder, np. `moja-gra` (małe litery, bez spacji i polskich znaków):

   ```
   moja-gra/
     index.html        ← gra
     okladka.jpg       ← obrazek 16:9, np. 1920 × 1080
     szkice/
       bohater.jpg         ← szkic
       bohater-w-grze.jpg  ← to samo w grze (nie musi być)
   ```

2. Na GitHubie wejdź do folderu `gry`, kliknij **Add file → Upload files** i przeciągnij tam folder `moja-gra`.
3. Otwórz plik `gry.js`, kliknij ołówek, skopiuj WZÓR z góry pliku pod linię `const GRY = [` i zmień teksty. Kliknij **Commit changes**.

Link do gry i strona ze szkicami zrobią się same.

## Dobrze wiedzieć

- Wielkość liter w nazwach plików ma znaczenie: `Smok.jpg` i `smok.jpg` to dwa różne pliki.
- Jeśli zamiast gier widać komunikat o błędzie, w `gry.js` brakuje przecinka, klamry albo cudzysłowu.
- Nową wersję gry wgrywasz tak samo: plik `index.html` w folderze gry zostanie zastąpiony. Zapisy graczy zostają w ich przeglądarkach.
- Link od razu po angielsku: dopisz `?lang=en` na końcu adresu.
