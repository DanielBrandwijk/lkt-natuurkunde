// 1.3 Behoudswetten. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#c01 1.3.1 r
V Een auto van 1,2·10^3 kg rijdt 72 km/h. Hoe groot is de kinetische energie?
= 2,4·10^5 J | 0.5*1200[kg]*(72[km/h])^2
x 3,1·10^6 J | 0.5*1200*72^2 | De snelheid is niet omgerekend naar m/s.
x 4,8·10^5 J | 1200*400 | De factor ½ ontbreekt.
x 1,2·10^4 J | 0.5*1200*20 | De snelheid is niet gekwadrateerd.
U 72 km/h is 20 m/s. $E_k=\frac{1}{2}\cdot 1200\cdot 20^2=2,4\cdot 10^{5}$ J.
B 4

#c02 1.3.1 i
V De snelheid van een auto wordt drie keer zo groot. Wat gebeurt er met de kinetische energie?
= die wordt 9 keer zo groot
x die wordt 3 keer zo groot | De snelheid staat in het kwadraat.
x die wordt 6 keer zo groot | Kwadrateren is niet hetzelfde als keer 2.
x die wordt 4,5 keer zo groot | De factor ½ staat er vóór en ná. Die valt weg in de vergelijking.
U $E_k=\frac{1}{2}mv^2$, dus $3^2=9$ keer zo groot. Ook de remweg wordt dan 9 keer zo lang.
B 4

#c03 1.3.1 r
V Een veer met een veerconstante van 200 N/m wordt 0,10 m ingedrukt. Hoeveel energie zit er in de veer?
= 1,0 J | 0.5*200[N/m]*(0.1[m])^2
x 2,0 J | 200*0.01 | De factor ½ ontbreekt.
x 10 J | 0.5*200*0.1 | De uitwijking is niet gekwadrateerd.
x 20 J | 200*0.1 | Dit getal is de veerkracht in N.
U $E_v=\frac{1}{2}ku^2=\frac{1}{2}\cdot 200\cdot 0,10^2=1,0$ J.
B 8

#c04 1.3.1 r
V Iemand van 60 kg loopt een trap van 12 m hoog op. Hoeveel neemt de zwaarte-energie toe?
= 7,1·10^3 J | 60[kg]*g*12[m]
x 7,2·10^2 J | 60*12 | De valversnelling is vergeten.
x 3,5·10^3 J | 0.5*60*9.81*12 | In deze formule staat geen factor ½.
x 5,9·10^2 J | 60*9.81 | Dit getal is de zwaartekracht in N.
U $E_z=mgh=60\cdot 9,81\cdot 12=7,1\cdot 10^{3}$ J.
B 5

#c05 1.3.1 i
V Twee leerlingen berekenen de zwaarte-energie van een boek op een tafel. De een kiest de vloer als nulniveau, de ander het tafelblad. Wat klopt?
= beide kunnen goed zijn, want alleen het verschil in energie heeft betekenis
x alleen de vloer mag als nulniveau, want lager kan het boek niet vallen | Je mag het nulniveau vrij kiezen, zolang je het niet tussendoor verandert.
x zwaarte-energie nul betekent dat er geen zwaartekracht op het boek werkt | De zwaartekracht hangt niet af van je nulniveau.
U In berekeningen gebruik je altijd $\Delta E_z=mg\Delta h$. Het nulniveau valt daarin weg.
B 5

#c06 1.3.1 r
V Een bal van 0,40 kg heeft een kinetische energie van 50 J. Hoe groot is de snelheid?
= 16 m/s | sqrt(2*50[J]/(0.4[kg]))
x 11 m/s | sqrt(125) | De factor 2 ontbreekt onder de wortel.
x 2,5·10^2 m/s | 100/0.4 | De wortel is vergeten.
U $v=\sqrt{\frac{2E_k}{m}}=\sqrt{\frac{2\cdot 50}{0,40}}=16$ m/s.
B 4

#c07 1.3.1 i
V Je drukt een veer twee keer zo ver in. Wat gebeurt er met de veerkracht en de veerenergie?
= de kracht wordt 2 keer en de energie 4 keer zo groot
x allebei worden ze 2 keer zo groot | In de energie staat de uitwijking in het kwadraat.
x allebei worden ze 4 keer zo groot | De kracht is recht evenredig met de uitwijking.
x de kracht wordt 4 keer en de energie 2 keer zo groot | De verbanden zijn verwisseld.
U $F=ku$ is recht evenredig, $E_v=\frac{1}{2}ku^2$ is kwadratisch.
B 8

#c08 1.3.2 r
V Een slinger wordt losgelaten vanaf een punt dat 0,45 m hoger ligt dan het laagste punt. Hoe groot is de snelheid in het laagste punt? Verwaarloos wrijving.
= 3,0 m/s | sqrt(2*g*0.45[m])
x 2,1 m/s | sqrt(9.81*0.45) | De factor 2 ontbreekt.
x 8,8 m/s | 2*9.81*0.45 | De wortel is vergeten.
x 4,4 m/s | 9.81*0.45 | De factor 2 en de wortel zijn vergeten.
U $mgh=\frac{1}{2}mv^2$, dus $v=\sqrt{2gh}=\sqrt{2\cdot 9,81\cdot 0,45}=3,0$ m/s.
B 5

#c09 1.3.2 i
V Twee kinderen glijden zonder wrijving van even hoge glijbanen. Glijbaan A is steil, glijbaan B is lang en flauw. Wie heeft onderaan de grootste snelheid?
= beide hebben dezelfde snelheid
x het kind op A, want de versnelling is groter | Op A is de versnelling groter, maar het kind versnelt korter.
x het kind op B, want het versnelt langer | Op B duurt het langer, maar de versnelling is kleiner.
x het zwaarste kind | De massa valt weg in de energievergelijking.
U Energiebehoud: $mgh=\frac{1}{2}mv^2$. Alleen de hoogte bepaalt de eindsnelheid.
B 5

#c10 1.3.2 r
V Een veer (500 N/m) is 0,080 m ingedrukt en schiet een blokje van 0,20 kg weg over een gladde tafel. Hoe groot wordt de snelheid?
= 4,0 m/s | sqrt(500[N/m]*(0.08[m])^2/(0.2[kg]))
x 16 m/s | 500*0.0064/0.2 | De wortel is vergeten.
x 2,8 m/s | sqrt(0.5*500*0.0064/0.2) | De factor ½ staat aan beide kanten en valt weg.
x 1,6 m/s | 0.5*500*0.0064 | Dit getal is de veerenergie in J.
U $\frac{1}{2}ku^2=\frac{1}{2}mv^2$, dus $v=u\sqrt{\frac{k}{m}}=0,080\cdot\sqrt{2500}=4,0$ m/s.
B 8

#c11 1.3.2 i
V In welke situatie is de mechanische energie niet behouden?
= een parachutist daalt met constante snelheid
x een steen valt zonder luchtweerstand | Zwaarte-energie wordt volledig kinetische energie.
x een slinger beweegt zonder wrijving | Zwaarte-energie en kinetische energie wisselen elkaar af.
x een blokje trilt aan een ideale veer op een gladde tafel | Veerenergie en kinetische energie wisselen elkaar af.
U De parachutist verliest zwaarte-energie, terwijl zijn kinetische energie gelijk blijft. Door de luchtweerstand ontstaat warmte.
B 5

#c12 1.3.2 r p1
V Een karretje start vanuit stilstand op 10,0 m hoogte en rolt zonder wrijving over een baan. Hoe groot is de snelheid op 4,0 m hoogte?
= 11 m/s | sqrt(2*g*6[m])
x 14 m/s | sqrt(2*9.81*10) | Dit is de snelheid op hoogte nul.
x 8,9 m/s | sqrt(2*9.81*4) | Hier is de eindhoogte ingevuld in plaats van het hoogteverschil.
x 7,7 m/s | sqrt(9.81*6) | De factor 2 ontbreekt.
U Het hoogteverschil is 6,0 m. $v=\sqrt{2\cdot 9,81\cdot 6,0}=11$ m/s.
B 5

#c13 1.3.2 i p2
V Je gooit een bal recht omhoog. Verwaarloos de luchtweerstand. Hoe groot is de kinetische energie op de helft van de maximale hoogte?
= de helft van de kinetische energie bij de start
x een kwart van de kinetische energie bij de start | Dat zou kloppen als de snelheid gehalveerd was.
x drie kwart van de kinetische energie bij de start | De zwaarte-energie groeit evenredig met de hoogte. Halverwege is dat de helft.
x nul | Dat geldt pas op het hoogste punt.
U Halverwege is de helft omgezet in zwaarte-energie. De snelheid is dan nog $\frac{1}{\sqrt{2}}$ deel, ongeveer 71%.
B 5

#c14 1.3.2 r p3
V Je gooit een bal met 15 m/s schuin omhoog vanaf een balkon op 10 m hoogte. Verwaarloos de luchtweerstand. Met welke snelheid raakt de bal de grond?
= 21 m/s | sqrt((15[m/s])^2+2*g*10[m])
x 14 m/s | sqrt(196.2) | De beginsnelheid is vergeten.
x 29 m/s | 15+sqrt(196.2) | Je telt energieën op, geen snelheden.
x 15 m/s | 15 | Dit is de snelheid als de bal weer op balkonhoogte is.
U $\frac{1}{2}v^2=\frac{1}{2}v_0^2+gh$, dus $v=\sqrt{15^2+2\cdot 9,81\cdot 10}=21$ m/s. De hoek maakt niet uit.
B 5

#c15 1.3.3 r
V Je trekt een slee 20 m vooruit met een kracht van 50 N. Het touw maakt een hoek van 30° met de grond. Hoeveel arbeid verricht je?
= 8,7·10^2 J | 50[N]*20[m]*cos(30)
x 1,0·10^3 J | 1000 | De hoek is niet meegenomen.
x 5,0·10^2 J | 1000*sin(30) | Hier is de verticale component gebruikt. Die verricht geen arbeid.
x 43 J | 50*cos(30) | Dit getal is de horizontale component in N.
U $W=Fs\cos\theta=50\cdot 20\cdot\cos 30°=8,7\cdot 10^{2}$ J.
B 4

#c16 1.3.3 i
V Je draagt een koffer met constante snelheid over een vlakke vloer. Hoeveel arbeid verricht de kracht van je hand op de koffer?
= geen
x zwaartekracht keer afgelegde afstand | De kracht wijst omhoog, de verplaatsing is horizontaal.
x zwaartekracht keer draaghoogte | Dat was de arbeid bij het optillen.
U Kracht en verplaatsing staan loodrecht op elkaar: $\cos 90°=0$. Dat je moe wordt, komt door processen in je spieren.
B 4

#c17 1.3.3 i
V Een satelliet draait in een cirkelbaan om de aarde. Hoeveel arbeid verricht de zwaartekracht tijdens een halve ronde?
= nul
x positief, want de zwaartekracht houdt de satelliet in beweging | De zwaartekracht verandert alleen de richting. De snelheid blijft gelijk.
x zwaartekracht keer de halve omtrek | De kracht staat overal loodrecht op de baan.
U Bij een cirkelbaan staat de kracht steeds loodrecht op de snelheid. De kinetische energie verandert niet.
B 4

#c18 1.3.3 r p1
V Een auto van 1,0·10^3 kg rijdt 20 m/s en remt tot stilstand over 50 m. Hoe groot is de gemiddelde remkracht?
= 4,0·10^3 N | 0.5*1000[kg]*(20[m/s])^2/(50[m])
x 8,0·10^3 N | 1000*400/50 | De factor ½ ontbreekt.
x 4,0·10^2 N | 1000*20/50 | De snelheid is niet gekwadrateerd en de factor ½ ontbreekt.
x 2,0·10^5 N | 0.5*1000*400 | Dit getal is de kinetische energie in J.
U De remkracht neemt alle kinetische energie weg: $F\cdot 50=\frac{1}{2}\cdot 1000\cdot 20^2$. Dus $F=4,0\cdot 10^{3}$ N.
B 5

#c19 1.3.3 i
V Je sleept een kist met constante snelheid over een ruwe, vlakke vloer. Wat gebeurt er met de arbeid die je verricht?
= die wordt volledig omgezet in warmte
x die wordt kinetische energie van de kist | De snelheid blijft gelijk, dus de kinetische energie ook.
x die wordt zwaarte-energie van de kist | De hoogte verandert niet.
x je verricht geen arbeid, want de resulterende kracht is nul | De totale arbeid is nul, maar jouw kracht verricht wel arbeid.
U Jouw arbeid is positief, die van de wrijving even groot en negatief. De energie komt als warmte in kist en vloer.
B 5

#c20 1.3.3 r p2
V Bekijk het (F,s)-diagram van een kracht langs de bewegingsrichting. Hoeveel arbeid verricht de kracht over 10 m?
G 0 10 2 / 0 24 4 / 0,0 4,20 10,20 / s (m) / F (N)
= 1,6·10^2 J | 0.5*4[m]*20[N]+6[m]*20[N]
x 2,0·10^2 J | 20*10 | Hier is gerekend alsof de kracht steeds 20 N was.
x 1,2·10^2 J | 6*20 | Dit is alleen het stuk met constante kracht.
x 1,0·10^2 J | 0.5*10*20 | Hier is de grafiek als één driehoek behandeld.
U Arbeid is de oppervlakte onder de (F,s)-grafiek: $\frac{1}{2}\cdot 4\cdot 20+6\cdot 20=160$ J.
B 0

#c21 1.3.3 r
V Een kogel van 8,0 g met een snelheid van 300 m/s komt tot stilstand in een vastgezet blok hout. Hoeveel energie wordt omgezet in warmte en vervorming?
= 3,6·10^2 J | 0.5*8[g]*(300[m/s])^2
x 3,6·10^5 J | 0.5*8*300^2 | De massa is niet omgerekend naar kg.
x 7,2·10^2 J | 0.008*300^2 | De factor ½ ontbreekt.
x 1,2 J | 0.5*0.008*300 | De snelheid is niet gekwadrateerd.
U Alle kinetische energie wordt omgezet: $\frac{1}{2}\cdot 0,0080\cdot 300^2=3,6\cdot 10^{2}$ J.
B 4

#c22 1.3.4 r
V Iemand van 70 kg rent in 20 s een trap van 15 m hoog op. Hoe groot is het nuttige vermogen?
= 5,2·10^2 W | 70[kg]*g*15[m]/(20[s])
x 53 W | 70*15/20 | De valversnelling is vergeten.
x 1,0·10^4 W | 70*9.81*15 | Dit getal is de arbeid in J.
x 2,1·10^5 W | 70*9.81*15*20 | Hier is met de tijd vermenigvuldigd in plaats van gedeeld.
U $P=\frac{mgh}{t}=\frac{70\cdot 9,81\cdot 15}{20}=5,2\cdot 10^{2}$ W.
B 5

#c23 1.3.4 r
V Een auto rijdt constant 25 m/s. De totale tegenwerkende kracht is 6,0·10^2 N. Hoe groot is het nuttige motorvermogen?
= 15 kW | 600[N]*25[m/s]
x 54 kW | 600*90/1000 | Hier is de snelheid in km/h ingevuld.
x 7,5 kW | 0.5*600*25/1000 | In deze formule staat geen factor ½.
x 24 kW | 600/25 | Hier is gedeeld in plaats van vermenigvuldigd.
U Bij constante snelheid is de motorkracht 600 N. $P=Fv=600\cdot 25=15\cdot 10^{3}$ W.
B 5

#c24 1.3.4 r p1
V Een lift van 5,0·10^2 kg gaat met constant 3,0 m/s omhoog. De motor heeft een rendement van 75%. Hoeveel elektrisch vermogen neemt de motor op?
= 20 kW | 500[kg]*g*3[m/s]/0.75
x 15 kW | 500*9.81*3/1000 | Dit is het nuttige vermogen. Het rendement is niet verwerkt.
x 11 kW | 500*9.81*3*0.75/1000 | Hier is met het rendement vermenigvuldigd. De motor moet juist meer opnemen dan hij levert.
x 2,0 kW | 500*3/0.75/1000 | De valversnelling is vergeten.
U Nuttig: $P=mgv=500\cdot 9,81\cdot 3,0=14,7$ kW. Opgenomen: $\frac{14,7}{0,75}=20$ kW.
B 5

#c25 1.3.4 r
V Een kachel van 2,0 kW staat 45 minuten aan. Hoeveel energie verbruikt hij?
= 1,5 kWh | 2[kW]*45[min]
x 90 kWh | 2*45 | De tijd is niet omgerekend naar uren.
x 5,4 kWh | 2*0.75*3.6 | Dit getal is de energie in MJ.
x 2,7 kWh | 2/0.75 | Hier is gedeeld in plaats van vermenigvuldigd.
U 45 minuten is 0,75 uur. $E=Pt=2,0\cdot 0,75=1,5$ kWh.
B 5

#c26 1.3.4 i
V Twee kranen tillen dezelfde last even hoog. Kraan A doet het in de helft van de tijd van kraan B. Wat klopt?
= de nuttige arbeid is gelijk, het nuttige vermogen van A is 2 keer zo groot
x de nuttige arbeid van A is 2 keer zo groot, het vermogen is gelijk | De arbeid hangt alleen af van kracht en hoogte.
x de nuttige arbeid en het vermogen van A zijn allebei 2 keer zo groot | Alleen het vermogen hangt van de tijd af.
U $W=mgh$ is gelijk. $P=\frac{W}{t}$ is twee keer zo groot bij de halve tijd.
B 5

#c27 1.3.4 i p3
V De luchtweerstand is evenredig met het kwadraat van de snelheid. Een fietser gaat twee keer zo snel rijden. Hoeveel keer zo groot wordt het vermogen dat nodig is tegen de luchtweerstand?
= 8 keer
x 4 keer | Dit geldt voor de kracht. Het vermogen is kracht keer snelheid.
x 2 keer | Hier is de grotere kracht vergeten.
x 6 keer | De factoren moet je vermenigvuldigen, niet optellen.
U De kracht wordt $2^2=4$ keer zo groot en de snelheid 2 keer. $P=Fv$ wordt dus 8 keer zo groot.
B 5

#c28 1.3.4 r
V Een auto van 1,5·10^3 kg trekt in 10 s op van 0 naar 20 m/s. Hoe groot is het gemiddelde vermogen dat hiervoor nodig is? Verwaarloos wrijving.
= 30 kW | 0.5*1500[kg]*(20[m/s])^2/(10[s])
x 60 kW | 1500*400/10/1000 | De factor ½ ontbreekt. Dit is het vermogen aan het eind.
x 3,0 kW | 1500*20/10/1000 | Dit getal is de kracht in kN.
x 3,0·10^2 kW | 0.5*1500*400/1000 | Dit getal is de energie in kJ.
U $E_k=\frac{1}{2}\cdot 1500\cdot 20^2=3,0\cdot 10^{5}$ J. $P=\frac{3,0\cdot 10^{5}}{10}=30$ kW.
B 5

#c29 1.3.5 r
V Een honkbal van 0,15 kg heeft een snelheid van 40 m/s. Hoe groot is de impuls?
= 6,0 kg·m/s | 0.15[kg]*40[m/s]
x 1,2·10^2 kg·m/s | 0.5*0.15*1600 | Dit getal is de kinetische energie in J.
x 2,7·10^2 kg·m/s | 40/0.15 | Hier is gedeeld in plaats van vermenigvuldigd.
x 3,0 kg·m/s | 0.5*0.15*40 | In de formule voor impuls staat geen factor ½.
U $p=mv=0,15\cdot 40=6,0$ kg·m/s.
B 5

#c30 1.3.5 r
V Een bal van 0,060 kg raakt een muur loodrecht met 20 m/s en komt met 20 m/s terug. Hoe groot is de verandering van de impuls?
= 2,4 kg·m/s | 0.06[kg]*(20[m/s]+20[m/s])
x 0 kg·m/s | 0 | De snelheid is even groot, maar de richting is omgekeerd. Impuls is een vector.
x 1,2 kg·m/s | 0.06*20 | Dit is genoeg om de bal te stoppen. Hij moet ook nog terug.
x 24 kg·m/s | 0.06*400 | Hier is de snelheid gekwadrateerd.
U Kies de richting van de muur af positief: $\Delta p=0,060\cdot(20-(-20))=2,4$ kg·m/s.
B 5

#c31 1.3.5 r p2
V Een tennisbal van 0,060 kg komt met 25 m/s aan en gaat met 30 m/s terug. Het contact met het racket duurt 5,0 ms. Hoe groot is de gemiddelde kracht op de bal?
= 6,6·10^2 N | 0.06[kg]*(30[m/s]+25[m/s])/(5[ms])
x 60 N | 0.06*5/0.005 | De snelheden zijn afgetrokken. De bal keert om, dus tel je ze op.
x 3,6·10^2 N | 0.06*30/0.005 | De aankomstsnelheid is vergeten.
x 0,66 N | 0.06*55/5 | De tijd is niet omgerekend naar seconden.
U $\Delta p=0,060\cdot(30+25)=3,3$ kg·m/s. $F=\frac{3,3}{0,0050}=6,6\cdot 10^{2}$ N.
B 5

#c32 1.3.5 r
V Bekijk het (F,t)-diagram van een duw. Hoe groot is de stoot?
G 0 6 1 / 0 50 10 / 0,0 2,40 6,0 / t (s) / F (N)
= 1,2·10^2 N·s | 0.5*6[s]*40[N]
x 2,4·10^2 N·s | 40*6 | Hier is gerekend alsof de kracht steeds 40 N was.
x 80 N·s | 0.5*4*40 | Dit is alleen het dalende deel van de grafiek.
x 40 N·s | 0.5*2*40 | Dit is alleen het stijgende deel van de grafiek.
U De stoot is de oppervlakte onder de (F,t)-grafiek: $\frac{1}{2}\cdot 6\cdot 40=120$ N·s.
B 5

#c33 1.3.5 i
V Waarom verkleint een airbag de kans op letsel?
= dezelfde impulsverandering duurt langer, dus is de kracht kleiner
x de impulsverandering wordt kleiner | De inzittende gaat in beide gevallen van dezelfde snelheid naar stilstand.
x de stoot wordt kleiner, terwijl de tijd gelijk blijft | De stoot is gelijk aan de impulsverandering en die blijft gelijk. De tijd wordt juist langer.
U $F\Delta t=\Delta p$. Bij gelijke $\Delta p$ geeft een langere tijd een kleinere kracht. Ook is de kracht beter verdeeld.
B 5

#c34 1.3.5 r p3
V Een kar van 30 kg rijdt 2,0 m/s. Je geeft hem in de rijrichting een stoot van 1,2·10^2 N·s. Hoe groot wordt de snelheid?
= 6,0 m/s | 2[m/s]+120[N·s]/(30[kg])
x 4,0 m/s | 120/30 | Dit is de verandering van de snelheid.
x 2,0 m/s | 120/30-2 | De beginsnelheid is afgetrokken in plaats van opgeteld.
x 8,0 m/s | 2*120/30 | De stoot verandert de snelheid met een vaste waarde. Je mag niet vermenigvuldigen met de beginsnelheid.
U $\Delta v=\frac{120}{30}=4,0$ m/s. Nieuwe snelheid: $2,0+4,0=6,0$ m/s.
B 5

#c35 1.3.5 k
V Welke eenheid is gelijk aan N·s?
= kg·m/s
x kg·m/s^2 | Dit is de newton.
x kg·m^2/s^2 | Dit is de joule.
x kg·m^2/s^3 | Dit is de watt.
U 1 N is 1 kg·m/s^2. Keer seconde geeft kg·m/s. Stoot en impuls hebben dus dezelfde eenheid.
B 5

#c36 1.3.6 r
V Twee schaatsers staan stil en duwen zich van elkaar af. De schaatser van 50 kg krijgt een snelheid van 3,0 m/s. Welke snelheid krijgt de schaatser van 75 kg? Verwaarloos wrijving.
= 2,0 m/s | 50[kg]*3[m/s]/(75[kg])
x 4,5 m/s | 75*3/50 | De verhouding is omgekeerd. De zwaarste schaatser gaat het langzaamst.
x 3,0 m/s | 3 | De impulsen zijn even groot, de snelheden niet.
x 2,4 m/s | 3*sqrt(50/75) | Hier is de kinetische energie gelijk genomen in plaats van de impuls.
U De totale impuls blijft nul: $50\cdot 3,0=75\cdot v$, dus $v=2,0$ m/s de andere kant op.
B 5

#c37 1.3.6 i
V Een stilstaand vuurwerkpijltje in de lucht ontploft in veel stukken. Wat geldt vlak na de ontploffing voor de totale impuls en de totale kinetische energie van de stukken?
= de impuls is nul, de kinetische energie is groter dan nul
x allebei zijn ze nul | De stukken bewegen, dus is er kinetische energie. Die komt uit het kruit.
x allebei zijn ze groter dan nul | Er was geen impuls en van buiten kwam er vrijwel geen stoot bij.
x de impuls is groter dan nul, de kinetische energie is nul | De begrippen zijn verwisseld.
U Impuls is een vector: de bijdragen van de stukken heffen elkaar op. Kinetische energie heeft geen richting en is altijd positief.
B 5

#c38 1.3.6 k
V Wat is het verschil tussen een volkomen elastische en een onelastische botsing in een gesloten systeem?
= bij een elastische botsing blijft ook de totale kinetische energie behouden
x bij een elastische botsing blijft de impuls behouden, bij een onelastische niet | In een gesloten systeem blijft de impuls altijd behouden.
x bij een onelastische botsing gaat energie verloren uit het heelal | De energie verdwijnt niet. Een deel wordt warmte, geluid of vervorming.
U Impulsbehoud geldt bij elke botsing. Behoud van kinetische energie geldt alleen bij elastische botsingen.
B 5

#c39 1.3.6 r p2
V Een kar van 2,0 kg rijdt met 4,0 m/s naar rechts en botst frontaal op een kar van 3,0 kg die met 1,0 m/s naar links rijdt. De karren haken aan elkaar. Hoe groot is de snelheid daarna?
= 1,0 m/s | (2[kg]*4[m/s]-3[kg]*1[m/s])/(5[kg])
x 2,2 m/s | 11/5 | De impulsen zijn opgeteld. De karren rijden tegen elkaar in.
x 5,0 m/s | 8-3 | Dit getal is de totale impuls. Je moet nog delen door de totale massa.
x 1,5 m/s | (4-1)/2 | Hier is het gemiddelde van de snelheden genomen, zonder de massa's.
U Naar rechts positief: $2,0\cdot 4,0-3,0\cdot 1,0=5,0\cdot v$. Dus $v=1,0$ m/s naar rechts.
B 5

#c40 1.3.6 r p1
V Een auto van 1,0·10^3 kg rijdt 15 m/s naar het oosten. Een busje van 1,5·10^3 kg rijdt 10 m/s naar het noorden. Ze botsen en blijven aan elkaar vast. Hoe groot is de snelheid vlak na de botsing?
= 8,5 m/s | sqrt((1000[kg]*15[m/s])^2+(1500[kg]*10[m/s])^2)/(2500[kg])
x 12 m/s | 30000/2500 | De impulsen zijn gewoon opgeteld. Ze staan loodrecht op elkaar.
x 6,0 m/s | 15000/2500 | Dit is alleen de component in één richting.
x 18 m/s | sqrt(15^2+10^2) | Hier zijn de snelheden opgeteld als vectoren, zonder de massa's.
U Oost: $p_x=1,5\cdot 10^{4}$ kg·m/s. Noord: $p_y=1,5\cdot 10^{4}$ kg·m/s. Samen $2,12\cdot 10^{4}$ kg·m/s. Gedeeld door 2500 kg: 8,5 m/s.
B 5

#c41 1.3.6 i
V Een biljartbal botst volkomen elastisch en recht op een even zware, stilstaande bal. Wat gebeurt er? Verwaarloos draaiing en wrijving.
= de eerste bal stopt en de tweede gaat verder met dezelfde snelheid
x beide ballen gaan verder met de halve snelheid | Dan blijft de impuls behouden, maar gaat de helft van de kinetische energie verloren.
x de eerste bal kaatst terug met dezelfde snelheid | Dan is de impuls niet behouden, tenzij de tweede bal beweegt met de dubbele snelheid. Dat past niet bij de energie.
U Alleen "snelheden ruilen" voldoet aan zowel impulsbehoud als behoud van kinetische energie.
B 5

#c42 1.3.6 r p3
V Een kogel van 10 g blijft steken in een stilstaand houten blok van 1,99 kg dat vrij kan bewegen. Vlak daarna bewegen blok en kogel samen met 1,5 m/s. Hoe snel ging de kogel?
= 3,0·10^2 m/s | 2[kg]*1.5[m/s]/(10[g])
x 21 m/s | 1.5*sqrt(200) | Hier is behoud van kinetische energie gebruikt. Bij een kogel die blijft steken geldt dat niet.
x 1,5·10^2 m/s | 0.5*2*1.5/0.01 | In impuls staat geen factor ½.
U Impulsbehoud: $0,010\cdot v=(1,99+0,010)\cdot 1,5$. Dus $v=\frac{3,0}{0,010}=3,0\cdot 10^{2}$ m/s.
B 5
`);
