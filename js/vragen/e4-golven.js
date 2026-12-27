// 4.7 Elektromagnetische golven en wiskunde bij domein 4. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#j01 4.7.1 r
V Een radiozender zendt uit op 100 MHz. Hoe groot is de golflengte in lucht?
= 3,0 m | c/(100[MHz])
x 0,33 m | 1e8/2.998e8 | De breuk is omgekeerd.
x 3,4·10^-6 m | 343/1e8 | Hier is de geluidssnelheid gebruikt. Radiogolven gaan met de lichtsnelheid.
U $\lambda=\frac{c}{f}=\frac{3,00\cdot 10^{8}}{1,00\cdot 10^{8}}=3,0$ m.
B 0

#j02 4.7.1 i
V Radiogolven, zichtbaar licht en röntgenstraling gaan door vacuüm. Welke soort gaat het snelst?
= ze gaan alle drie even snel
x röntgenstraling, want die heeft de meeste energie | De energie per foton is groter, maar de snelheid in vacuüm is gelijk.
x radiogolven, want die hebben de grootste golflengte | Bij een grotere golflengte hoort een lagere frequentie, niet een grotere snelheid.
x zichtbaar licht, want c is de lichtsnelheid | c geldt voor alle elektromagnetische golven.
U In vacuüm is $c=3,00\cdot 10^{8}$ m/s voor elke golflengte. In een stof kan de snelheid wel verschillen.
B 0

#j03 4.7.1 r
V Een radarpuls komt na 0,40 ms terug van een vliegtuig. Hoe ver is het vliegtuig?
= 60 km | c*0.4[ms]/2
x 1,2·10^2 km | 2.998e8*0.4e-3/1000 | Dit is de afstand heen en terug.
x 30 km | 2.998e8*0.4e-3/4000 | Hier is twee keer gehalveerd.
x 0,069 km | 343*0.4e-3/2 | Hier is de geluidssnelheid gebruikt. Radar werkt met radiogolven.
U $s=\frac{ct}{2}=\frac{3,00\cdot 10^{8}\cdot 0,40\cdot 10^{-3}}{2}=6,0\cdot 10^{4}$ m, dus 60 km.
B 0

#j04 4.7.2 k
V Welke rij staat op volgorde van toenemende frequentie?
= radiogolven, infrarood, zichtbaar licht, ultraviolet, röntgenstraling
x röntgenstraling, ultraviolet, zichtbaar licht, infrarood, radiogolven | Dit is de volgorde van toenemende golflengte.
x radiogolven, ultraviolet, zichtbaar licht, infrarood, röntgenstraling | Infrarood en ultraviolet zijn verwisseld.
x infrarood, radiogolven, zichtbaar licht, ultraviolet, röntgenstraling | Radiogolven hebben de laagste frequentie.
U Hoge frequentie betekent korte golflengte en veel energie per foton.
B 0

#j05 4.7.2 i
V Vergelijk blauw licht met rood licht in vacuüm. Wat klopt?
= blauw licht heeft een kortere golflengte en een hogere frequentie
x blauw licht heeft een langere golflengte en een lagere frequentie | De kleuren zijn verwisseld. Rood licht ligt bij ongeveer 700 nm, blauw bij 450 nm.
x blauw licht heeft een kortere golflengte en een grotere snelheid | In vacuüm gaan alle kleuren even snel.
U $c=\lambda f$ is constant. Een kortere golflengte hoort dus bij een hogere frequentie.
B 0

#j06 4.7.2 i
V Waarom kan ultraviolette straling je huid beschadigen, terwijl het veel fellere zichtbare licht van een lamp dat bijna niet doet?
= een uv-foton heeft genoeg energie om chemische bindingen te veranderen
x uv-straling heeft een grotere snelheid en dringt dieper door | De snelheid in lucht is vrijwel gelijk. Zichtbaar licht dringt zelfs dieper in de huid door dan uv.
x uv-straling heeft een grotere golflengte | Uv heeft juist een kortere golflengte dan zichtbaar licht.
U Het gaat om de energie per foton, $E=hf$. Meer fotonen met te weinig energie helpen niet.
B 0

#j07 4.7.2 i p1
V Een magnetron werkt met elektromagnetische golven van 2,45 GHz. Hoe groot is de golflengte, en in welk gebied ligt die?
= 12,2 cm, microgolven
x 12,2 cm, infrarood | Infrarood heeft golflengten kleiner dan ongeveer 1 mm.
x 8,17 cm, microgolven | Hier is de frequentie door de lichtsnelheid gedeeld en zijn de machten van tien aangepast.
x 122 nm, ultraviolet | De macht van tien klopt niet: 10^8 gedeeld door 10^9 geeft ongeveer 0,1 m.
U $\lambda=\frac{c}{f}=\frac{3,00\cdot 10^{8}}{2,45\cdot 10^{9}}=0,122$ m. Dat hoort bij microgolven.
B 0

#j08 4.7.3 r
V Een elektromagnetische golf heeft een effectieve elektrische veldsterkte van 10 V/m. Hoe groot is de gemiddelde intensiteit?
= 0,27 W/m^2 | c*eps*(10[V/m])^2
x 0,027 W/m^2 | 2.998e8*8.854e-12*10 | De veldsterkte is niet gekwadrateerd.
x 0,13 W/m^2 | 0.5*2.998e8*8.854e-12*100 | De factor ½ hoort erbij als je de maximale waarde invult, niet bij de effectieve.
U $S=c\varepsilon_0E^2=3,00\cdot 10^{8}\cdot 8,85\cdot 10^{-12}\cdot 10^2=0,27$ W/m^2.
B 17

#j09 4.7.3 i
V Een lamp straalt gelijkmatig in alle richtingen. Je gaat drie keer zo ver van de lamp staan. Wat gebeurt er met de intensiteit?
= die wordt 9 keer zo klein
x die wordt 3 keer zo klein | Het vermogen verdeelt zich over een oppervlak dat met het kwadraat van de afstand groeit.
x die blijft gelijk, want het vermogen van de lamp blijft gelijk | Het vermogen blijft gelijk, maar per vierkante meter komt er minder aan.
x die wordt 27 keer zo klein | Het gaat om het oppervlak van een bol, niet om de inhoud.
U $S=\frac{P}{4\pi r^2}$: de kwadratenwet.
B 0

#j10 4.7.3 r
V Een laser van 5,0 mW heeft een bundel met een oppervlakte van 2,0 mm^2. Hoe groot is de intensiteit?
= 2,5·10^3 W/m^2 | 5[mW]/(2[mm^2])
x 2,5 W/m^2 | 5e-3/2e-3 | Hier is mm^2 omgerekend met 10^-3. Bij oppervlakte is dat 10^-6.
x 1,0·10^-8 W/m^2 | 5e-3*2e-6 | Hier is vermenigvuldigd in plaats van gedeeld.
U $S=\frac{P}{A}=\frac{5,0\cdot 10^{-3}}{2,0\cdot 10^{-6}}=2,5\cdot 10^{3}$ W/m^2. Dat is meer dan vol zonlicht.
B 0

#j11 4.7.3 i p2
V De intensiteit van een elektromagnetische golf wordt 4 keer zo groot. Wat gebeurt er met de elektrische veldsterkte van de golf?
= die wordt 2 keer zo groot
x die wordt 4 keer zo groot | De intensiteit is evenredig met het kwadraat van de veldsterkte.
x die wordt 16 keer zo groot | Hier is gekwadrateerd in plaats van de wortel genomen.
x die blijft gelijk, alleen de frequentie wordt groter | De frequentie bepaalt de energie per foton, niet de intensiteit van een gegeven golf.
U $S=c\varepsilon_0E^2$, dus $E$ is evenredig met $\sqrt{S}$. De wortel uit 4 is 2.
B 17

#j12 4.7.3 r p3
V Een puntbron zendt 60 W straling gelijkmatig in alle richtingen uit. Hoe groot is de intensiteit op 2,0 m afstand?
= 1,2 W/m^2 | 60[W]/(4*pi*(2[m])^2)
x 4,8 W/m^2 | 60/(pi*4) | Hier is het oppervlak van een cirkel gebruikt. Het oppervlak van een bol is 4πr².
x 15 W/m^2 | 60/4 | De factor 4π is vergeten.
x 2,4 W/m^2 | 60/(4*pi*2) | De afstand is niet gekwadrateerd.
U $S=\frac{P}{4\pi r^2}=\frac{60}{4\pi\cdot 2,0^2}=1,2$ W/m^2.
B 0

#j13 4.7.4 i
V Waarom bewijst polarisatie dat licht een transversale golf is?
= alleen een trilling loodrecht op de voortplantingsrichting kan door een draaibaar filter meer of minder worden doorgelaten
x alleen een transversale golf kan door vacuüm bewegen | Dat bewijst polarisatie niet. Het gaat hier om de trillingsrichting.
x alleen een transversale golf heeft een golflengte | Ook longitudinale golven, zoals geluid, hebben een golflengte.
U Bij een longitudinale golf is er maar één trillingsrichting: langs de voortplanting. Draaien van een filter maakt dan niets uit. Geluid in lucht kun je niet polariseren.
B 0

#j14 4.7.4 i
V Waarom helpt een polaroid zonnebril tegen schittering van een wateroppervlak?
= het weerkaatste licht is grotendeels horizontaal gepolariseerd en de bril laat vooral verticaal gepolariseerd licht door
x de bril laat alleen licht met een grote golflengte door | Een polaroidfilter kiest op trillingsrichting, niet op golflengte.
x het weerkaatste licht is ongepolariseerd en wordt daardoor volledig tegengehouden | Ongepolariseerd licht wordt maar voor de helft tegengehouden.
U Bij weerkaatsing op een horizontaal oppervlak overheerst de horizontale trillingsrichting. Draai je je hoofd een kwartslag, dan komt de schittering terug.
B 0

#j15 4.7.4 k
V Welke golf kan niet gepolariseerd worden?
= een geluidsgolf in lucht
x een radiogolf | Dat kan wel. Daarom moet een antenne in de goede richting staan.
x een microgolf | Dat kan wel, bijvoorbeeld met een rooster van metalen staafjes.
x een lichtgolf | Dat kan wel, met een polaroidfilter.
U Geluid in lucht is longitudinaal. Alle elektromagnetische golven zijn transversaal.
B 0

#j16 4.7.4 i p1
V Ongepolariseerd licht valt op één ideaal polarisatiefilter. Je draait het filter langzaam rond. Wat gebeurt er met de doorgelaten intensiteit?
= die blijft steeds de helft van de oorspronkelijke intensiteit
x die wisselt tussen nul en de volle intensiteit | Dat gebeurt als het licht al volledig gepolariseerd is.
x die wisselt tussen nul en de helft | Dat zie je achter een tweede filter, als je dat draait.
x die blijft gelijk aan de oorspronkelijke intensiteit | Het filter houdt altijd één trillingscomponent tegen.
U Alle trillingsrichtingen komen evenveel voor. Het gemiddelde van $\cos^2\theta$ is ½, in elke stand.
B 17

#j17 4.7.5 r
V Gepolariseerd licht met een intensiteit van 200 W/m^2 valt op een ideale polarisator. De hoek tussen de trillingsrichting en de doorlaatrichting is 30°. Hoe groot is de doorgelaten intensiteit?
= 1,5·10^2 W/m^2 | 200[W/m^2]*cos(30)^2
x 1,7·10^2 W/m^2 | 200*cos(30) | De cosinus is niet gekwadrateerd.
x 50 W/m^2 | 200*sin(30)^2 | Hier is de sinus gebruikt.
x 75 W/m^2 | 100*cos(30)^2 | De halvering geldt alleen voor ongepolariseerd licht.
U $S=S_0\cos^2\theta=200\cdot\cos^2 30°=200\cdot 0,75=1,5\cdot 10^{2}$ W/m^2.
B 17

#j18 4.7.5 r
V Gepolariseerd licht valt op een ideale polarisator. Er komt 25% van de intensiteit door. Hoe groot is de hoek tussen de trillingsrichting en de doorlaatrichting?
= 60° | acos(sqrt(0.25))
x 76° | acos(0.25) | De wortel is vergeten. De cosinus staat in het kwadraat.
x 30° | asin(sqrt(0.25)) | Hier is de sinus gebruikt.
x 45° | 45 | Bij 45° komt er 50% door.
U $\cos^2\theta=0,25$, dus $\cos\theta=0,50$ en $\theta=60°$.
B 17

#j19 4.7.5 i
V Twee polarisatiefilters staan gekruist (90°), zodat er geen licht doorkomt. Je zet er een derde filter tussen, onder 45° met beide. Wat zie je?
= er komt nu wel licht door
x er komt nog steeds geen licht door, want de buitenste filters staan gekruist | Het middelste filter verandert de trillingsrichting van het licht dat erdoor gaat.
x er komt nog steeds geen licht door, want een extra filter houdt alleen meer licht tegen | Een ideaal filter laat licht door met een nieuwe trillingsrichting. Daardoor laat ook het laatste filter iets door.
U Na elk filter trilt het licht in de doorlaatrichting van dat filter. Van ongepolariseerd licht blijft $\frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{8}$ over.
B 17

#j20 4.7.5 r p2
V Verticaal gepolariseerd licht gaat door twee ideale polarisatoren. De eerste staat onder 30° met de verticaal, de tweede onder 60° met de verticaal. Beide zijn dezelfde kant op gedraaid. Welk deel van de intensiteit komt erdoor?
= 56% | cos(30)^4
x 19% | 100*cos(30)^2*cos(60)^2 | Bij de tweede polarisator telt de hoek met de eerste: 30°, niet 60°.
x 75% | 100*cos(30)^2 | Dit is de intensiteit na de eerste polarisator.
x 28% | 50*cos(30)^4 | De halvering geldt alleen voor ongepolariseerd licht.
U Elke stap is 30°: $\cos^2 30°\cdot\cos^2 30°=0,75\cdot 0,75=0,56$.
B 17

#j21 4.7.5 r p3
V Ongepolariseerd licht van 80 W/m^2 gaat door twee ideale polarisatoren met een hoek van 45° tussen de doorlaatrichtingen. Hoe groot is de intensiteit na de tweede?
= 20 W/m^2 | 80[W/m^2]/2*cos(45)^2
x 40 W/m^2 | 80*cos(45)^2 | De halvering in de eerste polarisator is vergeten.
x 28 W/m^2 | 40*cos(45) | De cosinus is niet gekwadrateerd.
x 0 W/m^2 | 0 | Dat geldt bij een hoek van 90°.
U Na de eerste: $\frac{80}{2}=40$ W/m^2. Na de tweede: $40\cdot\cos^2 45°=20$ W/m^2.
B 17

#y01 W10 r
V Hoeveel is 47 nF in farad?
= 4,7·10^-8 F | 47[nF]
x 4,7·10^-10 F | 4.7e-10 | Bij het verschuiven van de komma is de exponent de verkeerde kant op veranderd.
x 4,7·10^-5 F | 47e-6 | Hier is nano verward met micro.
x 4,7·10^-11 F | 47e-12 | Hier is nano verward met pico.
U nano is 10^-9. $47\cdot 10^{-9}=4,7\cdot 10^{-8}$ F.

#y02 W10 r
V Hoeveel is 1,5 mm^2 in m^2?
= 1,5·10^-6 m^2 | 1.5[mm^2]
x 1,5·10^-3 m^2 | 1.5e-3 | Bij oppervlakte moet de factor 10^-3 in het kwadraat.
x 1,5·10^-9 m^2 | 1.5e-9 | Dit is de factor voor volume.
U $(10^{-3})^2=10^{-6}$. Dit heb je nodig bij de soortelijke weerstand.

#y03 W10 k
V Welke combinatie van eenheden is gelijk aan 1 volt?
= 1 J/C
x 1 J/s | Dit is de watt.
x 1 C/s | Dit is de ampère.
x 1 N/C | Dit is gelijk aan 1 V/m, de eenheid van elektrische veldsterkte.
U Spanning is energie per lading. Daaruit volgt ook dat 1 eV gelijk is aan $1,60\cdot 10^{-19}$ J.

#y04 W1 r
V Er geldt $\frac{1}{R_p}=\frac{1}{R_1}+\frac{1}{R_2}$ met $R_p=12$ Ω en $R_1=20$ Ω. Hoe groot is $R_2$?
= 30 Ω | 1/(1/12[Ω]-1/20[Ω])
x 8,0 Ω | 8 | Hier zijn de weerstanden zelf afgetrokken in plaats van de omgekeerden.
x 7,5 Ω | 1/(1/12+1/20) | De omgekeerden zijn opgeteld in plaats van afgetrokken.
x 0,033 Ω | 1/30 | Dit is $\frac{1}{R_2}$. Je moet nog omkeren.
U $\frac{1}{R_2}=\frac{1}{12}-\frac{1}{20}=\frac{5-3}{60}=\frac{1}{30}$, dus $R_2=30$ Ω.

#y05 W1 k
V Je weet $P$ en $R$ en zoekt $V$ in $P=\frac{V^2}{R}$. Welke formule klopt?
= $V=\sqrt{PR}$
x $V=PR$ | De wortel is vergeten.
x $V=\sqrt{\frac{P}{R}}$ | Dit is de formule voor de stroom, uit $P=I^2R$.
x $V=\frac{\sqrt{P}}{R}$ | De weerstand gaat naar de andere kant als factor, niet als deler.
U Vermenigvuldig met $R$: $V^2=PR$. Neem daarna de wortel.

#y06 W1 r
V In $F=k\frac{q_1q_2}{r^2}$ is de kracht 16 keer zo groot geworden, terwijl de ladingen gelijk bleven. Met welke factor is de afstand veranderd?
= 0,25 | 1/sqrt(16)
x 0,063 | 1/16 | De afstand staat in het kwadraat. Je moet nog de wortel nemen.
x 4,0 | 4 | Een grotere kracht hoort bij een kleinere afstand.
U $r$ is evenredig met $\frac{1}{\sqrt{F}}$. $\frac{1}{\sqrt{16}}=0,25$: de afstand is 4 keer zo klein.

#y07 W5 r s3
V Een wisselspanning heeft een frequentie van 50,0 Hz. Hoe groot is de hoekfrequentie ω?
= 314 rad/s | 2*pi*50[Hz]
x 157 rad/s | pi*50 | Eén periode is 2π rad, niet π rad.
x 50,0 rad/s | 50 | Dit is de frequentie. De factor 2π ontbreekt.
x 7,96 rad/s | 50/(2*pi) | Hier is door 2π gedeeld in plaats van vermenigvuldigd.
U $\omega=2\pi f=2\pi\cdot 50,0=314$ rad/s. Zet je rekenmachine op radialen als je $\sin(\omega t)$ uitrekent.

#y08 W5 r
V Een spanning is $V=10\sin(100\pi t)$, met V in volt en t in seconde. Hoe groot is de periode?
= 0,020 s | 2*pi/(100*pi)*1[s]
x 0,010 s | 1/100 | Hier is π gebruikt voor een hele periode. Dat is een halve periode.
x 50 s | 50 | Dit getal is de frequentie in Hz.
x 0,0032 s | 1/(100*pi) | Hier is $\frac{1}{\omega}$ genomen. De factor 2π ontbreekt.
U $\omega=100\pi$ rad/s. $T=\frac{2\pi}{\omega}=\frac{2\pi}{100\pi}=0,020$ s.

#y09 W8 k
V De flux is $\Phi=BA\cos(\omega t)$. Wat is $-\frac{d\Phi}{dt}$?
= $BA\omega\sin(\omega t)$
x $-BA\omega\sin(\omega t)$ | Dit is de afgeleide zelf. Er staat nog een minteken voor.
x $BA\sin(\omega t)$ | De factor ω uit de kettingregel is vergeten.
x $BA\omega\cos(\omega t)$ | De cosinus wordt bij het afleiden een sinus.
U De afgeleide van $\cos(\omega t)$ is $-\omega\sin(\omega t)$. De twee mintekens heffen elkaar op. Met $N$ windingen krijg je de formule voor de draaiende spoel.

#y10 W3 r
V Twee elektrische velden van 300 N/C en 400 N/C staan loodrecht op elkaar. Hoe groot is het totale veld?
= 5,0·10^2 N/C | sqrt((300[N/C])^2+(400[N/C])^2)
x 7,0·10^2 N/C | 700 | Optellen mag alleen bij velden in dezelfde richting.
x 1,0·10^2 N/C | 100 | Aftrekken mag alleen bij velden in tegengestelde richting.
U $\sqrt{300^2+400^2}=500$ N/C. Velden zijn vectoren, potentialen niet.

#y11 W4 r
V Hoe groot is $\cos^2 60°$?
= 0,25 | cos(60)^2
x 0,50 | cos(60) | Dit is cos 60°. Je moet nog kwadrateren.
x 0,75 | sin(60)^2 | Dit is het kwadraat van de sinus.
x 1,0 | 2*cos(60) | Kwadrateren is niet hetzelfde als keer 2.
U $\cos^2 60°$ betekent $(\cos 60°)^2=0,50^2=0,25$.

#y12 W2 r
V Twee weerstanden zijn samen 50 Ω in serie. De ene is 10 Ω groter dan de andere. Hoe groot is de grootste?
= 30 Ω | (50[Ω]+10[Ω])/2
x 20 Ω | 20 | Dit is de kleinste weerstand.
x 40 Ω | 40 | Hier is het verschil alleen van de som afgetrokken.
x 35 Ω | 35 | Hier is het verschil bij de helft opgeteld. Je moet de helft van het verschil nemen.
U $R_1+R_2=50$ en $R_1-R_2=10$. Optellen geeft $2R_1=60$, dus $R_1=30$ Ω.
`);
