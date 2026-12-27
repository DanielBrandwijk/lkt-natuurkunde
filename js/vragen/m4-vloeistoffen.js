// 1.4 Vloeistoffen en stromingsleer. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#d01 1.4.1 r
V Water stroomt met 2,0 m/s door een buis met een doorsnede van 4,0 cm^2. Hoe groot is het debiet?
= 8,0·10^-4 m^3/s | 4[cm^2]*2[m/s]
x 8,0 m^3/s | 4*2 | De oppervlakte is niet omgerekend naar m^2.
x 8,0·10^-2 m^3/s | 0.04*2 | Hier is cm^2 omgerekend met een factor 100. Bij oppervlakte is dat 10 000.
x 2,0·10^-4 m^3/s | 4e-4/2 | Hier is gedeeld in plaats van vermenigvuldigd.
U 4,0 cm^2 is $4,0\cdot 10^{-4}$ m^2. $Q=Av=4,0\cdot 10^{-4}\cdot 2,0=8,0\cdot 10^{-4}$ m^3/s, dus 0,80 L/s.
B 9

#d02 1.4.1 r
V Uit een kraan stroomt 12 L water per minuut. Hoe lang duurt het om een bad met 90 L te vullen?
= 7,5 min | 90[L]/(12[L/min])
x 0,13 min | 12/90 | De breuk is omgekeerd.
x 1,1·10^3 min | 12*90 | Hier is vermenigvuldigd in plaats van gedeeld.
U $t=\frac{V}{Q}=\frac{90}{12}=7,5$ min.
B 9

#d03 1.4.1 i
V Water stroomt door een buis die overgaat in een stuk met de halve diameter. De buis blijft vol. Wat gebeurt er met de stroomsnelheid?
= die wordt 4 keer zo groot
x die wordt 2 keer zo groot | De oppervlakte hangt af van het kwadraat van de diameter.
x die blijft gelijk | Het debiet blijft gelijk. In een nauwer stuk moet het water dan sneller.
x die wordt 4 keer zo klein | Dat is wat er met de oppervlakte gebeurt.
U $Q=Av$ is overal gelijk. De oppervlakte wordt 4 keer zo klein, dus de snelheid 4 keer zo groot.
B 9

#d04 1.4.1 r p1
V Door een tuinslang met een inwendige diameter van 2,0 cm stroomt 0,50 L water per seconde. Hoe groot is de stroomsnelheid?
= 1,6 m/s | 0.5[L]/(1[s])/(pi*(1[cm])^2)
x 0,40 m/s | 5e-4/(pi*4e-4) | Hier is de diameter als straal gebruikt.
x 1,3 m/s | 5e-4/4e-4 | Hier is het kwadraat van de diameter als oppervlakte genomen. π en de straal ontbreken.
x 5,0 m/s | 5e-4/1e-4 | Hier is π vergeten.
U $A=\pi r^2=\pi\cdot 0,010^2=3,14\cdot 10^{-4}$ m^2. $v=\frac{Q}{A}=\frac{5,0\cdot 10^{-4}}{3,14\cdot 10^{-4}}=1,6$ m/s.
B 9

#d05 1.4.1 r
V Een rivier stroomt met 1,5 m/s door een doorsnede van 60 m^2. Verderop is de doorsnede 20 m^2. Hoe groot is daar de gemiddelde stroomsnelheid?
= 4,5 m/s | 1.5[m/s]*60[m^2]/(20[m^2])
x 0,50 m/s | 1.5*20/60 | De verhouding is omgekeerd. Door een smal stuk stroomt het water sneller.
x 1,5 m/s | 1.5 | Het debiet blijft gelijk, de snelheid niet.
U Het debiet is $60\cdot 1,5=90$ m^3/s. Verderop: $\frac{90}{20}=4,5$ m/s.
B 9

#d06 1.4.1 r
V Een hart pompt 5,0 L bloed per minuut rond. Hoe groot is het debiet in m^3/s?
= 8,3·10^-5 m^3/s | 5[L/min]
x 8,3·10^-2 m^3/s | 5/60 | Dit getal is in L/s.
x 5,0·10^-3 m^3/s | 5e-3 | Dit getal is in m^3 per minuut.
x 0,30 m^3/s | 5e-3*60 | Hier is met 60 vermenigvuldigd in plaats van gedeeld.
U 5,0 L is $5,0\cdot 10^{-3}$ m^3 en een minuut is 60 s. $\frac{5,0\cdot 10^{-3}}{60}=8,3\cdot 10^{-5}$ m^3/s.
B 9

#d07 1.4.2 r
V Een blok van 5,0 cm bij 4,0 cm bij 10 cm heeft een massa van 540 g. Hoe groot is de dichtheid?
= 2,7 g/cm^3 | 540[g]/(5[cm]*4[cm]*10[cm])
x 0,37 g/cm^3 | 200/540 | De breuk is omgekeerd.
x 28 g/cm^3 | 540/19 | De zijden zijn opgeteld in plaats van vermenigvuldigd.
x 1,1·10^5 g/cm^3 | 540*200 | Hier is vermenigvuldigd in plaats van gedeeld.
U $V=5,0\cdot 4,0\cdot 10=200$ cm^3. $\rho=\frac{540}{200}=2,7$ g/cm^3. Dat past bij aluminium.
B 9

#d08 1.4.2 r
V Alcohol heeft een dichtheid van 0,79 g/cm^3. Hoeveel is dat in kg/m^3?
= 7,9·10^2 kg/m^3 | 0.79[g/cm^3]
x 7,9·10^-4 kg/m^3 | 0.79/1000 | Hier is door 1000 gedeeld in plaats van ermee vermenigvuldigd.
x 7,9 kg/m^3 | 0.79*10 | De factor is 1000, niet 10.
x 79 kg/m^3 | 0.79*100 | De factor is 1000, niet 100.
U 1 g/cm^3 is $\frac{10^{-3}}{10^{-6}}=1000$ kg/m^3. Controle: water is 1,0 g/cm^3 en 1000 kg/m^3.
B 9

#d09 1.4.2 r
V Een lokaal is 8,0 m lang, 6,0 m breed en 3,0 m hoog. De dichtheid van lucht is 1,2 kg/m^3. Hoe groot is de massa van de lucht in het lokaal?
= 1,7·10^2 kg | 1.2[kg/m^3]*8[m]*6[m]*3[m]
x 1,2·10^2 kg | 144/1.2 | Hier is gedeeld in plaats van vermenigvuldigd.
x 20 kg | 1.2*17 | De zijden zijn opgeteld in plaats van vermenigvuldigd.
U $V=144$ m^3. $m=\rho V=1,2\cdot 144=1,7\cdot 10^{2}$ kg. Dat is meer dan de meeste leerlingen denken.
B 9

#d10 1.4.2 i
V Je zaagt een massief ijzeren blok precies doormidden. Wat gebeurt er met de dichtheid van een helft?
= die blijft gelijk
x die wordt 2 keer zo klein | Alleen de massa is gehalveerd meegenomen. Het volume halveert ook.
x die wordt 2 keer zo groot | Alleen het volume is gehalveerd meegenomen. De massa halveert ook.
U Dichtheid is een stofeigenschap. Massa en volume worden allebei twee keer zo klein.
B 9

#d11 1.4.2 r p2
V Je smelt 200 g van een stof met een dichtheid van 2,0 g/cm^3 samen met 200 g van een stof met een dichtheid van 8,0 g/cm^3. De volumes mag je optellen. Hoe groot is de dichtheid van het mengsel?
= 3,2 g/cm^3 | 400[g]/(200[g]/(2[g/cm^3])+200[g]/(8[g/cm^3]))
x 5,0 g/cm^3 | 5 | Dit is het gemiddelde. Dat klopt alleen bij gelijke volumes, niet bij gelijke massa's.
x 10 g/cm^3 | 10 | Dichtheden mag je niet optellen.
x 6,8 g/cm^3 | (100*8+25*2)/125 | Hier zijn de volumes verwisseld.
U $V=\frac{200}{2,0}+\frac{200}{8,0}=100+25=125$ cm^3. $\rho=\frac{400}{125}=3,2$ g/cm^3.
B 9

#d12 1.4.2 r
V Een steentje van 93,6 g gaat in een maatglas. Het water stijgt van 50 mL naar 62 mL. Hoe groot is de dichtheid van het steentje?
= 7,8 g/cm^3 | 93.6[g]/(62[mL]-50[mL])
x 1,5 g/cm^3 | 93.6/62 | Hier is de eindstand als volume gebruikt.
x 1,9 g/cm^3 | 93.6/50 | Hier is de beginstand als volume gebruikt.
x 0,13 g/cm^3 | 12/93.6 | De breuk is omgekeerd.
U Het volume is $62-50=12$ mL, dus 12 cm^3. $\rho=\frac{93,6}{12}=7,8$ g/cm^3.
B 9

#d13 1.4.2 i
V Je verwarmt de lucht in een heteluchtballon die onderaan open is. Wat gebeurt er met de dichtheid van de lucht in de ballon?
= die wordt kleiner, want er stroomt lucht uit terwijl het volume gelijk blijft
x die wordt groter, want de moleculen bewegen sneller | Sneller bewegende moleculen zitten juist verder uit elkaar.
x die blijft gelijk, want lucht blijft lucht | Bij gassen hangt de dichtheid sterk af van temperatuur en druk.
U De lucht zet uit. Er blijft minder massa in hetzelfde volume over. Daardoor is de opwaartse kracht groter dan de totale zwaartekracht.
B 9

#d14 1.4.3 i
V Een blokje heeft een dichtheid van 0,90 g/cm^3. Je legt het in water (1,0 g/cm^3) en daarna in olie (0,80 g/cm^3). Wat gebeurt er?
= het drijft in water en zinkt in olie
x het zinkt in water en drijft in olie | De vergelijking is omgekeerd. Een voorwerp drijft als zijn dichtheid kleiner is dan die van de vloeistof.
x het drijft in beide | De dichtheid is groter dan die van olie.
x het zweeft in beide | Zweven gebeurt alleen bij gelijke dichtheden.
U Vergelijk steeds de dichtheden: 0,90 is kleiner dan 1,0, maar groter dan 0,80.
B 9

#d15 1.4.3 r
V IJs heeft een dichtheid van 0,92·10^3 kg/m^3 en zeewater 1,03·10^3 kg/m^3. Welk deel van een ijsberg zit onder water?
= 89% | 920[kg/m^3]/(1030[kg/m^3])
x 11% | 100*(1-0.92/1.03) | Dit is het deel boven water.
x 92% | 92 | Dit klopt in zoet water.
x 97% | 100/1.03 | Hier is de dichtheid van ijs niet gebruikt.
U $\frac{V_{onder}}{V}=\frac{\rho_{ijs}}{\rho_{zee}}=\frac{0,92}{1,03}=0,89$.
B 9

#d16 1.4.3 i
V Een onderzeeër drijft en laat water in zijn tanks lopen om te duiken. Waarom zinkt hij dan?
= zijn massa wordt groter, zodat zijn gemiddelde dichtheid groter wordt dan die van water
x zijn volume wordt kleiner, zodat de opwaartse kracht kleiner wordt | De buitenkant houdt hetzelfde volume.
x de opwaartse kracht verdwijnt onder water | Onder water is de opwaartse kracht juist maximaal.
U Bij volledig ondergedompeld blijft de opwaartse kracht gelijk. De zwaartekracht wordt groter door het extra water.
B 9

#d17 1.4.3 i
V Een massief stuk staal zinkt, maar een stalen schip drijft. Wat is de verklaring?
= de gemiddelde dichtheid van het schip met lucht erin is kleiner dan die van water
x het staal van een schip heeft een kleinere dichtheid | Het is hetzelfde materiaal met dezelfde dichtheid.
x een groot voorwerp drijft altijd beter | De grootte maakt niet uit, het gaat om de dichtheid.
x de zwaartekracht op een schip in water is kleiner | De zwaartekracht verandert niet door het water.
U Door de holle vorm verplaatst het schip veel water. De opwaartse kracht kan dan de hele zwaartekracht dragen.
B 9

#d18 1.4.3 r p3
V Een houten vlot heeft een volume van 2,0 m^3 en een dichtheid van 6,0·10^2 kg/m^3. Het drijft in water (1,0·10^3 kg/m^3). Hoeveel massa kan er maximaal op zonder dat het vlot onder water gaat?
= 8,0·10^2 kg | 2[m^3]*(1000[kg/m^3]-600[kg/m^3])
x 1,2·10^3 kg | 1200 | Dit is de massa van het vlot zelf.
x 2,0·10^3 kg | 2000 | Dit is de massa van het verplaatste water. Daar moet het vlot zelf nog af.
x 4,0·10^2 kg | 400 | Het verschil in dichtheid is nog niet vermenigvuldigd met het volume.
U Het vlot kan 2000 kg water verplaatsen en is zelf 1200 kg. Over: 800 kg.
B 9

#d19 1.4.3 i
V Een vis zweeft stil in het water. Wat geldt voor de krachten op de vis?
= de opwaartse kracht is gelijk aan de zwaartekracht
x de opwaartse kracht is groter dan de zwaartekracht | Dan zou de vis omhoog versnellen.
x er werken geen krachten op de vis | Er werken twee krachten, die elkaar opheffen.
U Bij zweven is er evenwicht. De gemiddelde dichtheid van de vis is dan gelijk aan die van het water.
B 9

#d20 1.4.4 r
V Een steen met een volume van 2,0·10^-3 m^3 ligt volledig onder water (1,0·10^3 kg/m^3). Hoe groot is de opwaartse kracht?
= 20 N | 1000[kg/m^3]*g*2e-3[m^3]
x 2,0 N | 1000*2e-3 | De valversnelling is vergeten. Dit getal is de massa van het verplaatste water in kg.
x 2,0·10^4 N | 1000*9.81*2 | De macht van tien van het volume is vergeten.
U $F_{opw}=\rho gV=1,0\cdot 10^{3}\cdot 9,81\cdot 2,0\cdot 10^{-3}=20$ N.
B 9

#d21 1.4.4 r p1
V Een steen van 5,0 kg met een volume van 2,0·10^-3 m^3 hangt aan een krachtmeter, volledig onder water (1,0·10^3 kg/m^3). Wat wijst de krachtmeter aan?
= 29 N | 5[kg]*g-1000[kg/m^3]*g*2e-3[m^3]
x 49 N | 5*9.81 | Dit is de aflezing in lucht. De opwaartse kracht is vergeten.
x 69 N | 7*9.81 | De opwaartse kracht is opgeteld in plaats van afgetrokken.
x 3,0 N | 3 | De valversnelling is vergeten. Dit is het verschil in kg.
U $F=F_z-F_{opw}=49,1-19,6=29$ N.
B 9

#d22 1.4.4 i
V Een ijzeren kogel zakt steeds dieper in een meer. Wat gebeurt er met de opwaartse kracht als de kogel al volledig onder water is?
= die blijft vrijwel gelijk
x die wordt groter, want de druk neemt toe | De druk neemt boven en onder de kogel evenveel toe. Het verschil blijft gelijk.
x die wordt kleiner, want er drukt meer water op de kogel | De opwaartse kracht hangt niet af van het water erboven.
U $F_{opw}=\rho gV$. Het volume en de dichtheid van het water veranderen vrijwel niet.
B 9

#d23 1.4.4 i
V Een loden en een aluminium kogel hebben hetzelfde volume en liggen op de bodem van een bak water. Op welke kogel is de opwaartse kracht het grootst?
= op beide even groot
x op de loden kogel, want die is zwaarder | De massa van het voorwerp komt niet in de formule voor.
x op de aluminium kogel, want die is lichter | Aluminium zinkt langzamer, maar dat komt door de kleinere zwaartekracht.
U De opwaartse kracht is gelijk aan het gewicht van het verplaatste water. Beide verplaatsen evenveel.
B 9

#d24 1.4.4 r
V Een ballon met een volume van 5,0 m^3 is gevuld met helium (0,18 kg/m^3). De lucht heeft een dichtheid van 1,20 kg/m^3. Hoeveel massa, inclusief de ballonhuid, kan het helium maximaal laten zweven?
= 5,1 kg | 5[m^3]*(1.2[kg/m^3]-0.18[kg/m^3])
x 6,0 kg | 6 | De massa van het helium is niet afgetrokken.
x 0,90 kg | 0.9 | Dit is de massa van het helium zelf.
x 6,9 kg | 6.9 | De massa van het helium is opgeteld in plaats van afgetrokken.
U Verplaatste lucht: $5,0\cdot 1,20=6,0$ kg. Helium: 0,90 kg. Over: 5,1 kg.
B 9

#d25 1.4.4 r p2
V Een voorwerp geeft op een krachtmeter 8,0 N aan in lucht en 5,0 N als het volledig onder water hangt (1,0·10^3 kg/m^3). Hoe groot is de dichtheid van het voorwerp?
= 2,7·10^3 kg/m^3 | 1000[kg/m^3]*8[N]/(8[N]-5[N])
x 1,6·10^3 kg/m^3 | 8000/5 | Hier is door de aflezing in water gedeeld. Dat is niet de opwaartse kracht.
x 3,8·10^2 kg/m^3 | 3000/8 | De verhouding is omgekeerd. Het voorwerp zinkt, dus de dichtheid is groter dan die van water.
x 6,3·10^2 kg/m^3 | 5000/8 | Hier zijn de twee aflezingen op elkaar gedeeld.
U $F_{opw}=8,0-5,0=3,0$ N. $\frac{\rho}{\rho_{water}}=\frac{F_z}{F_{opw}}=\frac{8,0}{3,0}=2,7$.
B 9

#d26 1.4.4 i
V In een glas zoet water drijft een ijsblokje van zoet water. Het glas is tot de rand gevuld. Wat gebeurt er als het ijs smelt?
= de waterspiegel blijft gelijk
x het glas loopt over, want het deel boven water komt erbij | IJs krimpt bij het smelten. Het smeltwater past precies in het volume onder water.
x de waterspiegel daalt, want ijs heeft een groter volume dan water | Het deel dat boven water uitstak, compenseert dit.
U Het ijs verplaatst water met dezelfde massa als het ijs zelf. Na het smelten neemt die massa precies dat volume in.
B 9

#d27 1.4.5 r
V Iemand drukt met 6,0·10^2 N op de grond met een oppervlakte van 1,5·10^-2 m^2. Hoe groot is de druk?
= 4,0·10^4 Pa | 600[N]/(0.015[m^2])
x 9,0 Pa | 600*0.015 | Hier is vermenigvuldigd in plaats van gedeeld.
x 2,5·10^-5 Pa | 0.015/600 | De breuk is omgekeerd.
U $p=\frac{F}{A}=\frac{600}{0,015}=4,0\cdot 10^{4}$ Pa.
B 9

#d28 1.4.5 i
V Drie vaten met een verschillende vorm hebben dezelfde bodemoppervlakte en zijn tot dezelfde hoogte gevuld met water. In welk vat is de druk op de bodem het grootst?
= in alle drie even groot
x in het vat met het meeste water | De druk hangt af van de diepte, niet van de hoeveelheid water.
x in het vat dat naar boven toe smaller wordt | De wanden vangen het verschil op. De diepte is gelijk.
U $p=p_0+\rho gh$. Alleen de hoogte van de vloeistof telt. Dit heet de hydrostatische paradox.
B 9

#d29 1.4.5 r
V Op welke diepte in zoet water (1,0·10^3 kg/m^3) is de overdruk 1,0·10^5 Pa?
= 10 m | 1e5[Pa]/(1000[kg/m^3]*g)
x 1,0·10^2 m | 1e5/1000 | De valversnelling is vergeten.
x 21 m | (1e5+1.013e5)/9810 | De luchtdruk is erbij opgeteld. Overdruk is de druk boven op de luchtdruk.
x 0,098 m | 1000*9.81/1e5 | De breuk is omgekeerd.
U $h=\frac{p}{\rho g}=\frac{1,0\cdot 10^{5}}{1,0\cdot 10^{3}\cdot 9,81}=10$ m. Vuistregel: elke 10 m water is ongeveer 1 bar.
B 9

#d30 1.4.5 r p3
V Een raam in een aquarium heeft een oppervlakte van 1,2 m^2. Het midden zit 3,0 m onder het wateroppervlak (1,0·10^3 kg/m^3). Aan de andere kant van het raam is lucht met de normale luchtdruk. Hoe groot is de resulterende kracht op het raam?
= 3,5·10^4 N | 1000[kg/m^3]*g*3[m]*1.2[m^2]
x 1,6·10^5 N | 1.2*(1.013e5+29430) | De luchtdruk werkt aan beide kanten en valt weg.
x 2,9·10^4 N | 29430 | Dit getal is de druk in Pa.
x 3,6·10^3 N | 3600 | De valversnelling is vergeten.
U Gemiddelde overdruk: $\rho gh=2,94\cdot 10^{4}$ Pa. $F=pA=2,94\cdot 10^{4}\cdot 1,2=3,5\cdot 10^{4}$ N.
B 9

#d31 1.4.5 i
V Een open U-buis is gevuld met water. Je giet in het linkerbeen olie, die op het water blijft drijven. Hoe staan de vloeistofspiegels daarna?
= links (olie) hoger dan rechts (water)
x rechts (water) hoger dan links (olie) | Dan zou de lichtere kolom de zwaarste druk moeten geven.
x links en rechts even hoog | Dat geldt alleen als er in beide benen dezelfde vloeistof zit.
U Op gelijke hoogte in het water is de druk gelijk. Olie heeft een kleinere dichtheid, dus is er een hogere kolom nodig.
B 9

#d32 1.4.5 r p1
V In een open U-buis staat links een kolom olie van 15 cm (8,0·10^2 kg/m^3) boven op water (1,0·10^3 kg/m^3). Hoe hoog staat het water rechts boven het grensvlak tussen olie en water?
= 12 cm | 15[cm]*800[kg/m^3]/(1000[kg/m^3])
x 19 cm | 15/0.8 | De verhouding is omgekeerd. Water is zwaarder, dus een lagere kolom is genoeg.
x 15 cm | 15 | Dit klopt alleen bij gelijke dichtheden.
x 3,0 cm | 15-12 | Dit is het hoogteverschil tussen de twee vloeistofspiegels.
U Gelijke druk op de hoogte van het grensvlak: $800\cdot 15=1000\cdot h$. Dus $h=12$ cm.
B 9

#d33 1.4.5 r
V Een bandenspanningsmeter geeft een overdruk van 2,5 bar aan. De luchtdruk is 1,0 bar. Hoe groot is de absolute druk in de band?
= 3,5 bar | 2.5[bar]+1[bar]
x 2,5 bar | 2.5 | Dit is de overdruk. De meter wijst nul aan bij een lege band, terwijl daar 1,0 bar heerst.
x 1,5 bar | 1.5 | De luchtdruk is afgetrokken in plaats van opgeteld.
U Absolute druk is overdruk plus luchtdruk: $2,5+1,0=3,5$ bar. Bij de gaswet heb je altijd de absolute druk nodig.
B 9

#d34 1.4.6 r
V Bij een hydraulische pers is de kleine zuiger 5,0 cm^2 en de grote 200 cm^2. Je drukt met 1,0·10^2 N op de kleine zuiger. Hoe groot is de kracht op de grote zuiger?
= 4,0·10^3 N | 100[N]*200[cm^2]/(5[cm^2])
x 2,5 N | 100*5/200 | De verhouding is omgekeerd. De grootste zuiger levert de grootste kracht.
x 1,0·10^2 N | 100 | De druk is overal gelijk, de kracht niet.
x 2,0·10^4 N | 100*200 | Er is niet door de kleine oppervlakte gedeeld.
U De druk is gelijk: $\frac{100}{5,0}=\frac{F}{200}$, dus $F=4,0\cdot 10^{3}$ N.
B 9

#d35 1.4.6 k
V Wat zegt de wet van Pascal?
= een drukverandering in een afgesloten vloeistof plant zich overal even groot voort
x een kracht op een afgesloten vloeistof is overal even groot | De druk is gelijk. De kracht hangt ook af van de oppervlakte.
x de druk in een vloeistof neemt toe met de diepte | Dat klopt, maar dat is niet de wet van Pascal.
x de opwaartse kracht is gelijk aan het gewicht van de verplaatste vloeistof | Dat is de wet van Archimedes.
U Daarom werken hydraulische remmen: je voet verhoogt de druk en die druk komt bij alle wielen aan.
B 9

#d36 1.4.6 i
V Een hydraulische krik maakt je kracht 20 keer zo groot. Wat betaal je daarvoor, als er geen verliezen zijn?
= je moet de kleine zuiger 20 keer zo ver bewegen als de last omhoog gaat
x je moet 20 keer zoveel arbeid verrichten | De arbeid is aan beide kanten gelijk.
x niets, de extra kracht komt uit de vloeistof | De vloeistof geeft de energie alleen door.
U De arbeid blijft gelijk: 20 keer zoveel kracht over een 20 keer zo korte weg.
B 9

#d37 1.4.6 r p3
V Bij een hydraulische pers is de kleine zuiger 5,0 cm^2 en de grote 200 cm^2. Je duwt de kleine zuiger 20 cm omlaag. Hoeveel gaat de grote zuiger omhoog?
= 0,50 cm | 20[cm]*5[cm^2]/(200[cm^2])
x 8,0·10^2 cm | 20*200/5 | De verhouding is omgekeerd.
x 20 cm | 20 | Dan zou er veel meer vloeistof onder de grote zuiger komen dan er verplaatst is.
U Het verplaatste volume is gelijk: $20\cdot 5,0=200\cdot h$. Dus $h=0,50$ cm.
B 9

#d38 1.4.6 r
V Een hydraulisch systeem heeft een kleine zuiger met een diameter van 2,0 cm en een grote met een diameter van 10 cm. Op de kleine werkt 40 N. Hoe groot is de kracht op de grote zuiger?
= 1,0·10^3 N | 40[N]*(10[cm])^2/(2[cm])^2
x 2,0·10^2 N | 40*5 | Hier is de verhouding van de diameters gebruikt. De oppervlakte hangt af van het kwadraat.
x 40 N | 40 | De druk is gelijk, de kracht niet.
x 1,6 N | 40/25 | De verhouding is omgekeerd.
U De diameter is 5 keer zo groot, dus de oppervlakte 25 keer. $F=25\cdot 40=1,0\cdot 10^{3}$ N.
B 9

#d39 1.4.6 r p2
V Een autobrug tilt een auto van 1,2·10^3 kg op met een zuiger van 300 cm^2. De kleine zuiger is 10 cm^2. Welke kracht is op de kleine zuiger nodig?
= 3,9·10^2 N | 1200[kg]*g*10[cm^2]/(300[cm^2])
x 40 N | 1200/30 | De valversnelling is vergeten.
x 1,2·10^4 N | 1200*9.81 | Dit is de kracht op de grote zuiger.
x 3,5·10^5 N | 1200*9.81*30 | De verhouding is omgekeerd.
U $F_{groot}=1200\cdot 9,81=1,18\cdot 10^{4}$ N. De kleine zuiger is 30 keer zo klein: $\frac{1,18\cdot 10^{4}}{30}=3,9\cdot 10^{2}$ N.
B 9
`);
