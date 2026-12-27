// 5.3 Zien en optische instrumenten. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#l01 5.3.1 i
V Je loopt vanuit de zon een donkere kamer in. Wat doen je pupillen en waarom?
= ze worden groter, zodat er meer licht op het netvlies komt
x ze worden kleiner, zodat er meer licht op het netvlies komt | Een kleinere opening laat juist minder licht door.
x ze worden groter, zodat de ooglens sterker wordt | De pupil regelt de hoeveelheid licht. De kringspier rond de lens regelt de sterkte van de ooglens.
x ze blijven gelijk, alleen het netvlies past zich aan | Het netvlies past zich ook aan, maar de pupil reageert binnen een paar seconden.
U De iris regelt de grootte van de pupil. Een 2 keer zo grote diameter laat 4 keer zoveel licht door.
B 0

#l02 5.3.1 i
V Waar in het oog wordt licht het sterkst gebroken?
= bij het hoornvlies, op de overgang van lucht naar oog
x bij de ooglens | De ooglens regelt het scherpstellen, maar levert maar ongeveer een derde van de totale sterkte.
x bij het netvlies | Op het netvlies wordt het licht opgevangen, niet gebroken.
x bij de pupil | De pupil is een opening. Daar breekt licht niet.
U Het verschil in brekingsindex is het grootst tussen lucht (1,00) en hoornvlies (1,38). Rond de ooglens is het verschil veel kleiner. Het hoornvlies levert ongeveer 40 dpt, de ooglens ongeveer 20 dpt.
B 0

#l03 5.3.1 i
V Welke eigenschappen heeft het beeld op je netvlies als je naar een boom kijkt?
= reëel, omgekeerd en verkleind
x virtueel, rechtop en verkleind | Een virtueel beeld kun je niet op een scherm opvangen. Het netvlies werkt als een scherm.
x reëel, rechtop en verkleind | Een reëel beeld van één lens staat omgekeerd. Je hersenen verwerken dat tot rechtop zien.
x reëel, omgekeerd en vergroot | Een boom past alleen verkleind op je netvlies.
U Het oog werkt als een camera met een voorwerp ver buiten 2 keer de brandpuntsafstand.
B 18

#l04 5.3.2 i
V Je kijkt eerst naar een kerktoren in de verte en dan naar je telefoon. Wat gebeurt er in je oog?
= de kringspier trekt samen en de ooglens wordt boller
x de kringspier ontspant en de ooglens wordt boller | Bij een ontspannen kringspier staan de lensbandjes strak en is de lens juist plat.
x de kringspier trekt samen en de ooglens wordt platter | Voor dichtbij is een sterkere, dus bollere lens nodig.
x de ooglens schuift naar voren | Zo stelt een camera scherp. Het oog verandert de vorm van de lens.
U De beeldafstand in het oog ligt vast. Bij een kleinere voorwerpsafstand moet de brandpuntsafstand kleiner worden. Dit heet accommoderen.
B 18

#l05 5.3.2 i
V Wat is het nabijheidspunt van een oog?
= het dichtstbijzijnde punt dat je nog scherp kunt zien, met maximaal geaccommodeerd oog
x het dichtstbijzijnde punt dat je scherp ziet zonder te accommoderen | Zonder accommoderen zie je scherp bij het vertepunt.
x het verste punt dat je nog scherp kunt zien | Dat is het vertepunt. Voor een normaal oog ligt dat oneindig ver weg.
x het punt op het netvlies waar je het scherpst ziet | Dat is de gele vlek.
U Voor een normaal oog rekent men met 25 cm. Bij kinderen ligt het dichterbij, bij ouderen verder weg.
B 18

#l06 5.3.2 r
V Een oog kijkt eerst naar een ster en dan naar een boek op 25 cm. De afstand van lens tot netvlies blijft 17 mm. Hoeveel neemt de sterkte van het oog toe?
= 4,0 dpt | 1/(0.25[m])+1/(17[mm])-1/(17[mm])
x 63 dpt | 4+1/0.017 | Dit is de totale sterkte bij het lezen. Gevraagd is de toename.
x 59 dpt | 1/0.017 | Dit is de sterkte bij het kijken naar de ster.
x 0,25 dpt | 0.25 | Dit is de afstand in meter. De sterkte is het omgekeerde.
U $S=\frac{1}{v}+\frac{1}{b}$. De term $\frac{1}{b}$ blijft gelijk. De term $\frac{1}{v}$ gaat van 0 naar $\frac{1}{0,25}=4,0$ dpt.
B 18

#l07 5.3.2 i p2
V Waarom zie je onder water zonder duikbril wazig, ook als je maximaal accommodeert?
= de overgang van water naar hoornvlies breekt het licht nauwelijks
x water houdt het licht tegen | Helder water laat over enkele meters genoeg licht door.
x de ooglens wordt door de waterdruk platgedrukt | Dat effect speelt hier geen rol. In een duikbril is de druk bijna gelijk en zie je wel scherp.
x water breekt het licht te sterk naar het oog toe | Het oog krijgt juist te weinig breking. Het beeld zou achter het netvlies komen.
U Water (1,33) en hoornvlies (1,38) hebben bijna dezelfde brekingsindex. Het hoornvlies verliest daardoor bijna al zijn sterkte. Met een duikbril zit er weer lucht voor het oog.
B 18

#l08 5.3.3 r
V Een verziend persoon heeft het nabijheidspunt op 1,0 m. Welke sterkte moet een contactlens hebben om op 25 cm te kunnen lezen?
= +3,0 dpt | 1/(0.25[m])-1/(1[m])
x +5,0 dpt | 1/0.25+1/1 | Het beeld is virtueel, dus b is −1,0 m. Die term moet je aftrekken.
x +4,0 dpt | 1/0.25 | Hier is vergeten dat het oog zelf al scherp kan zien op 1,0 m.
x −3,0 dpt | -(1/0.25-1) | Een negatieve lens maakt het probleem groter.
U De lens moet van een boek op 25 cm een virtueel beeld maken op 1,0 m: $S=\frac{1}{0,25}+\frac{1}{-1,0}=+3,0$ dpt.
B 18

#l09 5.3.3 i
V Waar ligt bij een bijziend, ongeaccommodeerd oog het beeld van een voorwerp ver weg, en welke lens helpt?
= vóór het netvlies, een holle lens
x vóór het netvlies, een bolle lens | Een bolle lens bundelt het licht nog meer. Het beeld komt dan nog verder naar voren.
x achter het netvlies, een bolle lens | Dit hoort bij verziendheid.
x achter het netvlies, een holle lens | Een beeld achter het netvlies vraagt juist om meer sterkte.
U Een bijziend oog is te sterk of te lang. Een holle lens met een negatieve sterkte haalt er wat van de sterkte af.
B 18

#l10 5.3.3 i
V Waarom hebben veel mensen vanaf ongeveer 45 jaar een leesbril nodig?
= de ooglens wordt stijver en kan minder bol worden, zodat het nabijheidspunt verder weg komt
x de ooglens wordt steeds boller, zodat het vertepunt dichterbij komt | Dan zouden ze juist in de verte slecht zien.
x het hoornvlies wordt dikker en laat minder licht door | Meer licht helpt wel bij lezen, maar het probleem is het scherpstellen.
x het oog wordt korter, zodat het beeld achter het netvlies valt | De lengte van een volwassen oog verandert nauwelijks.
U Oudziendheid is een verlies van accommodatievermogen. In de verte zien blijft gewoon mogelijk. Een positieve lens neemt een deel van het accommoderen over.
B 0

#l11 5.3.3 r p1
V Een bijziend persoon ziet zonder bril alles verder dan 40 cm wazig. Welke sterkte moeten de contactlenzen hebben om in de verte scherp te zien?
= −2,5 dpt | -1/(0.4[m])
x +2,5 dpt | 1/0.4 | Het beeld moet virtueel zijn op 40 cm. Daarvoor is een negatieve lens nodig.
x −0,40 dpt | -0.4 | Dit is de brandpuntsafstand in meter. De sterkte is het omgekeerde.
x −4,0 dpt | -1/0.25 | Hier is het gewone nabijheidspunt van 25 cm gebruikt in plaats van het vertepunt van 40 cm.
U Een voorwerp heel ver weg moet een virtueel beeld krijgen in het vertepunt: $S=\frac{1}{\infty}+\frac{1}{-0,40}=-2,5$ dpt.
B 18

#l12 5.3.3 i p3
V Een oudziend persoon met normaal zicht in de verte kijkt met een leesbril van +2 dpt naar een verkeersbord ver weg. Hoe ziet het bord eruit en waarom?
= wazig, want het beeld ligt vóór het netvlies
x wazig, want het beeld ligt achter het netvlies | De bril voegt sterkte toe. Het beeld komt daardoor naar voren.
x scherp, want het oog accommodeert minder | Het oog is in de verte al helemaal ontspannen. Minder sterk kan het niet worden.
x scherp, want een leesbril werkt alleen dichtbij | De bril breekt licht van elke afstand.
U Met de bril erbij is dit oog tijdelijk bijziend. Het vertepunt ligt dan op 0,5 m.
B 18

#l13 5.3.4 r
V Een vergrootglas heeft een brandpuntsafstand van 5,0 cm. Het nabijheidspunt is 25 cm. Hoe groot is de hoekvergroting bij een ongeaccommodeerd oog?
= 5,0 | 25[cm]/(5[cm])
x 6,0 | 25/5+1 | Dit geldt voor een maximaal geaccommodeerd oog.
x 0,20 | 5/25 | De breuk is omgekeerd.
x 20 | 1/0.05 | Dit is de sterkte van de lens in dioptrie.
U $N_{ang}=\frac{n}{f}=\frac{25}{5,0}=5,0$. Het voorwerp ligt dan in het brandpunt.
B 18

#l14 5.3.4 i
V Je gebruikt een vergrootglas om een vergroot, rechtopstaand beeld van een postzegel te zien. Waar moet de postzegel liggen?
= binnen de brandpuntsafstand of in het brandpunt van de lens
x tussen 1 en 2 keer de brandpuntsafstand | Dan ontstaat er een reëel, omgekeerd beeld aan de andere kant.
x precies op 2 keer de brandpuntsafstand | Dan is het beeld reëel, omgekeerd en even groot.
x verder dan 2 keer de brandpuntsafstand | Dan is het beeld reëel, omgekeerd en verkleind.
U Binnen het brandpunt is het beeld virtueel, rechtop en vergroot. In het brandpunt zelf komt er een evenwijdige bundel uit de lens. Daar kijk je ontspannen naar.
B 18

#l15 5.3.4 i
V Je hebt twee vergrootglazen: A van 10 dpt en B van 20 dpt. Welk vergroot het sterkst?
= B, want de brandpuntsafstand is kleiner
x A, want de brandpuntsafstand is groter | De hoekvergroting is n gedeeld door f. Een grotere f geeft een kleinere vergroting.
x B, want de brandpuntsafstand is groter | B vergroot wel het sterkst, maar bij 20 dpt hoort juist de kleinste brandpuntsafstand.
x ze vergroten even sterk, want het nabijheidspunt is gelijk | Ook de brandpuntsafstand telt mee.
U A heeft f = 10 cm en een hoekvergroting van 2,5. B heeft f = 5 cm en een hoekvergroting van 5.
B 18

#l16 5.3.5 i
V Wat betekent hoekvergroting bij een optisch instrument?
= de gezichtshoek met het instrument gedeeld door de gezichtshoek met het blote oog
x de grootte van het beeld gedeeld door de grootte van het voorwerp | Dat is de lineaire vergroting.
x de brandpuntsafstand gedeeld door de voorwerpsafstand | Dit is geen vergroting.
x het verschil tussen de gezichtshoek met en zonder instrument | Een vergroting is een verhouding, geen verschil.
U Hoe groot je iets ziet, hangt af van de grootte van het beeld op je netvlies. Die volgt uit de gezichtshoek.
B 18

#l17 5.3.5 r
V Een boom van 10 m hoog staat op 200 m. Je bekijkt hem met een verrekijker met een hoekvergroting van 8,0. Onder welke gezichtshoek zie je de boom door de kijker? Reken met de benadering voor kleine hoeken.
= 0,40 rad | 8*10[m]/(200[m])
x 0,050 rad | 10/200 | Dit is de gezichtshoek met het blote oog.
x 23 rad | 0.4*57.29578 | Dit is de hoek in graden.
U Met het blote oog: $\frac{10}{200}=0,050$ rad. Met de kijker 8,0 keer zo groot: 0,40 rad. Dat is ongeveer 23°.
B 18

#l18 5.3.5 i
V Door een telescoop zie je de maan veel groter. Toch is het beeld van de maan in de telescoop maar een paar centimeter groot. Hoe kan dat?
= je ziet dat beeld onder een veel grotere hoek dan de maan zelf
x de telescoop maakt de maan in werkelijkheid groter | Een instrument verandert het voorwerp niet.
x de lineaire vergroting van een telescoop is altijd groter dan 1 | Het beeld is juist heel veel kleiner dan de maan. De lineaire vergroting is bijna nul.
x je hersenen vergroten elk beeld in een telescoop | Het beeld op je netvlies is echt groter.
U Bij verre voorwerpen zegt de lineaire vergroting niets. Het gaat om de hoekvergroting, want die bepaalt de grootte op je netvlies.
B 18

#l19 5.3.6 r
V Een sterrenkijker heeft een objectief met een brandpuntsafstand van 900 mm en een oculair van 25 mm. Hoe groot is de hoekvergroting?
= 36 | 900[mm]/(25[mm])
x 0,028 | 25/900 | De breuk is omgekeerd.
x 875 | 900-25 | De brandpuntsafstanden zijn van elkaar afgetrokken in plaats van gedeeld.
U $N_{ang}=\frac{f_{obj}}{f_{oc}}=\frac{900}{25}=36$. Voor een grotere vergroting neem je een oculair met een kleinere brandpuntsafstand.
B 18

#l20 5.3.6 r s3
V Een sterrenkijker heeft een objectief van 90,0 cm en een oculair van 2,5 cm brandpuntsafstand. Je kijkt met een ontspannen oog naar een ster. Hoe groot is de afstand tussen de lenzen?
= 92,5 cm | 90[cm]+2.5[cm]
x 87,5 cm | 90-2.5 | Bij twee bolle lenzen ligt het tussenbeeld tussen de lenzen. Je telt de brandpuntsafstanden op.
x 45,0 cm | 90/2 | Het tussenbeeld ligt in het brandpunt van het objectief, dus op 90 cm.
x 36,0 cm | 90/2.5 | Dit is de hoekvergroting, geen afstand.
U Het objectief maakt een tussenbeeld in zijn brandpunt. Dat ligt ook in het brandpunt van het oculair. De afstand is $90,0+2,5=92,5$ cm.
B 0

#l21 5.3.6 i
V Wat doen het objectief en het oculair van een microscoop?
= het objectief maakt een vergroot reëel tussenbeeld, het oculair werkt daarvoor als vergrootglas
x het objectief werkt als vergrootglas, het oculair maakt een reëel beeld van het preparaat | De rollen zijn verwisseld. Het objectief zit dicht bij het preparaat.
x het objectief maakt een verkleind reëel tussenbeeld, het oculair vergroot dat weer | Dit past bij een sterrenkijker. Bij een microscoop ligt het preparaat net buiten het brandpunt van het objectief.
x beide lenzen maken een virtueel beeld van het preparaat | Het tussenbeeld van het objectief is reëel.
U Het tussenbeeld ligt in of net binnen het brandpunt van het oculair. Het eindbeeld is virtueel en omgekeerd.
B 18

#l22 5.3.6 r p3
V Bij een microscoop is de afstand tussen de lenzen 20,0 cm. Het objectief heeft een brandpuntsafstand van 0,50 cm, het oculair van 2,5 cm. Het nabijheidspunt is 25 cm. Hoe groot is de hoekvergroting, zonder op het teken te letten?
= 3,5·10^2 | (20[cm]-2.5[cm])*25[cm]/(0.5[cm]*2.5[cm])
x 4,0·10^2 | 20*25/(0.5*2.5) | Zo reken je als L de buislengte is. Hier is de afstand tussen de lenzen gegeven, dus de brandpuntsafstand van het oculair moet er nog af.
x 14 | (20-2.5)/(0.5*2.5) | Het nabijheidspunt van 25 cm is vergeten.
x 5,0 | 2.5/0.5 | Dit is alleen de verhouding van de brandpuntsafstanden.
U $M=\frac{(L-f_e)N}{f_of_e}=\frac{17,5\cdot 25}{0,50\cdot 2,5}=3,5\cdot 10^{2}$. Hier is L de afstand tussen de lenzen, N het nabijheidspunt en $f_e$ de brandpuntsafstand van het oculair. In het formuleboekje staat een minteken: het beeld is omgekeerd.
B 18

#l23 5.3.6 i p2
V Twee telescopen hebben dezelfde brandpuntsafstanden. Telescoop A heeft een objectief met een 2 keer zo grote diameter als B. Wat is het voordeel van A?
= A vangt meer licht op en kan fijnere details scheiden
x A heeft een 2 keer zo grote hoekvergroting | De hoekvergroting hangt alleen af van de brandpuntsafstanden.
x A vangt meer licht op, maar ziet minder details door buiging | Een grotere opening geeft juist minder buiging.
x A heeft geen voordeel, alleen meer gewicht | De diameter bepaalt de lichtsterkte en het scheidend vermogen.
U De oppervlakte is 4 keer zo groot, dus er komt 4 keer zoveel licht binnen. De kleinste hoek die je kunt scheiden is $1,22\frac{\lambda}{D}$. Die wordt 2 keer zo klein.
B 18 en 19
`);
