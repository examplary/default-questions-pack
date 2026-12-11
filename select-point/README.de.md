Der Fragetyp Punkt markieren (QTI _select point_) zeigt ein Bild, auf dem Lernende die richtige Stelle anklicken, etwa ein Land auf einer Karte oder einen Teil eines Diagramms.

## Wann Sie ihn einsetzen

- Topografie: eine Stadt, ein Land oder einen Fluss auf einer Karte zeigen.
- Biologie und Physik: einen Teil eines Diagramms zeigen.
- Jede Frage, bei der die Antwort eine Stelle in einem Bild ist.

## So funktioniert es für Lernende

Lernende klicken auf das Bild, um einen Punkt zu setzen, und klicken auf einen Punkt, um ihn zu entfernen. Ist die maximale Anzahl an Punkten erreicht, ersetzt ein neuer Punkt den ältesten.

## Korrektur

Die Bewertung erfolgt automatisch: Die Antwort ist richtig, wenn kein Punkt außerhalb eines Bereichs liegt und die Punkte so viele verschiedene Bereiche treffen, wie Lernende Punkte setzen können. Bei einem Punkt und mehreren Bereichen ist jeder der Bereiche richtig; ohne Begrenzung braucht jeder Bereich einen Punkt.

## Einstellungen

| Einstellung                | Beschreibung                                                                                                                                                                  |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bild                       | Das Bild, auf das Lernende klicken.                                                                                                                                           |
| Richtige Bereiche          | Kreise (oder, bei einem QTI-Import, Rechtecke), auf die Lernende klicken müssen. Klicken Sie auf das Bild, um einen hinzuzufügen, und auf einen Bereich, um ihn zu entfernen. |
| Maximale Anzahl an Punkten | Wie viele Punkte Lernende höchstens setzen können, 0 für keine Begrenzung.                                                                                                    |

Punkte und Bereiche werden im Koordinatensystem des Bildes gespeichert: den Einstellungen `width` und `height`, wenn ein QTI-Import sie angibt, sonst der eigenen Größe des Bildes. Eine Antwort speichert jeden Punkt als `"x,y"`-String.
