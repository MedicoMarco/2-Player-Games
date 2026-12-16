(function(B){
'use strict';
B.pack('food',`
e|Welche Frucht ist die Hauptzutat von Guacamole?|Avocado|Mango|Papaya|Kiwi
e|Aus welchem Getreide wird gewöhnlicher Hartweizengrieß gewonnen?|Weizen|Roggen|Gerste|Hafer
e|Welche Zutat lässt einen Hefeteig aufgehen?|Hefe|Salz|Öl|Essig
e|Welches Gemüse ist die Hauptzutat von Sauerkraut?|Weißkohl|Spinat|Brokkoli|Sellerie
e|Was ist Tofu hauptsächlich?|Ein Produkt aus Sojabohnen|Ein Produkt aus Kuhmilch|Ein Weizenprodukt|Ein Kartoffelprodukt
e|Welche Frucht liefert Rosinen?|Weintrauben|Pflaumen|Aprikosen|Kirschen
e|Aus welcher Pflanze wird gewöhnlicher schwarzer Tee hergestellt?|Teepflanze|Pfefferminze|Kamille|Rooibos
e|Welche Zutat liefert Schokolade ihren charakteristischen Geschmack?|Kakao|Vanille ausschließlich|Zimt|Kokos
m|Aus welchem Land stammt die Pizza in ihrer modernen klassischen Form?|Italien|Frankreich|Griechenland|Spanien
m|Welche Hülsenfrucht ist die Hauptzutat von klassischem Hummus?|Kichererbse|Linse|Erbse|Kidneybohne
m|Was bezeichnet al dente bei Pasta?|Bissfest|Vollständig roh|Sehr weich gekocht|Kalt serviert
m|Welche Zutat bildet die Basis von traditionellem Pesto alla genovese?|Basilikum|Petersilie|Rucola|Spinat
m|Welches Gewürz besteht aus den getrockneten Narben einer Krokusart?|Safran|Kurkuma|Kardamom|Muskat
m|Woraus wird traditioneller Marzipan hergestellt?|Mandeln und Zucker|Walnüsse und Salz|Haselnüsse und Mehl|Erdnüsse und Milch
m|Welche Milch wird traditionell zur Herstellung von Roquefort verwendet?|Schafsmilch|Kuhmilch|Ziegenmilch|Büffelmilch
m|Welcher Gärungsprozess säuert traditionelles Sauerkraut an?|Milchsäuregärung|Fotosynthese|Karamellisierung|Maillard-Reaktion
m|Welche Pflanze liefert die Schote, aus der Vanille gewonnen wird?|Orchidee|Krokus|Rosengewächs|Liliengewächs
m|Welche Substanz macht Chilischoten scharf?|Capsaicin|Menthol|Pektin|Chlorophyll
m|Woraus besteht klassischer Reisessig als Ausgangsmaterial?|Reis|Kartoffeln|Trauben|Äpfeln
m|Welche Reissorte wird häufig für Risotto genutzt?|Arborio|Basmati|Jasminreis|Wildreis
m|Welche Zutat ist entscheidend für die typische Struktur von Meringue?|Eiweiß|Eigelb|Kakaobutter|Maisöl
m|Was bezeichnet Blanchieren?|Kurz erhitzen und häufig anschließend kalt abschrecken|Über Stunden einfrieren|Roh marinieren|Nur trocknen
m|Welcher Käse wird traditionell für griechischen Feta verwendet?|Schafsmilchkäse, gegebenenfalls mit Ziegenmilch|Reiner Kuhmilchkäse|Büffelmozzarella|Hartkäse aus Pferdemilch
m|Welches Land ist besonders mit der Speise Bibimbap verbunden?|Korea|Japan|Thailand|Vietnam
m|Welche Zutat ist typisch für traditionelles Tahini?|Sesamsamen|Sonnenblumenkerne|Mandeln|Leinsamen
m|Was bezeichnet eine Emulsion in Lebensmitteln?|Feine Mischung normalerweise nicht mischbarer Flüssigkeiten|Vollständig trockene Gewürzmischung|Nur feste Kristalle|Ausschließlich eine klare Salzlösung
m|Aus welcher Wurzel wird Tapiokastärke gewonnen?|Maniok|Pastinake|Rote Bete|Ingwer
h|Welches Verfahren sorgt beim Brotbacken unter anderem für die braune Kruste?|Maillard-Reaktion|Osmose allein|Gefriertrocknung|Sublimation
h|Welche Proteinfraktion ist für die elastische Struktur von Weizenteig besonders wichtig?|Gluten|Kasein|Kollagen|Albumin ausschließlich
h|Was unterscheidet Karamellisierung von der Maillard-Reaktion?|Karamellisierung betrifft Zucker ohne notwendige Aminoverbindungen|Karamellisierung benötigt immer Eiweiß|Maillard-Reaktion betrifft nur Wasser|Beide benötigen zwingend Licht
h|Welcher Stoff dient in Marmeladen häufig als Geliermittel?|Pektin|Cellulosepulver ausschließlich|Koffein|Chlorophyll
h|Welche Kochtechnik verwendet kontrolliert temperiertes Wasser und einen verschlossenen Beutel?|Sous-vide|Flambieren|Frittieren|Gratinieren
h|Woraus wird klassisches Tempeh hergestellt?|Fermentierte Sojabohnen|Getrockneter Fisch|Fermentierter Weizen ausschließlich|Kuhmilch
h|Was ist Ghee?|Geklärtes Butterfett|Getrocknete Hefe|Eine Reissorte|Ein Fruchtpüree
h|Welcher Bestandteil des Eigelbs wirkt in Mayonnaise als Emulgator?|Lecithin|Saccharose|Stärke|Cellulose
h|Welche Eigenschaft beschreibt Umami?|Herzhafter Geschmack|Scharfer Reiz|Kalter Temperatureindruck|Saurer Geschmack ausschließlich
x|Welcher Zucker wird bei der üblichen Milchsäuregärung in Joghurt besonders umgesetzt?|Lactose|Cellulose|Glykogen|Chitin
x|Welche Reaktion verknüpft reduzierende Zucker und Aminoverbindungen beim Bräunen von Lebensmitteln?|Maillard-Reaktion|Veresterung ausschließlich|Hydrierung|Verseifung
`);
B.pack('language',`
e|Welches Wort ist ein Verb?|laufen|schnell|Tisch|blau
e|Welcher Artikel gehört zum Wort Haus im Nominativ Singular?|das|der|die|den
e|Welches Satzzeichen steht am Ende einer direkten Frage?|Fragezeichen|Semikolon|Doppelpunkt|Komma
e|Was ist der Plural von Buch?|Bücher|Buche|Bucher|Buches
e|Welches Wort bedeutet im Englischen Haus?|house|horse|mouse|homework
e|Welche Wortart bezeichnet gewöhnlich eine Eigenschaft?|Adjektiv|Artikel|Präposition|Konjunktion
e|Was ist ein Synonym für beginnen?|anfangen|aufhören|verlassen|vergessen
e|Was ist das Gegenteil von laut?|leise|hell|hoch|breit
m|Welche Zeitform hat der Satz Ich ging nach Hause?|Präteritum|Perfekt|Plusquamperfekt|Futur I
m|Welcher Kasus steht in Ich helfe dem Kind bei dem Ausdruck dem Kind?|Dativ|Nominativ|Akkusativ|Genitiv
m|Welche Schreibweise ist korrekt?|Rhythmus|Rythmus|Rhytmus|Ryth­mus
m|Was bezeichnet eine Metapher?|Bildliche Übertragung einer Bedeutung|Direkte Wiederholung eines Wortes zwingend|Wörtliche Quellenangabe|Eine reine Silbenzählung
m|Was bedeutet das englische Wort eventually meistens?|Schließlich|Eventuell|Sofort|Selten
m|Welche Wortart ist obwohl?|Konjunktion|Adjektiv|Substantiv|Artikel
m|Welches Wort ist ein Antonym zu großzügig?|Geizig|Freigebig|Spendabel|Liberal
m|Wie heißt der französische Ausdruck für danke?|Merci|Bonjour|Pardon|Salut
m|Welche Sprache gehört zur romanischen Sprachfamilie?|Portugiesisch|Finnisch|Ungarisch|Polnisch
m|Welche Schreibweise ist richtig?|parallel|paralell|parralel|paralel
m|Was bedeutet eine Alliteration?|Wörter mit gleichem Anfangslaut|Wörter mit entgegengesetztem Sinn|Eine reine Wiederholung des Satzendes|Ein absichtlich fehlendes Verb
m|Welche Zeitform hat Ich hatte gegessen?|Plusquamperfekt|Präsens|Perfekt|Futur II
m|Welche Sprache verwendet das kyrillische Alphabet?|Russisch|Italienisch|Ungarisch|Spanisch
m|Welche Form ist ein Konjunktiv II?|Ich wäre|Ich bin|Ich war|Ich werde
m|Was ist ein Homonym?|Wort mit gleicher Form und mehreren Bedeutungen|Wort ohne jede Bedeutung|Wort aus zwei Sprachen gleichzeitig|Ein Wort mit besonders vielen Buchstaben
m|Was bedeutet das lateinische Wort aqua?|Wasser|Feuer|Erde|Luft
m|Welche Wortart ist zwischen?|Präposition|Verb|Artikel|Interjektion
m|Was ist ein Palindrom?|Zeichenfolge, die vorwärts und rückwärts gleich gelesen werden kann|Ein Satz ohne Vokale|Ein Wort mit genau sechs Buchstaben|Eine Wortfolge ohne Wiederholungen
m|Was bezeichnet ein Oxymoron?|Verbindung scheinbar widersprüchlicher Begriffe|Wiederholung einer Silbe|Wörtliche Übersetzung|Eine Aufzählung ohne Konjunktion
h|Welches Satzglied ist in Der Hund jagt den Ball die Wortgruppe den Ball?|Akkusativobjekt|Subjekt|Prädikat|Dativobjekt
h|Welche rhetorische Figur bezeichnet eine bewusste Übertreibung?|Hyperbel|Litotes|Anapher|Ellipse
h|Welches Wort ist ein Lehnwort aus dem Französischen?|Büro|Wald|Wasser|Brot
h|Was bezeichnet ein Phonem?|Kleinste bedeutungsunterscheidende Lauteinheit|Kleinste vollständige Geschichte|Eine Folge aus fünf Wörtern|Ein Satzzeichen
h|Welches Beispiel enthält eine Anapher?|Ich will lernen, ich will verstehen.|Der Wind flüstert.|Ein Meer aus Tränen.|Bittere Süße.
h|Welche Sprachfamilie umfasst Deutsch und Englisch?|Indogermanisch|Uralisch|Afroasiatisch|Sinotibetisch
h|Was ist ein Neologismus?|Eine sprachliche Neubildung|Ein ausgestorbenes Alphabet|Ein Rechtschreibfehler zwingend|Eine alte Handschrift
h|Was bezeichnet der Komparativ?|Die erste Steigerungsstufe eines Adjektivs|Die Grundform eines Verbs|Die höchste Steigerungsstufe|Ein Nomen im Plural
h|Welcher Begriff bezeichnet die Herkunft und Geschichte eines Wortes?|Etymologie|Syntax|Prosodie|Orthografie
x|Welche rhetorische Figur liegt bei Nicht schlecht im Sinne von sehr gut vor?|Litotes|Hyperbel|Chiasmus|Onomatopoesie
x|Was bezeichnet ein Morphem?|Kleinste bedeutungstragende sprachliche Einheit|Kleinste unterscheidbare Lautklasse zwingend|Eine einzelne Silbe immer|Ein vollständiger Satz
`);
B.pack('economy',`
e|Was ist der Erlös aus dem Verkauf eines Produkts vor Abzug der Kosten?|Umsatz|Gewinn|Schulden|Eigenkapital
e|Was bedeutet Sparen im einfachsten Sinn?|Einen Teil des Einkommens nicht ausgeben|Mehr ausgeben als einnehmen|Geld verschenken|Jeden Preis erhöhen
e|Welche Währung wird in Deutschland verwendet?|Euro|Franken|Dollar|Pfund
e|Was bezeichnet ein Rabatt?|Preisnachlass|Steuerzuschlag|Mahngebühr|Kreditzins
e|Wie heißt das Geld, das ein Arbeitnehmer für seine Arbeit erhält?|Lohn|Miete|Dividende zwingend|Pfand
e|Was ist ein Unternehmen?|Organisation, die wirtschaftliche Leistungen erbringt|Eine bestimmte Münze|Ein staatlicher Feiertag|Ein einzelner Kaufbeleg
e|Was bedeutet Import?|Waren oder Dienstleistungen aus dem Ausland beziehen|Waren ins Ausland verkaufen|Waren ausschließlich lagern|Löhne auszahlen
e|Was zeigt eine Quittung typischerweise?|Dass eine Zahlung erhalten wurde|Dass ein Produkt immer kostenlos ist|Die Inflationsrate|Den Wechselkurs einer Währung
m|Wie ändert sich die Kaufkraft bei 5 % Inflation und unverändertem Einkommen ungefähr?|Sie sinkt um 4,8 %|Sie steigt um 5 %|Sie bleibt gleich|Sie sinkt um 10 %
m|Was beschreibt das Bruttoinlandsprodukt?|Wert im Inland produzierter Endprodukte und Dienstleistungen in einem Zeitraum|Gesamtes Vermögen aller Einwohner|Nur alle Exporte|Nur alle Steuereinnahmen
m|Was ist der Gewinn eines Unternehmens vereinfacht?|Erlöse minus Kosten|Umsatz plus Kosten|Nur die Lohnkosten|Nur der Warenbestand
m|Was bezeichnet ein Monopol?|Ein Markt mit einem einzigen Anbieter|Ein Markt ohne Nachfrage|Ein Markt mit vielen gleich großen Anbietern|Ein Markt mit genau zwei Käufern
m|Was bedeutet Diversifikation wirtschaftlich allgemein?|Verteilung von Risiken auf verschiedene Bereiche|Konzentration auf einen einzigen Bereich|Verzicht auf jede Planung|Einheitlicher Verkaufspreis
m|Wofür steht der Begriff Deflation?|Anhaltender Rückgang des allgemeinen Preisniveaus|Anstieg des allgemeinen Preisniveaus|Einmalige Rabattaktion|Zunahme der Beschäftigung zwingend
m|Was ist ein Opportunitätskosten-Beispiel?|Entgangener Nutzen der besten nicht gewählten Alternative|Der bereits gezahlte Preis unabhängig von Entscheidungen|Eine gesetzliche Steuer|Eine kostenlose Zusatzleistung
m|Was beschreibt eine Bilanz?|Vermögen und Kapital zu einem Stichtag|Nur Einnahmen einer Woche|Nur die Anzahl der Mitarbeiter|Ausschließlich die Verkaufspreise
m|Was bezeichnet ein Oligopol?|Markt mit wenigen Anbietern|Markt mit einem einzigen Anbieter|Markt ohne Anbieter|Markt mit unendlich vielen Käufern
m|Was ist eine Fixkostengröße in der kurzfristigen Betrachtung?|Miete einer Produktionshalle|Materialverbrauch pro Stück|Verpackungskosten pro Stück|Versandkosten je Bestellung
m|Welche Institution ist im Euroraum für die Geldpolitik zentral zuständig?|Europäische Zentralbank|Europäisches Parlament allein|Europäischer Gerichtshof|Welthandelsorganisation
m|Was bezeichnet der Nominalzins?|Zinssatz ohne Berücksichtigung der Preisentwicklung|Zinssatz nach vollständiger Inflationsbereinigung|Einmaliger Warenrabatt|Eine Verbrauchsteuer
m|Was bedeutet Liquidität bei Unternehmen?|Fähigkeit, fällige Zahlungen zu leisten|Anzahl der Produkte|Menge des Gebäudebestands|Verhältnis von Preis und Gewicht
m|Was sind variable Kosten?|Kosten, die sich mit der Produktionsmenge ändern|Kosten, die immer unverändert bleiben|Kosten ohne Geldwert|Ausschließlich langfristige Kredite
m|Was geschieht bei steigender Nachfrage und konstantem Angebot im einfachen Marktmodell tendenziell?|Der Gleichgewichtspreis steigt|Der Preis sinkt zwingend|Die Nachfrage verschwindet|Das Angebot wird automatisch null
m|Was ist eine Dividende?|Ausschüttung eines Unternehmens an seine Anteilseigner|Gebühr für eine Überweisung|Fest vereinbarte Miete|Steuer auf einen Kauf ausschließlich
m|Was beschreibt ein Wechselkurs?|Preis einer Währung in Einheiten einer anderen Währung|Zinssatz einer Bank zwingend|Anzahl der Münzen im Umlauf|Verhältnis von Einkommen und Miete
m|Was bedeutet Zinseszins mathematisch?|Auch bereits gutgeschriebene Zinsen werden verzinst|Zinsen werden nie gutgeschrieben|Der Kapitalbetrag halbiert sich jährlich|Jedes Jahr gilt ein fester Abzug
m|Was bezeichnet Produktivität?|Verhältnis von Leistungsergebnis zu eingesetzten Mitteln|Anzahl der Feiertage|Gesamte Inflationsrate|Preis einer einzelnen Ware
h|Was ist der Break-even-Point?|Erlöse decken die gesamten Kosten|Kosten betragen exakt null|Das Unternehmen hat keinen Umsatz|Der Marktanteil beträgt 50 %
h|Was zeigt die Preiselastizität der Nachfrage?|Prozentuale Mengenreaktion auf eine prozentuale Preisänderung|Absolute Anzahl aller Waren|Höhe der Umsatzsteuer|Gesamte Produktionszeit
h|Was unterscheidet reales vom nominalen BIP?|Reales BIP ist um Preisänderungen bereinigt|Reales BIP enthält nur Importe|Nominales BIP ist immer kleiner|Reales BIP wird ausschließlich in Kilogramm gemessen
h|Was ist eine externe negative Wirkung in der Volkswirtschaft?|Kosten für Dritte, die im Marktpreis nicht vollständig berücksichtigt werden|Jede innerbetriebliche Lohnzahlung|Eine private Ersparnis|Ein garantierter Gewinn
h|Wie groß ist die Bruttomarge bei 100 € Erlös und 60 € direkten Herstellungskosten?|40 %|60 %|66,7 %|20 %
h|Was beschreibt der komparative Vorteil?|Niedrigere relative Opportunitätskosten|Immer höhere absolute Produktionsmenge|Höherer Preis unabhängig von Kosten|Vollständiger Verzicht auf Handel
h|Was bezeichnet eine Rezession?|Phase rückläufiger gesamtwirtschaftlicher Aktivität|Dauerhaft unveränderte Preise|Starke Expansion immer|Ausschließlich einen Börsenfeiertag
h|Was bedeutet progressive Besteuerung?|Steuersatz steigt mit zunehmender Bemessungsgrundlage|Steuersatz sinkt bei jeder Erhöhung|Jeder zahlt exakt den gleichen Geldbetrag|Es gibt keine Steuerbemessungsgrundlage
h|Wofür steht EBITDA im Kern?|Ergebnis vor Zinsen, Steuern und Abschreibungen|Umsatz nach allen Steuern|Eigenkapital geteilt durch Schulden|Betriebsvermögen minus Lagerbestand
x|Was beschreibt der Gini-Koeffizient üblicherweise?|Ungleichheit einer Verteilung|Durchschnittliches Preisniveau|Nominale Geldmenge|Anteil der Exporte am BIP
x|Welche Kosten sind Sunk Costs?|Bereits angefallene, nicht rückgängig zu machende Kosten|Nur zukünftige Kosten|Variable Kosten jeder weiteren Einheit|Vermiedene Kosten
`);
B.pack('inventions',`
e|Welche Erfindung ermöglicht die mechanische Vergrößerung kleiner Gegenstände?|Mikroskop|Kompass|Barometer|Metronom
e|Welches Gerät dient dazu, Himmelsobjekte vergrößert zu beobachten?|Teleskop|Thermometer|Oszilloskop|Stethoskop
e|Welche Erfindung ermöglicht die Orientierung anhand des Erdmagnetfelds?|Kompass|Sextant|Chronometer|Hygrometer
e|Welches Gerät macht Bilder auf einem lichtempfindlichen Medium oder Sensor?|Kamera|Projektor|Lautsprecher|Mikrofon
e|Welche technische Entwicklung ermöglicht das bequeme Aufbewahren von Lebensmitteln bei niedriger Temperatur?|Kühlschrank|Heizkessel|Fernseher|Luftbefeuchter
e|Was macht ein Aufzug?|Transportiert Personen oder Lasten zwischen Höhen|Überträgt Funkwellen|Misst Geschwindigkeit ausschließlich|Erzeugt Trinkwasser
e|Welche Erfindung ermöglicht das Drucken mit beweglichen Metalllettern in Europa im 15. Jahrhundert?|Gutenbergs Buchdrucksystem|Dampfmaschine|Fotografie|Schreibmaschine
e|Welche Vorrichtung erzeugt aus mechanischer Bewegung elektrischen Strom?|Generator|Lautsprecher|Thermometer|Kondensator allein
m|Wer entwickelte das World Wide Web am CERN?|Tim Berners-Lee|Alan Turing|Steve Wozniak|Linus Torvalds
m|Wer verbesserte die Dampfmaschine im 18. Jahrhundert entscheidend durch den getrennten Kondensator?|James Watt|Nikola Tesla|Michael Faraday|Thomas Edison
m|Welche Erfindung wird mit den Brüdern Wright 1903 besonders verbunden?|Gesteuerter motorisierter Flug|Erste bemannte Ballonfahrt|Erste Dampflokomotive|Erster Diesel-Pkw
m|Wer entwickelte die frühe Voltasche Säule?|Alessandro Volta|André-Marie Ampère|Georg Simon Ohm|Heinrich Hertz
m|Welche Erfindung wird mit Alexander Graham Bells US-Patent von 1876 verbunden?|Telefon|Radio|Fernseher|Fotokopierer
m|Wer entwickelte den Dieselmotor?|Rudolf Diesel|Nikolaus Otto|Gottlieb Daimler|Karl Benz
m|Wofür steht die Erfindung von Louis Braille?|Taktiles Schriftsystem für Blinde|Früher Farbfilm|Elektrische Schreibmaschine|Erstes Morsealphabet
m|Welches Prinzip nutzt ein Sextant?|Messung des Winkels zwischen Himmelskörper und Horizont|Messung von Luftfeuchtigkeit|Messung des Reifendrucks|Messung von Netzspannung
m|Welche Erfindung wird mit dem Namen Samuel Morse besonders verbunden?|Elektrischer Telegraf und Morsecode|Druckluftbremse|Ottomotor|Elektronenmikroskop
m|Wer entdeckte 1928 die antibakterielle Wirkung des Schimmelpilzes, die zur Penicillin-Entwicklung führte?|Alexander Fleming|Louis Pasteur|Robert Koch|Edward Jenner
m|Wer stellte 1895 die nach ihm benannten Röntgenstrahlen vor?|Wilhelm Conrad Röntgen|Max Planck|Werner Heisenberg|Niels Bohr
m|Welche technische Neuerung machte die industrielle Massenproduktion beweglicher Drucktypen in Europa besonders effizient?|Wiederverwendbare Lettern und Druckpresse|Handschriftliche Kopien|Papier ohne Fasern|Holztafeln ohne Farbe
m|Wer konstruierte den 1886 patentierten Benz-Patent-Motorwagen?|Karl Benz|Henry Ford|Ferdinand Porsche|Rudolf Diesel
m|Welche technische Entwicklung verbindet man mit Johannes Keplers Teleskopbauart?|Zwei Sammellinsen|Zwei Zerstreuungslinsen|Ein einzelner Planspiegel|Eine Glaskugel ohne Linsen
m|Wozu dient das von Edward Jenner historisch erprobte Impfprinzip?|Immunsystem auf einen Erreger vorbereiten|Sofort alle Bakterien mechanisch entfernen|Erbmaterial vollständig ersetzen|Körpertemperatur stets senken
m|Was ermöglichte die Erfindung der Fotografie erstmals dauerhaft in großem Umfang?|Aufzeichnung optischer Bilder|Erzeugung von Tonwellen|Messung von Magnetfeldern|Versand elektrischer Textsignale ausschließlich
m|Welche Erfindung nutzt die nach dem Forscher benannte Pasteurisierung?|Haltbarmachung durch kontrolliertes Erhitzen|Abkühlen auf absoluten Nullpunkt|Vollständiges Entziehen aller Mineralstoffe|Erhöhung des Salzgehalts ausschließlich
m|Welches Material revolutionierte viele leichte Flugzeugstrukturen des 20. Jahrhunderts?|Aluminiumlegierungen|Gusseisen|Blei|Beton
m|Wer gilt als wichtiger Wegbereiter der modernen Computertheorie durch das Konzept der Turingmaschine?|Alan Turing|John Logie Baird|James Clerk Maxwell|Guglielmo Marconi
h|Welche Erfindung wurde 1947 von Bardeen, Brattain und Shockley am Bell Labs mitentwickelt?|Transistor|Integrierter Schaltkreis 1958|Laser|Magnetband
h|Wer entwickelte die erste weit verbreitete Programmiersprache FORTRAN federführend mit?|John Backus|Dennis Ritchie|Guido van Rossum|James Gosling
h|Wer erfand das nach ihm benannte Verfahren zur galvanischen Elektrolyse von Aluminiumoxid nicht allein, sondern unabhängig von Paul Héroult?|Charles Martin Hall|Henry Bessemer|Alfred Nobel|Carl von Linde
h|Welche Erfindung wird mit Joseph Marie Jacquard verbunden?|Lochkartengesteuerter Webstuhl|Elektromotor|Fotokopierer|Dampfhammer
h|Wer entwarf im 19. Jahrhundert die Analytical Engine?|Charles Babbage|Blaise Pascal|Konrad Zuse|George Boole
h|Welcher Physiker demonstrierte 1888 elektromagnetische Wellen experimentell?|Heinrich Hertz|Isaac Newton|Gustav Kirchhoff|Lise Meitner
h|Welche Erfindung verband Jack Kilby 1958 mit elektronischer Miniaturisierung?|Integrierter Schaltkreis|Elektrische Glühlampe|Mechanischer Fernschreiber|Drahtlose Induktionsspule
h|Welches Gerät baute Theodor Maiman 1960 als ersten funktionsfähigen Vertreter seiner Art?|Laser|Transistor|Röntgenröhre|Mikrowellenherd
h|Welche technische Innovation wird besonders mit Carl von Linde verbunden?|Industrielle Kältetechnik|Frühe Fotolithografie|Flüssigkeitsraketen|Elektroakustische Mikrofone
x|Welche Maschine ermöglichte Herman Hollerith eine schnellere Auswertung der US-Volkszählung 1890?|Lochkarten-Tabelliermaschine|Analoger Fernseher|Magnetresonanztomograf|Dampfdruckpresse
x|Welches frühe elektronische Rechengerät wurde von J. Presper Eckert und John Mauchly mitentwickelt?|ENIAC|Z3|Colossus|UNIVAC 1108
`);
})(globalThis.QuizBankBuilder);
