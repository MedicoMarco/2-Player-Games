(function(B){
'use strict';
B.varied('cars',`
estimate|m|Ein Auto fährt 100 km/h. Wie viele Meter legt es ungefähr in einer Sekunde zurück?|28 m|10 m|100 m|3 m
estimate|m|Wie viel Energie verbraucht ein Elektroauto auf 250 km bei einem Durchschnitt von 20 kWh/100 km?|50 kWh|20 kWh|125 kWh|500 kWh
compare|m|Welches Auto hat bei gleicher Leistung das günstigste Leistungsgewicht?|1.000 kg|1.400 kg|1.800 kg|2.200 kg
order|m|Wie lautet die übliche Abfolge im Viertakt-Ottomotor?|Ansaugen → Verdichten → Arbeiten → Ausstoßen|Ansaugen → Arbeiten → Verdichten → Ausstoßen|Verdichten → Ausstoßen → Ansaugen → Arbeiten|Arbeiten → Ansaugen → Ausstoßen → Verdichten
match|m|Welche Marke und welches Modell passen zusammen?|McLaren – P1|Ferrari – Chiron|Pagani – Regera|Porsche – Huayra
odd|m|Welcher Bestandteil gehört nicht zur Radaufhängung?|Einspritzdüse|Stoßdämpfer|Querlenker|Schraubenfeder
scenario|m|Ein Elektroauto fährt einen langen Berg hinunter und gewinnt Energie zurück. Welches Prinzip wird genutzt?|Rekuperation|Turboaufladung|Katalyse|Kupplungsschlupf
deduce|h|Zwei Autos mit gleicher Masse fahren 50 beziehungsweise 100 km/h. Welches Verhältnis haben ihre kinetischen Energien?|1 : 4|1 : 2|1 : 8|1 : 1
statement|h|Welche Aussage über aerodynamischen Abtrieb stimmt?|Er kann die Normalkraft an den Reifen erhöhen|Er reduziert die Fahrzeugmasse auf null|Er wirkt immer unabhängig von der Geschwindigkeit|Er entsteht nur an stehenden Autos
estimate|m|Wie groß ist die Leistung von 100 kW ungefähr in metrischen PS?|136 PS|74 PS|1.360 PS|13,6 PS
compare|h|Welches Fahrzeugmodell erschien zuerst?|Ferrari F40|Porsche Carrera GT|Bugatti Veyron|McLaren P1
scenario|h|In einer Kurve folgen äußere Räder einem größeren Kreis als innere. Welches Bauteil ermöglicht passende Drehzahlunterschiede?|Differential|Turbolader|Kühler|Katalysator
`);
B.varied('sport',`
estimate|e|Wie weit ist ein Halbmarathon ungefähr?|21 km|10 km|32 km|42 km
estimate|m|Wie schnell läuft jemand im Durchschnitt bei 100 m in 10 s?|36 km/h|10 km/h|18 km/h|72 km/h
compare|e|Welcher Lauf ist am längsten?|Marathon|10.000 m|Halbmarathon|5.000 m
order|m|Welche Reihenfolge gilt beim klassischen Triathlon?|Schwimmen → Radfahren → Laufen|Laufen → Schwimmen → Radfahren|Radfahren → Laufen → Schwimmen|Schwimmen → Laufen → Radfahren
match|m|Welche Sportart und welcher Begriff passen zusammen?|Golf – Eagle|Tennis – Touchdown|Basketball – Abseitslinie|Eishockey – Birdie
odd|m|Welche Sportart verwendet normalerweise keinen Ball?|Judo|Handball|Volleyball|Basketball
scenario|m|Im Tennis steht es 40:40. Ein Spieler gewinnt den nächsten Punkt. Wie heißt sein Zwischenstand?|Vorteil|Satzgewinn zwingend|30:40|Tie-Break
deduce|h|Eine Basketballmannschaft trifft 7 Zweier, 4 Dreier und 5 Freiwürfe. Wie viele Punkte sind das?|31|27|33|35
statement|h|Welche Aussage über einen gültigen regulären Volleyballsatz außer dem Entscheidungssatz stimmt?|Zum Sieg sind mindestens zwei Punkte Vorsprung nötig|Bei 24:24 gewinnt stets der nächste Punkt|Ein Satz endet immer bei exakt 25 Punkten|Jeder Satz beginnt bei 10:10
estimate|m|Wie viele Runden auf einer 400-m-Bahn entsprechen 10.000 m?|25|10|40|100
compare|h|Welche Kugel hat im Snooker den höchsten regulären Punktwert?|Schwarz|Blau|Rosa|Braun
scenario|m|Ein Schachspieler hat keinen legalen Zug, steht aber nicht im Schach. Wie endet die Partie?|Remis durch Patt|Sieg durch Schachmatt|Sieg des Spielers mit mehr Material|Die Partie muss neu beginnen
`);
B.varied('animals',`
estimate|m|Wie lange trägt eine Afrikanische Elefantenkuh ihr Junges ungefähr?|22 Monate|6 Monate|12 Monate|36 Monate
estimate|m|Wie lang kann ein ausgewachsener Blauwal ungefähr werden?|25 bis 30 m|2 bis 3 m|100 bis 120 m|1 bis 2 m
compare|e|Welches Tier ist normalerweise am schwersten?|Afrikanischer Elefant|Gepard|Rothirsch|Kaiser­pinguin
order|m|Welche Abfolge beschreibt die vollständige Metamorphose eines Schmetterlings?|Ei → Raupe → Puppe → Falter|Ei → Puppe → Raupe → Falter|Raupe → Falter → Ei → Puppe|Puppe → Ei → Falter → Raupe
match|m|Welches Tier und welches Merkmal passen zusammen?|Känguru – Beuteltier|Delfin – Kiemenatmung|Pinguin – Säugetier|Krake – Wirbelsäule
odd|m|Welches Tier gehört nicht zu den Insekten?|Zecke|Libelle|Ameise|Käfer
scenario|m|Ein Tier orientiert sich nachts mit reflektierten Ultraschallrufen. Welches Tier ist gemeint?|Fledermaus|Eichhörnchen|Flamingo|Koala
deduce|m|Ein Tier hat sechs Beine, einen dreigeteilten Körper und zwei Fühler. Zu welcher Gruppe gehört es wahrscheinlich?|Insekten|Spinnentiere|Säugetiere|Amphibien
statement|h|Welche Aussage über Haie stimmt?|Viele Arten besitzen ein Skelett aus Knorpel|Alle Arten sind Säugetiere|Alle leben ausschließlich in Flüssen|Haie haben keine Sinnesorgane
estimate|m|Wie viele Beine haben fünf ausgewachsene Ameisen zusammen?|30|20|40|50
compare|h|Welches Tier ist näher mit dem Flusspferd verwandt als die anderen genannten?|Delfin|Pferd|Nashorn|Elefant
scenario|h|Ein im Wasser lebendes Tier muss regelmäßig an die Oberfläche zum Atmen. Welches passt dazu?|Schweinswal|Forelle|Karpfen|Dorsch
`);
B.varied('nature',`
estimate|m|Wie viel Prozent der Erdoberfläche sind ungefähr mit Wasser bedeckt?|71 %|31 %|51 %|91 %
estimate|m|Wie viel Prozent des Wassers auf der Erde sind ungefähr Süßwasser?|2,5 %|25 %|50 %|75 %
compare|m|Welche Oberfläche reflektiert normalerweise am meisten einfallendes Sonnenlicht?|Frischer Schnee|Feuchte Erde|Asphalt|Dunkles Meer
order|m|Welche Abfolge passt zum Wasserkreislauf?|Verdunstung → Kondensation → Niederschlag → Abfluss|Kondensation → Verdunstung → Abfluss → Niederschlag|Abfluss → Niederschlag → Verdunstung → Kondensation|Niederschlag → Kondensation → Abfluss → Verdunstung
match|m|Welche Landschaft und Vegetation passen typisch zusammen?|Savanne – Grasland mit vereinzelten Bäumen|Tundra – tropische Palmenwälder|Wüste – geschlossene Regenwälder|Taiga – Korallenriffe
odd|e|Welche Energiequelle ist im üblichen Sinn nicht erneuerbar?|Braunkohle|Wind|Sonne|Wasserkraft
scenario|m|An einem Hang wird die Vegetation entfernt. Welcher Prozess kann bei starkem Regen verstärkt auftreten?|Bodenerosion|Vulkanismus|Entstehung von Permafrost|Magnetische Umpolung
deduce|m|Ein Teich erhält dauerhaft zu viele Nährstoffe. Welche Folge ist möglich?|Starkes Algenwachstum|Völliges Verschwinden aller Mineralstoffe|Entstehung von Gletschereis|Dauerhafte Zunahme von Meeressalz
statement|h|Welche Aussage über die globale Erwärmung stimmt?|Treibhausgase beeinflussen die Abgabe von Wärmestrahlung ins All|CO₂ verhindert vollständig das Einfallen von Sonnenlicht|Der natürliche Treibhauseffekt existiert nur seit 1900|Wetter und Klima sind identisch
estimate|m|Wie dick ist die Troposphäre über der Erde ungefähr, je nach Breitengrad?|8 bis 18 km|80 bis 180 m|800 bis 1.800 km|8.000 bis 18.000 km
compare|h|Welche Landschaft speichert typischerweise besonders viel organischen Kohlenstoff in wassergesättigtem Boden?|Torfmoor|Kiesstrand|Felswüste|Sanddüne
scenario|h|Ein Gebiet wird nach einem Vulkanausbruch auf neuem Gestein allmählich besiedelt. Welcher Vorgang ist das?|Primäre Sukzession|Eutrophierung|Kernspaltung|Biomagnifikation
`);
B.varied('music',`
estimate|m|Wie viele Schläge erfolgen bei 120 BPM in einer halben Minute?|60|30|120|240
estimate|m|Wie viele Sekunden dauert ein Viervierteltakt bei 60 Viertelnoten pro Minute?|4|1|2|8
compare|e|Welches Instrument hat normalerweise die meisten Saiten?|Konzertflügel|Violine|Viola|Kontrabass
order|m|Ordne die Notenwerte von kurz nach lang.|Sechzehntel → Achtel → Viertel → Halbe|Halbe → Viertel → Achtel → Sechzehntel|Achtel → Sechzehntel → Halbe → Viertel|Viertel → Halbe → Sechzehntel → Achtel
match|m|Welche Bezeichnung und Bedeutung passen zusammen?|Piano – leise|Forte – langsam|Allegro – sehr leise|Adagio – sehr schnell
odd|m|Welches Instrument gehört nicht zu den Holzblasinstrumenten?|Tuba|Fagott|Oboe|Klarinette
scenario|m|In einer Partitur steht, dass die Lautstärke allmählich sinken soll. Welcher Begriff passt?|Decrescendo|Crescendo|Accelerando|Staccato
deduce|h|Ein Ton schwingt mit 440 Hz, ein anderer mit 880 Hz. Welches Intervall liegt dazwischen?|Oktave|Quinte|Terz|Quarte
statement|h|Welche Aussage über den Violinschlüssel stimmt?|Er legt das g der eingestrichenen Oktave auf der zweiten Notenlinie von unten fest|Er zeigt immer die Lautstärke an|Er steht ausschließlich in Schlagzeugnoten|Er legt die Tonart verbindlich fest
estimate|m|Wie viele Viertelnoten passen in zwölf 4/4-Takte?|48|12|24|60
compare|h|Welches Intervall ist am größten?|Oktave|Quinte|Quarte|Große Terz
scenario|m|Vier Musiker spielen ein Stück, in dem jeder eine eigene Stimme hat. Wie heißt diese Besetzung?|Quartett|Quintett|Trio|Duett
`);
B.varied('film',`
estimate|m|Ein Film läuft 2 Stunden und 15 Minuten. Wie viele Minuten sind das?|135|115|125|150
estimate|m|Ein Film enthält 24 Einzelbilder pro Sekunde. Wie viele sind es in 10 Sekunden?|240|24|120|2.400
compare|m|Welcher dieser Filme erschien zuerst?|Der König der Löwen (1994)|Toy Story (1995)|Findet Nemo (2003)|Ratatouille (2007)
order|m|Ordne die typischen Produktionsphasen eines Films.|Vorproduktion → Dreh → Postproduktion → Veröffentlichung|Dreh → Veröffentlichung → Vorproduktion → Postproduktion|Postproduktion → Vorproduktion → Veröffentlichung → Dreh|Veröffentlichung → Postproduktion → Dreh → Vorproduktion
match|m|Welche Filmfigur und welche Filmreihe passen zusammen?|Gandalf – Der Herr der Ringe|Luke Skywalker – Harry Potter|Shrek – Toy Story|Indiana Jones – Matrix
odd|m|Welches Werk gehört nicht zu den Pixar-Animationsfilmen?|Chihiros Reise ins Zauberland|Oben|Cars|WALL·E
scenario|m|Eine Serie erzählt in einer neuen Staffel Ereignisse vor der ersten Staffel. Was bezeichnet dieses Prinzip?|Prequel|Sequel|Cameo|Abspann
deduce|m|Ein Film dauert ohne Abspann 90 Minuten und ist in drei gleich lange Akte geteilt. Wie lang ist jeder Akt?|30 Minuten|20 Minuten|45 Minuten|60 Minuten
statement|h|Welche Aussage über den Schnitt eines Films stimmt?|Er kann Handlung und zeitlichen Ablauf verändern, ohne neue Aufnahmen zu drehen|Er verändert ausschließlich die Lautstärke|Er geschieht immer vor dem Dreh|Er ist identisch mit der Kamerabrennweite
compare|h|Welcher Regisseur ist mit der Filmtrilogie Der Herr der Ringe verbunden?|Peter Jackson|Christopher Nolan|James Cameron|Robert Zemeckis
scenario|h|Eine Einstellung zeigt die Reaktion einer Figur auf ein Ereignis außerhalb des Bildes. Was ist sie am ehesten?|Reaktionseinstellung|Abspann|Storyboard|Titelkarte
match|h|Welche Filmtechnik und ihr Zweck passen zusammen?|Green Screen – Austausch des Hintergrunds|Zeitlupe – Beschleunigung der dargestellten Bewegung|Nahaufnahme – Darstellung ganzer Landschaften aus großer Distanz|Abblende – Erzeugung räumlicher Tonkanäle
`);
B.varied('gaming',`
estimate|m|Wie lange dauert ein einzelner Frame bei 60 FPS ungefähr?|16,7 ms|60 ms|6 ms|167 ms
estimate|m|Ein Spiel benötigt 4 GB Speicher pro Stunde Videoaufzeichnung. Wie viel braucht eine 15-minütige Aufnahme?|1 GB|250 MB|2 GB|16 GB
compare|m|Welche Bildrate hat die geringste Zeit pro Frame?|144 FPS|60 FPS|30 FPS|24 FPS
order|m|Welche Reihenfolge beschreibt üblicherweise die Verarbeitung einer Spielereingabe?|Eingabe → Simulation → Rendering → Bildausgabe|Rendering → Bildausgabe → Eingabe → Simulation|Bildausgabe → Simulation → Rendering → Eingabe|Simulation → Eingabe → Bildausgabe → Rendering
match|m|Welches Spiel und welches typische Spielelement passen zusammen?|Portal – Portalkanone|Minecraft – blaue Rennlinie als Kernmechanik|Tetris – Landwirtschaft|Rocket League – Schachbrett
odd|m|Welcher Begriff ist kein Grafikverfahren?|Matchmaking|Anti-Aliasing|Raytracing|Texture Filtering
scenario|m|Ein Spieler steuert eine Figur, die nach einem Tastendruck erst verspätet reagiert. Welche Größe beschreibt das?|Eingabelatenz|Texturauflösung|Farbtiefe|Speicherkapazität
deduce|h|Eine Simulation aktualisiert sich mit 60 Ticks pro Sekunde. Wie viele Updates finden in 5 Sekunden statt?|300|60|120|600
statement|h|Welche Aussage über Einzelspieler-Spielstände stimmt allgemein?|Sie können Zustandsdaten speichern, damit ein Spiel später fortgesetzt werden kann|Sie müssen immer alle Grafiken kopieren|Sie sind grundsätzlich nicht auf anderen Geräten nutzbar|Sie speichern ausschließlich Bildschirmfotos
compare|m|Welches Spiel ist ein klassischer Städtebausimulator?|Cities: Skylines|Celeste|Portal|Geometry Dash
scenario|h|Eine Spielfigur bleibt an einer unsichtbaren Kante hängen. Welcher Teil der Spielengine ist zuerst zu prüfen?|Kollisionserkennung|Lautstärkemischer|Übersetzung der Menüs|Mauszeigergrafik
match|h|Welche Entwicklungstechnik und Anwendung passen zusammen?|LOD – weniger Modelldetails in großer Entfernung|VSync – KI-Wegfindung|NavMesh – Kompression von Musik|Bloom – Dateisystemprüfung
`);
B.varied('art',`
estimate|m|Ein Gemälde misst 80 cm × 120 cm. Wie groß ist seine Fläche ungefähr?|0,96 m²|9,6 m²|96 m²|0,096 m²
estimate|m|Wie viele Jahre lagen ungefähr zwischen dem Beginn des Bauhauses 1919 und seiner Schließung 1933?|14|4|24|34
compare|m|Welches dieser Werke entstand zuerst?|Mona Lisa|Sternennacht|Guernica|Der Schrei
order|h|Ordne die Kunstepochen nach ihrem ungefähren Beginn.|Romanik → Gotik → Renaissance → Barock|Gotik → Barock → Romanik → Renaissance|Renaissance → Romanik → Gotik → Barock|Barock → Renaissance → Gotik → Romanik
match|m|Welcher Künstler und welches Werk passen zusammen?|Edvard Munch – Der Schrei|Vincent van Gogh – Guernica|Claude Monet – Mona Lisa|Leonardo da Vinci – Sternennacht
odd|m|Wer gehört nicht zu den Malern dieser Auswahl?|William Shakespeare|Claude Monet|Pablo Picasso|Frida Kahlo
scenario|m|Ein Künstler schneidet verschiedene Bilder aus Zeitschriften aus und klebt sie zu einem neuen Bild zusammen. Welche Technik nutzt er?|Collage|Fresko|Aquarell|Marmorbildhauerei
deduce|m|Eine quadratische Bildfläche ist in vier gleich große Quadrate geteilt. Wie viel Prozent nimmt eines davon ein?|25 %|20 %|50 %|75 %
statement|h|Welche Aussage zur Zentralperspektive stimmt?|Parallele Linien in Tiefenrichtung laufen im Bild auf einen Fluchtpunkt zu|Sie verbietet die Verwendung von Farben|Sie zeigt alle Gegenstände gleich groß|Sie ist ausschließlich in Skulpturen möglich
compare|h|Welches Werk ist eine Skulptur statt eines Gemäldes?|Der Denker|Die Nachtwache|Das Mädchen mit dem Perlenohrring|Die Seerosen
scenario|h|Ein Maler arbeitet mit starken Helligkeitskontrasten, um räumliche Tiefe zu erzeugen. Welches Konzept passt?|Chiaroscuro|Typografie|Point-of-Sale|Staccato
match|h|Welche Architekturepoche und welches Merkmal passen zusammen?|Gotik – Spitzbogen und Rippengewölbe|Romanik – typische Stahl-Glas-Hochhäuser|Barock – ausschließlich schmucklose Betonfassaden|Bauhaus – ausschließlich mittelalterliche Burgen
`);
})(globalThis.QuizBankBuilder);
