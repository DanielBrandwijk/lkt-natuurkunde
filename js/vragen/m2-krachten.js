// 1.2 Krachten. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#b01 1.2.1 k
V Welke drie kenmerken leggen een kracht volledig vast?
= grootte, richting en aangrijpingspunt
x grootte, massa en versnelling | Massa en versnelling horen bij het voorwerp en de beweging, niet bij de kracht als pijl.
x grootte, eenheid en schaal | De schaal hoort bij de tekening. De richting ontbreekt.
x richting, werklijn en massamiddelpunt | De grootte ontbreekt.
U Je tekent een kracht als pijl: de lengte is de grootte, de pijlpunt geeft de richting en het beginpunt is het aangrijpingspunt.
B 0

#b02 1.2.1 r
V Een bol van 2,0 kg en een bol van 6,0 kg zitten op 1,2 m van elkaar aan een lichte staaf. Hoe ver ligt het massamiddelpunt van de bol van 2,0 kg?
= 0,90 m | 6[kg]*1.2[m]/(8[kg])
x 0,60 m | 0.6 | Dit is het midden van de staaf. Dat klopt alleen bij gelijke massa's.
x 0,30 m | 2*1.2/8 | Dit is de afstand tot de zware bol.
x 0,40 m | 1.2*2/6 | Hier is door 6,0 kg gedeeld in plaats van door de totale massa.
U Neem de lichte bol als nulpunt: $x=\frac{2,0\cdot 0+6,0\cdot 1,2}{8,0}=0,90$ m. Het massamiddelpunt ligt dichter bij de zware bol.
B 6

#b03 1.2.1 i
V Je kantelt een kast over zijn onderste rand (de kantelrand) en laat hem los. Wanneer valt hij om, in plaats van terug op zijn bodem?
= als de werklijn van de zwaartekracht voorbij de kantelrand ligt
x als het massamiddelpunt boven het midden van de kast ligt | De plaats in de kast bepaalt het niet alleen. Het gaat om de werklijn en de kantelrand.
x als de zwaartekracht groter is dan de normaalkracht | De grootte van deze krachten bepaalt niet welke kant de kast op draait.
U Ligt de werklijn voorbij de kantelrand, dan geeft de zwaartekracht een moment dat de kast verder laat kantelen. Ligt hij er nog vóór, dan valt de kast terug.
B 6

#b04 1.2.1 i
V Je trekt met een touw aan een star blok. Je maakt het touw langer, maar trekt met dezelfde kracht langs dezelfde lijn. Wat verandert er aan de beweging van het blok?
= niets
x het blok versnelt meer | De kracht wordt niet groter door een langer touw.
x het blok gaat draaien | De werklijn blijft gelijk, dus het moment ook.
U Bij een star voorwerp mag je een kracht langs zijn werklijn verschuiven. Het effect op de beweging blijft gelijk.
B 0

#b05 1.2.1 i
V Waar ligt het massamiddelpunt van een dunne, gelijkmatige ring?
= in het middelpunt, waar geen materiaal zit
x ergens op de ring zelf | Dan zou één kant van de ring zwaarder moeten zijn.
x een ring heeft geen massamiddelpunt | Elk voorwerp met massa heeft een massamiddelpunt.
U Het massamiddelpunt is het gewogen gemiddelde van alle plaatsen. Door de symmetrie is dat het middelpunt. Het hoeft niet in het materiaal te liggen.
B 6

#b06 1.2.1 r
V In een tekening is 1,0 cm gelijk aan 25 N. Een pijl is 3,2 cm lang. Hoe groot is de kracht?
= 80 N | 25[N]/(1[cm])*3.2[cm]
x 7,8 N | 25/3.2 | Hier is gedeeld in plaats van vermenigvuldigd.
x 28 N | 25+3.2 | Hier is opgeteld.
U Elke centimeter is 25 N: $3,2\cdot 25=80$ N.
B 0

#b07 1.2.2 r
V Een veer rekt 5,0 cm uit als je er met 4,0 N aan trekt. Hoe groot is de veerconstante?
= 80 N/m | 4[N]/(5[cm])
x 0,80 N/m | 4/5 | Dit getal is in N/cm.
x 0,013 N/m | 0.05/4 | De breuk is omgekeerd.
x 20 N/m | 4*5 | Hier is vermenigvuldigd in plaats van gedeeld.
U $k=\frac{F}{u}=\frac{4,0}{0,050}=80$ N/m.
B 8

#b08 1.2.2 r
V Een astronaut heeft een massa van 60 kg. Op de maan is de valversnelling 1,62 m/s^2. Hoe groot is de zwaartekracht op de astronaut op de maan?
= 97 N | 60[kg]*1.62[m/s^2]
x 5,9·10^2 N | 60*9.81 | Dit is de zwaartekracht op aarde.
x 37 N | 60/1.62 | Hier is gedeeld in plaats van vermenigvuldigd.
U $F_z=mg=60\cdot 1,62=97$ N.
B 0

#b09 1.2.2 i
V Een astronaut reist van de aarde naar de maan. Wat gebeurt er met zijn massa en met de zwaartekracht op hem, als hij op de maan staat?
= de massa blijft gelijk, de zwaartekracht wordt kleiner
x de massa en de zwaartekracht worden allebei kleiner | Massa is de hoeveelheid materie. Die verandert niet door de plaats.
x de massa wordt kleiner, de zwaartekracht blijft gelijk | De begrippen zijn verwisseld.
x de massa en de zwaartekracht blijven allebei gelijk | De maan trekt minder hard aan hem dan de aarde.
U Massa (kg) hoort bij het voorwerp. Zwaartekracht (N) hangt ook af van de plaats: $F_z=mg$.
B 0

#b10 1.2.2 r p2
V Een veer is zonder belasting 12,0 cm lang. Met een kracht van 3,0 N is hij 18,0 cm lang. Hoe lang is de veer bij 5,0 N?
= 22 cm | 12[cm]+5[N]*6[cm]/(3[N])
x 30 cm | 18*5/3 | Hier is de hele lengte evenredig genomen. Alleen de uitrekking is evenredig met de kracht.
x 10 cm | 5*6/3 | Dit is alleen de uitrekking.
x 28 cm | 18+10 | Hier is de nieuwe uitrekking opgeteld bij de lengte van 18,0 cm.
U Bij 3,0 N is de uitrekking 6,0 cm, dus 2,0 cm per N. Bij 5,0 N is dat 10 cm. Lengte: $12,0+10=22$ cm.
B 8

#b11 1.2.2 i
V Je duwt schuin naar beneden tegen een doos op een horizontale vloer. De doos blijft op de vloer. Hoe groot is de normaalkracht?
= groter dan de zwaartekracht op de doos
x gelijk aan de zwaartekracht op de doos | Dat geldt alleen als er verticaal geen andere kracht werkt.
x kleiner dan de zwaartekracht op de doos | Dat is zo als je schuin omhoog trekt.
U Verticaal is er evenwicht. De normaalkracht moet de zwaartekracht én de verticale component van je duw opheffen.
B 4

#b12 1.2.2 k
V Wat is het gewicht van een voorwerp?
= de kracht van het voorwerp op zijn steunvlak of ophangpunt
x de hoeveelheid materie in het voorwerp | Dat is de massa.
x de kracht waarmee de aarde aan het voorwerp trekt | Dat is de zwaartekracht. Die is bij stilstand wel even groot.
x de kracht van het steunvlak op het voorwerp | Dat is de normaalkracht.
U Gewicht werkt niet op het voorwerp zelf, maar op wat het ondersteunt. Let op: Cutnell noemt de zwaartekracht "weight".
B 0

#b13 1.2.3 r
V Twee krachten van elk 50 N maken een hoek van 60° met elkaar. Hoe groot is de resulterende kracht?
= 87 N | 2*50[N]*cos(30)
x 1,0·10^2 N | 100 | Optellen mag alleen bij krachten in dezelfde richting.
x 50 N | 2*50*cos(60) | Hier is de cosinus van de hele hoek genomen. Elke kracht maakt 30° met de resultante.
x 71 N | sqrt(5000) | Pythagoras geldt alleen bij een hoek van 90°.
U De resultante ligt midden tussen de krachten. Van elke kracht telt $50\cos 30°=43,3$ N mee. Samen 87 N.
B 0

#b14 1.2.3 r p3
V Een kist van 12 kg staat op een helling van 25°. Hoe groot is de component van de zwaartekracht langs de helling?
= 50 N | 12[kg]*g*sin(25)
x 1,1·10^2 N | 12*9.81*cos(25) | Dit is de component loodrecht op de helling.
x 1,2·10^2 N | 12*9.81 | Dit is de hele zwaartekracht.
x 5,1 N | 12*sin(25) | De valversnelling is vergeten.
U $F_z=12\cdot 9,81=118$ N. Langs de helling: $118\sin 25°=50$ N.
B 0

#b15 1.2.3 r p1
V Je trekt een slee met 80 N aan een touw dat een hoek van 35° met de grond maakt. Hoe groot is de verticale component van de trekkracht?
= 46 N | 80[N]*sin(35)
x 66 N | 80*cos(35) | Dit is de horizontale component.
x 56 N | 80*tan(35) | Hier is de tangens gebruikt.
x 80 N | 80 | Dit is de hele trekkracht.
U De verticale component ligt tegenover de hoek: $80\sin 35°=46$ N.
B 0

#b16 1.2.3 r
V Op een boot werken een kracht van 30 N naar het oosten en een kracht van 40 N naar het noorden. Welke hoek maakt de resultante met het oosten?
= 53° | atan(40/30)
x 37° | atan(0.75)*1 | Dit is de hoek met het noorden.
x 49° | asin(0.75) | Hier is de sinus gebruikt met twee rechthoekszijden.
x 41° | acos(0.75) | Hier is de cosinus gebruikt met twee rechthoekszijden.
U $\tan\alpha=\frac{40}{30}$, dus $\alpha=53°$. De resultante wijst meer naar het noorden, want die kracht is groter.
B 0

#b17 1.2.3 i
V Twee krachten van 5 N en 8 N werken op één punt. Je mag de hoek ertussen kiezen. Welke resultante is niet mogelijk?
= 2 N
x 3 N | Dit kan wel: als de krachten precies tegengesteld zijn.
x 7 N | Dit kan wel, bij een hoek ertussenin.
x 13 N | Dit kan wel: als de krachten dezelfde richting hebben.
U De resultante ligt altijd tussen het verschil (3 N) en de som (13 N).
B 0

#b18 1.2.3 i
V Een blok ligt stil op een plank. Je maakt de helling steiler en het blok blijft liggen. Wat gebeurt er met de normaalkracht en met de component van de zwaartekracht langs de plank?
= de normaalkracht wordt kleiner, de component langs de plank wordt groter
x de normaalkracht wordt groter, de component langs de plank wordt kleiner | Dat gebeurt als je de plank vlakker maakt.
x allebei worden ze groter | De zwaartekracht blijft gelijk. Als de ene component groeit, wordt de andere kleiner.
x allebei blijven ze gelijk | Alleen de zwaartekracht zelf blijft gelijk.
U $F_n=F_z\cos\alpha$ en langs de plank $F_z\sin\alpha$. Bij een grotere hoek daalt de cosinus en stijgt de sinus.
B 0

#b19 1.2.3 r p2
V Een blok van 20 kg ligt stil op een helling van 30°. Hoe groot is de normaalkracht?
= 1,7·10^2 N | 20[kg]*g*cos(30)
x 98 N | 20*9.81*sin(30) | Dit is de component langs de helling.
x 2,0·10^2 N | 20*9.81 | Dit is de zwaartekracht. Alleen op een vlakke vloer is de normaalkracht even groot.
x 17 N | 20*cos(30) | De valversnelling is vergeten.
U De normaalkracht heft de component loodrecht op de helling op: $20\cdot 9,81\cdot\cos 30°=1,7\cdot 10^{2}$ N.
B 4

#b20 1.2.4 r
V Een lamp van 2,5 kg hangt aan twee gelijke touwen. Elk touw maakt een hoek van 30° met het plafond. Hoe groot is de spankracht in één touw?
= 25 N | 2.5[kg]*g/(2*sin(30))
x 12 N | 2.5*9.81/2 | Dit klopt alleen als de touwen verticaal hangen.
x 14 N | 2.5*9.81/(2*cos(30)) | Hier is de cosinus gebruikt. De hoek is met het plafond, dus de verticale component is met de sinus.
x 49 N | 2.5*9.81/sin(30) | Hier draagt één touw de hele lamp.
U Verticaal: $2F\sin 30°=2,5\cdot 9,81$. Dus $F=25$ N. Dat is evenveel als de hele zwaartekracht.
B 4

#b21 1.2.4 i
V Een auto rijdt met een constante snelheid van 100 km/h over een rechte, vlakke weg. Hoe groot is de resulterende kracht op de auto?
= nul
x gelijk aan de motorkracht | De wrijvingskrachten werken de motorkracht tegen en zijn samen even groot.
x iets groter dan de wrijvingskracht, anders komt de auto niet vooruit | Dan zou de auto versnellen. Om te blijven rijden is geen resulterende kracht nodig.
U Constante snelheid in een rechte lijn betekent geen versnelling, dus geen resulterende kracht.
B 4

#b22 1.2.4 i
V Een hijskraan tilt een last recht omhoog met constante snelheid. Hoe groot is de spankracht in de kabel vergeleken met de zwaartekracht op de last?
= even groot
x groter, want de last gaat omhoog | Dat is alleen zo tijdens het versnellen omhoog.
x kleiner, want de last beweegt al | Dan zou de last afremmen.
U De richting van de beweging maakt niet uit. Bij constante snelheid heffen de krachten elkaar op.
B 4

#b23 1.2.4 r p3
V Een kar van 15 kg staat op een gladde helling van 20°. Een touw evenwijdig aan de helling houdt hem tegen. Hoe groot is de spankracht?
= 50 N | 15[kg]*g*sin(20)
x 1,4·10^2 N | 15*9.81*cos(20) | Dit is de normaalkracht.
x 1,5·10^2 N | 15*9.81 | Dit is de hele zwaartekracht.
x 54 N | 15*9.81*tan(20) | Dit is de kracht die je nodig hebt als het touw horizontaal loopt.
U Langs de helling is er evenwicht: $F=mg\sin 20°=147\cdot 0,342=50$ N.
B 4

#b24 1.2.4 i
V Op een punt werken een kracht van 6 N naar het westen en een kracht van 8 N naar het zuiden. Welke derde kracht zorgt voor evenwicht?
= 10 N, schuin naar het noordoosten
x 10 N, schuin naar het zuidwesten | Dit is de resultante van de twee krachten. De derde kracht moet die opheffen.
x 14 N, schuin naar het noordoosten | De krachten staan loodrecht op elkaar. Gebruik Pythagoras.
x 2 N, naar het noorden | De krachten liggen niet op één lijn. Je mag ze niet van elkaar aftrekken.
U De resultante is $\sqrt{6^2+8^2}=10$ N naar het zuidwesten. De derde kracht is even groot en tegengesteld.
B 4

#b25 1.2.4 r p1
V Een bord van 10 kg hangt aan het uiteinde van een lichte, horizontale stang. De stang zit met een scharnier aan de muur. Een kabel loopt van het uiteinde schuin omhoog naar de muur en maakt 40° met de stang. Hoe groot is de spankracht in de kabel?
= 1,5·10^2 N | 10[kg]*g/sin(40)
x 1,3·10^2 N | 98.1/cos(40) | Hier is de cosinus gebruikt. De verticale component van de kabel hoort bij de sinus.
x 63 N | 98.1*sin(40) | Hier is vermenigvuldigd. De spankracht moet groter zijn dan zijn eigen verticale component.
x 98 N | 98.1 | Dit is de zwaartekracht op het bord. De kabel trekt schuin en moet dus harder trekken.
U De verticale component van de kabel draagt het bord: $F\sin 40°=98,1$. Dus $F=\frac{98,1}{0,643}=1,5\cdot 10^{2}$ N.
B 4

#b26 1.2.5 r
V Een kind van 30 kg zit op een wip, 1,6 m van het draaipunt. Hoe ver van het draaipunt moet een kind van 40 kg zitten voor evenwicht?
= 1,2 m | 30[kg]*1.6[m]/(40[kg])
x 2,1 m | 1.6*40/30 | De verhouding is omgekeerd. Het zwaarste kind zit het dichtst bij het draaipunt.
x 1,6 m | 1.6 | Dat klopt alleen bij gelijke massa's.
x 0,90 m | 1.6*0.75^2 | Hier is de verhouding gekwadrateerd.
U $30\cdot 1,6=40\cdot x$, dus $x=1,2$ m. De valversnelling valt aan beide kanten weg.
B 6

#b27 1.2.5 r
V Je drukt met 60 N loodrecht op het uiteinde van een steeksleutel van 0,25 m. Hoe groot is het moment op de moer?
= 15 N·m | 60[N]*0.25[m]
x 2,4·10^2 N·m | 60/0.25 | Hier is gedeeld in plaats van vermenigvuldigd.
x 7,5 N·m | 60*0.25/2 | De arm is de hele lengte, niet de helft.
U $M=Fr=60\cdot 0,25=15$ N·m.
B 6

#b28 1.2.5 r
V Je trekt met 60 N aan een sleutel van 0,25 m. De kracht maakt een hoek van 60° met de sleutel. Hoe groot is het moment?
= 13 N·m | 60[N]*0.25[m]*sin(60)
x 15 N·m | 15 | Dit klopt alleen bij een hoek van 90°.
x 7,5 N·m | 15*cos(60) | Hier is de cosinus gebruikt. Het gaat om de component loodrecht op de sleutel.
x 26 N·m | 15*tan(60) | Hier is de tangens gebruikt.
U $M=Fr\sin\alpha=60\cdot 0,25\cdot\sin 60°=13$ N·m.
B 6

#b29 1.2.5 r p1
V Een gelijkmatige balk van 4,0 m en 20 kg ligt met beide uiteinden op een steun. Iemand van 60 kg staat op 1,0 m van de linkersteun. Hoe groot is de kracht van de rechtersteun op de balk?
= 2,5·10^2 N | (20[kg]*2[m]+60[kg]*1[m])*g/(4[m])
x 5,4·10^2 N | 80*9.81-245.25 | Dit is de kracht van de linkersteun.
x 3,9·10^2 N | 40*9.81 | Hier is het totaal eerlijk verdeeld. De persoon staat dichter bij links.
x 1,5·10^2 N | 60*9.81/4 | De massa van de balk is vergeten.
U Momenten om de linkersteun: $F\cdot 4,0=20\cdot 9,81\cdot 2,0+60\cdot 9,81\cdot 1,0=981$ N·m. Dus $F=2,5\cdot 10^{2}$ N.
B 6

#b30 1.2.5 i
V Met een koevoet til je een zware steen op met een kleine kracht. Wat klopt?
= je kracht is kleiner, maar je hand legt een grotere afstand af
x je verricht minder arbeid dan de steen aan energie krijgt | Dat zou gratis energie zijn. De arbeid blijft minstens gelijk.
x het moment van je hand is kleiner dan het moment van de steen | Bij evenwicht zijn de momenten even groot. Alleen de armen verschillen.
U Een lange arm geeft met een kleine kracht hetzelfde moment. Daar staat een langere weg tegenover.
B 6

#b31 1.2.5 i
V Je pakt het stuur van een auto links en rechts vast. Links duw je recht omhoog en rechts trek je even hard recht omlaag. Wat klopt?
= de resulterende kracht is nul, maar het stuur gaat draaien
x de resulterende kracht is nul, dus er is evenwicht | Voor evenwicht moet ook het totale moment nul zijn.
x de krachten geven geen moment, want ze heffen elkaar op | Beide krachten draaien het stuur dezelfde kant op.
U Evenwicht van een star voorwerp vraagt twee dingen: som van de krachten nul én som van de momenten nul.
B 6

#b32 1.2.5 r p2
V In een kruiwagen ligt 50 kg zand. Het zwaartepunt ligt 0,60 m van de as van het wiel. De handvatten zitten 1,5 m van de as. Hoe groot is de verticale kracht die je moet leveren? Verwaarloos de massa van de kruiwagen.
= 2,0·10^2 N | 50[kg]*g*0.6[m]/(1.5[m])
x 4,9·10^2 N | 50*9.81 | Dit is de zwaartekracht op het zand. Het wiel draagt ook een deel.
x 1,2·10^3 N | 50*9.81*1.5/0.6 | De verhouding van de armen is omgekeerd.
x 2,9·10^2 N | 50*9.81*0.6 | Dit getal is het moment van het zand in N·m.
U Momenten om de as: $F\cdot 1,5=50\cdot 9,81\cdot 0,60$. Dus $F=2,0\cdot 10^{2}$ N.
B 6

#b33 1.2.6 i
V Je hebt een bal schuin omhoog gegooid. De bal is los van je hand en stijgt nog. Verwaarloos de luchtweerstand. Welke krachten werken op de bal?
= alleen de zwaartekracht
x de zwaartekracht en een kracht in de bewegingsrichting | Voor bewegen is geen kracht nodig. Je hand raakt de bal niet meer.
x alleen een kracht in de bewegingsrichting, tot het hoogste punt | De zwaartekracht werkt de hele tijd.
U Na het loslaten duwt niets de bal meer. De bal stijgt door zijn snelheid en wordt afgeremd door de zwaartekracht.
B 4

#b34 1.2.6 i
V Een parachutist valt met grote snelheid en opent zijn parachute. Welke richting heeft de resulterende kracht vlak daarna?
= omhoog
x omlaag, want hij valt nog steeds | De richting van de beweging zegt niets over de richting van de resulterende kracht.
x er is geen resulterende kracht | Dan zou zijn snelheid gelijk blijven. Hij remt juist af.
U Hij beweegt omlaag en remt af. De versnelling, en dus de resulterende kracht, wijst dan omhoog.
B 4

#b35 1.2.6 i
V Een karretje rijdt naar rechts. De resulterende kracht op het karretje wijst naar links en is constant. Wat doet het karretje?
= het remt af, staat even stil en gaat daarna versneld naar links
x het rijdt vanaf dat moment met constante snelheid naar links | Een constante resulterende kracht geeft een constante versnelling, geen constante snelheid.
x het gaat direct naar links bewegen | De snelheid kan niet in één keer omslaan. Eerst moet het karretje afremmen.
x het remt af en blijft daarna stilstaan | De kracht werkt nog steeds als het karretje stilstaat.
U De versnelling wijst steeds naar links. Eerst neemt de snelheid naar rechts af, daarna groeit de snelheid naar links.
B 4

#b36 1.2.6 r
V Een auto van 1,5·10^3 kg versnelt in 3,0 s van 4,0 m/s naar 10,0 m/s. Hoe groot is de resulterende kracht?
= 3,0·10^3 N | 1500[kg]*(10[m/s]-4[m/s])/(3[s])
x 5,0·10^3 N | 1500*10/3 | De beginsnelheid is niet afgetrokken.
x 9,0·10^3 N | 1500*6 | Er is niet door de tijd gedeeld.
x 7,5·10^2 N | 1500/2 | Hier is de massa door de versnelling gedeeld.
U $a=\frac{10,0-4,0}{3,0}=2,0$ m/s^2. $F=ma=1500\cdot 2,0=3,0\cdot 10^{3}$ N.
B 4

#b37 1.2.6 i
V Een skydiver valt al een tijd met een constante snelheid. Hoe groot is de luchtweerstand?
= gelijk aan de zwaartekracht
x kleiner dan de zwaartekracht, want hij valt | Dan zou hij nog versnellen.
x groter dan de zwaartekracht | Dan zou hij afremmen.
x nul, want hij versnelt niet | Zonder luchtweerstand zou hij juist versnellen met g.
U Bij constante snelheid is de resulterende kracht nul. De twee krachten zijn dan even groot.
B 4

#b38 1.2.6 i
V Op een voorwerp in rust begint een constante resulterende kracht te werken. Welke grafiek hoort daarbij?
= een (v,t)-diagram met een schuine rechte lijn door de oorsprong
x een (v,t)-diagram met een horizontale lijn boven de as | Dat hoort bij een resulterende kracht van nul.
x een (s,t)-diagram met een schuine rechte lijn door de oorsprong | Dat hoort bij een constante snelheid. Hier is het een parabool.
U Een constante kracht geeft een constante versnelling. De snelheid groeit dan gelijkmatig.
B 4

#b39 1.2.7 r
V Een auto van 1,2·10^3 kg heeft een motorkracht van 3,0·10^3 N. De totale wrijvingskracht is 6,0·10^2 N. Hoe groot is de versnelling?
= 2,0 m/s^2 | (3000[N]-600[N])/(1200[kg])
x 2,5 m/s^2 | 3000/1200 | De wrijvingskracht is niet afgetrokken.
x 3,0 m/s^2 | 3600/1200 | De wrijvingskracht is opgeteld in plaats van afgetrokken.
x 0,50 m/s^2 | 600/1200 | Hier is alleen de wrijvingskracht gebruikt.
U $a=\frac{3000-600}{1200}=2,0$ m/s^2.
B 4

#b40 1.2.7 r
V Een blok van 4,0 kg en een blok van 6,0 kg zijn met een touw verbonden en staan op een gladde tafel. Je trekt met 30 N aan het blok van 4,0 kg, zodat beide blokken bewegen. Hoe groot is de spankracht in het touw ertussen?
= 18 N | 6[kg]*30[N]/(10[kg])
x 30 N | 30 | Dan zou op het voorste blok geen resulterende kracht werken.
x 12 N | 4*3 | Dit is de resulterende kracht op het blok van 4,0 kg.
x 15 N | 15 | De kracht verdeelt zich naar massa, niet in gelijke delen.
U $a=\frac{30}{10}=3,0$ m/s^2. Het touw trekt alleen het achterste blok: $6,0\cdot 3,0=18$ N.
B 4

#b41 1.2.7 r
V Een blok glijdt zonder wrijving van een helling van 30°. Hoe groot is de versnelling?
= 4,9 m/s^2 | g*sin(30)
x 9,8 m/s^2 | 9.81 | Dit geldt alleen bij een vrije val.
x 8,5 m/s^2 | 9.81*cos(30) | Hier is de component loodrecht op de helling gebruikt.
x 5,7 m/s^2 | 9.81*tan(30) | Hier is de tangens gebruikt.
U $ma=mg\sin 30°$. De massa valt weg: $a=9,81\cdot 0,50=4,9$ m/s^2.
B 4

#b42 1.2.7 r p2
V Een raket van 5,0·10^2 kg wordt verticaal gelanceerd met een stuwkracht van 8,0·10^3 N. Hoe groot is de versnelling vlak na de start?
= 6,2 m/s^2 | 8000[N]/(500[kg])-g
x 16 m/s^2 | 8000/500 | De zwaartekracht is vergeten.
x 26 m/s^2 | 16+9.81 | De zwaartekracht is opgeteld in plaats van afgetrokken.
x 9,8 m/s^2 | 9.81 | Dit is de valversnelling.
U $F_{res}=8000-500\cdot 9,81=3095$ N. $a=\frac{3095}{500}=6,2$ m/s^2.
B 4

#b43 1.2.7 i
V Je maakt de resulterende kracht op een kar twee keer zo groot en de massa ook. Wat gebeurt er met de versnelling?
= die blijft gelijk
x die wordt 4 keer zo groot | Een grotere massa maakt de versnelling juist kleiner.
x die wordt 2 keer zo groot | Hier is alleen de kracht meegenomen.
x die wordt 2 keer zo klein | Hier is alleen de massa meegenomen.
U $a=\frac{F}{m}$. Teller en noemer worden allebei twee keer zo groot.
B 4

#b44 1.2.7 r p1
V Over een lichte katrol zonder wrijving hangt een touw met aan de ene kant 3,0 kg en aan de andere kant 5,0 kg. Hoe groot is de versnelling na het loslaten?
= 2,5 m/s^2 | 2[kg]*g/(8[kg])
x 9,8 m/s^2 | 9.81 | De massa's vallen niet vrij. Ze trekken aan elkaar.
x 3,9 m/s^2 | 2*9.81/5 | Hier is alleen door de zwaarste massa gedeeld. Beide massa's versnellen.
x 6,5 m/s^2 | 2*9.81/3 | Hier is alleen door de lichtste massa gedeeld.
U De resulterende kracht is $(5,0-3,0)\cdot 9,81=19,6$ N. Die versnelt 8,0 kg: $a=\frac{19,6}{8,0}=2,5$ m/s^2.
B 4

#b45 1.2.7 r p3
V Een lift van 1,2·10^3 kg versnelt omhoog met 1,0 m/s^2. Hoe groot is de spankracht in de kabel?
= 1,3·10^4 N | 1200[kg]*(g+1[m/s^2])
x 1,2·10^4 N | 1200*9.81 | Dit is de zwaartekracht. Dat klopt alleen bij constante snelheid.
x 1,1·10^4 N | 1200*8.81 | Dit klopt als de versnelling omlaag gericht is.
x 1,2·10^3 N | 1200*1 | Dit is alleen de resulterende kracht.
U $F-mg=ma$, dus $F=m(g+a)=1200\cdot 10,81=1,3\cdot 10^{4}$ N.
B 4

#b46 1.2.8 i
V Een vrachtwagen botst op een kleine auto. Welke uitspraak over de krachten tijdens de botsing klopt?
= de krachten op de auto en op de vrachtwagen zijn even groot
x de kracht op de auto is groter, want de vrachtwagen is zwaarder | Het effect op de auto is groter, niet de kracht. De auto heeft een kleinere massa.
x de kracht op de vrachtwagen is groter, want die botst op de auto | Wie op wie botst, maakt niet uit. De krachten vormen een paar en zijn even groot.
U Derde wet van Newton: de krachten zijn even groot en tegengesteld. De lichte auto krijgt een grotere versnelling door $a=\frac{F}{m}$.
B 4

#b47 1.2.8 i
V Een bus remt plotseling. Een staande passagier zonder houvast valt naar voren. Wat is de verklaring?
= zijn lichaam behoudt zijn snelheid, de bus niet
x er werkt een kracht naar voren op zijn lichaam | Niets duwt hem naar voren. Het lijkt alleen zo vanuit de bus.
x de remkracht van de bus duwt hem naar voren | De remkracht wijst juist naar achteren en werkt op de bus.
U Eerste wet van Newton: zonder resulterende kracht houdt een voorwerp dezelfde snelheid. Alleen zijn voeten worden door de vloer afgeremd.
B 4

#b48 1.2.8 i p3
V Een paard trekt aan een kar, en de kar trekt even hard terug aan het paard. Waarom kan de kar toch versnellen?
= op de kar is de trekkracht van het paard groter dan de wrijving op de kar
x het paard trekt iets harder aan de kar dan de kar aan het paard | Volgens de derde wet zijn die krachten altijd even groot.
x de kracht van de kar op het paard werkt iets later | De twee krachten werken altijd tegelijk.
U De twee krachten van het paar werken op verschillende voorwerpen en heffen elkaar niet op. Voor de kar tellen alleen de krachten óp de kar.
B 4

#b49 1.2.8 i
V Waarom kan een raket versnellen in de lege ruimte?
= de raket duwt gas naar achteren en het gas duwt de raket naar voren
x de uitlaatgassen zetten zich af tegen de lucht achter de raket | In de ruimte is geen lucht. Het werkt daar zelfs beter.
x in de ruimte is geen zwaartekracht, dus is er geen kracht nodig | Ook in de ruimte werkt zwaartekracht. Bovendien is voor versnellen altijd een resulterende kracht nodig.
U Dit is de derde wet van Newton. Het gas is het tweede voorwerp waartegen de raket zich afzet.
B 4

#b50 1.2.8 i
V Een magneet van 200 g trekt een spijker van 5 g aan met 0,8 N. Hoe groot is de kracht van de spijker op de magneet?
= 0,8 N
x 0,02 N | De kracht verdeelt zich niet naar massa.
x 0 N, want de spijker is geen magneet | Een kracht komt altijd in een paar voor.
x 32 N | De verhouding van de massa's bepaalt de versnellingen, niet de krachten.
U Derde wet van Newton: even groot en tegengesteld, ook als de massa's sterk verschillen.
B 4

#b51 1.2.8 r
V Twee schaatsers staan stil en duwen zich van elkaar af. Schaatser A (60 kg) krijgt een versnelling van 1,0 m/s^2. Hoe groot is op dat moment de versnelling van schaatser B (40 kg)? Verwaarloos de wrijving.
= 1,5 m/s^2 | 60[kg]*1[m/s^2]/(40[kg])
x 0,67 m/s^2 | 40/60 | De verhouding is omgekeerd. De lichtste schaatser versnelt het meest.
x 1,0 m/s^2 | 1 | De krachten zijn gelijk, de versnellingen niet.
U Op beide werkt 60 N. Voor B geldt $a=\frac{60}{40}=1,5$ m/s^2.
B 4

#b52 1.2.9 r
V Iemand van 60 kg staat in een lift die omhoog versnelt met 2,0 m/s^2. Hoe groot is het gewicht?
= 7,1·10^2 N | 60[kg]*(g+2[m/s^2])
x 5,9·10^2 N | 60*9.81 | Dit is de zwaartekracht. Dat is het gewicht als de lift niet versnelt.
x 4,7·10^2 N | 60*7.81 | Dit klopt als de versnelling omlaag gericht is.
x 1,2·10^2 N | 60*2 | Dit is alleen de resulterende kracht.
U $F_n-mg=ma$, dus $F_n=60\cdot(9,81+2,0)=7,1\cdot 10^{2}$ N. Het gewicht is even groot.
B 4

#b53 1.2.9 i
V Waarom zijn astronauten in het ruimtestation ISS gewichtloos?
= ze vallen samen met het station voortdurend om de aarde
x op die hoogte is er geen zwaartekracht meer | Op 400 km hoogte is de zwaartekracht nog ongeveer 90% van die op de grond.
x de zwaartekracht van de aarde en de maan heffen elkaar daar op | Dat punt ligt veel verder weg, dicht bij de maan.
x in de ruimte is geen lucht, dus geen zwaartekracht | Zwaartekracht heeft geen lucht nodig.
U Station en astronauten hebben dezelfde versnelling. De vloer hoeft niet te duwen, dus is het gewicht nul.
B 4

#b54 1.2.9 i
V Je staat op een weegschaal in een lift. De kabel breekt en de lift valt vrij. Wat wijst de weegschaal aan?
= nul
x je normale gewicht | De weegschaal meet hoe hard je erop drukt. Hij valt nu even snel als jij.
x meer dan je normale gewicht | Dat gebeurt als de lift omhoog versnelt.
U Met $a=g$ omlaag is $F_n=m(g-g)=0$. Er werkt nog wel zwaartekracht op je.
B 4

#b55 1.2.9 r p2
V Iemand van 65,0 kg staat op een weegschaal in een lift. De weegschaal geeft een kracht van 700 N aan. Hoe groot is de versnelling van de lift?
= 0,96 m/s^2 | (700[N]-65[kg]*g)/(65[kg])
x 11 m/s^2 | 700/65 | De zwaartekracht is niet afgetrokken.
x 9,8 m/s^2 | 9.81 | Dit is de valversnelling, niet die van de lift.
U $F_{res}=700-65,0\cdot 9,81=62$ N omhoog. $a=\frac{62}{65,0}=0,96$ m/s^2 omhoog.
B 4

#b56 1.2.9 r p1
V Iemand van 50 kg zit in een achtbaan die onderin een dal rijdt. De snelheid is 10 m/s en de straal van het dal is 12 m. Hoe groot is het gewicht op dat moment?
= 9,1·10^2 N | 50[kg]*g+50[kg]*(10[m/s])^2/(12[m])
x 4,9·10^2 N | 50*9.81 | Dit is de zwaartekracht. In het dal moet de stoel harder duwen.
x 4,2·10^2 N | 50*100/12 | Dit is alleen de middelpuntzoekende kracht.
x 74 N | 50*9.81-50*100/12 | Dit klopt boven op een heuvel met dezelfde straal en snelheid.
U De resultante wijst omhoog naar het middelpunt: $F_n-mg=\frac{mv^2}{r}$. Dus $F_n=491+417=9,1\cdot 10^{2}$ N.
B 4

#b57 1.2.9 i
V Een lift gaat met constante snelheid omlaag. Hoe groot is je gewicht vergeleken met stilstand?
= even groot
x kleiner, want de lift gaat omlaag | Dat is alleen zo als de lift omlaag versnelt.
x groter, want de lift gaat omlaag | Dat is alleen zo als de lift tijdens het dalen afremt.
U Alleen een versnelling verandert je gewicht. Bij constante snelheid is de versnelling nul.
B 4

#b58 1.2.10 r
V Twee mensen van elk 50 kg staan met hun massamiddelpunten 1,0 m uit elkaar. Hoe groot is ongeveer de gravitatiekracht tussen hen?
= 1,7·10^-7 N | G*50[kg]*50[kg]/(1[m])^2
x 3,3·10^-9 N | 6.67384e-11*50 | Hier is maar één massa ingevuld.
x 4,9·10^2 N | 50*9.81 | Dit is de zwaartekracht van de aarde op één persoon.
x 6,7·10^-11 N | 6.67384e-11 | Dit is de gravitatieconstante zelf.
U $F=G\frac{m_1m_2}{r^2}=6,67\cdot 10^{-11}\cdot\frac{50\cdot 50}{1,0^2}=1,7\cdot 10^{-7}$ N. Dat voel je niet.
B 4

#b59 1.2.10 i
V Een satelliet bevindt zich op een hoogte boven de grond die gelijk is aan de straal van de aarde. Hoe groot is de zwaartekracht op de satelliet vergeleken met die op de grond?
= 4 keer zo klein
x 2 keer zo klein | De afstand staat in het kwadraat.
x even groot | De kracht neemt af met de afstand.
x nul | De kracht wordt nooit nul.
U De afstand tot het middelpunt is twee keer zo groot geworden. $F$ is dan $2^2=4$ keer zo klein.
B 4

#b60 1.2.10 r s3 p3
V Mars heeft een massa van 6,42·10^23 kg en een straal van 3,39·10^6 m. Hoe groot is de valversnelling aan het oppervlak?
= 3,73 m/s^2 | G*6.42e23[kg]/(3.39e6[m])^2
x 0,932 m/s^2 | 6.67384e-11*6.42e23/(2*3.39e6)^2 | Hier is de diameter gebruikt in plaats van de straal.
x 1,26·10^7 m/s^2 | 6.67384e-11*6.42e23/3.39e6 | De straal is niet gekwadrateerd.
x 9,81 m/s^2 | 9.81 | Dit is de waarde op aarde.
U Uit $mg=G\frac{mM}{r^2}$ volgt $g=\frac{GM}{r^2}=3,73$ m/s^2.
B 4

#b61 1.2.10 r p1
V Een satelliet draait om de aarde (massa 5,97·10^24 kg) in een cirkelbaan met een straal van 7,0·10^6 m. Hoe groot is de baansnelheid?
= 7,5·10^3 m/s | sqrt(G*5.97e24[kg]/(7e6[m]))
x 5,7·10^7 m/s | 6.67384e-11*5.97e24/7e6 | De wortel is vergeten.
x 1,1·10^4 m/s | sqrt(2*6.67384e-11*5.97e24/7e6) | Dit is de ontsnappingssnelheid op die plaats. Die heeft een extra factor 2 onder de wortel.
U De gravitatiekracht is de middelpuntzoekende kracht: $G\frac{mM}{r^2}=\frac{mv^2}{r}$. Dus $v=\sqrt{\frac{GM}{r}}=7,5\cdot 10^{3}$ m/s.
B 4

#b62 1.2.10 i
V Satelliet A draait in een lage cirkelbaan en satelliet B in een hogere. Wat klopt?
= B heeft een kleinere snelheid en een langere omlooptijd
x B heeft een grotere snelheid en een kortere omlooptijd | Verder weg is de kracht kleiner. Daar past een kleinere snelheid bij.
x B heeft een grotere snelheid, maar een langere omlooptijd | De langere omlooptijd klopt, de grotere snelheid niet.
U $v=\sqrt{\frac{GM}{r}}$: een grotere straal geeft een kleinere snelheid. De weg is ook nog langer, dus de omlooptijd neemt toe.
B 4

#b63 1.2.10 i p2
V Een planeet heeft twee keer de massa en twee keer de straal van de aarde. Hoe groot is de valversnelling aan het oppervlak?
= de helft van die op aarde
x even groot als op aarde | De straal staat in het kwadraat en weegt dus zwaarder dan de massa.
x twee keer die op aarde | Hier is alleen de massa meegenomen.
x een kwart van die op aarde | Hier is alleen de straal meegenomen.
U $g=\frac{GM}{r^2}$: de teller wordt 2 keer en de noemer 4 keer zo groot. Samen de helft.
B 4

#b64 1.2.11 r
V Een kist van 40 kg staat op een vlakke vloer. De statische wrijvingscoëfficiënt is 0,50. Met welke horizontale kracht komt de kist net in beweging?
= 2,0·10^2 N | 0.5*40[kg]*g
x 3,9·10^2 N | 40*9.81 | Dit is de normaalkracht. De wrijvingscoëfficiënt is vergeten.
x 20 N | 0.5*40 | De valversnelling is vergeten.
x 7,8·10^2 N | 40*9.81/0.5 | Hier is door de wrijvingscoëfficiënt gedeeld.
U $F_{s,max}=\mu_sF_N=0,50\cdot 40\cdot 9,81=2,0\cdot 10^{2}$ N.
B 4

#b65 1.2.11 r
V Een doos glijdt met 6,0 m/s over een vlakke vloer. De kinetische wrijvingscoëfficiënt is 0,30. Na hoeveel meter ligt de doos stil?
= 6,1 m | (6[m/s])^2/(2*0.3*g)
x 12 m | 36/(0.3*9.81) | De factor 2 ontbreekt.
x 1,8 m | 36/19.62 | De wrijvingscoëfficiënt is vergeten.
x 2,0 m | 6/(0.3*9.81) | Dit getal is de tijd in seconden.
U De vertraging is $\mu_kg=2,94$ m/s^2. $x=\frac{v^2}{2a}=\frac{6,0^2}{2\cdot 2,94}=6,1$ m. De massa maakt niet uit.
B 4

#b66 1.2.11 i p3
V De maximale wrijvingskracht op een stilstaande kast is 200 N. Je duwt horizontaal met 100 N. Hoe groot is de wrijvingskracht?
= 100 N
x 200 N | Dit is de grootste waarde die mogelijk is. De wrijving wordt niet groter dan nodig.
x 0 N, want de kast beweegt niet | Dan zou je kracht niet worden opgeheven en ging de kast bewegen.
x 300 N | Dan zou de kast tegen je duw in gaan bewegen.
U De kast staat stil, dus de krachten zijn in evenwicht. De statische wrijving past zich aan tot het maximum.
B 4

#b67 1.2.11 r p2
V Een blok ligt op een plank. De statische wrijvingscoëfficiënt is 0,60. Bij welke hellingshoek begint het blok te glijden?
= 31° | atan(0.6)
x 37° | asin(0.6) | Hier is de inverse sinus gebruikt. De normaalkracht wordt op een helling ook kleiner.
x 53° | acos(0.6) | Hier is de inverse cosinus gebruikt.
x 27° | 0.6*45 | De hoek is niet evenredig met de coëfficiënt.
U Op de grens geldt $mg\sin\alpha=\mu_smg\cos\alpha$, dus $\tan\alpha=0,60$ en $\alpha=31°$.
B 4

#b68 1.2.11 i
V Een baksteen glijdt over tafel op zijn grote zijvlak. Je legt hem daarna op zijn kleine zijvlak, van hetzelfde materiaal. Wat gebeurt er volgens het model $F_k=\mu_kF_N$ met de wrijvingskracht?
= die blijft gelijk
x die wordt kleiner, want het contactoppervlak is kleiner | Het contactoppervlak komt niet in de formule voor.
x die wordt groter, want de druk is groter | De druk is groter, maar de normaalkracht blijft gelijk.
U De wrijving hangt af van de normaalkracht en de soort oppervlakken. Beide blijven gelijk.
B 4

#b69 1.2.11 r p1
V Je trekt een kist van 25 kg over een vlakke vloer met een kracht van 100 N, schuin omhoog onder 30° met de vloer. De kinetische wrijvingscoëfficiënt is 0,20. Hoe groot is de wrijvingskracht?
= 39 N | 0.2*(25[kg]*g-100[N]*sin(30))
x 49 N | 0.2*25*9.81 | Hier is de normaalkracht gelijk genomen aan de zwaartekracht. Je tilt de kist een beetje op.
x 59 N | 0.2*(25*9.81+50) | De verticale component is opgeteld. Dat klopt als je schuin naar beneden duwt.
x 32 N | 0.2*(25*9.81-100*cos(30)) | Hier is de horizontale component van de trekkracht afgetrokken. Je hebt de verticale nodig.
U $F_N=25\cdot 9,81-100\sin 30°=195$ N. $F_k=0,20\cdot 195=39$ N.
B 4

#b70 1.2.12 i
V Een auto rijdt met constante snelheid door een vlakke bocht. Welke kracht zorgt voor de middelpuntzoekende kracht?
= de zijwaartse wrijving van de weg
x de motorkracht | Die werkt langs de bewegingsrichting.
x de centrifugaalkracht op de auto | Die voel je alleen in het meedraaiende stelsel. Gezien vanaf de weg bestaat die niet.
x de normaalkracht van de weg | Die staat in een vlakke bocht recht omhoog.
U De middelpuntzoekende kracht is geen aparte kracht, maar de resultante. Bij gladheid is de wrijving te klein en ga je rechtdoor.
B 4

#b71 1.2.12 r
V Een vlakke bocht heeft een straal van 40 m. De statische wrijvingscoëfficiënt tussen banden en weg is 0,70. Hoe hard kan een auto maximaal door de bocht zonder te slippen?
= 17 m/s | sqrt(0.7*g*40[m])
x 20 m/s | sqrt(9.81*40) | De wrijvingscoëfficiënt is vergeten.
x 14 m/s | 0.7*sqrt(9.81*40) | De wrijvingscoëfficiënt hoort onder de wortel.
x 2,7·10^2 m/s | 0.7*9.81*40 | De wortel is vergeten.
U $\frac{mv^2}{r}=\mu mg$, dus $v=\sqrt{\mu gr}=\sqrt{0,70\cdot 9,81\cdot 40}=17$ m/s. De massa valt weg.
B 4

#b72 1.2.12 i
V Een karretje rijdt boven in een looping en drukt nog tegen de baan. Welke krachten leveren samen de middelpuntzoekende kracht?
= de zwaartekracht en de normaalkracht, allebei omlaag gericht
x de zwaartekracht omlaag min de normaalkracht omhoog | De baan zit boven het karretje en kan alleen omlaag duwen.
x alleen de normaalkracht | Op het hoogste punt wijst ook de zwaartekracht naar het middelpunt.
x alleen de zwaartekracht | Dat geldt precies bij de minimale snelheid, als de baan niet meer duwt.
U Het middelpunt ligt onder het karretje. Zowel $F_z$ als $F_n$ wijst die kant op: $F_z+F_n=\frac{mv^2}{r}$.
B 4

#b73 1.2.12 r p3
V Een looping heeft een straal van 5,0 m. Hoe groot moet de snelheid op het hoogste punt minimaal zijn om de baan te blijven volgen?
= 7,0 m/s | sqrt(g*5[m])
x 49 m/s | 9.81*5 | De wortel is vergeten.
x 9,9 m/s | sqrt(2*9.81*5) | Hier is energiebehoud over 5,0 m gebruikt. Het gaat hier om krachten op één punt.
U Op de grens is de normaalkracht nul: $mg=\frac{mv^2}{r}$. Dus $v=\sqrt{gr}=\sqrt{9,81\cdot 5,0}=7,0$ m/s.
B 4

#b74 1.2.12 r
V Een puck van 0,50 kg draait aan een touw met een straal van 0,80 m over een gladde, horizontale tafel. De snelheid is 4,0 m/s. Hoe groot is de spankracht?
= 10 N | 0.5[kg]*(4[m/s])^2/(0.8[m])
x 2,5 N | 0.5*4/0.8 | De snelheid is niet gekwadrateerd.
x 4,9 N | 0.5*9.81 | Dit is de zwaartekracht. Die wordt opgeheven door de tafel.
x 5,0 N | 0.5*0.5*16/0.8 | Hier is de factor ½ van de kinetische energie gebruikt.
U De spankracht is de enige horizontale kracht: $F=\frac{mv^2}{r}=\frac{0,50\cdot 4,0^2}{0,80}=10$ N.
B 4

#b75 1.2.12 i
V Je slingert een bal aan een touw horizontaal rond. Het touw breekt. Welke kant gaat de bal op, van bovenaf gezien?
= rechtdoor, langs de raaklijn aan de cirkel
x recht naar buiten, van het middelpunt af | Er werkt geen kracht naar buiten. De bal houdt de snelheid die hij had.
x verder in een steeds ruimere bocht | Zonder horizontale kracht verandert de richting niet meer.
U Zonder touw werkt er horizontaal geen kracht meer. Volgens de eerste wet gaat de bal rechtdoor.
B 4
`);
