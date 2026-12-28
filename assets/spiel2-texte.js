// Alle Texte von Spiel 2, übernommen aus dem abgestimmten Textdokument.
// "wer" ist der Sprecher oder die Rolle des Textes, **fett** und *kursiv* sind erlaubt.
// Werte in "sofort" und "spaeter": [Wald, Wohlstand, Ansehen].
window.TEXT2 = {
 "start": {
  "titel": "Startbildschirm",
  "teile": [
   {
    "wer": "Titel",
    "text": [
     "Wie viel Wald ist Silber wert?"
    ]
   },
   {
    "wer": "Untertitel",
    "text": [
     "Mit Agricola und Carlowitz durch Chemnitz"
    ]
   },
   {
    "wer": "Hinweis vor dem Start",
    "text": [
     "Dieses Spiel führt euch in den Lichthof des TIETZ und ins Neue Rathaus. Ihr könnt es deshalb nur werktags spielen: Montag bis Donnerstag von 8:30 bis 18 Uhr, Freitag von 8:30 bis 16 Uhr. Startet Montag bis Donnerstag spätestens um 16 Uhr, freitags spätestens um 14 Uhr. Am Wochenende und an Feiertagen warten die anderen Spiele auf euch.",
     "Ihr braucht etwa zwei Stunden, ein geladenes Handy und Schuhe, in denen ihr rennen könnt. Startpunkt ist die Johanniskirche."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Wir sind bereit"
    ]
   }
  ]
 },
 "prolog": {
  "titel": "Prolog: Ein Brief aus Freiberg",
  "teile": [
   {
    "wer": "Bild",
    "text": [
     "Carlowitz am Schreibtisch, Kerze, Papierstapel, vor dem Fenster ein kahler Hang im Schnee (eigene Zeichnung)."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Freiberg, Winter 1712. Die Schmelzhütten rauchen Tag und Nacht. Auf den Hügeln ringsum stehen Baumstümpfe im Schnee."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Kommt herein und schließt die Tür. Die Wärme kostet Holz.",
     "Mein Name ist Hans Carl von Carlowitz. Ich bin Oberberghauptmann, mir untersteht der Bergbau in ganz Sachsen. Alle fragen mich nach Silber. Niemand fragt nach dem Holz. Dabei stützt Holz jeden Stollen, und Holzkohle schmilzt jedes Erz. Ohne Wald bleibt das Silber im Berg.",
     "Ich schreibe ein Buch darüber. Eine Frage lässt mir keine Ruhe: Wie viel Wald ist Silber wert?",
     "Gestern fiel mir aus einem alten Folianten ein Brief entgegen. Er ist über 150 Jahre alt, und er trägt einen Namen, den hier jeder Bergmann kennt: Georgius Agricola. Lest selbst."
    ]
   },
   {
    "wer": "Agricolas Brief",
    "text": [
     "An den, der nach mir fragt.",
     "Zwölf Bücher habe ich über den Bergbau geschrieben. Das dreizehnte habe ich keinem Drucker gegeben. Es handelt von dem, was der Bergbau kostet.",
     "Ich habe es in sieben Blätter geteilt und in Chemnitz versteckt. Wer ein Blatt hütet, soll es weitergeben. Und wenn ein Versteck vergeht, soll er ein neues suchen. So bleibt das Buch in der Stadt, solange es Menschen gibt, die genau hinsehen.",
     "G. A."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Sieben Blätter! Und jede Zeit hat sie neu versteckt. Ich bin alt, meine Knie sind es auch, und eure Stadt kenne ich nicht. Ich weiß nicht, welche Türme bei euch noch stehen.",
     "Aber ihr könnt hingehen und nachsehen. Seid meine Augen. Findet das dreizehnte Buch, bevor meines in Druck geht.",
     "Ich warne euch: Agricola macht es niemandem leicht. Ihr werdet zählen, suchen und rechnen. Einmal werdet ihr rennen müssen. Und immer wieder werdet ihr entscheiden müssen, was mit dem Wald geschieht. Dabei wird euch niemand sagen, was richtig ist. Auch ich nicht.",
     "Kommt ihr mit?"
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Wir suchen das Buch"
    ]
   },
   {
    "wer": "Danach",
    "text": [
     "„Wie heißt euer Team?“ (Eingabe)"
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "[Teamname]. Gut, das schreibe ich mir auf. Agricolas erster Hinweis lautet: *Beginnt vor den Mauern, bei der ältesten Tür.* Damit kann nur die Johanniskirche gemeint sein."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Zur Johanniskirche"
    ]
   }
  ]
 },
 "rat": {
  "titel": "So erklärt das Spiel den Rat",
  "teile": [
   {
    "wer": "",
    "text": [
     "Dieser Text erscheint einmal, direkt vor der ersten Holzfrage."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ihr habt ein Blatt gefunden, und schon will es etwas von euch. Auf der Rückseite steht eine Frage an den Rat der Stadt. Der Rat seid ab jetzt ihr.",
     "Drei Dinge müsst ihr im Blick behalten: den **Wald**, den **Wohlstand** und das **Ansehen** der Stadt. Jede Entscheidung verändert sie. Manche Folgen seht ihr sofort, andere erst an der nächsten Station.",
     "Der Wald wächst nach, aber nur, solange es Wald gibt. Je weniger Bäume stehen, desto langsamer kommen neue.",
     "Behaltet auch die Leute im Blick. Ein armer oder ein ungeliebter Rat bleibt nicht lange im Amt.",
     "Eure Rätsel werden dadurch nicht leichter oder schwerer. Sprecht miteinander, und stimmt dann ab."
    ]
   },
   {
    "wer": "Anzeige",
    "text": [
     "Wald 60 · Wohlstand 45 · Ansehen 50"
    ]
   }
  ]
 },
 "s1": {
  "titel": "Station 1: Johanniskirche, „Vor den Mauern“",
  "teile": [
   {
    "wer": "Bild",
    "text": [
     "Ausschnitt aus Asters Stadtplan von 1789 mit der Kirche vor dem Johannistor (gemeinfrei)."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Ihr steht vor der alten Stadt, nicht in ihr. Wer hier wohnte, hörte abends, wie sich drüben die Tore schlossen."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Sie steht also noch! In meiner Zeit lag diese Kirche draußen vor dem Tor, zwischen Gärten und Gräbern.",
     "Zu dieser Kirche hat Agricola vier Fenster gezeichnet und ein paar Zeilen dazu geschrieben. Seht selbst."
    ]
   }
  ]
 },
 "s1r": {
  "titel": "Rätsel: Folgt der Sonne",
  "teile": [
   {
    "wer": "Agricolas Hinweis",
    "text": [
     "Dieses Haus hat vier Gesichter, und jedes schaut mit anderen Augen in die Welt. Folgt der Sonne von ihrem Aufgang bis dorthin, wo sie niemals steht. Zählt die Augen."
    ]
   },
   {
    "wer": "Carlowitz (Wahl)",
    "text": [
     "So schrieb man vor 150 Jahren. Kommt ihr mit seinen alten Worten zurecht, oder soll ich sie euch übersetzen?"
    ]
   },
   {
    "wer": "Wahl",
    "text": [
     "Wir knobeln selbst (Rätselprofis)",
     "Carlowitz soll übersetzen (leichter)",
     "Das gilt für alle Rätsel. Ihr könnt jederzeit im Menü wechseln."
    ]
   },
   {
    "wer": "Carlowitz (Übersetzung)",
    "text": [
     "Agricola war Arzt. Er ist um seine Kranken herumgegangen und hat sie von allen Seiten betrachtet, bevor er ein Wort sagte. Genau das verlangt er jetzt von euch."
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Ihr seht vier gezeichnete Fensterformen. Jede gehört zu einer Seite der Kirche. Geht einmal außen herum, findet jede Form und zählt, wie oft sie dort vorkommt. Gebt die vier Zahlen im Lauf der Sonne ein."
    ]
   },
   {
    "wer": "Unter den Zeichnungen",
    "text": [
     "Spitzbogenfenster · bodentiefe Doppelfenster (jede Gruppe zählt als eins) · großes rundes Fenster · hohe Sprossenfenster"
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Die Sonne geht im Osten auf. Mittags steht sie im Süden, abends im Westen. Im Norden seht ihr sie bei uns nie."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Die Reihenfolge heißt Osten, Süden, Westen, Norden. Der Turm mit dem Portal steht im Westen, der Chor liegt gegenüber."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Osten: Spitzbogenfenster. Süden: Doppelfenster. Westen: rundes Fenster. Norden: Sprossenfenster. Zählen müsst ihr selbst."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Agricola hätte euch noch einmal um den Patienten geschickt. Stimmt die Reihenfolge? Und habt ihr jede Seite ganz gesehen?"
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "3-2-1-4"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Drei, zwei, eins, vier! Es knistert. Das erste Blatt öffnet sich."
    ]
   },
   {
    "wer": "Agricolas Blatt",
    "text": [
     "Geht nun zum Portal am Turm und schaut nach oben. Die Steinstäbe kreuzen sich wie Äste. Der Steinmetz hat einen Wald nachgebaut.",
     "Ich habe hier gestanden und mich gefragt: Kann Holz zu Stein werden? Nicht durch einen Meißel, sondern ganz von allein? Die Leute haben gelacht. Dann habe ich ihnen gezeigt, was die Bauern beim Pflügen fanden."
    ]
   },
   {
    "wer": "Buchstabe",
    "text": [
     "U · **Jahr:** 1264"
    ]
   }
  ]
 },
 "s1m": {
  "titel": "Etwas zum Mitnehmen",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Bevor ihr geht: Schaut euch den Stein des Turms von nahem an. Rot und hell, voller kleiner Löcher. Macht ein Foto davon. Ich habe das Gefühl, dass wir diesem Stein noch einmal begegnen."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Stein fotografieren"
    ]
   },
   {
    "wer": "Nach dem Foto",
    "text": [
     "Gut. Verwahrt es, als wäre es Silber."
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Die Johanniskirche wird 1264 zum ersten Mal erwähnt. Heute stammt vieles an ihr aus späteren Umbauten. Agricola beschrieb 1546 als Erster die versteinerten Bäume von Chemnitz. Der Brief und das dreizehnte Buch sind erfunden."
    ]
   }
  ]
 },
 "q1": {
  "titel": "1546: Acker oder Wald?",
  "vorher": [
   {
    "wer": "Erzähler",
    "text": [
     "1546. Georgius Agricola ist zum ersten Mal Bürgermeister. Vor den Mauern wächst die Vorstadt, und das Korn wird knapp. Ein Stück des Ratswalds könnte Ackerland werden."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Wo Wald gerodet wird, wächst danach Korn. Ein hungriges Kind kann keine Eicheln essen. Der Boden gehört denen, die heute leben."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Einen Baum fällt ihr an einem Vormittag. Bis er wieder so dasteht, seid ihr längst begraben. Korn kann man kaufen, Zeit nicht."
    ]
   }
  ],
  "antworten": [
   {
    "text": "A: Wir roden. Die Stadt braucht Brot.",
    "sofort": [
     -15,
     10,
     5
    ],
    "sofortText": "Drei Wochen lang hört man die Äxte bis zum Markt. Im Sommer steht dort Roggen, und beim Bäcker wird die Schlange kürzer.",
    "spaeter": [
     0,
     3,
     0
    ],
    "spaeterText": "Die neuen Felder bringen Pacht. Der Kämmerer lächelt zum ersten Mal seit Jahren."
   },
   {
    "text": "B: Der Wald bleibt. Wir kaufen Korn, auch wenn es teuer ist.",
    "sofort": [
     3,
     -8,
     -3
    ],
    "sofortText": "Die Stadtkasse leert sich Sack für Sack. Auf dem Markt murrt einer: Von Bäumen wird niemand satt.",
    "spaeter": [
     3,
     0,
     3
    ],
    "spaeterText": "Die jungen Buchen stehen dicht. Und derselbe Mann vom Markt ist froh, dass er im Herbst seine Schweine in den Wald treiben darf."
   }
  ],
  "frage": "Was beschließt ihr?"
 },
 "w1": {
  "titel": "Weiter zu Station 2",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Auf dem Rand des Blattes steht noch etwas: *Sucht den Wald, der niemals brennt.* Ein Wald, der nicht brennt? Den hätte ich gern. Bei euch soll er in einem großen Haus stehen, das TIETZ heißt."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Geht zum TIETZ in der Moritzstraße 20 und dort in den Lichthof. Der Eintritt in den Lichthof ist frei."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Wir sind im Lichthof"
    ]
   }
  ]
 },
 "s2": {
  "titel": "Station 2: Versteinerter Wald, „Holz oder Stein?“",
  "teile": [
   {
    "wer": "Bild",
    "text": [
     "eigenes Foto der Stämme im Lichthof, ohne Personen."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Mitten in der Stadt steht ein Wald. Kein Blatt bewegt sich. Bitte schaut nur mit den Augen: Fasst nichts an und betretet das Steinbeet nicht."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Beschreibt mir, was ihr seht. Stämme? Mit Rinde und Astlöchern? Und ihr sagt, sie sind aus Stein?",
     "Dann hatte Agricola recht. Sie sehen aus, als hätte jemand die Zeit angehalten."
    ]
   },
   {
    "wer": "Agricolas Hinweis",
    "text": [
     "Vier dieser Bäume kenne ich beim Namen. Findet sie, und jeder gibt euch ein Zeichen. Danach stellt euch dorthin, wo ich stand, als ich sie zeichnete."
    ]
   }
  ]
 },
 "s2a": {
  "titel": "Rätsel, Teil 1: Die Waldinventur",
  "teile": [
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Hier sind vier Ausschnitte aus Rinde und Stein. Sucht die Stämme dazu. Tippt auf „Gefunden“, wenn sich alle im Team einig sind."
    ],
    "liste": [
     "**Der Riese:** „Mein Fuß ist so breit, dass ihr zu mehreren um mich herumstehen müsstet.“ **Zeichen:** Hammer",
     "**Der Längste:** „Ich reiche fast bis unter das Dach. Legt den Kopf in den Nacken.“ **Zeichen:** Flamme",
     "**Die Rote:** „Ich bin schlank und glatt, und meine Farbe verrät mich.“ **Zeichen:** Krone",
     "**Der Armstumpf:** „Einen dicken Ast hatte ich. Übrig blieb nur der Ansatz.“ **Zeichen:** Blatt"
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Vier Stämme sprechen mit euch. Findet sie, und jeder gibt euch sein Zeichen. Tippt auf „Gefunden“, wenn sich alle im Team einig sind."
    ]
   },
   {
    "wer": "Wenn alle gefunden sind",
    "text": [
     "Vier Bäume, vier Zeichen. Aber in welcher Reihenfolge?"
    ]
   }
  ]
 },
 "s2b": {
  "titel": "Rätsel, Teil 2: Wo stand Agricola?",
  "teile": [
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Diese Zeichnung zeigt dieselben vier Stämme als Schatten. Sie stimmt nur von einer einzigen Stelle am Beet. Findet die Stelle und lest die vier Zeichen von links nach rechts ab."
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "So sah ich sie, und nur von einer einzigen Stelle sieht man sie so. Lest ihre Zeichen, wie man eine Zeile liest."
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Geht langsam um das Beet herum und haltet die Zeichnung neben den echten Wald. Achtet darauf, wer vor wem steht."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Beginnt mit dem Riesen. In der Zeichnung steht er ganz rechts."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Der Plan zeigt das Beet von oben und die Stelle, an der Agricola stand. Die vier dunklen Punkte sind eure Bäume. Ganz links steht der Armstumpf, ganz rechts der Riese."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Von dort sieht der Wald anders aus. Vielleicht steht ihr auf der falschen Seite?"
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "Blatt, Krone, Flamme, Hammer (Armstumpf, Rote, Längster, Riese)"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Agricolas Blatt",
    "text": [
     "Lest die vier Zeichen als Geschichte: Erst wächst das Blatt. Dann will die Krone Silber. Dann brennt die Flamme im Ofen. Und am Ende bleibt der Hammer, der auf Stein schlägt.",
     "Ich habe über den Bergbau nur Gutes geschrieben, und ich stehe dazu. Doch vor diesen Bäumen wurde ich still. Ein ganzer Wald kann verschwinden. Hier ist der Beweis."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Auf eurer Tafel steht, wie alt dieser Wald sein könnte. Ich schreibe die Zahl lieber klein an den Rand."
    ]
   },
   {
    "wer": "Buchstabe",
    "text": [
     "W · **Jahr:** vor vielen vielen Jahren"
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Vor vielen vielen Jahren begrub ein Vulkan im Gebiet des heutigen Zeisigwalds einen Wald. Kieselsäure drang in das Holz ein und machte es zu Stein. Genau dort, über dem versteinerten Wald, lag später der Ratswald, aus dem Chemnitz sein Holz holte."
    ]
   }
  ]
 },
 "q2": {
  "titel": "1557: Kohle für Freiberg?",
  "vorher": [
   {
    "wer": "Erzähler",
    "text": [
     "1557. Agricola ist seit zwei Jahren tot. Die Freiberger Schmelzhütten fressen Holzkohle. In nur einem Vierteljahr rollen 5.377 Wagen aus dem Erzgebirge dorthin. Nun klopft ein Händler aus Freiberg ans Chemnitzer Rathaus und legt einen Beutel Münzen auf den Tisch."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Ohne Metall kein Pflug, kein Messer, keine Münze. Der Wald wächst von allein, das Silber muss man holen. Verkauft, solange Freiberg so gut bezahlt!"
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ich kenne diese Öfen, sie sind nie satt. Heute zahlt der Händler gut. Morgen steht er vor Stümpfen und kauft woanders."
    ]
   }
  ],
  "antworten": [
   {
    "text": "A: Wir unterschreiben den großen Liefervertrag.",
    "sofort": [
     -18,
     16,
     3
    ],
    "sofortText": "Der Händler verbeugt sich tief. Schon am nächsten Morgen rauchen im Ratswald die Meiler.",
    "spaeter": [
     -5,
     0,
     -3
    ],
    "spaeterText": "Der Regen hat an den kahlen Hängen die Erde fortgespült. Unten im Dorf stehen die Keller voller Schlamm."
   },
   {
    "text": "B: Wir liefern jedes Jahr eine feste Menge, mehr nicht.",
    "sofort": [
     -8,
     7,
     0
    ],
    "sofortText": "Der Händler rechnet, seufzt und schlägt ein. Ein kleines Geschäft ist auch ein Geschäft.",
    "spaeter": [
     0,
     0,
     2
    ],
    "spaeterText": "Die Wagen kommen pünktlich, die Münzen auch. Man sagt: Auf Chemnitz ist Verlass."
   },
   {
    "text": "C: Wir lehnen ab.",
    "sofort": [
     3,
     -10,
     -3
    ],
    "sofortText": "Der Händler nimmt seinen Beutel wieder mit. Man hört ihn auf der Treppe noch lachen.",
    "spaeter": [
     0,
     -3,
     3
    ],
    "spaeterText": "Die Nachbarstadt baut sich vom Freiberger Geld ein neues Brauhaus. Aber ihre Leute kommen jetzt zu euch, um im Schatten zu sitzen."
   }
  ],
  "frage": "Wie antwortet ihr dem Händler?"
 },
 "w2": {
  "titel": "Weiter in die Stadt",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Nun geht hinein in die Stadt. Agricola schreibt: *Mein Gesicht findet ihr am Markt. Was daneben steht, ist der Schlüssel.*"
    ]
   },
   {
    "wer": "Carlowitz (nur leicht)",
    "text": [
     "Sucht unter den Arkaden am Rand des Marktes."
    ]
   },
   {
    "wer": "Carlowitz (nur Profi)",
    "text": [
     "Eine so hohe Gestalt lässt sich nicht gern nassregnen. Er hat sich am Rand des Marktes versteckt."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Zum Markt"
    ]
   }
  ]
 },
 "x1": {
  "titel": "Unterwegs: Der Schmied am Saxoniabrunnen (freiwillig)",
  "teile": [
   {
    "wer": "Erscheint auf dem Johannisplatz.",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Halt, bleibt kurz stehen. Hier war das Johannistor. Eben wart ihr noch Vorstadt, ab jetzt seid ihr Stadt.",
     "Und wer sitzt da? Ein Schmied und eine Spinnerin. Metall und Garn, davon lebt Chemnitz. Aber fragt den Schmied einmal nach seinem Vorgänger."
    ]
   },
   {
    "wer": "Carlowitz (nur leicht)",
    "text": [
     "Die Tafel am Brunnen weiß Bescheid."
    ]
   },
   {
    "wer": "Frage",
    "text": [
     "Was geschah 1941 mit dem ersten Schmied?"
    ],
    "liste": [
     "Er wurde gestohlen.",
     "**Er wurde abgenommen und für den Krieg eingeschmolzen.** (richtig)",
     "Er kam ins Museum.",
     "Er stürzte bei einem Sturm um."
    ]
   },
   {
    "wer": "Falsch",
    "text": [
     "Lest noch einmal auf der Tafel nach. Die Wahrheit ist trauriger."
    ]
   },
   {
    "wer": "Richtig",
    "text": [
     "Eingeschmolzen für den Krieg. Ein Schmied, aus dem Waffen werden sollten. Seit 2013 sitzt ein neuer hier. Merkt euch die Geschichte. Am Alten Rathaus wird man euch fragen, ob das Metall daran schuld ist."
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Das Johannistor wurde 1805 als erstes der vier Stadttore abgebrochen."
    ]
   },
   {
    "wer": "Buttons",
    "text": [
     "Weiter zum Markt · Überspringen"
    ]
   }
  ]
 },
 "s3": {
  "titel": "Station 3: Agricola-Büste, „Das Codebuch“",
  "teile": [
   {
    "wer": "Bild",
    "text": [
     "Agricolas Porträt (gemeinfrei) neben einem Blatt voller Zahlen."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Aus Bronze schaut er über den Platz. Neben ihm hängt eine Tafel aus Stein, acht Zeilen lang."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Da ist er ja! Sagt, wie sieht er aus? Streng? Ich habe jedes seiner Bücher gelesen, aber gegenüberstehen durfte ich ihm nie. Als ich geboren wurde, war er schon lange tot.",
     "Auf diesem Blatt steht kein einziges Wort, nur Zahlen. Er muss Angst gehabt haben, dass es jemand liest."
    ]
   }
  ]
 },
 "s3r": {
  "titel": "Rätsel: Das Codebuch",
  "teile": [
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Die Tafel neben der Büste ist euer Schlüssel. Entziffert Agricolas Nachricht."
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Kein Wort, nur Zahlen. Wer lesen will, was ich schrieb, muss lesen, was man über mich schrieb."
    ]
   },
   {
    "wer": "Geheimtext",
    "text": [
     "8-3 · 6-5-2 · 3-2-7 · 1-6-1 · 4-7-4 · 8-4-3 · 1-3-3 · 3-3-5 · 1-2-2 · 4-1-4 · 7-2-2 · 1-5-3 · 4-3"
    ]
   },
   {
    "wer": "Kleingedruckt darunter",
    "text": [
     "Ich zähle nur Wörter. Jahre zählt mein Arzt."
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Manchmal stehen drei Zahlen zusammen, manchmal nur zwei. Drei Zahlen führen zu einem Buchstaben, zwei zu einem ganzen Wort."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Die erste Zahl ist die Zeile, die zweite das Wort, die dritte der Buchstabe. Zahlen auf der Tafel zählt ihr nicht mit, aber DR ist ein Wort."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "8-3 ist das dritte Wort in Zeile acht: ER. 6-5-2 ist der zweite Buchstabe von ARZT: R. Jetzt ihr!"
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Das ergibt keinen Sinn. Habt ihr aus Versehen eine Jahreszahl mitgezählt? Teilt euch auf: Einer zählt, einer schreibt."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "ER RUHT NICHT IN CHEMNITZ"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Er ruht nicht in Chemnitz? Aber auf der Tafel steht doch, dass er hier gestorben ist! Er war viermal Bürgermeister, er hat die Kranken dieser Stadt behandelt. Und dann begräbt man ihn woanders?"
    ]
   },
   {
    "wer": "Zusatzfrage",
    "text": [
     "In welchem Jahr starb er? Sucht es auf der Tafel."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "1555"
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Das ist ein anderes Jahr aus seinem Leben. Sucht GEST, das heißt gestorben."
    ]
   },
   {
    "wer": "Agricolas Blatt",
    "text": [
     "Dieses Blatt hat ein Freund für mich zu Ende geschrieben.",
     "Man hat mir ein Grab in meiner eigenen Stadt verweigert. Ich war katholisch geblieben, die Stadt war es nicht mehr. Wer mein Grab verweigerte, predigte in der Kirche am Markt. Geht dorthin. Vier Figuren und drei Apostel haben seitdem viel gesehen."
    ]
   },
   {
    "wer": "Buchstabe",
    "text": [
     "E · **Jahr:** 1555"
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Agricola starb am 21. November 1555 in Chemnitz. Weil er katholisch war, durfte er hier nicht begraben werden. Er liegt im Dom zu Zeitz. Sein Hauptwerk „De re metallica“ erschien erst 1556, ein Jahr nach seinem Tod. Er hat das fertige Buch nie gesehen."
    ]
   }
  ]
 },
 "q3": {
  "titel": "1590: Wer bekommt das Holz zuerst?",
  "vorher": [
   {
    "wer": "Erzähler",
    "text": [
     "1590. Der Winter kommt früh. Vor dem Holzhof drängen sich der Schmied, der Bäcker und eine Witwe mit drei Kindern. Das Holz reicht nicht für alle."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Als Bürgermeister sage ich: Wenn die Schmiede kalt bleibt, verdient niemand Geld. Als Arzt sage ich: In kalten Stuben sterben zuerst die Kinder. Ich beneide euch nicht."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ihr streitet darüber, wer das letzte Scheit bekommt. Ich frage, warum es das letzte ist. Trotzdem müsst ihr jetzt entscheiden."
    ]
   }
  ],
  "antworten": [
   {
    "text": "A: Den Gewerben. Sie geben den Leuten Arbeit.",
    "sofort": [
     -8,
     12,
     -10
    ],
    "sofortText": "In den Werkstätten glühen die Öfen. In den Gassen dahinter schlafen die Familien zu sechst in einem Bett.",
    "spaeter": [
     0,
     0,
     -4
    ],
    "spaeterText": "Im Frühjahr zählt der Pfarrer die Gräber. Er sagt nichts, er schaut nur zum Rathaus."
   },
   {
    "text": "B: Den Haushalten. Niemand soll frieren.",
    "sofort": [
     -6,
     -8,
     10
    ],
    "sofortText": "Die Witwe trägt ihr Holz nach Hause und weint. Der Schmied sperrt zu und schickt zwei Gesellen fort.",
    "spaeter": [
     0,
     0,
     0
    ],
    "spaeterText": "Die Gesellen haben in Zwickau Arbeit gefunden. Man vermisst sie, aber man hat es warm."
   },
   {
    "text": "C: Dem, der am meisten zahlt.",
    "sofort": [
     -10,
     8,
     -6
    ],
    "sofortText": "Ein Tuchhändler kauft den halben Hof leer. Verboten war es nicht.",
    "spaeter": [
     0,
     4,
     -4
    ],
    "spaeterText": "Der Tuchhändler verkauft das Holz weiter, zum doppelten Preis. Die Stadt verdient am Zoll mit, und alle wissen es."
   }
  ],
  "frage": "Wem öffnet ihr den Holzhof zuerst?"
 },
 "w3": {
  "titel": "Weiter zu Station 4",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Zur Kirche am Markt also. Ich möchte wissen, wer dort einen Toten vor der Tür stehen lässt."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Zur Jakobikirche"
    ]
   }
  ]
 },
 "s4": {
  "titel": "Station 4: Jakobikirche, „Bete und arbeite“",
  "teile": [
   {
    "wer": "Bild",
    "text": [
     "eigene Zeichnung der Westfassade, die vier Figuren nur als Umriss."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Über dem Portal steht „Ein feste Burg ist unser Gott“. Es ist eine Liedzeile von Martin Luther. Für den Katholiken Agricola blieb diese Kirche verschlossen."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "November 1555. Der berühmteste Mann der Stadt ist tot, und vor dieser Kirche streiten sie über sein Grab. Am Ende fährt ein Wagen mit seinem Sarg hinaus, bis nach Zeitz. Mehr als fünfzig Kilometer, im November.",
     "Ich bin selbst Lutheraner. Stolz bin ich darauf nicht."
    ]
   },
   {
    "wer": "Agricolas Hinweis",
    "text": [
     "Der Bergbau hat vier Gesichter. Sie alle stehen vor dieser Kirche, doch zwei von ihnen verstecken sich um die Ecke. Hört, was sie sagen."
    ]
   }
  ]
 },
 "s4a": {
  "titel": "Rätsel, Teil 1: Die vier Stände",
  "teile": [
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Sucht die vier Figuren an der Westfassade und zählt sie von links nach rechts. Welche Figur sagt welchen Satz? Gebt die Nummern in der Reihenfolge der Sätze ein."
    ],
    "liste": [
     "„Mein Kind friert, denn das Holz fehlt.“",
     "„Ich zahle den Schacht und will Gewinn sehen.“",
     "„Ich schreibe auf, was der Berg verbirgt.“",
     "„Mit meinen Händen breche ich das Erz.“"
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Vier Stimmen, vier Gesichter. Ich lese sie wie eine Zeile, doch sie sprechen durcheinander. Nennt mir zu jeder Stimme ihren Platz."
    ],
    "liste": [
     "„Mein Kind friert, denn das Holz fehlt.“",
     "„Ich zahle den Schacht und will Gewinn sehen.“",
     "„Ich schreibe auf, was der Berg verbirgt.“",
     "„Mit meinen Händen breche ich das Erz.“"
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Seht ihr nur zwei Figuren? Dann steht ihr zu nah am Portal. An den Ecken warten noch zwei."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Achtet auf die Hände. Eine Figur hält ein Kind, eine einen Hammer."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Von links nach rechts: Gelehrter, Arbeiter, Mutter, Kaufmann. Der erste Satz gehört der Mutter, also beginnt der Code mit 3."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Da spricht jemand mit der falschen Stimme. Hört noch einmal hin: Wer friert, wer zahlt, wer schreibt, wer schuftet?"
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "3-4-1-2"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": [
     "Vier Menschen, ein Berg. Und nur einer von ihnen verdient richtig daran. Jetzt geht zur linken Seite der Kirche."
    ]
   }
  ]
 },
 "s4b": {
  "titel": "Rätsel, Teil 2: Die drei Apostel",
  "teile": [
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "An der linken Seite stehen drei Apostel auf Sockeln. Zählt sie vom Hauptportal aus und schaut auf ihre Hände. Gebt drei Nummern ein: Wer hat sein Buch geschlossen? Wer liest noch in seinem offenen Buch? Wem ist zerbrochen, was er in der Hand hält?"
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Ein Buch ist zu, denn alles ist gesagt. Ein Buch ist offen, denn einer liest noch. Und einer hält nur den Rest von dem, was er einst trug. Zählt vom großen Tor her."
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Die Nummer eins ist der Apostel, der dem Hauptportal am nächsten steht."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Petrus steht in der Mitte. Oft malt man ihn mit einem Schlüssel. Hier hält er nur ein Buch, und es ist geschlossen."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Der Code beginnt mit 2. Der Apostel mit dem Stab liest in einem offenen Buch."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Fast. Zählt vom Hauptportal aus und schaut genau auf die Hände."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "2-3-1"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Agricolas Blatt",
    "text": [
     "Ein Buch ist offen, ein Buch ist zu. Auch ich habe zwölf Bücher geschrieben, und wer mich verurteilt, hat sie meist nicht aufgeschlagen. Meine Gegner sagen: Lasst das Erz im Berg, dann gibt es keine Kriege. Ich habe ihnen im ersten Buch geantwortet. Lest die Antwort am Alten Rathaus, dort halten zwei Frauen sie in der Hand."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Der Apostel mit dem Stab und dem offenen Buch ist Jakobus. Nach ihm heißt diese Kirche. Er liest also vor seiner eigenen Tür.",
     "Die Kirche wurde ab etwa 1350 gebaut. Die vier Figuren an der Westfassade stehen seit 1912 dort."
    ]
   },
   {
    "wer": "Buchstabe",
    "text": [
     "N · **Jahr:** 1912"
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Die Westfassade mit den vier Figuren entstand erst 1911 und 1912. Der Streit um Agricolas Begräbnis ist überliefert. Die Sätze der Figuren sind erfunden."
    ]
   }
  ]
 },
 "q4": {
  "titel": "1620: Holzdiebe im Winter",
  "vorher": [
   {
    "wer": "Erzähler",
    "text": [
     "1620. Der Dreißigjährige Krieg hat begonnen, das Brot wird teurer. Im Ratswald fasst der Wächter eine Frau mit einem Bündel Reisig auf dem Rücken. Sie ist nicht die Einzige. In dieser Nacht waren es dreißig."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Ich habe solche Leute behandelt. Sie stehlen nicht aus Bosheit, sie stehlen gegen den Husten ihrer Kinder. Aber ein Rat, der sein Gesetz nicht achtet, hat bald keines mehr."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ein Bündel Reisig schadet keinem Wald. Dreißig Bündel jede Nacht sehr wohl. Der Boden braucht die Äste, sonst wächst nichts nach."
    ]
   }
  ],
  "antworten": [
   {
    "text": "A: Wir bestrafen sie streng.",
    "sofort": [
     3,
     2,
     -12
    ],
    "sofortText": "Die Frau steht einen Tag am Pranger, es schneit. Niemand wirft etwas. Die Leute drehen sich einfach weg.",
    "spaeter": [
     0,
     0,
     -3
    ],
    "spaeterText": "Im Wirtshaus singt man ein Lied über den Rat. Es ist kein freundliches Lied."
   },
   {
    "text": "B: Wir erlauben allen das Sammeln.",
    "sofort": [
     -10,
     0,
     8
    ],
    "sofortText": "Am nächsten Morgen zieht die halbe Vorstadt mit Handkarren los. Es wird gelacht. Aus dem Sammeln wird schnell ein Sägen.",
    "spaeter": [
     -4,
     0,
     0
    ],
    "spaeterText": "Der Waldboden ist blank gefegt wie eine Stube. Zwischen den alten Bäumen steht kein einziger junger."
   },
   {
    "text": "C: Wir verteilen Holz auf Kosten der Stadt.",
    "sofort": [
     -4,
     -9,
     7
    ],
    "sofortText": "Jeden Samstag gibt es am Tor ein Bündel pro Familie. Der Kämmerer führt eine lange Liste und schläft schlecht.",
    "spaeter": [
     0,
     0,
     2
    ],
    "spaeterText": "Einige bringen im Sommer Eier und Beeren ins Rathaus. Als Dank, sagen sie."
   }
  ],
  "frage": "Was geschieht mit den Holzdieben?"
 },
 "w4": {
  "titel": "Weiter zu Station 5",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Zwei Frauen aus Stein, die eine Antwort in der Hand halten. Sie warten am Alten Rathaus. Vorher müsst ihr mir einen Gefallen tun: In einem Fenster hängt eine Ordnung, und Ordnungen machen mich neugierig."
    ]
   },
   {
    "wer": "Carlowitz (nur leicht)",
    "text": [
     "Das Fenster findet ihr auf der Rückseite des Rathauses, direkt neben der Kirche."
    ]
   },
   {
    "wer": "Carlowitz (nur Profi)",
    "text": [
     "Geht also nicht zu schnell an den Fenstern vorbei."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Wir gehen los"
    ]
   }
  ]
 },
 "x2": {
  "titel": "Unterwegs: Die Toilettenordnung (freiwillig)",
  "teile": [
   {
    "wer": "Erscheint an der Rückseite des Rathauses, direkt neben der Jakobikirche, vor dem Portal.",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Habt ihr das Fenster mit der Ordnung gefunden? Ich liebe Ordnungen! Es geht um … Oh. Nun gut. Auch das gehört zum Leben.",
     "Eine dieser Regeln würde ich sofort unterschreiben. Welche?"
    ]
   },
   {
    "wer": "Aufgabe",
    "text": [
     "Lest den Aushang und wählt."
    ],
    "liste": [
     "Die Regel über den Schleudersitz",
     "**Die Regel über das Papier** (richtig)",
     "Die Regel über das Pfeifen und Singen"
    ]
   },
   {
    "wer": "Falsch",
    "text": [
     "Bemerkenswert, aber mein Thema ist ein anderes. Denkt an den Wald!"
    ]
   },
   {
    "wer": "Richtig",
    "text": [
     "Sparsam mit Papier, und beide Seiten benutzen! Endlich versteht mich jemand. Wobei: Mein Papier wird aus alten Lumpen gemacht. Was hat eures mit dem Wald zu tun?"
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Um 1844 stellte Friedrich Gottlob Keller aus Hainichen, nicht weit von Chemnitz, Papier aus Holz her. Seitdem schont Papiersparen auch den Wald."
    ]
   },
   {
    "wer": "Belohnung",
    "text": [
     "Ein Schmunzelpunkt für euer Team. Er bewirkt nichts, aber er gehört euch."
    ]
   },
   {
    "wer": "Buttons",
    "text": [
     "Weiter zum Portal am Rathausturm · Überspringen"
    ]
   }
  ]
 },
 "s5": {
  "titel": "Station 5: Altes Rathaus, „Ist das Metall schuld?“",
  "teile": [
   {
    "wer": "Bild",
    "text": [
     "eigene Zeichnung des Judith-Lucretia-Portals mit fünf Fehlern."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Zwei Frauen aus Stein bewachen das Portal am Rathausturm. Beide sind bewaffnet."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Links steht Judith. Sie hat den Feldherrn Holofernes getötet, um ihre Stadt zu retten. Rechts steht Lucretia. Sie richtete die Waffe gegen sich selbst.",
     "Zwei Klingen, zweimal Tod. Agricolas Gegner hätten gesagt: Da seht ihr es! Hätte man das Eisen im Berg gelassen, lebten sie noch."
    ]
   },
   {
    "wer": "Agricolas Hinweis",
    "text": [
     "Ein schlechter Zeichner hat dieses Tor für mich kopiert. Fünfmal hat er gelogen. Für jede Lüge, die ihr findet, gebe ich euch ein Stück Wahrheit."
    ]
   }
  ]
 },
 "s5a": {
  "titel": "Rätsel, Teil 1: Das falsche Portal",
  "teile": [
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Vergleicht die Zeichnung mit dem echten Portal. Tippt die fünf Fehler an. Jeder Fund bringt euch ein Stück der nächsten Frage."
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Fünf Lügen stehen in dieser Zeichnung. Legt den Finger darauf."
    ]
   },
   {
    "wer": "Bei jedem Fund",
    "text": [],
    "liste": [
     "**Waffen vertauscht:** „Richtig! Judith hält das Schwert, Lucretia den Dolch.“ Stück: *Den wievielten Platz*",
     "**Sieben Rosetten:** „Richtig! Am echten Fries blühen acht.“ Stück: *hat der Gießer,*",
     "**Zwei Engel:** „Richtig! Einer fehlt, es sind drei.“ Stück: *und wie viele*",
     "**Die Zahl 1595:** „Richtig! Im Schild steht 1559.“ Stück: *Glocken erklingen*",
     "**Kopf ohne Bart:** „Richtig! Der rechte Kopf im Bogenfeld trägt einen Bart.“ Stück: *im Glockenspiel?*"
    ]
   },
   {
    "wer": "Falsch getippt",
    "text": [
     "Nein, hier war der Zeichner ehrlich."
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Fangt bei den beiden Frauen an. Was halten sie in den Händen?"
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Zählt nach: die Blüten im Fries und die Engel am Schild."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Lest das Jahr im Schild ganz genau, und seht euch die beiden Köpfe im Bogenfeld an."
    ]
   }
  ]
 },
 "s5b": {
  "titel": "Rätsel, Teil 2: Was Metall noch kann",
  "teile": [
   {
    "wer": "Die ganze Frage",
    "text": [
     "Den wievielten Platz hat der Gießer, und wie viele Glocken erklingen im Glockenspiel?"
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Die Antwort steht auf den Tafeln im Durchgang hinter dem Portal. Gebt beide Zahlen ein."
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Geht durch das Tor, das ihr nun besser kennt als mein Zeichner. Dahinter steht die Antwort."
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Geht durch das Portal. Im Durchgang hängen Tafeln über ein Glockenspiel mit Figuren."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Sechs Figuren drehen sich nacheinander, die erste ist der Mönch. Zählt bis zum Gießer."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Der Gießer kommt nach Mönch, Kaufmann und Spinnerin. Sucht nun auf den Tafeln die Zahl der Glocken."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Noch klingt es schief. Zuerst der Platz in der Reihe, dann die Zahl der Glocken."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "4 und 25"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Agricolas Blatt",
    "text": [
     "Hört ihr es? Aus demselben Metall, aus dem man Schwerter schmiedet, gießt man Glocken. Der Berg gibt uns das Erz. Was wir daraus machen, haben wir selbst zu verantworten.",
     "Nicht das Metall ist schuld, sondern die Hand, die es führt. Und gilt das nicht ebenso für die Axt?"
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Für die Axt? Agricola, Ihr überrascht mich.",
     "Das Portal trägt die Jahreszahl 1559. Es gehörte früher zum Haus eines Tuchhändlers und kam erst 1910 an diesen Turm. Mit dem Bau des Rathauses selbst hat man 1496 begonnen."
    ]
   },
   {
    "wer": "Buchstabe",
    "text": [
     "Z · **Jahr:** 1496"
    ]
   },
   {
    "wer": "Kleine Beobachtung",
    "text": [
     "Haltet euer Foto vom Turm der Johanniskirche neben das Portal. Na? Derselbe Stein! Behaltet es noch."
    ]
   },
   {
    "wer": "Zugabe (nur um 11 und 16 Uhr)",
    "text": [
     "Schnell, schaut nach oben! Das Glockenspiel beginnt: Mönch, Kaufmann, Spinnerin, Gießer, Trümmerfrau, Türmer."
    ]
   },
   {
    "wer": "Zugabe an der Spendertafel",
    "text": [
     "Findet den Förster, der Hüte verkauft. Er bringt euch Glück, denn bald braucht ein anderer Förster eure Hilfe."
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Agricola schrieb wirklich gegen die Ansicht, Metalle seien an Krieg und Verbrechen schuld. Er fand, dass die Menschen sie missbrauchen. Sein Text auf diesem Blatt ist erfunden, sein Gedanke nicht."
    ]
   }
  ]
 },
 "q5": {
  "titel": "1645: Die zerstörte Stadt",
  "vorher": [
   {
    "wer": "Erzähler",
    "text": [
     "1645. Der Krieg hat Chemnitz fast ausgelöscht. Von 448 Häusern sind 288 verloren. Die Menschen schlafen in Kellern und unter Karren. Im selben Winter wird auf Burg Rabenstein, ganz in der Nähe, ein Junge geboren: Hans Carl von Carlowitz."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Baut, und baut schnell! Eine Stadt ohne Häuser ist nur ein Name auf der Karte. Wofür habt ihr den Wald geschont, wenn nicht für diesen Tag?"
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "In diese Trümmer wurde ich hineingeboren. Ein Haus aus Holz steht nach einem Sommer. Aber ein Funke genügt, und ihr fangt von vorn an."
    ]
   }
  ],
  "antworten": [
   {
    "text": "A: Schnell, mit Holz aus dem Ratswald.",
    "sofort": [
     -20,
     4,
     8
    ],
    "sofortText": "Bis zum ersten Schnee haben die meisten ein Dach. Es riecht nach Harz und nach Hoffnung.",
    "spaeter": [
     0,
     -6,
     0
    ],
    "spaeterText": "Ein umgestoßenes Licht, eine windige Nacht: Eine halbe Gasse brennt ab. Ihr baut sie noch einmal."
   },
   {
    "text": "B: Langsam, mit Stein.",
    "sofort": [
     -5,
     -14,
     3
    ],
    "sofortText": "Der Bau verschlingt jeden Groschen. Noch im dritten Winter wohnen Familien im Keller.",
    "spaeter": [
     0,
     4,
     5
    ],
    "spaeterText": "In der Nachbarstadt hat es gebrannt, bei euch nicht. Reisende bleiben stehen und zeigen auf eure Mauern."
   },
   {
    "text": "C: Mit Holz von auswärts, auf Kredit.",
    "sofort": [
     0,
     -10,
     -2
    ],
    "sofortText": "Fremde Stämme, fremdes Geld. Der Ratswald rauscht, als wäre nichts gewesen.",
    "spaeter": [
     0,
     -5,
     0
    ],
    "spaeterText": "Der Bankier aus Leipzig schickt freundliche Grüße und eine Rechnung über die Zinsen."
   }
  ],
  "frage": "Womit baut ihr die Stadt wieder auf?"
 },
 "w5": {
  "titel": "Weiter zu Station 6",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Agricola schreibt: *Gleich nebenan hängt eine Kette aus Menschen. Ich bin ihr ältestes Glied.* Geht in das Neue Rathaus. Leise bitte, dort wird gearbeitet."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Ins Neue Rathaus"
    ]
   }
  ]
 },
 "s6": {
  "titel": "Station 6: Neues Rathaus, „Die Kette der Bürgermeister“",
  "teile": [
   {
    "wer": "Bild",
    "text": [
     "eigenes Foto des Wandbrunnens im Foyer."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Ihr betretet ein Haus, in dem heute noch über die Stadt entschieden wird. Bitte seid leise und geht nur dorthin, wo Besucher erlaubt sind."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Hier sitzt also euer Rat! Lebt er vom Holz? Nein? Wovon dann?",
     "Sucht zuerst im Foyer den Brunnen an der Wand. In welchem Jahr hat man ihn beschriftet?"
    ]
   },
   {
    "wer": "Aufgabe 1 (Bildschirm)",
    "text": [
     "Gebt das Jahr am Wandbrunnen ein."
    ]
   },
   {
    "wer": "Hinweis",
    "text": [
     "Sucht die Worte ANNO DOM. Das heißt: im Jahr des Herrn."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Lest die Inschrift noch einmal in Ruhe."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "1911"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": [
     "1911 also, ein Jahr nach dem Umzug des Portals. Und jetzt hinauf in die zweite Etage. Dort schauen euch die Bürgermeister an."
    ]
   }
  ]
 },
 "s6r": {
  "titel": "Rätsel: Die Kette",
  "teile": [
   {
    "wer": "Agricolas Hinweis",
    "text": [
     "Jeder trägt die Stadt ein Stück und gibt sie dann weiter. Rechnet aus, wie lange diese vier sie getragen haben."
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Ihr seht vier gezeichnete Porträts. Im Rathaus hängen noch mehr Bürgermeister, vergleicht also genau: Was tragen sie, und was tun ihre Hände? Auf den Schildern stehen die Amtszeiten. Wie viele Jahre war jeder im Amt? Gebt die vier Zahlen in der Reihenfolge der Zeichnungen ein."
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Diese vier meine ich, und keinen ihrer Nachbarn. Der Reihe nach."
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Achtet auf die Hände: Eine liegt auf einem roten Stuhl, eine auf einer Urkunde mit Siegel, eine hält eine Brille, eine hält zerknitterte Papiere. Alle vier Gemälde hängen in der zweiten Etage."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Rechnet das Ende minus den Anfang. Die vier Amtszeiten schließen lückenlos aneinander an."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Sie heißen Beck, Müller, Sturm und André, genau in der Reihenfolge der Zeichnungen. Zusammen haben sie 69 Jahre regiert."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Die Kette hat eine Lücke. Zusammen müssen es 69 Jahre sein. Vorsicht: Einen Bart, einen Orden oder ein Papier haben auch andere. Bei jedem Bild muss alles stimmen."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "12-26-9-22"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Wo der eine aufhört, fängt der Nächste an. 69 Jahre ohne Lücke. Eine Fichte ist nach 69 Jahren noch nicht einmal richtig ausgewachsen! Versteht ihr? Keiner dieser Männer konnte einen Wald pflanzen und ihn auch ernten."
    ]
   },
   {
    "wer": "Letzte Frage",
    "text": [
     "Ein Bürgermeister fehlt noch in der Kette, der älteste. Sucht das Gemälde. Sein Buch liegt bei ihm, der Titel steht senkrecht auf dem Einband, und der Rahmen schneidet ihn an. Welche Buchstaben fehlen?"
    ]
   },
   {
    "wer": "Titel mit Lücken (leicht)",
    "text": [
     "D_ R_ ME_A__I_A"
    ]
   },
   {
    "wer": "Titel mit Lücken (Profi)",
    "text": [
     "D_ R_ M________"
    ]
   },
   {
    "wer": "Hinweis",
    "text": [
     "Er trägt eine flache dunkle Mütze und einen Bart. Sein Gesicht kennt ihr schon vom Markt."
    ]
   },
   {
    "wer": "Hinweis",
    "text": [
     "Es ist sein berühmtestes Buch über den Bergbau. Auf Deutsch heißt der Titel: Von den Metallen."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "So hieß es nicht. Der Titel ist lateinisch, und es geht darin um Metall."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "DE RE METALLICA"
    ]
   },
   {
    "wer": "Agricolas Blatt",
    "text": [
     "Da bin ich wieder. Viermal war ich Bürgermeister, immer nur für ein Jahr. Einmal durfte ich gleich ein zweites anhängen. Sonst ging die Stadt an den Nächsten, mit ihren Schulden, ihren Brunnen und ihrem Wald.",
     "Ich habe geschrieben, dass auf gerodetem Boden Korn wächst. Das stimmt. Aber ich habe nie dazugeschrieben, wer ihn zurückgibt."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Das ist es! Man bekommt den Wald, man nutzt ihn, man gibt ihn weiter. Und zwar nicht kleiner, als man ihn bekommen hat. Mir fehlt nur noch das richtige Wort dafür."
    ]
   },
   {
    "wer": "Buchstabe",
    "text": [
     "L · **Jahr:** 1911"
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Agricola war viermal Bürgermeister von Chemnitz: 1546/47, 1547/48, 1551/52 und 1553/54. In den Jahren dazwischen saß er als Ratsherr im Rat. In „De re metallica“ gibt er zu, dass der Bergbau Wälder kostet. Er hielt das für vertretbar, weil auf den gerodeten Flächen Felder entstehen können."
    ]
   }
  ]
 },
 "q6": {
  "titel": "1680: Woher kommt das Holz?",
  "vorher": [
   {
    "wer": "Erzähler",
    "text": [
     "1680. Die Stadt ist wieder aufgebaut, und sie hat Hunger auf Holz. Jeder Ofen, jede Bleiche, jede Schmiede will versorgt sein. Der eigene Wald gibt zu wenig her."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Wasser trägt Holz fast umsonst. Und bessere Öfen? Sehr gern! Ich habe mein Leben lang gezeigt, dass kluge Technik mehr bringt als starke Arme."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Wer Holz von anderen holt, löst sein Problem nicht. Er schiebt es nur flussaufwärts. Bessere Öfen gefallen mir. Aber die kosten zuerst, und sparen erst später."
    ]
   }
  ],
  "antworten": [
   {
    "text": "A: Wir lassen Holz aus fremden Wäldern flößen.",
    "sofort": [
     2,
     -6,
     -3
    ],
    "sofortText": "Im Frühjahr treiben die Stämme den Fluss herab. Am Ufer oben stehen Leute und sehen ihrem Wald hinterher.",
    "spaeter": [
     0,
     -3,
     -5
    ],
    "spaeterText": "Die Dörfer am Oberlauf verlangen höhere Preise. In ihrem Gasthof bekommt kein Chemnitzer mehr ein Bier."
   },
   {
    "text": "B: Wir bezahlen sparsame Öfen.",
    "sofort": [
     3,
     -8,
     0
    ],
    "sofortText": "In jede dritte Stube kommt ein neuer Kachelofen. Der Hafner ist jetzt der reichste Mann der Stadt.",
    "spaeter": [
     4,
     6,
     0
    ],
    "spaeterText": "Halb so viel Holz, genauso warm. Plötzlich will jeder schon immer dafür gewesen sein."
   },
   {
    "text": "C: Wir nutzen den eigenen Wald stärker.",
    "sofort": [
     -15,
     9,
     2
    ],
    "sofortText": "Kurze Wege, billiges Holz, volle Öfen. Nur der Weg zum Waldrand wird jedes Jahr länger.",
    "spaeter": [
     -3,
     0,
     -3
    ],
    "spaeterText": "Ein Sturm fährt in die Lücken und wirft um, was noch stand. Man fragt, wer das zu verantworten hat."
   }
  ],
  "frage": "Wie versorgt ihr die Stadt?"
 },
 "s7": {
  "titel": "Station 7: Roter Turm, „Rettet den Förster!“",
  "teile": []
 },
 "alarm": {
  "titel": "Alarm im Neuen Rathaus",
  "teile": [
   {
    "wer": "Ton",
    "text": [
     "Eine Glocke schlägt schnell und unregelmäßig. Das Handy vibriert."
    ]
   },
   {
    "wer": "Bild",
    "text": [
     "ein hastig beschriebener Zettel mit verlaufener Tinte (eigene Zeichnung)."
    ]
   },
   {
    "wer": "Der Zettel, Winter 1712",
    "text": [
     "An den Rat! Helft meinem Mann! Caspar Röder, euer Förster, sitzt im Roten Turm. Man sagt, er habe Holz gestohlen. Das ist gelogen! Er hat zwei Ratsherren erwischt, die nachts Stämme aus dem Ratswald verkaufen. Heute wollte er die Namen nennen. Jetzt soll er verurteilt werden, bevor ihn jemand hört. Beim nächsten Glockenschlag. Bitte lauft!",
     "Anna Röder"
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Zwei aus eurem eigenen Rat! Und ein ehrlicher Mann soll dafür büßen.",
     "Hört gut zu. Im Haus wird nicht gerannt. Geht ruhig die Treppe hinunter und hinaus auf den Platz, zur Ecke des Rathauses, an der hoch oben der Ritter Roland steht. Stellt euch direkt unter ihn. Erst dort beginnt die Zeit zu laufen."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Wir stehen unter dem Roland"
    ]
   }
  ]
 },
 "lauf": {
  "titel": "Der Lauf",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Seht ihr, wohin Roland blickt? Dort entlang! Lauft bis zu der Ecke, auf die er schaut, der Ecke des früheren Kaufhofs, und dann weiter zum Roten Turm. Es sind 300 Meter. Ihr habt **eineinhalb Minuten**."
    ]
   },
   {
    "wer": "Hinweis des Erzählers",
    "text": [
     "Steckt das Handy fest ein oder haltet es gut fest. Achtet auf Fußgänger, Radfahrer und nasses Pflaster. Es genügt, wenn eine Person mit dem Handy vorausläuft. Die anderen kommen in Ruhe nach."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Los!"
    ]
   },
   {
    "wer": "Während des Laufs",
    "text": [],
    "liste": [
     "**Nach 30 Sekunden:** „Noch eine Minute! Der Richter setzt seine Brille auf.“",
     "**Nach 60 Sekunden:** „Noch dreißig Sekunden! Der Richter liest die Anklage vor.“",
     "**Nach 75 Sekunden:** „Noch fünfzehn Sekunden! Der Türmer greift zum Glockenseil!“",
     "**Die letzten 10 Sekunden:** Countdown mit Glockenschlägen"
    ]
   },
   {
    "wer": "Rechtzeitig (Ansehen +5)",
    "text": [
     "HALT! Eure Stimme hallt durch das Tor. Der Richter lässt die Feder sinken. Oben am Gitter erscheint ein blasses Gesicht. Caspar Röder hat euch gehört."
    ]
   },
   {
    "wer": "Zu spät (Ansehen −5)",
    "text": [
     "Die Glocke schlägt. Der Richter hat das Urteil schon unterschrieben, die Tinte ist noch nass. Auf dem Platz tuscheln die Leute: Der Rat kommt wie immer zu spät. Aber noch ist Röder hier. Beweist seine Unschuld, dann muss man das Urteil zerreißen!"
    ]
   }
  ]
 },
 "turm": {
  "titel": "Rätsel: So hoch wie dieser Turm",
  "teile": [
   {
    "wer": "Die Anklage (wird vorgelesen)",
    "text": [
     "Der Förster Caspar Röder hat in einer einzigen Nacht, allein und ohne Hilfe, eine Fichte aus dem Ratswald gestohlen. Zwei ehrenwerte Ratsherren bezeugen: Der Baum war so hoch wie dieser Turm."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "So hoch wie dieser Turm? Allein? In einer Nacht? Dann wollen wir einmal nachmessen. Agricola hat in seinem fünften Buch beschrieben, wie man Schächte vermisst, ohne hineinzusteigen. Mit Türmen geht das auch."
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Messt die Höhe des Roten Turms dreimal. Das Handy bildet daraus den Mittelwert. Gemessen wird bis zur obersten Kante des Dachs. Die Kugel und die Wetterfahne darüber zählen nicht mit."
    ],
    "liste": [
     "Stellt euch mitten vor eine Wand des Turms. Geht mit großen, gleichmäßigen Schritten geradeaus von ihr weg, mindestens 25 Schritte. Ein großer Schritt ist etwa ein Meter lang. Gebt die Zahl ein.",
     "Gebt ein, wie groß die Person ist, die misst.",
     "Haltet das Handy hochkant vor euer Auge und peilt an der langen Kante entlang die oberste Dachkante an.",
     "Tippt auf „Messen“ und haltet drei Sekunden still. Wiederholt das, bis ihr drei Messungen habt. Am besten misst jedes Mal jemand anderes."
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Mindestens fünfundzwanzig große Schritte von seiner Wand, dann peilt an der langen Kante eures Geräts entlang. Zielt dorthin, wo das Dach endet, nicht auf Kugel und Fahne. Die Strecke, der Winkel und die Höhe eures Auges: Mehr braucht ein Vermesser nicht. Messt dreimal, und glaubt der Mitte."
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Messen"
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Bleibt für alle drei Messungen an derselben Stelle stehen, dann müsst ihr nur einmal Schritte zählen."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Steht ihr zu nah am Turm, wird es ungenau. Geht weiter weg, bis ihr die Dachkante bequem seht."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Prüft eure Schritte. Ist ein Schritt bei euch wirklich einen Meter lang? Eine Messung zwischen 22 und 40 Metern lässt der Richter gelten."
    ]
   },
   {
    "wer": "Ergebnis zu niedrig (Mittelwert unter 22 m)",
    "text": [
     "Im Mittel [Zahl] Meter? Dann wäre der Turm geschrumpft. Messt noch einmal."
    ]
   },
   {
    "wer": "Ergebnis zu hoch (über 40 m)",
    "text": [
     "Im Mittel [Zahl] Meter? Das wäre ein Riese. Waren eure Schritte vielleicht kürzer als ein Meter?"
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "Angenommen wird ein Mittelwert zwischen 22 und 40 m"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Carlowitz (an den Richter)",
    "text": [
     "Hohes Gericht! Dieses Team hat dreimal gemessen: rund [Höhe] Meter. Eine frisch gefällte Fichte von dieser Höhe wiegt ein bis drei Tonnen. Wenn jeder Mann fünfzig Kilogramm trägt, braucht man dafür zwanzig bis sechzig Männer!",
     "Entweder ist Caspar Röder der stärkste Mensch der Welt, oder zwei ehrenwerte Ratsherren haben gelogen."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Zuerst lacht einer. Dann lacht der ganze Platz. Nur zwei Männer in Pelzkragen lachen nicht. Sie gehen sehr schnell weg."
    ]
   },
   {
    "wer": "Röder",
    "text": [
     "Danke. Ich habe da drin die Steine gezählt, um nicht verrückt zu werden. Schaut sie euch an. Kennt ihr sie nicht?"
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Öffnet euer Foto von der Johanniskirche und haltet es neben die Mauer des Turms."
    ]
   },
   {
    "wer": "Agricolas Blatt",
    "text": [
     "Derselbe Stein an der Kirche, am Rathaus und am Gefängnis. Er heißt Porphyrtuff und besteht aus der Asche eines Vulkans. Asche wie diese hat auch den Wald begraben, den ihr im TIETZ gesehen habt.",
     "Eure Stadt ist aus dem gebaut, was einen Wald getötet hat. Vergesst das nicht, wenn ihr entscheidet."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "1466 wird dieser Turm in den Akten zum ersten Mal erwähnt. Und hier ist euer letzter Buchstabe."
    ]
   },
   {
    "wer": "Buchstabe",
    "text": [
     "R · **Jahr:** 1466"
    ]
   },
   {
    "wer": "Info-Karte",
    "text": [
     "Der Rote Turm diente lange als Gefängnis. Seine Höhe wird meist mit 35 Metern angegeben. Bis zu welchem Punkt damals gemessen wurde, steht nicht dabei. Nach der Überlieferung saß hier auch der Wildschütz Karl Stülpner, der bekannteste Wilderer des Erzgebirges. Caspar Röder, seine Frau Anna und der Prozess sind erfunden."
    ]
   }
  ]
 },
 "q7": {
  "titel": "1712: Für wen pflanzen wir?",
  "vorher": [
   {
    "wer": "Erzähler",
    "text": [
     "1712. Caspar Röder ist frei. Er legt eine Handvoll Fichtensamen auf den Ratstisch. Sie sind kaum größer als Mohnkörner."
    ]
   },
   {
    "wer": "Röder",
    "text": [
     "Wenn ihr die heute sät, könnt ihr sie in achtzig Jahren fällen. Also ihr nicht. Eure Urenkel."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Achtzig Jahre! Wer weiß, was die Menschen dann verbrennen? Vielleicht brauchen sie gar kein Holz mehr. Ihr hungert womöglich für Leute, die euch auslachen."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Vielleicht brauchen sie es nicht mehr. Aber vielleicht doch. Fragen können wir sie nicht. Wir können ihnen nur die Wahl lassen oder sie ihnen nehmen."
    ]
   }
  ],
  "antworten": [
   {
    "text": "A: Wir säen und schlagen nur so viel, wie nachwächst.",
    "sofort": [
     10,
     -12,
     -3
    ],
    "sofortText": "Ihr zäunt ganze Hänge ein. Drinnen sieht man jahrelang nur Gras. Die Leute nennen es die teuerste Wiese Sachsens.",
    "spaeter": [
     6,
     2,
     4
    ],
    "spaeterText": "Aus der teuersten Wiese ist ein Wald geworden. Von denen, die gelacht haben, lebt keiner mehr. Ihre Enkel sammeln dort Pilze."
   },
   {
    "text": "B: Wir heizen mit Torf und schonen den Wald.",
    "sofort": [
     4,
     -5,
     -4
    ],
    "sofortText": "Der Torf qualmt, und die ganze Stadt riecht danach. Aber die Bäume bleiben stehen.",
    "spaeter": [
     0,
     0,
     0
    ],
    "spaeterText": "Das Moor ist kleiner geworden. Auch ein Moor braucht sehr lange, um nachzuwachsen. Ihr habt Zeit gewonnen, mehr nicht."
   },
   {
    "text": "C: Wir machen weiter wie bisher.",
    "sofort": [
     -12,
     12,
     3
    ],
    "sofortText": "Die Öfen glühen, die Kassen klingeln, alle sind zufrieden. Röder steckt die Samen wortlos wieder ein.",
    "spaeter": [
     -5,
     -4,
     -3
    ],
    "spaeterText": "Jetzt fragen die Enkel, wer das damals beschlossen hat. Es steht in den Akten."
   }
  ],
  "frage": "Was macht ihr mit den Samen?"
 },
 "w7": {
  "titel": "Weiter zum Finale",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Ihr habt alle sieben Blätter! Aber das Buch bleibt verschlossen. Auf dem letzten steht ganz unten: *Bringt uns beide zusammen.*",
     "Uns beide? Ihn und mich? Wie soll das gehen?"
    ]
   },
   {
    "wer": "Button",
    "text": [
     "Finale beginnen"
    ]
   }
  ]
 },
 "fin": {
  "titel": "Finale: Das dreizehnte Buch",
  "teile": []
 },
 "f1": {
  "titel": "Teil 1: Das Treffen im Pflaster",
  "teile": [
   {
    "wer": "Erzähler (nur leicht)",
    "text": [
     "Am Fuß des Roten Turms, im Wallweg, liegen Metallplatten im Boden. Jede trägt den Namen eines Menschen, der für Chemnitz wichtig war."
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Sucht die Platten von Georgius Agricola und Hans Carl von Carlowitz. Wie viele Jahre liegen zwischen dem Tod des einen und der Geburt des anderen?"
    ]
   },
   {
    "wer": "Carlowitz (nur Profi)",
    "text": [
     "Er ging, bevor ich kam. Sucht uns beide im Wallweg zu euren Füßen und zählt die Jahre, die zwischen uns liegen."
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Schaut nach unten! Auf jeder Platte stehen zwei Jahre: Geburt und Tod."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Ihr braucht Agricolas zweites Jahr und das erste Jahr von Carlowitz."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Rechnet 1645 minus 1555."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "So weit waren wir nicht auseinander. Oder doch? Schaut noch einmal auf beide Platten."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "90"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Neunzig Jahre. Ich habe mein Leben lang mit ihm gestritten, und er konnte mir nie antworten. Und nun liegen wir hier, im selben Pflaster, unter euren Schuhen."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Dann streiten wir eben jetzt. Guten Tag, Herr Oberberghauptmann."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "… Guten Tag, Herr Bürgermeister."
    ]
   },
   {
    "wer": "Zugabe (freiwillig)",
    "text": [
     "Zwei weitere Bekannte liegen in der Nähe. Einer hing mit weißem Schnurrbart im Rathaus. Der andere heißt Sterzel und gilt als Vater des Versteinerten Waldes. Findet ihr sie?"
    ]
   }
  ]
 },
 "f2": {
  "titel": "Teil 2: Das Lösungswort",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Geht zum großen Ginkgoblatt vor dem Turm. Es ist ein Blatt aus Metall. Näher kommen sich Wald und Bergwerk nirgends in dieser Stadt."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Ihr habt meine Blätter in der Reihenfolge eurer Schritte gefunden. Aber wer in den Berg steigt, geht mit jeder Leiter weiter in die Vergangenheit. Ganz unten liegt das Älteste. Fangt dort an."
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Ordnet eure sieben Blätter nach dem Alter, vom ältesten zum jüngsten. Auf jedem steht, wovon es erzählt. Die Jahre dazu findet ihr, wenn ihr ganz oben auf eure Buchstaben tippt."
    ]
   },
   {
    "wer": "Profi",
    "text": [
     "Sieben Blätter, sieben Schichten. Was lag zuerst im Boden?"
    ]
   },
   {
    "wer": "Die Blätter in Fundreihenfolge",
    "text": [
     "U Die Johanniskirche wird zum ersten Mal erwähnt · W Ein Vulkan begräbt einen Wald · E Agricola stirbt · N Vier Figuren kommen an die Jakobikirche · Z Der Bau des Alten Rathauses beginnt · L Der Brunnen im Neuen Rathaus bekommt seine Inschrift · R Der Rote Turm wird zum ersten Mal erwähnt"
    ]
   },
   {
    "wer": "Hinweis 1",
    "text": [
     "Das älteste Blatt stammt aus einer Zeit, in der es noch keine Menschen gab."
    ]
   },
   {
    "wer": "Hinweis 2",
    "text": [
     "Nach dem Vulkan kommt die Johanniskirche. Sie wurde 1264 zum ersten Mal erwähnt."
    ]
   },
   {
    "wer": "Hinweis 3",
    "text": [
     "Roter Turm 1466, Altes Rathaus 1496, Agricolas Tod 1555. Die letzten beiden trennt nur ein Jahr: Zuerst kam der Brunnen, dann kamen die Figuren."
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [
     "Der Schacht wackelt. Ein Blatt liegt in der falschen Schicht."
    ]
   },
   {
    "wer": "Lösung",
    "text": [
     "WURZELN"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Wurzeln! Der Teil des Baumes, den niemand sieht. Der im Dunkeln sitzt, wie ein Bergmann. Und ohne den alles umfällt."
    ]
   },
   {
    "wer": "Erzähler",
    "text": [
     "Die sieben Blätter schieben sich ineinander. Das dreizehnte Buch öffnet sich. Ihr blättert bis zur letzten Seite. Sie ist leer."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Ich habe sie freigelassen. Ich wusste, was der Bergbau kostet. Aber ich wusste nicht, wie man es bezahlt. Darum habe ich auf jemanden gewartet, der es weiß."
    ]
   }
  ]
 },
 "f3": {
  "titel": "Teil 3: Der letzte Satz",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Gebt mir die Feder. Ich habe den Satz fast fertig, nur ein Wort fehlt. Ihr habt sieben Mal über den Wald entschieden. Helft mir!"
    ]
   },
   {
    "wer": "Aufgabe (Bildschirm)",
    "text": [
     "Welches Wort fehlt?",
     "„… dass es eine continuirliche, beständige und **[?]** Nutzung gebe.“"
    ],
    "liste": [
     "einträgliche",
     "sparsame",
     "**nachhaltende** (richtig)",
     "gottgefällige"
    ]
   },
   {
    "wer": "Falsche Eingabe",
    "text": [],
    "liste": [
     "**einträgliche:** „So dachten die beiden Ratsherren auch.“",
     "**sparsame:** „Nicht schlecht. Aber wer nur spart, pflanzt noch nichts.“",
     "**gottgefällige:** „Das hoffe ich. Aber ich suche ein Wort, mit dem auch ein Förster arbeiten kann.“"
    ]
   },
   {
    "wer": "Wenn gelöst",
    "text": []
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Nachhaltend. Eine Nutzung, die nachhält. Die nicht aufhört, wenn wir aufhören. Meint ihr, dieses Wort wird sich jemand merken?"
    ]
   }
  ]
 },
 "f4": {
  "titel": "Teil 4: Die Bilanz",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Der Rat tritt ein letztes Mal zusammen. Dies habt ihr aus Chemnitz gemacht, von 1546 bis 1712."
    ]
   },
   {
    "wer": "Anzeige",
    "text": [
     "Zuerst erscheint die Spätfolge der siebten Frage. Dann zeichnet sich die Kurve für Wald, Wohlstand und Ansehen Station für Station.",
     "Das Ende richtet sich nach den Schlusswerten. Liegen alle drei bei mindestens 45, kommt das wacklige Gleichgewicht. Sonst bestimmt der höchste Wert das Ende."
    ]
   }
  ]
 },
 "ende_reich": {
  "titel": "Ende 1: Die reiche Stadt ohne Wald (Wohlstand ist am höchsten)",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Man erkennt Chemnitz schon von weitem, an den Schornsteinen. Die Bürger tragen feines Tuch und bauen hohe Häuser. Wenn es heiß wird, suchen sie Schatten, und sie finden ihn nur noch im Keller."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Niemand hat gehungert, vergesst das nicht. Schulen, Ärzte, gepflasterte Straßen: Das alles kostet Geld, und ihr habt es verdient."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Und womit heizt ihr im nächsten Winter? Mit Münzen?"
    ]
   }
  ]
 },
 "ende_wald": {
  "titel": "Ende 2: Der grüne Wald um eine arme Stadt (Wald ist am höchsten)",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Im Ratswald stehen Bäume, die drei Leute nicht umfassen können. In der Stadt stehen Eimer unter den Dächern, weil es hineinregnet. Die Jungen ziehen fort, dorthin, wo es Arbeit gibt."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ihr habt bewahrt, was andere verschleudert hätten. Eure Urenkel werden wissen, wem sie das verdanken."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Falls es Urenkel gibt. Ein Wald, der niemandem nützt, hat bald auch keinen mehr, der ihn beschützt."
    ]
   }
  ]
 },
 "ende_beliebt": {
  "titel": "Ende 3: Die beliebte Stadt mit leeren Kassen (Ansehen ist am höchsten)",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Wenn der Rat über den Markt geht, ziehen die Leute den Hut. Niemand wurde vergessen, niemand musste frieren. Der Kämmerer aber schließt die Kasse nicht mehr ab. Es lohnt sich nicht."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Als Arzt verneige ich mich. Als Bürgermeister frage ich, wer die nächste Brücke bezahlt."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ihr habt allen gegeben, die gefragt haben. Der Wald kann nicht fragen. Habt ihr ihn gehört?"
    ]
   }
  ]
 },
 "ende_gleich": {
  "titel": "Ende 4: Das wacklige Gleichgewicht (alle drei mindestens 45)",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Reich ist Chemnitz nicht geworden, und Märchenwälder hat es auch keine. Aber es gibt Arbeit, es gibt Bäume, und auf dem Markt wird mehr gelacht als geschimpft. Jedes Jahr müsst ihr neu rechnen, und jedes Jahr ist es knapp."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Ihr habt also niemanden ganz glücklich gemacht. Willkommen in der Politik."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ein Wald steht auch nie still. Er sieht nur so aus. Ein Fehler, ein trockener Sommer, und alles kippt. Passt gut darauf auf."
    ]
   }
  ]
 },
 "preis": {
  "titel": "Der Preis",
  "teile": [
   {
    "wer": "",
    "text": [
     "Dieser Satz folgt auf Ende 1 bis 3. Er richtet sich nach dem niedrigsten Wert."
    ],
    "liste": [
     "**Wald:** „Bezahlt hat es der Wald. Wo er stand, pfeift jetzt der Wind.“",
     "**Wohlstand:** „Bezahlt hat es die Stadtkasse. Für schlechte Jahre ist nichts zurückgelegt.“",
     "**Ansehen:** „Bezahlt habt ihr es mit eurem guten Ruf. Man gehorcht dem Rat, aber man grüßt ihn nicht.“"
    ]
   }
  ]
 },
 "zusatz": {
  "titel": "Zusätze zur Bilanz",
  "teile": [
   {
    "wer": "",
    "text": [],
    "liste": [
     "**Der Wald war einmal fast verschwunden:** „In der Kurve gibt es ein tiefes Tal. Ihr erinnert euch: So teuer war Holz nie wieder.“",
     "**Röder rechtzeitig gerettet:** „Caspar Röder ist noch lange Förster geblieben. Seinen ersten Baum hat er nach eurem Team benannt: die [Teamname]-Fichte.“",
     "**Röder zu spät erreicht:** „Caspar Röder kam frei. Aber das Urteil hängt gerahmt in seiner Stube, damit niemand vergisst, wie knapp es war.“"
    ]
   }
  ]
 },
 "quiz": {
  "titel": "Was habt ihr erfahren?",
  "teile": [
   {
    "wer": "Einleitung",
    "text": [
     "14 Fragen zur echten Geschichte. Wählt jeweils eine Antwort, dann erklären euch Agricola und Carlowitz, was stimmt."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Bevor die Kerze ausgeht, will ich wissen, was ihr euch gemerkt habt. Agricola prüft mit. Er war Lehrer, bevor er Arzt wurde, also nehmt euch in Acht."
    ]
   }
  ],
  "fragen": [
   {
    "ort": "Station 1 · Johanniskirche",
    "frage": "Wo lag die Johanniskirche zu Agricolas Zeit?",
    "antworten": [
     "Vor den Mauern der Stadt",
     "Direkt am Markt",
     "Auf dem Schloßberg",
     "Im Hof des Rathauses"
    ],
    "wer": "Carlowitz",
    "text": "Sie lag draußen vor dem Johannistor. Schon 1264 wird sie zum ersten Mal erwähnt."
   },
   {
    "ort": "Station 1 · Johanniskirche",
    "frage": "Welchen Beruf übte Agricola in Chemnitz aus, wenn er nicht gerade Bürgermeister war?",
    "antworten": [
     "Stadtarzt",
     "Pfarrer",
     "Glockengießer",
     "Tuchhändler"
    ],
    "wer": "Agricola",
    "text": "Ich war der Stadtarzt. Steine und Bergwerke waren meine Leidenschaft, die Kranken waren mein Beruf."
   },
   {
    "ort": "Station 2 · Versteinerter Wald",
    "frage": "Wie wurde aus dem Wald unter Chemnitz Stein?",
    "antworten": [
     "Ein Vulkan begrub ihn, und Kieselsäure drang in das Holz ein",
     "Ein Gletscher presste ihn zusammen",
     "Ein Meer überspülte ihn mit Salz",
     "Bergleute haben ihn aus Stein gehauen"
    ],
    "wer": "Agricola",
    "text": "Vulkanasche deckte den Wald zu, und Kieselsäure machte das Holz zu Stein. Ich habe die versteinerten Bäume von Chemnitz 1546 als Erster beschrieben."
   },
   {
    "ort": "Der Rat · 1557",
    "frage": "Wohin rollten 1557 in nur einem Vierteljahr 5.377 Wagen aus dem Erzgebirge?",
    "antworten": [
     "Zu den Schmelzhütten in Freiberg",
     "Zum Hafen von Hamburg",
     "Zur Messe nach Leipzig",
     "Zum Schloss in Dresden"
    ],
    "wer": "Carlowitz",
    "text": "Nach Freiberg. Sie brachten Holzkohle, denn ohne sie schmilzt kein Erz. Diese Öfen kannte ich gut, sie waren nie satt."
   },
   {
    "ort": "Station 3 · Agricola-Büste",
    "frage": "Warum durfte Agricola nicht in Chemnitz begraben werden?",
    "antworten": [
     "Er war katholisch geblieben",
     "Er hatte Schulden bei der Stadt",
     "Er war kein Bürger der Stadt",
     "Man fürchtete die Pest"
    ],
    "wer": "Agricola",
    "text": "Ich war katholisch geblieben, die Stadt aber war evangelisch geworden. Viermal war ich ihr Bürgermeister, und dann war für mich kein Platz."
   },
   {
    "ort": "Station 3 · Agricola-Büste",
    "frage": "Was geschah mit Agricolas Hauptwerk „De re metallica“?",
    "antworten": [
     "Es erschien erst ein Jahr nach seinem Tod",
     "Es wurde nie gedruckt",
     "Es verbrannte im Dreißigjährigen Krieg",
     "Er verkaufte es auf dem Chemnitzer Markt"
    ],
    "wer": "Agricola",
    "text": "Es erschien 1556, und ich starb im November 1555. Zwölf Bücher über den Bergbau, und ich habe sie nie fertig gedruckt gesehen."
   },
   {
    "ort": "Station 4 · Jakobikirche",
    "frage": "Wo liegt Agricola begraben?",
    "antworten": [
     "Im Dom zu Zeitz",
     "In der Jakobikirche",
     "Im Freiberger Dom",
     "Am Roten Turm"
    ],
    "wer": "Carlowitz",
    "text": "In Zeitz, mehr als fünfzig Kilometer von hier. Im Pflaster am Roten Turm liegt nur eine Platte mit seinem Namen."
   },
   {
    "ort": "Station 5 · Altes Rathaus",
    "frage": "Woher stammt das Portal am Turm des Alten Rathauses?",
    "antworten": [
     "Vom Haus eines Tuchhändlers",
     "Aus dem Kloster auf dem Schloßberg",
     "Aus der Johanniskirche",
     "Es wurde für das Rathaus gemacht"
    ],
    "wer": "Carlowitz",
    "text": "Es trägt die Jahreszahl 1559 und gehörte zum Haus eines Tuchhändlers. Erst 1910 kam es an das Rathaus."
   },
   {
    "ort": "Station 5 · Altes Rathaus",
    "frage": "Was antwortete Agricola denen, die dem Metall die Schuld an Kriegen gaben?",
    "antworten": [
     "Schuld sind die Menschen, die es missbrauchen",
     "Man soll das Erz im Berg lassen",
     "Nur Eisen ist gefährlich, Silber nicht",
     "Kriege haben mit Metall nichts zu tun"
    ],
    "wer": "Agricola",
    "text": "So steht es im ersten meiner zwölf Bücher: Nicht das Metall ist schuld, sondern der Mensch, der es missbraucht."
   },
   {
    "ort": "Der Rat · 1645",
    "frage": "Wie viele der 448 Häuser verlor Chemnitz im Dreißigjährigen Krieg?",
    "antworten": [
     "288",
     "28",
     "88",
     "Alle 448"
    ],
    "wer": "Carlowitz",
    "text": "288 Häuser, also fast zwei Drittel. In diese zerstörte Gegend wurde ich hineingeboren."
   },
   {
    "ort": "Station 6 · Neues Rathaus",
    "frage": "Wie oft war Agricola Bürgermeister von Chemnitz?",
    "antworten": [
     "Viermal",
     "Einmal",
     "Zehnmal",
     "Nie, er war nur Ratsherr"
    ],
    "wer": "Agricola",
    "text": "Viermal zwischen 1546 und 1554, jedes Mal für ein Jahr. Dazwischen saß ich als Ratsherr im Rat."
   },
   {
    "ort": "Station 7 · Roter Turm",
    "frage": "Wozu diente der Rote Turm lange Zeit?",
    "antworten": [
     "Als Gefängnis",
     "Als Münzstätte",
     "Als Getreidespeicher",
     "Als Sternwarte"
    ],
    "wer": "Carlowitz",
    "text": "Als Gefängnis. Man erzählt, dass auch der Wildschütz Karl Stülpner darin saß. Caspar Röder aber ist erfunden, genau wie sein Prozess."
   },
   {
    "ort": "Finale · Carlowitz",
    "frage": "Wo wurde Hans Carl von Carlowitz geboren?",
    "antworten": [
     "Auf Burg Rabenstein, die heute zu Chemnitz gehört",
     "In einem Bergwerk bei Freiberg",
     "Im Schloss zu Dresden",
     "In Leipzig"
    ],
    "wer": "Carlowitz",
    "text": "Auf Burg Rabenstein, 1645. Ihr könnt sie besuchen, sie gehört heute zu eurer Stadt."
   },
   {
    "ort": "Finale · Carlowitz",
    "frage": "Was forderte Carlowitz 1713 in seinem Buch „Sylvicultura oeconomica“?",
    "antworten": [
     "Den Wald so zu nutzen, dass er beständig Holz liefert",
     "Den Bergbau ganz zu verbieten",
     "Alle Wälder dem König zu schenken",
     "Nur noch mit Torf zu heizen"
    ],
    "wer": "Carlowitz",
    "text": "Eine „continuirliche, beständige und nachhaltende Nutzung“. Der Satz gilt als ein Ursprung eures Wortes Nachhaltigkeit."
   }
  ]
 },
 "schluss": {
  "titel": "Schlusswort",
  "teile": [
   {
    "wer": "Agricola",
    "text": [
     "Ihr wollt sicher wissen, wer von uns recht hatte."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Er hatte recht. Ohne Bergbau gäbe es diese Stadt nicht."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Und er hatte recht. Ohne Wald gäbe es keinen Bergbau."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Wie viel Wald ist Silber wert? Darauf steht auch im dreizehnten Buch keine Antwort. Jeder Rat muss sie neu geben. Auch eurer."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Euren letzten Satz schreibe ich auf die leere Seite. Dann ist das Buch vollständig.",
     "Eins noch: Agricola wollte, dass jedes Blatt weitergegeben wird. Jetzt seid ihr an der Reihe. Glück auf, [Teamname]!"
    ]
   }
  ]
 },
 "urkunde": {
  "titel": "Urkunde",
  "teile": [
   {
    "wer": "Titel",
    "text": [
     "Das dreizehnte Buch"
    ]
   },
   {
    "wer": "Text",
    "text": [
     "Das Team **[Teamname]** hat am [Datum] in Chemnitz alle sieben Blätter des dreizehnten Buches gefunden und den Förster Caspar Röder aus dem Roten Turm befreit.",
     "Unter seinem Rat stand es im Jahr 1712 so um die Stadt: Wald [Zahl], Wohlstand [Zahl], Ansehen [Zahl]. Sein Chemnitz heißt: [Name des Endes]."
    ]
   },
   {
    "wer": "Text nach Sturz oder Abwahl",
    "text": [
     "Sein Rat regierte bis zum Jahr [Jahr], dann wurde er [gestürzt/abgewählt]. Sein Ende heißt: [Name des Endes]."
    ]
   },
   {
    "wer": "Unterschriften",
    "text": [
     "Georgius Agricola · Hans Carl von Carlowitz"
    ]
   },
   {
    "wer": "Buttons",
    "text": [
     "Urkunde speichern · Noch einmal anders entscheiden · Zur Startseite"
    ]
   }
  ]
 },
 "abspann": {
  "titel": "Abspann: Was ist wahr?",
  "teile": [
   {
    "wer": "Erfunden sind",
    "text": [],
    "liste": [
     "der Brief, das dreizehnte Buch und die Verstecke der Blätter",
     "Caspar und Anna Röder, die beiden Ratsherren und der Prozess",
     "alle Entscheidungen des Rates und ihre Folgen",
     "die Gespräche zwischen Agricola und Carlowitz"
    ]
   },
   {
    "wer": "Wahr sind",
    "text": [],
    "liste": [
     "Agricola war Stadtarzt und viermal Bürgermeister in Chemnitz. „De re metallica“ hat zwölf Bücher und erschien 1556, nach seinem Tod.",
     "Er durfte in Chemnitz nicht begraben werden und liegt im Dom zu Zeitz.",
     "Carlowitz wurde 1645 auf Burg Rabenstein geboren, die heute zu Chemnitz gehört. 1713 erschien sein Buch „Sylvicultura oeconomica“, ein Jahr später starb er.",
     "Der Satz von der „nachhaltenden Nutzung“ steht in diesem Buch. Er gilt als ein Ursprung unseres Wortes Nachhaltigkeit.",
     "1557 fuhren in einem Vierteljahr 5.377 Wagen aus dem Erzgebirge nach Freiberg. Im Dreißigjährigen Krieg verlor Chemnitz 288 von 448 Häusern."
    ]
   }
  ]
 },
 "allg": {
  "titel": "Allgemeine Texte",
  "teile": [
   {
    "wer": "Hinweise",
    "text": [],
    "liste": [
     "**Noch gesperrt:** „Agricola überlegt noch. Der nächste Hinweis kommt in [Zeit].“",
     "**Neuer Hinweis:** „Ein Hinweis ist da. Er kostet nichts, nur ein bisschen Stolz.“",
     "**Alle Hinweise verbraucht:** „Mehr kann ich nicht verraten. Wollt ihr die Lösung sehen und weitergehen?“ Buttons: Wir versuchen es noch · Lösung zeigen",
     "**Lösung gezeigt:** „Auch Bergleute finden nicht jede Ader allein. Weiter geht es.“"
    ]
   },
   {
    "wer": "Blätter",
    "text": [],
    "liste": [
     "**Neues Blatt:** „Blatt [Zahl] von 7 gefunden.“",
     "**Sammlung:** „Eure Blätter. Jedes erzählt von einem anderen Ereignis.“"
    ]
   },
   {
    "wer": "Rat",
    "text": [],
    "liste": [
     "**Vor der Wahl:** „Seid ihr euch einig? Diese Entscheidung könnt ihr nicht zurücknehmen.“ Buttons: So beschließen wir es · Noch einmal reden",
     "**Spätfolge:** „Erinnert ihr euch an euren letzten Beschluss? Inzwischen ist Folgendes geschehen.“",
     "**Wald bei 0:** „Der letzte Baum ist gefallen. Von allein kommt hier nichts mehr zurück.“"
    ]
   },
   {
    "wer": "Technik",
    "text": [],
    "liste": [
     "**Standort nicht erlaubt:** „Ohne euren Standort sieht Carlowitz nicht, ob ihr angekommen seid. Bitte erlaubt ihn im Browser. Er wird nur auf eurem Handy verwendet und nicht gespeichert.“",
     "**Standort zu ungenau:** „Das Signal ist schwach. Geht ein paar Schritte ins Freie, oder tippt auf ‚Wir sind da‘.“",
     "**Sensoren nicht erlaubt:** „Zum Messen braucht euer Handy den Neigungssensor. Bitte erlaubt ihn.“",
     "**Kein Neigungssensor:** „Dieses Handy kann keine Winkel messen. Nehmt ein anderes aus dem Team.“",
     "**Spiel unterbrochen:** „Willkommen zurück! Ihr wart bei Station [Zahl].“ Buttons: Weiterspielen · Neu beginnen",
     "**Zu spät am Tag:** „Das Neue Rathaus schließt bald. Vielleicht schafft ihr heute nicht alle Stationen. Wollt ihr trotzdem starten?“"
    ]
   }
  ]
 },
 "forst": {
  "titel": "Der Wald wird knapp",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Holznot! Im Ratswald stehen mehr Stümpfe als Bäume. Jedes Scheit kommt von weit her."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Ein Wald kann sich nur selbst heilen, solange noch genug von ihm da ist. Ihr könnt ihm helfen, aber das kostet. Von jetzt an müsst ihr das an jeder Station neu entscheiden."
    ]
   },
   {
    "wer": "Später",
    "text": [
     "Wieder steht ihr am Rand des Ratswalds. Helft ihr ihm diesmal, oder lasst ihr ihn, wie er ist?"
    ]
   },
   {
    "wer": "Antworten",
    "text": [],
    "liste": [
     "Wir lassen teuer aufforsten.",
     "Wir lassen den Wald, wie er ist."
    ]
   },
   {
    "wer": "Aufforsten",
    "text": [
     "Ihr zahlt Zäune, Setzlinge und Wächter. Viel zu sehen ist davon noch nicht."
    ]
   },
   {
    "wer": "Lassen",
    "text": [
     "Die Kasse bleibt zu. Zwischen den Stümpfen wächst Gras, und das Vieh frisst jeden jungen Trieb."
    ]
   }
  ]
 },
 "unruhe": {
  "titel": "Warnungen",
  "teile": [
   {
    "wer": "Wohlstand",
    "text": [
     "Auf dem Markt stehen Leute in Gruppen und verstummen, wenn ein Ratsherr vorbeigeht. Nachts fliegt ein Stein durch das Rathausfenster. Die Kasse wird leer, und das Volk wird unruhig."
    ]
   },
   {
    "wer": "Ansehen",
    "text": [
     "In den Wirtshäusern geht ein Gerücht um: Dieser Rat soll abgewählt werden. Man nennt schon die Namen der Nachfolger."
    ]
   },
   {
    "wer": "Weiter Wohlstand",
    "text": [
     "Die Kasse ist noch immer fast leer. Auf dem Markt gärt es."
    ]
   },
   {
    "wer": "Weiter Ansehen",
    "text": [
     "Das Gerücht über eure Abwahl hält sich hartnäckig."
    ]
   }
  ]
 },
 "gestuerzt": {
  "titel": "Der Rat ist gestürzt",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Die Kasse ist leer. Am Morgen ziehen Handwerker, Weber und Tagelöhner vor das Rathaus, und diesmal bleiben sie nicht draußen. Am Abend sitzen andere auf euren Stühlen."
    ]
   }
  ]
 },
 "abgewaehlt": {
  "titel": "Der Rat ist abgewählt",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Die Bürger stimmen ab. Es dauert nicht lange. Keine Hand hebt sich mehr für euch. Ihr legt die Schlüssel der Stadt auf den Tisch und geht durch die Hintertür."
    ]
   }
  ]
 },
 "ohneamt": {
  "titel": "Nach Sturz oder Abwahl",
  "teile": [
   {
    "wer": "Carlowitz",
    "text": [
     "Ihr müsst nun nichts mehr entscheiden, ihr dürft es auch nicht mehr. Aber Agricolas Blätter sucht ihr weiter. Dafür braucht man kein Amt."
    ]
   },
   {
    "wer": "Neuer Rat",
    "text": [
     "Ihr steht vor der Tür und hört zu. Hättet ihr es anders gemacht?"
    ]
   },
   {
    "wer": "Der Zettel, Winter 1712",
    "text": [
     "Ihr seid nicht mehr im Rat, aber ihr seid die Einzigen, denen ich traue. Helft meinem Mann! Caspar Röder, der Förster, sitzt im Roten Turm. Man sagt, er habe Holz gestohlen. Das ist gelogen! Er hat zwei Ratsherren erwischt, die nachts Stämme aus dem Ratswald verkaufen. Heute wollte er die Namen nennen. Jetzt soll er verurteilt werden, bevor ihn jemand hört. Beim nächsten Glockenschlag. Bitte lauft!",
     "Anna Röder"
    ]
   },
   {
    "wer": "Alarm",
    "text": [
     "Zwei aus dem neuen Rat! Und ein ehrlicher Mann soll dafür büßen."
    ]
   },
   {
    "wer": "Zu spät",
    "text": [
     "Die Glocke schlägt. Der Richter hat das Urteil schon unterschrieben, die Tinte ist noch nass. Aber noch ist Röder hier. Beweist seine Unschuld, dann muss man das Urteil zerreißen!"
    ]
   },
   {
    "wer": "Letzter Satz",
    "text": [
     "Gebt mir die Feder. Ich habe den Satz fast fertig, nur ein Wort fehlt. Ihr habt über den Wald entschieden, solange man euch ließ. Helft mir!"
    ]
   },
   {
    "wer": "Bilanz",
    "text": [
     "Euer Rat tagt nicht mehr. Dies habt ihr aus Chemnitz gemacht, bis andere eure Stühle nahmen."
    ]
   }
  ]
 },
 "ende_gestuerzt": {
  "titel": "Ende 5: Der gestürzte Rat (Wohlstand fiel auf 15 oder tiefer)",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "In der Chronik der Stadt füllt eure Zeit eine halbe Seite. Die letzte Zeile lautet: Da nahm das Volk die Schlüssel selbst."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Ihr habt vieles gut gemeint. Aber mit leerer Kasse hält man kein Dach dicht und keinen Frieden."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Und ein hungriges Volk pflanzt keine Bäume. Auch das gehört in mein Buch."
    ]
   }
  ]
 },
 "ende_abgewaehlt": {
  "titel": "Ende 6: Der abgewählte Rat (Ansehen fiel auf 15 oder tiefer)",
  "teile": [
   {
    "wer": "Erzähler",
    "text": [
     "Eure Bildnisse hängen nicht im Rathaus. An ihrer Stelle ist ein heller Fleck an der Wand, den niemand überstreicht."
    ]
   },
   {
    "wer": "Agricola",
    "text": [
     "Ich war viermal Bürgermeister. Glaubt mir, man kann recht haben und trotzdem allein dastehen."
    ]
   },
   {
    "wer": "Carlowitz",
    "text": [
     "Wer den Wald über hundert Jahre bewahren will, braucht Menschen, die ihm hundert Jahre lang folgen. Das ist schwerer als jedes Rätsel."
    ]
   }
  ]
 }
};
