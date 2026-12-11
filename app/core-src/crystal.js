/* ===== Kristallfeld: eigenes Stein-Puzzle (nur Solo) =====
   Eigene Spielidee mit eigenem Namen, eigener Optik (facettierte Kristalle), eigenem Steinsatz,
   eigenem Punktesystem (Serien mit Toleranz, Stufen) und eigenem Joker. */
let soloBack=null;
ICON.kristall=GI(`<rect x="6" y="6" width="17" height="17" rx="4" fill="${Bl}"/><rect x="25" y="6" width="17" height="17" rx="4" fill="${Rd}"/><rect x="6" y="25" width="17" height="17" rx="4" fill="${Gr}"/><rect x="25" y="25" width="17" height="17" rx="4" fill="${Ye}"/><path d="M10 12l4-3M29 12l4-3M10 31l4-3M29 31l4-3" stroke="#fff" stroke-width="2"/>`);
RULES.kristall='Ziehe einen der drei Kristallsteine auf das 8×8-Feld und lass ihn los. Jede volle Reihe und jede volle Spalte zerspringt und gibt Punkte – mehrere Linien gleichzeitig zählen deutlich mehr. Räumst du in Folge Linien ab, baust du eine Serie mit Punkte-Multiplikator auf; sie hält bis zu zwei Züge ohne Treffer. Steine lassen sich nicht drehen. Alle 6 abgeräumten Linien gibt es einen Joker (max. 3), der drei neue Steine bringt. Die Runde endet, wenn kein Stein mehr passt und kein Joker übrig ist. Jede Schwierigkeit hat einen eigenen Highscore.';
GAMES.push({id:'kristall',soloOnly:true,solo:true,n:'Kristallfeld',ic:'💎',d:'Zieh Kristallsteine aufs Feld, zerspringe Reihen und Spalten und jage Serien.',cat:'Puzzle',sub:'Solo · Highscore-Puzzle',mk:()=>kristall(),
 soloRules:'Ziehe einen der drei Kristallsteine auf das 8×8-Feld. Volle Reihen und Spalten zerspringen und geben Punkte; mehrere Linien auf einmal und Serien bringen Multiplikatoren. Alle 6 Linien gibt es einen Joker für neue Steine. Die Runde endet, wenn nichts mehr passt. Der Highscore wird je Schwierigkeit gespeichert.',
 h:'Maus/Finger: Stein aus der Leiste ziehen und auf dem Feld loslassen · Tippen wählt einen Stein, dann Feld antippen · Tastatur: 1–3 wählen, Pfeile/WASD bewegen, Enter/Leertaste setzen, J = Joker'});

