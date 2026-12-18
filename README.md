# Abenteuer · Prompt-Generator

[Offene Roadmap](docs/roadmap.md) · [Changelog](CHANGELOG.md) ·
[Erprobung und Erhaltungsziele](docs/erprobung.md)

## Aktuell: Überraschungsangriff und Heilerentwurf · Generator 0.27.0

Regelbasis **0.23.0** erlaubt einer tatsächlich überraschenden Seite einen freien
Angriff vor Initiative. Danach beginnt Runde eins regulär. Neue Heiler können
einen einfachen Heilzauber ohne Fokus und eine stärkere Variante mit Fokus
erhalten. Der Bogen legt die Bedingungen fest. Die [Kurztests](docs/tests/kampf-k3-kurztest.md)
decken beide Änderungen ab; laufende Kampagnen wechseln ihre Regeln nur auf Wunsch.

## Vorheriger Stand: Kampferöffnung und Heilmagie · Generator 0.26.0

Regelbasis **0.22.0** zählt eine echte überraschende Eröffnung als Zug der
ersten Runde. Bei kampfbereiten Gegnern kommt die Zugfolge vor der erzählten
Aktion. Heilzauber verwenden einen W20 gegen einen angesagten SG und bei Erfolg
einen W4, W6 oder W8 für die Heilmenge, unabhängig von optionalen Schadenswürfeln.
Bestätigte Ausnahmen und laufende Kampagnen bleiben verbindlich.
Die [K2-Kurztests](docs/tests/kampf-k2-kurztest.md) enthalten drei prüfbare Abläufe.

## Vorheriger Stand: Taktische Kämpfe, dynamischer Umfang und Darstellung · Generator 0.25.0

Die Regelbasis **0.21.0** übernimmt den erprobten K1-Kern. Normale, kontrollierte
und riskante Angriffe unterscheiden Trefferchance und Wirkung, nicht den Schaden.
Ein gemeinsames Reaktionsbudget, konkrete Zustände, Aufstehen als Aktion und
richtungsabhängige Deckung schaffen nutzbare Entscheidungen. Vor eigenen Aktionen
erscheint eine kurze Erinnerung an Möglichkeiten; Reaktionen werden am Auslöser
angeboten. Ausgewählte W4/W6/W8 behalten ihre bisherige Schadensvariation.

**Dynamisch** ist der neue Standard für den Abenteuerumfang: kurze und längere
Konflikte nach Inhalt und Entscheidungen, jeweils mit konkretem Ziel und erreichbarem
Abschluss. Erfolge bringen das Ende näher; eine neue Voraussetzung verlängert nicht
routinemäßig denselben Konflikt. Kurz, Mittel und Ausführlich bleiben auswählbar.
Kampagnenstruktur, Atmosphäre und Darstellungsgrad bleiben davon unabhängig.

**Darstellung der Welt:** Zurückhaltend, Deutlich (Standard) oder Drastisch steuern
körperliche Details in der gesamten Welt. Die Auswahl verändert weder Schaden noch
Tod oder dauerhafte Verletzungen. Ton und ausdrücklich ausgeschlossene Inhalte
bleiben verbindlich. Humor ist situationsbezogen; ein Scherz macht eine düstere
Kampagne nicht zur Komödie. Welt-, Figuren- und Crewtemplates übernehmen die Auswahl.

Sichtbare Weltfolgen tragen Ergebnisse in spätere Möglichkeiten weiter, ohne jeden
Erfolg durch eine neue Krise zu entwerten. Bestätigte Fähigkeiten behalten ihre
Wirkung und Regeneration; begrenzte Techniken werden nicht pauschal pro Kampf aufgefüllt.
Bestehende Kampagnen wechseln ihre Regeln nur auf ausdrücklichen Wunsch.

Code-/Paketprüfungen belegen konsistente Ausgaben, keine garantiert fehlerfreie
Spielleitung über lange Chats. Noch nicht erprobte Manöver und Langzeitwirkung
stehen weiterhin in der [Roadmap](docs/roadmap.md).

## Vorheriger Stand: Kampagnen fortsetzen und Spieltab-Komfort · Generator 0.24.0

Die Regelbasis bleibt unverändert bei **0.20.0**. Bestehende Kampagnen behalten ihre
bestätigten Werte, Fähigkeiten und Vereinbarungen.

- **Kampagne fortsetzen:** kopierbares Template für einen separaten KI-Chat. Den
  vollständigen Markdown-Chatexport dort anhängen; Startbogen/Startpaket, Spieltab
  und ältere Saves ergänzen nur. Der Chatexport ist maßgeblich. Das Ergebnis umfasst
  eigenständigen Speicherstand, Prüfbericht und erste Fortsetzungsnachricht.
- **Meine Kampagnen:** Vorbereitungen mit Original-Startpaket und letztem ausdrücklich
  gespeichertem Spieltab lokal ablegen. Alte Pakete unverändert öffnen oder ihre
  Vorbereitung unter der aktuellen Generatorversion bearbeiten. Ablage zusätzlich
  als JSON sichern; sie enthält keine Chats und ersetzt keinen vollständigen Save.
- **Spieltab:** Sitzungsnotizen ablegen/bearbeiten, Abschnitte einklappen/umordnen,
  Attribute und Status oben sehen. Bestätigte Kampfwerte manuell ergänzen. Beim
  Speichern wird eine zugehörige abgelegte Kampagne aktualisiert; ein Export enthält
  Bogen, Welt/Crew, Notizen, Kampfnotizen und Reihenfolge zusammen.
- Impulse in der Vorbereitung sind verdeckt; der Startimpuls steht unter Welt.
  Die optionale Crew folgt dem Figureneditor. Fünf Vorschläge erklären ihre
  unkalibrierten Prozent-Schätzungen; diese bewerten keine Spielqualität.

Keine automatische Chat-Synchronisierung, neue Spielregel, externe Speicherung oder
KI-Anfrage im Generator. Umgesetzte Pakete stehen im [Changelog](CHANGELOG.md),
noch offene Aufgaben und Entscheidungen in der [Roadmap](docs/roadmap.md).

## Vorheriger Stand: Konfliktablauf und vollständiger Spieltab · Generator 0.23.0

Die Regelbasis **0.20.0** klärt den Wechsel zwischen Gespräch und Würfelanforderung,
den Übergang in Kämpfe und die tatsächliche Wirkung von Täuschungen. Gegner greifen
mit ihren eigenen Würfen gegen Verteidigung an; sichtbare LP und vollständige Boni
bleiben verbindlich. Kurze Abenteuer dürfen Entdeckungen und nachvollziehbare Rätsel
enthalten, ohne zu einer endlosen Hauptgeschichte zu werden. Abgeschlossene
folgenreiche Ergebnisse erhalten ihre EXP unabhängig von Überschriften und Beute.

Der Spieltab übernimmt beim Öffnen aus dem Generator auch Welt- und optionale
Crewangaben. Unter **Welt und Begleiter aktualisieren** lassen sich späteres Wissen
und weitere Bekanntschaften manuell ergänzen. Diese Texte bleiben bei Bogenänderungen
erhalten und gehören zum gemeinsamen Export, Kopieren und Gerätestand. Es gibt keine
automatische Übernahme aus dem Spielchat und keine Ermittlung von Begleitern aus Freitext.

**Speicheroptionen** stehen oben. Beim Schließen oder Neuladen warnt der Browser,
wenn der aktuelle Stand noch nicht exportiert oder auf dem Gerät gespeichert wurde,
auch bei noch nicht übernommenen Änderungen im geöffneten Bearbeitungsdialog.
Kopieren allein gilt nicht als Sicherung. Der Browser bestimmt Darstellung und
Verfügbarkeit der Schließwarnung; sie ersetzt keinen Export. Nach erneutem Laden
kann eine frühere Exportbestätigung fehlen – ein aktueller Gerätestand wird erkannt.

## Grundlage: Mehrere Entwürfe zur Auswahl · Generator 0.22.0

In den Vorbereitungsdialogen für **Welt, Figur und Crew** lässt sich unabhängig
**Mehrere Vorschläge zur Auswahl** aktivieren. Das exportierte Template fordert
zuerst fünf kurze Grundlagen mit unkalibrierten Wahrscheinlichkeitsschätzungen an.
Du wählst im externen KI-Chat eine aus oder passt sie an. Erst dann entsteht das
vollständige JSON für den bestehenden Import. Ohne Haken entsteht direkt ein Entwurf.
Die Auswahl findet im KI-Chat statt; der Generator führt keine KI-Anfragen aus.

Eigene Vorgaben, offene Hintergrundbereiche und die übernommenen Grundlagen bleiben
verbindlich. Welt → Figur → optionale Crew gilt weiterhin. Der Entwurfsimpuls ist
unabhängig zuschaltbar; beide Optionen sind zunächst aus und werden beim Zurücksetzen
gelöscht. Während der Vorbereitung bleibt die jeweilige Auswahl beim Schließen und
Wiederöffnen des Dialogs erhalten; sie ist keine browserübergreifende Speicherung.
Das Verfahren adaptiert [Verbalized Sampling](https://arxiv.org/abs/2510.01171).
Ein erster Weltversuch wurde als kreativer bewertet; ein Gewinn für Figuren, Crew
oder lange Abenteuerfortsetzungen ist noch nicht nachgewiesen. Die Pluginregeln
bleiben bei 0.19.0.

## Grundlage: Auftragsvielfalt und Figurendialog · Generator 0.21.0

Bei offenen Übergängen vergleicht die Spielleitung die letzten Unternehmungen
nach Zielen und entscheidenden Handlungen. Wiederholt sich das Muster, bereitet
sie eine spielerisch andere Gelegenheit vor. Die Regelbasis ist 0.19.0.

Unter **Figur vorbereiten** stehen KI-Template, JSON-Import und Bogendownload in
einem Dialog. Die Bearbeitung bleibt auf der Figurenseite.

## Grundlage: Entwurfsimpulse · Generator 0.20.0

In den KI-Templates für Welt, Figur und Crew lässt sich je ein Impuls zuschalten,
ansehen und neu auslosen. Er regt offene Details an; eigene Vorgaben haben Vorrang.
Der Impuls erscheint nur im jeweiligen Template. Ausgeloste Entwürfe prüfst und
übernimmst du wie bisher. Spielregeln und Startimpuls bleiben unverändert.

## Grundlage: Strukturierte Vorbereitung · Generator 0.19.0

Welt- und Crewtemplates liefern jetzt JSON statt formatiertem Fließtext.
Antworten lassen sich als Datei oder Text prüfen, in einzelnen Feldern bearbeiten
und übernehmen. Der Generator erzeugt daraus einen einheitlichen Starttext ohne
Bilder, Links oder Entwurfsanweisungen. Wiederholte Übernahme ersetzt den Entwurf.

Die Reihenfolge ist verbindlich: Welt festlegen, Figur übernehmen, optional Crew
vorbereiten. Welt- und Figurenänderungen erhalten vorhandene Entwürfe, verlangen
aber vor der Ausgabe eine erneute Prüfung. Bei Figurenerstellung im Spielchat
bleibt die vorherige Crewerstellung gesperrt. Ohne Crew bleibt die direkte
Übernahme eines gültigen Bogens über „Weiter zur Ausgabe“ möglich.

Das Plugin und die Spielregeln bleiben **0.18.0**.
[Bedienung, Formate und Prüfgrenzen 0.19](docs/strukturierte-vorbereitung-0.19.md)

## Grundlage: Abwicklung und kreative Vorbereitung · 0.18.0

Kampfauflösung bündelt Angriff, ausgewählten Schadenswurf, LP und nächste Aktion;
NSC-Würfe werden selbstständig abgeschlossen. Figurenrede bleibt frei von
Regelzahlen. Fahrzeug-/Geschützwirkung wird vor dem Einsatz festgelegt.
Abgeschlossene Ergebnisse erhalten EXP unabhängig von späterem Verkauf oder
Behördenwegen; Eigentum, erwarteter Erlös und verfügbares Geld bleiben getrennt.

Das Charaktertemplate macht aus einer kurzen Idee einen facettenreichen,
prüfbaren Entwurf einschließlich passender Hintergrundvorschläge. Bewusst offene
Angaben und bestätigte Bögen bleiben erhalten. Optionale Dialoge liefern außerdem
KI-Templates für Welt und Crew. Weltentwürfe ergänzen die Weltvorgaben;
Crewentwürfe bleiben eigenständig und können der Startnachricht hinzugefügt werden.
Keine KI-Aufrufe im Generator und kein automatischer Chat-Abgleich.

[Änderungen, Bedienung und Prüfgrenzen 0.18](docs/abwicklung-und-kreative-vorbereitung-0.18.md)

## Grundlage: Abenteuergrenzen und Spieltempo · 0.17.0

Umfang und Fortsetzung haben getrennte Aufgaben. Ein entschiedenes Ziel wird in
derselben Antwort mit EXP und freigeschalteten Verbesserungen abgerechnet, auch
wenn Hintergrundfragen offenbleiben. Standardantworten bleiben bei höchstens 250
Wörtern, mit begrenzten Ausnahmen für entscheidende Szenen und vollständige Abrechnungen.
Starttalente bleiben +2; spätere Verbesserungen erlauben +1 bis +5 oder Meisterschaften.
Der Spieltab ergänzt Beschreibung und Hintergrund, während manuell gepflegte
Fortschrittsdaten im Bogen/Export bleiben. Außergewöhnliche Technik wird als Ausnahme
etabliert. Diese Regeln sind keine technische Garantie für das Verhalten des Spielchats.

[Änderungen und Prüfgrenzen 0.17](docs/abenteuergrenzen-und-spieltempo-0.17.md)

## Grundlage: EXP, unabhängige Beute und Weltpräsenz · 0.16.0

Abgeschlossene bedeutende Ergebnisse bringen verbindlich 1–3 EXP, auch bei
Niederlagen. Je 2 EXP wird sofort eine persönliche Verbesserung mit drei
Auswahlmöglichkeiten angeboten. Beute, Geschenke und Lohn bleiben unabhängig.
Training ist keine zusätzliche Freischaltpflicht. Bogen und Übersicht führen
EXP-Rest und verfügbare Verbesserungen; keine automatische Chat-Synchronisierung.
Alle zehn Weltvorlagen erhalten spielbare eigene Schwerpunkte. Die vorhandenen
Kampfabläufe unterscheiden Spieler- und NSC-Würfe unmittelbar am Handlungsschritt.

## Grundlage: Abschlüsse und spürbarer Fortschritt · 0.15.0

Eröffnungen und Folgeabenteuer erhalten denselben Auftrag: ein spielbarer Konflikt,
entscheidende Herausforderungen und ein erreichbares Ergebnis. Erfolge verändern
die Gegenseite und ermöglichen einen Abschluss, statt regelmäßig eine weitere
Pflichtuntersuchung zur bisherigen Hauptbedrohung zu eröffnen. Kurz bleibt ein
begrenztes Abenteuer; eine offene Kampagne kann danach etwas Neues beginnen.

Entwicklung wird ohne Erinnerung ausgezahlt. Neue Fähigkeiten, ausgebaute Kräfte,
stärkere Waffen und Gegenstände mit einsetzbaren Fähigkeiten ergänzen Attribute,
Ressourcen und Einfluss. Forschungszugang ersetzt kein bereits verdientes Können;
gewöhnliche Gegner wachsen nicht automatisch mit. Routine und delegierte Arbeit
können abgeschlossen werden, während Verbündete ihre eigenen Interessen behalten.

Der Generator zeigt seinen Stand und die erwartete Regelversion auch im Startpaket.
Fähigkeitsressourcen stehen bei Fähigkeiten. Waffenvorlagen zeigen das tatsächliche
Profil oder „Eigenes Profil“; Identität und zusätzliche Hintergrundfakten sind im
Erstellungstemplate getrennt. Figurenformat und manuell gepflegte Spielübersicht
nehmen konkrete Belohnungen bereits auf; kein automatischer Abgleich mit dem Chat.

[Umfang, Fortschrittsbeispiele und Prüfgrenzen](docs/abschluesse-und-fortschritt-0.15.md)

## Generator und Spielübersicht · seit 0.12

**Welt → Spielvorgaben → Figur → Ausgabe.** Schritte sind direkt anwählbar;
fehlende Pflichtangaben werden im zuständigen Schritt erklärt. Der Charaktereditor
ist in Bereiche gegliedert, KI-Template und Import öffnen eigene Dialoge.
„Bogen hier vorbereiten“ ist Standard. Ein gültiger Bogen wird mit „Weiter zur Ausgabe“ übernommen; ohne Bogen bleibt die Ausgabe gesperrt, außer bei ausdrücklich gewählter Chat-Erstellung.

Fähigkeiten haben getrennte Angaben für Reichweite, Ziele/Fläche und Schaden.
Bestehende Wirkungs- und Grenztexte bleiben erhalten. Ausrüstung behält Anzahl,
Tragplätze je Stück, Bonus und Beschreibung. Spielregeln und Erzählauftrag bleiben bestehen.

Im Ausgabeschritt öffnet **Im Spieltab öffnen** eine übersichtliche Darstellung
mit einklappbaren Fähigkeiten, Werten und großen Notizen links. Die Spalten sind tauschbar. Auch der Welt-Schritt übergibt einen bereits gültigen Bogen. Änderungen erfolgen in einem eigenen Dialog;
der Startbogen bleibt erhalten. Bogen und Notizen lassen sich gemeinsam exportieren
und importieren. Keine automatische Verbindung zum Spielchat.

Eine statische deutschsprachige Web-App ohne Anmeldung und ohne KI-Aufruf im Generator.

[Bedienung und Reichweitenregeln](docs/layout-und-faehigkeiten-0.12.md) ·
[Aktuelle Roadmap](docs/roadmap.md)

## Plugin-Regelbasis 0.18.0

Unter `plugins/freie-spielleitung-02/` liegt eine eigenständige, allgemeine
Spielleitung mit vier ausführlichen Regelreferenzen. Sie verbessert Erzähltempo,
Rätsellogik, Kampftransparenz, Entwicklung und Zustandsführung. Mitgebrachte
Setting- und Figurenangaben erlauben unterschiedliche Durchgänge mit derselben
Pluginfassung. Eine eigene Modell-API ist nicht enthalten.

[Verwendung, Regeländerungen und Paketierung](docs/regelbasis-0.2.md)

Die Regelbasis **0.8.0** trennt die Kontrolle über die eigene Figur von
Schonung durch die Welt. Gegner handeln aus Wissen, Temperament und Zielen,
einschließlich eigener Angriffe und unvereinbarer Absichten. Der gewählte Ton
prägt das Spiel; Standard und Hardcore unterscheiden den Umgang nach einem
Tod, nicht die grundsätzliche Gefahr. Fantasy soll auch in Folgehandlungen
konkrete Möglichkeiten, Wesen und Orte liefern.

Das Charaktertemplate verlangt wirksame Fähigkeiten auf dem gewünschten
Machtniveau, einschließlich passender Schadensmagie. Reichweite, Ziele/Fläche,
Kosten, Schaden und Umgebungsfolgen werden vor Bestätigung definiert. Macht,
Ruf und Entwicklung dürfen gewöhnliche Hindernisse tatsächlich leichter machen.
Bestätigte Figuren werden nicht automatisch verändert. Die Qualität späterer
Abenteuer ist weiterhin offen; technische Prüfung beweist keinen Spielspaß.
[Änderungen, Grenzen und Prüfumfang](docs/weltinitiative-0.8.md).

Neu in **0.9.0**: feste Kampfwerte und Zugfolge, einfache Magie ohne
Ressourcenverbrauch als Vorschlag für neue Kampfmagier und gemeinsame Regeln für
Handlungsunfähigkeit und Erholung aller Beteiligten. Meta-Fragen lösen keine
automatischen Weltkorrekturen aus. Eine separate Charakterübersicht ist nach Abschluss der Vorbereitung im Spieltab zugänglich.
Sie übernimmt die eingetragenen Fähigkeiten und wird nicht mit dem Spielchat synchronisiert.
[Entscheidungen und Prüfumfang](docs/kampf-und-erholung-0.9.md).

Neu in **0.10.0**: Im Schritt Spielvorgaben kann ein optionaler Ausgangsimpuls
aktiviert werden. Er kombiniert nur Umgebung und Ausgangslage; konkrete Motive,
Ziele und Lösungen entwickelt weiterhin die Spielleitung. Die Kennung hält die
Auslosung stabil und erlaubt dieselben Bausteine bei denselben Vorgaben erneut.
Eigene Freitextwelten erhalten keine konkrete zufällige Ortsvorgabe. Bausteine und
Starttext lassen sich bewusst aufdecken oder ungesehen kopieren. Technisch sind
sie im Startpaket einsehbar. Der Talentbonus wird fest als +2 angezeigt;
NSC kennen Fähigkeiten aus dem Bogen nicht automatisch.
[Bedienung, Bausteine und Grenzen](docs/ausgangsimpulse-0.10.md).

Der Generator bietet das Plugin-Startpaket als einzige sichtbare Ausgabe an. Die alte
private Vesper-Spielleitung bleibt für begonnene Durchgänge unverändert.
Das gemeinsame Abenteuerprofil ist im Generator enthalten; der Charaktereditor ist direkt in den Startablauf eingebunden.

## Ausgabe

Projektanweisungen in ein neues Projekt einfügen. Im ersten Chat das Plugin wählen
und die vollständig kopierte Startnachricht senden. Sie enthält Abenteuerprofil
und gegebenenfalls den im Generator vorbereiteten Bogen. Das Startpaket ist auch
als Markdown-Datei herunterladbar.

## Lokal verwenden

Im Projektordner einen statischen Webserver starten, zum Beispiel mit installiertem Python:

```sh
python -m http.server 8080
```

Dann http://localhost:8080 öffnen. Direktes Öffnen über `file://` wird wegen ES-Modulen nicht unterstützt.
Zur Nutzung auf GitHub Pages ist keine lokale Installation nötig.

## GitHub Pages einrichten

1. Ein neues öffentliches Repository `prompt-generator` erstellen, diese Dateien auf `main` pushen.
2. Im Repository unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** wählen.
3. Unter **Actions** den Workflow „Prüfen und veröffentlichen“ starten oder einen neuen Commit pushen.
4. Nach erfolgreicher Veröffentlichung ist die App unter `https://BENUTZER.github.io/prompt-generator/` erreichbar.

Der Workflow prüft vor jeder Veröffentlichung alle Kombinationen. Scheitert eine Prüfung,
wird keine neue Version veröffentlicht. Ein erfolgreiches Deployment ersetzt die vorhandene Website.

## Quellcode und Prüfung

- `src/worlds.mjs`, `src/world-editor.mjs`: Weltvorlagen, Anpassungen und Konfliktprüfung.
- `src/profile.mjs`, `src/plugin-profile.mjs`: Abenteuerprofil und ausgewählte Vorgaben.
- `src/outputs.mjs`: Pluginverweis und Startpaket-Texte.
- `src/app.mjs`, `src/setup.mjs`: Vorbereitungsschritte und Ausgabe.
- `src/character.mjs`: Figurenformat, Werteprüfung, Import, Export und KI-Template.
- `src/character-editor.mjs`, `src/character-view.mjs`: gemeinsam verwendeter Editor.
- `src/play-desk.mjs`, `src/play-state.mjs`: Spielübersicht, Notizen und Speicherung.
- `plugins/freie-spielleitung-02/`: Regelreferenzen und Plugin-Metadaten.

```sh
npm test
npm run check
npm run plugin:check
npm run plugin:build
```

Die Tests prüfen Datenstrukturen, bekannte Konflikte, Ausgaben und Paketkonsistenz.
Freitexte und tatsächlichen Spielspaß können sie nicht vollständig bewerten.
Ungültige Eingaben sperren die Ausgabe. Der Download speichert Starttexte und
ist kein vollständiger Kampagnenspielstand.

## Datenschutz

Die Berechnungen laufen im Browser. Kein Tracking, keine externen Schriften und
keine automatischen Übertragungen der Auswahl. Der Spieltab verwendet
sessionStorage für die Tab-Wiederherstellung und auf Wunsch localStorage für
den Gerätestand. Der Generator selbst speichert Eingaben nicht automatisch.
GitHub verarbeitet als Hoster normale Seitenaufrufe. Der erzeugte Text wird erst
durch eigenes Einfügen an den gewählten Chatdienst übergeben. Repository und
Textmodule sind öffentlich; keine persönlichen Daten oder Schlüssel einchecken.

## Zusatzwürfel und Hilfen

Zusatzwürfel einzeln kombinieren. D% setzt D10 voraus. D4/D6/D8 variieren Schaden symmetrisch um ±1; der Mittelwert bleibt 2/3/4. D10 für Fundtabellen, D12 für Weltereignisse, D% für Prozentchancen. Attributproben bleiben W20. Hilfen beim Hover oder per Info-Symbol öffnen (auch Touch/Tastatur). Ein gemeinsames Overlay verhindert Layoutverschiebungen; Escape, Klick außerhalb oder Scrollen schließt es. Standardmäßig würfelt der Spieler für seine Figur. Keine Regel entfernt wegen eines deaktivierten Schadenswürfels: dann gilt der Grundschaden.

## Charaktererstellung

„Selbst festlegen“ ist der Standard. „Aus Kurzbeschreibung“ leitet bei neuen Figuren fehlende Angaben aus dem Konzept ab, unter denselben Attribut-, Talent- und Ressourcenregeln. Der Entwurf wird mit dem Spieler abgestimmt. Gilt für alle Settings; vorhandene Figuren und Spielstände werden nicht neu erzeugt. Ohne vorbereiteten Bogen wird die Beschreibung beim Spielstart im Chat eingegeben. Alternativ bereitet der eingebundene Editor einen Bogen beziehungsweise ein KI-Erstellungstemplate vor. Bei dieser Auswahl wird die unpassende Chat-Erstellungsoption ausgeblendet.

## Eine Spielerfigur

Die Auswahl „Spielergruppe“ und der separate Koop-Regelkern wurden entfernt.
Der Generator richtet sich vorerst an eine menschliche Person mit einer Figur.
Gefährten bleiben NSC und können weiterhin mitentwickelt werden.
Alte Konfigurationen mit einer Koop-Spielerzahl werden ausdrücklich abgewiesen,
statt stillschweigend als Solo-Spiel ausgegeben zu werden.


## Probenhäufigkeit, Erzähltempo und Spielstandexport

Probenhäufigkeit ist unabhängig von Atmosphäre, Schwierigkeit und Würfelbedienung:
- **Ausgewogen** (Standard): regelmäßige sinnvolle Proben auch außerhalb von Kämpfen.
- **Erzählorientiert**: nur bedeutende Unsicherheiten mit spürbaren Folgen auswürfeln.
- **Spielorientiert**: mehr Gelegenheiten für Risiken und Chancen, ohne Würfelquote, Routinewürfe oder künstliche Teilschritte.

Erzähltexte passen sich der Szene an, ohne starre Wortzahl. Schnelle Wechsel bleiben knapp;
wichtige Schauplätze und Wendepunkte dürfen ausführlicher werden. Spielerentscheidungen bleiben offen.
Spielstandexporte sind von der Erzähltextlänge ausgenommen: eigenständig, vollständig und bei Bedarf
in nummerierten Teilen. Fehlende oder unsichere Angaben werden markiert. Das erweitert weder das
Kontextfenster noch garantiert es die Wiederherstellung bereits vergessener Details.


## Abenteuerfokus und Figurenwissen

Alltag und Beziehungen bleiben möglich. Außerhalb von Cozy hält die Spielleitung das Ziel
und den nächsten möglichen Schritt präsent und greift sie nach Ruhephasen aktiv wieder auf.
Das erzwingt keine Spielerentscheidung und erzeugt keine künstliche Dringlichkeit.

Regelbegriffe und Zahlen wie Würfe, Fokuspunkte, LP und Boni bleiben in der Metaebene.
Figurendialoge, Gedanken und innerweltliche Dokumente verwenden keine Ressourcenstände.
Figuren dürfen nur wahrnehmbare Folgen wie Erschöpfung oder Verletzungen einschätzen.

## Gemeinsames Abenteuerprofil

Das Startpaket verwendet die Daten aus `src/profile.mjs` (Profilversion 2).
Die Welt wird vor dem Chatstart festgelegt. „Eigene Welt“ erfordert eine kurze
Weltbeschreibung; alle anderen Vorlagen liefern bearbeitbare Vorgaben. Die Spielleitung ergänzt passende Details und klärt nur wesentliche
Lücken oder Widersprüche, statt die Einrichtung im Chat zu wiederholen.

- **Atmosphäre:** Abenteuerlich, Cozy, Düster oder Horror. Abenteuerlich beginnt
  nicht mehr mit der missverständlichen Vorgabe „Cozy bis abenteuerlich“.
- **Abenteuerumfang:** Kurz, mittel oder ausführlich; betrifft die Verflechtung
  des Konflikts, keine Minuten-, Wort- oder Szenenquote.
- **Verlauf:** Einzelabenteuer, zusammenhängende Kampagne mit Gesamtfinale oder
  offene Kampagne mit eigenständigen Abenteuern in derselben Welt.
- **Spielschwerpunkte:** optional bis zu zwei aus Entdeckung, Ermittlung und
  Rätsel, Beziehungen und Verhandlung sowie Action und Gefahr. Ohne Auswahl
  bleibt das Spiel situativ vielfältig.
- **Eigene Vorgaben und Ausschlüsse:** optionaler Freitext, getrennt von der Welt.

Beteiligung der Figur, Abwechslung, gültige Abschlüsse und organische Fortsetzungen
sind gemeinsame Erzählvorgaben. Das Profil legt keine Handlung oder Lösung vorab
fest. „Kurz + offene Kampagne“ ist ausdrücklich möglich. Nach einem Einzelabenteuer
beginnt eine Fortsetzung nur auf Wunsch. NSC handeln weiterhin eigenständig;
der Spieler muss die nächste Handlung nicht durch eine Auftragssuche erzwingen.

Zurückspringen erhält Weltbeschreibung, Schwerpunkte und eigene Vorgaben.
„Profil zurücksetzen“ löscht diese Einstellungen, erhält aber den vorbereiteten Bogen.

## Charakterbogen-Editor

„Bogen hier vorbereiten oder importieren“ öffnet den Editor direkt im Generator
und funktioniert für beide Ausgabemodi. Die Weltvorgaben werden automatisch
übernommen. Die separate Seite `character.html` bleibt eigenständig nutzbar. Vier Attribute bleiben bestehen. Der Editor umfasst Identität,
Talente, konkrete Fähigkeiten, situative Schwächen, LP/Ressourcen, Ausrüstung,
Bedürfnisse, bestätigten/offenen/ausgeschlossenen Hintergrund und Entwicklung.
Nach Prüfung lässt sich der Bogen ausdrücklich bestätigen; Änderungen heben die
Bestätigung auf. JSON dient der späteren Bearbeitung, Text dem Spielstart. Beim
Weiterführen eines bestätigten Startbogens bleibt das Original separat erhalten.

Das kostenlose Prompt-Template kann in beliebigen KI-Chats aus einer
Kurzbeschreibung einen importierbaren Entwurf erzeugen. Es ruft keine KI auf.
Alte API-Formate werden nicht unterstützt; während der Prototypenphase gibt es keine Kompatibilitätsgarantie. Der Editor speichert nicht
automatisch: Vor Neuladen oder Schließen JSON herunterladen.

[Bedienung, Format und Grenzen](docs/charakterbogen.md)

## Frühere Überarbeitung nach dem Mason-Test (Regelsatz 0.2.1)

Die frühere Fassung 0.2.1 ergänzte die private Freie Spielleitung 0.2 um
aktiver Beteiligung der Spielerfigur, geraffter Routine und eigenständigen
Abenteuern innerhalb einer Kampagne. Der Umfang gilt je Abenteuer. Frühe gute
Lösungen bleiben gültig; es werden keine zusätzlichen Pflichtszenen angehängt.
Bilder erscheinen nur auf ausdrücklichen Wunsch. Das Erstellungstemplate trennt
unbekannte Biografie von tatsächlichen Spielerausschlüssen und fordert konkrete,
beobachtbare Schwächenauslöser statt erfundener Gefühle oder Ressourcenregeln.
Das sind Anweisungen an das Modell, keine garantierte Erzählqualität.

Bei vorbereitetem Bogen ist die gemeinsame Startnachricht erst nach formaler
Prüfung und ausdrücklicher Bestätigung kopierbar. Änderungen an den übergebenen
Weltvorgaben oder Ausschlüssen heben diese Bestätigung auf, erhalten aber alle
Bogenwerte. Umfang und Ton ändern den Bogen nicht. Beide Ausgabemodi verwenden
dieselbe Figur. Ein Quellenwechsel zur Erstellung im Chat entfernt sie nur aus
der Ausgabe, nicht aus dem Editor. „Profil zurücksetzen“ setzt die
Abenteuerauswahl zurück; der Bogen bleibt erhalten und muss bei geänderter Welt
neu bestätigt werden. Keine automatische Speicherung nach Neuladen.

[Prioritäten und bewusst zurückgestellte Punkte](docs/roadmap.md)


## Überarbeitung 0.3.0 nach den Rika-Durchläufen

Die internen Spielleitungsanweisungen, ausgewählten Regeln und das KI-Template
sind auf Englisch formuliert. Spielsprache und Oberfläche bleiben Deutsch;
Attributnamen, LP und SG bleiben erhalten. Englisch ist eine redaktionelle
Entscheidung, kein Nachweis besserer Modellleistung.

Fehlschläge haben konkrete Folgen. Derselbe Ansatz darf erneut versucht werden,
wenn die Lage es erlaubt; Zeit, Kosten und Gefahr laufen weiter. Vorbereitung
muss eine benannte Wirkung haben. Talente beschreiben brauchbare Bereiche statt
einzelner Handgriffe. Entwicklung darf neue Richtungen und vereinbarte
Umschulung eröffnen. Abenteuer sollen Interessen, Beziehungen, Entscheidungen und
passende unterschiedliche Herausforderungen entwickeln, einschließlich Kämpfen.
Die bisherigen Zahlenregeln, Kommandos und Exporte bleiben erhalten.

## Einstieg und Sprachtrennung 0.3.1

Das Plugin heißt **Open Game Master**; Regelsatz **0.3.1** wird separat angezeigt.
Die Oberfläche erklärt zwei Schritte: Projektanweisungen und eine gemeinsame
erste Chatnachricht. Der bestätigte Bogen steht genau einmal in dieser Nachricht.
Der eingebundene Editor klappt seine zusätzliche Vorschau ein und bietet dort
keine zweite Kopieraktion für denselben Spielstart an. Der separate Editor
behält Kopieren und Exportieren.

Alle vorgegebenen Anweisungen, Überschriften, Regelbegriffe und Referenztexte
sind Englisch. `src/language.mjs` legt zentral `language = German` für erzeugte
Spielstarts und Charaktertemplates fest. Die Sprache steuert Erzählung, Dialoge,
sichtbare Regelbegriffe und Kommandos. Eigene Texte/Namen werden nicht übersetzt.
Die deutsche Oberfläche und ihre Hilfen sind davon getrennt. Eine Sprachauswahl
in der Oberfläche ist noch nicht vorhanden.

Die damalige Umstellung führte Figurenformat Version **2** ein, mit englischen
Attributschlüsseln `strength`, `dexterity`, `intellect`, `insight` und Format-ID
`open-game-master-character`. Alte Testbögen werden nicht importiert; bei einem
neuen Test einen neuen Bogen erzeugen. Numerische Regeln bleiben unverändert.
Das vorhandene Vesper-Beispiel ist eine aktualisierte Testdatei, kein Altimport.

[Rückkehr zum Stand vor 0.3.0](docs/rollback-0.3.md).


## Geführter Generator und Bogenformat 3

Beide Ausgabemodi führen jetzt durch vier Vorbereitungsschritte:
**Welt → Spielvorgaben → Figur → Prüfung und Ausgabe**. „Weiter“ prüft den
aktuellen Schritt; „Zurück“ erhält die Eingaben. Starttexte und Kopieraktionen
werden erst am Ende freigegeben. Fehlende Angaben erscheinen als konkrete
Hinweise, nicht als scheinbar laufender Ladevorgang. Ein bestätigter Bogen ist
genau einmal in der Startnachricht enthalten. Die abschließende Übersicht
zeigt auch Startgeld und macht nicht festgelegte Mittel sichtbar.

Format **3** trennt Geld (`finances`), Fähigkeitsressourcen (`vitals.resources`)
und optionale besondere Bedürfnisse (`needs`). Geld hat Währung/Betrag sowie
optionale Kaufkraft- und Vermögensangaben; keinen künstlichen Maximalwert oder
Regeneration. Bedürfnisse bleiben auf Wunsch rein beschreibend. Das kostenlose
KI-Template fordert passende Startmittel und konkretisiert die bestehenden
Ausrüstungs- und Schwächeregeln.

**Unverändert bleiben Plugin-Regelsatz 0.3.1, Erzählvorgaben, Probenhäufigkeit und
Antwortlänge.** Es wird kein Pluginupdate benötigt. Für den nächsten Vergleich
neuen Bogen mit dem aktuellen Template erstellen; der Prototyp übernimmt keine
alten Bogenformate. Nara kann unabhängig davon im bestehenden Chat weiterlaufen.

Prüfungen des geführten Ablaufs liegen in `test/setup.test.mjs`, des neuen
Bogens in `test/finances-and-needs.test.mjs`. Die Website bleibt ohne
Laufzeitabhängigkeiten, API, Anmeldung oder automatische Speicherung.


## Abenteuerfortsetzung und Abschlüsse 0.4.0

Nach dem Jaro-Test wurden beide Ausgaben und das bestehende Plugin gemeinsam
überarbeitet. In laufenden Kampagnen führt eine angeforderte Alltagsraffung bis
zur nächsten spielbaren Situation mit nachvollziehbarer Beteiligung und einer
bedeutsamen Entscheidung. Ausdrücklich gewünschte Alltagsszenen, Ablehnung,
Pause und das Ende eines Einzelabenteuers bleiben erhalten.

Schwerpunkte bestimmen die Art der Herausforderungen, nicht deren Wegfall.
Eine kooperative Figur oder ein sozialer Schwerpunkt überschreibt den gewählten
Gefahrenton nicht. Wirkliche Lösungen bleiben gültig; die Spielleitung soll
keinen Konflikt gegen eine erfolgreiche Lösung erzwingen.

Abschlüsse richten sich nach erreichten, gescheiterten oder aufgegebenen Zielen.
Offene Hintergrundfragen oder Arbeit anderer Figuren verschieben sie nicht
unbegrenzt. Vereinbarte Bezahlung, Kontakte und dauerhafte Entwicklung werden
unterschieden. Entwicklung wird bei einem substanziellen Abschluss angeboten,
nicht nach jeder Routineaufgabe. Die Meilensteinregeln werden im Plugin schon
bei der ersten bedeutsamen Auflösung geladen, auch ohne Kapitelüberschrift.

Das Charaktertemplate hält Entwurfs- und Bestätigungsanweisungen aus den
bestätigten fiktionalen Hintergrundfakten heraus. Vorhandener Freitext wird
nicht automatisch umgeschrieben. Bogenformat 3, Zahlenregeln, Würfelbedienung,
Probenhäufigkeit und Antwortlängenvorgabe bleiben erhalten.

[Prüfsituationen und Grenzen der Verifikation](docs/fortsetzung-0.4.md).


## Weltvorlagen und fokussierte Kurzabenteuer 0.5.0

Zehn Weltvorlagen mit zunächst eingeklappten Anpassungen ersetzen die bisherige
Viererauswahl. Grundlage (eigenständig, inspiriert, bekanntes Universum), Epoche,
Technik, Kräfte, Gesellschaft und Mythologie ergeben ein gemeinsames Weltprofil
für beide Ausgaben und den Charakterbogen. Bewusste Mischungen sind möglich;
erkennbare Konflikte erfordern Bestätigung. Widersprüche zwischen ausdrücklichen
Angaben müssen aufgelöst werden. Freitext wird nicht vollständig semantisch geprüft.
Eigene Änderungen bleiben beim Vorlagenwechsel erhalten, bis sie zurückgesetzt werden.

Kurze Abenteuer lösen ein zentrales Ziel auf, bevor Folgeaufgaben beginnen.
Gegenspieler, Ziele und Lösungen sollen sich stärker unterscheiden; soziale
Lösungen bleiben gültig, andere Vorgehensweisen müssen für die Figur tragfähig sein.
Die Fassung baut auf den Abschlüssen und Übergängen aus 0.4.0 auf.

[Bedienung, Annahmen, Prüfumfang und Rückkehrpunkt](docs/welten-und-kurzabenteuer-0.5.md).

[EXP und Weltprofile 0.16](docs/exp-und-weltprofile-0.16.md)
