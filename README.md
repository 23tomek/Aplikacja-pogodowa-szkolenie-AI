# WeatherLook - Aplikacja Pogodowa

Nowoczesna aplikacja webowa do sprawdzania prognozy pogody z interaktywną mapą i szczegółowymi informacjami meteorologicznymi.

**🎓 Projekt edukacyjny stworzony podczas szkolenia z AI dla BGK (Bank Gospodarstwa Krajowego)**

![WeatherLook](https://img.shields.io/badge/React-18.2.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-4.9.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3.0-blue) ![AI Training](https://img.shields.io/badge/AI%20Training-BGK-green)

## 🌟 Funkcjonalności

### Podstawowe
- **Wyszukiwanie lokalizacji** - Inteligentne wyszukiwanie miast z automatycznymi sugestiami
- **Aktualna pogoda** - Pełne informacje o bieżących warunkach pogodowych
- **Prognoza 7-dniowa** - Szczegółowa prognoza na najbliższy tydzień
- **Interaktywna mapa** - Mapa z warstwami pogodowymi (temperatura, opady, chmury)

### Dodatkowe
- **Geolokalizacja** - Automatyczne wykrywanie lokalizacji użytkownika
- **Ulubione lokalizacje** - Zapisywanie do 10 ulubionych miast
- **Prognoza godzinowa** - Szczegółowa prognoza na najbliższe 24 godziny
- **Responsywny design** - Pełna obsługa urządzeń mobilnych i desktopowych

## 🚀 Instalacja i uruchomienie

### Wymagania
- Node.js 16+ 
- npm lub yarn
- Klucz API OpenWeatherMap (darmowy)

### Kroki instalacji

1. **Klonowanie repozytorium**
   ```bash
   git clone <repository-url>
   cd weatherlook
   ```

2. **Instalacja zależności**
   ```bash
   npm install
   ```

3. **Konfiguracja API**
   ```bash
   # Skopiuj plik konfiguracyjny
   cp env.example .env.local
   
   # Edytuj .env.local i dodaj swój klucz API
   REACT_APP_OPENWEATHER_API_KEY=twoj_klucz_api
   ```

4. **Uruchomienie aplikacji**
   ```bash
   npm start
   ```

   Aplikacja będzie dostępna pod adresem: http://localhost:3000

## 🔑 Pozyskanie klucza API

1. Zarejestruj się na [OpenWeatherMap](https://openweathermap.org/api)
2. Przejdź do sekcji "API Keys" w swoim profilu
3. Skopiuj klucz API i wklej go do pliku `.env.local`

## 🏗️ Struktura projektu

```
src/
├── components/          # Komponenty React
│   ├── CurrentWeather.tsx
│   ├── WeatherForecast.tsx
│   ├── HourlyForecast.tsx
│   ├── WeatherMap.tsx
│   ├── LocationSearch.tsx
│   └── FavoriteLocations.tsx
├── context/            # Context API
│   └── WeatherContext.tsx
├── hooks/              # Custom hooks
│   ├── useGeolocation.ts
│   └── useFavorites.ts
├── services/           # API services
│   └── weatherApi.ts
├── types/              # TypeScript types
│   └── weather.ts
├── utils/              # Utility functions
│   └── weather.ts
├── config/             # Konfiguracja
│   └── api.ts
├── App.tsx             # Główny komponent
├── index.tsx           # Entry point
└── index.css           # Style CSS
```

## 🛠️ Technologie

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Mapa**: Leaflet.js, React-Leaflet
- **API**: OpenWeatherMap
- **State Management**: React Context API
- **Geolocation**: Browser Geolocation API
- **Storage**: localStorage (ulubione lokalizacje)

## 📱 Responsywność

Aplikacja jest w pełni responsywna i działa na:
- **Desktop** (1920px+)
- **Tablet** (768px - 1024px) 
- **Mobile** (320px - 767px)

## 🎨 Paleta kolorów

- **Podstawowy**: #2563EB (niebieski)
- **Akcent**: #F59E0B (pomarańczowy)
- **Tło**: #F8FAFC (jasny szary)
- **Tekst**: #1E293B (ciemny szary)
- **Sukces**: #10B981 (zielony)
- **Ostrzeżenie**: #EF4444 (czerwony)

## 🌐 Obsługiwane języki

- Polski (domyślny)
- Możliwość łatwego dodania innych języków

## 📊 Dane pogodowe

Aplikacja wyświetla następujące informacje:

### Aktualna pogoda
- Temperatura rzeczywista i odczuwalna
- Opis warunków pogodowych
- Wilgotność, ciśnienie, widoczność
- Prędkość i kierunek wiatru
- Indeks UV
- Zachmurzenie
- Punkt rosy

### Prognoza
- 7-dniowa prognoza z temperaturami min/max
- 24-godzinowa prognoza szczegółowa
- Prawdopodobieństwo opadów
- Warunki pogodowe dla każdego dnia/godziny

## 🔧 Skrypty

```bash
# Uruchomienie w trybie deweloperskim
npm start

# Budowanie wersji produkcyjnej
npm run build

# Uruchomienie testów
npm test

# Eject (nieodwracalne)
npm run eject
```

## 🚀 Deployment

### Netlify
1. Zbuduj projekt: `npm run build`
2. Prześlij folder `build` na Netlify
3. Ustaw zmienne środowiskowe w panelu Netlify

### Vercel
1. Połącz repozytorium z Vercel
2. Ustaw zmienne środowiskowe
3. Deploy zostanie wykonany automatycznie

### GitHub Pages
1. Zainstaluj gh-pages: `npm install --save-dev gh-pages`
2. Dodaj do package.json: `"homepage": "https://username.github.io/weatherlook"`
3. Dodaj skrypty deploy
4. Uruchom: `npm run deploy`

## 🐛 Rozwiązywanie problemów

### Błąd API
- Sprawdź czy klucz API jest poprawny
- Upewnij się, że klucz jest aktywny (może potrwać do 2h)
- Sprawdź limit zapytań API

### Problemy z geolokalizacją
- Upewnij się, że strona działa przez HTTPS
- Sprawdź ustawienia przeglądarki dla lokalizacji
- Niektóre przeglądarki blokują geolokalizację na localhost

### Problemy z mapą
- Sprawdź czy Leaflet CSS jest załadowany
- Upewnij się, że ikony map są dostępne
- Sprawdź console na błędy JavaScript

## 📝 TODO / Przyszłe funkcjonalności

- [ ] Powiadomienia push o zmianie pogody
- [ ] Tryb ciemny
- [ ] Eksport prognozy do PDF
- [ ] Porównanie pogody między lokalizacjami
- [ ] Historyczne dane pogodowe
- [ ] Widget pogodowy do osadzenia
- [ ] Aplikacja mobilna (React Native)

## 🤝 Współpraca

Jeśli chcesz przyczynić się do rozwoju projektu:

1. Fork repozytorium
2. Stwórz branch dla swojej funkcjonalności
3. Wprowadź zmiany
4. Napisz testy
5. Stwórz Pull Request

## 📄 Licencja

Ten projekt jest licencjonowany na licencji MIT - zobacz plik [LICENSE](LICENSE) dla szczegółów.

## 🎓 O projekcie

Ten projekt został stworzony podczas **szkolenia z AI dla BGK (Bank Gospodarstwa Krajowego)** jako przykład praktycznego zastosowania sztucznej inteligencji w tworzeniu aplikacji webowych.

### Cele edukacyjne:
- Demonstracja możliwości AI w programowaniu
- Pokazanie procesu tworzenia pełnowartościowej aplikacji React
- Praktyczne zastosowanie nowoczesnych technologii web
- Integracja z zewnętrznymi API (OpenWeatherMap)
- Implementacja responsywnego designu

### Technologie użyte w ramach szkolenia:
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Mapy**: Leaflet.js
- **Wykresy**: Chart.js
- **API**: OpenWeatherMap
- **Narzędzia**: Vite, ESLint, PostCSS

## 👨‍💻 Autor

Stworzone przez Claude AI Assistant podczas szkolenia BGK na podstawie PRD WeatherLook.

## 📞 Wsparcie

Jeśli napotkasz problemy lub masz pytania:
- Otwórz Issue na GitHub
- Sprawdź sekcję Troubleshooting w tym README
- Skontaktuj się z zespołem deweloperskim

---

**WeatherLook** - Twoja niezawodna aplikacja pogodowa! 🌤️
