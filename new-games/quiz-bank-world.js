/* Sovereign-state flag recognition and capital-city questions.
   The candidate pools group visually similar flags or geographically related states. */
(function(B){
'use strict';
const groups=`
DE|Deutschland|Berlin|e
BE|Belgien|Brüssel|e
RO|Rumänien|Bukarest|m
TD|Tschad|N'Djamena|h
CO|Kolumbien|Bogotá|m
EC|Ecuador|Quito|m
VE|Venezuela|Caracas|m
--
FR|Frankreich|Paris|e
IT|Italien|Rom|e
IE|Irland|Dublin|e
CI|Elfenbeinküste|Yamoussoukro|h
GN|Guinea|Conakry|h
ML|Mali|Bamako|h
SN|Senegal|Dakar|h
--
NL|Niederlande|Amsterdam|e
LU|Luxemburg|Luxemburg|m
RU|Russland|Moskau|e
SK|Slowakei|Bratislava|m
SI|Slowenien|Ljubljana|m
HR|Kroatien|Zagreb|m
RS|Serbien|Belgrad|m
--
NO|Norwegen|Oslo|e
DK|Dänemark|Kopenhagen|e
SE|Schweden|Stockholm|e
FI|Finnland|Helsinki|e
IS|Island|Reykjavík|m
--
PL|Polen|Warschau|e
MC|Monaco|Monaco|m
ID|Indonesien||m
AT|Österreich|Wien|e
LV|Lettland|Riga|m
SG|Singapur|Singapur|m
--
CH|Schweiz|Bern|e
GR|Griechenland|Athen|e
GB|Vereinigtes Königreich|London|e
CZ|Tschechien|Prag|m
MT|Malta|Valletta|m
GE|Georgien|Tiflis|h
--
ES|Spanien|Madrid|e
PT|Portugal|Lissabon|e
AD|Andorra|Andorra la Vella|h
SM|San Marino|San Marino|h
LI|Liechtenstein|Vaduz|h
ME|Montenegro|Podgorica|h
AL|Albanien|Tirana|m
--
EE|Estland|Tallinn|m
LT|Litauen|Vilnius|m
HU|Ungarn|Budapest|m
BG|Bulgarien|Sofia|m
UA|Ukraine|Kyjiw|e
BY|Belarus|Minsk|m
MD|Moldau|Chișinău|h
--
TR|Türkei|Ankara|e
TN|Tunesien|Tunis|m
DZ|Algerien|Algier|m
MA|Marokko|Rabat|m
PK|Pakistan|Islamabad|m
AZ|Aserbaidschan|Baku|h
TM|Turkmenistan|Aschgabat|x
--
EG|Ägypten|Kairo|e
IQ|Irak|Bagdad|m
JO|Jordanien|Amman|m
KW|Kuwait|Kuwait-Stadt|h
AE|Vereinigte Arabische Emirate|Abu Dhabi|m
QA|Katar|Doha|m
BH|Bahrain|Manama|h
OM|Oman|Maskat|h
--
SA|Saudi-Arabien|Riad|m
IR|Iran|Teheran|m
LB|Libanon|Beirut|m
IL|Israel||m
AM|Armenien|Jerewan|h
KZ|Kasachstan|Astana|m
UZ|Usbekistan|Taschkent|h
KG|Kirgisistan|Bischkek|x
TJ|Tadschikistan|Duschanbe|x
--
CN|China|Peking|e
JP|Japan|Tokio|e
KR|Südkorea|Seoul|e
KP|Nordkorea|Pjöngjang|m
VN|Vietnam|Hanoi|m
LA|Laos|Vientiane|h
KH|Kambodscha|Phnom Penh|h
MN|Mongolei|Ulaanbaatar|m
--
IN|Indien|Neu-Delhi|e
BD|Bangladesch|Dhaka|m
NP|Nepal|Kathmandu|m
BT|Bhutan|Thimphu|x
LK|Sri Lanka||h
MV|Malediven|Malé|h
--
TH|Thailand|Bangkok|e
MY|Malaysia|Kuala Lumpur|m
PH|Philippinen|Manila|m
MM|Myanmar|Naypyidaw|h
BN|Brunei|Bandar Seri Begawan|x
TL|Timor-Leste|Dili|x
--
AU|Australien|Canberra|e
NZ|Neuseeland|Wellington|m
FJ|Fidschi|Suva|h
TV|Tuvalu|Funafuti|x
SB|Salomonen|Honiara|x
PG|Papua-Neuguinea|Port Moresby|h
VU|Vanuatu|Port Vila|x
--
US|Vereinigte Staaten|Washington, D.C.|e
CA|Kanada|Ottawa|e
MX|Mexiko|Mexiko-Stadt|e
GT|Guatemala|Guatemala-Stadt|m
HN|Honduras|Tegucigalpa|h
SV|El Salvador|San Salvador|h
NI|Nicaragua|Managua|h
CR|Costa Rica|San José|m
PA|Panama|Panama-Stadt|m
--
AR|Argentinien|Buenos Aires|e
UY|Uruguay|Montevideo|m
PY|Paraguay|Asunción|h
CL|Chile|Santiago de Chile|m
PE|Peru|Lima|m
BR|Brasilien|Brasília|e
GY|Guyana|Georgetown|h
SR|Suriname|Paramaribo|x
--
CU|Kuba|Havanna|m
DO|Dominikanische Republik|Santo Domingo|m
HT|Haiti|Port-au-Prince|h
JM|Jamaika|Kingston|e
BS|Bahamas|Nassau|h
BB|Barbados|Bridgetown|h
TT|Trinidad und Tobago|Port of Spain|h
GD|Grenada|St. George's|x
AG|Antigua und Barbuda|St. John's|x
--
GH|Ghana|Accra|m
NG|Nigeria|Abuja|m
BJ|Benin|Porto-Novo|h
TG|Togo|Lomé|h
BF|Burkina Faso|Ouagadougou|h
NE|Niger|Niamey|h
GM|Gambia|Banjul|h
CV|Cabo Verde|Praia|x
--
KE|Kenia|Nairobi|m
UG|Uganda|Kampala|m
TZ|Tansania|Dodoma|m
RW|Ruanda|Kigali|h
BI|Burundi|Gitega|x
ET|Äthiopien|Addis Abeba|m
DJ|Dschibuti|Dschibuti|x
SO|Somalia|Mogadischu|m
--
CM|Kamerun|Yaoundé|m
GA|Gabun|Libreville|h
CG|Republik Kongo|Brazzaville|h
CD|Demokratische Republik Kongo|Kinshasa|h
CF|Zentralafrikanische Republik|Bangui|x
AO|Angola|Luanda|h
--
NA|Namibia|Windhoek|m
BW|Botswana|Gaborone|h
ZW|Simbabwe|Harare|h
ZM|Sambia|Lusaka|h
MZ|Mosambik|Maputo|h
MW|Malawi|Lilongwe|x
LS|Lesotho|Maseru|x
MG|Madagaskar|Antananarivo|m
MU|Mauritius|Port Louis|h
SC|Seychellen|Victoria|h
--
FM|Mikronesien|Palikir|x
PW|Palau|Ngerulmud|x
MH|Marshallinseln|Majuro|x
WS|Samoa|Apia|h
TO|Tonga|Nukuʻalofa|h
KI|Kiribati|South Tarawa|x
`.trim().split('\n--\n').map(g=>g.split('\n').map(l=>l.split('|')));
const all=groups.flat();
const emoji=code=>[...code].map(c=>String.fromCodePoint(0x1f1e6+c.charCodeAt(0)-65)).join('');
for(const group of groups)for(const [code,country,capital,difficulty] of group){
 const similar={RO:['TD'],TD:['RO'],MC:['ID'],ID:['MC'],NL:['LU'],LU:['NL'],IE:['CI'],CI:['IE']};const peers=B.mix(group.filter(p=>p[0]!==code&&!similar[code]?.includes(p[0])),'flag-'+code);
 B.add('flags',difficulty,'Zu welchem Land gehört diese Flagge? '+emoji(code),country,peers.slice(0,3).map(p=>p[1]),'country-'+code);
 if(capital){
 const candidates=group.filter(p=>p[0]!==code&&p[2]&&p[2]!==capital);
 const extended=[...B.mix(candidates,'capital-'+code),...B.mix(all.filter(p=>p[0]!==code&&p[2]&&p[2]!==capital&&!candidates.includes(p)),'extra-'+code)];
 const other=[...new Set(extended.map(p=>p[2]))].slice(0,3);
 B.add('geography',difficulty,'Wie heißt die Hauptstadt von '+country+'?',capital,other,'capital-'+code);
 }
}
B.pack('geography',`
e|Welcher Kontinent ist flächenmäßig der zweitgrößte?|Afrika|Europa|Südamerika|Nordamerika
e|Welches Land grenzt direkt östlich an Deutschland?|Polen|Frankreich|Niederlande|Belgien
e|Welches Meer liegt zwischen der deutschen Ostseeküste und Finnland?|Ostsee|Mittelmeer|Schwarzes Meer|Rotes Meer
e|Welcher Fluss fließt durch Paris?|Seine|Rhein|Themse|Donau
m|Welches Gebirge trennt Spanien und Frankreich?|Pyrenäen|Alpen|Karpaten|Apennin
m|Welches Land umschließt den Staat Lesotho vollständig?|Südafrika|Botswana|Namibia|Mosambik
m|Welche Meerenge trennt Europa und Afrika bei Gibraltar?|Straße von Gibraltar|Bosporus|Beringstraße|Straße von Hormus
m|In welchem Gebirge liegt der Mount Everest?|Himalaya|Karakorum|Anden|Rocky Mountains
m|Welcher Fluss durchfließt Wien, Bratislava und Budapest?|Donau|Rhein|Elbe|Po
m|Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?|Suezkanal|Panamakanal|Nord-Ostsee-Kanal|Korinthischer Kanal
m|Welcher See ist der tiefste Süßwassersee der Erde?|Baikalsee|Tanganjikasee|Oberer See|Viktoriasee
m|Welches Gebirge erstreckt sich entlang der westlichen Küste Südamerikas?|Anden|Rocky Mountains|Atlas|Appalachen
m|Welches Land grenzt sowohl an das Mittelmeer als auch an den Atlantik?|Marokko|Libyen|Jordanien|Österreich
m|Welche große Insel liegt vor der Südostküste Afrikas?|Madagaskar|Borneo|Sumatra|Tasmanien
m|Welcher Fluss fließt durch London?|Themse|Severn|Seine|Avon
m|Welche Wüste liegt überwiegend in Nordafrika?|Sahara|Gobi|Kalahari|Atacama
m|Welches Land liegt auf der koreanischen Halbinsel?|Südkorea|Kambodscha|Nepal|Mongolei
m|Welche zwei Ozeane verbindet der Panamakanal?|Atlantik und Pazifik|Indischer Ozean und Pazifik|Atlantik und Indischer Ozean|Pazifik und Arktischer Ozean
m|Welche Insel ist die größte der Erde, wenn Australien als Kontinent zählt?|Grönland|Neuguinea|Borneo|Madagaskar
m|Welches Land liegt am westlichen Rand der Iberischen Halbinsel?|Portugal|Italien|Kroatien|Griechenland
m|Welche Stadt liegt am Bosporus?|Istanbul|Athen|Alexandria|Beirut
m|Welches Gewässer liegt zwischen Saudi-Arabien und Afrika?|Rotes Meer|Kaspisches Meer|Schwarzes Meer|Adria
h|Welches Gebirge gilt traditionell als Teil der Grenze zwischen Europa und Asien?|Ural|Alpen|Tatra|Apennin
h|Welcher See wird von Malawi, Mosambik und Tansania berührt?|Malawisee|Viktoriasee|Tschadsee|Baikalsee
h|Welche Wüste erstreckt sich entlang der Pazifikküste Nordchiles?|Atacama|Gobi|Namib|Taklamakan
h|Welche Meerenge liegt zwischen der russischen Tschuktschenhalbinsel und Alaska?|Beringstraße|Straße von Malakka|Dardanellen|Bosporus
h|Welches Land besitzt keinen Zugang zum Meer?|Bolivien|Peru|Ecuador|Uruguay
h|Welche Insel ist zwischen Indonesien, Malaysia und Brunei aufgeteilt?|Borneo|Sumatra|Java|Luzon
h|Welcher Fluss mündet bei Rotterdam in ein gemeinsames Delta mit Maas und Schelde?|Rhein|Weser|Oder|Weichsel
h|Welche Gebirgskette liegt hauptsächlich im Nordwesten Afrikas?|Atlas|Kaukasus|Hindukusch|Karpaten
h|Welcher große Salzsee liegt zwischen Europa und Asien ohne Abfluss zum Weltmeer?|Kaspisches Meer|Schwarzes Meer|Adriatisches Meer|Asowsches Meer
h|Welche Stadt liegt näher am Äquator?|Quito|Madrid|Oslo|Auckland
x|Welcher Fluss speist die Okavango-Binnendelta-Region in Botswana?|Okavango|Sambesi|Limpopo|Oranje
x|Welche Meerenge trennt Tasmanien vom australischen Festland?|Bass-Straße|Torres-Straße|Cook-Straße|Sundastraße
`);
})(globalThis.QuizBankBuilder);
