#!/bin/bash

# WeatherLook Setup Script
echo "🌤️ Konfiguracja aplikacji WeatherLook..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js nie jest zainstalowany. Pobierz go z https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Wymagana jest wersja Node.js 16 lub nowsza. Aktualna: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) jest zainstalowany"

# Install dependencies
echo "📦 Instalowanie zależności..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Błąd podczas instalacji zależności"
    exit 1
fi

echo "✅ Zależności zostały zainstalowane"

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "⚙️ Tworzenie pliku konfiguracyjnego..."
    cp env.example .env.local
    echo "📝 Plik .env.local został utworzony"
    echo "🔑 WAŻNE: Dodaj swój klucz API OpenWeatherMap do pliku .env.local"
    echo "   Pobierz klucz z: https://openweathermap.org/api"
else
    echo "✅ Plik .env.local już istnieje"
fi

# Check if API key is set
if grep -q "your_openweathermap_api_key_here" .env.local; then
    echo "⚠️  UWAGA: Musisz ustawić swój klucz API w pliku .env.local"
    echo "   Edytuj plik i zamień 'your_openweathermap_api_key_here' na prawdziwy klucz"
fi

echo ""
echo "🎉 Konfiguracja zakończona!"
echo ""
echo "Następne kroki:"
echo "1. Pobierz klucz API z https://openweathermap.org/api"
echo "2. Edytuj plik .env.local i dodaj klucz API"
echo "3. Uruchom aplikację: npm start"
echo ""
echo "Aplikacja będzie dostępna pod adresem: http://localhost:3000"
echo ""
