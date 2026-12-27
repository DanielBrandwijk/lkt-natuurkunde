// 1.1 Bewegingen. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#a01 1.1.1 r
V Je fietst 12 km in 40 minuten. Hoe groot is je gemiddelde snelheid?
= 18 km/h | 12[km]/(40[min])
x 0,30 km/h | 12/40 | Hier is 12 door 40 gedeeld. Dat is de snelheid in km per minuut.
x 8,0 km/h | 12*40/60 | Hier is de afstand met de tijd vermenigvuldigd in plaats van gedeeld.
x 5,0 km/h | 12000/2400 | Dit getal klopt in m/s, niet in km/h.
U 40 minuten is $\frac{40}{60}=0,667$ uur. $v=\frac{12}{0,667}=18$ km/h.
B 0

#a02 1.1.1 r
V Je rijdt een afstand heen met 60 km/h en dezelfde afstand terug met 40 km/h. Hoe groot is de gemiddelde snelheid over de hele rit?
= 48 km/h | 2/(1/60[km/h]+1/40[km/h])
x 50 km/h | (60+40)/2 | Dit is het gemiddelde van de snelheden. Dat mag alleen als je even lang met elke snelheid rijdt.
x 52 km/h | (60*60+40*40)/100 | Hier telt de hoge snelheid het zwaarst. Je rijdt juist langer met de lage snelheid.
x 24 km/h | 1/(1/60+1/40) | Hier is maar één keer de afstand gebruikt, terwijl beide ritten in de tijd meetellen.
U Neem 120 km per rit. Heen duurt 2 uur, terug 3 uur. Samen 240 km in 5 uur: 48 km/h.
B 0

#a03 1.1.1 r
V Een auto rijdt 90 km/h. Hoeveel is dat in m/s?
= 25 m/s | 90[km/h]
x 324 m/s | 90*3.6 | Hier is met 3,6 vermenigvuldigd. Van km/h naar m/s deel je.
x 9,0 m/s | 90/10 | Hier is door 10 gedeeld. De factor is 3,6.
x 1,5 m/s | 90/60 | Hier is door 60 gedeeld. Een uur heeft 3600 s en een km heeft 1000 m.
U 90 km/h is 90 000 m in 3600 s. $\frac{90}{3,6}=25$ m/s.
B 0

#a04 1.1.1 k
V Je tekent in een (s,t)-diagram de raaklijn op een bepaald tijdstip. Wat geeft de helling van die raaklijn?
= de momentane snelheid
x de gemiddelde snelheid tot dat tijdstip | Die is de helling van de lijn van het beginpunt naar dat punt van de grafiek.
x de versnelling | Die is de helling van de raaklijn in een (v,t)-diagram.
x de verplaatsing | Die lees je af op de verticale as.
U De helling is $\frac{\Delta s}{\Delta t}$. Bij een raaklijn geldt die voor dat ene moment.
B 0

#a05 1.1.1 r
V De plaats van een karretje is $s=2,0t^2+3,0t$, met s in m en t in s. Hoe groot is de momentane snelheid op t = 3,0 s?
= 15 m/s | 2*2[m/s^2]*3[s]+3[m/s]
x 9,0 m/s | (2*9+3*3)/3 | Dit is de gemiddelde snelheid over de eerste 3,0 s.
x 27 m/s | 2*9+3*3 | Dit getal is de plaats op t = 3,0 s.
x 12 m/s | 4*3 | Hier is de afgeleide van 3,0t vergeten.
U De snelheid is de afgeleide: $v=4,0t+3,0$. Op t = 3,0 s is dat 15 m/s.
B 0

#a06 1.1.1 r p1
V Een auto rijdt eerst 30 minuten met 80 km/h en daarna 60 minuten met 100 km/h. Hoe groot is de gemiddelde snelheid?
= 93 km/h | (80[km/h]*30[min]+100[km/h]*60[min])/(90[min])
x 90 km/h | (80+100)/2 | Dit is het gewone gemiddelde. De auto rijdt langer met 100 km/h.
x 87 km/h | (80*60+100*30)/90 | Hier zijn de tijden verwisseld.
x 140 km/h | 80*0.5+100 | Dit getal is de totale afstand in km. Je moet nog delen door 1,5 uur.
U Afstand: $80\cdot 0,50+100\cdot 1,0=140$ km. Tijd: 1,5 uur. $\frac{140}{1,5}=93$ km/h.
B 0

#a07 1.1.1 i
V Een hardloper loopt precies één ronde van 400 m en komt terug bij de start. Wat klopt?
= de verplaatsing is 0 m, de afgelegde weg is 400 m
x de verplaatsing is 400 m, de afgelegde weg is 0 m | De begrippen zijn verwisseld.
x de verplaatsing en de afgelegde weg zijn allebei 400 m | De verplaatsing is de rechte pijl van begin naar eind. Die heeft hier lengte nul.
U Verplaatsing is een vector van beginpunt naar eindpunt. De afgelegde weg telt elke meter mee.
B 0

#a08 1.1.2 r
V Bekijk het (s,t)-diagram. Hoe groot is de snelheid tussen t = 6 s en t = 10 s?
G 0 10 2 / 0 24 4 / 0,0 4,20 6,20 10,0 / t (s) / s (m)
= −5,0 m/s | (0[m]-20[m])/(4[s])
x 5,0 m/s | 20/4 | De grootte klopt, maar de grafiek daalt. Het voorwerp beweegt terug.
x −2,0 m/s | -20/10 | Hier is door 10 s gedeeld. Dit stuk duurt maar 4 s.
x 2,0 m/s | 20/10 | Hier is de hoogte bij t = 6 s gedeeld door de eindtijd.
U De snelheid is de helling: $\frac{0-20}{10-6}=-5,0$ m/s.
B 0

#a09 1.1.2 i
V Bekijk het (v,t)-diagram van een karretje. Wat gebeurt er op t = 3 s?
G 0 6 1 / -6 6 2 / 0,6 6,-6 / t (s) / v (m/s)
= het karretje keert om
x het karretje is terug op de startplaats | Dat is pas op t = 6 s. Dan zijn de oppervlakten boven en onder de as even groot.
x de versnelling is nul | De helling is overal gelijk en niet nul.
x het karretje begint te versnellen en stond eerst stil | Vóór t = 3 s had het karretje al een snelheid.
U De snelheid gaat van positief naar negatief. Op t = 3 s is de snelheid even nul en daarna beweegt het karretje terug.
B 0

#a10 1.1.2 r p3
V Bekijk het (v,t)-diagram. Hoe groot is de verplaatsing na 6 s?
G 0 6 1 / -4 8 2 / 0,8 4,0 6,-4 / t (s) / v (m/s)
= 12 m | 0.5*4[s]*8[m/s]-0.5*2[s]*4[m/s]
x 20 m | 16+4 | Dit is de afgelegde weg. Het stuk onder de as telt bij de verplaatsing negatief.
x 16 m | 0.5*4*8 | Dit is alleen het stuk tot t = 4 s.
x 24 m | 0.5*6*8 | Hier is één driehoek over 6 s genomen.
U Boven de as: $\frac{1}{2}\cdot 4\cdot 8=16$ m. Onder de as: $\frac{1}{2}\cdot 2\cdot 4=4$ m terug. Samen 12 m.
B 0

#a11 1.1.2 r
V Bekijk het (v,t)-diagram. Hoe groot is de versnelling?
G 0 5 1 / 0 16 2 / 0,4 5,14 / t (s) / v (m/s)
= 2,0 m/s^2 | (14[m/s]-4[m/s])/(5[s])
x 2,8 m/s^2 | 14/5 | Hier is vergeten dat de beginsnelheid 4 m/s is.
x 0,50 m/s^2 | 5/10 | De breuk is omgekeerd.
x 45 m/s^2 | (4+14)/2*5 | Dit getal is de oppervlakte: de verplaatsing in m.
U De versnelling is de helling: $\frac{14-4}{5}=2,0$ m/s^2.
B 4

#a12 1.1.2 i
V Een (s,t)-diagram is een rechte lijn die schuin omhoog loopt. Hoe ziet het bijbehorende (v,t)-diagram eruit?
= een horizontale lijn boven de as
x een rechte lijn schuin omhoog | Dan zou de snelheid toenemen en was de (s,t)-grafiek een kromme.
x een horizontale lijn op de as | Dan staat het voorwerp stil en is de (s,t)-grafiek horizontaal.
x een kromme die steeds steiler wordt | Dan neemt de snelheid steeds sneller toe.
U Een constante helling betekent een constante snelheid. In het (v,t)-diagram is dat een horizontale lijn.
B 0

#a13 1.1.2 i
V Een voorwerp start vanuit stilstand. Het (s,t)-diagram is een parabool die steeds steiler wordt. Wat klopt?
= de snelheid neemt gelijkmatig toe en de versnelling is constant
x de snelheid is constant en de versnelling is nul | Dan is het (s,t)-diagram een rechte lijn.
x de snelheid en de versnelling nemen allebei gelijkmatig toe | Bij een parabool is de versnelling constant.
U $s=\frac{1}{2}at^2$ is een parabool. De helling, de snelheid, is dan $v=at$ en neemt gelijkmatig toe.
B 4

#a14 1.1.2 r p2
V Bekijk het (v,t)-diagram van een metro tussen twee stations. Hoe ver liggen de stations uit elkaar?
G 0 100 20 / 0 40 10 / 0,0 20,30 80,30 100,0 / t (s) / v (m/s)
= 2,4·10^3 m | 0.5*20[s]*30[m/s]+60[s]*30[m/s]+0.5*20[s]*30[m/s]
x 3,0·10^3 m | 30*100 | Hier is gerekend alsof de metro de hele tijd 30 m/s reed.
x 1,8·10^3 m | 30*60 | Dit is alleen het stuk met constante snelheid.
x 1,5·10^3 m | 0.5*30*100 | Hier is de grafiek als één driehoek behandeld.
U Oppervlakte: $\frac{1}{2}\cdot 20\cdot 30+60\cdot 30+\frac{1}{2}\cdot 20\cdot 30=2400$ m.
B 0

#a15 1.1.3 r
V Een auto trekt in 8,0 s op van 0 naar 100 km/h. Hoe groot is de gemiddelde versnelling?
= 3,5 m/s^2 | 100[km/h]/(8[s])
x 13 m/s^2 | 100/8 | De snelheid is niet omgerekend naar m/s.
x 45 m/s^2 | 100*3.6/8 | Hier is met 3,6 vermenigvuldigd in plaats van gedeeld.
x 0,29 m/s^2 | 8/(100/3.6) | De breuk is omgekeerd.
U 100 km/h is 27,8 m/s. $a=\frac{27,8}{8,0}=3,5$ m/s^2.
B 4

#a16 1.1.3 r
V Een auto rijdt 20 m/s en remt gelijkmatig tot stilstand over 40 m. Hoe groot is de vertraging?
= 5,0 m/s^2 | (20[m/s])^2/(2*40[m])
x 10 m/s^2 | 400/40 | Hier ontbreekt de factor 2 uit $v^2=2ax$.
x 0,50 m/s^2 | 20/40 | Hier is de snelheid door de afstand gedeeld, zonder kwadraat.
U Uit $v^2=v_0^2+2ax$ volgt $a=\frac{0-20^2}{2\cdot 40}=-5,0$ m/s^2. De vertraging is 5,0 m/s^2.
B 4

#a17 1.1.3 r
V Je laat een steen in een put vallen. Na 2,0 s raakt hij het water. Hoe diep is de put? Verwaarloos luchtweerstand en de tijd die het geluid nodig heeft.
= 20 m | 0.5*g*(2[s])^2
x 39 m | 9.81*4 | De factor ½ ontbreekt.
x 9,8 m | 0.5*9.81*2 | De tijd is niet gekwadrateerd.
U $h=\frac{1}{2}gt^2=\frac{1}{2}\cdot 9,81\cdot 2,0^2=20$ m.
B 4

#a18 1.1.3 r p1
V Je gooit een bal recht omhoog met 15 m/s. Hoe hoog komt de bal boven je hand? Verwaarloos de luchtweerstand.
= 11 m | (15[m/s])^2/(2*g)
x 23 m | 225/9.81 | Hier ontbreekt de factor 2.
x 1,5 m | 15/9.81 | Dit getal is de stijgtijd in seconden.
x 0,76 m | 15/19.62 | De snelheid is niet gekwadrateerd.
U Op het hoogste punt is $v=0$. $h=\frac{v_0^2}{2g}=\frac{15^2}{2\cdot 9,81}=11$ m.
B 4

#a19 1.1.3 i
V Je gooit een bal recht omhoog. Verwaarloos de luchtweerstand. Wat geldt op het hoogste punt?
= de snelheid is nul en de versnelling is 9,81 m/s^2 omlaag
x de snelheid en de versnelling zijn allebei nul | Zonder versnelling zou de bal daar blijven hangen.
x de snelheid is nul en de versnelling is 9,81 m/s^2 omhoog | De zwaartekracht wijst steeds omlaag, dus de versnelling ook.
U Tijdens de hele vlucht werkt alleen de zwaartekracht. De versnelling is dus overal gelijk.
B 4

#a20 1.1.3 r
V Een motor rijdt 10 m/s en versnelt 6,0 s lang met 2,0 m/s^2. Hoeveel meter legt hij in die tijd af?
= 96 m | 10[m/s]*6[s]+0.5*2[m/s^2]*(6[s])^2
x 132 m | 60+72 | De factor ½ ontbreekt.
x 60 m | 10*6 | Hier is de versnelling niet meegenomen.
x 36 m | 0.5*2*36 | Hier is de beginsnelheid vergeten.
U $x=v_0t+\frac{1}{2}at^2=10\cdot 6,0+\frac{1}{2}\cdot 2,0\cdot 6,0^2=96$ m.
B 4

#a21 1.1.3 r
V Een automobilist rijdt 20 m/s en ziet een obstakel. De reactietijd is 0,80 s, daarna remt de auto met 8,0 m/s^2. Hoe groot is de stopafstand?
= 41 m | 20[m/s]*0.8[s]+(20[m/s])^2/(2*8[m/s^2])
x 25 m | 400/16 | Dit is alleen de remweg. Tijdens de reactietijd rijdt de auto door.
x 66 m | 16+400/8 | Bij de remweg ontbreekt de factor 2.
x 16 m | 20*0.8 | Dit is alleen de reactieafstand.
U Reactieafstand: $20\cdot 0,80=16$ m. Remweg: $\frac{20^2}{2\cdot 8,0}=25$ m. Samen 41 m.
B 4

#a22 1.1.4 i
V Je laat een kogel vallen en schiet op hetzelfde moment een gelijke kogel horizontaal weg vanaf dezelfde hoogte. De vloer is vlak en er is geen luchtweerstand. Wat gebeurt er?
= beide kogels raken de vloer tegelijk
x de losgelaten kogel raakt de vloer eerst | De horizontale snelheid heeft geen invloed op de val.
x de weggeschoten kogel raakt de vloer eerst | De verticale beginsnelheid is bij beide kogels nul.
U Horizontale en verticale beweging zijn onafhankelijk. Verticaal vallen beide kogels gelijk.
B 4

#a23 1.1.4 r p2
V Een bal wordt met 20 m/s weggeschoten onder een hoek van 30° met de vlakke grond. Verwaarloos de luchtweerstand. Hoe ver komt de bal?
= 35 m | (20[m/s])^2*2*sin(30)*cos(30)/g
x 41 m | 400/9.81 | Dit is de dracht bij 45°. De hoek is niet meegenomen.
x 18 m | 400*sin(30)*cos(30)/9.81 | Dit is de afstand tot het hoogste punt, de helft van de dracht.
x 20 m | 400*sin(30)/9.81 | Hier is sin 30° gebruikt. In de drachtformule staat sin 2α.
U Verticaal: $v_y=20\sin 30°=10$ m/s, dus de vlucht duurt $\frac{2\cdot 10}{9,81}=2,04$ s. Horizontaal: $20\cos 30°\cdot 2,04=35$ m.
B 4

#a24 1.1.4 r
V Een voetbal vertrekt met 25 m/s onder een hoek van 40° met de grond. Verwaarloos de luchtweerstand. Wat is de grootste hoogte?
= 13 m | (25[m/s]*sin(40))^2/(2*g)
x 32 m | 625/19.62 | Hier is de hele snelheid gebruikt. Alleen de verticale component telt.
x 19 m | (25*cos(40))^2/19.62 | Hier is de horizontale component gebruikt.
x 26 m | (25*sin(40))^2/9.81 | De factor 2 ontbreekt.
U $v_y=25\sin 40°=16,1$ m/s. $h=\frac{v_y^2}{2g}=\frac{16,1^2}{19,62}=13$ m.
B 4

#a25 1.1.4 r
V Je gooit een steen met 12 m/s horizontaal van een muur van 20 m hoog. Verwaarloos de luchtweerstand. Hoe groot is de snelheid vlak voor de grond?
= 23 m/s | sqrt((12[m/s])^2+2*g*20[m])
x 20 m/s | sqrt(392.4) | Dit is alleen de verticale component.
x 32 m/s | 12+sqrt(392.4) | Componenten die loodrecht op elkaar staan, tel je op met Pythagoras.
x 12 m/s | 12 | Dit is alleen de horizontale component.
U $v_y=\sqrt{2\cdot 9,81\cdot 20}=19,8$ m/s. $v=\sqrt{12^2+19,8^2}=23$ m/s.
B 4

#a26 1.1.4 i
V Een bal wordt schuin omhoog gegooid. Verwaarloos de luchtweerstand. Wat geldt op het hoogste punt?
= de bal heeft alleen nog een horizontale snelheid en versnelt omlaag
x de snelheid is nul en de bal versnelt omlaag | Dat geldt bij recht omhoog gooien. Hier blijft de horizontale snelheid bestaan.
x de bal heeft alleen een horizontale snelheid en de versnelling is nul | De zwaartekracht werkt ook op het hoogste punt.
U Horizontaal werkt er geen kracht, dus die snelheid blijft gelijk. Verticaal is de snelheid even nul.
B 4

#a27 1.1.4 i
V Een kogel onder een hoek van 30° komt 35 m ver op vlakke grond. Je schiet een tweede kogel even snel weg onder 60°. Hoe ver komt die? Verwaarloos de luchtweerstand.
= 35 m
x verder dan 35 m, want hij is langer in de lucht | Hij is langer in de lucht, maar zijn horizontale snelheid is kleiner.
x minder dan 35 m, want zijn horizontale snelheid is kleiner | Dat klopt voor de snelheid, maar hij is ook langer in de lucht.
U De dracht hangt af van $\sin(2\alpha)$. Voor 30° en 60° is dat even groot. Bij 45° is de dracht het grootst.
B 0

#a28 1.1.4 r p3
V Een vliegtuig vliegt horizontaal met 60 m/s op 500 m hoogte en laat een pakket vallen. Verwaarloos de luchtweerstand. Hoe ver vóór het doel, horizontaal gemeten, moet het pakket los?
= 6,1·10^2 m | 60[m/s]*sqrt(2*500[m]/g)
x 4,3·10^2 m | 60*sqrt(500/9.81) | In de valtijd ontbreekt de factor 2.
x 3,1·10^3 m | 60*500/9.81 | Bij de valtijd zijn de factor 2 en de wortel vergeten.
x 3,0·10^4 m | 60*500 | Hier is de snelheid met de hoogte vermenigvuldigd.
U Valtijd: $t=\sqrt{\frac{2\cdot 500}{9,81}}=10,1$ s. Afstand: $60\cdot 10,1=6,1\cdot 10^{2}$ m.
B 4

#a29 1.1.5 r
V Een kind zit op 4,0 m van het midden van een draaimolen. Eén ronde duurt 5,0 s. Hoe groot is de baansnelheid?
= 5,0 m/s | 2*pi*4[m]/(5[s])
x 0,80 m/s | 4/5 | Hier is de straal gebruikt als afstand. Eén ronde is $2\pi r$.
x 2,5 m/s | pi*4/5 | Hier is πr gebruikt. Dat is een halve ronde.
x 1,3 m/s | 2*pi/5 | Dit getal is de hoeksnelheid in rad/s.
U $v=\frac{2\pi r}{T}=\frac{2\pi\cdot 4,0}{5,0}=5,0$ m/s.
B 4

#a30 1.1.5 r s3
V De trommel van een wasmachine draait met 1200 toeren per minuut. Hoe groot is de hoeksnelheid?
= 126 rad/s | 1200*2*pi/(1[min])
x 20,0 rad/s | 1200/60 | Dit getal is het aantal toeren per seconde. Eén toer is 2π rad.
x 62,8 rad/s | 20*pi | Hier is π rad per toer gebruikt.
x 7,54·10^3 rad/s | 1200*2*pi | De minuten zijn niet omgerekend naar seconden.
U 1200 toeren per minuut is 20,0 per seconde. $\omega=2\pi f=2\pi\cdot 20,0=126$ rad/s.
B 5

#a31 1.1.5 r
V Een auto rijdt met 15 m/s door een bocht met een straal van 50 m. Hoe groot is de centripetale versnelling?
= 4,5 m/s^2 | (15[m/s])^2/(50[m])
x 0,30 m/s^2 | 15/50 | De snelheid is niet gekwadrateerd.
x 2,3 m/s^2 | 225/100 | Hier is door de diameter gedeeld.
U $a_c=\frac{v^2}{r}=\frac{15^2}{50}=4,5$ m/s^2.
B 4

#a32 1.1.5 i
V Een voorwerp voert een eenparige cirkelbeweging uit. Welke uitspraak klopt?
= de grootte van de snelheid is constant en de versnelling wijst naar het middelpunt
x de snelheid is constant, dus de versnelling is nul | De richting van de snelheid verandert voortdurend. Ook dat is een versnelling.
x de grootte van de snelheid is constant en de versnelling wijst naar buiten | Dan zou de baan naar buiten afbuigen in plaats van naar het middelpunt.
x de versnelling wijst in de richting van de beweging | Dan zou de grootte van de snelheid toenemen.
U De versnelling staat loodrecht op de snelheid. Daardoor verandert alleen de richting.
B 4

#a33 1.1.5 i p1
V Twee kinderen zitten op dezelfde draaimolen. Kind B zit twee keer zo ver van het midden als kind A. Hoe groot is de centripetale versnelling van B vergeleken met A?
= 2 keer zo groot
x 4 keer zo groot | Dat zou kloppen als de baansnelheid 2 keer zo groot was bij gelijke straal.
x even groot | De hoeksnelheid is even groot, de versnelling niet.
x 2 keer zo klein | Dat klopt alleen als beide kinderen dezelfde baansnelheid hebben.
U De hoeksnelheid is gelijk. Met $a_c=r\omega^2$ geeft een twee keer zo grote straal een twee keer zo grote versnelling.
B 6

#a34 1.1.5 r p3
V Een satelliet draait in een cirkelbaan met een straal van 6,8·10^6 m. De omlooptijd is 5,6·10^3 s. Hoe groot is de centripetale versnelling?
= 8,6 m/s^2 | 4*pi^2*6.8e6[m]/(5.6e3[s])^2
x 1,4 m/s^2 | 2*pi*6.8e6/5.6e3^2 | Hier is 2π niet gekwadrateerd.
x 7,6·10^3 m/s^2 | 2*pi*6.8e6/5.6e3 | Dit getal is de baansnelheid in m/s.
x 9,8 m/s^2 | 9.81 | Dit is de valversnelling aan het aardoppervlak. Op deze hoogte is die kleiner.
U $v=\frac{2\pi r}{T}=7,6\cdot 10^{3}$ m/s. $a_c=\frac{v^2}{r}=8,6$ m/s^2.
B 4

#a35 1.1.5 i p2
V Je rijdt dezelfde bocht twee keer zo snel. Wat gebeurt er met de centripetale versnelling?
= die wordt 4 keer zo groot
x die wordt 2 keer zo groot | De snelheid staat in het kwadraat.
x die blijft gelijk, want de straal is gelijk | De versnelling hangt ook van de snelheid af.
x die wordt 2 keer zo klein | Een grotere snelheid vraagt juist een grotere versnelling.
U $a_c=\frac{v^2}{r}$. Twee keer zo snel geeft $2^2=4$ keer zoveel versnelling. Daarom vlieg je zo snel uit de bocht.
B 4
`);
