# 🚀 Instrukcje publikacji na GitHub

## Kroki do opublikowania repozytorium:

### 1. Inicjalizacja Git (w terminalu w folderze projektu):
```bash
git init
```

### 2. Dodanie plików do repozytorium:
```bash
git add .
```

### 3. Pierwszy commit:
```bash
git commit -m "🎓 Initial commit - WeatherLook app for BGK AI training

✨ Features:
- React 18 + TypeScript weather app
- Real-time weather data from OpenWeatherMap
- Interactive map with weather layers
- 7-day and hourly forecasts
- Temperature charts with Chart.js
- Responsive design with Tailwind CSS
- Location search with autocomplete
- Favorite locations management
- Geolocation support

🎯 Created during AI training for BGK (Bank Gospodarstwa Krajowego)"
```

### 4. Dodanie zdalnego repozytorium:
```bash
git remote add origin https://github.com/23tomek/Aplikacja-pogodowa-szkolenie-AI.git
```

### 5. Wysłanie kodu na GitHub:
```bash
git branch -M main
git push -u origin main
```

## 📋 Checklist przed publikacją:

- [x] README.md zaktualizowany z informacjami o szkoleniu BGK
- [x] .gitignore utworzony
- [x] Aplikacja działa lokalnie
- [x] Wszystkie zmiany zapisane
- [ ] Klucz API usunięty z .env.local (zostanie zignorowany przez .gitignore)
- [ ] Repozytorium utworzone na GitHub
- [ ] Kod wypushowany

## 🔒 Bezpieczeństwo:

- Plik `.env.local` jest ignorowany przez Git
- Klucze API nie będą opublikowane
- Użytkownicy będą musieli dodać swoje klucze API

## 📚 Co zawiera repozytorium:

- Pełny kod źródłowy aplikacji WeatherLook
- Dokumentacja (README.md, DEPLOYMENT.md)
- Instrukcje instalacji i konfiguracji
- Przykładowy plik konfiguracyjny (env.example)
- Wszystkie zależności w package.json

## 🎯 Cel edukacyjny:

To repozytorium służy jako przykład praktycznego zastosowania AI w programowaniu podczas szkolenia dla BGK.
