import projekt1Img from '../assets/images/projekt1.png'
import projekt2Img from '../assets/images/projekt2.png'
import projekt3Img from '../assets/images/projekt3.png'
import projekt4Img from '../assets/images/projekt4.png'

export const TECH_FILTERS = [
  'Wszystkie',
  'React',
  'JavaScript',
  'Python',
  'Firebase',
  'CSS',
]

export const PROJECTS = [
  {
    id: 'clarity',
    layout: 'spotlight',
    sectionAriaLabel: 'Projekt wyróżniony',
    image: projekt4Img,
    imageAlt: 'Interfejs rozszerzenia Clarity wykrywającego dezinformację',
    badges: [
      { label: 'EUDIS Hackathon Poland 2026', outline: false },
      { label: 'Cyberbezpieczeństwo', outline: true },
    ],
    title: 'Clarity - Obrona przed wojną kognitywną',
    description:
      'Rozszerzenie do przeglądarki oraz działający w czasie rzeczywistym silnik backendowy, które identyfikują taktyki wojny kognitywnej, zautomatyzowane boty i dezinformację w sieci.',
    details: [
      {
        title: 'Weryfikacja źródeł (Truth-Scoring):',
        text: 'Krzyżowe porównywanie przeglądanych treści ze zweryfikowanymi globalnymi bazami danych w celu błyskawicznej oceny wiarygodności.',
      },
      {
        title: 'Wykrywanie manipulacji:',
        text: 'Identyfikacja wzorców językowych typowych dla polaryzacji, farm botów oraz skoordynowanych kampanii dezinformacyjnych.',
      },
      {
        title: 'Niskie obciążenie systemu:',
        text: 'Lekka architektura klient-serwer zaprojektowana tak, aby analizować strony w tle bez spowalniania pracy przeglądarki.',
      },
    ],
    technologies: ['Python', 'TypeScript', 'JavaScript', 'Browser Extension API'],
    filterTags: ['Python', 'JavaScript'],
    link: {
      label: 'Repozytorium GitHub',
      url: 'https://github.com/s4nd0/CLARITY_V1',
      variant: 'primary',
    },
  },
  {
    id: 'bicepslog',
    layout: 'reversed',
    sectionAriaLabel: 'Projekt siłownia',
    image: projekt1Img,
    imageAlt: 'Aplikacja bicepslog.pl do śledzenia treningów',
    badges: [{ label: 'Aplikacja Webowa', outline: false }],
    title: 'Aplikacja do śledzenia treningów',
    description:
      'Autorski system pozwalający na zapisywanie postępów w treningu siłowym i kalistenice, dostosowany do potrzeb użytkowników, którzy chcą zwiększać swoje możliwości fizyczne. Umożliwia monitorowanie objętości treningowej oraz analizę wyników w czasie rzeczywistym. Projekt został postawiony na domenie bicepslog.pl.',
    details: [
      {
        title: 'Śledzenie treningów:',
        text: 'Zapisywanie ćwiczeń, serii, powtórzeń oraz używanych ciężarów, aby precyzyjnie monitorować postępy.',
      },
      {
        title: 'Analiza progresu:',
        text: 'Podgląd historii treningów i objętości treningowej, ułatwiający ocenę wyników w czasie.',
      },
      {
        title: 'Planowanie rozwoju:',
        text: 'Wsparcie w organizacji treningów siłowych i kalistenicznych oraz systematycznym zwiększaniu swoich możliwości.',
      },
    ],
    technologies: ['ReactJS', 'Firebase', 'Vercel', 'Tailwind CSS'],
    filterTags: ['React', 'Firebase', 'CSS'],
    link: {
      label: 'Odwiedź bicepslog.pl',
      url: 'https://bicepslog.pl',
      variant: 'primary',
    },
  },
  {
    id: 'advanced-todo-app',
    layout: 'vertical',
    sectionAriaLabel: 'Aplikacje React',
    image: projekt3Img,
    imageAlt: 'Widok dodawania zadania w aplikacji AdvancedTodoApp',
    badges: [{ label: 'Full-Stack Web App', outline: false }],
    title: 'AdvancedTodoApp',
    description:
      'Zaawansowana aplikacja internetowa do zarządzania zadaniami i czasem, zintegrowana z chmurową bazą danych oraz systemem autoryzacji użytkowników.',
    details: [
      {
        title: 'Autoryzacja i chmura:',
        text: 'Bezpieczne logowanie i rejestracja użytkowników oraz zapisywanie zadań w bazie danych Firebase.',
      },
      {
        title: 'Pełny cykl CRUD:',
        text: 'Szybkie dodawanie, edytowanie w miejscu, oznaczanie wykonania oraz usuwanie zadań.',
      },
      {
        title: 'Priorytety i kontrola czasu:',
        text: 'Możliwość przypisywania poziomów ważności (niski, średni, krytyczny) oraz określania ram czasowych na wykonanie zadania.',
      },
    ],
    technologies: ['React', 'JavaScript', 'Firebase Auth', 'Firestore DB'],
    filterTags: ['React', 'JavaScript', 'Firebase'],
    link: {
      label: 'Zobacz kod',
      url: 'https://github.com/s4nd0/AdvancedTodoApp',
      variant: 'outline',
    },
  },
  {
    id: 'skycast',
    layout: 'vertical',
    sectionAriaLabel: 'Aplikacje React',
    image: null,
    imageAlt: '',
    badges: [{ label: 'Integracja API', outline: false }],
    title: 'SkyCast - Aplikacja Pogodowa',
    description:
      'Responsywna aplikacja meteorologiczna pobierająca dane lokalizacyjne oraz aktualne parametry pogodowe z zewnętrznego interfejsu API w czasie rzeczywistym.',
    details: [
      {
        title: 'Komunikacja z REST API:',
        text: 'Asynchroniczne pobieranie i parsowanie danych meteorologicznych oraz geolokalizacyjnych.',
      },
      {
        title: 'Dynamiczny interfejs React:',
        text: 'Interaktywne karty prezentujące temperaturę odczuwalną, wilgotność, ciśnienie oraz prędkość wiatru.',
      },
      {
        title: 'Mobile-First Design:',
        text: 'Układ automatycznie dostosowujący kafelki pogodowe do ekranów smartfonów i monitorów.',
      },
    ],
    technologies: ['React', 'JavaScript (ES6+)', 'REST API', 'CSS3'],
    filterTags: ['React', 'JavaScript', 'CSS'],
    link: {
      label: 'Zobacz kod',
      url: 'https://github.com/s4nd0/SkyCast',
      variant: 'outline',
    },
  },
  {
    id: 'cooking-ninja',
    layout: 'reversed',
    sectionAriaLabel: 'Projekt społecznościowy',
    image: projekt2Img,
    imageAlt: 'Aplikacja Cooking-Ninja',
    badges: [{ label: 'Platforma Kulinarna', outline: false }],
    title: 'Cooking-Ninja',
    description:
      'Interaktywna aplikacja webowa dla pasjonatów gotowania, umożliwiająca tworzenie własnych przepisów kulinarnych, katalogowanie ich oraz współdzielenie z innymi w bazie danych.',
    details: [
      {
        title: 'Kreator przepisów:',
        text: 'Wielopolowy formularz pozwalający dynamicznie dodawać listę składników, czas przygotowania oraz szczegółową instrukcję.',
      },
      {
        title: 'Synchronizacja z Firebase:',
        text: 'Natychmiastowy zapis nowych potraw w chmurowej bazie danych i aktualizowanie listy przepisów bez przeładowania strony.',
      },
      {
        title: 'Wyszukiwanie i podgląd:',
        text: 'Przejrzysty podział na karty dań z szybkim dostępem do pełnego widoku wybranego przepisu.',
      },
    ],
    technologies: ['ReactJS', 'Firebase', 'React Router', 'CSS Grid'],
    filterTags: ['React', 'Firebase', 'CSS'],
    link: {
      label: 'Zobacz kod na GitHubie',
      url: 'https://github.com/s4nd0/Cooking-Ninja',
      variant: 'primary',
    },
  },
]
