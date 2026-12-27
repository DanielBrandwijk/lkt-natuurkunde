// 4.1 Lading, 4.2 Elektrisch veld en 4.3 Elektrische potentiaal. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#e01 4.1.1 r
V Twee gelijke metalen bollen hebben een lading van +6,0 nC en −2,0 nC. Ze raken elkaar en gaan weer uit elkaar. Hoe groot is daarna de lading op elke bol?
= 2,0 nC | (6[nC]-2[nC])/2
x 4,0 nC | (6+2)/2 | Hier is het minteken genegeerd. Tegengestelde ladingen heffen elkaar deels op.
x 3,0 nC | 6/2 | Hier is alleen de positieve lading verdeeld.
x 8,0 nC | 6+2 | Dit is het verschil tussen de ladingen, niet de verdeelde totale lading.
U De totale lading blijft $6,0-2,0=4,0$ nC. Gelijke bollen krijgen elk de helft: 2,0 nC.
B 0

#e02 4.1.1 i
V Je wrijft een neutrale ballon langs neutraal haar. De ballon wordt negatief. Wat geldt voor het haar?
= het haar wordt positief, met een even grote lading als de ballon
x het haar blijft neutraal | De elektronen op de ballon komen van het haar. Daar is dus een tekort.
x het haar wordt ook negatief | Dan zou er lading uit het niets ontstaan.
x het haar krijgt protonen van de ballon en wordt positief | Protonen zitten vast in de atoomkernen. Alleen elektronen gaan over.
U Bij wrijven wordt lading gescheiden, niet gemaakt. De totale lading blijft nul.
B 0

#e03 4.1.1 r
V Een neutrale glazen staaf krijgt door wrijven een lading van +3,2 nC. Hoeveel elektronen heeft de staaf afgestaan?
= 2,0·10^10 | 3.2[nC]/qe
x 2,0·10^19 | 3.2/1.602e-19 | Het voorvoegsel nano is vergeten.
x 5,0·10^-11 | 1.602e-19/3.2e-9 | De breuk is omgekeerd. Een aantal elektronen kan niet kleiner zijn dan 1.
U $n=\frac{q}{e}=\frac{3,2\cdot 10^{-9}}{1,60\cdot 10^{-19}}=2,0\cdot 10^{10}$ elektronen.
B 0

#e04 4.1.1 i p1
V Drie gelijke metalen bollen A, B en C staan los van elkaar. Alleen A heeft een lading Q. A raakt eerst B en daarna C. Hoe groot is de lading op A aan het eind?
= een kwart van Q
x een derde van Q | Dat zou kloppen als de drie bollen elkaar tegelijk raken.
x de helft van Q | Dat is de lading na het eerste contact.
x een achtste van Q | A verdeelt zijn lading twee keer, niet drie keer.
U Na contact met B heeft A nog $\frac{1}{2}Q$. Die helft wordt weer eerlijk gedeeld met C: $\frac{1}{4}Q$.
B 0

#e05 4.1.2 i
V Waarom geleidt koper goed, maar glas bij kamertemperatuur bijna niet?
= in koper kunnen elektronen vrij door het metaalrooster bewegen, in glas zitten ze gebonden
x koper bevat meer protonen, die de stroom geleiden | De protonen zitten vast in de kernen en bewegen niet door het metaal.
x koper heeft een overschot aan elektronen en is daardoor negatief geladen | Een stuk koper is normaal neutraal. Het gaat om de beweeglijkheid van de elektronen.
U Geleiding vraagt beweeglijke ladingsdragers. In metalen zijn dat de vrije elektronen.
B 0

#e06 4.1.2 k
V Welke deeltjes geleiden de stroom in een oplossing van keukenzout in water?
= positieve en negatieve ionen
x vrije elektronen | Dat geldt in metalen. In water zijn vrijwel geen vrije elektronen.
x alleen de positieve ionen | De negatieve ionen bewegen de andere kant op en dragen ook bij.
x neutrale watermoleculen | Neutrale deeltjes verplaatsen geen netto lading.
U Natriumionen (positief) en chloride-ionen (negatief) bewegen in tegengestelde richting. Beide bewegingen dragen bij aan de stroom in dezelfde richting.
B 0

#e07 4.1.2 i
V Wat gebeurt er met de weerstand van een metaaldraad als de temperatuur stijgt, en waarom?
= die wordt groter, want de trillende atomen hinderen de elektronen meer
x die wordt kleiner, want de elektronen bewegen sneller | De willekeurige snelheid neemt iets toe, maar er zijn ook meer botsingen.
x die blijft gelijk, want het aantal vrije elektronen blijft gelijk | Het aantal blijft wel gelijk, maar de botsingen nemen toe.
U In een metaal bepalen botsingen met het rooster de weerstand. Bij een halfgeleider ligt dat anders: daar komen bij opwarmen veel ladingsdragers vrij.
B 0

#e08 4.1.3 i
V Je houdt een negatief geladen staaf dicht bij een neutrale, geïsoleerde metalen bol, zonder contact. Wat gebeurt er?
= de kant bij de staaf wordt positief, de verre kant negatief, en de bol wordt aangetrokken
x de bol wordt als geheel positief en wordt aangetrokken | Zonder contact blijft de totale lading van de bol nul.
x de kant bij de staaf wordt negatief en de bol wordt afgestoten | De elektronen in de bol gaan juist van de staaf af.
x er gebeurt niets, want de bol is neutraal | De vrije elektronen in de bol verschuiven wel.
U De positieve kant is dichterbij dan de negatieve kant. De aantrekking is daardoor sterker dan de afstoting.
B 0

#e09 4.1.3 i
V Je wilt een metalen bol door influentie laden met een negatieve staaf. In welke volgorde werk je?
= staaf erbij, bol aarden, aarding weg, staaf weg
x staaf erbij, bol aarden, staaf weg, aarding weg | Als de staaf eerst weggaat, stromen de elektronen via de aarde terug. De bol wordt weer neutraal.
x staaf erbij, staaf weg, bol aarden, aarding weg | Zonder staaf is er geen ladingsscheiding meer op het moment dat je aardt.
U Met de staaf in de buurt gaan elektronen van de bol naar de aarde. Door eerst de aarding te verbreken, kunnen ze niet terug. De bol blijft positief achter.
B 0

#e10 4.1.3 i
V Een elektroscoop is negatief geladen, de blaadjes staan uit elkaar. Je brengt een geladen staaf langzaam dichter bij de bovenkant, zonder contact. De blaadjes gaan vanaf het begin verder uit elkaar. Welke lading heeft de staaf?
= negatief
x positief | Een positieve staaf trekt elektronen naar boven. De blaadjes komen dan eerst naar elkaar toe.
x dat kun je zo niet weten | Omdat je het teken van de elektroscoop kent, kun je het wel bepalen.
U De negatieve staaf duwt extra elektronen naar de blaadjes. Die worden negatiever en stoten elkaar sterker af.
B 0

#e11 4.1.3 i p2
V Je houdt een positieve staaf bij een neutrale metalen bol, zonder contact. Je aardt de bol even, verbreekt de aarding en haalt daarna de staaf weg. Welke lading houdt de bol over, en wat gebeurt er met de lading van de staaf?
= de bol wordt negatief, de lading van de staaf blijft gelijk
x de bol wordt positief, de lading van de staaf blijft gelijk | De positieve staaf trekt elektronen vanuit de aarde naar de bol.
x de bol wordt positief, de lading van de staaf wordt kleiner | Dat hoort bij laden door contact.
x de bol wordt negatief, de lading van de staaf wordt kleiner | Zonder contact kan de staaf geen lading afstaan. De elektronen komen uit de aarde.
U Laden door influentie geeft altijd de tegengestelde lading. De staaf raakt niets kwijt.
B 0

#e12 4.1.4 i
V Een massieve koperen bol krijgt een negatieve lading. Waar zit die lading als alles in rust is?
= aan het buitenoppervlak
x gelijk verdeeld door het hele volume | Dat kan bij een isolator. In een geleider duwen de elektronen elkaar naar buiten.
x in het midden van de bol | Gelijke ladingen stoten elkaar af en gaan zo ver mogelijk uit elkaar.
U In een geleider kan lading vrij bewegen. Door de afstoting komt het overschot op het buitenoppervlak terecht.
B 0

#e13 4.1.4 i
V Je wrijft een uiteinde van een plastic staaf en een uiteinde van een metalen staaf. De metalen staaf heeft een isolerend handvat. Beide staven krijgen lading. Waar zit de lading daarna?
= op het plastic blijft de lading op de gewreven plek, op het metaal verspreidt hij zich
x op beide staven verspreidt de lading zich over het hele oppervlak | In plastic kunnen de ladingen bijna niet bewegen.
x op beide staven blijft de lading op de gewreven plek | In metaal bewegen elektronen vrij en stoten ze elkaar af.
U Dit is het verschil tussen isolator en geleider. Een metalen staaf in je blote hand raakt zijn lading bovendien kwijt via je lichaam.
B 0

#e14 4.1.4 i
V Een geladen kam trekt neutrale papiersnippers aan. Papier is een isolator. Hoe kan dat?
= in elk molecuul verschuift de lading een beetje, zodat de tegengestelde lading iets dichter bij de kam zit
x vrije elektronen stromen naar één kant van het papier | Dat gebeurt in een geleider. In papier zijn de elektronen gebonden.
x papier is altijd een beetje geladen | De snippers zijn neutraal. Ook neutrale voorwerpen worden aangetrokken.
U Dit heet polarisatie. De aantrekking van de dichtstbijzijnde lading wint het net van de afstoting van de verste.
B 0

#e15 4.1.4 i p3
V Waarom is het bij onweer in een metalen auto veilig?
= de lading blijft aan de buitenkant van het metaal, zodat binnen vrijwel geen veld is
x de rubberbanden isoleren de auto van de aarde | De bliksem heeft al honderden meters lucht overbrugd. Een paar centimeter rubber houdt hem niet tegen.
x metaal trekt geen bliksem aan | Een auto kan wel getroffen worden. De stroom gaat dan via de buitenkant naar de grond.
U De auto werkt als kooi van Faraday. Daarom is ook een metalen kooi met gaten geschikt.
B 0

#e16 4.1.5 r
V Twee puntladingen van 2,0 μC en 3,0 μC staan 0,30 m van elkaar. Hoe groot is de kracht tussen de ladingen?
= 0,60 N | k*2[μC]*3[μC]/(0.3[m])^2
x 0,18 N | 8.99e9*6e-12/0.3 | De afstand is niet gekwadrateerd.
x 1,2 N | 2*8.99e9*6e-12/0.09 | Dit is de som van de krachten op beide ladingen. Gevraagd is de kracht op één lading.
U $F=k\frac{q_1q_2}{r^2}=8,99\cdot 10^{9}\cdot\frac{2,0\cdot 10^{-6}\cdot 3,0\cdot 10^{-6}}{0,30^2}=0,60$ N.
B 13

#e17 4.1.5 i
V Bol A heeft een lading van +4 nC en bol B een lading van +1 nC. Hoe groot is de kracht van A op B vergeleken met de kracht van B op A?
= even groot
x 4 keer zo groot | De derde wet van Newton geldt ook hier. Beide ladingen staan in dezelfde formule.
x 4 keer zo klein | De krachten vormen een paar en zijn altijd even groot.
x 16 keer zo groot | Het kwadraat hoort bij de afstand, niet bij de ladingen.
U In $F=k\frac{q_1q_2}{r^2}$ staan beide ladingen. Verwissel je ze, dan verandert er niets.
B 13

#e18 4.1.5 r
V Op een rechte lijn liggen drie ladingen: +3,0 nC op x = 0, +1,0 nC op x = 0,10 m en +3,0 nC op x = 0,30 m. Hoe groot is de resulterende elektrische kracht op de middelste lading?
= 2,0·10^-6 N | k*3[nC]*1[nC]*(1/(0.1[m])^2-1/(0.2[m])^2)
x 3,4·10^-6 N | 8.99e9*3e-18*(100+25) | De krachten zijn opgeteld. De buitenste ladingen duwen in tegengestelde richting.
x 2,7·10^-6 N | 8.99e9*3e-18*100 | Dit is alleen de kracht van de dichtstbijzijnde lading.
x 2,4·10^-6 N | 8.99e9*3e-18*(100-1/0.09) | Hier is voor de rechterlading 0,30 m gebruikt. De afstand tot de middelste lading is 0,20 m.
U De linkerlading duwt met $2,70\cdot 10^{-6}$ N naar rechts, de rechterlading met $0,67\cdot 10^{-6}$ N naar links. Het verschil is $2,0\cdot 10^{-6}$ N naar rechts.
B 13

#e19 4.1.5 i p1
V De afstand tussen twee puntladingen wordt drie keer zo klein. Wat gebeurt er met de kracht?
= die wordt 9 keer zo groot
x die wordt 3 keer zo groot | De afstand staat in het kwadraat.
x die wordt 6 keer zo groot | Kwadrateren is niet hetzelfde als keer 2.
x die wordt 9 keer zo klein | Dichterbij is de kracht juist groter.
U $F$ is omgekeerd evenredig met $r^2$. Een drie keer zo kleine afstand geeft $3^2=9$ keer zoveel kracht.
B 13

#e20 4.1.5 r p2
V Drie puntladingen van elk +1,0 μC staan op de hoeken van een gelijkzijdige driehoek met zijden van 0,20 m. Hoe groot is de resulterende elektrische kracht op één lading?
= 0,39 N | 2*k*(1[μC])^2/(0.2[m])^2*cos(30)
x 0,45 N | 2*8.99e9*1e-12/0.04 | De krachten zijn gewoon opgeteld. Ze maken een hoek van 60° met elkaar.
x 0,22 N | 8.99e9*1e-12/0.04 | Dit is de kracht van één andere lading.
x 0,32 N | sqrt(2)*8.99e9*1e-12/0.04 | Hier is Pythagoras gebruikt. Dat mag alleen bij een hoek van 90°.
U Elke kracht is 0,225 N. Ze maken elk 30° met de resultante: $2\cdot 0,225\cdot\cos 30°=0,39$ N.
B 13

#e21 4.1.5 r p3
V Een balletje van 0,10 g met een lading van 20 nC zweeft recht boven een vaste, gelijknamige puntlading van 50 nC. Hoe groot is de afstand tussen de ladingen?
= 9,6 cm | sqrt(k*20[nC]*50[nC]/(0.1[g]*g))
x 0,92 cm | 100*8.99e9*1e-15/(1e-4*9.81) | De wortel is vergeten.
x 0,30 cm | 100*sqrt(8.99e9*1e-15/(0.1*9.81)) | De massa is niet omgerekend naar kilogram.
x 30 cm | 100*sqrt(8.99e9*1e-15/1e-4) | De valversnelling is vergeten.
U Evenwicht: $k\frac{q_1q_2}{r^2}=mg$. Dus $r=\sqrt{\frac{8,99\cdot 10^{9}\cdot 1,0\cdot 10^{-15}}{9,81\cdot 10^{-4}}}=0,096$ m.
B 13

#e22 4.2.1 i
V Twee veldlijnen in een tekening kruisen elkaar. Waarom kan dat niet kloppen?
= in het kruispunt zou het veld twee richtingen tegelijk hebben
x veldlijnen stoten elkaar af | Veldlijnen zijn een tekenhulp, geen voorwerpen met krachten op elkaar.
x in het kruispunt zou het veld nul zijn | Waar het veld nul is, loopt juist geen veldlijn.
U De raaklijn aan een veldlijn geeft de richting van de kracht op een positieve lading. Die richting is overal eenduidig.
B 13

#e23 4.2.1 i
V Hoe staan de elektrische veldlijnen op het oppervlak van een geleider waarvan de lading in rust is?
= loodrecht op het oppervlak
x evenwijdig aan het oppervlak | Dan zou de lading langs het oppervlak gaan bewegen.
x onder elke hoek, afhankelijk van de vorm | De vorm bepaalt de sterkte per plek, niet de hoek.
U Een component langs het oppervlak zou vrije elektronen laten bewegen. In rust is die component dus nul.
B 0

#e24 4.2.1 r
V Hoe groot is de elektrische veldsterkte op 0,20 m van een puntlading van 5,0 nC?
= 1,1·10^3 N/C | k*5[nC]/(0.2[m])^2
x 2,2·10^2 N/C | 8.99e9*5e-9/0.2 | De afstand is niet gekwadrateerd. Dit getal is de potentiaal in V.
x 45 N/C | 8.99e9*5e-9 | De afstand is vergeten.
U $E=k\frac{q}{r^2}=8,99\cdot 10^{9}\cdot\frac{5,0\cdot 10^{-9}}{0,20^2}=1,1\cdot 10^{3}$ N/C.
B 13

#e25 4.2.1 i p1
V Een dunne bolschil met straal R is gelijkmatig geladen. Hoe verloopt het elektrische veld?
= binnen de schil is het nul, buiten de schil is het als van een puntlading in het middelpunt
x binnen de schil is het constant en niet nul, buiten neemt het af | Binnen heffen de bijdragen van alle delen van de schil elkaar precies op.
x binnen neemt het toe tot aan de schil, buiten neemt het af | Dit geldt voor een massieve isolerende bol met lading in het hele volume.
x binnen en buiten is het als van een puntlading in het middelpunt | Dan zou het veld in het midden oneindig groot worden.
U Buiten geldt $E=k\frac{q}{r^2}$. Binnen de schil zit geen lading en is het veld nul.
B 13

#e26 4.2.2 r
V Een elektron bevindt zich in een elektrisch veld van 2,0·10^4 N/C. Hoe groot is de kracht op het elektron?
= 3,2·10^-15 N | qe*2e4[N/C]
x 8,0·10^-24 N | 1.602e-19/2e4 | Hier is gedeeld in plaats van vermenigvuldigd.
x 1,8·10^-26 N | 9.11e-31*2e4 | Hier is de massa van het elektron gebruikt in plaats van de lading.
U $F=qE=1,60\cdot 10^{-19}\cdot 2,0\cdot 10^{4}=3,2\cdot 10^{-15}$ N, tegen de richting van het veld in.
B 13

#e27 4.2.2 i
V Een elektrische dipool staat schuin in een homogeen elektrisch veld. Wat doet het veld met de dipool?
= het geeft een krachtmoment dat de dipool in de veldrichting draait, zonder resulterende kracht
x het geeft een resulterende kracht in de veldrichting, zonder draaiing | De krachten op beide ladingen zijn even groot en tegengesteld.
x het doet niets, want de dipool is als geheel neutraal | De krachten grijpen op verschillende plaatsen aan en draaien de dipool wel.
U In een niet-homogeen veld is er wel een resulterende kracht. Zo wordt een neutrale snipper aangetrokken.
B 0

#e28 4.2.2 i
V Een proton en een elektron worden vanuit stilstand losgelaten in hetzelfde homogene elektrische veld. Vergelijk de grootte van de krachten en van de versnellingen.
= de krachten zijn even groot, de versnelling van het elektron is veel groter
x de krachten en de versnellingen zijn even groot | De massa's verschillen ongeveer een factor 1800.
x de kracht op het proton is groter, de versnellingen zijn even groot | Zo werkt het bij de zwaartekracht. Hier telt de lading, en die is even groot.
x de krachten zijn even groot, de versnelling van het proton is veel groter | Een grotere massa geeft bij gelijke kracht een kleinere versnelling.
U $F=qE$ is gelijk in grootte. $a=\frac{F}{m}$ is het grootst voor het lichte elektron. De richtingen zijn tegengesteld.
B 13

#e29 4.2.2 r p2
V Een elektron start vanuit stilstand in een homogeen veld van 1,0·10^3 N/C. Hoe groot is de versnelling?
= 1,8·10^14 m/s^2 | qe*1e3[N/C]/me
x 9,6·10^10 m/s^2 | 1.602e-19*1e3/1.6726e-27 | Hier is de massa van het proton gebruikt.
x 1,8·10^11 m/s^2 | 1.602e-19/9.109e-31 | De veldsterkte is vergeten.
x 5,7·10^-15 m/s^2 | 9.109e-31/(1.602e-19*1e3) | De breuk is omgekeerd.
U $a=\frac{qE}{m}=\frac{1,60\cdot 10^{-19}\cdot 1,0\cdot 10^{3}}{9,11\cdot 10^{-31}}=1,8\cdot 10^{14}$ m/s^2. De zwaartekracht mag je hier verwaarlozen.
B 13

#e30 4.2.2 r p3
V Een stofje van 2,0·10^-6 kg met een lading van 4,0 nC zweeft stil in een verticaal elektrisch veld. Hoe groot is de veldsterkte?
= 4,9·10^3 N/C | 2e-6[kg]*g/(4[nC])
x 5,0·10^2 N/C | 2e-6/4e-9 | De valversnelling is vergeten.
x 2,0·10^-4 N/C | 4e-9/(2e-6*9.81) | De breuk is omgekeerd.
x 7,8·10^-14 N/C | 2e-6*9.81*4e-9 | Hier is met de lading vermenigvuldigd in plaats van gedeeld.
U Evenwicht: $qE=mg$, dus $E=\frac{2,0\cdot 10^{-6}\cdot 9,81}{4,0\cdot 10^{-9}}=4,9\cdot 10^{3}$ N/C.
B 13

#e31 4.3.1 r
V Een elektron wordt vanuit stilstand versneld over een spanning van 500 V. Hoe groot wordt de snelheid?
= 1,3·10^7 m/s | sqrt(2*qe*500[V]/me)
x 9,4·10^6 m/s | sqrt(1.602e-19*500/9.109e-31) | De factor 2 uit de kinetische energie ontbreekt.
x 3,1·10^5 m/s | sqrt(2*1.602e-19*500/1.6726e-27) | Hier is de massa van het proton gebruikt.
x 1,8·10^14 m/s | 2*1.602e-19*500/9.109e-31 | De wortel is vergeten. Dit is ook sneller dan het licht.
U $qV=\frac{1}{2}mv^2$, dus $v=\sqrt{\frac{2\cdot 1,60\cdot 10^{-19}\cdot 500}{9,11\cdot 10^{-31}}}=1,3\cdot 10^{7}$ m/s.
B 13

#e32 4.3.1 r
V Tussen twee evenwijdige platen op 4,0 cm van elkaar staat een spanning van 200 V. Hoe groot is de veldsterkte tussen de platen?
= 5,0·10^3 V/m | 200[V]/(4[cm])
x 50 V/m | 200/4 | Dit getal is in V/cm. De afstand is niet omgerekend.
x 8,0 V/m | 200*0.04 | Hier is vermenigvuldigd in plaats van gedeeld.
U $E=\frac{\Delta V}{\Delta s}=\frac{200}{0,040}=5,0\cdot 10^{3}$ V/m. Tussen de platen is het veld overal gelijk.
B 13

#e33 4.3.1 i
V Twee even grote ladingen, één positief en één negatief, staan op enige afstand van elkaar. Wat geldt precies in het midden, als de potentiaal ver weg nul is?
= de potentiaal is nul, de veldsterkte niet
x de veldsterkte is nul, de potentiaal niet | Dat geldt bij twee gelijke positieve ladingen.
x de potentiaal en de veldsterkte zijn allebei nul | De velden wijzen in het midden dezelfde kant op en versterken elkaar.
U Potentiaal is een getal met een teken: plus en min heffen elkaar op. Veld is een vector: beide wijzen naar de negatieve lading.
B 13

#e34 4.3.1 i p1
V Een positieve lading beweegt vanzelf met de veldlijnen mee. Wat gebeurt er met de potentiaal waar de lading zich bevindt, en met de elektrische energie van de lading?
= de potentiaal en de elektrische energie nemen allebei af
x de potentiaal neemt toe en de elektrische energie neemt af | Veldlijnen wijzen van hoge naar lage potentiaal.
x de potentiaal neemt af en de elektrische energie neemt toe | Voor een positieve lading veranderen ze in dezelfde richting. De lading wint kinetische energie.
x de potentiaal en de elektrische energie nemen allebei toe | Dan zou er arbeid van buiten nodig zijn.
U Vergelijk het met een steen die valt: hoogte en zwaarte-energie nemen af. Voor een negatieve lading is de richting andersom.
B 13

#e35 4.3.2 r
V Een condensator van 47 μF is aangesloten op 12 V. Hoe groot is de lading op de condensator?
= 5,6·10^-4 C | 47[μF]*12[V]
x 3,9·10^-6 C | 47e-6/12 | Hier is gedeeld in plaats van vermenigvuldigd.
x 3,4·10^-3 C | 0.5*47e-6*144 | Dit getal is de energie in J.
x 5,6·10^2 C | 47*12 | Het voorvoegsel micro is vergeten.
U $q=CV=47\cdot 10^{-6}\cdot 12=5,6\cdot 10^{-4}$ C.
B 13

#e36 4.3.2 i
V Je verdubbelt de spanning over een condensator. Wat gebeurt er met de lading en met de capaciteit?
= de lading verdubbelt, de capaciteit blijft gelijk
x de lading blijft gelijk, de capaciteit halveert | De capaciteit is een eigenschap van de bouw van de condensator.
x de lading en de capaciteit verdubbelen allebei | Alleen de lading hangt van de spanning af.
U $C=\frac{q}{V}$ is een vaste verhouding. Hij hangt alleen af van oppervlak, afstand en materiaal.
B 13

#e37 4.3.2 k
V Wat betekent het dat een condensator een capaciteit van 1 F heeft?
= bij een spanning van 1 V is er 1 C lading op de platen
x hij kan maximaal 1 C lading opslaan | De maximale lading hangt af van de spanning die de condensator aankan.
x hij levert 1 A bij 1 V | Dat past bij een geleidbaarheid van 1 S.
x hij slaat 1 J op bij 1 V | De energie is dan $\frac{1}{2}CV^2=0,5$ J.
U 1 F = 1 C/V. Gewone condensatoren zitten in het gebied van pF tot mF.
B 13

#e38 4.3.3 i
V Een vlakkeplaatcondensator blijft aangesloten op een batterij. Je schuift een diëlektricum tussen de platen, dat de ruimte vult. Wat gebeurt er met de lading op de platen?
= die wordt groter
x die blijft gelijk | Dat geldt als de condensator van de batterij is losgekoppeld.
x die wordt kleiner | De capaciteit neemt toe, dus er past juist meer lading op bij dezelfde spanning.
U De spanning blijft gelijk en $C=\frac{\kappa\varepsilon_0A}{d}$ wordt groter. Met $q=CV$ stroomt er extra lading naar de platen.
B 14

#e39 4.3.3 r
V Een vlakkeplaatcondensator met lucht heeft platen van 0,010 m^2 op een afstand van 1,0 mm. Hoe groot is de capaciteit? Neem κ = 1.
= 89 pF | eps*0.01[m^2]/(1[mm])
x 0,089 pF | 8.854e-12*0.01/1*1e12 | De plaatafstand is niet omgerekend naar meter.
x 8,9·10^3 pF | 8.854e-12*1/1e-3*1e12 | De oppervlakte is niet ingevuld.
U $C=\frac{\varepsilon_0A}{d}=\frac{8,85\cdot 10^{-12}\cdot 0,010}{1,0\cdot 10^{-3}}=8,9\cdot 10^{-11}$ F, dus 89 pF.
B 14

#e40 4.3.3 i
V Je maakt van een vlakkeplaatcondensator zowel de plaatoppervlakte als de plaatafstand twee keer zo groot. Wat gebeurt er met de capaciteit?
= die blijft gelijk
x die wordt 2 keer zo groot | Hier is alleen de oppervlakte meegenomen.
x die wordt 4 keer zo groot | Een grotere afstand maakt de capaciteit juist kleiner.
x die wordt 2 keer zo klein | Hier is alleen de afstand meegenomen.
U $C=\frac{\kappa\varepsilon_0A}{d}$. Teller en noemer worden allebei twee keer zo groot.
B 14

#e41 4.3.3 i p2
V Je laadt een vlakkeplaatcondensator, koppelt hem los en schuift een diëlektricum met κ = 2 tussen de platen. Het vult de hele ruimte. Wat gebeurt er met de spanning over de platen?
= die wordt 2 keer zo klein
x die wordt 2 keer zo groot | De capaciteit wordt groter. Bij gelijke lading hoort dan een lagere spanning.
x die blijft gelijk | Dat geldt als de condensator op de bron aangesloten blijft.
x die wordt 4 keer zo klein | De capaciteit verandert met een factor κ, niet met het kwadraat.
U De lading kan nergens heen. $V=\frac{q}{C}$ halveert als $C$ verdubbelt.
B 14

#e42 4.3.4 r
V Een flitser heeft een condensator van 100 μF met een spanning van 300 V. Hoeveel energie is er opgeslagen?
= 4,5 J | 0.5*100[μF]*(300[V])^2
x 9,0 J | 1e-4*9e4 | De factor ½ ontbreekt.
x 0,015 J | 0.5*1e-4*300 | De spanning is niet gekwadrateerd.
x 0,030 J | 1e-4*300 | Dit getal is de lading in C.
U $E=\frac{1}{2}CV^2=\frac{1}{2}\cdot 1,00\cdot 10^{-4}\cdot 300^2=4,5$ J.
B 14

#e43 4.3.4 i
V Je maakt de spanning over een condensator drie keer zo groot. Wat gebeurt er met de opgeslagen energie?
= die wordt 9 keer zo groot
x die wordt 3 keer zo groot | De spanning staat in het kwadraat.
x die wordt 4,5 keer zo groot | De factor ½ staat er vóór en ná. Die valt weg in de vergelijking.
U $E=\frac{1}{2}CV^2$. Drie keer zoveel spanning geeft drie keer zoveel lading, en elke lading krijgt ook gemiddeld drie keer zoveel energie.
B 14

#e44 4.3.4 i
V Waarom is de energie van een condensator $\frac{1}{2}qV$ en niet $qV$?
= tijdens het laden groeit de spanning vanaf nul, dus is de gemiddelde spanning de helft
x de helft van de lading zit op de andere plaat | Op beide platen zit evenveel lading, met tegengesteld teken. Die geeft geen factor ½.
x de helft van de energie verdwijnt in het diëlektricum | De formule geldt ook zonder diëlektricum.
U De eerste lading kost bijna geen arbeid, de laatste kost de volle spanning. In een (V,q)-diagram is de energie de oppervlakte van een driehoek.
B 14

#e45 4.3.4 r p3
V Een defibrillator moet 200 J opslaan bij een spanning van 2,0 kV. Welke capaciteit is daarvoor nodig?
= 1,0·10^2 μF | 2*200[J]/(2[kV])^2
x 50 μF | 200/2000^2*1e6 | De factor 2 is vergeten bij het omschrijven.
x 2,0·10^5 μF | 2*200/2000*1e6 | De spanning is niet gekwadrateerd.
x 25 μF | 0.5*200/2000^2*1e6 | De factor ½ staat na het omschrijven als factor 2 in de teller.
U $C=\frac{2E}{V^2}=\frac{2\cdot 200}{(2,0\cdot 10^{3})^2}=1,0\cdot 10^{-4}$ F, dus 100 μF.
B 14
`);
