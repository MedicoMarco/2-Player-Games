/* Topic quiz shortcuts. Separate saved runs; shared immutable question catalogs.
   Football v1 questions are original wording based on established history and rules.
   Sources: https://www.theifab.com/laws/latest/ ; https://www.archives.fifa.com/fifa_world_cup
   Do not edit the released football v1 pool: resumable solo runs depend on it. */
(function(root){
'use strict';
const entries=[
['football','Fußball','⚽','#6ea66a','sport','Vereine, WM, Regeln und Taktik'],
['flags','Flaggen','⚑','#d16c5b','flags','Länder anhand ihrer Flaggen erkennen'],
['capitals','Hauptstädte','▥','#659ab9','geography','Hauptstädte rund um die Welt'],
['general','Allgemeinwissen','✦','#d4a348','general','Wissen aus vielen Lebensbereichen'],
['geography','Geografie','◎','#6aa88e','geography','Länder, Städte und Landschaften'],
['technology','Technik','⚙','#6b9fbb','technology','Computer und technische Systeme'],
['cars','Autos & Motorsport','◈','#d47751','cars','Modelle, Motoren und Fahrzeugtechnik'],
['history','Geschichte','⌛','#b28e61','history','Epochen, Ereignisse und Personen'],
['science','Naturwissenschaft','⚛','#529b9d','science','Experimente und Naturgesetze'],
['physics','Physik','∿','#6b95cb','physics','Kräfte, Licht und Energie'],
['chemistry','Chemie','◇','#83a75f','chemistry','Stoffe, Elemente und Reaktionen'],
['biology','Biologie','❧','#83a65d','biology','Zellen, Organismen und Genetik'],
['math','Mathematik','π','#c28e5a','math','Rechnen und mathematische Rätsel'],
['logic','Logik','▦','#a5aa70','logic','Muster und Schlussfolgerungen'],
['sport','Sport allgemein','★','#dc9a45','sport','Sportarten und ihre Regeln'],
['space','Weltraum','☾','#667fa6','space','Planeten, Sterne und Raumfahrt'],
['animals','Tiere','♧','#8eaa6c','animals','Arten und ihre Eigenschaften'],
['nature','Natur & Umwelt','♻','#629c79','nature','Ökosysteme und Landschaften'],
['music','Musik','♫','#cc8068','music','Instrumente und Musiktheorie'],
['film','Film & Serien','▣','#bd8b69','film','Kino, Figuren und Filmtechnik'],
['gaming','Gaming','✚','#64a6ac','gaming','Spiele, Studios und Technik'],
['art','Kunst & Kultur','✎','#c88a87','art','Künstler, Werke und Architektur'],
['food','Essen & Trinken','◉','#ce9d55','food','Zutaten und Gerichte'],
['language','Sprache','Aa','#829db3','language','Wörter, Grammatik und Stilmittel'],
['economy','Wirtschaft','↗','#789b77','economy','Märkte, Unternehmen und Finanzen'],
['inventions','Erfindungen','ϟ','#d2aa4f','inventions','Entdeckungen und Technikgeschichte']
].map(([id,name,icon,color,topic,description])=>Object.freeze({id,name,icon,color,topic,description}));
const get=id=>entries.find(p=>p.id===id)||null;
const footballRaw=`
e|classic|Wie viele Spieler stehen beim Fußball zu Beginn normalerweise pro Mannschaft auf dem Feld?|11|9|10|12
e|classic|Wie lange dauert eine reguläre Halbzeit im Erwachsenenfußball ohne Nachspielzeit?|45 Minuten|30 Minuten|40 Minuten|60 Minuten
e|classic|Welche Karte bedeutet einen Feldverweis?|Rot|Gelb|Blau|Grün
e|classic|Welcher Spieler darf in seinem eigenen Strafraum den Ball unter bestimmten Voraussetzungen mit den Händen spielen?|Torwart|Innenverteidiger|Mittelstürmer|Kapitän
e|classic|Wie heißt der Wettbewerb der europäischen Nationalmannschaften?|Europameisterschaft|Champions League|DFB-Pokal|Copa Libertadores
e|match|Welcher Verein und welche Stadt passen zusammen?|FC Barcelona – Barcelona|Ajax – Rom|Liverpool FC – Paris|AC Mailand – Madrid
e|classic|Wie viele Tore muss eine Mannschaft mehr erzielen als der Gegner, um ein reguläres Spiel zu gewinnen?|Mindestens eins|Mindestens zwei|Mindestens drei|Mindestens vier
e|classic|Welche Nationalmannschaft gewann die Männer-WM 2014?|Deutschland|Argentinien|Brasilien|Spanien
e|classic|Welches Land gewann die Männer-WM 2022?|Argentinien|Frankreich|Kroatien|Marokko
e|classic|Welcher Klub trägt seine Heimspiele traditionell im Anfield aus?|Liverpool FC|FC Barcelona|Inter Mailand|Ajax
e|classic|Was bedeutet ein Hattrick im üblichen Fußballsprachgebrauch?|Drei Tore eines Spielers in einem Spiel|Drei gelbe Karten|Drei Eckstöße|Drei Auswechslungen
e|classic|Welche Farbe hat die klassische Verwarnungskarte?|Gelb|Weiß|Rot|Schwarz
e|classic|Wie viele Punkte erhält eine Mannschaft normalerweise für einen Sieg in einer Fußballliga mit Dreipunktregel?|3|1|2|4
e|classic|Welche Mannschaft wird mit dem Spitznamen Seleção besonders häufig bezeichnet?|Brasilien|England|Deutschland|Italien
e|classic|Welche Position ist hauptsächlich für die Torverteidigung zuständig?|Torwart|Mittelstürmer|Flügelstürmer|Offensives Mittelfeld
m|estimate|Wie weit ist der Strafstoßpunkt von der Torlinie entfernt?|11 m|5 m|16 m|20 m
m|estimate|Wie breit ist ein reguläres Fußballtor im Erwachsenenfußball ungefähr?|7,32 m|5,50 m|9,15 m|11 m
m|estimate|Wie hoch ist ein reguläres Fußballtor ungefähr?|2,44 m|1,80 m|3,50 m|4,20 m
m|estimate|Wie lange dauert eine übliche Verlängerung von zweimal 15 Minuten insgesamt?|30 Minuten|15 Minuten|20 Minuten|45 Minuten
m|scenario|Der Ball überschreitet vollständig die Seitenlinie. Was ist die übliche Spielfortsetzung?|Einwurf|Eckstoß|Anstoß|Abstoß
m|scenario|Ein Angreifer berührt zuletzt den Ball, bevor er neben dem gegnerischen Tor über die Torlinie geht. Wie geht es weiter?|Abstoß|Eckstoß|Einwurf|Anstoß
m|scenario|Ein Verteidiger berührt zuletzt den Ball, bevor er neben seinem Tor über die Torlinie geht. Wie geht es weiter?|Eckstoß|Abstoß|Einwurf|Anstoß
m|scenario|Ein Spieler begeht im eigenen Strafraum ein Vergehen, das einen direkten Freistoß rechtfertigt. Was ist normalerweise die Entscheidung?|Strafstoß|Einwurf|Eckstoß|Schiedsrichterball
m|statement|Welche Aussage über Abseits stimmt?|Eine Abseitsposition allein ist noch kein Vergehen|Jeder Spieler hinter dem Ball steht im Abseits|Bei einem Einwurf ist Abseits immer möglich|Ein Torwart kann niemals an einer Abseitssituation beteiligt sein
m|match|Welche Spielposition und Aufgabe passen zusammen?|Innenverteidiger – Absicherung der Abwehr|Torwart – ausschließlich Eckstöße treten|Mittelstürmer – Linienrichter ersetzen|Flügelspieler – das Tor bewachen
m|compare|Welches dieser Länder gewann die Männer-WM 2010?|Spanien|Niederlande|Deutschland|Uruguay
m|classic|Wer war Gastgeber der ersten Männer-WM 1930?|Uruguay|Brasilien|Italien|Frankreich
m|classic|Welches Land gewann die Männer-WM 1966?|England|Deutschland|Portugal|Sowjetunion
m|classic|In welchem Land fand die Männer-WM 2006 statt?|Deutschland|Frankreich|Italien|Südafrika
m|classic|Welche Nation gewann die Männer-WM 1998?|Frankreich|Brasilien|Kroatien|Niederlande
m|match|Welche Fußballliga und welches Land passen zusammen?|La Liga – Spanien|Serie A – England|Premier League – Italien|Bundesliga – Portugal
m|match|Welcher Verein und welches Land passen zusammen?|Benfica – Portugal|Juventus – Frankreich|Boca Juniors – Spanien|Celtic – Italien
m|match|Welche Mannschaft und Stadt passen zusammen?|Borussia Dortmund – Dortmund|Bayern München – Stuttgart|Werder Bremen – Hamburg|Hertha BSC – Köln
m|classic|Was bezeichnet ein Derby normalerweise?|Ein Spiel zwischen regionalen oder traditionellen Rivalen|Ein Spiel ohne Torwart|Ein Spiel mit drei Mannschaften|Eine verlängerte Halbzeit
m|classic|Welches Stadion ist traditionell mit Real Madrid verbunden?|Santiago Bernabéu|Anfield|Old Trafford|San Siro
m|classic|Welche Konföderation organisiert die Copa América?|CONMEBOL|UEFA|AFC|OFC
m|classic|Was bedeutet die Abkürzung VAR im Fußball?|Video Assistant Referee|Virtual Attack Rating|Verified Away Result|Variable Arena Rules
m|deduce|Ein Team gewinnt vier Ligaspiele, spielt zweimal unentschieden und verliert einmal. Wie viele Punkte hat es bei der Dreipunktregel?|14|12|16|18
m|deduce|Ein Verein erzielt 48 Tore und kassiert 30. Wie lautet seine Tordifferenz?|+18|−18|+78|+12
m|compare|Welche Formation hat auf dem Papier die meisten nominellen Abwehrspieler?|5-3-2|4-4-2|3-5-2|4-3-3
m|scenario|Eine Mannschaft versucht, den Ball sofort nach Ballverlust zurückzugewinnen. Wie nennt man das häufig?|Gegenpressing|Abstoß|Manndeckung ausschließlich|Zeitspiel
m|clue|Gesucht ist ein Spieler: Er spielte für den FC Barcelona, gewann mit Argentinien die WM 2022 und trägt den Vornamen Lionel.|Messi|Ronaldo|Neymar|Mbappé
m|clue|Gesucht ist ein Verein: Er wurde 1900 gegründet, spielt in München und trägt häufig Rot.|FC Bayern|Borussia Dortmund|Hamburger SV|Werder Bremen
m|odd|Welcher Verein gehört nicht zur englischen Fußballtradition?|Ajax Amsterdam|Arsenal|Liverpool FC|Chelsea
m|classic|Welche Nationalmannschaft gewann die erste Männer-WM 1930?|Uruguay|Argentinien|Brasilien|Italien
m|order|Welche Reihenfolge dieser Männer-WM-Turniere ist chronologisch richtig?|1954 → 1974 → 1990 → 2014|1974 → 1954 → 2014 → 1990|2014 → 1990 → 1954 → 1974|1990 → 1954 → 1974 → 2014
m|classic|Was bezeichnet ein Eigentor?|Ein Tor in das eigene Tor, das dem Gegner gutgeschrieben wird|Ein direktes Freistoßtor|Ein Tor nach einem Abstoß|Ein Tor aus einer Ecke zwingend
m|classic|Welche Abkürzung steht für den europäischen Fußballverband?|UEFA|FIFA|AFC|IOC
h|classic|Wer erzielte das entscheidende Tor im Männer-WM-Finale 2014?|Mario Götze|Thomas Müller|Miroslav Klose|Philipp Lahm
h|classic|Welches Land gewann die Männer-WM 1954?|Bundesrepublik Deutschland|Ungarn|Österreich|Uruguay
h|classic|Welches Land gewann die Männer-WM 1970?|Brasilien|Italien|Deutschland|England
h|classic|Welches Land gewann die Männer-WM 1986?|Argentinien|Deutschland|Frankreich|Belgien
h|classic|Welches Land gewann die Männer-WM 2002?|Brasilien|Deutschland|Türkei|Südkorea
h|classic|Welches Land gewann die Männer-WM 2006?|Italien|Frankreich|Deutschland|Portugal
h|classic|Welches Land gewann die Männer-WM 2018?|Frankreich|Kroatien|Belgien|England
h|classic|Welche beiden Länder waren Gastgeber der Männer-WM 2002?|Japan und Südkorea|China und Japan|Australien und Neuseeland|Thailand und Malaysia
h|classic|Welches Land war Gastgeber der Männer-WM 2010?|Südafrika|Marokko|Ägypten|Nigeria
h|scenario|Ein Spieler erhält den Ball direkt aus einem Eckstoß in einer Abseitsposition. Was gilt für diesen Empfang?|Kein Abseitsvergehen aufgrund des direkten Empfangs|Immer indirekter Freistoß wegen Abseits|Immer Strafstoß|Automatisch Tor
h|scenario|Ein Spieler wirft den Ball ohne weitere Berührung direkt ins gegnerische Tor. Was folgt?|Abstoß|Tor|Strafstoß|Eckstoß
h|statement|Welche Aussage über einen indirekten Freistoß ist richtig?|Ein Tor gegen den Gegner erfordert eine weitere Ballberührung durch einen anderen Spieler|Er darf grundsätzlich nur vom Torwart ausgeführt werden|Er muss immer rückwärts gespielt werden|Er zählt automatisch als Tor
h|compare|Welche Formation hat nominell nur drei Abwehrspieler?|3-4-3|4-2-3-1|4-4-2|5-4-1
h|clue|Gesucht ist ein Stadion: Es liegt in London und war Austragungsort des Männer-WM-Finales 1966.|Wembley|Anfield|Old Trafford|Emirates Stadium
h|clue|Gesucht ist eine Taktik: Die Außenverteidiger schieben hoch, um auf den Flügeln Überzahl zu schaffen. Was wird damit häufig angestrebt?|Breite im Angriff|Verkleinerung der eigenen Torfläche|Abschaffung des Abseits|Verlängerung der Spielzeit
h|deduce|Eine Mannschaft hat nach zwei Spielen mit Hin- und Rückspiel 2:1 und 0:2 gespielt. Wie lautet ihr Gesamtergebnis aus ihrer Sicht?|2:3|3:2|2:2|3:3
h|classic|Wie hieß der legendäre niederländische Spieler, der besonders mit dem Totalen Fußball verbunden ist?|Johan Cruyff|Franz Beckenbauer|Pelé|Bobby Charlton
h|classic|Welches Land gewann die Männer-WM 1990?|Deutschland|Argentinien|Italien|England
h|match|Welche Fußballauszeichnung und Bedeutung passen zusammen?|Ballon d’Or – individuelle Fußballauszeichnung|Goldener Schuh – beste Stadionarchitektur|DFB-Pokal – europäische Nationalmannschaftsmeisterschaft|Supercup – olympische Goldmedaille
h|classic|Welcher Verein ist mit dem Stadion La Bombonera verbunden?|Boca Juniors|River Plate|Real Madrid|FC Porto
h|classic|Welche Stadt ist die Heimat von Inter und AC Mailand?|Mailand|Turin|Neapel|Rom
h|error|Welche Aussage über einen gewöhnlichen Fußball-Ligaspielstand ist FALSCH?|Ein Unentschieden muss immer durch Elfmeterschießen entschieden werden.|Ein Sieg kann drei Punkte bringen.|Eine Niederlage bringt bei der Dreipunktregel null Punkte.|Die Tordifferenz kann negativ sein.
x|classic|Welches Land gewann die Männer-WM 1934?|Italien|Tschechoslowakei|Deutschland|Österreich
x|classic|Welches Land gewann die Männer-WM 1958?|Brasilien|Schweden|Frankreich|Deutschland
x|classic|Welches Land gewann die Männer-WM 1962?|Brasilien|Tschechoslowakei|Chile|Jugoslawien
x|classic|Welches Land gewann die Männer-WM 1978?|Argentinien|Niederlande|Brasilien|Italien
x|classic|Welches Land gewann die Männer-WM 1982?|Italien|Deutschland|Polen|Frankreich
x|classic|Welches Land gewann die Männer-WM 1994?|Brasilien|Italien|Schweden|Bulgarien
`.trim().split('\n');
const football=Object.freeze(footballRaw.map((line,i)=>{
 const [difficulty,type,text,correct,...wrong]=line.split('|');
 if(wrong.length!==3||new Set([correct,...wrong]).size!==4)throw Error('Invalid football question '+i);
 const pos=(i*3+Math.floor(i/4))%4,options=[...wrong];options.splice(pos,0,correct);
 return Object.freeze({id:'football-v1-'+String(i+1).padStart(3,'0'),theme:'sport',difficulty,type,text,options:Object.freeze(options),correct:pos});
}));
const pools=new Map();
function pool(id,v){
 const p=get(id),M=root.QuizModel;if(!p||!M)return [];
 if(id==='football')return football;
 if(id==='flags')return root.QuizWorldFlags.pool;
 const key=id+':'+v;if(!pools.has(key))pools.set(key,M.bank(v).filter(q=>q.theme===p.topic&&(id!=='capitals'||q.tag?.startsWith('capital-'))));
 return pools.get(key);
}
root.QuizSpecials=Object.freeze({entries:Object.freeze(entries),get,pool,footballCount:football.length});
})(globalThis);
