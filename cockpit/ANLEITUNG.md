# Büro-Cockpit: Anleitung

Ein Dashboard für den Büro-PC und eine Fernbedienung fürs Handy, beides in **einer** Web-App.
Kein Konto, keine Installation nötig. Läuft im Browser und lässt sich wie eine App auf den Startbildschirm legen.

## 1. Am Büro-PC
1. Die Seite `…/cockpit/` in Chrome oder Edge öffnen.
2. Oben auf **⚙︎** klicken: Namen eintragen, „Dieses Gerät ist: Büro-PC“ wählen.
3. **Neuen Code erzeugen** klicken. Es erscheint ein QR-Code.
4. Tipp: In Chrome/Edge über das Menü „App installieren“, dann startet das Cockpit wie ein eigenes Programm. Mit F11 im Vollbild.
5. Einmal irgendwo ins Dashboard klicken, damit Ton und Vorlesen freigeschaltet sind.

## 2. Am Handy
1. Den QR-Code mit der Kamera scannen. Das Handy ist danach gekoppelt.
2. iPhone: Teilen → „Zum Home-Bildschirm“. Android: Menü → „App installieren“.
3. Auf das große Mikrofon tippen und sprechen, z. B.
   - „Erinnere mich morgen um 9 an Müller anrufen“
   - „Termin Freitag 14 Uhr Baustelle Schmidt“
   - „Aufgabe Folie bestellen“
   - „Notiz Kunde will blaue Schrift“
4. Kurz prüfen und auf **An PC senden** tippen. Der Eintrag erscheint sofort auf dem Dashboard.

## 3. Push aufs Handy (optional)
Damit Erinnerungen auch unterwegs piepen: die kostenlose App **ntfy** installieren, das in den
Einstellungen angezeigte Thema abonnieren und „Push aufs Handy“ einschalten.
Erinnerungen bis 3 Tage im Voraus stellt der Server pünktlich zu, auch wenn der PC aus ist.

## Datenschutz
- Einträge liegen nur auf deinen Geräten (im Browser).
- Die Übertragung Handy ↔ PC läuft über ntfy.sh und ist **Ende-zu-Ende verschlüsselt** (AES-256). Der Schlüssel ist der Kopplungscode.
- Nur die optionalen Push-Texte sind unverschlüsselt, weil die ntfy-App sie anzeigen muss.
- Ab und zu unter ⚙︎ → Daten eine Sicherung speichern.
