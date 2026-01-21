Live Server : https://smart-habit-tracker-swart.vercel.app/

# Smart Habit Tracker

Smart Habit Tracker ist eine einfache Web-Anwendung zur Verfolgung täglicher Gewohnheiten.
Das Projekt wurde mit **React** und **TypeScript** entwickelt und verwendet **Tailwind CSS**
für das Styling.

## Funktionen

- Hinzufügen neuer Gewohnheiten
- Löschen einzelner Gewohnheiten
- Löschen aller Gewohnheiten mit einem Klick
- Markieren von Gewohnheiten als erledigt (Checkbox)
- Automatische tägliche Aktualisierung
- Anzeige der Gesamtanzahl der Gewohnheiten
- Anzeige der erledigten Gewohnheiten
- Prozentuale Fortschrittsanzeige
- Berechnung und Anzeige des Streaks (aufeinanderfolgende Tage)
- Speicherung aller Daten im LocalStorage

## Streak-Logik

Der Streak zeigt an, an wie vielen aufeinanderfolgenden Tagen eine Gewohnheit
bis einschließlich heute erledigt wurde.
Wird ein Tag übersprungen, wird der Streak zurückgesetzt.

## Technologien

- React
- TypeScript
- Tailwind CSS

## Datenspeicherung

Alle Gewohnheiten, Streaks und Statusinformationen werden im **LocalStorage**
des Browsers gespeichert, sodass die Daten auch nach einem Neuladen der Seite erhalten bleiben.
