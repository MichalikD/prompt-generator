# Erprobung und Erhaltungsziele

Ergänzt das [Changelog](../CHANGELOG.md);
offene Aufgaben stehen ausschließlich in der [Roadmap](roadmap.md).
Ausführliche frühere Einordnungen bleiben im [Archiv](roadmap-archiv-bis-0.24.md).
Keine zweite Aufgabenliste oder verbindliche Spielregelquelle.

## Aussagekraft

Code-/Datenprüfungen, isolierte Szenen und menschliche Kampagnenläufe sind
unterschiedliche Nachweise. Eine implementierte Regel garantiert keine dauerhafte
Befolgung im Spielchat. Rückmeldungen suchen bewusst Schwächen; ihre Anzahl ist
keine negative Gesamtwertung. Konfiguration, Modellmodus und Spielerinteresse
sind in den freien Läufen nicht experimentell getrennt. Private Exporte und
konkrete Kampagnenszenen werden nicht veröffentlicht.

## Zusammengefasste Spielerfahrungen

| Erprobung | Beobachteter Nutzen | Grenze der Aussage |
| --- | --- | --- |
| Ausgangsimpulse | Fünf Starts mit Interesse 6 / 8,5 / 7 / 9 / 8; zwei gern gespielte Fortsetzungen | Keine Garantie langfristiger Vielfalt; bekannte Motive bleiben |
| Kreative Vorbereitung | Besondere Figuren, konkrete Welten und Beziehungen schaffen persönliche Anlässe | Herkunft und Folgeaufträge können trotzdem ähnliche Muster bilden |
| Fünf Entwurfsgrundlagen | Weltversuch mit Interesse 5 / 7 / 8 / 5 / 4 als kreativer bewertet; gewählte Idee bleibt in Ausarbeitung erhalten | Wirkung der Wahrscheinlichkeitsschätzungen nicht isoliert; Figuren/Crew nicht vollständig getrennt geprüft |
| Kurze Abenteuer | Mehrere Läufe zeigen passende Abschlüsse, Entwicklung und organische Übergänge | Einzelne spätere Vorhaben weiten sich wieder aus; freiwillige Vertiefung beachten |
| Greifbarer Gewinn | Besondere Funde, nutzbares Eigentum, Einkommen, Käufe und Kräfte motivieren | Studienzugang oder bloße Forschung ist noch keine nutzbare Fähigkeit |
| Solo- und Gruppenspiel | Unterstützung, wiederkehrende Kontakte und eigenständige Vorhaben tragen | Einzelne starke Gruppen bewaffneter Gegner machen nur Umwege attraktiv; Crew ist keine Pflicht |
| Langer Cyberpunklauf | Viel Spaß, starke Eigenmotivation, Aufrüstung, Beziehungen und freiwillige Fortsetzung über den Chatwechsel | Lauf bewusst beendet, kein erzähltes Kampagnenfinale; späteres Kreisgefühl trotz unterschiedlicher Einzelaufträge |
| Fortsetzung mit 0.24 | Vollständigen Export rekonstruieren und Save als Text in neuen Chat einfügen ermöglicht stimmigen Anschluss | Nicht alle Nebendetails manuell verifiziert; später Werte-/Orts-/Identitätsverluste, keine perfekte Wiederherstellung |

Der lange Cyberpunklauf wurde als sehr erfolgreicher Durchlauf beendet. Die
Bindung an die erarbeitete Figur und der Wunsch, sie möglicherweise später wieder
aufzugreifen, sind positive Spielergebnisse. Das Ende ist weder Figurentod noch
Beweis eines abgeschlossenen Hauptbogens. Für die weitere Entwicklung ist kein
erneuter langer Lauf derselben Figur vorausgesetzt.

## Kampagnenvergleich und K1

Zehn als gelungen ausgewählte Kampagnen wurden über Vergleichskarten ausgewertet;
Vesper vollständig, andere in unterschiedlich großen Stichproben (etwa 5,5–40,7 %).
Die Auswahl belegt keine allgemeine Erfolgsquote und Versionsunterschiede keine
Kausalität. Besonders tragfähig: persönlich reizvolle Figuren, handlungswirksame
Weltbesonderheiten, gemeinsam gewachsene Beziehungen und praktisch nutzbarer Fortschritt.
Interesse kann trotz dieser Stärken sinken, wenn zentrale Figurenmöglichkeiten
ungenutzt bleiben, die Rolle moralisch verflacht, Abschlüsse endlos verschoben oder
vor ausreichender Entfaltung erreicht werden. Ruhe und friedliche Lösungen sind
belegte positive Gegenbeispiele, keine grundsätzlich zu vermeidenden Tätigkeiten.

Der isolierte K1-Test umfasst zwei unbewaffnete Duelle und einen Teamkampf mit
Deckung. Der Spieler bewertet die Kämpfe als taktischer und insgesamt besser.
Verteidigen/Gegenstoß, wirksames Umwerfen mit Aufstehaktion und die Angriffsstile
veränderten Entscheidungen. Nicht jedes Manöver wurde benutzt oder musste benutzt
werden. Ein Gegenstoß-Angebot wurde erst nach Nachfrage nachgeholt; die kurze
Aktionsübersicht soll Möglichkeiten erinnerbar halten, ohne jedes Mal Regeln zu
wiederholen. Zwei Duelle mit unterschiedlichen Siegern sind kein Balancenachweis.
Teil-/Volldeckung und Geometrie wurden nicht vollständig streng geprüft; Halten,
Schieben, Entwaffnen, Bereitschaft und weitere Sonderfälle bleiben offen. Private
Exporte bleiben außerhalb der Repo; die neutralen K1-Testdaten liegen unter docs/tests.

## Kampagnen mit Regelbasis 0.21

- **Arko (beendet):** Kontrollierter Angriff und Gegenstoß waren wirksam; der
  W6-Schaden folgte korrekt der ausgewählten Variation. Die Startfinte bot gegenüber
  Grundhandlungen wenig eigenen Nutzen. Abschlüsse und Weiterreisen gelangen;
  ein falscher EXP-Reststand löste trotzdem eine zusätzliche Auswahl aus und
  wurde nach Nachfrage korrigiert.
- **Sarius (erfolgreicher Langlauf):** Eigenständige Gefährten tragen Kämpfe,
  Gespräche, Erkundung und sinnvolle Verteilung direkt nutzbarer Beute. Unterschiedliche
  Abenteuer fanden lokale Abschlüsse, während weitere Ziele freiwillig offenstanden.
  Frühere Kontakte, Absprachen und beiläufige Erinnerungen wirkten später weiter;
  einzelne Zeit- und Meta-Unstimmigkeiten blieben. Die Erzähldynamik ist nicht getrennt
  von Modell und Einstellungen bewertet. Wiederholt automatische Heilung im Kampf
  und uneindeutige Kampferöffnungen gaben Anlass für 0.22. Eine situationsabhängige
  Schadensschwäche war spielerisch nützlich; das belegt noch keine verlässliche
  Anwendung in anderen Begegnungen.
- **Taktik und Ablauf:** Gezielte Trefferbeschreibungen änderten die Bewegung
  nicht. Verteidigen und kurzer Rückstoß waren im Duell wenig attraktiv; im Team
  und bei passender Umgebung können sie nützlich bleiben. Eine erst nach dem
  Halbfinale angekündigte Rast erschwerte die Entscheidung, Techniken vorher
  einzusetzen. Begleitergewinne aus Ausrüstung waren sichtbar; die Fortführung
  früherer persönlicher Verbesserungen blieb weniger klar. Eine Meta-Frage löste
  eine Figurenreaktion aus. Ob Auswahlbuttons zum Problem beitragen, bleibt offen.

Damit ist die Crew-Dynamik erneut beobachtet. Für langfristige Vielfalt, die
unveränderte Abwicklung von Schleichen und Schaden oder Mehrspieler ergibt sich
daraus noch kein neuer Nachweis.

## Bei Änderungen bewahren

- Spielerentscheidungen, freie Wege und eigene Ziele; sinnvolle friedliche Lösungen
  nicht nachträglich verlängern oder entwerten.
- Beziehungen, Humor, persönliche Entwicklung und wiederkehrende Kontakte.
  Wärme darf bestehen, ohne jede Fraktion gleich freundlich zu machen.
- Gewünschten Alltag und ruhige Zeit raffen können; keine automatische Krise
  als Strafe für Delegation, Vorsicht oder Erholung.
- Begehbare Kaufziele, tatsächlich ausgelieferte besondere Ausrüstung und
  Auswirkungen von Können, Ruf und Besitz.
- Entwicklung auch nach bedeutsamen Niederlagen und unmittelbar spielbare Gewinne.
- Persönliche Revanche, vorhandene Wunden und die vorher geklärte Verfügbarkeit
  von Rast und rastgebundenen Ressourcen über mehrere Turnierkämpfe.
- Teamtaktik mit Zielwahl, Deckung, Bewegung und konkreten Wechselwirkungen von
  Nah-/Fernkampf. Transparente, freiwillige und reversible Wettkampfprofile können
  funktionieren, ohne alle Fortschritte zu löschen.
- Einfache Datenformate, eigenständige optionale Crew und verständliche Grenzen
  manueller Speicherung; keine zusätzliche Verwaltungspflicht pro Spielzug.

## Belastbare Gegenbeispiele und Grenzen

| Thema | Was die bisherigen Verläufe unterscheiden helfen |
| --- | --- |
| Taktik | Enge Einzelduelle zeigen oft nur Trefferbilanz; Team-/Deckungsgefechte erzeugen bereits wirkliche Entscheidungen. Kein Beleg, dass jede Kampfmechanik ersetzt werden muss. |
| Fortschritt | Viele EXP-Abrechnungen funktionieren; ein ausdrücklich abgeschlossener und bezahlter Auftrag bleibt trotzdem ohne EXP bis zur Erinnerung. Abschlussklarheit ist nicht die einzige Ursache. |
| Kampagnenentwicklung | Gegner, Datenlecks und konkurrierende Organisationen werden angelegt, ihre Folgen verbleiben aber teilweise in delegierter Ermittlung. Weitere Namen/Informationen sind noch kein veränderter Weltzustand. |
| Verhandlung | Einigung nach verlorenen Kämpfen kann plausibel sein und ist oft Spielerentscheidung. Wiederholt ausschließlich vernünftig lösbare Aufträge schränken die Auswahl trotzdem ein. |
| Vergütung | Eine niedrigere interne Prämie wurde ausdrücklich akzeptiert. Unterschiedliche Honorare allein sind kein Fehler; Verhältnis zu Bedingungen und Kaufpreisen bleibt wichtig. |
| Kontinuität | Ein übernommener Save kann selbst Fehler enthalten; spätere vergessene Produktwerte sind davon zu trennen. Typische Namen über mehrere Läufe sind etwas anderes als kollidierende Identitäten in einem Lauf. |
| Regelwissen | Wahrnehmbare Verletzungen/Kompetenz dürfen Figuren einschätzen. Exakte LP-, Würfel- oder Verteidigungszahlen in Dialogen verletzen die bestehende Trennung. |
| Plugin/Tempo | Bewusste Neuaufrufe und sichtbare Statussymbole wurden beobachtet. Symbole oder ihr Fehlen belegen weder dauerhafte Aktivierung noch die Ursache späterer Fehler. |
| Kleine Unstimmigkeiten | Ein unpassendes Erfolgssymbol oder ein hypothetischer Dialogsatz muss den Spaß nicht beeinträchtigen. Spielrelevante Folgen wiegen schwerer als vollständige Darstellungsfehlerfreiheit. |

## Technischer Prüfstand

Versionierte Detaildokumente beschreiben jeweils ihre Daten-, DOM-, Szenen- oder
Zahlenprüfungen. Für 0.24 wurden bestehende Tests, neue Persistenztests, Syntax-/
Paketprüfung und DOM-Smokes ausgeführt. Eine echte visuelle Browserprüfung war
in dieser Umgebung blockiert; DOM-Prüfung ersetzt sie nicht.

Für 0.25/0.21 bestehen 105 automatisierte Tests, 355 repräsentative aktive
Options-/Optionspaar-/Würfelkonfigurationen und die Ton/Darstellung/Umfang/Verlauf-
Matrix mit bestätigtem Bogen. Pluginquelle und reproduzierbares Paket wurden geprüft.
Zwei DOM-Smokes prüfen neue Standardwerte, Auswahl und Archivwiederherstellung sowie
Welt→Figur→Crew, Import/Export, Entwurfsdialoge und Ausgabe. Das sind keine visuellen
Browserprüfungen und kein neuer Langzeit-Spieltest der veröffentlichten Regeln.

Die Umsetzung von 0.25/0.21 folgt diesen Erkenntnissen. Sie beweist weder langfristige
Modellbefolgung noch die Balance aller Manöver. Neue Beobachtungen ergänzen diese Übersicht;
nur daraus abgeleitete offene Arbeit wird in der Roadmap präzisiert.

Die [K2-Kurztests](tests/kampf-k2-kurztest.md) prüfen die 0.22-Regelentscheidungen
an drei festen Abläufen. Sie ersetzen keine Prüfung der Modellbefolgung im Spielchat.

Im anschließenden K2-Spielchat liefen Initiative, überraschende Eröffnung und
Heilwürfe mit den tatsächlich eingegebenen Würfen korrekt. Der erfolgreiche
Initiativewurf im Hinterhalt zeigte jedoch, dass die vorgezogene Aktion in diesem
Fall keinen spürbaren Gewinn brachte. Bei der zweiten Heilung wurde der
Rundenwechsel nicht vollständig ausgespielt. Die
[K3-Kurztests](tests/kampf-k3-kurztest.md) prüfen deshalb beide möglichen
Initiativreihenfolgen sowie Heilung mit und ohne Fokus über den Rundenwechsel.

Im K3-Spielchat mit 0.23.0 blieb der freie Überraschungsangriff zusätzlich zum
regulären Zug erhalten. Die Wache gewann die reguläre Reihenfolge; der
Gegenfall mit einem ursprünglichen Initiativesieg der Spielfigur wurde nicht
gespielt. Heilung ohne Fokus, vollständiger Rundenwechsel und einmalige
Fokuskosten für Gruppenheilung funktionierten bei Erfolg und Fehlschlag; im
Erfolgsfall galt ein gemeinsamer W6 für beide Ziele. Beide Starts enthielten
die Sollabläufe, benutzten aber abweichende tatsächliche Würfe. Das ist kein
Nachweis für dieselbe Befolgung im Langlauf.

### R09-Schleich-Kurztest mit Regelbasis 0.23.0

- **Geräusch ohne Sichtkontakt:** Die angekündigte Suche begann nach dem
  Fehlschlag. Rückzug war möglich; erst weiteres Warten ohne Deckung führte
  zur direkten Entdeckung. Kein erneuter Schleichwurf für denselben Versuch.
- **Direkter Blickkontakt:** Der Fehlschlag führte wie angekündigt sofort zur
  Entdeckung. Eine spätere erfolgreiche Flucht brach die Verfolgung ab,
  ohne das Wissen der Wache über den Eindringling zurückzusetzen.
- **Erfolgreiche Annäherung:** Die Wahl zwischen Vorbeigehen und Angriff blieb
  offen. Der gewählte Angriff wurde einmal vor Initiative abgewickelt. Nach
  dem regulären Initiativesieg hatte die Spielfigur weiterhin ihren ersten
  Zug vor der Wache; damit ist der in K3 noch offene Reihenfolgefall beobachtet.

Die Startnachrichten enthielten keine Sollausgänge. Nicht gespielt wurden ein
Fehlschlag in der dritten Szene, ihre alternativen Handlungen oder ein ganzer
Kampf. Die drei Ergebnisse rechtfertigen vor dem Langlauf keine Änderung der
Schleichregel. Die Befolgung in einer freien Kampagne bleibt offen.
