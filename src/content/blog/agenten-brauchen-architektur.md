---
title: 'Coding-Agenten brauchen gute Architektur'
description: 'Warum klare Modulgrenzen, schnelle Tests und explizite Konventionen der größte Hebel für produktives agentisches Coding sind.'
pubDate: 2026-12-09
tags: ['Agentisches Coding', 'Softwarearchitektur']
---

Coding-Agenten können erstaunlich viel: Features umsetzen, Tests schreiben, Fehler eingrenzen. Trotzdem erleben viele Teams sehr unterschiedliche Ergebnisse. In einem Projekt liefert der Agent saubere, passende Änderungen, im nächsten produziert er Code, der zwar kompiliert, aber nicht ins System passt.

Der Unterschied liegt selten im Modell. Er liegt fast immer in der Codebasis.

## Ein Agent ist nur so gut wie sein Kontext

Ein Agent sieht ein Projekt ähnlich wie ein neues Teammitglied am ersten Tag – nur ohne Kaffeeküche und ohne Kollegen, die man fragen kann. Er muss aus Struktur, Namen, Tests und Dokumentation ableiten, wie das System gedacht ist. Je klarer diese Signale sind, desto besser passen seine Änderungen.

## Klare Grenzen halten Änderungen lokal

Wenn Module eindeutige Verantwortlichkeiten und schmale Schnittstellen haben, kann ein Agent eine Änderung dort vornehmen, wo sie hingehört. In einem stark verflochtenen System dagegen „repariert“ er an der Stelle, an der das Symptom sichtbar wird – und erzeugt neue Kopplung.

Die klassischen Architekturprinzipien gelten also weiter, sie werden nur wichtiger:

- **Hohe Kohäsion, lose Kopplung:** Zusammengehöriges liegt zusammen, Abhängigkeiten sind explizit.
- **Sprechende Namen:** Fachbegriffe im Code sind für einen Agenten die wichtigste Landkarte.
- **Dokumentierte Entscheidungen:** Architecture Decision Records erklären nicht nur das Was, sondern das Warum.

## Schnelles Feedback ist die beste Leitplanke

Ein Agent arbeitet iterativ: ändern, prüfen, korrigieren. Wie gut das funktioniert, hängt davon ab, wie schnell und eindeutig die Prüfung ist.

```ts
// Tests sind die Leitplanken des Agenten
expect(calculateTotal(cart)).toBe(42);
```

Eine schnelle, verlässliche Testsuite, statische Typprüfung und ein Linter mit klaren Regeln geben dem Agenten sofort Rückmeldung. Fehlen sie, verlagert sich die Qualitätssicherung komplett ins Code-Review – und damit zurück zum Menschen.

## Konventionen explizit machen

Vieles, was ein erfahrenes Team „einfach weiß“, steht nirgends geschrieben: wie Fehler behandelt werden, wo Konfiguration liegt, welche Bibliotheken bevorzugt sind. Agenten profitieren enorm davon, wenn dieses implizite Wissen explizit wird – etwa in einer kurzen Projektbeschreibung im Repository, die Struktur, Befehle und Regeln zusammenfasst.

## Fazit

Investitionen in Architektur zahlen sich doppelt aus: für die Menschen, die das System verstehen und weiterentwickeln, und für die Agenten, die sie dabei unterstützen. Wer agentisches Coding produktiv nutzen will, sollte deshalb nicht zuerst nach dem besten Modell fragen, sondern nach der eigenen Codebasis.
