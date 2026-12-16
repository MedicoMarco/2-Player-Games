/* V5: wider factual coverage, with 12 new questions per smaller theme. */
(function(B){
'use strict';
B.varied('general',`
estimate|m|Wie viele Wochen hat ein gewöhnliches Kalenderjahr ungefähr?|52|40|60|72
match|m|Welche Kombination aus Beruf und Arbeitsgegenstand stimmt?|Restaurator – Erhaltung von Kulturgütern|Meteorologe – Herstellung von Schuhen|Kartograf – Reparatur von Musikinstrumenten|Geologe – Übersetzung von Romanen
odd|m|Welches dieser Wörter bezeichnet eine Tagesordnung statt eines Raums?|Agenda|Atrium|Foyer|Auditorium
compare|m|Welche der folgenden Einheiten entspricht der größten Länge?|Eine Seemeile|Ein Kilometer|100 Meter|500 Meter
scenario|m|Ein Brief soll einen Empfänger möglichst eindeutig erreichen. Welche Angabe gehört zur postalischen Adresse?|Postleitzahl|Blutgruppe|Bildschirmauflösung|Bankleitzahl
deduce|m|Ein Zug fährt um 14:45 Uhr los und braucht 95 Minuten. Wann erreicht er planmäßig sein Ziel?|16:20 Uhr|16:00 Uhr|15:40 Uhr|16:40 Uhr
statement|h|Welche Aussage über das metrische System ist richtig?|Einheiten können durch Zehnerpotenz-Vorsätze skaliert werden|Ein Meter ist überall anders definiert|Alle Maßeinheiten beziehen sich auf Masse|Ein Liter ist eine Zeiteinheit
order|m|Welche Reihenfolge beschreibt eine gewöhnliche Buchausleihe mit anschließender Nutzung?|Buch auswählen → ausleihen → lesen → zurückgeben|Zurückgeben → lesen → ausleihen → auswählen|Lesen → zurückgeben → ausleihen → auswählen|Ausleihen → zurückgeben → auswählen → lesen
compare|h|Welche dieser Flächen ist am größten?|Ein Quadratkilometer|Ein Hektar|Ein Ar|100 Quadratmeter
estimate|m|Wie viele Tage haben drei gewöhnliche Jahre ohne Schalttag zusammen?|1.095|365|730|1.500
match|m|Welches Zeichen und seine Bedeutung im üblichen Zahlensystem stimmen?|% – Hundertstelanteil|‰ – Millionstelanteil|€ – Längeneinheit|°C – Zeiteinheit
scenario|h|Eine Statistik nennt den Median statt des Mittelwerts. Welche Eigenschaft des Medians ist nützlich?|Einzelne extreme Werte beeinflussen ihn meist weniger|Er muss stets größer als alle Werte sein|Er entspricht stets der Summe|Er verwendet keine geordneten Daten
`);
B.varied('technology',`
match|m|Welches Computerbauteil und seine Funktion stimmen?|Netzteil – Versorgung mit geeigneten Spannungen|SSD – Erzeugung von Tonwellen|Grafikkarte – Kühlung des gesamten Gebäudes|RAM – dauerhafte optische Speicherung
estimate|m|Ein Netzwerk überträgt idealisiert 8 Megabit pro Sekunde. Wie viele Megabyte sind das pro Sekunde?|1 MB|8 MB|64 MB|0,125 MB
compare|m|Welche Technik verwendet üblicherweise eine Satellitenkonstellation zur Positionsbestimmung?|GNSS|NFC|HDMI|SATA
odd|m|Welches Bauteil ist kein Halbleiterbauelement?|Mechanischer Taster|LED|MOSFET|Fotodiode
scenario|m|Ein Gerät soll bei Dunkelheit automatisch seine Anzeige dimmen. Welcher Sensor ist geeignet?|Umgebungslichtsensor|Beschleunigungssensor|Mikrofon|Drucksensor
deduce|h|Ein Datenstrom sendet 250 Pakete pro Sekunde mit je 1.000 Byte Nutzlast. Wie hoch ist die Nutzdatenrate?|2 Mbit/s|250 Mbit/s|0,25 Mbit/s|8 Mbit/s
statement|h|Welche Aussage über symmetrische Verschlüsselung ist zutreffend?|Zur Ver- und Entschlüsselung wird grundsätzlich ein gemeinsamer geheimer Schlüssel verwendet|Jeder Schlüssel muss öffentlich sein|Verschlüsselte Daten sind immer kleiner|Sie funktioniert nur ohne Computer
order|m|Ordne die Schichten eines einfachen Webaufrufs vom Anwendungskonzept zur physischen Übertragung.|HTTP → TCP → IP → Ethernet-Übertragung|IP → Ethernet → HTTP → TCP|Ethernet → HTTP → IP → TCP|TCP → Ethernet → HTTP → IP
match|h|Welche Datenstruktur und Eigenschaft passen?|Hash-Tabelle – Schlüssel werden über Hashwerte zugeordnet|Stack – direkter Zugriff auf beliebige Elemente zwingend|Queue – zuletzt hinein, zuerst hinaus zwingend|Verkettete Liste – Elemente müssen zusammenhängend im Speicher liegen
compare|h|Welche Einheit beschreibt am ehesten den elektrischen Wirkungsgrad eines Netzteils?|Prozent|Hertz|Volt|Ohm
scenario|h|Ein Programm verarbeitet Eingaben korrekt, friert aber bei großen Datenmengen ein. Welche Messung hilft bei der Diagnose am ehesten?|Profiling von Laufzeit und Speicherverbrauch|Messung der Monitorfarbe|Ablesen der Dateiendung|Prüfung der Tastaturbeleuchtung
estimate|h|Wie viele mögliche RGB-Farbcodes gibt es bei drei Kanälen mit jeweils 8 Bit?|Etwa 16,8 Millionen|65.536|256|24 Millionen
`);
B.varied('history',`
match|m|Welche historische Kultur und typische Schrift passen zusammen?|Altes Ägypten – Hieroglyphen|Wikinger – moderne Blindenschrift|Inka – lateinische Druckschrift als ursprüngliche Schrift|Römisches Reich – Morsecode
compare|m|Welches Bauwerk entstand in der Antike?|Pantheon in Rom|Eiffelturm|Tower Bridge|Schloss Neuschwanstein
scenario|m|Ein Historiker untersucht eine originale Münze aus der Römerzeit. Welche Quellenart liegt vor?|Sachquelle|Moderne Sekundärliteratur|Zeitgenössisches Video|Digitaler Wetterbericht
deduce|m|Eine Chronik nennt das Jahr 1789. In welchem Jahrzehnt liegt es?|1780er-Jahre|1790er-Jahre|1770er-Jahre|1800er-Jahre
statement|h|Welche Aussage über historische Quellen ist richtig?|Auch zeitgenössische Quellen können voreingenommen sein|Originalquellen sind immer fehlerfrei|Historiker dürfen keine Quellen vergleichen|Eine Quelle muss zwingend schriftlich sein
order|m|Ordne die historischen Entwicklungen nach ihrem ungefähren Auftreten in Europa.|Antike römische Kultur → mittelalterliche Klöster → Renaissance → Eisenbahn|Eisenbahn → Renaissance → Antike → Klöster|Renaissance → Antike → Eisenbahn → Klöster|Klöster → Eisenbahn → Antike → Renaissance
match|m|Welche Person und historische Rolle stimmen?|Nelson Mandela – Gegner der Apartheid in Südafrika|Julius Caesar – Erfinder der Fotografie|Marie Curie – römische Kaiserin|Karl Marx – antiker griechischer Feldherr
odd|m|Welcher Begriff gehört nicht zu historischen Regierungsformen?|Fotosynthese|Monarchie|Republik|Oligarchie
estimate|h|Wie viele Jahre lagen zwischen 1815 und 1848?|33|23|43|53
compare|h|Welches dieser Ereignisse fand im 17. Jahrhundert statt?|Gründung der Royal Society 1660|Wiener Kongress|Französische Revolution|Erfindung des Transistors
scenario|h|Zwei historische Briefe widersprechen sich. Was sollte ein Historiker zuerst prüfen?|Entstehungszeit, Verfasser, Zweck und Kontext beider Briefe|Nur den längeren Brief akzeptieren|Alle Quellen derselben Zeit verwerfen|Den jüngeren Brief automatisch für wahr halten
match|h|Welche Stadt und Kulturstätte passen zusammen?|Tenochtitlan – Zentrum des Aztekenreiches|Cusco – Hauptstadt des Römischen Reichs|Sparta – Zentrum des Inka-Reichs|Karthago – Hauptstadt des mittelalterlichen Japan
`);
B.varied('science',`
match|m|Welche Naturerscheinung und Erklärung stimmen?|Reif – Ablagerung von Eis aus Wasserdampf|Tau – Schmelzen von Gestein|Nebel – reine Stickstoffwolke|Hagel – flüssiges Metall
estimate|m|Wie groß ist die typische Größe vieler Bakterienzellen ungefähr?|Einige Mikrometer|Einige Zentimeter|Einige Meter|Einige Kilometer
compare|m|Welches der folgenden Objekte lässt sich in der Regel nicht mit bloßem Auge erkennen?|Ein einzelnes gewöhnliches Bakterium|Ein Sandkorn|Eine Erbse|Ein Stecknadelkopf
odd|m|Welche Beobachtung ist keine direkte Messung einer physikalischen Größe?|Das Ergebnis gefällt mir.|Die Masse beträgt 12 g.|Die Temperatur beträgt 20 °C.|Die Strecke beträgt 5 m.
scenario|m|Eine Probe enthält grobe feste Partikel in einer Flüssigkeit. Welches Prinzip ermöglicht ihre Abtrennung mit einem Sieb?|Unterschiedliche Teilchengröße|Unterschiedliche elektrische Spannung|Unterschiedliche Farbe allein|Unterschiedliche Schallfrequenz
deduce|h|Eine Probe hat bei 20 cm³ Volumen eine Masse von 54 g. Welche Dichte besitzt sie?|2,7 g/cm³|0,37 g/cm³|34 g/cm³|1.080 g/cm³
statement|h|Welche Aussage über wissenschaftliche Reproduzierbarkeit stimmt?|Andere Forschende sollen ein Ergebnis unter vergleichbaren Bedingungen überprüfen können|Ein Ergebnis darf nur vom ursprünglichen Forscher geprüft werden|Alle Experimente müssen exakt dieselben Geräte verwenden|Reproduzierbarkeit bedeutet immer identische letzte Nachkommastellen
order|m|Ordne typische Größenordnungen von klein nach groß.|Nanometer → Mikrometer → Millimeter → Zentimeter|Mikrometer → Nanometer → Zentimeter → Millimeter|Zentimeter → Millimeter → Mikrometer → Nanometer|Millimeter → Nanometer → Mikrometer → Zentimeter
match|h|Welche Wissenschaft und typische Untersuchung passen?|Paläontologie – Fossilien|Optik – ausschließlich Erdbeben|Genetik – ausschließlich Meeresströmungen|Akustik – ausschließlich Mineralien
compare|h|Welche Messung wäre bei der Bestimmung einer Geschwindigkeit nicht ausreichend?|Nur die zurückgelegte Strecke|Strecke und Zeit|Zwei Positionen mit Zeitpunkten|Direkte Messung mit einem Geschwindigkeitsmesser
scenario|h|Ein Experiment prüft, ob die Temperatur die Keimung beeinflusst. Welche Variable wird gezielt verändert?|Temperatur|Anzahl der ausgewerteten Tabellen|Name des Versuchs|Farbe des Protokollpapiers
estimate|m|Ein Messzylinder enthält 0,025 Liter Flüssigkeit. Welches Volumen sind das in Millilitern?|25|2,5|250|2.500
`);
B.varied('physics',`
estimate|m|Wie groß ist der Druck, wenn eine Kraft von 100 N gleichmäßig auf 0,5 m² wirkt?|200 Pa|50 Pa|100 Pa|500 Pa
match|m|Welche physikalische Größe und Formel passen zusammen?|Frequenz – Kehrwert der Periodendauer|Leistung – Kraft mal Zeit|Dichte – Masse mal Volumen|Impuls – Masse mal Beschleunigung
compare|m|Welche Auflagefläche erzeugt bei gleicher senkrechter Kraft den größten Druck?|1 cm²|2 cm²|5 cm²|10 cm²
odd|m|Welche dieser Größen ist keine SI-Basisgröße?|Kraft|Länge|Zeit|Masse
scenario|m|Eine Schraubenfeder wird innerhalb ihres elastischen Bereichs doppelt so weit gedehnt. Wie ändert sich nach Hooke die Rückstellkraft?|Sie verdoppelt sich|Sie halbiert sich|Sie vervierfacht sich|Sie bleibt konstant
deduce|h|Zwei Widerstände von jeweils 6 Ω sind parallel geschaltet. Wie groß ist ihr Gesamtwiderstand?|3 Ω|12 Ω|6 Ω|36 Ω
statement|h|Welche Aussage über magnetische Feldlinien eines Stabmagneten stimmt?|Sie bilden geschlossene Linien|Sie beginnen im Nichts und enden immer im Vakuum|Sie schneiden sich beliebig|Sie sind immer gerade und parallel
order|m|Ordne elektromagnetische Strahlung nach steigender Frequenz.|Radiowellen → Infrarot → sichtbares Licht → Röntgenstrahlung|Infrarot → Röntgen → Radio → sichtbar|Röntgen → sichtbar → Infrarot → Radio|Sichtbar → Radio → Röntgen → Infrarot
match|h|Welche physikalische Konstante und Einheit passen?|Planck-Konstante – Joulesekunde|Lichtgeschwindigkeit – Kilogramm|Elementarladung – Watt|Boltzmann-Konstante – Meter
compare|h|Welches Licht hat im Vakuum die kürzeste Wellenlänge?|Violettes Licht|Rotes Licht|Gelbes Licht|Grünes Licht
scenario|h|Ein Lichtstrahl trifft genau senkrecht auf eine ebene Wasseroberfläche. Was gilt für den gebrochenen Strahl?|Er ändert seine Geschwindigkeit, aber nicht seine Ausbreitungsrichtung|Er ändert stets die Frequenz|Er wird zwingend vollständig reflektiert|Er bewegt sich danach parallel zur Oberfläche
deduce|x|Ein Photon besitzt die doppelte Frequenz eines anderen Photons. Wie groß ist seine Energie im Vergleich?|Doppelt so groß|Halb so groß|Viermal so groß|Gleich groß
`);
B.varied('chemistry',`
estimate|m|Wie viele Mol sind ungefähr 12 g reiner Kohlenstoff-12?|1 mol|6 mol|12 mol|0,5 mol
match|m|Welche Formel und Stoff passen zusammen?|CaCO₃ – Calciumcarbonat|NaOH – Natriumchlorid|O₂ – Kohlenstoffdioxid|HCl – Wasser
compare|m|Welches Element steht in der gleichen Hauptgruppe wie Natrium?|Kalium|Calcium|Chlor|Helium
odd|m|Welcher dieser Stoffe ist kein Halogen?|Neon|Fluor|Chlor|Brom
scenario|m|Ein Indikator verändert seine Farbe, wenn der pH-Wert einer Lösung wechselt. Welche Eigenschaft lässt sich damit untersuchen?|Säure-Base-Verhalten|Masse des Becherglases|Drehzahl des Rührers|Magnetfeld des Labors
deduce|h|Eine Lösung enthält 0,2 mol eines Stoffes in 0,5 L Gesamtvolumen. Wie groß ist die Stoffmengenkonzentration?|0,4 mol/L|0,1 mol/L|2,5 mol/L|4 mol/L
statement|h|Welche Aussage über ein ideales chemisches Gleichgewicht stimmt?|Hin- und Rückreaktion laufen mit gleicher Geschwindigkeit ab|Alle Reaktionen stehen vollständig still|Edukte müssen vollständig verschwunden sein|Die Konzentrationen aller Stoffe sind immer gleich
order|m|Ordne die genannten Elemente nach steigender Protonenzahl.|Li → Be → B → C|Be → Li → C → B|C → B → Be → Li|B → C → Li → Be
match|h|Welche Stoffklasse und charakteristische Bindung passen?|Alken – Kohlenstoff-Kohlenstoff-Doppelbindung|Alkan – zwingend Dreifachbindung|Edelgas – ausschließlich Ionenbindung|Alkin – ausschließlich Einfachbindungen zwischen Kohlenstoffatomen
compare|h|Welches neutrale Atom besitzt die meisten Elektronen?|Argon|Neon|Helium|Lithium
scenario|h|Ein Gemisch enthält verschiedene gelöste Farbstoffe, die unterschiedlich stark an einem Trägermaterial haften. Welche Trennmethode nutzt diese Eigenschaft?|Chromatografie|Sieben|Magnettrennung|Abschöpfen
deduce|x|Ein Molekül enthält zwei Kohlenstoff- und sechs Wasserstoffatome. Welche Summenformel passt?|C₂H₆|C₆H₂|C₂H₄|CH₃
`);
B.varied('biology',`
match|m|Welcher Bestandteil des Verdauungssystems und seine Funktion passen?|Speiseröhre – Transport von Nahrung zum Magen|Dickdarm – Pumpe für Blut|Gallenblase – Herstellung aller Verdauungsenzyme|Bauchspeicheldrüse – Aufnahme von Sauerstoff aus der Luft
compare|m|Welches Organ gehört zum menschlichen Harnsystem?|Niere|Milz|Lunge|Schilddrüse
odd|m|Welche dieser Strukturen ist kein Teil eines typischen Pflanzenblatts?|Herzklappe|Spaltöffnung|Leitbündel|Palisadengewebe
scenario|m|Eine Person berührt einen warmen Gegenstand und nimmt dessen Temperatur wahr. Welche spezialisierten Strukturen ermöglichen das?|Thermorezeptoren|Rote Blutkörperchen|Ribosomen in Pflanzen|Zahnschmelz
deduce|h|Eine DNA-Sequenz enthält 30 % Adenin in einem doppelsträngigen DNA-Molekül. Wie hoch ist der Anteil von Guanin?|20 %|30 %|40 %|70 %
statement|h|Welche Aussage über mitochondriale DNA stimmt?|Mitochondrien besitzen eigenes Erbmaterial|Mitochondrien sind der einzige Ort menschlicher DNA|Mitochondrien besitzen keine Gene|Mitochondriale DNA besteht aus Aminosäuren
order|m|Ordne die Abschnitte des menschlichen Verdauungstrakts nach dem Weg der Nahrung.|Mund → Speiseröhre → Magen → Dünndarm|Magen → Mund → Dünndarm → Speiseröhre|Dünndarm → Magen → Mund → Speiseröhre|Speiseröhre → Dünndarm → Mund → Magen
match|h|Welche Organellstruktur und Eigenschaft passen?|Chloroplast – Thylakoide|Ribosom – Doppelmembran mit Zellkern|Lysosom – eigener photosynthetischer Apparat|Zentriol – Speicherung des gesamten Genoms
compare|h|Welcher Prozess führt typischerweise zu genetisch neuen Kombinationen in Keimzellen?|Crossing-over in der Meiose|Normale Mitose ohne Mutationen|Proteinabbau|Osmose
scenario|h|Ein Enzym besitzt ein aktives Zentrum, dessen räumliche Form sich stark verändert. Was kann dadurch passieren?|Das passende Substrat bindet schlechter|Die Stoffmenge aller Produkte steigt zwingend|Alle anderen Enzyme werden automatisch aktiviert|Das Enzym wird zu DNA
estimate|m|Wie viele Basentypen gibt es in der gewöhnlichen DNA?|4|2|8|20
statement|x|Welche Aussage über die Endosymbiontentheorie stimmt?|Sie erklärt unter anderem den bakteriellen Ursprung von Mitochondrien und Chloroplasten|Sie besagt, dass jede Zelle mehrere Zellkerne benötigt|Sie erklärt Schallausbreitung in Flüssigkeiten|Sie schließt bakterielle Vorfahren aus
`);
B.varied('space',`
estimate|m|Wie lange benötigt der Mond für einen Umlauf um die Erde relativ zu den Sternen ungefähr?|27 Tage|7 Tage|365 Tage|12 Stunden
match|m|Welche astronomische Einrichtung und Aufgabe passen?|Radioteleskop – Empfang kosmischer Radiowellen|Barometer – Messung ferner Galaxienentfernungen|Mikroskop – Abbildung großer Sternbilder|Seismograf – Messung der Sonnenfarbe
compare|m|Welcher Planet hat eine größere Masse als die Erde?|Saturn|Merkur|Mars|Venus
odd|m|Welcher Begriff bezeichnet keinen Typ von Galaxie?|Kometarisch|Spiralgalaxie|Elliptische Galaxie|Irreguläre Galaxie
scenario|m|Auf einem Planeten ohne dichte Atmosphäre wäre ein Sonnenuntergang nicht wie auf der Erde gefärbt. Welcher Prozess fehlt weitgehend?|Streuung des Sonnenlichts an der Atmosphäre|Kernfusion der Sonne|Gravitation des Planeten|Drehung des Planeten zwingend
deduce|h|Ein Signal erreicht eine Raumsonde nach fünf Minuten. Wann kommt eine sofortige Antwort frühestens zurück?|Nach zehn Minuten|Nach fünf Minuten|Nach zwei Minuten|Nach einer Stunde
statement|h|Welche Aussage über Schwarze Löcher ist richtig?|Jenseits des Ereignishorizonts kann Licht nicht mehr nach außen entkommen|Sie saugen unabhängig von Entfernung alles im Universum an|Sie bestehen ausschließlich aus gewöhnlichem Eis|Jeder Planet ist ein Schwarzes Loch
order|m|Ordne diese Himmelskörper nach ihrer typischen Masse von klein nach groß.|Mond → Erde → Jupiter → Sonne|Erde → Mond → Sonne → Jupiter|Jupiter → Erde → Mond → Sonne|Sonne → Jupiter → Erde → Mond
match|h|Welche astronomische Methode und Messprinzip stimmen?|Parallaxe – scheinbare Positionsänderung durch Wechsel des Beobachtungsorts|Transit – Messung der Masse eines Atoms|Spektroskopie – Messung der Windgeschwindigkeit auf der Erde ausschließlich|Radar – Zählen aller Sterne der Milchstraße
compare|h|Welcher dieser Planeten hat eine Umlaufzeit von mehr als zehn Erdjahren?|Saturn|Mars|Venus|Merkur
scenario|h|Ein Stern hat dieselbe Oberflächentemperatur wie ein anderer, aber einen größeren Radius. Was gilt idealisiert für seine gesamte Strahlungsleistung?|Sie ist größer|Sie ist kleiner|Sie muss exakt gleich sein|Sie ist null
estimate|x|Wie groß ist die Entfernung eines Lichtjahres ungefähr?|9,46 Billionen km|9,46 Millionen km|9,46 Milliarden km|9,46 Tausend km
`);
})(globalThis.QuizBankBuilder);

(function(B){
'use strict';
B.varied('cars',`
estimate|m|Ein Fahrzeug legt in zwei Stunden 150 km zurück. Welche Durchschnittsgeschwindigkeit ergibt sich?|75 km/h|50 km/h|100 km/h|300 km/h
match|m|Welche Marke und Modell passen zusammen?|Ferrari – LaFerrari|Pagani – Aventador|McLaren – 911 GT3|Bugatti – Huracán
odd|m|Welches dieser Teile gehört nicht zum Bremssystem?|Nockenwelle|Bremssattel|Bremsscheibe|Bremsbelag
scenario|m|Bei einem Auto mit Verbrennungsmotor wird die Batterie während der Fahrt geladen. Welches Bauteil übernimmt dies typischerweise?|Lichtmaschine|Differential|Auspuffkrümmer|Radlager
compare|m|Welches dieser Fahrzeuge ist ein klassischer Geländewagen?|Mercedes-Benz G-Klasse|Ferrari Enzo|Lotus Elise|Porsche Cayman
statement|h|Welche Aussage über einen Viertaktmotor stimmt?|Die Nockenwelle dreht sich üblicherweise mit halber Kurbelwellendrehzahl|Jeder Kolben besitzt eine eigene Kurbelwelle|Der Arbeitstakt dauert vier Kurbelwellenumdrehungen|Alle Viertaktmotoren besitzen zwölf Zylinder
order|m|Ordne diese Vorgänge bei der typischen Arbeitsweise eines Viertaktmotors.|Frischgas ansaugen → komprimieren → verbrennen und expandieren → Abgas ausstoßen|Komprimieren → Abgas ausstoßen → ansaugen → expandieren|Abgas ausstoßen → expandieren → komprimieren → ansaugen|Expandieren → ansaugen → Abgas ausstoßen → komprimieren
match|h|Welche Komponente und Aufgabe passen zusammen?|Synchronring – Drehzahlen im Schaltgetriebe angleichen|Radlager – Kraftstoff einspritzen|Nockenwelle – Kühlmittel fördern|Kolbenring – Fahrtrichtung messen
compare|h|Welches dieser Fahrzeuge besitzt serienmäßig einen V10-Motor?|Lexus LFA|Ferrari F40|Bugatti Veyron|Porsche 911 Turbo S der Baureihe 992
scenario|h|Ein Fahrzeug neigt sich beim Durchfahren einer Kurve seitlich. Welcher Begriff beschreibt die Drehbewegung um seine Längsachse?|Wanken|Nicken|Gieren|Hubbewegung ausschließlich
deduce|h|Ein Getriebe verringert idealisiert die Eingangsdrehzahl um den Faktor 3. Wie verändert sich das Ausgangsdrehmoment ohne Verluste?|Es verdreifacht sich|Es sinkt auf ein Drittel|Es verneunfacht sich|Es bleibt unverändert
estimate|m|Ein Reifen trägt die Bezeichnung 225/45 R17. Welche ungefähre Flankenhöhe ergibt sich aus Breite und Querschnittsverhältnis?|101 mm|45 mm|225 mm|17 mm
`);
B.varied('sport',`
estimate|m|Wie weit stehen die Tore auf einem regulären Fußballfeld typischerweise auseinander?|Etwa 100 m|Etwa 10 m|Etwa 500 m|Etwa 1 km
match|m|Welche Sportart und Wettkampfort passen zusammen?|Bahnradfahren – Velodrom|Schwimmen – Eislaufbahn|Tennis – Sprungschanze|Golf – Boxring
odd|m|Welche dieser Disziplinen ist kein Wurfwettbewerb der Leichtathletik?|Weitsprung|Diskuswurf|Speerwurf|Hammerwurf
scenario|m|Beim Fußball überschreitet der Ball vollständig eine Seitenlinie. Wie wird das Spiel normalerweise fortgesetzt?|Einwurf|Eckstoß|Anstoß|Strafstoß
compare|m|Welches Spielgerät ist im üblichen Wettkampf am kleinsten im Durchmesser?|Tischtennisball|Basketball|Fußball|Volleyball
deduce|m|Ein Team erzielt in vier Spielen insgesamt zwölf Tore. Wie viele Tore sind das durchschnittlich pro Spiel?|3|4|8|12
statement|h|Welche Aussage über den Tennis-Tie-Break stimmt?|Beim gewöhnlichen Tie-Break sind mindestens sieben Punkte und zwei Punkte Vorsprung nötig|Er endet immer bei exakt fünf Punkten|Nur der zuerst aufschlagende Spieler darf Punkte gewinnen|Ein Tie-Break dauert genau zehn Minuten
order|m|Welche Abfolge der Punktstände eines Spielers im Tennis ist korrekt?|0 → 15 → 30 → 40|0 → 10 → 20 → 30|0 → 20 → 40 → 60|0 → 15 → 45 → 60
match|h|Welche Disziplin und typische Technik passen zusammen?|Hochsprung – Fosbury-Flop|Kugelstoß – Delfinkick|Rudern – Schmetterlingsschlag|Weitsprung – Überkopfschlag mit Schläger
compare|h|Welche dieser Distanzen wird beim olympischen Mehrkampf der Frauen im Siebenkampf regulär gelaufen?|800 m|5.000 m|1.500 m|Marathon
scenario|h|Zwei Läufer erzielen bei einem Wettkampf dieselbe Zeit. Was kann zur Bestimmung der Reihenfolge dienen?|Ein Zielfoto|Die Farbe ihrer Schuhe|Die Länge ihrer Namen|Die Nummer ihres Startblocks allein
estimate|m|Ein Tennismatch im Best-of-three-Format ist beendet, nachdem ein Spieler wie viele Sätze gewonnen hat?|2|1|3|5
`);
B.varied('animals',`
estimate|m|Wie viele Flügelpaare hat eine gewöhnliche Honigbiene?|2|1|3|4
match|m|Welche Tierart und charakteristisches Merkmal stimmen?|Gürteltier – knöcherne Panzerplatten|Giraffe – Federn|Delfin – Kiemendeckel|Amsel – Schuppenpanzer am Rumpf
odd|m|Welches Tier gehört nicht zu den Hundeartigen?|Tiger|Wolf|Fuchs|Schakal
scenario|m|Ein Tier gräbt lange Gänge im Boden und hat auffällig breite Vorderpfoten. Welches Tier passt am besten?|Maulwurf|Delfin|Strauß|Flamingo
compare|m|Welches dieser Tiere lebt als erwachsenes Tier gewöhnlich im Meer?|Seegurke|Feuersalamander|Feldhase|Regenwurm
deduce|m|Ein Insekt hat drei Körperabschnitte. Wie heißen sie?|Kopf, Brust, Hinterleib|Kopf, Flügel, Fühler|Kopf, Bauch, Schwanz|Brust, Schwanz, Beine
statement|h|Welche Aussage über die Federn von Vögeln stimmt?|Sie können unter anderem Isolation und Flug ermöglichen|Alle Federn dienen ausschließlich dem Flug|Federn bestehen überwiegend aus Knochen|Vögel können keine Federn verlieren
order|m|Welche Abfolge der Entwicklung eines Frosches stimmt vereinfacht?|Ei → Kaulquappe → Jungfrosch → erwachsener Frosch|Kaulquappe → Ei → Frosch → Jungfrosch|Frosch → Jungfrosch → Ei → Kaulquappe|Jungfrosch → Kaulquappe → Ei → Frosch
match|h|Welche Tierart und charakteristische Anpassung passen zusammen?|Eulen – häufig besonders geräuscharmer Flug|Eisbären – Photosynthese im Fell|Fische – ausschließlich Luftatmung|Geparden – Kletterbewegung mit Flügeln
compare|h|Welches Tier gehört zu den Primaten?|Lemur|Erdmännchen|Faultier|Koala
scenario|h|Ein Tier besitzt auffällig vergrößerte Schneidezähne, die lebenslang wachsen. Welche Tiergruppe passt besonders gut?|Nagetiere|Vögel|Amphibien|Quallen
statement|x|Welche Aussage über die wechselwarme Lebensweise vieler Reptilien ist richtig?|Die Körpertemperatur wird wesentlich durch äußere Wärmequellen beeinflusst|Alle Reptilien besitzen exakt dieselbe Körpertemperatur|Reptilien benötigen keine Wärme für Stoffwechselprozesse|Ihre Körpertemperatur entspricht jederzeit exakt der Lufttemperatur
`);
B.varied('nature',`
estimate|m|Wie viele Liter Regenwasser entsprechen 10 mm Niederschlag auf einem Quadratmeter?|10 Liter|1 Liter|100 Liter|0,1 Liter
match|m|Welche Bodenart und typische Eigenschaft passen?|Sandboden – relativ große mineralische Körner|Tonboden – ausschließlich große Kiesel|Humus – reines Metall|Kies – gelöster Zucker
odd|m|Welches Material ist kein fossiler Energieträger?|Holz|Erdöl|Braunkohle|Erdgas
scenario|m|Ein Bach transportiert Steine und Sand und lagert sie bei nachlassender Strömung ab. Wie heißt der Ablagerungsprozess?|Sedimentation|Photosynthese|Sublimation|Magnetisierung
compare|m|Welche dieser Oberflächen ist im Normalfall besonders wasserdurchlässig?|Lockerer Kies|Dicht versiegelter Asphalt|Glasplatte|Massive Stahlplatte
deduce|m|Auf einem Grundstück sind 60 von 200 m² versiegelt. Wie groß ist der versiegelte Anteil?|30 %|20 %|60 %|70 %
statement|h|Welche Aussage über Waldökosysteme stimmt?|Totholz bietet vielen Arten Nahrung oder Lebensraum|Abgestorbenes Holz enthält niemals Kohlenstoff|Alle Wälder bestehen aus nur einer Baumart|Totholz ist für alle Organismen unbrauchbar
order|m|Welche Abfolge passt zur Entstehung eines Sedimentgesteins?|Verwitterung → Transport → Ablagerung → Verfestigung|Transport → Verfestigung → Ablagerung → Verwitterung|Verfestigung → Verwitterung → Ablagerung → Transport|Ablagerung → Transport → Verwitterung → Verfestigung
match|h|Welche Umweltgröße und Messgerät passen?|Windgeschwindigkeit – Anemometer|Luftfeuchte – Seismograf|Bodentemperatur – Kompass|Niederschlagshöhe – Stimmgabel
compare|h|Welche dieser Strukturen ist für den globalen Kohlenstoffkreislauf besonders relevant?|Ozean|Ein einzelner Kieselstein|Ein Glasfenster|Eine einzelne Wolke ausschließlich
scenario|h|Eine Population wächst zunächst stark, wird dann durch knappe Ressourcen begrenzt. Welches Wachstumsmodell beschreibt dies häufig?|Logistisches Wachstum|Unbegrenztes lineares Wachstum|Konstante Abnahme zwingend|Exponentielles Wachstum ohne Begrenzung
statement|x|Welche Aussage über Stickstofffixierung stimmt?|Bestimmte Mikroorganismen können molekularen Stickstoff in biologisch nutzbare Verbindungen überführen|Alle Pflanzen können atmosphärischen Stickstoff unmittelbar aufnehmen und verwerten|Stickstofffixierung besteht ausschließlich aus Verdunstung|Stickstoff kann grundsätzlich nicht Bestandteil von Proteinen sein
`);
B.varied('music',`
estimate|m|Wie viele Sekunden dauert ein Stück mit 90 Takten zu je vier Viertelnoten bei 120 BPM ungefähr?|180|90|360|720
match|m|Welcher Komponist und sein Werk passen zusammen?|Pjotr Tschaikowski – Schwanensee|Richard Wagner – Die vier Jahreszeiten|Johann Sebastian Bach – Carmen|Antonio Vivaldi – Die Zauberflöte
odd|m|Welches Instrument gehört nicht zu den üblichen Tasteninstrumenten?|Viola|Klavier|Orgel|Cembalo
scenario|m|Ein Trommler betont regelmäßig die zweite und vierte Zählzeit eines Viervierteltakts. Wie nennt man diese Betonung im Pop häufig?|Backbeat|Kadenz|Tonleiter|Glissando
compare|m|Welches der genannten Instrumente hat normalerweise die höchste klingende Lage?|Piccoloflöte|Kontrabass|Tuba|Fagott
deduce|m|Bei einem Tempo von 60 BPM dauert eine Viertelnote wie lange?|1 Sekunde|0,5 Sekunden|2 Sekunden|4 Sekunden
statement|h|Welche Aussage über eine musikalische Pause ist richtig?|Sie besitzt einen notierten Zeitwert|Sie ist immer beliebig lang|Sie erhöht die Tonhöhe|Sie bezeichnet einen besonders lauten Ton
order|m|Ordne die Töne einer C-Dur-Tonleiter aufwärts in der richtigen Folge.|C → D → E → F → G|C → E → D → G → F|G → F → E → D → C|D → C → F → E → G
match|h|Welche musikalische Form und Beschreibung passen?|Kanon – zeitversetzte Einsätze derselben Melodie|Solo – stets drei gleichberechtigte Stimmen|Duett – vier Musiker zwingend|Ouvertüre – immer der letzte Satz eines Werkes
compare|h|Welches Intervall enthält weniger Halbtonschritte als eine reine Quarte?|Große Sekunde|Reine Quinte|Kleine Sexte|Oktave
scenario|h|Ein Musikstück verschiebt eine Betonung auf einen normalerweise unbetonten Taktteil. Welcher Begriff passt?|Synkope|Oktave|Transposition|Fermate
statement|x|Welche Aussage über eine Fermate in Noten stimmt?|Sie zeigt an, dass ein Ton oder eine Pause über den notierten Wert hinaus gehalten werden kann|Sie halbiert stets jede Notendauer|Sie verlangt einen Wechsel des Instruments|Sie erhöht jeden Ton um einen Halbton
`);
B.varied('film',`
estimate|m|Ein Film dauert 105 Minuten. Wie viele Stunden und Minuten sind das?|1 Stunde 45 Minuten|1 Stunde 15 Minuten|2 Stunden 5 Minuten|2 Stunden 45 Minuten
match|m|Welche Figur und Film passen zusammen?|Balu – Das Dschungelbuch|Nemo – Shrek|Sully – Ratatouille|Lightning McQueen – Die Eiskönigin
odd|m|Welches dieser Werke ist eine Fernsehserie statt eines einzelnen Kinofilms?|Sherlock|Interstellar|Inception|Der Marsianer
scenario|m|Eine Schauspielerin spricht bei der deutschen Fassung eine fremdsprachige Filmfigur. Welches Verfahren ist gemeint?|Synchronisation|Bildstabilisierung|Farbkorrektur|Montage der Kulisse
compare|m|Welcher dieser Filme spielt überwiegend auf einem anderen Planeten oder in seiner Umgebung?|Der Marsianer|Ratatouille|Die Truman Show|Der König der Löwen
deduce|m|Eine Serie hat drei Staffeln mit jeweils zehn Folgen. Wie viele Folgen sind das insgesamt?|30|13|20|300
statement|h|Welche Aussage über animierte Filme stimmt?|Die Bewegungsillusion entsteht aus aufeinanderfolgenden Bildern|Sie benötigen zwingend gezeichnete Papierbilder|Sie können keine Tonspur enthalten|Sie müssen ausschließlich für Kinder bestimmt sein
order|m|Ordne die üblichen Arbeitsschritte einer Filmszene.|Szene planen → aufnehmen → schneiden → Ton und Bild finalisieren|Schneiden → aufnehmen → planen → finalisieren|Finalisieren → schneiden → planen → aufnehmen|Aufnehmen → finalisieren → planen → schneiden
match|h|Welche Filmschaffenden und Aufgabe passen?|Kameraleute – visuelle Aufnahmegestaltung|Komponisten – ausschließlich Schauspieler auswählen|Schnittmeister – ausschließlich Kulissen bemalen|Maskenbildner – ausschließlich Tonmischung
compare|h|Welcher dieser Science-Fiction- oder Abenteuerfilme kam zuerst ins Kino?|E.T. – Der Außerirdische|Jurassic Park|Matrix|Avatar
scenario|h|Der Ton einer kommenden Szene ist bereits hörbar, bevor das Bild dorthin wechselt. Welches Schnittprinzip bezeichnet das?|J-Cut|Standbild|Harte Abblende ins Stumme|Zeitlupe
statement|x|Welche Aussage über Seitenverhältnisse eines Films stimmt?|Sie beschreiben das Verhältnis der Bildbreite zur Bildhöhe|Sie bezeichnen die Zahl der Darsteller|Sie entsprechen zwingend der Auflösung in Pixeln|Sie verändern immer die Abspielgeschwindigkeit
`);
B.varied('gaming',`
estimate|m|Ein Spiel zeigt pro Sekunde 30 Bilder. Wie viele Bilder werden in einer Minute angezeigt?|1.800|180|300|3.600
match|m|Welches Spiel und spieltypisches Ziel passen?|Trackmania – möglichst schnelle Streckenzeit|Stardew Valley – Autorennen auf Eis|Tetris – Fußballtore mit Autos|Civilization – Rhythmusplattformen
odd|m|Welches dieser Spiele ist kein klassischer Plattformer oder Jump-and-Run?|Microsoft Flight Simulator|Super Mario Bros.|Celeste|Sonic the Hedgehog
scenario|m|Zwei Personen spielen gleichzeitig auf einem Bildschirm, der in zwei Ansichten geteilt ist. Wie nennt man das?|Splitscreen|Cloud-Rendering zwingend|Einzelspieler|Prozedurale Generierung
compare|m|Welches der folgenden Spiele wird vorwiegend als Fußballsimulation gespielt?|EA Sports FC|Terraria|Portal|Trackmania
deduce|m|Ein Spiel hat fünf Welten mit jeweils acht Leveln. Wie viele Level sind vorhanden?|40|13|25|80
statement|h|Welche Aussage über Spielphysik stimmt?|Sie kann Kollisionen und Bewegungen anhand mathematischer Modelle simulieren|Jede Spielphysik entspricht exakt der realen Welt|Sie dient ausschließlich zur Menügestaltung|Sie benötigt zwingend Onlineverbindung
order|m|Ordne typische Schritte beim Testen eines Spielfehlers.|Fehler reproduzieren → Ursache untersuchen → korrigieren → erneut testen|Korrigieren → erneut testen → reproduzieren → untersuchen|Erneut testen → korrigieren → untersuchen → reproduzieren|Untersuchen → korrigieren → reproduzieren → erneut testen
match|h|Welche Grafiktechnik und Zweck passen zusammen?|Mipmaps – geeignete kleinere Texturversionen für entfernte Objekte|Bloom – Wegfindung berechnen|VSync – Text übersetzen|Frustum Culling – Musikdateien normalisieren
compare|h|Welches dieser Spiele wurde ursprünglich für Arcade-Automaten veröffentlicht?|Pac-Man|Minecraft|Stardew Valley|Hollow Knight
scenario|h|Eine Figur bewegt sich bei 120 FPS doppelt so schnell wie bei 60 FPS. Welche Ursache ist naheliegend?|Bewegung wird pro Bild statt pro Zeiteinheit berechnet|Die Textur ist zu klein|Der Bildschirm hat zu wenige Farben|Der Sound ist zu leise
statement|x|Welche Aussage über einen deterministischen Spielalgorithmus stimmt?|Bei gleichen Ausgangsdaten und gleichen Eingaben erzeugt er dasselbe Ergebnis|Er muss stets Zufallszahlen ohne Seed verwenden|Er darf keine Bedingungen enthalten|Er kann niemals Zustände speichern
`);
})(globalThis.QuizBankBuilder);

(function(B){
'use strict';
B.varied('art',`
estimate|m|Ein rechteckiger Bilderrahmen hat außen die Maße 60 cm × 40 cm. Wie groß ist sein äußerer Umfang?|200 cm|100 cm|240 cm|2.400 cm
match|m|Welche Künstlerin und ihr Werk passen zusammen?|Mary Shelley – Frankenstein|Jane Austen – Die Zauberflöte|Frida Kahlo – Der Denker|Virginia Woolf – Guernica
odd|m|Welche Technik gehört nicht zu den bildnerischen Drucktechniken?|Aquarell|Linolschnitt|Siebdruck|Radierung
scenario|m|Ein Gebäude nutzt viele Säulen, einen Dreiecksgiebel und Formen griechischer Tempel. Welche Stilrichtung passt besonders gut?|Klassizismus|Jugendstil ausschließlich|Futurismus|Dadaismus
compare|m|Welches dieser Werke ist ein Gedicht statt eines Gemäldes?|Erlkönig von Goethe|Die Nachtwache|Guernica|Der Schrei
deduce|m|Ein Foto wird auf die doppelte Breite vergrößert, das Seitenverhältnis bleibt erhalten. Wie verändert sich die Höhe?|Sie verdoppelt sich|Sie bleibt konstant|Sie vervierfacht sich|Sie halbiert sich
statement|h|Welche Aussage über Museen und Sammlungen ist richtig?|Konservierung soll den Zustand von Objekten langfristig erhalten|Restaurierung bedeutet stets völliges Neuanfertigen eines Originals|Jede Sammlung muss öffentlich ausgestellt sein|Kunstwerke benötigen niemals Schutz vor Licht
order|m|Ordne die Epochen nach ihrem ungefähren Auftreten in der europäischen Kunstgeschichte.|Barock → Klassizismus → Impressionismus → Kubismus|Impressionismus → Barock → Kubismus → Klassizismus|Kubismus → Klassizismus → Barock → Impressionismus|Klassizismus → Kubismus → Impressionismus → Barock
match|h|Welche Kunstrichtung und bekannter Vertreter passen?|Surrealismus – René Magritte|Kubismus – Johann Sebastian Bach|Impressionismus – Michelangelo|Gotik – Salvador Dalí
compare|h|Welches dieser Materialien ist am ehesten typisch für eine klassische Mosaikarbeit?|Kleine farbige Stein- oder Glasstücke|Ausschließlich transparente Wasserfarben|Ein einzelner Draht|Unbearbeitete Wollfäden ausschließlich
scenario|h|Eine Skulptur wird zunächst in Wachs modelliert, das später aus einer Form ausgeschmolzen wird. Welches Verfahren ist gemeint?|Wachsausschmelzverfahren|Aquarellmalerei|Lithografie|Kollagetechnik
statement|x|Welche Aussage über die Camera obscura stimmt?|Sie projiziert durch eine kleine Öffnung oder Linse ein Bild der Außenwelt|Sie erzeugt ausschließlich Töne|Sie beruht auf einem magnetischen Speicher|Sie benötigt zwingend einen digitalen Sensor
`);
B.varied('food',`
estimate|m|Ein Rezept benötigt 750 ml Flüssigkeit. Wie viele Deziliter sind das?|7,5|0,75|75|750
match|m|Welche regionale Speise und typische Grundlage passen zusammen?|Polenta – Maisgrieß|Ratatouille – Haferflocken|Couscous – Schokolade|Gnocchi – Kaffeebohnen
odd|m|Welches Lebensmittel gehört nicht zu den Milchprodukten?|Apfelmus|Joghurt|Quark|Butter
scenario|m|Ein Koch möchte eine Suppe glatter und feiner machen, ohne die Zutaten zu entfernen. Welches Gerät eignet sich?|Pürierstab|Nudelholz|Korkenzieher|Dosenöffner
compare|m|Welches dieser Gemüse wird hauptsächlich wegen seiner verdickten Wurzel gegessen?|Karotte|Kopfsalat|Brokkoli|Zuckerschote
deduce|m|Aus 600 g Teig sollen zwölf gleich schwere Portionen werden. Wie viel wiegt eine Portion?|50 g|60 g|72 g|120 g
statement|h|Welche Aussage über das Backen von Brot ist richtig?|Wasserdampf und Gase können zur Volumenzunahme beitragen|Brot kann ausschließlich mit chemischen Backtriebmitteln aufgehen|Mehl besteht immer aus reinem Zucker|Beim Backen findet kein Wärmetransport statt
order|m|Welche Reihenfolge passt zur Herstellung von frisch gepresstem Orangensaft?|Orangen waschen → halbieren → auspressen → Saft auffangen|Auspressen → Saft auffangen → waschen → halbieren|Halbieren → Saft auffangen → waschen → auspressen|Saft auffangen → auspressen → halbieren → waschen
match|h|Welche Lebensmittelkomponente und Eigenschaft passen?|Pektin – kann unter passenden Bedingungen Gele bilden|Cellulose – schmilzt bei Raumtemperatur|Kochsalz – besteht aus Proteinen|Wasser – ist ein Kohlenhydrat
compare|h|Welches dieser Produkte entsteht typischerweise durch Gerinnung von Sojaproteinen?|Tofu|Marmelade|Polenta|Olivenöl
scenario|h|In einem Gebäck sorgt eingearbeitete Butter zwischen Teigschichten für eine blättrige Struktur. Welcher Teigtyp passt?|Blätterteig|Biskuitteig|Brandteig|Waffelteig
statement|x|Welche Aussage über die Bräunung vieler Früchte nach dem Aufschneiden stimmt?|Enzyme und Sauerstoff können an der Bildung brauner Stoffe beteiligt sein|Sie ist immer eine Folge von Gefrieren|Sie entsteht ausschließlich durch zugesetzten Farbstoff|Sie erfordert zwingend einen Backofen
`);
B.varied('language',`
match|m|Welche Fremdsprache und Zahlwort passen zusammen?|Französisch – deux für zwei|Spanisch – uno für drei|Englisch – four für fünf|Italienisch – tre für eins
compare|m|Welche Schreibweise ist nach deutscher Standardorthografie korrekt?|interessant|intressant|interesant|interressant
odd|m|Welches dieser Wörter ist keine Präposition?|lesen|unter|neben|durch
scenario|m|Ein Schüler schreibt einen Satz als direkte Rede. Welche Zeichen markieren die wörtliche Rede üblicherweise?|Anführungszeichen|Gleichheitszeichen|Prozentzeichen|Währungszeichen
deduce|m|In welchem Kasus steht den Hund in Ich sehe den Hund?|Akkusativ|Dativ|Genitiv|Nominativ
statement|h|Welche Aussage über Synonyme ist richtig?|Sie können ähnliche Bedeutungen haben, ohne in jedem Kontext austauschbar zu sein|Sie müssen immer genau gleich geschrieben werden|Sie bezeichnen stets Gegensätze|Sie dürfen nur in derselben Satzposition vorkommen
order|m|Ordne diese Wörter alphabetisch.|Blatt → Blume → Boot → Brot|Boot → Blatt → Brot → Blume|Brot → Boot → Blume → Blatt|Blume → Brot → Blatt → Boot
match|h|Welche linguistische Teildisziplin und Gegenstand passen?|Semantik – Bedeutung sprachlicher Ausdrücke|Phonetik – ausschließlich Textgliederung|Morphologie – ausschließlich Zeichensetzung|Syntax – ausschließlich Lautstärke
compare|h|Welche Sprache gehört zur slawischen Sprachgruppe?|Tschechisch|Spanisch|Norwegisch|Finnisch
scenario|h|Ein Satz lässt ein leicht ergänzbares Wort aus, ohne seinen Sinn zu verlieren, etwa Je früher, desto besser. Welche Figur liegt vor?|Ellipse|Hyperbel|Alliteration|Metapher
deduce|h|Welche Form ist ein Konjunktiv I zur dritten Person Singular von sein?|er sei|er wäre|er war|er ist
statement|x|Welche Aussage über Flexion stimmt?|Wortformen können sich entsprechend grammatischer Merkmale verändern|Jede Sprache verändert alle Wörter auf dieselbe Weise|Flexion bedeutet ausschließlich neue Schriftzeichen|Flexion ist dasselbe wie Zeichensetzung
`);
B.varied('economy',`
estimate|m|Ein Produkt kostet in der Herstellung 12 € pro Stück. Wie viel kosten 50 Stück ohne weitere Kosten?|600 €|62 €|500 €|6.000 €
match|m|Welche wirtschaftliche Kennzahl und Definition passen?|Marktanteil – Anteil eines Anbieters am abgegrenzten Markt|Liquidität – Zahl der verkauften Produkte allein|Umsatz – Anzahl der Angestellten|Zinssatz – Länge einer Lieferstrecke
odd|m|Welches Beispiel ist kein materielles Gut?|Eine Beratungsleistung|Ein Schreibtisch|Ein Fahrrad|Ein Werkzeug
scenario|m|Eine Bäckerei produziert mehr Brot, kann aber nicht alles verkaufen. Welche Bestandsgröße kann dadurch zunehmen?|Warenlager|Zahl der verkauften Stücke zwingend|Bargeldbestand zwingend|Zahl der Lieferanten zwingend
compare|m|Welches Angebot hat bei gleicher Qualität den niedrigsten Stückpreis?|Vier Stück für 8 €|Zwei Stück für 6 €|Fünf Stück für 15 €|Ein Stück für 4 €
deduce|m|Ein Produkt kostet 50 € und wird um 20 % reduziert. Wie hoch ist der Rabatt in Euro?|10 €|20 €|25 €|40 €
statement|h|Welche Aussage über knappe Ressourcen in der Wirtschaft stimmt?|Ihre begrenzte Verfügbarkeit erfordert Entscheidungen über alternative Verwendungen|Sie sind definitionsgemäß immer kostenlos|Sie können nur aus Geld bestehen|Knappheit verhindert jede Produktion
order|m|Welche Reihenfolge passt zu einer einfachen betrieblichen Kostenrechnung?|Kosten erfassen → zuordnen → Stückkosten berechnen → auswerten|Auswerten → Stückkosten berechnen → erfassen → zuordnen|Zuordnen → auswerten → erfassen → berechnen|Berechnen → erfassen → auswerten → zuordnen
match|h|Welche Marktform und Kennzeichen passen?|Polypol – viele Anbieter|Monopol – genau zwei Anbieter|Oligopol – kein Anbieter|Monopson – viele Nachfrager ohne Ausnahme
compare|h|Welche Veränderung steigert bei konstanten Gesamtkosten den Gewinn am ehesten?|Höhere Erlöse|Niedrigere Erlöse|Geringere Nachfrage bei gleichem Preis zwingend|Weniger verkaufte Ware bei konstantem Preis
scenario|h|Ein Unternehmen ersetzt für dieselbe Produktionsmenge viele manuelle Arbeitsschritte durch Maschinen. Welcher Begriff passt?|Automatisierung|Deflation|Importsteuer|Liquidation zwingend
statement|x|Welche Aussage über Grenzkosten stimmt?|Sie beschreiben die Änderung der Gesamtkosten bei einer zusätzlichen Produktionseinheit näherungsweise|Sie entsprechen immer den Fixkosten|Sie sind immer null|Sie messen ausschließlich den Marktpreis
`);
B.varied('inventions',`
estimate|m|Wie viele Jahre lagen zwischen der Voltaschen Säule um 1800 und der Erfindung des Transistors 1947 ungefähr?|147|47|247|347
match|m|Welche Erfindung und frühes Anwendungsgebiet passen?|Stethoskop – Abhören von Körpergeräuschen|Kompass – Messung elektrischer Leistung|Dampfmaschine – digitale Bildbearbeitung|Telegraf – Wasserfiltration
odd|m|Welche Erfindung dient nicht hauptsächlich der Zeitmessung?|Mikroskop|Sonnenuhr|Sanduhr|Quarzuhr
scenario|m|Ein Gerät nutzt einen schwingenden Quarz als stabilen Taktgeber. Welche typische Anwendung passt?|Elektronische Uhr|Mechanische Wippe|Wasserfilter|Thermoskanne
compare|m|Welche dieser technischen Entwicklungen entstand deutlich vor dem Mikroprozessor?|Mechanische Schreibmaschine|Smartphone|USB-Schnittstelle|Webbrowser
deduce|m|Eine frühe Druckmaschine stellt 200 Seiten pro Stunde her. Wie viele Seiten schafft sie in drei Stunden bei gleicher Rate?|600|200|203|800
statement|h|Welche Aussage über Patente als historische Quellen stimmt?|Sie dokumentieren technische Ansprüche zu einem bestimmten Zeitpunkt|Sie beweisen immer die erste Idee weltweit|Sie ersetzen alle weiteren historischen Quellen|Sie dokumentieren ausschließlich musikalische Werke
order|m|Ordne diese Verkehrstechnologien nach ihrer ungefähren historischen Entstehung.|Segelschiff → Dampflokomotive → Motorflugzeug → Hochgeschwindigkeitszug|Motorflugzeug → Segelschiff → Zug → Dampflokomotive|Hochgeschwindigkeitszug → Dampflokomotive → Motorflugzeug → Segelschiff|Dampflokomotive → Hochgeschwindigkeitszug → Segelschiff → Motorflugzeug
match|h|Welche Persönlichkeit und wissenschaftlich-technischer Beitrag passen?|Guglielmo Marconi – frühe Funktelegrafie|Charles Babbage – erste Mondlandung|Theodor Maiman – Buchdruck im 15. Jahrhundert|Louis Braille – Dieselmotor
compare|h|Welche Entwicklung ermöglicht die dauerhafte Aufzeichnung von Schall auf einem mechanischen Träger?|Phonograph|Barometer|Sextant|Galvanometer
scenario|h|Ein Rechner soll seine Befehle und Daten im gemeinsamen Speicher ablegen. Welche Architektur ist damit besonders verbunden?|Von-Neumann-Architektur|Gotische Architektur|Dampfkesselprinzip|Rein mechanische Sonnenuhr
statement|x|Welche Aussage über den Unterschied zwischen Internet und World Wide Web stimmt?|Das Web ist ein Dienst beziehungsweise System verknüpfter Ressourcen, das das Internet nutzt|Das Internet besteht ausschließlich aus Webseiten|Das Web ist älter als alle Computernetzwerke|Beide Begriffe bezeichnen ausschließlich Funktechnik
`);
B.varied('geography',`
estimate|m|Wie lang ist der Rhein ungefähr?|1.230 km|123 km|12.300 km|400 km
match|m|Welche europäische Hauptstadt und welches Land passen zusammen?|Ljubljana – Slowenien|Bratislava – Kroatien|Zagreb – Slowakei|Tallinn – Litauen
odd|m|Welches dieser Länder liegt nicht in Südostasien?|Mongolei|Thailand|Vietnam|Laos
compare|m|Welche dieser Städte liegt auf der Südhalbkugel?|Kapstadt|Kairo|Rom|Berlin
scenario|m|Du überquerst die Alpen von Österreich in Richtung Süden über den Brenner. Welches Land erreichst du?|Italien|Dänemark|Polen|Belgien
statement|h|Welche Aussage über Flussdeltas stimmt?|Sie können entstehen, wenn sich Sedimente im Mündungsbereich ablagern|Sie entstehen immer am höchsten Punkt eines Gebirges|Sie bestehen ausschließlich aus Eis|Sie sind immer kreisrunde Seen
order|m|Ordne die vier europäischen Städte von Westen nach Osten.|Dublin → London → Amsterdam → Warschau|London → Dublin → Warschau → Amsterdam|Warschau → Amsterdam → Dublin → London|Amsterdam → Warschau → London → Dublin
match|h|Welche Hauptstadt und geografische Lage stimmen?|Helsinki – Küste der Ostsee|Bern – Atlantikküste|Wien – Insel im Mittelmeer|Madrid – Küste des Schwarzen Meeres
`);
B.varied('flags',`
visual|m|Welche Nationalflagge zeigt einen weißen Kreis auf einem breiten blauen Mittelstreifen zwischen roten Streifen?|🇱🇦|🇰🇭|🇻🇳|🇹🇭
match|m|Zu welchem Landesteil des Vereinigten Königreichs gehört das rote Georgskreuz auf weißem Grund?|England|Schottland|Wales|Nordirland
match|m|Welche Nationalflagge und Farbe passen zusammen?|🇺🇦 – Blau und Gelb|🇵🇱 – Blau und Grün|🇫🇮 – Rot und Gelb|🇯🇵 – Schwarz und Orange
odd|m|Welche Flagge gehört nicht zu einem Land Südamerikas?|🇰🇪|🇧🇷|🇨🇱|🇵🇪
compare|h|Welche Nationalflagge zeigt einen gelben Stern auf rotem Grund?|🇻🇳|🇮🇩|🇵🇱|🇯🇵
statement|h|Welche Aussage über die Nationalflagge Brasiliens stimmt?|Sie enthält eine gelbe Raute und einen blauen Kreis|Sie zeigt ein rotes Ahornblatt|Sie besteht nur aus weißen und blauen Streifen|Sie enthält ein skandinavisches Kreuz
match|h|Welcher Staat besitzt das genannte Tier als auffälliges Motiv seiner Flagge?|Bhutan – Drache|Australien – Zeder|Marokko – Ahornblatt|Nepal – Union Jack
odd|m|Welche Flagge gehört nicht zu einem europäischen Staat?|🇲🇽|🇵🇹|🇦🇹|🇬🇷
`);
})(globalThis.QuizBankBuilder);
(function(root){
'use strict';
const previous=root.QuizQuestions,v5=root.QuizBankBuilder.finish(),entries=new Set(v5);
if(previous[4].length!==4101||v5.length!==4357||!previous[4].every(q=>entries.has(q)))throw Error('Quiz catalog version 5 incomplete');
root.QuizQuestions=Object.freeze({...previous,5:v5});
})(globalThis);
