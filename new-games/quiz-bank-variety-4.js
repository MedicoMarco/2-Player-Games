/* V2 additional factual estimates and varied recognition. */
(function(B){
'use strict';
B.varied('general',`
estimate|m|Wie viele Quadratzentimeter entsprechen einem Quadratmeter?|10.000|100|1.000|100.000
estimate|e|Wie viele Liter fasst ein Würfel mit 10 cm Kantenlänge?|1|0,1|10|100
compare|m|Welches dieser Wörter bezeichnet die größte Gruppe?|Dutzend|Quartett|Trio|Quintett
match|m|Welche Abkürzung und Bedeutung passen zusammen?|UNESCO – Organisation für Bildung, Wissenschaft und Kultur|WHO – Weltwährungsfonds|UNICEF – Internationale Atomenergieorganisation|EU – Welthandelsorganisation
odd|m|Welcher Begriff ist keine Maßeinheit?|Gewicht|Kilogramm|Liter|Meter
estimate|h|Wie viele Sekunden hat ein gewöhnliches Jahr ungefähr?|31,5 Millionen|3,15 Millionen|315 Millionen|365.000
`);
B.varied('technology',`
estimate|m|Wie viele Pixel enthält ein Bild mit 3840 × 2160 Pixeln ungefähr?|8,3 Millionen|2 Millionen|4 Millionen|16 Millionen
deduce|m|Ein Gerät hat zwei unabhängige 500-GB-Laufwerke, ohne Spiegelung. Wie groß ist ihre Gesamtkapazität?|1 TB|500 GB|250 GB|2 TB
compare|m|Welche dieser Angaben entspricht der größten Dateigröße?|2 GB|900 MB|1.000 kB|1.500 MB
scenario|h|Zwei Programme warten gegenseitig auf Ressourcen, die das jeweils andere Programm belegt. Was ist entstanden?|Deadlock|Cache-Treffer|Datenkompression|Lastverteilung
match|h|Welche Abkürzung und Funktion stimmen?|DHCP – automatische Vergabe von Netzwerkkonfiguration|DNS – Stromversorgung|GPU – Textdateiverwaltung ausschließlich|SSD – Funkstandard
statement|h|Welche Aussage über verlustfreie Bildkompression ist richtig?|Die ursprünglichen Bilddaten können vollständig wiederhergestellt werden|Die Auflösung wird stets halbiert|Jede Datei wird exakt gleich groß|Die Methode ist immer schneller als unkomprimierte Verarbeitung
`);
B.varied('history',`
estimate|m|Wie viele Jahrhunderte liegen ungefähr zwischen dem Jahr 800 und dem Jahr 1800?|10|1|5|100
compare|m|Welche Erfindung existierte bereits vor der Eisenbahn?|Buchdruck|Transistor|Fernsehen|Elektronenmikroskop
match|m|Welche Stadt und historische Bedeutung passen zusammen?|Weimar – Nationalversammlung 1919|Pompeji – Hauptsitz der Hanse|Athen – Gründungsort der Bundesrepublik|Waterloo – Geburtsort der Renaissance
order|h|Welche Reihenfolge historischer Daten ist richtig?|1215 Magna Carta → 1492 Kolumbus in der Karibik → 1789 Französische Revolution → 1945 Gründung der UNO|1492 → 1215 → 1945 → 1789|1789 → 1215 → 1492 → 1945|1945 → 1789 → 1492 → 1215
odd|m|Welcher Name gehört nicht zu den drei anderen Personen der europäischen Aufklärung und Philosophie des 18. Jahrhunderts?|Friedrich Barbarossa|Immanuel Kant|Voltaire|Jean-Jacques Rousseau
statement|h|Welche Aussage über die Renaissance ist zutreffend?|Sie setzte in verschiedenen Teilen Europas zu unterschiedlichen Zeiten ein|Sie begann überall exakt im Jahr 1500|Sie fand ausschließlich in England statt|Sie setzte erst nach der Industrialisierung ein
`);
B.varied('science',`
estimate|m|Wie groß ist die typische Dicke eines menschlichen Haars ungefähr?|0,05 bis 0,1 mm|5 bis 10 mm|0,05 bis 0,1 m|5 bis 10 cm
compare|m|Welche Temperatur liegt dem absoluten Nullpunkt am nächsten?|−260 °C|−100 °C|0 °C|100 °C
scenario|m|In einem Versuch werden gleichzeitig Licht und Wassermenge verändert. Warum ist die Ursache eines Wachstumseffekts schwer zu bestimmen?|Zwei Einflussgrößen wurden gleichzeitig verändert|Pflanzen wachsen ausschließlich im Dunkeln|Messwerte sind grundsätzlich unbrauchbar|Wasser hat keinen Einfluss auf Pflanzen
match|h|Welche Beobachtungsmethode passt am besten zur Messung von Sternspektren?|Spektroskopie|Filtration|Zentrifugation|Chromatografie von Flüssigkeiten
odd|m|Welcher dieser Stoffe ist unter üblichen Bedingungen kein Metall?|Schwefel|Kupfer|Eisen|Zink
statement|h|Welche Aussage über eine wissenschaftliche Theorie ist richtig?|Sie ist eine überprüfbare Erklärung, die sich auf Evidenz stützt|Sie ist per Definition nur eine unprüfbare Vermutung|Sie kann nie korrigiert werden|Sie besteht ausschließlich aus einem Messwert
`);
B.varied('physics',`
estimate|m|Welche Masse hat ein Gegenstand mit einer Gewichtskraft von ungefähr 98 N nahe der Erdoberfläche?|10 kg|1 kg|100 kg|1.000 kg
estimate|m|Welche Leistung entspricht einer Energieübertragung von 3.600 J pro Stunde?|1 W|10 W|60 W|3.600 W
compare|m|Welche Welle hat bei gleicher Ausbreitungsgeschwindigkeit die höchste Frequenz?|Die mit 2 cm Wellenlänge|Die mit 10 cm Wellenlänge|Die mit 50 cm Wellenlänge|Die mit 1 m Wellenlänge
scenario|m|Ein Lichtstrahl trifft schräg aus Luft auf Wasser. Was ändert sich typischerweise?|Seine Richtung und Geschwindigkeit|Nur seine Frequenz|Seine Frequenz und Energie pro Photon zwingend|Nichts
deduce|h|Zwei gleich große entgegengesetzte Kräfte wirken auf einen ruhenden Körper. Wie groß ist die resultierende Kraft?|0 N|Die Summe ihrer Beträge|Das Produkt ihrer Beträge|Die Hälfte einer Kraft
statement|h|Welche Aussage über Reibung stimmt?|Sie kann mechanische Energie in innere Energie umwandeln|Sie vernichtet Energie vollständig|Sie ist immer unabhängig von den beteiligten Materialien|Sie wirkt immer in Bewegungsrichtung
`);
B.varied('chemistry',`
estimate|m|Wie viel wiegt ein Mol reines Kohlenstoffdioxid ungefähr?|44 g|12 g|32 g|88 g
compare|m|Welche dieser Lösungen hat bei gleichem Volumen die größte Stoffmenge eines gelösten Stoffes?|2 mol/L|0,5 mol/L|0,1 mol/L|1 mol/L
match|m|Welche Stoffgruppe und Beispiel passen zusammen?|Alkan – Ethan|Alkohol – Natriumchlorid|Edelgas – Sauerstoff|Carbonsäure – Helium
scenario|m|Beim Erwärmen von Wasser verdampft ein Teil. Welche Veränderung findet hauptsächlich statt?|Physikalische Zustandsänderung|Zerlegung in die Elemente|Oxidation zu Salz|Bildung einer neuen Atomsorte
deduce|h|Ein Ion besitzt 12 Protonen und 10 Elektronen. Welche Ladung hat es?|2+|2−|Neutral|12+
statement|h|Welche Aussage über Isotope stimmt?|Sie gehören bei gleicher Protonenzahl zum selben chemischen Element|Sie müssen dieselbe Neutronenzahl haben|Sie unterscheiden sich immer in ihrer chemischen Ladung|Sie besitzen stets dieselbe Massenzahl
`);
B.varied('biology',`
estimate|m|Wie viele Chromosomenpaare befinden sich normalerweise in einer diploiden menschlichen Körperzelle?|23|46|12|92
compare|m|Welche Struktur enthält bei gleicher Länge die größte Zahl verschiedener Standardbaustein-Typen?|Ein Protein aus Aminosäuren|Ein DNA-Strang aus vier Basentypen|Ein RNA-Strang aus vier Basentypen|Ein reines Cellulosemolekül
match|m|Welche biologische Struktur und Funktion passen zusammen?|Lungenbläschen – Gasaustausch|Magen – Filtration des Blutes|Niere – Pumpen des Blutes|Herz – Produktion von Galle
scenario|m|Eine Pflanze steht dauerhaft ohne Licht. Welcher Prozess wird dadurch direkt eingeschränkt?|Photosynthese|Osmose zwingend vollständig|DNA-Replikation in jeder Zelle sofort|Wassertransport ausschließlich
deduce|h|Eine Zelle mit 2n Chromosomen durchläuft eine normale Mitose. Welchen Chromosomensatz haben ihre Tochterzellen?|2n|n|4n|0
statement|h|Welche Aussage über Viren stimmt?|Sie benötigen für ihre Vermehrung Wirtszellen|Sie besitzen alle einen Zellkern|Sie betreiben unabhängig vollständige Zellatmung|Sie gehören ausnahmslos zu den Bakterien
`);
B.varied('space',`
estimate|m|Wie groß ist der Durchmesser der Erde ungefähr?|12.700 km|1.270 km|127.000 km|40.000 km
estimate|m|Wie lange dauert eine vollständige Erdrotation relativ zu den Sternen ungefähr?|24 Stunden|12 Stunden|7 Tage|365 Tage
compare|m|Welcher Körper ist am weitesten von der Sonne entfernt, wenn seine mittlere Umlaufbahn betrachtet wird?|Neptun|Saturn|Mars|Merkur
order|h|Ordne die kosmischen Strukturen von klein nach groß.|Planet → Sonnensystem → Galaxie → Galaxienhaufen|Galaxie → Planet → Sonnensystem → Galaxienhaufen|Sonnensystem → Galaxienhaufen → Planet → Galaxie|Galaxienhaufen → Galaxie → Planet → Sonnensystem
scenario|m|Eine Raumsonde sendet von weit entfernt Daten. Warum kommt ihre Antwort nicht sofort an?|Funksignale haben eine endliche Ausbreitungsgeschwindigkeit|Das Signal braucht immer Sauerstoff|Gravitation schaltet jede Funkverbindung aus|Die Sonde muss erst zurückkehren
match|h|Welche Objektklasse und Beispiel passen zusammen?|Zwergplanet – Pluto|Stern – Europa|Galaxie – Titan|Planet – Andromeda
`);
B.varied('cars',`
estimate|m|Ein Auto fährt 300 km und verbraucht 8 Liter pro 100 km. Wie viel Kraftstoff benötigt es rechnerisch?|24 Liter|8 Liter|30 Liter|80 Liter
compare|m|Welche Größe hat dieselbe physikalische Einheit wie das Motordrehmoment?|Moment einer Kraft|Leistung|Geschwindigkeit|Druck
order|m|Ordne die genannten Komponenten eines herkömmlichen Antriebs vom Motor zum angetriebenen Rad.|Motor → Kupplung → Getriebe → Differential → Rad|Motor → Differential → Kupplung → Rad → Getriebe|Rad → Motor → Getriebe → Kupplung → Differential|Getriebe → Rad → Differential → Motor → Kupplung
scenario|m|Ein Auto steht bei laufendem Motor mit getretener Kupplung. Welche Verbindung wird bei einem Handschaltgetriebe typischerweise getrennt?|Motor und Getriebe|Lenkrad und Lenkgetriebe|Reifen und Felge|Batterie und Bordnetz vollständig
match|h|Welche Größe und Einheit passen zusammen?|Drehmoment – Newtonmeter|Leistung – Newton|Hubraum – Hertz|Reifendruck – Kilowatt
statement|h|Welche Aussage über Reifenhaftung gilt grundsätzlich?|Sie hängt unter anderem von Reifen, Untergrund und Temperatur ab|Sie ist unabhängig vom Untergrund|Breitere Reifen garantieren unter allen Bedingungen mehr Haftung|Regen erhöht die Haftung stets
`);
B.varied('sport',`
estimate|m|Wie groß ist das Feld beim regulären Hallenvolleyball insgesamt?|18 m × 9 m|10 m × 5 m|40 m × 20 m|100 m × 50 m
compare|m|Welche Laufdistanz ist kürzer als eine Runde auf der Standard-Leichtathletikbahn?|200 m|800 m|1.500 m|3.000 m
match|m|Welche Sportart und Zählbegriff passen zusammen?|Fechten – Treffer|Golf – Touchdown|Schwimmen – Hattrick|Volleyball – Birdie
scenario|m|Beim Basketball hat ein Spieler beide Füße hinter der Dreipunktelinie und trifft ohne Regelverstoß. Wie viele Punkte zählt der Korb?|3|2|1|4
deduce|h|Eine Mannschaft gewinnt 3 Spiele, spielt 2 unentschieden und verliert eins. Wie viele Punkte erhält sie bei 3 Punkten pro Sieg und 1 pro Remis?|11|9|12|15
statement|h|Welche Aussage über einen Staffellauf stimmt?|Die Teammitglieder laufen ihre Abschnitte nacheinander|Alle laufen immer gleichzeitig dieselbe Strecke|Die Gesamtzeit ist ohne Bedeutung|Es gibt nie einen Wechselbereich
`);
B.varied('animals',`
estimate|m|Wie viele Beine hat ein erwachsener Tausendfüßer ungefähr je nach Art?|Dutzende bis über tausend|Immer exakt 1.000|Immer exakt 8|Immer exakt 6
compare|m|Welches dieser Tiere ist ein näherer Verwandter der Katze?|Löwe|Wolf|Pferd|Kaninchen
match|m|Welche Tiergruppe und Beispiel passen zusammen?|Nesseltiere – Qualle|Amphibien – Eidechse|Krebstiere – Spinne|Weichtiere – Regenwurm
odd|m|Welches Tier gehört nicht zu den Vögeln?|Flughund|Kiwi|Emu|Pinguin
scenario|m|Ein Tier legt Eier, besitzt Federn und hat einen Schnabel. Zu welcher Tierklasse gehört es?|Vögel|Amphibien|Säugetiere|Fische
statement|h|Welche Aussage über die Klassifikation von Walen ist richtig?|Wale gehören zu den Säugetieren|Wale sind Knochenfische|Wale sind Reptilien|Wale gehören zu den Kopffüßern
`);
B.varied('nature',`
estimate|m|Wie viel Prozent der trockenen Luft bestehen ungefähr aus Stickstoff?|78 %|21 %|50 %|5 %
compare|m|Welche Energiequelle ist direkt von Sonneneinstrahlung abhängig?|Photovoltaik|Geothermie|Kernspaltung|Gezeitenkraft
match|m|Welche natürliche Struktur und Begriff passen zusammen?|Gletscher – langsam fließende Eismasse|Delta – Vulkanöffnung|Mäander – Wüstenwind|Atoll – Gebirgsgipfel
odd|m|Welcher Begriff bezeichnet keinen natürlichen Niederschlag?|Tau am Boden|Regen|Schnee|Hagel
scenario|m|Wasser sammelt sich in Gesteinsspalten und gefriert. Was kann die Ausdehnung des Eises fördern?|Frostverwitterung|Kernfusion|Wüstenbildung durch Salz allein|Gezeitenwechsel
statement|h|Welche Aussage über erneuerbare Energie stimmt?|Auch erneuerbare Anlagen haben Material- und Flächenbedarf|Sie benötigt niemals Infrastruktur|Sie ist grundsätzlich jederzeit überall verfügbar|Sie hat immer exakt null Umweltwirkung
`);
B.varied('music',`
compare|m|Welche dieser Stimmen liegt im klassischen SATB-Satz am höchsten?|Sopran|Alt|Tenor|Bass
match|m|Welche Notation und Bedeutung passen zusammen?|Staccato – kurz und abgesetzt|Legato – immer sehr laut|Adagio – sehr schnell|Forte – langsam
odd|m|Welches Instrument gehört nicht zu den Streichinstrumenten?|Klarinette|Violine|Viola|Cello
order|m|Ordne die vier klassischen Chorstimmen von tief nach hoch.|Bass → Tenor → Alt → Sopran|Sopran → Alt → Bass → Tenor|Tenor → Sopran → Bass → Alt|Alt → Bass → Sopran → Tenor
scenario|m|Ein Stück wird ohne Änderung der Tonhöhen schneller gespielt. Welche musikalische Größe ändert sich?|Tempo|Tonart|Intervallstruktur zwingend|Instrumentenfamilie
deduce|h|Ein Stück steht im 3/4-Takt und hat 16 Takte. Wie viele Viertelnoten-Schläge enthält es insgesamt?|48|32|64|24
`);
B.varied('film',`
compare|m|Welches Werk ist eine Filmkomödie mit einem in einer Fernsehwelt lebenden Protagonisten?|Die Truman Show|Findet Nemo|Jurassic Park|Interstellar
match|m|Welche Figur und welches Werk passen zusammen?|Remy – Ratatouille|Darth Vader – Cars|Frodo – Inception|Neo – Oben
odd|m|Welcher Begriff bezeichnet keine Kameraperspektive oder Einstellungsgröße?|Synchronisation|Totale|Nahaufnahme|Vogelperspektive
scenario|m|Eine Szene wird mit einer Kamera aus großer Höhe senkrecht nach unten gefilmt. Welche Perspektive ist gemeint?|Vogelperspektive|Froschperspektive|Augenhöhe|Untersicht
order|m|Welche Reihenfolge passt zum traditionellen Entstehen eines Films?|Idee → Drehbuch → Dreh → Schnitt|Schnitt → Drehbuch → Idee → Dreh|Dreh → Schnitt → Idee → Drehbuch|Drehbuch → Schnitt → Idee → Dreh
statement|h|Welche Aussage über eine Filmtonspur stimmt?|Musik, Dialog und Geräusche können getrennt aufgenommen und gemischt werden|Alle Töne müssen zwingend gleichzeitig mit dem Bild aufgenommen werden|Eine Tonspur enthält ausschließlich Dialog|Schnitt ist bei Ton grundsätzlich unmöglich
`);
B.varied('gaming',`
compare|m|Welches Spiel basiert typischerweise auf einem Raster aus fallenden geometrischen Teilen?|Tetris|Portal|Forza Horizon|Stardew Valley
match|m|Welche Spielmechanik und ihr Zweck passen zusammen?|Checkpoint – Wiederaufnahme an einem Zwischenpunkt|Inventar – Berechnung der Monitorauflösung|Mini-Map – Steuerung der Audiofrequenz|Dialogbaum – Speichern von Texturkoordinaten
odd|m|Welches Spiel gehört nicht zur klassischen The-Legend-of-Zelda-Reihe?|Super Mario Odyssey|Ocarina of Time|Breath of the Wild|Twilight Princess
scenario|m|Eine Spielwelt lädt nur die Umgebung des Spielers, statt die ganze Karte gleichzeitig im Speicher zu halten. Welches Konzept ist das?|Streaming von Weltabschnitten|Vollständiges Vorladen|Frame-Interpolation|Tonmischung
deduce|h|Ein 120-Hz-Bildschirm stellt idealisiert alle 8,33 ms ein Bild dar. Wie viele Aktualisierungen erfolgen in 2 Sekunden?|240|120|60|480
statement|h|Welche Aussage über prozedural erzeugte Level stimmt?|Ein fester Seed kann bei unverändertem Algorithmus dieselben Level reproduzieren|Sie sind immer identisch ohne Seed|Sie können nicht gespeichert werden|Sie benötigen niemals Regeln
`);
B.varied('art',`
compare|m|Welches Material ist typisch für eine traditionelle Bronzeskulptur?|Kupferlegierung|Papier|Gipskarton ausschließlich|Wachs als fertiger Werkstoff zwingend
match|m|Welcher Autor und welches Werk passen zusammen?|Jules Verne – Reise zum Mittelpunkt der Erde|Goethe – Die Göttliche Komödie|Shakespeare – Der Prozess|Kafka – Die kleine Meerjungfrau
odd|m|Welches Werk ist kein Roman oder literarisches Drama?|Die Nachtwache|Faust|Don Quijote|Stolz und Vorurteil
scenario|m|Ein Künstler trägt stark verdünnte transparente Farbe auf Papier auf. Welche Maltechnik passt am ehesten?|Aquarell|Holzschnitt|Bronzeguss|Mosaik
order|m|Welche Reihenfolge der Arbeitsschritte ist bei einer klassischen Tonskulptur sinnvoll?|Formen → trocknen → brennen|Brennen → formen → trocknen|Trocknen → brennen → formen|Brennen → trocknen → formen
statement|h|Welche Aussage über eine Druckgrafik stimmt?|Von einer Druckform können mehrere Abzüge entstehen|Sie ist stets nur ein einziges Original ohne Abzüge|Sie wird immer auf Stein gemalt|Sie benötigt ausschließlich digitale Technik
`);
B.varied('food',`
compare|m|Welche dieser Zutaten ist eine Nuss im botanischen Sinn?|Haselnuss|Erdnuss|Mandel|Kokosnuss
match|m|Welche Speise und Hauptzutat passen zusammen?|Kartoffelpuffer – Kartoffeln|Guacamole – Tomaten als Hauptzutat|Hummus – Reis|Polenta – Haferflocken
odd|m|Welche Zutat ist kein Getreide?|Kichererbse|Weizen|Roggen|Gerste
scenario|m|Ein Bäcker ersetzt bei gleicher Teigmenge einen Teil des Weizenmehls durch ein glutenfreies Mehl. Welche Eigenschaft kann sich verändern?|Elastizität des Teigs|Farbe der Backform zwingend|Anzahl der Ofenheizstäbe|Gravitation im Ofen
deduce|m|Ein Rezept verwendet 2 Teile Mehl und 1 Teil Wasser nach Masse. Wie viel Wasser benötigt man zu 600 g Mehl?|300 g|200 g|400 g|1.200 g
statement|h|Welche Aussage über den Siedepunkt von Wasser beim Kochen stimmt?|Er hängt vom Umgebungsdruck ab|Er beträgt überall genau 100 °C|Er hängt ausschließlich von der Topffarbe ab|Wasser kann unter niedrigerem Druck nicht sieden
`);
B.varied('language',`
compare|m|Welcher Satz steht im Passiv?|Das Fenster wird geöffnet.|Ich öffne das Fenster.|Das Fenster ist groß.|Sie wird kommen.
match|m|Welche Wortart und Beispiel passen zusammen?|Adverb – gestern|Pronomen – laufen|Verb – schnell|Präposition – Tisch
odd|m|Welches Wort gehört nicht zu den Zahlwörtern?|blau|drei|fünf|zwölf
scenario|m|Eine Person übersetzt das englische Wort sensible mit sensibel, obwohl der Kontext vernünftig meint. Wie heißt so ein typischer Stolperstein?|Falscher Freund|Palindrom|Homophonie zwingend|Alliteration
deduce|h|Welche Wortform ist im Satz Wegen des Regens im Genitiv?|des Regens|wegen|Regens im Nominativ|der Regen
statement|h|Welche Aussage zur deutschen Satzstellung stimmt?|In vielen Hauptsätzen steht das finite Verb an zweiter Satzgliedposition|Das Verb steht immer als zweites Wort|Das Subjekt steht zwingend am Satzanfang|Nebensätze haben immer dieselbe Wortstellung wie Hauptsätze
`);
B.varied('economy',`
estimate|m|Ein Betrieb kauft 40 Stück für je 6 € ein. Wie hoch sind die Gesamteinkaufskosten?|240 €|46 €|120 €|2.400 €
compare|m|Welcher Anteil entspricht der Hälfte eines Unternehmens?|50 %|25 %|10 %|75 %
match|m|Welche Kennzahl und Berechnung passen zusammen?|Umsatz – Preis mal verkaufte Menge bei einheitlichem Preis|Gewinn – Kosten plus Umsatz|Stückkosten – Stückzahl geteilt durch Preis|Marktanteil – Miete durch Umsatz
scenario|m|Ein Unternehmen verkauft gleich viele Produkte zum gleichen Preis, aber die Produktionskosten steigen. Was passiert mit dem Gewinn bei sonst gleichen Bedingungen?|Er sinkt|Er steigt|Er bleibt zwingend gleich|Er wird immer exakt null
deduce|h|Bei 1.000 verkauften Stück und insgesamt 4.500 € Kosten betragen die durchschnittlichen Stückkosten wie viel?|4,50 €|45 €|0,45 €|450 €
statement|h|Welche Aussage über Geld als Zahlungsmittel stimmt?|Es erleichtert den Austausch gegenüber reinem Tauschhandel|Es besitzt immer denselben realen Wert|Es besteht ausschließlich aus Münzen|Es verhindert jede Preisänderung
`);
B.varied('inventions',`
estimate|m|In welchem Jahrzehnt wurde der erste funktionsfähige Laser demonstriert?|1960er|1920er|1940er|1990er
compare|m|Welche Entwicklung ist zeitlich jünger als die anderen?|World Wide Web|Elektrischer Telegraf|Dampfmaschine|Buchdruck mit beweglichen Metalllettern in Europa
match|m|Welche Erfindung und Nutzen passen zusammen?|Barometer – Messung des Luftdrucks|Mikroskop – Messung der Stromstärke|Chronometer – Messung der Luftfeuchtigkeit|Telegraf – Messung des Körpergewichts
odd|m|Welche Erfindung beruht nicht hauptsächlich auf optischen Linsen oder Spiegeln?|Stethoskop|Teleskop|Mikroskop|Fernglas
scenario|m|Eine frühe Rechenmaschine führt Berechnungen mit Zahnrädern durch. Welche Energieform treibt ihre Mechanik unmittelbar an?|Mechanische Energie|Kernenergie|Chemische Lichtenergie|Ultraschall
statement|h|Welche Aussage zur Geschichte von Erfindungen ist sinnvoll?|Viele technische Entwicklungen entstehen aus Beiträgen mehrerer Personen über längere Zeit|Jede Erfindung entsteht ohne Vorläufer|Patente belegen stets die weltweit erste Idee|Alle Entdeckungen sind gleichzeitig Erfindungen
`);
B.varied('geography',`
estimate|m|Wie groß ist die Fläche Deutschlands ungefähr?|357.000 km²|35.700 km²|3,57 Millionen km²|1,2 Millionen km²
compare|m|Welcher dieser Flüsse ist am längsten?|Donau|Main|Mosel|Neckar
order|m|Ordne diese Hauptstädte von Westen nach Osten.|Lissabon → Madrid → Paris → Berlin|Madrid → Lissabon → Berlin → Paris|Berlin → Paris → Madrid → Lissabon|Paris → Madrid → Lissabon → Berlin
match|m|Welche Insel und welches Meer passen zusammen?|Kreta – Mittelmeer|Island – Rotes Meer|Madagaskar – Ostsee|Borneo – Schwarzes Meer
odd|m|Welcher dieser Staaten ist kein Binnenstaat?|Portugal|Österreich|Schweiz|Ungarn
scenario|h|Ein Reisender überquert den Äquator von Norden nach Süden. Welche Koordinate wechselt dabei ihr Vorzeichen?|Geografische Breite|Geografische Länge zwingend|Höhenlage zwingend|Entfernung zum Erdmittelpunkt zwingend
`);
})(globalThis.QuizBankBuilder);
