# Portfolio Osobiste – Piotr Piasko (React + Vite)

Responsywna aplikacja webowa typu Single Page Application (SPA) prezentująca profil zawodowy, umiejętności techniczne oraz zrealizowane projekty programistyczne w układzie **Bento Grid**.

## 🔗 Linki

* **Wersja demonstracyjna (GitHub Pages):** [https://s4nd0.github.io/PortfolioProjekt-React/](https://s4nd0.github.io/PortfolioProjekt-React/)
* **Repozytorium GitHub:** [https://github.com/s4nd0/PortfolioProjekt-React](https://github.com/s4nd0/PortfolioProjekt-React)

---

## 📋 Funkcjonalności i struktura widoków

Nawigacja między widokami realizowana jest za pomocą stanu React (`useState` w `App.jsx`), co eliminuje problemy z routingiem (błędy 404) na GitHub Pages:

* **Strona główna (`Home.jsx` + `TechStack.jsx`)** – sekcja powitalna, kafelek głównych technologii przekazywanych przez props, wyróżniony projekt (*BicepsLog*) oraz sekcja kontaktowa (`#kontakt`).
* **O mnie (`About.jsx`)** – informacje o studiach informatycznych na Politechnice Lubelskiej, umiejętnościach webowych oraz projektowaniu 3D.
* **Projekty (`Projects.jsx` + `ProjectCard.jsx`)** – prezentacja projektów (*Clarity – EUDIS Hackathon*, *BicepsLog*, *AdvancedTodoApp*, *SkyCast*, *Cooking-Ninja*) z paskiem filtrowania po technologii oraz płynnie rozwijanymi szczegółami technicznymi.
* **Nawigacja i motyw (`Navbar.jsx` + `Footer.jsx`)** – responsywne menu mobilne (hamburger poniżej `768 px` zamykane po kliknięciu linku) oraz przełącznik motywu Jasny/Ciemny zapisywany w `localStorage` ze skryptem anty-FOUC w `index.html`.

---

## 🛠️ Wykorzystane technologie

* **React 19** – komponentowa architektura interfejsu użytkownika i zarządzanie stanem (`useState`, `useEffect`, `useRef`).
* **Vite 8** – szybkie narzędzie budujące i serwer deweloperski z konfiguracją `base: '/PortfolioProjekt-React/'`.
* **JavaScript (ES6+)** – modularny kod komponentów oraz warstwa danych (`src/data/projects.js`).
* **HTML5 & CSS3** – zmienne CSS (`Custom Properties`) dla motywów kolorystycznych, układ **Bento Grid** (**CSS Grid** i **Flexbox**), płynne animacje oraz responsywność (**RWD**).
* **Font Awesome 6** – ikony interfejsu użytkownika oraz sekcji kontaktowej.
* **Oxlint** – statyczna analiza kodu (`npm run lint`).
* **GitHub Actions & GitHub Pages** – automatyczny proces budowania i wdrażania (`.github/workflows/deploy.yml`).

---

## 🚀 Uruchomienie lokalne

1. Sklonuj repozytorium i przejdź do katalogu projektu:
   ```bash
   git clone https://github.com/s4nd0/PortfolioProjekt-React.git
   cd PortfolioProjekt-React
   ```
2. Zainstaluj zależności:
   ```bash
   npm install
   ```
3. Uruchom lokalny serwer deweloperski:
   ```bash
   npm run dev
   ```
4. Zbuduj wersję produkcyjną do katalogu `dist/`:
   ```bash
   npm run build
   ```
5. Pozostałe przydatne komendy:
   ```bash
   npm run preview   # lokalny podgląd paczki produkcyjnej
   npm run lint      # sprawdzenie kodu narzędziem oxlint
   ```

---

## 📦 Wdrażanie (CI/CD)

Każdy push na gałąź `main` uruchamia workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), który instaluje zależności (`npm ci`), buduje projekt (`npm run build`), przesyła katalog `./dist` jako artefakt Pages i publikuje aplikację na GitHub Pages.

---

## 👤 Autor

**Piotr Piasko**
* GitHub: [@s4nd0](https://github.com/s4nd0)
* E-mail: [piotr.piasko09@gmail.com](mailto:piotr.piasko09@gmail.com)
