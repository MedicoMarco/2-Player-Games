(function(B){
'use strict';
B.pack('physics',`
e|Welche Einheit hat eine Kraft?|Newton|Joule|Watt|Pascal
e|Was ist schneller im Vakuum: Licht oder Schall?|Licht, Schall breitet sich dort nicht aus|Schall|Beide gleich schnell|Beide breiten sich dort nicht aus
e|Wie lautet das Formelzeichen für elektrische Spannung?|U|I|R|P
e|Welche Einheit wird für elektrische Stromstärke verwendet?|Ampere|Volt|Ohm|Coulomb
e|Wie nennt man die Kraft, die der Bewegung beim Gleiten entgegenwirkt?|Reibungskraft|Auftriebskraft|Zentripetalkraft|Gewichtskraft
e|Welcher Spiegel kann parallele Lichtstrahlen in einem Brennpunkt sammeln?|Hohlspiegel|Ebener Spiegel|Wölbspiegel|Jeder transparente Spiegel
e|Welche Temperatur entspricht 0 °C ungefähr auf der Kelvinskala?|273 K|0 K|100 K|373 K
e|Was ist beim freien Fall ohne Luftwiderstand nahe der Erdoberfläche konstant?|Beschleunigung|Geschwindigkeit|Zurückgelegter Weg pro Sekunde|Kinetische Energie
m|Wie verändert sich die kinetische Energie bei verdoppelter Geschwindigkeit?|Sie vervierfacht sich|Sie verdoppelt sich|Sie verachtfacht sich|Sie bleibt gleich
m|Wie groß ist die Leistung bei 600 J Arbeit in 3 s?|200 W|1800 W|603 W|0,005 W
m|Welche elektrische Leistung nimmt ein Gerät bei 12 V und 2 A auf?|24 W|6 W|14 W|144 W
m|Was gilt für die Spannung an parallel geschalteten Widerständen?|Sie ist an beiden gleich|Sie halbiert sich immer|Sie ist an beiden null|Sie addiert sich zur doppelten Quellenspannung
m|Welche Kraft hält einen Körper auf einer Kreisbahn?|Zentripetalkraft|Tangentialkraft allein|Auftriebskraft zwingend|Reibungskraft unabhängig von der Richtung
m|Wie ändert sich die Frequenz bei verdoppelter Periodendauer?|Sie halbiert sich|Sie verdoppelt sich|Sie vervierfacht sich|Sie bleibt gleich
m|Welche Eigenschaft eines Lichtstrahls bleibt beim Eintritt in Glas erhalten?|Frequenz|Ausbreitungsgeschwindigkeit|Wellenlänge|Ausbreitungsrichtung immer
m|Welches physikalische Gesetz lautet F = m · a?|Zweites Newtonsches Gesetz|Ohmsches Gesetz|Hookesches Gesetz|Coulombsches Gesetz
m|Welcher Effekt erklärt die scheinbare Tonhöhenänderung eines vorbeifahrenden Fahrzeugs?|Dopplereffekt|Hall-Effekt|Compton-Effekt|Piezoeffekt
m|Wovon hängt der hydrostatische Druck in Wasser bei gegebener Erdbeschleunigung ab?|Dichte und Tiefe|Form des Gefäßbodens|Farbe des Wassers|Gesamtvolumen allein
m|Was ist die Einheit des elektrischen Widerstands?|Ohm|Farad|Tesla|Henry
m|Wovon hängt der Betrag des Impulses eines Körpers ab?|Masse und Geschwindigkeit|Masse und Beschleunigung|Kraft und Weg|Leistung und Frequenz
m|Was geschieht bei einer elastischen Kollision mit der gesamten kinetischen Energie?|Sie bleibt erhalten|Sie wird stets vollständig in Wärme umgewandelt|Sie verdoppelt sich|Sie wird vollständig null
m|Was zeigt eine größere Amplitude bei einem reinen Schallton typischerweise an?|Höhere Schallintensität|Höhere Frequenz|Größere Wellenlänge|Kleinere Ausbreitungsgeschwindigkeit
m|Was bezeichnet die Brennweite einer dünnen Sammellinse?|Abstand vom Linsenzentrum zum Brennpunkt|Durchmesser der Linse|Dicke des Glases|Abstand zwischen zwei beliebigen Gegenständen
m|Welche Energieumwandlung geschieht idealisiert in einem Elektromotor?|Elektrische in mechanische Energie|Mechanische in elektrische Energie|Chemische in Kernenergie|Licht in chemische Energie
m|Wie verändert sich der Widerstand eines idealen ohmschen Widerstands bei doppelter Spannung und gleicher Temperatur?|Er bleibt konstant|Er verdoppelt sich|Er halbiert sich|Er vervierfacht sich
m|Was beschreibt die spezifische Wärmekapazität?|Energie zum Erwärmen einer Masseneinheit um ein Kelvin|Temperatur eines Stoffes beim Schmelzen|Energie pro Volumen eines Stoffes|Wärmeleitung pro Flächeneinheit
m|Was passiert bei Totalreflexion?|Licht wird vollständig an einer Grenzfläche zurückgeworfen|Licht wird vollständig absorbiert|Licht wird zu Schall|Licht ändert nur seine Frequenz
m|Welche Aussage über zwei gleichnamige elektrische Ladungen stimmt?|Sie stoßen sich ab|Sie ziehen sich an|Sie neutralisieren sich auf Distanz|Sie üben nie Kräfte aus
h|Wie groß ist die Beschleunigung eines 4-kg-Körpers durch eine resultierende Kraft von 18 N?|4,5 m/s²|72 m/s²|14 m/s²|0,22 m/s²
h|Wie ändert sich die Gravitationskraft zweier Punktmassen bei dreifachem Abstand?|Sie sinkt auf ein Neuntel|Sie sinkt auf ein Drittel|Sie steigt auf das Dreifache|Sie sinkt auf ein Sechstel
h|Welche Energie hat ein Kondensator mit 2 F bei 3 V?|9 J|6 J|18 J|3 J
h|Welche Zustandsgröße bleibt bei einer isothermen Zustandsänderung konstant?|Temperatur|Druck zwingend|Volumen zwingend|Teilchengeschwindigkeit jedes Teilchens
h|Welches Gesetz verbindet induzierte Spannung mit zeitlicher Änderung des magnetischen Flusses?|Faradaysches Induktionsgesetz|Stefan-Boltzmann-Gesetz|Ohmsches Gesetz allein|Archimedisches Prinzip
h|Was bedeutet eine negative Beschleunigung auf einer festgelegten x-Achse?|Die Beschleunigung zeigt in negative x-Richtung|Der Körper bewegt sich zwingend rückwärts|Die Geschwindigkeit ist immer negativ|Die Masse sinkt
h|Welcher Effekt zeigt den Teilchencharakter von Licht besonders deutlich?|Photoelektrischer Effekt|Beugung|Interferenz am Doppelspalt|Polarisation
h|Wodurch unterscheidet sich eine stehende von einer fortschreitenden Welle?|Ortsfeste Knoten und Bäuche|Sie besitzt keine Frequenz|Sie besteht nur im Vakuum|Sie hat immer unendliche Wellenlänge
h|Wie groß ist die ideale Übersetzung der Sekundärspannung bei doppelt so vielen Sekundär- wie Primärwindungen?|Doppelte Primärspannung|Halbe Primärspannung|Vierfache Primärspannung|Gleiche Primärspannung
x|Welches Produkt ist durch die Heisenbergsche Unschärferelation nach unten begrenzt?|Ortsunschärfe mal Impulsunschärfe|Masse mal Ladung|Spannung mal Stromstärke|Frequenz mal Wellenlänge
x|Welche Beziehung gilt für die de-Broglie-Wellenlänge eines Teilchens mit Impuls p?|λ = h/p|λ = hp|λ = p/h|λ = h/p²
`);
B.pack('chemistry',`
e|Welches Elementsymbol steht für Gold?|Au|Ag|Gd|Go
e|Welche Formel hat Wasser?|H₂O|CO₂|O₂|H₂O₂
e|Wie heißt NaCl im Alltag?|Kochsalz|Natron|Zucker|Kalk
e|Welches Element hat das Symbol Fe?|Eisen|Fluor|Francium|Fermium
e|Was zeigt der pH-Wert einer wässrigen Lösung an?|Wie sauer oder basisch sie ist|Wie schwer sie ist|Wie schnell sie fließt|Wie viel Strom sie verbraucht
e|Welches Teilchen trägt negative elektrische Ladung?|Elektron|Proton|Neutron|Alpha-Teilchen
e|Was entsteht beim vollständigen Verbrennen von reinem Kohlenstoff in Sauerstoff?|Kohlenstoffdioxid|Wasser|Stickstoff|Natriumchlorid
e|Welche Ordnungszahl hat Wasserstoff?|1|2|0|8
m|Was gibt die Ordnungszahl eines Elements an?|Protonenzahl|Neutronenzahl|Massenzahl|Zahl der Isotope
m|Welches Gas entsteht bei der Reaktion von Carbonaten mit Säuren typischerweise?|Kohlenstoffdioxid|Sauerstoff|Stickstoff|Helium
m|Was ist der Hauptbestandteil von Kalkstein?|Calciumcarbonat|Natriumchlorid|Siliciumcarbid|Kaliumhydroxid
m|Welche Bindung entsteht durch gemeinsame Elektronenpaare?|Kovalente Bindung|Ionenbindung|Metallbindung ausschließlich|Gravitationsbindung
m|Wie nennt man die Abgabe von Elektronen?|Oxidation|Reduktion|Neutralisation|Kondensation
m|Welche Teilchen entstehen bei einer Dissoziation von NaCl in Wasser?|Na⁺ und Cl⁻|Na⁻ und Cl⁺|Na₂ und Cl₂|Nur neutrale NaCl-Atome
m|Was ist die molare Masse von O₂ ungefähr?|32 g/mol|16 g/mol|8 g/mol|48 g/mol
m|Was bezeichnet eine exotherme Reaktion?|Sie gibt Energie als Wärme ab|Sie nimmt ausschließlich Wärme auf|Sie findet niemals freiwillig statt|Sie erzeugt stets ein Gas
m|Welche funktionelle Gruppe kennzeichnet Alkohole?|Hydroxygruppe|Carboxygruppe|Aminogruppe|Carbonylgruppe allein
m|Welche Summenformel hat Methan?|CH₄|C₂H₆|CH₃OH|CO₂
m|Welche der folgenden Verbindungen ist ein Kohlenwasserstoff?|Ethan|Ethanol|Essigsäure|Harnstoff
m|Was bedeutet gesättigt bei einer Lösung?|Unter gegebenen Bedingungen lässt sich kein weiterer Stoff lösen|Die Lösung enthält keinen gelösten Stoff|Die Lösung ist zwangsläufig neutral|Die Lösung muss fest sein
m|Was entsteht bei einer klassischen Säure-Base-Neutralisation mit Salzsäure und Natronlauge?|Natriumchlorid und Wasser|Wasserstoff und Chlor|Natrium und Sauerstoff|Kohlenstoffdioxid und Wasserstoff
m|Was ist ein Ampholyt nach Brønsted?|Ein Stoff, der Protonen aufnehmen und abgeben kann|Ein Stoff mit ausschließlich sauren Eigenschaften|Ein Metall mit zwei Valenzelektronen|Ein Stoff ohne Ladungsträger
m|Welche Atome bilden ein zweiatomiges Sauerstoffmolekül?|Zwei Sauerstoffatome|Ein Sauerstoff- und ein Wasserstoffatom|Zwei Stickstoffatome|Drei Sauerstoffatome
m|Was zeigt eine ausgeglichene chemische Reaktionsgleichung?|Auf beiden Seiten gleich viele Atome jedes Elements|Gleich viele Moleküle unabhängig von der Formel|Gleich viel Volumen aller Stoffe|Gleiche Masse jedes einzelnen Moleküls
m|Welcher Stoff hat die Formel CaO?|Calciumoxid|Calciumcarbonat|Calciumhydroxid|Calciumchlorid
m|Welche Teilchen besitzen die gleiche Protonenzahl, aber unterschiedliche Neutronenzahlen?|Isotope|Isomere|Ionen beliebiger Elemente|Allotrope zwingend
m|Welche Eigenschaft macht Wasser zu einem polaren Molekül?|Ungleichmäßige Ladungsverteilung|Es besitzt keine Elektronen|Es besteht aus zwei Metallen|Seine Bindungen sind ausschließlich ionisch
m|Wie heißt die Reaktion, bei der kleine Moleküle zu langen Ketten verbunden werden?|Polymerisation|Sublimation|Elektrophorese|Destillation
h|Wie viele Mol sind 18 g Wasser ungefähr?|1 mol|2 mol|0,5 mol|18 mol
h|Wie ändert sich die Wasserstoffionen-Konzentration idealisiert von pH 3 zu pH 5?|Sie sinkt um Faktor 100|Sie sinkt um Faktor 2|Sie steigt um Faktor 100|Sie sinkt um Faktor 10
h|Welche Oxidationszahl hat Sauerstoff in gewöhnlichem Wasser?|−II|+II|0|−I
h|Was beschreibt das Prinzip von Le Chatelier?|Ein Gleichgewicht reagiert auf Störungen entgegen ihrer Wirkung|Jede Reaktion läuft vollständig ab|Temperatur verändert niemals Gleichgewichte|Masse entsteht aus dem Nichts
h|Welche Elektronenkonfiguration besitzt ein neutrales Heliumatom im Grundzustand?|1s²|1s¹|2s²|1s² 2s²
h|Was sind Enantiomere?|Nicht deckungsgleiche Spiegelbildisomere|Isotope mit gleicher Masse|Moleküle ohne Kohlenstoff|Stoffe mit identischer räumlicher Struktur
h|Welche Verbindung hat die höchste Kohlenstoff-Oxidationszahl?|CO₂|CO|CH₄|C₂H₆
h|Wodurch unterscheiden sich Diamant und Graphit?|Durch unterschiedliche Anordnung der Kohlenstoffatome|Durch unterschiedliche Protonenzahl|Durch unterschiedliche chemische Elemente|Durch unterschiedliche Anzahl der Elektronen pro neutralem Atom
h|Was bezeichnet die Aktivierungsenergie?|Energiebarriere einer chemischen Reaktion|Gesamtenergie aller Produkte|Die Masse der Katalysatorteilchen|Den pH-Wert bei Reaktionsbeginn
x|Welche Gleichung beschreibt die Temperaturabhängigkeit vieler Reaktionsgeschwindigkeitskonstanten?|Arrhenius-Gleichung|Nernst-Gleichung|Henderson-Hasselbalch-Gleichung|Clausius-Clapeyron-Gleichung
x|Welche Größe ist im chemischen Gleichgewicht bei konstanter Temperatur und konstantem Druck minimal?|Gibbs-Energie|Entropie des Gesamtsystems zwingend|Temperatur|Stoffmenge aller Produkte
`);
B.pack('biology',`
e|Welches Organ ist hauptsächlich für den Gasaustausch zuständig?|Lunge|Magen|Leber|Milz
e|Was enthalten rote Blutkörperchen zum Sauerstofftransport?|Hämoglobin|Insulin|Keratin|Chlorophyll
e|Welche Struktur enthält bei menschlichen Zellen den größten Teil der DNA?|Zellkern|Ribosom|Zellmembran|Golgi-Apparat
e|Was nehmen Pflanzen hauptsächlich über die Wurzeln auf?|Wasser und Mineralstoffe|Sauerstoff ausschließlich|Zucker aus der Luft|Lichtenergie
e|Wie heißt der grüne Farbstoff in Pflanzen?|Chlorophyll|Melanin|Hämoglobin|Keratin
e|Welche Blutgefäße transportieren Blut vom Herzen weg?|Arterien|Venen|Lymphgefäße|Gallengänge
e|Wie viele Hohlräume hat das menschliche Herz, wenn Vorhöfe und Herzkammern zusammengezählt werden?|4|2|3|6
e|Was ist der Grundbaustein aller lebenden Organismen?|Zelle|Gewebe|Organ|Chromosom
m|Welche Zellorganellen stellen den größten Teil des ATP bei aerober Zellatmung her?|Mitochondrien|Ribosomen|Lysosomen|Zentriolen
m|Welche Rolle haben Ribosomen?|Proteinsynthese|DNA-Speicherung|Lipidabbau|Lichtaufnahme
m|Was ist das Produkt einer Translation?|Polypeptid|DNA-Doppelstrang|Fettsäure|Glucose
m|Wie heißt die Zellteilung, bei der der Chromosomensatz für die sexuelle Fortpflanzung halbiert wird?|Meiose|Mitose|Osmose|Transkription
m|Welche Base kommt in RNA statt Thymin vor?|Uracil|Guanin|Cytosin|Adenin
m|Welche Zellen produzieren Antikörper?|Plasmazellen|Rote Blutkörperchen|Muskelzellen|Knochenzellen
m|Wo findet beim Menschen die Aufnahme der meisten Nährstoffe statt?|Dünndarm|Mundhöhle|Speiseröhre|Dickdarm
m|Welches Hormon senkt normalerweise den Blutzucker?|Insulin|Glucagon|Adrenalin|Cortisol
m|Was ist ein Allel?|Eine Variante eines Gens|Ein ganzes Chromosomenpaar|Eine Art Proteinbindung|Eine Zellorganelle
m|Welche Struktur begrenzt Pflanzenzellen zusätzlich zur Zellmembran?|Zellwand|Zentriol|Mitochondrium|Kernkörperchen
m|Was entsteht bei der Transkription eines proteincodierenden Gens zunächst?|RNA|Protein|Glykogen|Fettsäure
m|Was beschreibt natürliche Selektion?|Unterschiedlicher Fortpflanzungserfolg erblicher Merkmale|Zielgerichtete Veränderung jedes Organismus|Zufällige Verteilung aller Gene ohne Auswirkungen|Vererbung erworbener Muskelmasse
m|Welche Struktur verbindet beim Menschen Muskeln mit Knochen?|Sehne|Arterie|Knorpel ausschließlich|Lymphknoten
m|Welche Aufgabe hat die Myelinscheide vieler Nervenzellen?|Beschleunigung der Erregungsleitung|Herstellung von roten Blutkörperchen|Abbau von Glucose im Blut|Speicherung der Erbinformation
m|Welches Organ produziert Galle?|Leber|Gallenblase|Bauchspeicheldrüse|Niere
m|Was bedeutet heterozygot für ein bestimmtes Gen?|Zwei unterschiedliche Allele|Zwei identische Allele|Keine Chromosomen|Ein zusätzliches Chromosom zwingend
m|Welche Organismen können sich durch Fotosynthese selbst mit organischen Stoffen versorgen?|Photoautotrophe Organismen|Heterotrophe Pilze ausschließlich|Viren|Alle Tiere
m|Welche Struktur transportiert Wasser in Pflanzen vor allem nach oben?|Xylem|Phloem|Stomata|Kutikula
m|Welche Funktion haben Enzyme?|Biochemische Reaktionen katalysieren|Energie aus dem Nichts erzeugen|Alle DNA-Moleküle zerstören|Immer als Hormone wirken
m|Welche Blutbestandteile sind besonders an der Gerinnung beteiligt?|Thrombozyten|Erythrozyten|Alveolen|Neuronen
m|Was ist das Ziel der DNA-Replikation?|Verdopplung der Erbinformation|Übersetzung in Aminosäuren|Abbau der Chromosomen|Austausch aller Basen
h|Was ist ein Codon?|Eine Abfolge aus drei Nukleotiden, die eine Aminosäure oder ein Stoppsignal codiert|Eine Bindung aus drei Aminosäuren|Ein ganzes Chromosom|Ein Enzym für Zellatmung
h|Welche Phase der Mitose trennt die Schwesterchromatiden?|Anaphase|Prophase|Metaphase|Telophase
h|Wie viele Chromosomen besitzt eine gewöhnliche menschliche Körperzelle?|46|23|44|48
h|Welche Moleküle bilden das Grundgerüst biologischer Membranen?|Phospholipide|Cellulosefasern|DNA-Stränge|Glykogenketten
h|Was geschieht bei der kompetitiven Enzymhemmung?|Ein Hemmstoff konkurriert mit dem Substrat um das aktive Zentrum|Das Enzym wird stets irreversibel zerstört|Die Temperatur steigt automatisch|Der Hemmstoff ersetzt ATP in allen Reaktionen
h|Wo findet der Citratzyklus in eukaryotischen Zellen hauptsächlich statt?|Mitochondrienmatrix|Zellkern|Ribosomen|Golgi-Apparat
h|Was ist genetische Drift?|Zufällige Veränderung von Allelfrequenzen|Gerichtete Anpassung jedes Individuums|Ausschließlich Genfluss zwischen Populationen|Gezielte Reparatur von DNA
h|Welche DNA-Basen paaren sich normalerweise miteinander?|A mit T und G mit C|A mit G und T mit C|A mit C und T mit G|A mit A und G mit G
h|Welche Struktur enthält in Pflanzenzellen die Photosysteme?|Thylakoidmembran|Zellwand|Vakuolenmembran|Kernhülle
x|Welches Enzym verbindet DNA-Fragmente durch Bildung von Phosphodiesterbindungen?|DNA-Ligase|Helikase|Primase|Protease
x|Welche Selektionsform begünstigt beide extremen Phänotypen gegenüber dem mittleren?|Disruptive Selektion|Stabilisierende Selektion|Gerichtete Selektion|Sexuelle Selektion ausschließlich
`);
B.pack('space',`
e|Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Erde|Mars
e|Welcher Himmelskörper ist der natürliche Satellit der Erde?|Mond|Mars|Sonne|Venus
e|Wie heißt unsere Galaxie?|Milchstraße|Andromeda|Sombrerogalaxie|Triangulumgalaxie
e|Welcher Planet besitzt besonders auffällige Ringe?|Saturn|Mars|Merkur|Venus
e|Welcher Planet wird als Roter Planet bezeichnet?|Mars|Jupiter|Uranus|Neptun
e|Wie viele Planeten hat unser Sonnensystem nach heutiger IAU-Definition?|8|9|7|10
e|Welcher Himmelskörper liefert der Erde den größten Teil des natürlichen Lichts?|Sonne|Mond|Jupiter|Venus
e|Was misst ein Lichtjahr?|Entfernung|Zeit|Geschwindigkeit|Temperatur
m|Welcher Planet besitzt die höchste durchschnittliche Oberflächentemperatur?|Venus|Merkur|Mars|Erde
m|Welcher Planet ist der massereichste im Sonnensystem?|Jupiter|Saturn|Neptun|Uranus
m|Was verursacht die Jahreszeiten auf der Erde hauptsächlich?|Neigung der Erdachse|Schwankende Helligkeit des Mondes|Täglich wechselnde Erdmasse|Abstand zwischen Erde und Mond
m|Wo liegt der Hauptasteroidengürtel?|Zwischen Mars und Jupiter|Zwischen Erde und Mars|Jenseits von Neptun|Zwischen Merkur und Venus
m|Welcher Mond gehört zum Saturn?|Titan|Europa|Phobos|Triton
m|Was ist eine Supernova?|Sehr energiereiche Explosion eines Sterns|Entstehung eines gewöhnlichen Kometenschweifs|Passage eines Planeten vor der Sonne|Sonnenaufgang auf einem anderen Planeten
m|Welche Raumsonde flog 2015 an Pluto vorbei?|New Horizons|Voyager 1|Cassini|Juno
m|Was ist ein Exoplanet?|Planet außerhalb unseres Sonnensystems|Mond eines Planeten|Stern außerhalb der Milchstraße|Komet außerhalb der Erdbahn
m|Was verursacht die sichtbare Phase des Mondes?|Geometrie von Sonne, Erde und Mond|Der Mond erzeugt unterschiedlich viel Licht|Der Erdschatten bei jeder Phase|Wolken auf dem Mond
m|Welcher Planet rotiert nahezu auf seiner Seite?|Uranus|Merkur|Mars|Jupiter
m|Was ist die Hauptenergiequelle der Sonne?|Kernfusion|Kernspaltung|Chemische Verbrennung|Radioaktiver Zerfall von Uran
m|Welche Einheit wird für die mittlere Entfernung Erde–Sonne verwendet?|Astronomische Einheit|Parsec ausschließlich|Lichtsekunde|Kilopascal
m|Was ist bei einer Sonnenfinsternis zwischen Erde und Sonne?|Mond|Mars|Jupiter|Ein Asteroid zwingend
m|Was ist ein Nebel in der Astronomie?|Wolke aus Gas und Staub|Ein Planet mit dichter Atmosphäre|Ein einzelner Stern|Ein Wolkenfeld in der Erdatmosphäre
m|Welcher Stern liegt nahe dem nördlichen Himmelspol?|Polarstern|Sirius|Beteigeuze|Wega
m|Welcher Mond ist der größte des Sonnensystems?|Ganymed|Titan|Io|Callisto
m|Welche Farbe hat die Sonne aus dem Weltraum für das menschliche Auge näherungsweise?|Weiß|Rein rot|Rein blau|Grün
m|Was bedeutet eine Umlaufbahn im Orbit?|Durch Gravitation gebundene Bahn um einen Himmelskörper|Eine Bewegung ohne jede Gravitation|Ein Stillstand im Vakuum|Eine Bewegung nur in gerader Linie
m|Welcher Planet besitzt die kürzeste Umlaufzeit um die Sonne?|Merkur|Venus|Erde|Mars
m|Woraus bestehen Kometenkerne hauptsächlich?|Eis, Staub und Gestein|Nur flüssiges Metall|Reiner Sauerstoff|Nur heißes Plasma
h|Welche Methode entdeckt Exoplaneten durch regelmäßige Helligkeitsabnahmen eines Sterns?|Transitmethode|Spektrale Linienverbreiterung allein|Mondphasenmethode|Radiometrische Datierung
h|Welche Größe beschreibt die Entfernung von einem Parsec?|Etwa 3,26 Lichtjahre|Etwa 1,5 Lichtjahre|Etwa 100 Lichtjahre|Etwa 0,1 Lichtjahr
h|Welcher Mond ist für intensive Vulkanaktivität bekannt?|Io|Europa|Titan|Phobos
h|Welcher physikalische Prozess stützt gewöhnliche Hauptreihensterne gegen den gravitativen Kollaps?|Druckgradient des heißen Gases|Zentrifugalkraft allein|Elektrische Abstoßung der Sterne untereinander|Magnetfelder ausschließlich
h|Was bleibt typischerweise nach dem Ende eines sonnenähnlichen Sterns übrig?|Weißer Zwerg|Neutronenstern zwingend|Schwarzes Loch zwingend|Ein Gasriese
h|Welche Beobachtung stützt die kosmische Expansion?|Systematische Rotverschiebung entfernter Galaxien|Gleiche Temperatur aller Sterne|Regelmäßige Mondphasen|Erdmagnetfeld
h|Welcher Zwergplanet liegt im Hauptasteroidengürtel?|Ceres|Pluto|Eris|Makemake
h|Was beschreibt die Roche-Grenze?|Abstand, bei dem Gezeitenkräfte einen durch Eigengravitation gebundenen Körper zerreißen können|Entfernung, ab der ein Stern nicht mehr sichtbar ist|Radius der Erdumlaufbahn|Mindestmasse eines Sterns
h|Welcher Planet hat eine rückläufige Eigenrotation?|Venus|Erde|Mars|Jupiter
x|Welche Grenze beschreibt die maximale Masse eines idealisierten kalten, nicht rotierenden Weißen Zwergs?|Chandrasekhar-Grenze|Schwarzschild-Radius|Eddington-Leuchtkraft|Roche-Grenze
x|Welches Element entsteht netto hauptsächlich beim Wasserstoffbrennen im Sonnenkern?|Helium|Kohlenstoff|Sauerstoff|Eisen
`);
})(globalThis.QuizBankBuilder);
