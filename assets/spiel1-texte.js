// Alle Texte von Spiel 1 an einer Stelle, damit sie leicht geändert werden können.
// [Zahl]-Platzhalter werden im Spiel durch {n}, {a}, {b} ersetzt.
window.TEXT = {
prolog: {
  kilian: [
    'Halt! Ja, ihr da. Endlich kommt jemand.',
    'Ich bin Kilian. Mein Vater brennt Holzkohle in den Wäldern an der Chemnitz, dem steinigen Fluss, den die Sorben Kamenica nennen. Hier gibt es keine Stadt, keinen Markt, keine Mauer. Nur Wald, Wasser, ein paar Hütten und Wölfe in den kalten Nächten.',
    'Aber etwas Großes beginnt. Der Kaiser selbst hat befohlen, auf dem Berg über dem Fluss ein Kloster zu bauen. Die Mönche sind schon da, und ich soll ihnen helfen. Ich, der Köhlerjunge!',
    'Ich weiß etwas, das sonst keiner weiß: Aus diesem Kloster wird eine Stadt wachsen. Eine Stadt mit Markt, Mauern und Türmen, mit Webern und Kaufleuten, eine Stadt, die man bis weit über Sachsen hinaus kennen wird. Aber nur, wenn die richtigen Menschen zur richtigen Zeit die richtigen Entscheidungen treffen.',
    'Vielleicht seid ihr diese Menschen.',
    'Wollt ihr mit mir in das Jahr 1136 eintauchen? Wollt ihr erleben, wie Chemnitz entsteht, und die Stadt mit euren eigenen Händen und Köpfen prägen?',
    'Eines muss ich euch ehrlich sagen: Niemand hört auf einen Köhlerjungen. Bevor ihr Entscheidungen treffen dürft, die über Mauern, Feuer und das Überleben der Menschen hier bestimmen, müssen wir klein anfangen. Mit Ziegenmelken, Wasserschleppen und Kirchefegen. Aufgabe für Aufgabe arbeiten wir uns nach oben, bis man uns zuhört.'
  ],
  hinweis: [
    'Die Zeit, in die ihr gleich reist, war keine einfache. Es gab Hunger, Feuer und Krieg. Ihr werdet knobeln, rechnen und genau hinsehen müssen, aber auch laufen, schleppen und werfen. Haltet euer Handy gut fest, tragt feste Schuhe und achtet aufeinander.',
    'Wenn ihr bereit seid für knifflige und sportliche Herausforderungen, dann drückt auf Start.'
  ],
  frage: 'Wie viele seid ihr?',
  los: 'Gut. Dann los, die Glocke läutet schon!'
},
k1: {
  titel: 'Kapitel 1: Ein Kloster auf dem Berg', jahr: '1136',
  erz: 'Frühjahr 1136. Auf dem Berg über der Chemnitz. Der Morgennebel hängt noch über dem Fluss.',
  kilian: [
    'Seht ihr die Holzgerüste da oben? Dort wird die Kirche der heiligen Maria stehen. Die Mönche sind Benediktiner aus dem Kloster Pegau. Sie beten achtmal am Tag, einmal davon mitten in der Nacht, und sie arbeiten dazwischen mehr als jeder Bauer, den ich kenne.',
    'Heute ist ein besonderer Tag. Um halb elf wird der Bauplatz feierlich geweiht, und ein Gesandter von Kaiser Lothar kommt hoch zu Pferd den Berg herauf. Ich will ihn sehen. Ich muss ihn sehen!',
    'Aber Bruder Anselm, der Cellerar, hat mir eine Wachstafel in die Hand gedrückt. Zwölf Arbeiten, alle heute. Und er sagt: Wer seine Arbeit nicht schafft, steht während der Zeremonie im Ziegenstall.',
    'Helft ihr mir, meinen Tag zu planen?'
  ],
  aufgabe: 'Legt Kilians zwölf Aufgaben in die freien Zeiten zwischen den Gebetszeiten. Alle Aufgaben müssen erledigt werden, und während der Zeremonie muss Kilian frei sein. Achtet auf die Regeln auf den Karten.',
  fehler: {
    brot: 'Das Brot? Vor dem Mittagessen ist der Ofen noch kalt. Bruder Anselm lacht mich aus.',
    wasser: 'Ohne Wasser kein Teig! Erst muss ich zum Fluss.',
    ziegen: 'Die Ziegen schreien schon. Die müssen vor der Terz gemolken sein.',
    zerem: 'Die Gäste kommen um halb elf, und die Betten sind nicht gemacht? Das darf nicht passieren.',
    luecke: 'Da bleibt eine Lücke, und dafür fehlt woanders Zeit. Jede Minute zählt.',
    fegen: 'Die Kirche muss vor der Zeremonie sauber sein. Sonst fegt der Gesandte des Kaisers durch den Staub!',
    kerzen: 'Die Kerzen brauchen wir zur Vesper. Danach ist es zu spät.',
    tinte: 'Pergament glätten ohne Tinte? Bruder Anselm will, dass ich zuerst die Tinte anrühre.',
    tische: 'Die Tische müssen direkt vor dem Mittagessen gedeckt werden, sonst setzen sich die Fliegen drauf.',
    fehlt: 'Da liegen noch Karten auf meiner Wachstafel. Alle zwölf Arbeiten müssen heute erledigt werden.'
  },
  ende: [
    'Geschafft! Ich bin verschwitzt, aber ich habe zumindest einen Platz in der letzten Reihe gefunden.',
    'Der Abt hebt die Hände, der Gesandte des Kaisers verliest eine Urkunde. Der Kaiser schenkt dem Kloster Land, viel Land, rund um den Berg. Die Mönche singen. Und Bruder Anselm schaut mich an und nickt. Nur ganz kurz, aber ich habe es gesehen.',
    'Am Abend sagt er: Wer so gut planen kann, soll auch schreiben lernen. Morgen kommst du in die Schreibstube.'
  ],
  chronik: 'Kilian ritzt den ersten Buchstaben in seine Wachstafel:',
  info: 'Um 1136 gründete Kaiser Lothar III. auf dem heutigen Schloßberg ein Benediktinerkloster. Die ersten Mönche kamen aus Pegau. Gebaut wurde an der Klosterkirche fast hundert Jahre: Der Chor entstand im 12. Jahrhundert, das Langhaus erst im frühen 13. Jahrhundert. Die Mönche beteten achtmal am Tag. Die Vigil um Mitternacht fehlt in Kilians Tagesplan, weil er da schläft. Die Gebetszeiten richteten sich eigentlich nach dem Sonnenstand, im Spiel sind sie vereinfacht.',
  weiter: 'Weiter in die Schreibstube'
},
k2: {
  titel: 'Kapitel 2: Das Marktrecht', jahr: '1143',
  erz: 'Sieben Jahre später. Die Klosterkirche wird größer, am Fuß des Berges entstehen die ersten Höfe.',
  kilian: [
    'Sieben Jahre Schreibstube. Ich kann jetzt Latein lesen, Federn schneiden und Tinte aus Galläpfeln kochen. Meine Finger sind immer schwarz.',
    'Der Abt hat einen Plan. Wer hier oben lebt, braucht Salz, Eisen und Tuch, und dafür muss man bis nach Altenburg oder Zwickau. Warum nicht einen Markt hier, am Fuß unseres Berges? Kaufleute würden kommen, und das Kloster bekäme Zoll und Abgaben.',
    'Doch einen Markt darf nur der König erlauben. Also bin ich losgeritten, zu König Konrad. Wochenlang. Und jetzt bin ich zurück, mit der Urkunde in einer Lederrolle, als wäre sie aus Gold.',
    'Der Abt liest sie vor: Der König erlaubt einen öffentlichen Markt am Ort Kamenicz. Jubel in der Schreibstube!',
    'Aber dann wird Bruder Notker, unser ältester Schreiber, ganz still. Er hält das Pergament gegen das Fenster. Seht ihr das? Hier hat jemand die Schrift abgeschabt und mit schwärzerer Tinte neu geschrieben. Hat jemand die Urkunde des Königs gefälscht? Und was stand dort vorher?'
  ],
  aufgabe: 'Untersucht die Urkunde. Was stand ursprünglich unter der radierten Stelle? Nutzt die Wortliste. Wenn ihr nicht weiterkommt, holt euch Hilfe. Gebt den ganzen radierten Wortlaut ein.',
  hinweise: [
    'Bruder Notker bringt euch eine Kerze. Haltet sie flach an das Pergament: Im Streiflicht verblasst die neue Tinte, und die alte Schrift tritt hervor. Mit dem Knopf „Streiflicht an“ könnt ihr es jetzt ausprobieren.',
    'Achtet auf die hellere, aufgeraute Stelle mitten im Text. Dort wurde geschabt.',
    'Unter der Rasur stehen sechs Wörter. Die Wortliste hilft beim Entziffern.'
  ],
  fast: 'Fast! Ein paar Buchstaben stimmen noch nicht.',
  falsch: 'Das stand nicht unter der Rasur. Seht genauer hin.',
  ende: [
    'Et heredibus eius in perpetuum tenendam. Für den Markgrafen und seine Erben, für immer. Bruder Notker wird bleich. Jemand wollte, dass die Schutzherrschaft über unser Kloster nicht mehr dem Markgrafen gehört, sondern den Mönchen selbst.',
    'Der Abt rollt die Urkunde langsam zusammen und sagt nur: Davon erfährt niemand. Dann schaut er mich an. Ein Junge, der so genau hinsieht, ist zu schade für die Schreibstube.',
    'Ab heute bin ich Marktbote. Ich laufe durch die Dörfer und rufe den Markt aus. Ich schlichte Streit zwischen Salzhändlern und Bauern. Und ich lerne, wie viel ein Scheffel Hafer wert ist.'
  ],
  info: 'Die echte Urkunde von 1143 liegt im Hauptstaatsarchiv Dresden und hat genau diese Rasur. Was ursprünglich dort stand, weiß niemand. Der Wortlaut im Spiel ist erfunden. Das rote Siegel ist eine spätere Fälschung, Schrift, Zeugen und Datum gelten als echt.'
},
k3: {
  titel: 'Kapitel 3: Die Stadt des Kaisers', jahr: '1171–1174',
  erz: 'Dreißig Jahre sind vergangen. Unten am Fluss, bei der Johanniskirche, wächst eine Siedlung. Kaiser Friedrich, den die Italiener Barbarossa nennen, will hier eine Stadt, die nur ihm gehört.',
  kilian: [
    'Ihr erkennt mich kaum, was? Ein paar graue Haare, aber immer noch schnell auf den Beinen.',
    'Unser Markt war ein Erfolg. Zu gut, vielleicht. Jetzt hat der Kaiser selbst ein Auge auf uns geworfen. Sein Vogt ist gekommen, mit Pergament und Plänen, und hat verkündet: Hier soll eine Reichsstadt entstehen.',
    'Und dann hat er nach mir gefragt. Nach dem Marktboten, der jeden Händler, jeden Handwerker und jeden Streit im Umkreis kennt.',
    'Er will wissen, wer wo wohnen soll. Klingt einfach? Ist es nicht! Der Gerber stinkt so, dass der Goldschmied ihn nicht neben sich duldet. Der Pfarrer will seinen Küster nah an der Kirche. Und setzt den Bader nie neben den Müller, die streiten sich seit Jahren um das Wasser.',
    'Ich habe nur einen Versuch. Wenn es schiefgeht, haben wir unzählige wütende Nachbarn.'
  ],
  aufgabe: 'Verteilt die 22 Berufe auf die Häuser der neuen Stadt. Beachtet alle Regeln. Es gibt genau eine Lösung.',
  ende: [
    'Der Vogt studiert den Plan lange. Dann rollt er ihn zusammen, klopft mir auf die Schulter und sagt zu den Männern hinter sich: Das ist euer neuer Ratsmann.',
    'Ratsmann! Ich, der Köhlerjunge. Jetzt darf ich mitreden, wenn es um die Zukunft der Stadt geht. Und ich ahne schon, worüber wir bald reden müssen. Eine Stadt mit Markt und Kaufleuten zieht nicht nur Händler an. Sie zieht auch Neider an.'
  ],
  info: 'Um 1170 entstand unter Kaiser Friedrich I. Barbarossa bei der Johanniskirche eine Siedlung, vermutlich die erste Reichsstadt. Sicher belegt ist das nicht. Die Verteilung der Berufe im Rätsel ist erfunden, aber typisch: Gerber, Färber und Müller brauchten Wasser, Kaufleute lebten am Markt.'
},
k4: {
  titel: 'Kapitel 4: Die Mauer', jahr: 'um 1200–1264',
  erz: 'Um 1200 zieht die Stadt hinunter in die Talaue. Rund um einen neuen Markt mit der Jakobikirche wachsen Häuser aus Holz. 1216 nennt man Chemnitz zum ersten Mal „civitas“, Stadt. Im ersten Zinsregister stehen gerade einmal 15 Bürger.',
  kilian: [
    'Wisst ihr, was eine Stadt von einem Dorf unterscheidet? Nicht der Markt. Nicht die Kirche. Die Mauer.',
    'Jede Nacht höre ich die Geschichten: Räuber, die Höfe anzünden. Ritter, die Kaufleuten auf der Straße auflauern. Und hinter den Hügeln die Markgrafen von Meißen, die längst ein Auge auf unsere reiche kleine Stadt geworfen haben.',
    'Der Rat hat entschieden: Chemnitz bekommt eine Mauer. Und weil ich mehr Stadtpläne im Kopf habe als jeder andere, bin ich jetzt Baumeister. Ich! Aber eine Mauer baut man nicht mit Pergament. Wir brauchen Steine. Tausende Steine.',
    'Also: Ärmel hoch. Wer haut, wer schleppt?'
  ],
  aufgabe: 'Jeder von euch ist zweimal dran und entscheidet jedes Mal: Steine hauen oder Steine transportieren. Gebaut wird nur, was gehauen und auch zur Baustelle gebracht wurde.',
  hauen: 'Im Steinbruch zerschlagen wir den Fels mit Spitzhacken. Holt weit aus, über den Kopf, und schlagt im Bogen nach unten. Und haltet die Hacke gut fest, ich will hier keine Verletzten!',
  tragen: 'Ein Stein auf der Trage ist schwer, und wer stolpert, verliert ihn. Bei jedem Stein erst in die Knie, aufladen, dann ruhig und gerade tragen. Zurück dürft ihr rennen, der nächste Stein wartet.',
  nachDurchgang: '{n} Steine! Gut gemacht. Wer ist als Nächstes dran?',
  fertigWenige: 'Seht euch diesen Haufen an! {a} Steine habt ihr beschafft. Mit Hilfe anderer Bürger kommen noch weitere Steine dazu: Für die Mauer haben wir {b}. Jetzt kommt der schwierige Teil.',
  fertigViele: 'Seht euch diesen Haufen an! {a} Steine liegen auf der Baustelle. Aber ein Teil davon wird für andere Bauten in der Stadt gebraucht. Für die Mauer bleiben uns {b}. Jetzt kommt der schwierige Teil.',
  fertigVier: 'Seht euch diesen Haufen an! {a} Steine liegen auf der Baustelle, alle für die Mauer. Jetzt kommt der schwierige Teil.',
  plan: [
    'Hier ist der Plan. Vier Tore: das Klostertor im Norden, das Johannistor im Osten, das Chemnitzer Tor im Süden und das Nikolaitor im Westen. Im Westen schützt uns der Fluss ein wenig.',
    'Ihr legt fest, wie hoch und wie dick die Mauer an jeder Stelle wird. Aber Vorsicht: Jeder Stein, den ihr an einer Stelle verbaut, fehlt an einer anderen. Und eine Mauer ist immer nur so stark wie ihre schwächste Stelle.'
  ],
  gut: 'Die alten Maurer laufen die Mauer ab, klopfen hier, messen da. Dann nickt der Älteste: So eine Mauer habe ich noch nie gesehen. Da kommt keiner durch.',
  mittel: 'Die Mauer steht, und sie ist ordentlich. Aber der alte Maurer kratzt sich am Kopf und zeigt auf ein paar Stellen. Da hätte ich mehr Steine gelassen.',
  schwach: 'Der alte Maurer sagt nichts. Er drückt nur mit dem Fuß gegen die Mauer, und ein Stein wackelt. Wollt ihr es noch einmal versuchen?',
  gebaut: 'Es hat Jahre gedauert, aber jetzt steht sie: ein Ring aus Stein um unsere Stadt, mehr als anderthalb Kilometer lang. Wenn ich abends oben auf dem Wehrgang stehe, fühle ich mich zum ersten Mal sicher.',
  info: 'Die Chemnitzer Stadtmauer wird 1264 zum ersten Mal erwähnt. Ihr Ring war etwa 1.650 m lang, die Mauer etwa 5,70 m hoch. Der Rote Turm ist bis heute erhalten.'
},
k5: {
  titel: 'Kapitel 5: Die Wettiner kommen', jahr: 'um 1307',
  erz: 'Um 1307. Der Kaiser ist weit weg, die Markgrafen von Meißen aus dem Haus Wettin sind nah. Sie wollen die Reichsstadt Chemnitz für sich.',
  kilian: [
    'Sie sind da. Heute Morgen haben die Bauern es gemeldet: Reiter mit den Farben der Wettiner, Fußvolk, Leitern, Karren voller Waffen.',
    'Ich bin jetzt Hauptmann der Verteidigung. Ein Baumeister kennt seine Mauer am besten, sagt der Rat. Also kenne ich auch ihre Schwachstellen.',
    'Hört gut zu. Oben auf dem Turm sitzt der Türmer. Er sieht alles. Wenn der Feind ein Tor angreift, bläst er ein Signal, und jedes Tor hat sein eigenes. Ihr müsst die Signale kennen wie eure eigenen Namen. Wenn es losgeht, bleibt keine Zeit zum Nachdenken.'
  ],
  signale: 'Tippt auf jedes Tor und hört euch sein Signal an. So oft ihr wollt.',
  werfen: 'Steine haben wir genug, ihr habt sie ja selbst gehauen. Haltet das Handy fest in der Wurfhand, holt aus und werft kräftig, ohne loszulassen!',
  start: 'Seid ihr bereit? Wenn ihr auf Start drückt, gibt es kein Zurück. Voller Einsatz ist gefragt, ansonsten endet die Geschichte der Stadt hier.',
  signal: 'Der Türmer bläst! Welches Tor wird angegriffen? Lauft!',
  amTor: 'Sie klettern die Leitern hoch! Werft! Werft!',
  zurueck: 'Sie weichen zurück! Schnell zurück zur Stadtmitte!',
  gut: 'Sie ziehen ab! Die Wettiner ziehen ab! Die Mauer hat gehalten, und ihr wart schneller als jeder Feind. Ein paar Scheunen vor dem Tor brennen, aber die Stadt steht. {n} % unserer Stadt sind erhalten.',
  mittel: 'Sie sind weg, aber sie haben uns hart getroffen. An zwei Stellen waren sie schon über der Mauer, ganze Gassen sind zerstört. {n} % unserer Stadt sind erhalten.',
  schwach: 'Ich kann es kaum ansehen. Sie sind abgezogen, aber die halbe Stadt liegt in Trümmern. Die Menschen schlafen in Zelten und Scheunen. Nur {n} % unserer Stadt sind erhalten.'
},
k6: {
  titel: 'Kapitel 6: Feuer!', jahr: '1333',
  erz: 'Die Jahre nach dem Kampf. Wo Steinhäuser standen, stehen jetzt schnell gezimmerte Holzhäuser. Sie sind billig, sie sind schnell gebaut, und sie brennen wie Zunder.',
  uebergang: [
    'Wir haben geflickt, was zu flicken war. Holz, überall Holz. Ich habe den Rat gewarnt: Eine Stadt aus Holz ist eine Stadt aus Brennholz. Aber Steine sind teuer, und die Menschen brauchten ein Dach über dem Kopf, sofort.',
    'Ich hatte Recht. Leider.'
  ],
  nacht: 'Eine Nacht im Jahr 1333. Die Stadt schläft. Dann ertönt vom Turm ein Signal, das noch niemand gehört hat.',
  kilian: [
    'Feuer! Feuer in der Stadt! Alle aus den Betten!',
    'Ihr da, zu mir! Ich bin Löschmeister, und ihr seid meine Mannschaft. Einen Brunnen haben wir, und Eimer. Stellt euch in einer Reihe auf, Hand an Hand bis zum Feuer. Jeder Tropfen zählt. Wer verschüttet, lässt ein Haus brennen.'
  ],
  probe: 'Probiert zuerst aus, wie viel Wasser beim Weitergeben verloren geht. Diese Runde zählt nicht.',
  start: 'Gut. Jetzt gilt es. Drei Runden, und keine Pause dazwischen. Los!',
  viel: 'Zisch! Das Feuer weicht zurück! Weiter so!',
  wenig: 'Das meiste ist im Dreck gelandet! Ruhiger! Die Flammen springen aufs nächste Dach!',
  gut: 'Der Morgen dämmert. Rauch überall, ihr seid schwarz vor Ruß. Aber ihr habt es geschafft: {n} % der Stadt habt ihr vor den Flammen gerettet. Die Menschen weinen vor Erleichterung.',
  mittel: 'Als die Sonne aufgeht, sehen wir das Ausmaß. Viele Häuser sind verloren, aber {n} % der Stadt stehen noch. Ohne euch wäre alles verbrannt.',
  schwach: 'Die Stadt ist ein Feld aus Asche. Nur {n} % stehen noch. Aber niemand ist umgekommen, weil ihr bis zum Schluss gekämpft habt. Wir bauen neu auf. Wir haben das schon einmal geschafft.',
  info: '1333 brannte Chemnitz, 1379, 1389 und 1395 folgten weitere Brände. Feuer war die größte Gefahr für mittelalterliche Städte, weil die meisten Häuser aus Holz waren und eng beieinander standen.'
},
k7: {
  titel: 'Kapitel 7: Weißes Leinen', jahr: '1357',
  erz: '1357. Die Stadt baut wieder auf, aber die Kassen sind leer. Und seit Jahren gehört Chemnitz nicht mehr dem Kaiser, sondern den Markgrafen von Meißen.',
  kilian: [
    'Wir brauchen Geld. Viel Geld. Und ich glaube, ich weiß, woher.',
    'Schaut euch um: Fast jede Familie hier webt. Leinen aus Flachs, grau und hart, wenn es vom Webstuhl kommt. Weiß wird es erst, wenn man es wochenlang auf der Wiese auslegt, mit Wasser begießt und von der Sonne bleichen lässt. Und weißes Leinen ist viel mehr wert.',
    'Wir haben den Fluss. Wir haben die Wiesen. Was wir nicht haben, ist das Recht dazu.',
    'Ausgerechnet die Wettiner müssen es uns geben. Die Leute, deren Leitern wir von unserer Mauer gestoßen haben.',
    'Heute kommt ihr Gesandter. Er will sehen, ob wir eine Bleiche führen können. Die Weber bringen ihre Bahnen, und ich muss sie richtig auf der Wiese auslegen. Helft ihr mir ein letztes Mal?'
  ],
  aufgabe: 'Legt die vier Leinenbahnen auf die Bleichwiese. Die Zahlen am Rand zeigen, wie viele Felder in jeder Reihe und Spalte bedeckt sind. Die Bahnen dürfen sich nicht berühren, auch nicht über Eck, denn der Bleicher braucht Wege dazwischen.',
  ende: [
    'ZEHN MEILEN! Der Gesandte liest es von der Wiese ab und lacht. Dann zieht er eine Urkunde aus seinem Mantel. Die hat er die ganze Zeit dabeigehabt.',
    'Im Umkreis von zehn Meilen darf niemand außer Chemnitz Leinen bleichen. Wer hier webt, muss sein Leinen zu uns bringen. Flachs, Garn und rohes Leinen dürfen nicht aus dem Land gebracht werden.',
    'Ihr wisst, was das bedeutet? Jedes Stück Leinen aus dem ganzen Land geht durch unsere Hände. Die Feinde von gestern machen uns reich.',
    'Und ich? Ich bin Bleichmeister. Der letzte Titel, den ich je tragen werde.'
  ],
  info: 'Am 14. Dezember 1357 verliehen die Markgrafen von Meißen Chemnitz das Bleichprivileg. Damit begann der Aufstieg der Stadt zum Textilzentrum. Das Original liegt im Stadtarchiv Chemnitz.'
},
finale: {
  kilian: ['Wir sind am Ende angekommen. Schaut in meine Chronik: Sieben Buchstaben, einer für jedes Kapitel unserer Stadt. Zusammen ergeben sie das Wort, das alles beschreibt, was wir gemeinsam gebaut haben.'],
  aufgabe: 'Gebt das Lösungswort ein.',
  falsch: 'Nein, das ist es nicht. Lest die Buchstaben noch einmal in der Reihenfolge der Kapitel.',
  richtig: ['Civitas. Stadt. So hat man Chemnitz 1216 zum ersten Mal genannt. Aus einem Kloster auf dem Berg und einem Markt am Fluss ist eine Stadt geworden, mit Mauer, Rat und Bleiche. Und ihr wart dabei.']
},
epilog: {
  kilian: [
    'Ihr habt euch sicher gewundert. Ein Junge, der 1136 Ziegen melkt und 1357 noch Leinen bleicht? Das sind über 220 Jahre. So alt wird kein Mensch.',
    'Ich verrate euch ein Geheimnis: Es gab nicht einen Kilian. Es gab viele. Den Jungen, der beim Kloster half. Die Schreiber, die Marktleute, die Ratsherren. Die Maurer, die Steine schleppten, und die Frauen und Männer, die nachts in der Eimerkette standen. Sieben, acht Generationen, die alle ein Stück dieser Stadt gebaut haben.',
    'Und noch etwas muss ich gestehen. Nicht alles, was ich euch erzählt habe, ist genau so passiert. Mal sehen, ob ihr wisst, was wirklich geschah.'
  ],
  quiz: [
    { k: 'Kapitel 1 · Kloster', f: 'Welcher Orden schickte die ersten Mönche nach Chemnitz?', o: ['Benediktiner', 'Zisterzienser', 'Franziskaner', 'Dominikaner'], l: 'Benediktiner. Die Mönche kamen aus dem Kloster Pegau und lebten nach der Regel „bete und arbeite“.' },
    { k: 'Kapitel 1 · Kloster', f: 'Wie lange baute man an der ersten Klosterkirche?', o: ['Fast 100 Jahre', 'Einen Sommer', 'Etwa 10 Jahre', 'Sie wurde nie begonnen'], l: 'Fast 100 Jahre. Der Chor entstand in der zweiten Hälfte des 12. Jahrhunderts, das Langhaus erst im frühen 13. Jahrhundert.' },
    { k: 'Kapitel 2 · Marktrecht', f: 'Was verlieh König Konrad III. dem Ort im Jahr 1143?', o: ['Marktrecht', 'Stadtrecht', 'Münzrecht', 'Bergrecht'], l: 'Marktrecht. Laut Urkunde sollten die Bewohner des Marktes in allen Provinzen des Reiches keinen Zoll zahlen. So wollte man Fernhändler nach Chemnitz locken.' },
    { k: 'Kapitel 2 · Marktrecht', f: 'Was ist an der Originalurkunde von 1143 verdächtig?', o: ['Das Siegel ist eine spätere Fälschung', 'Sie ist auf Papier geschrieben', 'Sie ist auf Deutsch geschrieben', 'Das Jahr fehlt'], l: 'Das Siegel ist eine spätere Fälschung. Dazu ist eine Stelle radiert und überschrieben, genau wie im Rätsel. Der Wortlaut unter der Rasur im Spiel ist erfunden.' },
    { k: 'Kapitel 3 · Stadt', f: 'Wem unterstand die junge Stadt Chemnitz?', o: ['Dem Kaiser und dem Reich', 'Dem Bischof von Meißen', 'Dem Abt des Klosters', 'Dem König von Böhmen'], l: 'Dem Kaiser und dem Reich. Um 1290 heißt Chemnitz eine Stadt, die zum Reich gehört. Dass Barbarossa sie selbst gegründet hat, vermuten Historiker nur.' },
    { k: 'Kapitel 3 · Stadt', f: 'Wie viele Bürger nennt das erste Zinsregister der Stadt im frühen 13. Jahrhundert?', o: ['15', '5', '150', '1.500'], l: '15. Die Stadt fing klein an: Zuerst waren nur der Markt und die Lange Straße bebaut.' },
    { k: 'Kapitel 4 · Mauer', f: 'Wann wird die Chemnitzer Stadtmauer zum ersten Mal erwähnt?', o: ['Um 1260', '1143', '1450', '1618'], l: 'Um 1260. Damals lag die Johanniskirche „außerhalb der Mauern“.' },
    { k: 'Kapitel 4 · Mauer', f: 'Welcher Turm der alten Stadtbefestigung steht noch heute?', o: ['Der Rote Turm', 'Der Johannisturm', 'Der Klosterturm', 'Der Pulverturm'], l: 'Der Rote Turm. Er ist das älteste erhaltene Bauwerk der Innenstadt.' },
    { k: 'Kapitel 5 · Wettiner', f: 'Wo fiel 1307 die Entscheidung zwischen den Wettinern und dem König?', o: ['Bei Lucka in Thüringen', 'Vor den Mauern von Chemnitz', 'In Dresden', 'In Prag'], kilian: 'Bei Lucka. Der Angriff auf unsere Mauer? Den habe ich erfunden. Die Wettiner haben Chemnitz nie gestürmt. Die Entscheidung fiel weit weg, am 31. Mai 1307 bei Lucka in Thüringen. Dort besiegte Markgraf Friedrich von Meißen das Heer des Königs. Aber ich wollte, dass ihr spürt, wie es ist, eine Stadt zu verteidigen.' },
    { k: 'Kapitel 5 · Wettiner', f: 'Wer nahm Stadt und Kloster 1308 unter seinen Schutz?', o: ['Markgraf Friedrich der Freidige von Meißen', 'König Albrecht I.', 'Der Abt von Pegau', 'Der Herzog von Böhmen'], l: 'Markgraf Friedrich der Freidige. Ab 1308 gehörte Chemnitz den Wettinern, ganz ohne Kampf um die Mauer.' },
    { k: 'Kapitel 6 · Brand', f: 'In welchem Jahr brannte Chemnitz, wie im Spiel?', o: ['1333', '1143', '1500', '1631'], l: '1333. Weitere große Brände folgten 1379, 1389 und 1395.' },
    { k: 'Kapitel 6 · Brand', f: 'Warum brannten mittelalterliche Städte so leicht?', o: ['Die Häuser waren meist aus Holz und eng gebaut', 'Es gab keine Brunnen', 'Die Mauer hielt den Wind ab', 'Man heizte mit Öl'], l: 'Holz und Enge. Ein Funke genügte, und das Feuer sprang von Dach zu Dach.' },
    { k: 'Kapitel 7 · Bleiche', f: 'Was wurde auf den Chemnitzer Bleichwiesen gebleicht?', o: ['Leinen', 'Wolle', 'Leder', 'Papier'], l: 'Leinen aus Flachs. Wochenlang lag es auf der Wiese, wurde begossen und von der Sonne gebleicht.' },
    { k: 'Kapitel 7 · Bleiche', f: 'Was erlaubte das Bleichprivileg von 1357?', o: ['Nur diese Bleiche durfte es geben, niemand sonst im Umkreis von zehn Meilen', 'Steuerfreiheit für alle Bürger', 'Eigene Münzen zu prägen', 'Leinen ohne Zoll auszuführen'], l: 'Das Monopol. In Wahrheit bekamen es vier Männer aus Freiberg, Mittweida und Chemnitz. Kilian, den Bleichmeister, gab es nicht.' }
  ],
  abschied: [
    'Wenn ihr heute durch Chemnitz geht, schaut genau hin. Der Rote Turm stammt noch aus unserer Zeit. Auf dem Schloßberg steht die Kirche des Klosters. Und am Markt, wo ich einst den Markt ausrief, treffen sich die Menschen bis heute.',
    'Die Stadt gehört jetzt euch. Passt gut auf sie auf.'
  ]
}
};
