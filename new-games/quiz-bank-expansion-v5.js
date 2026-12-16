/* V5: wider factual coverage, with 12 new questions per smaller theme. */
(function(B){
'use strict';
B.varied('general',`
estimate|m|Wie viele Wochen hat ein gewöhnliches Kalenderjahr ungefähr?|52|40|60|72
match|m|Welche Kombination aus Beruf und Arbeitsgegenstand stimmt?|Restaurator – Erhaltung von Kulturgütern|Meteorologe – Herstellung von Schuhen|Kartograf – Reparatur von Musikinstrumenten|Geologe – Übersetzung von Romanen
odd|m|Welches dieser Wörter bezeichnet keinen Raum oder Ort?|Agenda|Atrium|Foyer|Auditorium
compare|m|Welche der folgenden Einheiten entspricht der größten Länge?|Eine Seemeile|Ein Kilometer|100 Meter|Ein Hektometer
scenario|m|Ein Brief soll einen Empfänger möglichst eindeutig erreichen. Welche Angabe gehört zur postalischen Adresse?|Postleitzahl|Blutgruppe|Bildschirmauflösung|Bankleitzahl
deduce|m|Ein Zug fährt um 14:45 Uhr los und braucht 95 Minuten. Wann erreicht er planmäßig sein Ziel?|16:20 Uhr|16:00 Uhr|15:40 Uhr|16:40 Uhr
statement|h|Welche Aussage über das metrische System ist richtig?|Einheiten können durch Zehnerpotenz-Vorsätze skaliert werden|Ein Meter ist überall anders definiert|Alle Maßeinheiten beziehen sich auf Masse|Ein Liter ist eine Zeiteinheit
order|m|Welche Reihenfolge entspricht dem üblichen Ablauf einer Buchausleihe?|Buch auswählen → ausleihen → lesen → zurückgeben|Zurückgeben → lesen → ausleihen → auswählen|Lesen → zurückgeben → ausleihen → auswählen|Ausleihen → zurückgeben → auswählen → lesen
compare|h|Welche dieser Flächen ist am größten?|Ein Quadratkilometer|Ein Hektar|Ein Ar|100 Quadratmeter
estimate|m|Ein normaler Wandkalender zeigt für drei Jahre ohne Schaltjahr ungefähr wie viele Tage?|1.095|365|730|1.500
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
compare|m|Welche Anordnung erzeugt bei gleicher Kraft den größten Druck?|Kleinste Auflagefläche|Größte Auflagefläche|Doppelte Auflagefläche|Die Fläche hat keinen Einfluss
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
