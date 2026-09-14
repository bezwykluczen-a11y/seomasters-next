#!/bin/bash
# Instalacja landing page "Tworzenie stron internetowych" dla seomasters-next
# Wymaga w /root: page.tsx, tworzenie-stron-styles.css (obok tego skryptu)
set -e

APP_DIR="/var/www/seomasters-next"
FILES_DIR="$(cd "$(dirname "$0")" && pwd)"

if [ -d "$APP_DIR/src/app" ]; then
  APP="$APP_DIR/src/app"
  SRC="$APP_DIR/src"
elif [ -d "$APP_DIR/app" ]; then
  APP="$APP_DIR/app"
  SRC="$APP_DIR"
else
  echo "BLAD: Nie znaleziono katalogu app w $APP_DIR"
  exit 1
fi

echo ">> Katalog aplikacji: $APP"

for f in page.tsx tworzenie-stron-styles.css; do
  if [ ! -f "$FILES_DIR/$f" ]; then
    echo "BLAD: Brak $FILES_DIR/$f — wgraj plik na serwer (scp)."
    exit 1
  fi
done

echo ">> [1/5] Tworze katalog strony..."
mkdir -p "$APP/tworzenie-stron-internetowych"

echo ">> [2/5] Kopiuje page.tsx..."
cp "$FILES_DIR/page.tsx" "$APP/tworzenie-stron-internetowych/page.tsx"

echo ">> [3/5] Dolaczam style do globals.css..."
GLOBALS_CSS=$(find "$SRC" -name "globals.css" -not -path "*/node_modules/*" | head -1)
if [ -z "$GLOBALS_CSS" ]; then
  echo "BLAD: Nie znaleziono globals.css w $SRC"
  exit 1
fi
echo ">> globals.css: $GLOBALS_CSS"

if grep -q "tworzenie-stron-page" "$GLOBALS_CSS"; then
  echo ">> Style juz istnieja — pomijam."
else
  echo "" >> "$GLOBALS_CSS"
  cat "$FILES_DIR/tworzenie-stron-styles.css" >> "$GLOBALS_CSS"
  echo ">> Style dolaczone."
fi

echo ">> [4/5] Podmieniam link Google Ads w footerze..."
FOOTER_FILE=$(grep -rl "Google Ads" "$SRC" --include="*.tsx" --include="*.jsx" 2>/dev/null | grep -v node_modules | grep -v "\.next" | head -1)

if [ -n "$FOOTER_FILE" ]; then
  echo ">> Znaleziono: $FOOTER_FILE (backup: $FOOTER_FILE.bak)"
  cp "$FOOTER_FILE" "$FOOTER_FILE.bak"
  # Zmien href tylko w linii zawierajacej Google Ads
  sed -i '/Google Ads/s|href="/uslugi"|href="/tworzenie-stron-internetowych"|' "$FOOTER_FILE"
  # Zmien tekst linku
  sed -i 's/Google Ads/Tworzenie stron internetowych/g' "$FOOTER_FILE"
  echo ">> Podmieniono. Weryfikacja:"
  grep -n "tworzenie-stron-internetowych" "$FOOTER_FILE" || echo "UWAGA: href nie zostal zmieniony — sprawdz recznie"
  grep -n "Tworzenie stron internetowych" "$FOOTER_FILE" || echo "UWAGA: tekst nie zostal zmieniony — sprawdz recznie"
else
  echo "UWAGA: Nie znaleziono 'Google Ads' w $SRC"
  echo "       Edytuj footer recznie: nano $APP/layout.tsx"
fi

echo ">> [5/5] Buduje projekt (moze potrwac 1-3 min)..."
cd "$APP_DIR"
npm run build

echo ">> Restartuje PM2..."
pm2 restart seomasters

sleep 5
echo ">> Test nowej strony:"
curl -s -o /dev/null -w "HTTP %{http_code}\n" http://localhost:3000/tworzenie-stron-internetowych

echo ""
echo ">> GOTOWE: https://seomasters.com.pl/tworzenie-stron-internetowych"
