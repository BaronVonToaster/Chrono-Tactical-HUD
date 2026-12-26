# CHRONO // Galactic Tactical Chronometer & Scheduler

A device-based, offline-capable **Star Wars tactical chronometer, Pomodoro focus timer, task reminder, and customizable routine scheduler** built as an installable Progressive Web App (PWA) with a `.NET 9` cross-platform local host.

## Features

- **Galactic Chronometer**: Precision 24H/12H digital + animated SVG orbital dial with live active & upcoming routine block telemetry.
- **Pomodoro Focus Engine**: Configurable Focus / Short Break / Long Break durations, SVG progress ring, cycle tracking, auto-advance, and Web Audio tactical chimes.
- **Task & Reminder Holo-Log**: Priority levels (`Critical`, `High`, `Medium`, `Low`), customizable lead-time alerts (`0m`–`60m`), OS notifications, and recurrence rules.
- **Routine Schedule Templates & Highly Customizable Recurrence**:
  - **Hourly**: Every *N* hours within a configurable active window (e.g., `08:00–20:00`).
  - **Multiple Times Per Day**: Custom list of `HH:MM` times throughout the day.
  - **Daily**: Every *N* days, weekdays only (`Mon–Fri`), or weekends only (`Sat–Sun`).
  - **Weekly**: Every *N* weeks with multi-day (`Sun–Sat`) selection.
  - **Monthly**: Specific day of month (`1–31` or `last`) OR relative weekday (`1st Monday`, `Last Friday`, etc.).
  - **Yearly & One-Time**: With optional end dates.
- **16 Non-Cartoony Star Wars Themes** (Zero Sequel Series content):
  1. Galactic Empire
  2. Rebel Alliance
  3. Jedi Order
  4. Sith Empire (Korriban / Old Republic)
  5. Mandalorian (Beskar Forge)
  6. Galactic Republic (Clone Wars)
  7. Separatist Alliance (CIS)
  8. Bounty Hunter's Guild // Mos Eisley
  9. Hoth // Echo Base
  10. Endor // Forest Moon
  11. Bespin // Cloud City
  12. Coruscant // Level 1313
  13. Kamino // Tipoca City
  14. Mustafar // Obsidian Spire
  15. Lothal // Phoenix Cell
  16. Bounty Hunters' Guild

## Running & Installing on Devices

### Windows / macOS
```powershell
dotnet run --project Chrono.Host
```
Then click **Install App** in the top bar (or browser address bar) to install CHRONO as a standalone desktop app.

### Apple iOS / iPadOS & Android
1. Host `app/` over HTTPS or local network (or deploy `app/` to any static host).
2. **iOS Safari**: Tap **Share** -> **Add to Home Screen**.
3. **Android Chrome**: Tap **Menu** -> **Install App**.
