// 3.1 Trillingen en golven. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#k01 3.1.1 r
V Bekijk het (u,t)-diagram van een trilling. Hoe groot is de frequentie?
G 0 0.8 0.1 / -4 4 1 / sin 3 0.4 / t (s) / u (cm)
= 2,5 Hz | 1/(0.4[s])
x 0,40 Hz | 0.4 | Dit getal is de periode in seconde. De frequentie is het omgekeerde.
x 5,0 Hz | 1/0.2 | Hier is de tijd tussen twee nuldoorgangen gebruikt. Dat is een halve periode.
U Eén volledige trilling duurt 0,40 s. $f=\frac{1}{T}=\frac{1}{0,40}=2,5$ Hz.
B 8

#k02 3.1.1 r
V Een blokje aan een veer trilt op en neer. De afstand tussen het hoogste en het laagste punt is 6,0 cm. Hoe groot is de amplitude?
= 3,0 cm | 6[cm]/2
x 6,0 cm | 6 | Dit is de afstand tussen de uiterste standen. De amplitude meet je vanaf de evenwichtsstand.
x 12 cm | 12 | Dit is de afstand die het blokje in één hele trilling aflegt.
U De amplitude is de grootste uitwijking vanaf de evenwichtsstand, dus de helft van 6,0 cm.
B 8

#k03 3.1.1 i
V Een trilling begint op t = 0 in de evenwichtsstand en gaat omhoog. Waar is het voorwerp als de fase 2,25 is?
= in het hoogste punt
x in het laagste punt | Dat hoort bij een gereduceerde fase van 0,75.
x in de evenwichtsstand, op weg omhoog | Dat hoort bij een gereduceerde fase van 0.
x in de evenwichtsstand, op weg omlaag | Dat hoort bij een gereduceerde fase van 0,5.
U Na 2 hele trillingen is het voorwerp terug bij het begin. Daarna doorloopt het nog een kwart trilling: naar het hoogste punt.
B 0

#k04 3.1.1 r p1
V Een trilling heeft een periode van 0,50 s. Hoe groot is het faseverschil tussen t = 0,10 s en t = 0,35 s?
= 0,50 | (0.35[s]-0.1[s])/(0.5[s])
x 0,25 | 0.25 | Dit getal is het tijdverschil in seconde. Je moet nog door de periode delen.
x 2,0 | 0.5/0.25 | De breuk is omgekeerd.
U $\Delta\varphi=\frac{\Delta t}{T}=\frac{0,25}{0,50}=0,50$. De twee momenten zijn in tegenfase.
B 0

#k05 3.1.2 r
V Een slinger is 1,0 m lang. Hoe groot is de slingertijd bij een kleine uitwijking?
= 2,0 s | 2*pi*sqrt(1[m]/g)
x 0,50 s | 1/(2*pi)*sqrt(9.81) | Dit getal is de frequentie in Hz.
x 0,32 s | sqrt(1/9.81) | De factor 2π is vergeten.
x 20 s | 2*pi*sqrt(9.81) | De breuk onder de wortel is omgekeerd.
U $T=2\pi\sqrt{\frac{l}{g}}=2\pi\sqrt{\frac{1,0}{9,81}}=2,0$ s.
B 8

#k06 3.1.2 i
V Je neemt een slinger mee naar de maan. Daar is de valversnelling ongeveer 6 keer zo klein. Wat gebeurt er met de slingertijd?
= die wordt ongeveer 2,4 keer zo lang
x die wordt ongeveer 6 keer zo lang | De valversnelling staat onder een wortel.
x die wordt ongeveer 2,4 keer zo kort | Een kleinere valversnelling geeft een kleinere terugdrijvende kracht, dus een tragere slinger.
x die blijft gelijk | Dat geldt voor een massa aan een veer, niet voor een slinger.
U $T=2\pi\sqrt{\frac{l}{g}}$. Een 6 keer zo kleine $g$ maakt $T$ $\sqrt{6}\approx 2,4$ keer zo groot.
B 8

#k07 3.1.2 r
V Hoe lang moet een slinger zijn voor een slingertijd van 1,0 s?
= 0,25 m | g*(1[s])^2/(4*pi^2)
x 1,6 m | 9.81/(2*pi) | De factor 2π is niet gekwadrateerd.
x 9,8 m | 9.81 | De factor 4π² is vergeten.
U $l=\frac{gT^2}{4\pi^2}=\frac{9,81\cdot 1,0^2}{4\pi^2}=0,25$ m.
B 8

#k08 3.1.2 i p2
V Een slinger beweegt met een kleine uitwijking. Welke verandering maakt de slingertijd 2 keer zo groot?
= de slinger 4 keer zo lang maken
x de slinger 2 keer zo lang maken | Door de wortel wordt de slingertijd dan maar 1,4 keer zo groot.
x de massa 4 keer zo groot maken | De massa heeft geen invloed op de slingertijd.
x de uitwijking 2 keer zo groot maken, maar nog steeds klein | Bij kleine uitwijkingen hangt de slingertijd daar vrijwel niet van af.
U $T$ is evenredig met $\sqrt{l}$, en $\sqrt{4}=2$.
B 8

#k09 3.1.3 r
V Een blokje van 0,20 kg trilt aan een veer met een veerconstante van 50 N/m. Hoe groot is de trillingstijd?
= 0,40 s | 2*pi*sqrt(0.2[kg]/(50[N/m]))
x 99 s | 2*pi*sqrt(250) | De breuk onder de wortel is omgekeerd.
x 0,063 s | sqrt(0.004) | De factor 2π is vergeten.
x 2,5 s | 1/(2*pi*sqrt(0.004)) | Dit getal is de frequentie in Hz.
U $T=2\pi\sqrt{\frac{m}{k}}=2\pi\sqrt{\frac{0,20}{50}}=0,40$ s.
B 8

#k10 3.1.3 i
V Je hangt aan een lichte veer een 4 keer zo grote massa. Wat gebeurt er met de frequentie van de trilling?
= die wordt 2 keer zo klein
x die wordt 4 keer zo klein | De massa staat onder een wortel.
x die wordt 2 keer zo groot | De trillingstijd wordt 2 keer zo groot, de frequentie juist kleiner.
x die blijft gelijk | Dat geldt voor een slinger. Bij een veer telt de massa wel mee.
U $f=\frac{1}{2\pi}\sqrt{\frac{k}{m}}$. Vier keer zoveel massa halveert de frequentie.
B 8

#k11 3.1.3 r
V Je hangt een blokje aan een veer. De veer rekt 10 cm uit en het blokje hangt stil. Hoe groot is de trillingstijd als je het blokje iets omlaag trekt en loslaat?
= 0,63 s | 2*pi*sqrt(10[cm]/g)
x 1,6 s | 1/(2*pi*sqrt(0.1/9.81)) | Dit getal is de frequentie in Hz.
x 0,10 s | sqrt(0.1/9.81) | De factor 2π is vergeten.
x 6,3 s | 2*pi*sqrt(10/9.81) | De uitrekking is niet omgerekend naar meter.
U In rust geldt $k\Delta l=mg$, dus $\frac{m}{k}=\frac{\Delta l}{g}$. $T=2\pi\sqrt{\frac{0,10}{9,81}}=0,63$ s. De massa hoef je niet te weten.
B 8

#k12 3.1.3 i p3
V Een blokje trilt verticaal aan een veer. Je herhaalt de proef op de maan. Wat gebeurt er met de trillingstijd?
= die blijft gelijk
x die wordt groter, want de zwaartekracht is kleiner | Dat geldt voor een slinger. Bij een veer hangt de tijd alleen af van massa en veerconstante.
x die wordt kleiner, want het blokje weegt minder | De massa van het blokje is niet veranderd.
U De zwaartekracht verschuift alleen de evenwichtsstand. $T=2\pi\sqrt{\frac{m}{k}}$ bevat geen $g$.
B 8

#k13 3.1.4 r
V Voor een trilling geldt $u=0,050\sin(20t)$, met u in meter en t in seconde. Hoe groot is de maximale snelheid?
= 1,0 m/s | 0.05[m]*20[rad/s]
x 20 m/s | 0.05*400 | Dit getal is de maximale versnelling in m/s^2.
x 0,050 m/s | 0.05 | Dit getal is de amplitude in meter.
x 0,0025 m/s | 0.05/20 | Hier is door de hoekfrequentie gedeeld in plaats van vermenigvuldigd.
U $v_{max}=\omega r=20\cdot 0,050=1,0$ m/s.
B 8

#k14 3.1.4 i
V Een voorwerp voert een harmonische trilling uit. Wat geldt op het moment dat het door de evenwichtsstand gaat?
= de snelheid is maximaal en de versnelling is nul
x de snelheid is nul en de versnelling is maximaal | Dat geldt in de uiterste standen.
x de snelheid en de versnelling zijn allebei maximaal | De versnelling is evenredig met de uitwijking, en die is hier nul.
x de snelheid en de versnelling zijn allebei nul | Dan zou het voorwerp daar stil blijven.
U In het (u,t)-diagram is de helling bij u = 0 het grootst. De kracht en dus de versnelling zijn daar nul.
B 8

#k15 3.1.4 r
V Een voorwerp trilt harmonisch met een amplitude van 4,0 cm en een frequentie van 5,0 Hz. Hoe groot is de maximale versnelling?
= 39 m/s^2 | (2*pi*5[Hz])^2*4[cm]
x 1,3 m/s^2 | 2*pi*5*0.04 | Dit getal is de maximale snelheid in m/s.
x 1,0 m/s^2 | 25*0.04 | Hier is de frequentie als hoekfrequentie gebruikt.
x 6,3 m/s^2 | 2*pi*25*0.04 | De factor 2π is niet gekwadrateerd.
U $a_{max}=\omega^2r=(2\pi\cdot 5,0)^2\cdot 0,040=39$ m/s^2.
B 8

#k16 3.1.4 k
V Voor een trilling geldt $u=r\sin(\omega t)$. Welke formule geeft de versnelling?
= $a=-\omega^2r\sin(\omega t)$
x $a=\omega^2r\sin(\omega t)$ | Het minteken ontbreekt. De versnelling wijst altijd naar de evenwichtsstand.
x $a=\omega r\cos(\omega t)$ | Dit is de snelheid.
x $a=-\omega r\sin(\omega t)$ | Bij twee keer afleiden komt de factor ω twee keer naar voren.
U De versnelling is de tweede afgeleide van de uitwijking.
B 8

#k17 3.1.4 r p1
V Voor een trilling geldt $u=0,10\sin(5,0\pi t)$, met u in meter en t in seconde. Hoe groot is de uitwijking op t = 0,050 s?
= 0,071 m | 0.1[m]*sin(180*5*0.05)
x 0,0014 m | 0.1*sin(5*pi*0.05) | De rekenmachine stond op graden. De hoek ωt is in radialen.
x 0,10 m | 0.1 | Dit is de amplitude. Die wordt pas op t = 0,10 s bereikt.
x 0,079 m | 0.1*5*pi*0.05 | De sinus is vergeten.
U $\omega t=5,0\pi\cdot 0,050=0,25\pi$ rad. $u=0,10\cdot\sin(0,25\pi)=0,071$ m.
B 8

#k18 3.1.5 i
V Wanneer is een trilling harmonisch?
= als de resulterende kracht evenredig is met de uitwijking en naar de evenwichtsstand wijst
x als de resulterende kracht steeds even groot is en naar de evenwichtsstand wijst | Dan is de versnelling constant en bestaat de grafiek uit stukken parabool.
x als de resulterende kracht evenredig is met de snelheid en de beweging tegenwerkt | Dat beschrijft demping. Zo'n kracht laat een voorwerp niet trillen.
U $F=-ku$. Het minteken zegt dat de kracht tegengesteld is aan de uitwijking.
B 8

#k19 3.1.5 r
V Een voorwerp van 0,40 kg trilt harmonisch met 2,0 Hz. Hoe groot is de resulterende kracht bij een uitwijking van 5,0 cm?
= 3,2 N | 0.4[kg]*(2*pi*2[Hz])^2*5[cm]
x 0,25 N | 0.4*4*pi*0.05 | De hoekfrequentie is niet gekwadrateerd.
x 0,080 N | 0.4*4*0.05 | Hier is de frequentie als hoekfrequentie gebruikt.
x 3,2·10^2 N | 0.4*(4*pi)^2*5 | De uitwijking is niet omgerekend naar meter.
U $F=m\omega^2u=0,40\cdot(2\pi\cdot 2,0)^2\cdot 0,050=3,2$ N, naar de evenwichtsstand.
B 8

#k20 3.1.5 i
V Welke beweging is een harmonische trilling, als je wrijving verwaarloost?
= een blokje dat aan een veer op en neer gaat, met een uitwijking binnen het gebied waar de wet van Hooke geldt
x een bal die steeds op de grond stuitert | Tussen twee botsingen is de kracht constant, niet evenredig met een uitwijking.
x een slinger die je vanaf 80° loslaat | Bij grote hoeken is de kracht niet meer evenredig met de uitwijking.
U Bij een veer geldt $F=-ku$. Een slinger is alleen bij kleine hoeken bij benadering harmonisch.
B 8

#k21 3.1.5 i p2
V Een blokje trilt verticaal aan een veer. Wat geldt voor de krachten op het blokje in het laagste punt?
= de veerkracht is groter dan de zwaartekracht
x de veerkracht is gelijk aan de zwaartekracht | Dat geldt in de evenwichtsstand.
x de veerkracht is kleiner dan de zwaartekracht | Dan zou het blokje nog verder naar beneden versnellen.
x de veerkracht is nul, want het blokje staat even stil | De snelheid is nul, maar de veer is hier juist het verst uitgerekt.
U De resulterende kracht wijst naar de evenwichtsstand, dus omhoog. Daarvoor moet de veerkracht de grootste zijn.
B 8

#k22 3.1.6 r
V Een blokje trilt horizontaal zonder wrijving aan een veer met een veerconstante van 200 N/m. De amplitude is 0,10 m. Hoe groot is de totale trillingsenergie?
= 1,0 J | 0.5*200[N/m]*(0.1[m])^2
x 2,0 J | 200*0.01 | De factor ½ is vergeten.
x 10 J | 0.5*200*0.1 | De amplitude is niet gekwadrateerd.
U $E=\frac{1}{2}kr^2=\frac{1}{2}\cdot 200\cdot 0,10^2=1,0$ J.
B 0

#k23 3.1.6 i
V Je maakt de amplitude van een massa-veersysteem 2 keer zo groot. Wat gebeurt er met de trillingsenergie en met de trillingstijd?
= de energie wordt 4 keer zo groot, de trillingstijd blijft gelijk
x de energie wordt 2 keer zo groot, de trillingstijd blijft gelijk | De amplitude staat in het kwadraat.
x de energie en de trillingstijd worden allebei 2 keer zo groot | De trillingstijd hangt alleen af van massa en veerconstante.
x de energie wordt 4 keer zo groot, de trillingstijd wordt 2 keer zo groot | Het blokje legt meer afstand af, maar gaat ook sneller.
U $E=\frac{1}{2}kr^2$ en $T=2\pi\sqrt{\frac{m}{k}}$.
B 8

#k24 3.1.6 r
V Een massa-veersysteem trilt horizontaal zonder wrijving. Welk deel van de trillingsenergie is kinetische energie op het moment dat de uitwijking de helft van de amplitude is?
= 75% | 1-0.5^2
x 50% | 50 | De veerenergie hangt af van het kwadraat van de uitwijking.
x 25% | 25 | Dit is het deel dat veerenergie is.
x 87% | 100*sqrt(0.75) | Dit is de snelheid als deel van de maximale snelheid.
U Veerenergie: $\left(\frac{1}{2}\right)^2=\frac{1}{4}$ van het totaal. De rest, driekwart, is kinetisch.
B 0

#k25 3.1.6 r p3
V Een blokje van 0,50 kg trilt horizontaal zonder wrijving aan een veer met een veerconstante van 50 N/m. De amplitude is 0,20 m. Hoe groot is de maximale snelheid?
= 2,0 m/s | 0.2[m]*sqrt(50[N/m]/(0.5[kg]))
x 20 m/s | 0.2*100 | De wortel is vergeten.
x 0,020 m/s | 0.2*sqrt(0.01) | De breuk onder de wortel is omgekeerd.
x 1,4 m/s | sqrt(0.5*50*0.04/0.5) | De factor ½ is maar aan één kant gebruikt.
U $\frac{1}{2}mv^2=\frac{1}{2}kr^2$, dus $v=r\sqrt{\frac{k}{m}}=0,20\cdot\sqrt{100}=2,0$ m/s.
B 8

#k26 3.1.7 k
V Wat is een longitudinale golf?
= een golf waarbij de deeltjes trillen langs de voortplantingsrichting
x een golf waarbij de deeltjes trillen loodrecht op de voortplantingsrichting | Dat is een transversale golf.
x een golf waarbij de deeltjes met de golf meereizen | In een golf verplaatst energie zich, de stof niet.
U Geluid in lucht is longitudinaal: er lopen verdichtingen en verdunningen door de lucht.
B 0

#k27 3.1.7 r
V Een golf heeft een snelheid van 12 m/s en een frequentie van 4,0 Hz. Hoe groot is de golflengte?
= 3,0 m | 12[m/s]/(4[Hz])
x 48 m | 48 | Hier is vermenigvuldigd in plaats van gedeeld.
x 0,33 m | 4/12 | De breuk is omgekeerd.
U $\lambda=\frac{v}{f}=\frac{12}{4,0}=3,0$ m.
B 11

#k28 3.1.7 i
V Geluid gaat van lucht over in water. In water is de geluidssnelheid groter. Wat gebeurt er met de frequentie en de golflengte?
= de frequentie blijft gelijk, de golflengte wordt groter
x de frequentie wordt groter, de golflengte blijft gelijk | De bron bepaalt de frequentie. Die verandert niet aan een grensvlak.
x de frequentie blijft gelijk, de golflengte wordt kleiner | Bij gelijke frequentie hoort bij een grotere snelheid een grotere golflengte.
U Per seconde komen er evenveel golven aan als er weggaan. Met $v=\lambda f$ groeit de golflengte mee met de snelheid.
B 11

#k29 3.1.7 i p1
V Door een gespannen horizontaal touw loopt een transversale golf naar rechts. Hoe beweegt een stukje touw?
= het gaat op en neer en komt niet met de golf mee
x het schuift met de golf mee naar rechts | Alleen de vorm en de energie verplaatsen zich.
x het gaat heen en weer in de richting van het touw | Dat hoort bij een longitudinale golf.
x het schuift naar rechts en gaat tegelijk op en neer | Het stukje blijft gemiddeld op zijn plaats.
U Bij een golf geven deeltjes de trilling aan elkaar door. Er is geen transport van stof.
B 0

#k30 3.1.8 r
V Bekijk het (u,x)-diagram van een lopende golf op één moment. De golfsnelheid is 10 m/s. Hoe groot is de frequentie?
G 0 8 1 / -3 3 1 / sin 2 4 / x (m) / u (cm)
= 2,5 Hz | 10[m/s]/(4[m])
x 40 Hz | 40 | Hier is vermenigvuldigd in plaats van gedeeld.
x 0,25 Hz | 1/4 | Hier is de golflengte als periode gebruikt. Op de horizontale as staat een afstand.
x 5,0 Hz | 10/2 | Hier is een halve golflengte afgelezen.
U Golflengte: 4,0 m. $f=\frac{v}{\lambda}=\frac{10}{4,0}=2,5$ Hz.
B 11

#k31 3.1.8 i
V Voor een lopende golf geldt $u=0,02\sin\left(2\pi\left(5t-\frac{x}{3}\right)\right)$, met u en x in meter en t in seconde. Wat klopt?
= de frequentie is 5 Hz en de golflengte is 3 m
x de frequentie is 0,2 Hz en de golflengte is 3 m | 0,2 s is de periode. De factor voor t is de frequentie.
x de frequentie is 5 Hz en de golflengte is 0,33 m | x wordt gedeeld door de golflengte, dus staat 3 voor de golflengte.
x de frequentie is 10π Hz en de golflengte is 3 m | 10π rad/s is de hoekfrequentie.
U De vorm is $u=r\sin\left(2\pi\left(\frac{t}{T}-\frac{x}{\lambda}\right)\right)$. Deze golf loopt in de positieve x-richting met 15 m/s.
B 0

#k32 3.1.8 k
V Wat lees je af als je in een (u,x)-diagram van een golf de afstand tussen twee toppen naast elkaar meet?
= de golflengte
x de periode | Die lees je af in een (u,t)-diagram.
x de amplitude | Die lees je verticaal af, vanaf de evenwichtsstand.
x de golfsnelheid | Daarvoor heb je ook de frequentie of de periode nodig.
U Een (u,x)-diagram is een foto van de hele golf op één moment. Een (u,t)-diagram volgt één punt in de tijd.
B 0

#k33 3.1.8 r p2
V Een golf loopt met 3,0 m/s langs een touw. De periode is 2,0 s. Hoe groot is het faseverschil tussen twee punten op 1,5 m van elkaar?
= 0,25 | 1.5[m]/(3[m/s]*2[s])
x 0,50 | 0.5 | Dit getal is het tijdverschil in seconde. Je moet nog door de periode delen.
x 0,75 | 1.5/2 | Hier is de afstand door de periode gedeeld.
x 4,0 | 6/1.5 | De breuk is omgekeerd.
U $\lambda=vT=6,0$ m. $\Delta\varphi=\frac{\Delta x}{\lambda}=\frac{1,5}{6,0}=0,25$.
B 11

#k34 3.1.9 k
V Wat zegt het beginsel van Huygens?
= elk punt van een golffront is een bron van nieuwe golfjes, die samen het volgende golffront vormen
x elke golf plant zich in alle stoffen even snel voort | De snelheid hangt van de stof af.
x elke golf bestaat uit deeltjes die rechtuit bewegen | Dat past bij het deeltjesmodel van Newton voor licht.
U Het nieuwe golffront raakt aan alle elementaire golven. Zo verklaar je terugkaatsing, breking en buiging.
B 0

#k35 3.1.9 i
V Vlakke watergolven komen bij een muur met een opening die veel smaller is dan de golflengte. Welke vorm hebben de golven achter de opening?
= vrijwel halve cirkels
x vlakke golven met de breedte van de opening | Dat zie je bij benadering als de opening veel breder is dan de golflengte.
x vlakke golven over de hele breedte achter de muur | De muur houdt de rest van het golffront tegen.
U De smalle opening werkt als één puntbron van elementaire golven. Die breiden zich achter de muur naar alle kanten uit.
B 0

#k36 3.1.9 i
V Een vlak golffront loopt schuin een gebied in waar de golfsnelheid kleiner is. Hoe verklaart Huygens dat de golf van richting verandert?
= het deel dat het eerst aankomt, loopt daarna langzamer, zodat het front draait
x de frequentie wordt lager, zodat het front draait | De frequentie blijft gelijk aan die van de bron.
x het deel dat het eerst aankomt, loopt daarna sneller, zodat het front draait | De elementaire golven leggen in dit gebied per seconde juist minder afstand af.
U De golf buigt naar de normaal toe en de golflengte wordt kleiner. Vergelijk het met een kar die met één wiel in het zand komt.
B 0

#k37 3.1.10 i
V Over een touw loopt een puls omhoog naar een uiteinde dat vastzit aan een muur. Hoe komt de puls terug?
= als een puls omlaag
x als een puls omhoog | Dat gebeurt bij een los uiteinde.
x de puls komt niet terug, want de muur neemt hem op | Een stevige muur beweegt niet mee en neemt vrijwel geen energie op.
U Het uiteinde kan niet bewegen. De teruggekaatste puls moet de aankomende daar precies opheffen en is dus omgekeerd.
B 0

#k38 3.1.10 i
V Een touw hangt met een lichte ring om een gladde verticale paal, zodat het uiteinde vrij op en neer kan. Een puls omhoog komt aan. Wat gebeurt er?
= de puls kaatst rechtop terug, en het uiteinde gaat even 2 keer zo ver omhoog als de puls hoog is
x de puls kaatst omgekeerd terug en het uiteinde blijft op zijn plaats | Dat gebeurt bij een vast uiteinde.
x de puls verdwijnt, want het uiteinde beweegt mee | De energie kan niet weg en komt terug met de puls.
U Bij een los uiteinde is er geen fasesprong. De heengaande en teruggaande puls versterken elkaar daar.
B 0

#k39 3.1.10 r
V Je klapt in je handen voor een hoge rotswand. Na 1,4 s hoor je de echo. De geluidssnelheid is 343 m/s. Hoe ver is de wand?
= 2,4·10^2 m | 343[m/s]*1.4[s]/2
x 4,8·10^2 m | 343*1.4 | Dit is de afstand heen en terug.
x 1,2·10^2 m | 343*1.4/4 | Hier is twee keer gehalveerd.
U $s=\frac{vt}{2}=\frac{343\cdot 1,4}{2}=2,4\cdot 10^{2}$ m.
B 0

#k40 3.1.11 i
V Golven gaan door een opening. In welke situatie is de buiging het sterkst?
= als de opening ongeveer even groot is als de golflengte of kleiner
x als de opening veel groter is dan de golflengte | Dan gaan de golven vrijwel rechtdoor, met een duidelijke schaduw.
x de buiging is bij elke opening even sterk | De verhouding tussen golflengte en opening bepaalt de buiging.
U Grote golflengte of kleine opening: veel buiging.
B 0

#k41 3.1.11 i
V Je staat in de gang naast een open deur. Je hoort iemand in de kamer praten, maar je ziet die persoon niet. Er zijn geen spiegelende wanden. Wat is de belangrijkste reden?
= de golflengte van spraak is vergelijkbaar met de deurbreedte, die van licht is veel kleiner
x geluid gaat sneller door een opening dan licht | Licht gaat veel sneller. De snelheid bepaalt de buiging niet.
x licht kan niet buigen, geluid wel | Licht buigt ook, maar dat merk je pas bij heel kleine openingen.
U Geluid van 340 Hz heeft een golflengte van ongeveer 1 m. Zichtbaar licht zit rond 0,5 μm en buigt bij een deur onmerkbaar.
B 0

#k42 3.1.11 r
V Een opening is 0,70 m breed. De geluidssnelheid is 343 m/s. Bij welke frequentie is de golflengte precies gelijk aan de breedte van de opening?
= 4,9·10^2 Hz | 343[m/s]/(0.7[m])
x 2,4·10^2 Hz | 343*0.7 | Hier is vermenigvuldigd in plaats van gedeeld.
x 2,0·10^-3 Hz | 0.7/343 | De breuk is omgekeerd.
U $f=\frac{v}{\lambda}=\frac{343}{0,70}=4,9\cdot 10^{2}$ Hz. Lagere tonen buigen sterker om de rand dan hogere.
B 11

#k43 3.1.12 i
V Twee pulsen op een touw komen elkaar tegen. De ene is 3 cm omhoog, de andere 2 cm omlaag. Hoe groot is de uitwijking als de toppen precies samenvallen?
= 1 cm omhoog
x 5 cm omhoog | De pulsen hebben een tegengestelde richting. Je moet ze met teken optellen.
x 1 cm omlaag | De puls omhoog is de grootste.
x 3 cm omhoog | De kleinste puls verdwijnt niet, maar telt mee.
U Superpositie: $3+(-2)=1$ cm.
B 0

#k44 3.1.12 i
V Twee verschillende pulsen lopen over een touw naar elkaar toe. Wat gebeurt er nadat ze elkaar zijn gepasseerd?
= elke puls gaat verder met zijn oude vorm en snelheid
x de pulsen kaatsen op elkaar terug | Golven botsen niet zoals ballen. Ze lopen door elkaar heen.
x er blijft één puls over met de som van de uitwijkingen | De som geldt alleen tijdens het overlappen.
U Bij superpositie beïnvloeden golven elkaar niet blijvend. Daarom kun je in een volle kamer toch één stem volgen.
B 0

#k45 3.1.12 i
V Twee even grote, tegengestelde pulsen lopen over een touw naar elkaar toe. Op één moment is het touw helemaal recht. Waar is de energie van de pulsen dan?
= in de beweging van het touw, want de stukjes touw hebben op dat moment snelheid
x de energie is verdwenen, want de pulsen heffen elkaar op | De uitwijkingen heffen elkaar op, de energie niet. Even later lopen de pulsen gewoon verder.
x in de muren waaraan het touw vastzit | De pulsen zijn daar nog niet.
U Uitwijking nul betekent niet snelheid nul. Vergelijk het met een slinger in de evenwichtsstand.
B 0

#k46 3.1.12 r p2
V Twee golven met dezelfde frequentie komen in een punt samen. De amplitudes zijn 3,0 cm en 4,0 cm en het faseverschil is 0,25. Hoe groot is de amplitude van de resulterende trilling?
= 5,0 cm | sqrt((3[cm])^2+(4[cm])^2)
x 7,0 cm | 7 | Dat geldt bij faseverschil 0.
x 1,0 cm | 1 | Dat geldt bij faseverschil 0,5.
x 3,5 cm | 3.5 | Dit is het gemiddelde van de amplitudes.
U Bij een kwart periode verschil is de ene trilling een sinus en de andere een cosinus. Dan geldt $r=\sqrt{3,0^2+4,0^2}=5,0$ cm.
B 0

#k47 3.1.13 r
V Twee luidsprekers trillen in fase. Je staat op 3,0 m van de ene en op 3,5 m van de andere. De geluidssnelheid is 343 m/s. Wat is de laagste frequentie waarbij er uitdoving is?
= 3,4·10^2 Hz | 343[m/s]/(2*(3.5[m]-3[m]))
x 6,9·10^2 Hz | 343/0.5 | Dan is het weglengteverschil één hele golflengte. Dat geeft versterking.
x 1,7·10^2 Hz | 343/2 | Dan is het weglengteverschil een kwart golflengte.
U Uitdoving bij $\frac{1}{2}\lambda=0,50$ m, dus $\lambda=1,0$ m. $f=\frac{343}{1,0}=3,4\cdot 10^{2}$ Hz.
B 11

#k48 3.1.13 k
V Twee bronnen trillen in fase en geven golven met golflengte λ. Bij welk weglengteverschil is er maximale versterking?
= een heel aantal keer λ
x een heel aantal keer λ, plus een halve λ | Dan komt een top steeds samen met een dal: uitdoving.
x elk veelvoud van een halve λ | Bij de oneven veelvouden van een halve λ is er juist uitdoving.
U Bij 0, 1, 2, … golflengten verschil komen de golven weer in fase aan.
B 0

#k49 3.1.13 i
V Een koptelefoon met actieve ruisonderdrukking maakt zelf geluid. Hoe wordt het bij je oor stiller?
= het gemaakte geluid is in tegenfase met het lawaai, zodat de drukverschillen elkaar grotendeels opheffen
x het gemaakte geluid is in fase met het lawaai, zodat je het verschil niet hoort | In fase versterken de golven elkaar.
x het gemaakte geluid heeft een veel hogere frequentie en verdringt het lawaai | Golven met een andere frequentie doven elkaar niet blijvend uit.
U Dit is destructieve interferentie. Het werkt het best bij gelijkmatig, laag geluid zoals van een vliegtuigmotor.
B 0

#k50 3.1.13 i p3
V Twee bronnen trillen in fase. De golflengte is 4,0 m. Een punt ligt 6,0 m verder van de ene bron dan van de andere. Wat neem je in dat punt waar?
= uitdoving, want het weglengteverschil is 1,5 golflengte
x versterking, want het weglengteverschil is groter dan de golflengte | Het gaat erom of het een heel aantal golflengten is.
x versterking, want 6,0 m is 3 keer een halve golflengte | Een oneven aantal halve golflengten geeft juist uitdoving.
U $\frac{6,0}{4,0}=1,5$. De golven komen in tegenfase aan. De uitdoving is volledig als de amplitudes gelijk zijn.
B 0

#k51 3.1.14 r d0
V Twee stemvorken geven tonen van 440 Hz en 443 Hz. Welke zwevingsfrequentie hoor je?
= 3 Hz | 443[Hz]-440[Hz]
x 883 Hz | 883 | De frequenties zijn opgeteld in plaats van afgetrokken.
x 6 Hz | 6 | Het verschil hoeft niet verdubbeld te worden. Je hoort het geluid 3 keer per seconde aanzwellen.
U $f=|443-440|=3$ Hz. De toon die je hoort, ligt er ongeveer tussenin.
B 0

#k52 3.1.14 i
V Een snaar geeft samen met een stemvork van 440 Hz 4 zwevingen per seconde. Je spant de snaar een klein beetje strakker en het worden er minder. Welke frequentie had de snaar eerst?
= 436 Hz
x 444 Hz | Strakker spannen verhoogt de toon. Dan zou het verschil juist groter worden.
x 440 Hz | Dan zou er geen zweving zijn.
x dat kun je hieruit niet weten | Zonder de tweede proef zijn 436 en 444 Hz mogelijk. De tweede proef beslist.
U De snaar gaat omhoog en komt dichter bij 440 Hz. Hij zat er dus onder.
B 0

#k53 3.1.14 i
V Wanneer hoor je een langzame zweving?
= als twee tonen tegelijk klinken met frequenties die bijna gelijk zijn
x als twee tonen tegelijk klinken met precies dezelfde frequentie | Dan blijft het faseverschil gelijk en verandert de sterkte niet.
x als twee tonen tegelijk klinken die een octaaf verschillen | Het verschil in frequentie is dan veel te groot voor een langzame zweving.
U Het faseverschil loopt langzaam op. De tonen versterken en verzwakken elkaar om en om.
B 0

#k54 3.1.15 r
V Een gitaarsnaar met een trillende lengte van 0,65 m heeft een grondtoon van 330 Hz. Hoe groot is de golfsnelheid in de snaar?
= 4,3·10^2 m/s | 2*0.65[m]*330[Hz]
x 2,1·10^2 m/s | 0.65*330 | Hier is de snaarlengte als golflengte gebruikt. In de grondtoon past een halve golflengte.
x 5,1·10^2 m/s | 330/0.65 | Hier is gedeeld in plaats van vermenigvuldigd.
U $\lambda=2L=1,30$ m. $v=\lambda f=1,30\cdot 330=4,3\cdot 10^{2}$ m/s.
B 12

#k55 3.1.15 i
V Je maakt de spankracht in een snaar 4 keer zo groot. De lengte en de massa blijven gelijk. Wat gebeurt er met de grondfrequentie?
= die wordt 2 keer zo groot
x die wordt 4 keer zo groot | De spankracht staat onder een wortel.
x die wordt 2 keer zo klein | Een strakkere snaar geeft een hogere toon.
x die wordt 16 keer zo groot | De spankracht staat onder een wortel, niet in het kwadraat.
U $v=\sqrt{\frac{F_sl}{m}}$ verdubbelt. Met $f=\frac{v}{2L}$ verdubbelt ook de frequentie.
B 11

#k56 3.1.15 r
V Een snaar van 0,60 m heeft een massa van 1,5 g. De spankracht is 90 N. Hoe groot is de golfsnelheid in de snaar?
= 1,9·10^2 m/s | sqrt(90[N]*0.6[m]/(1.5[g]))
x 6,0 m/s | sqrt(90*0.6/1.5) | De massa is niet omgerekend naar kilogram.
x 3,6·10^4 m/s | 90*0.6/0.0015 | De wortel is vergeten.
x 2,4·10^2 m/s | sqrt(90/0.0015) | De lengte is vergeten. In de formule telt de massa per lengte.
U $v=\sqrt{\frac{F_sl}{m}}=\sqrt{\frac{90\cdot 0,60}{1,5\cdot 10^{-3}}}=1,9\cdot 10^{2}$ m/s.
B 11

#k57 3.1.15 i p1
V Een snaar die aan beide kanten vastzit, trilt in de tweede boventoon (n = 3). Hoeveel buiken en knopen zijn er, als je de uiteinden meetelt?
= 3 buiken en 4 knopen
x 2 buiken en 3 knopen | Dat is de eerste boventoon (n = 2).
x 3 buiken en 2 knopen | Hier zijn de knopen aan de uiteinden vergeten.
x 4 buiken en 3 knopen | Aan de vaste uiteinden zitten knopen, geen buiken. Er is dus één knoop meer.
U Er passen n = 3 halve golven op de snaar. Elke halve golf heeft één buik.
B 12

#k58 3.1.16 i
V Een buis is aan beide kanten open. Je sluit één kant af. Wat gebeurt er met de frequentie van de grondtoon?
= die wordt 2 keer zo klein
x die wordt 2 keer zo groot | In de half gesloten buis past een langere golf, dus is de toon lager.
x die blijft gelijk, want de lengte blijft gelijk | De lengte is gelijk, maar er past nu een kwart golflengte in plaats van een halve.
U Open: $L=\frac{1}{2}\lambda$. Half gesloten: $L=\frac{1}{4}\lambda$. De golflengte verdubbelt, dus halveert de frequentie: een octaaf lager.
B 12

#k59 3.1.16 r
V Een buis van 0,34 m is aan beide kanten open. De geluidssnelheid is 343 m/s. Hoe groot is de frequentie van de eerste boventoon?
= 1,0·10^3 Hz | 2*343[m/s]/(2*0.34[m])
x 5,0·10^2 Hz | 343/0.68 | Dit is de grondtoon.
x 7,6·10^2 Hz | 3*343/1.36 | Dit is de eerste boventoon van een buis met één open kant.
x 1,5·10^3 Hz | 3*343/0.68 | Dit is de tweede boventoon.
U $f_2=2\cdot\frac{v}{2L}=\frac{343}{0,34}=1,0\cdot 10^{3}$ Hz.
B 12

#k60 3.1.16 i
V Je blaast over de hals van een fles en hoort een toon. Je doet er water bij en blaast weer. Wat hoor je?
= een hogere toon, want de trillende luchtruimte is kleiner
x een lagere toon, want de fles is zwaarder | De lucht in de fles trilt, niet vooral het glas.
x dezelfde toon, want de geluidssnelheid in lucht is gelijk | De snelheid is gelijk, maar de ruimte voor de lucht is kleiner.
U Hoe korter de luchtkolom, hoe kleiner de golflengte en hoe hoger de toon.
B 13

#k61 3.1.16 r p3
V Een buis met één gesloten kant heeft een grondtoon van 256 Hz. De geluidssnelheid is 343 m/s. Hoe lang is de buis? Rond af op twee cijfers.
= 0,33 m | 343[m/s]/(4*256[Hz])
x 0,67 m | 343/512 | Dit geldt voor een buis met twee open kanten.
x 1,3 m | 343/256 | Dit is de hele golflengte. In de buis past een kwart ervan.
U $f_1=\frac{v}{4L}$, dus $L=\frac{343}{4\cdot 256}=0,33$ m.
B 13
`);
