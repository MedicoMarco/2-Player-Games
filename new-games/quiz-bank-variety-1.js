/* V2: authored estimates, comparisons, ordering, pairings and applied knowledge. */
(function(B){
'use strict';
B.varied('general',`
estimate|e|Schätze: Wie viele Sekunden vergehen in einem gewöhnlichen Tag?|86.400|8.640|144.000|864.000
estimate|m|Wie viele Blatt Papier mit 0,1 mm Dicke ergeben ungefähr einen 5 cm hohen Stapel?|500|50|150|5.000
compare|e|Welcher dieser Zeiträume ist am längsten?|Ein Jahrzehnt|Ein Schaltjahr|Ein Quartal|Ein Jahr
order|m|Welche Reihenfolge ist vom kleinsten zum größten Datenvolumen richtig?|Kilobyte → Megabyte → Gigabyte → Terabyte|Megabyte → Kilobyte → Terabyte → Gigabyte|Gigabyte → Megabyte → Kilobyte → Terabyte|Terabyte → Kilobyte → Gigabyte → Megabyte
match|m|Welche Zuordnung von Messgerät und Messgröße stimmt?|Hygrometer – Luftfeuchtigkeit|Barometer – Temperatur|Thermometer – Windrichtung|Kompass – Luftdruck
odd|e|Welcher Gegenstand gehört nicht zu den drei anderen?|Gabel|Schraubendreher|Hammer|Zange
scenario|m|Du möchtest ein Bild exakt doppelt so breit und doppelt so hoch drucken. Wie verändert sich die benötigte Papierfläche?|Sie vervierfacht sich|Sie verdoppelt sich|Sie verdreifacht sich|Sie bleibt gleich
deduce|m|Eine Uhr geht jeden Tag zwei Minuten vor. Wie weit geht sie nach einer Woche vor?|14 Minuten|7 Minuten|12 Minuten|28 Minuten
statement|h|Welche Aussage über den gregorianischen Kalender stimmt?|Jahre mit der Endung 00 sind nur bei Teilbarkeit durch 400 Schaltjahre|Jeder Februar hat 28 Tage|Alle Monate haben mindestens 30 Tage|Jedes vierte Jahrhundertjahr ist kein Schaltjahr
estimate|m|Wie viele gewöhnliche DIN-A4-Blätter ergeben nebeneinander ungefähr einen Quadratmeter Fläche?|16|4|8|32
compare|m|Welches dieser Papierformate hat die größte Fläche?|A2|A3|A4|A5
match|m|Welche Einheit passt zu einer elektrischen Energierechnung?|Kilowattstunde|Kilowatt pro Stunde|Ampere|Hertz
`);
B.varied('technology',`
estimate|m|Ein unkomprimiertes RGB-Bild hat 2 Millionen Pixel und 3 Byte pro Pixel. Wie groß sind die reinen Bilddaten ungefähr?|6 MB|600 kB|2 MB|60 MB
estimate|m|Wie lange dauert der Download von 1 GB bei konstant 100 Mbit/s idealisiert ungefähr?|80 Sekunden|8 Sekunden|800 Sekunden|20 Minuten
compare|e|Welcher Speicher verliert seinen Inhalt normalerweise beim Ausschalten?|RAM|SSD|USB-Stick|Festplatte
order|m|Ordne die typischen Speicher nach steigender Zugriffszeit.|CPU-Register → L1-Cache → RAM → SSD|RAM → SSD → CPU-Register → L1-Cache|SSD → RAM → L1-Cache → CPU-Register|L1-Cache → SSD → CPU-Register → RAM
match|m|Welche Schnittstelle und typische Aufgabe passen zusammen?|HDMI – Bild- und Tonübertragung|USB-C – ausschließlich analoge Tonübertragung|Ethernet – Kühlung|SATA – drahtloses Netzwerk
odd|m|Welcher Begriff gehört nicht zu den drei anderen?|JPEG|TCP|UDP|HTTP
scenario|m|Ein Video stockt trotz hoher Downloadrate, weil Antwortpakete lange brauchen. Welche Kennzahl beschreibt das Problem am ehesten?|Latenz|Farbtiefe|Speicherkapazität|Bildauflösung
deduce|h|Ein 60-Hz-Monitor erhält 120 vollständig berechnete Bilder pro Sekunde. Was ist ohne Zwischenbildtechnik maximal möglich?|Etwa 60 vollständige Bildschirmaktualisierungen pro Sekunde|120 vollständige Bildschirmaktualisierungen pro Sekunde|240 vollständige Bildschirmaktualisierungen pro Sekunde|Nur 30 vollständige Bildschirmaktualisierungen pro Sekunde
statement|m|Welche Aussage über einen Dateihash ist richtig?|Gleiche Daten liefern bei demselben Verfahren denselben Hash|Ein Hash enthält immer die ganze Originaldatei|Jeder Hash ist garantiert weltweit eindeutig|Hashes machen Dateien automatisch kleiner
estimate|h|Wie viele unterschiedliche Werte lassen sich mit 16 Bit darstellen?|65.536|16.384|32.768|131.072
compare|m|Welche dieser Übertragungsraten ist am höchsten?|1 Gbit/s|100 Mbit/s|80 Mbit/s|10 Mbit/s
scenario|h|Ein Mikrofon nimmt einen konstanten Ton mit 25 kHz auf, der ADC tastet mit 44,1 kHz ab. Welches Problem kann ohne passenden Tiefpass auftreten?|Aliasing|Erhöhung der Bit-Tiefe|Datenverlust durch zu wenig RAM zwingend|Automatische Rauschunterdrückung
`);
B.varied('history',`
estimate|e|Wie viele Jahre lagen ungefähr zwischen dem Mauerfall 1989 und der Wiedervereinigung 1990?|Ein Jahr|Fünf Jahre|Zehn Jahre|Zwanzig Jahre
estimate|m|Wie viele Jahre lagen ungefähr zwischen der Französischen Revolution 1789 und der deutschen Reichsgründung 1871?|82|42|122|182
compare|m|Welches Ereignis liegt zeitlich am weitesten zurück?|Krönung Karls des Großen zum Kaiser|Beginn der Reformation|Entstehung des Buchdrucks mit beweglichen Metalllettern in Europa|Wiener Kongress
order|m|Welche Abfolge ist chronologisch richtig?|Renaissance → Reformation → Aufklärung → Industrielle Revolution|Reformation → Renaissance → Industrielle Revolution → Aufklärung|Aufklärung → Renaissance → Reformation → Industrielle Revolution|Industrielle Revolution → Aufklärung → Renaissance → Reformation
match|m|Welche historische Person und Zeit passen zusammen?|Otto von Bismarck – 19. Jahrhundert|Karl der Große – 15. Jahrhundert|Martin Luther – 18. Jahrhundert|Napoleon Bonaparte – 14. Jahrhundert
odd|m|Welcher Name gehört nicht zu den drei anderen, die römische Kaiser waren?|Perikles|Augustus|Trajan|Hadrian
scenario|m|Ein europäischer Handwerker kann Mitte des 15. Jahrhunderts Texte in großer Zahl vervielfältigen. Welche Neuerung passt dazu?|Buchdruck mit beweglichen Metalllettern|Fotokopie|Telegraf|Dampfmaschine
deduce|h|Eine Urkunde trägt die Jahreszahl 1215. In welchem Jahrhundert wurde sie ausgestellt?|13. Jahrhundert|12. Jahrhundert|14. Jahrhundert|11. Jahrhundert
statement|h|Welche Aussage über die Hanse stimmt?|Sie war ein Handelsnetz, kein einheitlicher Nationalstaat|Sie hatte ihre Hauptstadt in Rom|Sie entstand erst nach 1900|Sie bestand nur aus Binnenstädten
order|h|Ordne die Ereignisse nach ihrem Beginn.|Erster Weltkrieg → Gründung der Bundesrepublik → Mauerbau → Mauerfall|Mauerbau → Erster Weltkrieg → Mauerfall → Gründung der Bundesrepublik|Gründung der Bundesrepublik → Erster Weltkrieg → Mauerfall → Mauerbau|Erster Weltkrieg → Mauerfall → Gründung der Bundesrepublik → Mauerbau
match|h|Welches Jahr passt zum Ereignis?|1806 – Ende des Heiligen Römischen Reichs|1815 – Beginn der Französischen Revolution|1492 – Fall Konstantinopels|1648 – Gründung des Deutschen Kaiserreichs
estimate|h|Wie viele Jahre dauerte das Weströmische Reich ungefähr von der Reichsteilung 395 bis zur Absetzung des letzten weströmischen Kaisers 476?|81|181|281|381
`);
B.varied('science',`
estimate|m|Wie groß ist die Lichtgeschwindigkeit im Vakuum ungefähr?|300.000 km/s|30.000 km/s|3.000 km/s|3 Millionen km/s
estimate|m|Wie viel Prozent der trockenen Luft bestehen ungefähr aus Sauerstoff?|21 %|5 %|50 %|78 %
compare|m|Welche elektromagnetische Strahlung hat die kürzeste Wellenlänge?|Gammastrahlung|Radiowellen|Infrarot|Sichtbares Licht
order|e|Welche Reihenfolge geht von klein nach groß?|Atom → Molekül → Zelle → Organ|Zelle → Atom → Organ → Molekül|Molekül → Zelle → Atom → Organ|Organ → Zelle → Molekül → Atom
match|m|Welche naturwissenschaftliche Disziplin und ihr typischer Gegenstand passen zusammen?|Geologie – Gesteine|Botanik – Sterne|Astronomie – Zellen|Zoologie – Mineralien
odd|m|Welches gehört nicht zu den üblichen drei klassischen Aggregatzuständen?|Temperatur|Fest|Flüssig|Gasförmig
scenario|m|Zwei gleich große Würfel aus Holz und Eisen liegen auf einer Waage. Welcher hat normalerweise die größere Masse?|Der Eisenwürfel|Der Holzwürfel|Beide genau gleich|Das hängt nur von ihrer Farbe ab
deduce|m|Eine Messung wird fünfmal wiederholt, und nur ein Wert weicht stark ab. Was ist wissenschaftlich sinnvoll?|Die mögliche Fehlerquelle prüfen|Den Wert kommentarlos löschen|Den größten Wert als Ergebnis verwenden|Alle anderen Werte ignorieren
statement|h|Welche Aussage über Energie stimmt?|Energie kann ihre Form ändern, wird in einem abgeschlossenen System aber erhalten|Bei jeder Reibung verschwindet Energie|Jeder Katalysator erzeugt Energie|Energie hat keine Einheit
estimate|m|Ein Liter flüssiges Wasser hat bei Raumtemperatur ungefähr welche Masse?|1 kg|100 g|10 kg|10 g
compare|h|Welches Objekt ist bei gleicher Temperatur typischerweise am dichtesten?|Ein Stück Blei|Ein Stück Aluminium|Ein Stück Kork|Ein Liter Wasser
scenario|h|Ein Pflanzenversuch soll den Einfluss des Lichts prüfen. Welche Bedingung sollte bei beiden Gruppen gleich sein?|Die Wassermenge|Die Beleuchtungsstärke|Die tägliche Lichtdauer|Die Lichtmenge insgesamt
`);
B.varied('physics',`
estimate|e|Wie schnell fällt ein Körper nach etwa einer Sekunde freien Falls aus Ruhe ohne Luftwiderstand nahe der Erde?|10 m/s|1 m/s|100 m/s|50 m/s
estimate|m|Wie lange braucht Schall in Luft bei ungefähr 20 °C für 1 km?|3 Sekunden|0,3 Sekunden|30 Sekunden|60 Sekunden
compare|m|Welche dieser Kräfte ist am größten?|2 kN|200 N|20 N|0,5 kN
order|m|Ordne die Temperaturen von kalt nach warm.|0 K → −100 °C → 0 °C → 100 °C|−100 °C → 0 K → 100 °C → 0 °C|0 °C → 0 K → −100 °C → 100 °C|100 °C → −100 °C → 0 K → 0 °C
match|m|Welche physikalische Größe und Einheit passen zusammen?|Druck – Pascal|Leistung – Joule|Energie – Newton|Frequenz – Coulomb
odd|m|Welcher Begriff beschreibt keine Energieform?|Beschleunigung|Kinetische Energie|Chemische Energie|Potenzielle Energie
scenario|m|Du sitzt in einem Zug, der gleichmäßig geradeaus fährt, und wirfst einen Ball senkrecht hoch. Wo landet er idealisiert?|Wieder bei dir|Immer am Zugende|Immer an der Zugspitze|Er bleibt in der Luft stehen
deduce|h|Zwei gleich schwere Körper haben Geschwindigkeiten v und 3v. Wie groß ist das Verhältnis ihrer kinetischen Energien?|1 : 9|1 : 3|1 : 6|1 : 27
statement|h|Welche Aussage gilt für die ideale Reihenschaltung zweier Widerstände?|Durch beide fließt dieselbe Stromstärke|An beiden liegt zwingend dieselbe Spannung|Der Gesamtwiderstand ist kleiner als beide Einzelwiderstände|Die Stromstärken addieren sich
estimate|m|Ein 100-W-Gerät läuft zehn Stunden. Welche Energie verbraucht es?|1 kWh|0,1 kWh|10 kWh|100 kWh
compare|h|Welches Objekt hat den größten Impulsbetrag?|2 kg bei 8 m/s|4 kg bei 3 m/s|1 kg bei 10 m/s|5 kg bei 2 m/s
scenario|h|Ein Pendel wird bei unveränderter Länge auf den Mond gebracht. Wie ändert sich seine Periodendauer im Kleinauslenkungsmodell?|Sie wird größer|Sie wird kleiner|Sie bleibt gleich|Es kann nicht schwingen
`);
B.varied('chemistry',`
estimate|m|Wie viele Teilchen enthält ein Mol ungefähr?|6,02 × 10²³|6,02 × 10¹²|6,02 × 10⁶|6,02 × 10³⁰
estimate|m|Wie viel wiegen zwei Mol reines Wasser ungefähr?|36 g|18 g|72 g|9 g
compare|m|Welche wässrige Lösung ist bei vergleichbaren Bedingungen am sauersten?|pH 2|pH 5|pH 7|pH 10
order|m|Ordne die Elemente nach steigender Ordnungszahl.|H → C → O → Na|C → H → Na → O|O → C → H → Na|Na → O → C → H
match|m|Welche Verbindung und Formel passen zusammen?|Kohlenstoffdioxid – CO₂|Methan – C₂H₆|Wasserstoffperoxid – H₂O|Ammoniak – NH₄
odd|e|Welcher dieser Stoffe ist kein chemisches Element?|Wasser|Sauerstoff|Eisen|Kohlenstoff
scenario|m|Ein Gemisch besteht aus Sand und Wasser. Mit welchem Verfahren trennt man den Sand am einfachsten ab?|Filtration|Destillation des Sands|Chromatografie|Elektrolyse
deduce|h|Ein neutrales Atom enthält 17 Protonen und 18 Neutronen. Wie viele Elektronen besitzt es?|17|18|35|1
statement|h|Welche Aussage über einen Katalysator ist richtig?|Er verändert die Lage des chemischen Gleichgewichts nicht|Er erhöht immer die Ausbeute im Gleichgewicht|Er wird bei jeder Reaktion vollständig verbraucht|Er ist immer ein Metall
estimate|m|Welche molare Masse hat Kochsalz (NaCl) ungefähr?|58,4 g/mol|23 g/mol|35,5 g/mol|116,8 g/mol
compare|h|Welche Bindung ist typischerweise am stärksten polar?|H–F|C–H|Cl–Cl|N–N
scenario|h|Bei einer endothermen Gleichgewichtsreaktion erhöht man die Temperatur. Welche Seite wird laut Le Chatelier begünstigt?|Die endotherme Richtung|Immer die Eduktseite|Immer die Seite mit weniger Teilchen|Keine Seite kann begünstigt werden
`);
B.varied('biology',`
estimate|e|Wie groß ist eine typische tierische Körperzelle ungefähr?|10 bis 100 µm|1 bis 10 m|1 bis 10 cm|1 bis 10 nm
estimate|m|Wie viele Basenpaare enthält ein haploider menschlicher Zellkern ungefähr?|3 Milliarden|3 Millionen|300.000|30 Milliarden
compare|e|Welche dieser Strukturen ist normalerweise am größten?|Zellkern|Ribosom|DNA-Nukleotid|Wassermolekül
order|m|Welche Reihenfolge beschreibt den Informationsfluss bei einem proteincodierenden Gen?|DNA → mRNA → Protein|Protein → DNA → mRNA|mRNA → Protein → DNA|DNA → Protein → mRNA
match|m|Welche Organelle und Funktion passen zusammen?|Ribosom – Proteinbiosynthese|Zellkern – Muskelkontraktion|Lysosom – Photosynthese|Chloroplast – Antikörperproduktion
odd|m|Welche Struktur ist nicht typisch für eine gewöhnliche menschliche Körperzelle?|Chloroplast|Mitochondrium|Ribosom|Zellmembran
scenario|m|Eine Pflanzenzelle kommt in stark konzentrierte Salzlösung. Was geschieht tendenziell mit dem Zellwasser?|Es tritt aus der Zelle aus|Es wird in Zucker umgewandelt|Es tritt ausschließlich in die Zelle ein|Seine Menge verdoppelt sich
deduce|h|Zwei Eltern mit Genotyp Aa werden in einem einfachen monohybriden Erbgang gekreuzt. Wie wahrscheinlich ist aa?|25 %|50 %|75 %|100 %
statement|h|Welche Aussage über Enzyme stimmt?|Sie können durch extreme pH-Werte ihre Funktion verlieren|Sie funktionieren bei jeder Temperatur gleich|Sie werden bei jeder Reaktion vollständig aufgebraucht|Sie bestehen immer aus DNA
estimate|m|Wie groß ist der Blutvolumenanteil eines durchschnittlichen Erwachsenen ungefähr?|Mehrere Liter|Wenige Milliliter|Etwa 50 Liter|Weniger als ein Deziliter
compare|h|Welche Zelle besitzt bei einem gesunden erwachsenen Menschen normalerweise keinen Zellkern?|Reifes rotes Blutkörperchen|Leberzelle|Hautzelle der Basalschicht|Nervenzelle
scenario|h|Eine Veränderung des Genoms entsteht in einer Hautzelle. Was folgt daraus normalerweise?|Sie wird nicht an Nachkommen vererbt|Sie verändert zwangsläufig alle Körperzellen|Sie wird immer an alle Kinder vererbt|Sie muss sofort das gesamte Genom löschen
`);
B.varied('space',`
estimate|m|Wie lange braucht Sonnenlicht ungefähr bis zur Erde?|8 Minuten|8 Sekunden|8 Stunden|80 Minuten
estimate|m|Wie weit ist der Mond im Mittel von der Erde entfernt?|384.000 km|38.400 km|3.840 km|3,84 Millionen km
compare|e|Welcher Planet hat den größten Durchmesser?|Jupiter|Mars|Merkur|Erde
order|m|Welche Planetenfolge ist nach zunehmender Entfernung von der Sonne korrekt?|Erde → Mars → Jupiter → Saturn|Mars → Erde → Saturn → Jupiter|Jupiter → Erde → Mars → Saturn|Saturn → Jupiter → Mars → Erde
match|m|Welche Zuordnung von Mond und Planet stimmt?|Europa – Jupiter|Titan – Mars|Phobos – Saturn|Triton – Erde
odd|e|Welcher Himmelskörper gehört nicht zu den vier anderen terrestrischen Planeten im Vergleich dieser Auswahl?|Saturn|Merkur|Venus|Mars
scenario|m|Ein Astronaut schwebt in einer Raumstation im Erdorbit. Was erklärt das am besten?|Raumstation und Astronaut befinden sich im gemeinsamen freien Fall|Dort wirkt überhaupt keine Gravitation|Sein Körper verliert seine Masse|Luftdruck hebt die Gravitation auf
deduce|h|Ein Lichtsignal benötigt 10 Sekunden für den Weg zu einer Sonde und zurück. Wie weit ist die Sonde ungefähr entfernt?|1,5 Millionen km|3 Millionen km|300.000 km|150.000 km
statement|h|Welche Aussage über die Sonne stimmt?|Sie besteht überwiegend aus Wasserstoff und Helium|Sie ist ein Planet|Sie gewinnt ihre Energie überwiegend durch Kohleverbrennung|Sie ist kleiner als die Erde
estimate|m|Wie alt ist das Sonnensystem ungefähr?|4,6 Milliarden Jahre|460 Millionen Jahre|46 Milliarden Jahre|46 Millionen Jahre
compare|h|Welcher dieser Himmelskörper hat die kürzeste Umlaufzeit um die Sonne?|Venus|Erde|Jupiter|Neptun
scenario|h|Ein Stern hat eine größere Oberflächentemperatur als ein ähnlich großer roter Stern. Welche Farbe ist bei ihm wahrscheinlicher?|Blauweiß|Dunkelrot|Schwarz bei normaler Strahlung|Grün als typische Sternfarbe
`);
})(globalThis.QuizBankBuilder);
