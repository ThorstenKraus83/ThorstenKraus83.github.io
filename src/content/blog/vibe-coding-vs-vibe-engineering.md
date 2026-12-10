---
title: 'Vibe Coding vs. Vibe Engineering: Wo der Unterschied liegt'
description: 'Beide nutzen KI-Agenten, doch nur eines übernimmt Verantwortung für den Code. Warum der Unterschied zwischen Vibe Coding und Vibe Engineering entscheidend ist.'
pubDate: 2026-12-10
tags: ['Agentisches Coding', 'Softwarearchitektur', 'Vibe Coding']
---

Kaum ein Begriff hat die Diskussion über KI in der Softwareentwicklung so geprägt wie „Vibe Coding“. Er klingt locker, nach Flow und schnellen Ergebnissen. Genau darin liegt das Missverständnis: Vibe Coding ist eine legitime Arbeitsweise – aber eben nicht die, mit der wir professionelle Software bauen. Dafür braucht es etwas anderes. Simon Willison hat dafür den Begriff „Vibe Engineering“ vorgeschlagen.

<figure class="diagram" id="matrix"><svg class="matrix" viewBox="0 0 384 348" role="img" aria-labelledby="matrix-title matrix-desc"><title id="matrix-title">Matrix: KI-Anteil und Leitplanken</title><desc id="matrix-desc">Vier Felder. Waagerechte Achse: Anteil KI-generierter Code, nach rechts zunehmend. Senkrechte Achse: Leitplanken und Verantwortung, nach oben zunehmend. Oben links: Klassisch, wenig KI, volle Kontrolle, solide, aber langsamer. Oben rechts, hervorgehoben: Vibe Engineering, viel KI, volle Verantwortung, schnell und tragfähig. Unten links: Quick and Dirty, wenig KI, wenig Absicherung, altbekanntes Risiko. Unten rechts: Vibe Coding, viel KI, kaum Leitplanken, ideal für Prototypen. Ein Pfeil mit der Beschriftung „plus Leitplanken“ führt von Vibe Coding nach oben zu Vibe Engineering.</desc><defs><marker id="matrix-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="matrix-head" d="M0 0L10 5L0 10z"/></marker><marker id="matrix-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="matrix-head matrix-head--accent" d="M0 0L10 5L0 10z"/></marker></defs><path class="matrix-axis" d="M6 322V4" marker-end="url(#matrix-arrow)"/><path class="matrix-axis" d="M6 322H382" marker-end="url(#matrix-arrow)"/><text class="matrix-axis-label" x="16" y="13">Leitplanken &amp; Verantwortung</text><text class="matrix-axis-label" x="380" y="342" text-anchor="end">Anteil KI-generierter Code</text><rect class="matrix-box" x="16" y="24" width="176" height="114" rx="10"/><rect class="matrix-box matrix-box--accent" x="204" y="24" width="176" height="114" rx="10"/><rect class="matrix-box matrix-box--open" x="16" y="194" width="176" height="114" rx="10"/><rect class="matrix-box matrix-box--open" x="204" y="194" width="176" height="114" rx="10"/><text class="matrix-title" x="30" y="52">Klassisch</text><text class="matrix-text" x="30" y="74">Wenig KI,</text><text class="matrix-text" x="30" y="92">volle Kontrolle</text><text class="matrix-note" x="30" y="116">solide, aber langsamer</text><text class="matrix-title matrix-title--accent" x="218" y="52">Vibe Engineering</text><text class="matrix-text" x="218" y="74">Viel KI,</text><text class="matrix-text" x="218" y="92">volle Verantwortung</text><text class="matrix-note" x="218" y="116">schnell und tragfähig</text><text class="matrix-title" x="30" y="222">Quick &amp; Dirty</text><text class="matrix-text" x="30" y="244">Wenig KI,</text><text class="matrix-text" x="30" y="262">wenig Absicherung</text><text class="matrix-note" x="30" y="286">altbekanntes Risiko</text><text class="matrix-title" x="218" y="222">Vibe Coding</text><text class="matrix-text" x="218" y="244">Viel KI,</text><text class="matrix-text" x="218" y="262">kaum Leitplanken</text><text class="matrix-note" x="218" y="286">ideal für Prototypen</text><path class="matrix-link" d="M292 194V140" marker-end="url(#matrix-arrow-accent)"/><rect class="matrix-pill" x="236" y="153" width="112" height="26" rx="13"/><text class="matrix-pill-text" x="292" y="170.5" text-anchor="middle">+ Leitplanken</text></svg><figcaption>Nicht der KI-Anteil unterscheidet Vibe Coding von Vibe Engineering, sondern die Leitplanken.</figcaption></figure>

## Vibe Coding: Den Code vergessen

Geprägt hat den Begriff Andrej Karpathy im Februar 2025. Er beschrieb damit eine Arbeitsweise, bei der man sich ganz dem Ergebnis hingibt und – so sein Kern – vergisst, „that the code even exists“. Man beschreibt, was man will, probiert aus, was der Agent liefert, und bittet um Änderungen. Den generierten Code liest man nicht.

Das ist kein Vorwurf. Für Prototypen, kleine Helferlein oder ein Wochenendprojekt ist Vibe Coding großartig. Die Einstiegshürde sinkt, Ideen werden in Minuten greifbar. Problematisch wird es, sobald andere Menschen die Software nutzen, Daten verarbeitet werden oder jemand den Code später weiterentwickeln muss. Martin Fowler nennt die typischen Risiken: Sicherheitslücken, schwer wartbarer Code und Fehler, die niemand bemerkt, weil niemand hinsieht.

## Vibe Engineering: Schnell sein und trotzdem verantwortlich bleiben

Simon Willison hat im Oktober 2025 den Gegenpol beschrieben: erfahrene Entwicklerinnen und Entwickler, die mit Coding-Agenten deutlich schneller werden und trotzdem die volle Verantwortung für das Ergebnis behalten. Der Agent schreibt einen Großteil des Codes, aber der Mensch entscheidet, prüft und steht dafür ein.

Inzwischen setzt sich dafür auch der Begriff „Agentic Engineering“ durch. Gemeint ist dasselbe: professionelles Arbeiten mit KI-Agenten, dessen Ergebnis produktionsreif und wartbar ist.

## Der Unterschied liegt nicht im Werkzeug

Beide Arbeitsweisen können mit exakt denselben Werkzeugen stattfinden. Der Unterschied liegt in der Haltung und im Umfeld:

| Aspekt | Vibe Coding | Vibe Engineering |
| --- | --- | --- |
| Ziel | Schnell etwas, das funktioniert | Software, die dauerhaft trägt |
| Umgang mit Code | Wird nicht gelesen | Wird verstanden und geprüft |
| Qualitätssicherung | „Läuft doch“ | Tests, Reviews, Automatisierung |
| Verantwortung | Bleibt offen | Liegt klar beim Menschen |
| Geeignet für | Prototypen, Experimente, Eigenbedarf | Produktivsysteme, Teams, Kundenprojekte |

## Was Vibe Engineering in der Praxis ausmacht

Interessant ist, wie sehr sich die Liste der Erfolgsfaktoren mit klassischen Engineering-Tugenden deckt. Agenten belohnen genau die Praktiken, die gute Teams ohnehin pflegen:

<figure class="diagram" id="ablauf">
<div class="diagram-panels"><svg class="flow" viewBox="0 0 320 378" role="img" aria-labelledby="vc-t vc-d"><defs><marker id="vc-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="flow-head-mark" d="M0 0L10 5L0 10z"/></marker></defs><title id="vc-t">Ablauf beim Vibe Coding</title><desc id="vc-d">Drei Schritte im Kreis: Wunsch formulieren, KI erzeugt Code, ausprobieren. Läuft es nicht, wird nachjustiert. Am Ende läuft die Software, aber niemand kennt den Code.</desc><text class="flow-head" x="24" y="30">Vibe Coding</text><rect class="flow-box" x="24" y="56" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="79" text-anchor="middle">Wunsch formulieren</text><text class="flow-text flow-sub" x="139" y="97" text-anchor="middle">„Bau mir …“</text><path class="flow-arrow" d="M139 114V134" marker-end="url(#vc-ah)"/><rect class="flow-box" x="24" y="140" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="163" text-anchor="middle">KI erzeugt Code</text><text class="flow-text flow-sub" x="139" y="181" text-anchor="middle">wird kaum gelesen</text><path class="flow-arrow" d="M139 198V218" marker-end="url(#vc-ah)"/><rect class="flow-box" x="24" y="224" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="247" text-anchor="middle">Ausprobieren</text><text class="flow-text flow-sub" x="139" y="265" text-anchor="middle">Läuft es?</text><path class="flow-arrow" d="M139 282V302" marker-end="url(#vc-ah)"/><rect class="flow-box flow-box--end" x="24" y="308" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="331" text-anchor="middle">Ergebnis läuft</text><text class="flow-text flow-sub" x="139" y="349" text-anchor="middle">Code kennt niemand</text><path class="flow-loop" d="M256 251H268V83H262" marker-end="url(#vc-ah)"/><text class="flow-loop-label" x="273" y="167" transform="rotate(90 273 167)" text-anchor="middle">nachjustieren</text></svg><svg class="flow flow--accent" viewBox="0 0 320 462" role="img" aria-labelledby="ve-t ve-d"><defs><marker id="ve-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="flow-head-mark" d="M0 0L10 5L0 10z"/></marker></defs><title id="ve-t">Ablauf beim Vibe Engineering</title><desc id="ve-d">Fünf Schritte: Aufgabe mit Kontext und Kriterien, Agent setzt um, automatische Prüfung mit Tests, Typen, Linter und CI, Review durch Menschen, Merge. Prüfung und Review geben Feedback an den Agenten zurück. Am Ende verantwortet das Team den Code.</desc><text class="flow-head" x="24" y="30">Vibe Engineering</text><rect class="flow-box" x="24" y="56" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="79" text-anchor="middle">Aufgabe formulieren</text><text class="flow-text flow-sub" x="139" y="97" text-anchor="middle">Kontext &amp; Akzeptanzkriterien</text><path class="flow-arrow" d="M139 114V134" marker-end="url(#ve-ah)"/><rect class="flow-box" x="24" y="140" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="163" text-anchor="middle">Agent setzt um</text><text class="flow-text flow-sub" x="139" y="181" text-anchor="middle">in klaren Modulgrenzen</text><path class="flow-arrow" d="M139 198V218" marker-end="url(#ve-ah)"/><rect class="flow-box" x="24" y="224" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="247" text-anchor="middle">Automatische Prüfung</text><text class="flow-text flow-sub" x="139" y="265" text-anchor="middle">Tests · Typen · Linter · CI</text><path class="flow-arrow" d="M139 282V302" marker-end="url(#ve-ah)"/><rect class="flow-box" x="24" y="308" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="331" text-anchor="middle">Review durch Menschen</text><text class="flow-text flow-sub" x="139" y="349" text-anchor="middle">verstanden, nicht nur gelesen</text><path class="flow-arrow" d="M139 366V386" marker-end="url(#ve-ah)"/><rect class="flow-box flow-box--end" x="24" y="392" width="230" height="54" rx="10"/><text class="flow-text" x="139" y="415" text-anchor="middle">Merge</text><text class="flow-text flow-sub" x="139" y="433" text-anchor="middle">Team verantwortet den Code</text><path class="flow-loop" d="M256 251H268V167H262" marker-end="url(#ve-ah)"/><text class="flow-loop-label" x="273" y="209" transform="rotate(90 273 209)" text-anchor="middle">Feedback</text><path class="flow-loop" d="M256 335H294V167H262" marker-end="url(#ve-ah)"/><text class="flow-loop-label" x="299" y="251" transform="rotate(90 299 251)" text-anchor="middle">Korrektur</text></svg></div>
<figcaption>Gleiche Werkzeuge, anderer Ablauf: Beim Vibe Engineering sichern automatische Prüfung und Review jede Änderung ab, bevor sie ins Produkt geht.</figcaption>
</figure>

- **Automatisierte Tests:** Ohne verlässliche Tests kann ein Agent behaupten, etwas funktioniere – geprüft hat es niemand.
- **Planung vor der Umsetzung:** Erst gemeinsam einen Plan schärfen, dann umsetzen lassen.
- **Dokumentation und klare Architektur:** Gute Struktur und Doku geben dem Agenten den Kontext, den er braucht.
- **Versionskontrolle und kleine Schritte:** Änderungen bleiben nachvollziehbar und lassen sich zurückdrehen.
- **Code Reviews:** Wer schnell und gründlich prüfen kann, profitiert am meisten.
- **Klare Anweisungen und Feedback:** Mit Agenten zu arbeiten ähnelt Führungsarbeit – Kontext geben, Erwartungen formulieren, Ergebnisse einordnen.

Darüber habe ich schon in [Coding-Agenten brauchen gute Architektur](/blog/agenten-brauchen-architektur/) geschrieben: Der größte Hebel liegt oft nicht im Modell, sondern in der eigenen Codebasis.

## Die Grenze verschwimmt – gerade deshalb braucht es Klarheit

Ehrlicherweise ist die Trennlinie nicht immer scharf. Je besser die Modelle werden, desto größer ist die Versuchung, nicht mehr jede Zeile zu prüfen. Auch Willison beschreibt, dass die Grenze im Alltag verschwimmt. Genau darin sehe ich die eigentliche Gefahr: Wenn ein Agent zehnmal richtig liegt, vertrauen wir ihm beim elften Mal blind – und genau dann ist es der falsche Moment.

Deshalb plädiere ich für eine bewusste Entscheidung, bevor die Arbeit beginnt:

1. **Wofür ist das Ergebnis gedacht?** Wegwerf-Prototyp oder Teil eines Produkts?
2. **Wer trägt die Verantwortung?** Wenn die Antwort „niemand so richtig“ lautet, ist es Vibe Coding.
3. **Welche Leitplanken gibt es?** Tests, Reviews und Automatisierung sind keine Bürokratie, sondern die Voraussetzung, um schnell *und* sicher zu sein.

## Fazit

Vibe Coding und Vibe Engineering sind keine Gegner. Das eine ist ein Werkzeug zum Erkunden, das andere eine Disziplin zum Bauen. Problematisch wird es nur, wenn wir das eine mit dem anderen verwechseln – und Prototypen-Code in Produktion landet, ohne dass ihn jemand verstanden hat.

KI-Agenten verstärken, was bereits da ist: Erfahrung, Architektur, Qualitätskultur. Wer diese Grundlagen hat, wird mit Agenten deutlich schneller. Wer sie nicht hat, wird vor allem schneller darin, Probleme zu erzeugen.

### Quellen

- Simon Willison: [Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/) (Oktober 2025)
- Simon Willison: [Vibe coding and agentic engineering](https://simonwillison.net/2026/May/6/vibe-coding-and-agentic-engineering) (Mai 2026)
- Martin Fowler: [Vibe Coding](https://martinfowler.com/bliki/VibeCoding.html)
