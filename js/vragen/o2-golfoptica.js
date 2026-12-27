// 5.2 Golfoptica en wiskunde bij domein 2 en 5. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#s01 5.2.1 i
V Wit licht valt schuin op een glazen prisma. Welke kleur wordt het sterkst gebroken en waarom?
= violet, want de brekingsindex van glas is voor violet het grootst
x rood, want de brekingsindex van glas is voor rood het grootst | De brekingsindex van glas is voor rood juist het kleinst.
x rood, want rood heeft de grootste golflengte | Rood heeft wel de grootste golflengte, maar daar hoort in glas een kleinere brekingsindex bij.
x alle kleuren even sterk, het prisma maakt zelf de kleuren | De kleuren zitten al in wit licht. Het prisma haalt ze uit elkaar.
U Dat de brekingsindex afhangt van de golflengte heet dispersie. Violet wijkt het meest af, rood het minst.
B 18

#s02 5.2.1 i
V Rood en blauw licht gaan samen door een stuk glas. Vergelijk de snelheden in het glas.
= rood gaat iets sneller dan blauw
x blauw gaat iets sneller dan rood | Voor blauw is de brekingsindex groter, dus de snelheid kleiner.
x beide gaan met de lichtsnelheid c | Dat geldt in vacuüm. In glas is licht langzamer.
x beide gaan even snel, maar langzamer dan c | Dan zou er in glas geen dispersie zijn.
U $v=\frac{c}{n}$. In glas is n voor rood kleiner, dus v groter. Het verschil is klein: bij gewoon glas minder dan 1%.
B 18

#s03 5.2.1 i
V Rood licht gaat van lucht naar glas. De golflengte wordt kleiner. Blijft het licht rood?
= ja, want de frequentie blijft gelijk en die bepaalt de kleur
x nee, het wordt blauw, want de golflengte wordt kleiner | De kleur hangt af van de frequentie. Tabellen met kleuren geven de golflengte in vacuüm.
x nee, het wordt infrarood, want de snelheid daalt | De snelheid bepaalt de kleur niet.
x ja, want de golflengte verandert in werkelijkheid niet | De golflengte wordt wel n keer zo klein.
U De bron bepaalt de frequentie. Bij het grensvlak veranderen snelheid en golflengte met dezelfde factor.
B 18

#s04 5.2.1 i p1
V Je maakt een spectrum van wit licht met een prisma en daarna met een tralie. Welke kleur wijkt telkens het meest af van de oorspronkelijke richting?
= bij het prisma violet, bij de tralie rood
x bij het prisma rood, bij de tralie violet | De twee zijn verwisseld.
x bij beide violet | Bij een tralie is de sinus van de hoek evenredig met de golflengte. Rood wijkt daar het meest af.
x bij beide rood | Bij een prisma wijkt violet het meest af, omdat n daar het grootst is.
U Een prisma werkt met breking en dispersie, een tralie met interferentie: $\sin\theta=m\frac{\lambda}{d}$.
B 18 en 19

#s05 5.2.2 i
V Hoe verklaart het beginsel van Huygens dat een lichtgolf breekt als hij schuin van lucht naar glas gaat?
= het deel van het golffront dat het eerst in het glas komt, gaat langzamer, zodat het front draait
x het deel van het golffront dat het eerst in het glas komt, gaat sneller, zodat het front draait | In glas is licht langzamer dan in lucht.
x het glas trekt de lichtdeeltjes aan | Dit is de oude uitleg van Newton. Die voorspelt een grotere snelheid in glas, en dat klopt niet.
x de frequentie van het licht wordt in glas kleiner | De frequentie blijft gelijk.
U De golfjes van Huygens hebben in glas een kleinere straal dan in lucht. De lijn die ze raakt, is het nieuwe golffront. Die staat minder schuin.
B 0

#s06 5.2.2 r s3
V Licht heeft in lucht een golflengte van 600 nm. Hoe groot is de golflengte in glas met een brekingsindex van 1,50?
= 400 nm | 600[nm]/1.5
x 900 nm | 600*1.5 | In glas is licht langzamer. Bij gelijke frequentie wordt de golflengte dan kleiner.
x 600 nm | 600 | De frequentie blijft gelijk, de golflengte niet.
U $\lambda_{glas}=\frac{\lambda}{n}=\frac{600}{1,50}=400$ nm. In het formuleboekje staat deze formule bij de dunne laag.
B 19

#s07 5.2.2 i
V Evenwijdig licht valt op een spleet die smaller is dan de golflengte. Wat voorspelt het beginsel van Huygens achter de spleet?
= het licht spreidt zich naar alle kanten uit, bijna alsof de spleet zelf een kleine bron is
x het licht gaat rechtdoor als een smalle straal | Dat klopt alleen bij een opening die veel groter is dan de golflengte.
x het licht komt samen in een brandpunt | Een spleet werkt niet als een lens.
x er komen twee stralen, één langs elke rand | In een heel smalle spleet zijn er geen aparte randen meer waar te nemen. Het patroon is één brede golf.
U Elk punt van een golffront is een bron van nieuwe golfjes. In een heel smalle spleet past er maar één zo'n bron. Die straalt halfcirkelvormig uit.
B 0

#s08 5.2.3 r
V Licht van 633 nm valt op een spleet van 0,10 mm breed. Het scherm staat op 2,0 m. Hoe ver ligt het eerste minimum van het midden van het patroon?
= 1,3 cm | 633[nm]/(0.1[mm])*2[m]
x 2,5 cm | 2*0.633e-6/1e-4*200 | Dit is de volle breedte van het centrale maximum, van minimum tot minimum.
x 0,63 cm | 0.633e-6/1e-4*100 | Hier is met een halve golflengte gerekend. Bij één spleet geeft een hele golflengte het eerste minimum.
U $\sin\theta=\frac{\lambda}{W}=\frac{633\cdot 10^{-9}}{1,0\cdot 10^{-4}}=6,33\cdot 10^{-3}$. Bij zo'n kleine hoek is de afstand $6,33\cdot 10^{-3}\cdot 2,0=0,013$ m.
B 19

#s09 5.2.3 i
V Je kijkt naar het buigingspatroon van één spleet. Je maakt de spleet smaller. Wat gebeurt er met het centrale maximum?
= het wordt breder en zwakker
x het wordt smaller en zwakker | De hoek van het eerste minimum wordt juist groter.
x het wordt breder en feller | Er komt minder licht door de spleet en dat verdeelt zich over een groter gebied.
x het blijft even breed en wordt zwakker | De breedte hangt af van de verhouding tussen golflengte en spleetbreedte.
U $\sin\theta=\frac{\lambda}{W}$. Een kleinere W geeft een grotere hoek. Hoe smaller de opening, hoe sterker de buiging.
B 19

#s10 5.2.3 r
V Licht van 500 nm valt op een spleet. Het eerste minimum ligt bij een hoek van 30° met het midden. Hoe breed is de spleet?
= 1,0 μm | 500[nm]/sin(30)
x 0,25 μm | 0.5*sin(30) | Hier is met de sinus vermenigvuldigd in plaats van erdoor gedeeld.
x 0,58 μm | 0.5/cos(30) | Hier is de cosinus gebruikt in plaats van de sinus.
U $W=\frac{\lambda}{\sin\theta}=\frac{500\cdot 10^{-9}}{\sin 30°}=1,0\cdot 10^{-6}$ m.
B 19

#s11 5.2.3 i p2
V Hoe breed is bij buiging aan één smalle spleet het centrale maximum vergeleken met de maxima ernaast, als de hoeken klein zijn?
= 2 keer zo breed
x even breed | Dat geldt voor de maxima van een dubbele spleet.
x half zo breed | Het is andersom.
x 3 keer zo breed | De minima liggen bij −1, +1, +2 en +3 keer dezelfde hoek. Tel de afstanden na.
U De minima liggen bij $\sin\theta=m\frac{\lambda}{W}$ met m = 1, 2, 3 en aan beide kanten. Voor m = 0 is er geen minimum. Het centrale maximum loopt dus van −1 tot +1.
B 19

#s12 5.2.4 i
V Twee gewone lampen van dezelfde kleur schijnen op een scherm. Waarom zie je geen interferentiepatroon?
= het faseverschil tussen de lampen verandert voortdurend en willekeurig
x licht van lampen bestaat niet uit golven | Al het licht heeft golfeigenschappen.
x de golflengte van zichtbaar licht is te groot | De golflengte is juist heel klein. Met de juiste opstelling zie je wel interferentie.
x interferentie bestaat alleen bij laserlicht | Ook met een gewone lamp lukt het, als het licht van één bron eerst wordt gesplitst.
U Atomen in een lamp zenden los van elkaar korte golftreinen uit. Het patroon verspringt zo vaak dat je alleen een gemiddelde ziet: gelijkmatig licht.
B 0

#s13 5.2.4 i
V Young gebruikte bij zijn dubbele spleet één kleine lichtbron. Waarom werken de twee spleten dan als coherente bronnen?
= het licht in beide spleten komt uit dezelfde golf, zodat hun faseverschil constant blijft
x elke spleet maakt zijn eigen nieuwe licht | Een spleet maakt geen licht. Hij laat alleen een deel van de golf door.
x de spleten maken het licht feller | Coherentie gaat over de fase, niet over de felheid.
x het licht uit de spleten heeft geen fase meer | Zonder vaste fase zou er juist geen interferentie zijn.
U Als de bron van fase verandert, gebeurt dat in beide spleten tegelijk. Het verschil blijft gelijk en het patroon staat stil.
B 0

#s14 5.2.4 k
V Wanneer noem je twee lichtbronnen coherent?
= als ze dezelfde frequentie en een constant faseverschil hebben
x als ze dezelfde amplitude hebben | Bij gelijke amplitude is de uitdoving volledig, maar voor coherentie is dat niet nodig.
x als ze altijd precies in fase zijn | Een vast faseverschil dat niet nul is, mag ook.
x als ze even ver van het scherm staan | De afstand bepaalt waar maxima en minima liggen, niet of de bronnen coherent zijn.
U Alleen met een constant faseverschil blijven maxima en minima op hun plaats en kun je het patroon zien.
B 0

#s15 5.2.5 r
V Licht van 590 nm valt op een dubbele spleet. De spleten liggen 0,25 mm uit elkaar en het scherm staat op 1,5 m. Hoe groot is de afstand tussen twee lichte strepen naast elkaar, dicht bij het midden?
= 3,5 mm | 590[nm]*1.5[m]/(0.25[mm])
x 7,1 mm | 2*590e-6*1500/0.25 | Dit is de afstand over twee strepen.
x 1,8 mm | 590e-6*1500/0.25/2 | Dit is de afstand van een lichte streep tot de donkere streep ernaast.
U $\sin\theta=\frac{\lambda}{d}=\frac{590\cdot 10^{-9}}{0,25\cdot 10^{-3}}=2,36\cdot 10^{-3}$. Bij kleine hoeken is de afstand $2,36\cdot 10^{-3}\cdot 1,5=3,5\cdot 10^{-3}$ m.
B 18

#s16 5.2.5 i
V Bij een dubbele spleet vervang je rood licht door blauw licht. Wat gebeurt er met het patroon?
= de lichte strepen komen dichter bij elkaar
x de lichte strepen komen verder uit elkaar | Blauw heeft een kleinere golflengte, dus kleinere hoeken.
x de strepen blijven op dezelfde plaats, alleen de kleur verandert | Alleen de middelste streep blijft op zijn plaats.
x er is geen patroon meer te zien | Blauw licht interfereert net zo goed.
U $\sin\theta=m\frac{\lambda}{d}$. Een kleinere golflengte geeft een kleinere hoek voor elke orde.
B 18

#s17 5.2.5 i
V Licht van 650 nm valt loodrecht op een tralie met 300 lijnen per mm. Wat is de hoogste orde die je kunt zien?
= de vijfde
x de zesde | De sinus van de hoek zou dan 1,17 zijn. Dat kan niet.
x de tweede | Bij de tweede orde is de sinus pas 0,39. Er passen nog hogere ordes in.
x er is geen hoogste orde | De sinus van een hoek is nooit groter dan 1.
U $d=\frac{1}{300}$ mm $=3,33\cdot 10^{-6}$ m. $m=\frac{d\sin\theta}{\lambda}$ is hoogstens $\frac{3,33\cdot 10^{-6}}{650\cdot 10^{-9}}=5,1$. Rond af naar beneden: 5.
B 19

#s18 5.2.5 i
V Een dubbele spleet en een tralie hebben dezelfde afstand d tussen de spleten. Je gebruikt hetzelfde licht. Wat is het verschil tussen de patronen?
= de maxima liggen op dezelfde plaats, maar zijn bij de tralie smaller en feller
x de maxima liggen bij de tralie verder uit elkaar | De plaats hangt alleen af van de golflengte en d. Die zijn gelijk.
x de maxima liggen op dezelfde plaats, maar zijn bij de tralie breder | Door de vele spleten is er al bij een kleine afwijking van de hoek uitdoving.
x bij de tralie zijn er geen donkere gebieden | Tussen de scherpe maxima is het bij een tralie juist bijna helemaal donker.
U Voor beide geldt $\sin\theta=m\frac{\lambda}{d}$. Door de scherpe maxima kun je met een tralie golflengtes nauwkeurig meten.
B 18 en 19

#s19 5.2.5 r s3 p1
V Licht van 589 nm valt loodrecht op een tralie. Het maximum van de eerste orde ligt bij 20,0°. Hoeveel lijnen heeft de tralie?
= 581 per mm | sin(20)/(589[nm])
x 290 per mm | sin(20)/589e-6/2 | Hier is m = 2 gebruikt. Het gaat om de eerste orde.
x 618 per mm | tan(20)/589e-6 | Hier is de tangens gebruikt in plaats van de sinus. Bij 20° maakt dat al verschil.
U $d=\frac{\lambda}{\sin\theta}=\frac{589\cdot 10^{-9}}{\sin 20,0°}=1,72\cdot 10^{-6}$ m. Het aantal lijnen per meter is $\frac{1}{d}=5,81\cdot 10^{5}$, dus 581 per mm.
B 19

#s20 5.2.5 i p3
V Voor een enkele spleet met breedte W en een dubbele spleet met afstand d staan er in het formuleboekje bijna gelijke formules. Wat vind je bij $\sin\theta=\frac{\lambda}{W}$ en wat bij $\sin\theta=\frac{\lambda}{d}$?
= bij de enkele spleet een minimum, bij de dubbele spleet een maximum
x bij de enkele spleet een maximum, bij de dubbele spleet een minimum | De twee zijn verwisseld.
x bij beide een maximum | Bij de enkele spleet doven de bovenste en onderste helft van de spleet elkaar dan juist uit.
x bij beide een minimum | Bij twee spleten is het weglengteverschil dan een hele golflengte en is er versterking.
U Dubbele spleet: twee bronnen met weglengteverschil λ versterken elkaar. Enkele spleet: het verschil tussen de randen is λ, dus tussen elk punt en het punt een halve spleet verder ½λ. Alles dooft per paar uit.
B 18 en 19

#s21 5.2.6 r s3
V Een glazen lens (n = 1,52) krijgt een ontspiegelende laag met n = 1,38. Hoe dik moet de laag minstens zijn om terugkaatsing van licht met een golflengte van 560 nm in lucht te onderdrukken?
= 101 nm | 560[nm]/(4*1.38)
x 140 nm | 560/4 | Hier is de golflengte in lucht gebruikt. In de laag is de golflengte kleiner.
x 203 nm | 560/(2*1.38) | Dit is een halve golflengte in de laag. Heen en terug is dat een hele: versterking.
U Aan beide kanten van de laag is er een fasesprong, dus die vallen tegen elkaar weg. Voor uitdoving moet heen en terug een halve golflengte zijn: $d=\frac{\lambda}{4n}=\frac{560}{4\cdot 1,38}=101$ nm.
B 19

#s22 5.2.6 i
V Een zeepvlies wordt bovenaan zo dun dat de dikte veel kleiner is dan de golflengte van licht. In teruggekaatst licht ziet dat deel er zwart uit. Waarom?
= maar één van de twee teruggekaatste golven heeft een fasesprong, dus ze doven elkaar uit
x de laag is te dun om licht terug te kaatsen | Beide oppervlakken kaatsen licht terug, maar die golven heffen elkaar op.
x het vlies neemt al het licht op | Een vlies van water neemt bijna geen licht op. Het licht gaat erdoorheen.
x beide teruggekaatste golven hebben een fasesprong | Dan zouden ze in fase zijn en elkaar versterken.
U Aan de voorkant kaatst het licht terug op een hogere n: een fasesprong van een halve periode. Aan de achterkant niet. Het weglengteverschil is bijna nul, dus ze zijn in tegenfase.
B 0

#s23 5.2.6 i
V Wanneer krijgt licht bij terugkaatsing een fasesprong van een halve periode?
= als het terugkaatst op een stof met een grotere brekingsindex
x als het terugkaatst op een stof met een kleinere brekingsindex | Dan is er geen fasesprong. Vergelijk het met een touw met een los uiteinde.
x bij elke terugkaatsing | Dan zouden de twee golven bij een zeepvlies beide een fasesprong hebben.
x als het door een grensvlak heen gaat | Doorgelaten licht krijgt geen fasesprong.
U Deze regel staat niet in het formuleboekje. Vergelijk het met een touw dat vastzit: daar komt de golf omgekeerd terug.
B 0

#s24 5.2.6 i p2
V Een laagje olie (n = 1,45) drijft op water (n = 1,33). Licht valt er loodrecht op. Bij welke kleinste dikte versterken de teruggekaatste golven elkaar?
= een kwart van de golflengte in de olie
x een halve golflengte in de olie | Heen en terug is dat een hele golflengte. Samen met de ene fasesprong geeft dat uitdoving.
x een kwart van de golflengte in lucht | Het licht legt de extra weg in de olie af. Daar is de golflengte kleiner.
x een hele golflengte in de olie | Ook dan is er uitdoving, door de ene fasesprong.
U Alleen bij de overgang van lucht naar olie is er een fasesprong. Voor versterking moet de extra weg dan een halve golflengte zijn. Heen en terug, dus de dikte is een kwart.
B 19

#z11 W1 r
V Los b op uit $\frac{1}{b}=\frac{1}{4,0}-\frac{1}{12}$.
= 6,0 | 1/(1/4-1/12)
x 0,17 | 1/4-1/12 | Dit is $\frac{1}{b}$. Neem nog het omgekeerde.
x −8,0 | 4-12 | De noemers mag je niet van elkaar aftrekken.
x 3,0 | 1/(1/4+1/12) | Hier zijn de breuken opgeteld.
U Maak de noemers gelijk: $\frac{3}{12}-\frac{1}{12}=\frac{2}{12}$. Draai de breuk om: $b=\frac{12}{2}=6,0$.
B 0

#z12 W1 i
V Schrijf $n_1\sin\theta_1=n_2\sin\theta_2$ om naar $\sin\theta_2$.
= $\sin\theta_2=\frac{n_1\sin\theta_1}{n_2}$
x $\sin\theta_2=\frac{n_2\sin\theta_1}{n_1}$ | De brekingsindices zijn verwisseld.
x $\sin\theta_2=n_1n_2\sin\theta_1$ | Deel door $n_2$ in plaats van ermee te vermenigvuldigen.
x $\sin\theta_2=\frac{n_1\theta_1}{n_2}$ | De sinus van de eerste hoek is weggevallen.
U Deel beide kanten door $n_2$. Daarna neem je de inverse sinus om de hoek zelf te vinden.
B 0

#z13 W4 r
V Voor een hoek tussen 0° en 90° geldt $\sin\theta=0,50$. Hoe groot is de hoek?
= 30° | asin(0.5)
x 60° | acos(0.5) | Dit is de hoek met een cosinus van 0,50.
x 27° | atan(0.5) | Dit is de hoek met een tangens van 0,50.
U Gebruik de inverse sinus: shift en dan sin. Controleer dat je rekenmachine op graden staat.
B 0

#z14 W4 i
V Je zoekt een brekingshoek en vindt $\sin\theta_2=1,2$. Je rekenmachine geeft een foutmelding. Wat betekent dat?
= zo'n hoek bestaat niet, er is totale reflectie
x je rekenmachine moet op radialen staan | De inverse sinus van 1,2 bestaat ook in radialen niet.
x de hoek is groter dan 90° | De sinus van een hoek is nooit groter dan 1, ook niet voorbij 90°.
x de hoek is 1,2° | 1,2 is de sinus, niet de hoek.
U De sinus ligt altijd tussen −1 en 1. In de wet van Snellius betekent een waarde boven 1 dat er geen gebroken straal is. Controleer wel eerst of je $n_1$ en $n_2$ niet hebt verwisseld.
B 0

#z15 W10 r s3
V Een tralie heeft 400 lijnen per mm. Hoe groot is de afstand tussen twee lijnen?
= 2,50·10^-6 m | 1/(400[per mm])
x 2,50·10^-3 m | 1/400 | Dit getal is in millimeter. Reken nog om naar meter.
x 4,00·10^5 m | 400000 | Dit is het aantal lijnen per meter.
U $d=\frac{1}{400}$ mm $=2,50\cdot 10^{-3}$ mm $=2,50\cdot 10^{-6}$ m.
B 0

#z16 W6 r
V Een gas wordt samengeperst tot de helft van het volume. Hoe groot is $\ln\frac{V_f}{V_i}$?
= −0,69 | ln(0.5)
x +0,69 | ln(2) | Dit hoort bij een verdubbeling van het volume.
x −0,30 | log(0.5) | Dit is de logaritme met grondtal 10. Gebruik de toets ln.
x +0,50 | 0.5 | Dit is de verhouding zelf. De logaritme is vergeten.
U $\ln 0,50=-0,69$. Het minteken past bij samenpersen: het gas verricht negatieve arbeid.
B 0

#z17 W1 i
V Schrijf $P=\sigma AT^4$ om naar T.
= $T=\left(\frac{P}{\sigma A}\right)^{0,25}$
x $T=\frac{P}{4\sigma A}$ | Een vierde macht maak je niet ongedaan door te delen door 4.
x $T=\sqrt{\frac{P}{\sigma A}}$ | Dit maakt een kwadraat ongedaan. Neem nog een keer de wortel.
x $T=\left(\frac{\sigma A}{P}\right)^{0,25}$ | De breuk is omgekeerd.
U Deel eerst door $\sigma A$. Neem daarna de vierdemachtswortel. Op je rekenmachine kun je twee keer de wortel nemen.
B 0

#z18 W9 i
V Een gas zet uit van $V_1$ naar $V_2$ terwijl de druk verandert. Wat stelt de integraal $\int_{V_1}^{V_2}p dV$ voor?
= de arbeid door het gas: de oppervlakte onder de grafiek in het (p,V)-diagram
x de helling van de grafiek in het (p,V)-diagram | De helling vind je met de afgeleide.
x de gemiddelde druk tijdens het uitzetten | De gemiddelde druk is de integraal gedeeld door de volumeverandering.
x de warmte die het gas opneemt | Warmte is alleen gelijk aan de arbeid als de inwendige energie niet verandert.
U Knip het proces in stukjes met bijna constante druk. Elk stukje levert $p\Delta V$ op. De som van alle smalle rechthoeken is de oppervlakte.
B 0
`);
