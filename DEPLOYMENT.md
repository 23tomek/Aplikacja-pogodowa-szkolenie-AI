# 🚀 Przewodnik Deployment - WeatherLook

## Przygotowanie do wdrożenia

### 1. Konfiguracja API
Przed wdrożeniem upewnij się, że masz:
- Aktywny klucz API OpenWeatherMap
- Plik `.env.local` z poprawnie skonfigurowanym kluczem

### 2. Budowanie aplikacji
```bash
npm run build
```

## Opcje wdrożenia

### 🌐 Netlify (Zalecane)

1. **Przygotowanie**
   ```bash
   npm run build
   ```

2. **Deploy przez interfejs**
   - Przejdź na [netlify.com](https://netlify.com)
   - Przeciągnij folder `build` na stronę
   - Ustaw zmienne środowiskowe w Site Settings > Environment Variables

3. **Deploy przez CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=build
   ```

4. **Zmienne środowiskowe**
   - `REACT_APP_OPENWEATHER_API_KEY` - Twój klucz API

### ▲ Vercel

1. **Połącz z GitHub**
   - Wejdź na [vercel.com](https://vercel.com)
   - Importuj projekt z GitHub
   - Vercel automatycznie wykryje React app

2. **Zmienne środowiskowe**
   - W panelu Vercel: Settings > Environment Variables
   - Dodaj `REACT_APP_OPENWEATHER_API_KEY`

3. **Deploy**
   - Automatycznie przy każdym push do main branch

### 🐙 GitHub Pages

1. **Instalacja gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Konfiguracja package.json**
   ```json
   {
     "homepage": "https://username.github.io/weatherlook",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

### 🌊 Surge.sh

1. **Instalacja**
   ```bash
   npm install -g surge
   ```

2. **Deploy**
   ```bash
   npm run build
   cd build
   surge --domain weatherlook-yourname.surge.sh
   ```

## Konfiguracja domeny

### Netlify
1. Settings > Domain management > Add custom domain
2. Skonfiguruj DNS u swojego dostawcy domeny
3. Netlify automatycznie wygeneruje SSL

### Vercel
1. Settings > Domains
2. Dodaj swoją domenę
3. Skonfiguruj DNS zgodnie z instrukcjami

## Monitorowanie i Analytics

### Google Analytics
1. Utwórz konto GA4
2. Dodaj tracking code do `public/index.html`:
   ```html
   <!-- Google tag (gtag.js) -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

### Sentry (Error Tracking)
1. Zainstaluj Sentry:
   ```bash
   npm install @sentry/react
   ```

2. Skonfiguruj w `src/index.tsx`:
   ```typescript
   import * as Sentry from "@sentry/react";
   
   Sentry.init({
     dsn: "YOUR_SENTRY_DSN",
     environment: process.env.NODE_ENV,
   });
   ```

## Optymalizacja wydajności

### 1. Code Splitting
Aplikacja już używa lazy loading dla komponentów.

### 2. Service Worker
```bash
# Dla PWA
npm install --save-dev workbox-webpack-plugin
```

### 3. Kompresja obrazów
- Użyj WebP dla ikon pogodowych
- Skompresuj wszystkie assety

### 4. CDN
- Netlify i Vercel mają wbudowany CDN
- Dla innych hostingów rozważ CloudFlare

## Zmienne środowiskowe dla produkcji

```bash
# .env.production
REACT_APP_OPENWEATHER_API_KEY=your_production_api_key
REACT_APP_ENVIRONMENT=production
REACT_APP_API_BASE_URL=https://api.openweathermap.org/data/2.5
REACT_APP_GEO_API_BASE_URL=https://api.openweathermap.org/geo/1.0
```

## Checklist przed wdrożeniem

- [ ] ✅ Klucz API OpenWeatherMap jest aktywny
- [ ] ✅ Wszystkie testy przechodzą (`npm test`)
- [ ] ✅ Build działa bez błędów (`npm run build`)
- [ ] ✅ Aplikacja działa w trybie produkcyjnym lokalnie
- [ ] ✅ Responsywność przetestowana na różnych urządzeniach
- [ ] ✅ Geolokalizacja działa przez HTTPS
- [ ] ✅ Wszystkie linki i ikony działają poprawnie
- [ ] ✅ Skonfigurowano monitoring błędów
- [ ] ✅ Dodano Google Analytics (opcjonalnie)
- [ ] ✅ Przetestowano na różnych przeglądarkach

## Troubleshooting

### Problem: API nie działa po deployment
**Rozwiązanie**: Sprawdź czy zmienne środowiskowe są poprawnie ustawione na serwerze

### Problem: Mapa nie ładuje się
**Rozwiązanie**: Upewnij się, że Leaflet CSS jest załadowany z CDN

### Problem: Geolokalizacja nie działa
**Rozwiązanie**: Geolokalizacja wymaga HTTPS w produkcji

### Problem: Błąd CORS
**Rozwiązanie**: OpenWeatherMap API obsługuje CORS, sprawdź klucz API

## Wsparcie

Jeśli napotkasz problemy z wdrożeniem:
1. Sprawdź logi w konsoli przeglądarki
2. Sprawdź logi serwera (Netlify/Vercel)
3. Sprawdź czy wszystkie zmienne środowiskowe są ustawione
4. Przetestuj API lokalnie

---

**Powodzenia z wdrożeniem WeatherLook! 🌤️**
