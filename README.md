# Atlas Polskich Lasów 

Interaktywny atlas przyrodniczy prezentujący wybrane gatunki flory, grzybów oraz fauny polskich lasów. Projekt stanowi migrację oraz rozbudowę wcześniejszej statycznej wersji strony do architektury **React** wraz z automatycznym budowaniem i wdrażaniem za pomocą **GitHub Actions**.

## Linki do projektu
- **Repozytorium GitHub:** https://github.com/Hubert0011/atlas_lesny_react
- **Opublikowana strona (GitHub Pages):** https://hubert0011.github.io/atlas_lesny_react/

## Wykorzystane technologie
- **React i JSX** - architektura oparta na  reużywalnych komponentach , przekazywanie danych przez `props` oraz zarządzanie stanem (`useState`, `useEffect`).
- **Vite** - szybkie środowisko developerskie oraz bundler produkcyjny.
- **JavaScript (ES6+)** - filtrowanie tablic, wyszukiwanie w czasie rzeczywistym, walidacja formularza, obsługa `localStorage`.
- **HTML5 i CSS3** - semantyczna struktura, zmienne CSS, CSS Grid, Flexbox, RWD.
- **GitHub Actions & GitHub Pages** - automatyczne budowanie (`npm run build`) i publikacja aplikacji po każdym pushowaniu zmian na gałąź `main`.

## Funkcjonalności
- **Podział na komponenty** - płynne przełączanie widoków bez przeładowywania strony.
- **Dynamiczna Wyszukiwarka** - filtrowanie gatunków w czasie rzeczywistym po nazwie polskiej oraz łacińskiej z licznikiem wyników.
- **Filtrowanie po kategoriach** - podział na typy lasów, drzewa, krzewy, rośliny runa, grzyby oraz duże/małe ssaki i ptaki.
- **Powiększony Modal** - szczegółowe opisy gatunków oraz podwójne fotografie.
- **Tryb jasny i ciemn** - przełącznik motywu z ikonami SVG i zapamiętywaniem wyboru w `localStorage`.
- **Formularz kontaktowy z walidacją** - sprawdzanie poprawności danych oparte o Reacta.


## Uruchomienie projektu lokalnie
1. Sklonuj repozytorium:
```bash
   git clone [https://github.com/Hubert0011/atlas_lesny_react.git](https://github.com/Hubert0011/atlas_lesny_react.git)

```

2. Wejdź do folderu projektu i zainstaluj zależności:
```
cd atlas_lesny_react
npm install
```



3. Uruchom lokalny serwer deweloperski:
```
npm run dev
```



4. Aby zbudować wersję produkcyjną:
```
npm run build
```