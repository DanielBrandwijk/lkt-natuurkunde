// 4.4 Elektrische stroom. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#f01 4.4.1 i
V Je doet het licht aan en de lamp brandt vrijwel meteen. Toch bewegen de elektronen in de draad gemiddeld minder dan een paar millimeter per seconde. Hoe kan dat?
= het elektrische veld ontstaat vrijwel meteen in de hele kring, zodat alle elektronen tegelijk gaan bewegen
x de eerste elektronen gaan wel met bijna de lichtsnelheid van schakelaar naar lamp | De gemiddelde snelheid langs de draad is overal klein.
x de lamp heeft een voorraad stroom opgeslagen | Een lamp slaat geen stroom op. De elektronen zitten al overal in de draad.
U Vergelijk het met een volle tuinslang: draai de kraan open en er komt meteen water uit het andere eind.
B 0

#f02 4.4.1 k
V Welke richting heeft de afgesproken stroomrichting in een koperdraad vergeleken met de beweging van de elektronen?
= tegengesteld aan de beweging van de elektronen
x gelijk aan de beweging van de elektronen | De stroomrichting is afgesproken voor positieve lading. Elektronen zijn negatief.
x loodrecht op de beweging van de elektronen | Dat geldt voor het magnetische veld rond de draad, niet voor de stroom.
U De stroom loopt buiten de bron van plus naar min. De elektronen bewegen van min naar plus.
B 0

#f03 4.4.1 i
V Een lampje brandt in een kring. Wat geldt voor het aantal elektronen dat per seconde in de draad vóór en achter het lampje langskomt?
= dat is even groot
x achter het lampje is het kleiner, want de lamp verbruikt elektronen | De elektronen geven energie af, maar ze verdwijnen niet.
x achter het lampje is het groter, want daar bewegen de elektronen sneller | Lading kan zich niet ophopen, dus de stroom is overal in de kring gelijk.
U Behoud van lading: wat erin gaat, komt eruit. Alleen de energie wordt afgegeven.
B 0

#f04 4.4.1 r p1
V Door een draad loopt een stroom van 0,80 A. Hoeveel elektronen passeren per minuut een doorsnede van de draad?
= 3,0·10^20 | 0.8[A]*1[min]/qe
x 5,0·10^18 | 0.8/1.602e-19 | Dit is het aantal per seconde.
x 8,3·10^16 | 0.8/60/1.602e-19 | Hier is door 60 gedeeld in plaats van ermee vermenigvuldigd.
x 7,7·10^-18 | 0.8*60*1.602e-19 | Hier is met de lading van een elektron vermenigvuldigd in plaats van erdoor gedeeld.
U $q=It=0,80\cdot 60=48$ C. $n=\frac{48}{1,60\cdot 10^{-19}}=3,0\cdot 10^{20}$.
B 14

#f05 4.4.2 r
V Door een draad stroomt 90 C lading in 3,0 minuten. Hoe groot is de stroomsterkte?
= 0,50 A | 90[C]/(3[min])
x 30 A | 90/3 | De tijd is niet omgerekend naar seconden.
x 2,0 A | 180/90 | De breuk is omgekeerd.
U $I=\frac{\Delta q}{\Delta t}=\frac{90}{180}=0,50$ A.
B 14

#f06 4.4.2 r
V Op een accu staat 60 Ah. Hoeveel lading is dat?
= 2,2·10^5 C | 60[A]*1[uur]
x 60 C | 60 | Een ampère-uur is geen coulomb. Een uur duurt 3600 s.
x 3,6·10^3 C | 60*60 | Hier is met 60 vermenigvuldigd. Een uur heeft 3600 seconden.
U $q=It=60\cdot 3600=2,2\cdot 10^{5}$ C. Ah is een eenheid van lading, niet van energie.
B 14

#f07 4.4.2 r
V Bekijk het (I,t)-diagram. Hoeveel lading is er in 8 s verplaatst?
G 0 8 1 / 0 3 1 / 0,2 4,2 8,0 / t (s) / I (A)
= 12 C | 2[A]*4[s]+0.5*2[A]*4[s]
x 16 C | 2*8 | Hier is gerekend alsof de stroom steeds 2 A was.
x 8,0 C | 2*4 | Dit is alleen het stuk met constante stroom.
x 4,0 C | 0.5*2*4 | Dit is alleen het dalende stuk.
U Lading is de oppervlakte onder de (I,t)-grafiek: $2\cdot 4+\frac{1}{2}\cdot 2\cdot 4=12$ C.
B 14

#f08 4.4.3 i
V Een ideale batterij van 1,5 V wordt eerst op één lampje aangesloten en daarna op twee gelijke lampjes parallel. Wat blijft gelijk?
= de spanning van de batterij
x de stroom door de batterij | Bij twee lampjes parallel levert de batterij twee keer zoveel stroom.
x het vermogen van de batterij | Bij gelijke spanning en dubbele stroom verdubbelt het vermogen.
U Een ideale spanningsbron houdt de spanning gelijk. De stroom hangt af van wat je erop aansluit.
B 0

#f09 4.4.3 k
V Wat doet een ideale stroombron?
= hij levert altijd dezelfde stroomsterkte, ongeacht de weerstand die je aansluit
x hij levert altijd dezelfde spanning, ongeacht de weerstand die je aansluit | Dat is een spanningsbron, zoals een ideale batterij.
x hij levert altijd hetzelfde vermogen, ongeacht de weerstand die je aansluit | Bij vaste stroom hangt het vermogen af van de weerstand: $P=I^2R$.
U De spanning van een stroombron past zich aan de weerstand aan. Een ledvoeding werkt vaak zo.
B 0

#f10 4.4.3 i
V Wat betekent het dat een batterij een bronspanning van 9 V heeft?
= de batterij geeft elke coulomb lading 9 J energie mee
x de batterij levert 9 C lading per seconde | Dat is een stroomsterkte van 9 A.
x de batterij bevat in totaal 9 J energie | De totale energie hangt ook af van de hoeveelheid lading die hij kan leveren.
U 1 V = 1 J/C. Spanning zegt iets over energie per lading, niet over de hoeveelheid lading.
B 0

#f11 4.4.3 r p2
V Een batterij heeft een bronspanning van 9,0 V en een inwendige weerstand van 1,0 Ω. Je sluit er een weerstand van 8,0 Ω op aan. Hoe groot is de spanning tussen de polen?
= 8,0 V | 9[V]*8[Ω]/(9[Ω])
x 9,0 V | 9 | Dit is de bronspanning. Een deel valt over de inwendige weerstand.
x 1,0 V | 9*1/9 | Dit is de spanning over de inwendige weerstand.
U $I=\frac{9,0}{8,0+1,0}=1,0$ A. Poolspanning: $9,0-1,0\cdot 1,0=8,0$ V.
B 14

#f12 4.4.4 r
V Over een weerstand van 220 Ω staat 5,0 V. Hoe groot is de stroom?
= 23 mA | 5[V]/(220[Ω])
x 44 mA | 220/5 | De breuk is omgekeerd.
x 1,1·10^3 mA | 5*220 | Hier is vermenigvuldigd in plaats van gedeeld.
x 0,023 mA | 5/220 | Dit getal is de stroom in ampère, niet in mA.
U $I=\frac{V}{R}=\frac{5,0}{220}=0,023$ A, dus 23 mA.
B 14

#f13 4.4.4 r
V Bekijk het (I,V)-diagram van een weerstand. Hoe groot is de weerstand?
G 0 12 2 / 0 0.6 0.1 / 0,0 12,0.6 / V (V) / I (A)
= 20 Ω | 12[V]/(0.6[A])
x 0,050 Ω | 0.6/12 | Dit is de helling van de grafiek. Dat is de geleidbaarheid in siemens.
x 7,2 Ω | 12*0.6 | Dit getal is het vermogen bij 12 V in watt.
U $R=\frac{V}{I}=\frac{12}{0,60}=20$ Ω. Let op welke grootheid op welke as staat.
B 14

#f14 4.4.4 i
V Het (I,V)-diagram van een gloeilamp gaat door de oorsprong en buigt af: bij hogere spanning loopt de lijn steeds minder steil. I staat verticaal. Wat klopt?
= de weerstand neemt toe, want de gloeidraad wordt heter
x de weerstand neemt af, want de gloeidraad wordt heter | Bij een metaal neemt de weerstand juist toe met de temperatuur.
x de weerstand is constant, want de grafiek gaat door de oorsprong | Daarvoor moet de grafiek ook recht zijn.
x de stroom neemt af bij hogere spanning | De lijn stijgt nog steeds, alleen minder snel.
U $R=\frac{V}{I}$ wordt groter als $I$ minder snel groeit dan $V$. Een gloeilamp is niet-ohms.
B 14

#f15 4.4.4 i p3
V Welke component is ohms?
= een constantaandraad waarvan de stroom recht evenredig is met de spanning
x een ledlampje dat pas vanaf ongeveer 2 V stroom doorlaat | De verhouding tussen spanning en stroom is niet constant.
x een NTC-weerstand die door de stroom opwarmt | De weerstand daalt bij opwarmen, dus de grafiek buigt.
x een gloeilamp die van koud naar wit gloeiend gaat | De weerstand neemt sterk toe met de temperatuur.
U Een component is ohms als $\frac{V}{I}$ constant is. De (I,V)-grafiek is dan een rechte lijn door de oorsprong.
B 14

#f16 4.4.5 r
V Twee weerstanden van 30 Ω en 60 Ω staan parallel. Hoe groot is de vervangingsweerstand?
= 20 Ω | 1/(1/30[Ω]+1/60[Ω])
x 90 Ω | 90 | Dit is de vervangingsweerstand in serie.
x 45 Ω | 45 | Dit is het gemiddelde. Parallel is het resultaat altijd kleiner dan de kleinste weerstand.
x 0,050 Ω | 1/30+1/60 | Dit is de geleidbaarheid in siemens. Je moet nog omkeren.
U $\frac{1}{R_p}=\frac{1}{30}+\frac{1}{60}=\frac{3}{60}$, dus $R_p=20$ Ω.
B 14

#f17 4.4.5 i
V Drie gelijke lampjes L1, L2 en L3 zijn in serie op een ideale spanningsbron aangesloten. Je sluit L2 kort met een draad. Wat gebeurt er?
= L2 gaat uit, L1 en L3 branden feller
x alle lampjes gaan uit | De kring blijft gesloten via de draad.
x L2 gaat uit, L1 en L3 branden zwakker | De totale weerstand wordt kleiner, dus de stroom groter.
x L2 gaat uit, L1 en L3 branden even fel als eerst | De bronspanning verdeelt zich nu over twee lampjes in plaats van drie.
U Er staat geen spanning meer over L2. Over L1 en L3 komt elk de helft van de bronspanning in plaats van een derde.
B 14

#f18 4.4.5 r
V Drie weerstanden van 10 Ω, 20 Ω en 30 Ω staan in serie op 12 V. Hoe groot is de spanning over de weerstand van 20 Ω?
= 4,0 V | 12[V]*20[Ω]/(60[Ω])
x 12 V | 12 | Dat geldt bij een parallelschakeling.
x 6,0 V | 12*30/60 | Dit is de spanning over de weerstand van 30 Ω.
x 0,60 V | 12/20 | Hier is de bronspanning door 20 Ω gedeeld. Dat is geen spanning.
U $I=\frac{12}{60}=0,20$ A. $V=0,20\cdot 20=4,0$ V. De spanning verdeelt zich naar verhouding van de weerstanden.
B 14

#f19 4.4.5 r p1
V Op een bron van 24 V staat een weerstand van 5,0 Ω in serie met twee parallelle weerstanden van elk 6,0 Ω. Hoe groot is de stroom die de bron levert?
= 3,0 A | 24[V]/(5[Ω]+3[Ω])
x 1,4 A | 24/17 | Hier zijn alle weerstanden opgeteld alsof ze in serie staan.
x 1,5 A | 1.5 | Dit is de stroom door één van de parallelle weerstanden.
x 4,8 A | 24/5 | Hier is alleen de weerstand van 5,0 Ω meegenomen.
U Parallel: $\frac{6,0}{2}=3,0$ Ω. Totaal: 8,0 Ω. $I=\frac{24}{8,0}=3,0$ A.
B 14

#f20 4.4.6 r
V Een draad heeft een weerstand van 40 Ω. Hoe groot is de geleidbaarheid?
= 0,025 S | 1/(40[Ω])
x 40 S | 40 | Geleidbaarheid is het omgekeerde van weerstand.
x 0,25 S | 10/40 | Hier is een factor 10 te veel: $\frac{1}{40}$ is 0,025.
U $G=\frac{1}{R}=\frac{1}{40}=0,025$ S, dus 25 mS.
B 0

#f21 4.4.6 i
V Je sluit steeds meer apparaten parallel aan op een spanningsbron. Wat gebeurt er met de totale geleidbaarheid en de totale weerstand?
= de geleidbaarheid neemt toe, de weerstand neemt af
x de geleidbaarheid neemt af, de weerstand neemt toe | Dat gebeurt als je apparaten in serie zet.
x de geleidbaarheid en de weerstand nemen allebei toe | Ze zijn elkaars omgekeerde en veranderen dus tegengesteld.
U Elke extra tak geeft de stroom een extra weg. Parallel tel je geleidbaarheden gewoon op.
B 14

#f22 4.4.6 r
V Drie takken met een geleidbaarheid van 0,020 S, 0,030 S en 0,050 S staan parallel. Hoe groot is de totale weerstand?
= 10 Ω | 1/(0.02[S]+0.03[S]+0.05[S])
x 0,10 Ω | 0.1 | Dit getal is de totale geleidbaarheid in S. Je moet nog omkeren.
x 1,0·10^2 Ω | 1/0.02+1/0.03+1/0.05 | Hier zijn de losse weerstanden opgeteld, alsof ze in serie staan.
U Parallel: $G=0,020+0,030+0,050=0,10$ S. $R=\frac{1}{G}=10$ Ω.
B 14

#f23 4.4.7 r
V Een koperdraad is 50 m lang en heeft een doorsnede van 2,5 mm^2. De soortelijke weerstand is 1,7·10^-8 Ω·m. Hoe groot is de weerstand?
= 0,34 Ω | 1.7e-8[Ω·m]*50[m]/(2.5[mm^2])
x 3,4·10^-7 Ω | 1.7e-8*50/2.5 | De doorsnede is niet omgerekend naar m^2.
x 3,4·10^-4 Ω | 1.7e-8*50/2.5e-3 | Hier is mm^2 omgerekend met 10^-3. Bij oppervlakte is dat 10^-6.
U $R=\rho\frac{L}{A}=1,7\cdot 10^{-8}\cdot\frac{50}{2,5\cdot 10^{-6}}=0,34$ Ω.
B 14

#f24 4.4.7 i
V Een draad wordt vervangen door een draad van hetzelfde materiaal en dezelfde lengte, met een twee keer zo grote diameter. Wat gebeurt er met de weerstand?
= die wordt 4 keer zo klein
x die wordt 2 keer zo klein | De oppervlakte hangt af van het kwadraat van de diameter.
x die wordt 4 keer zo groot | Een dikkere draad geleidt juist beter.
x die blijft gelijk, want het materiaal is gelijk | Alleen de soortelijke weerstand blijft gelijk.
U $A=\frac{1}{4}\pi d^2$ wordt 4 keer zo groot. Met $R=\rho\frac{L}{A}$ wordt $R$ 4 keer zo klein.
B 14

#f25 4.4.7 i
V Je knipt een koperdraad doormidden. Wat geldt voor één helft vergeleken met de hele draad?
= de weerstand is gehalveerd, de soortelijke weerstand is gelijk
x de weerstand en de soortelijke weerstand zijn allebei gehalveerd | De soortelijke weerstand is een stofeigenschap.
x de weerstand is gelijk, de soortelijke weerstand is gehalveerd | De begrippen zijn verwisseld.
U De soortelijke weerstand hoort bij het materiaal, de weerstand bij het voorwerp. De lengte halveert, dus $R$ ook.
B 14

#f26 4.4.7 r p2
V Een draad van 2,0 m met een diameter van 0,40 mm heeft een weerstand van 7,8 Ω. Hoe groot is de soortelijke weerstand?
= 4,9·10^-7 Ω·m | 7.8[Ω]*pi*(0.2[mm])^2/(2[m])
x 2,0·10^-6 Ω·m | 7.8*pi*(0.4e-3)^2/2 | Hier is de diameter als straal gebruikt.
x 6,2·10^-7 Ω·m | 7.8*(0.4e-3)^2/2 | Hier is het kwadraat van de diameter als oppervlakte genomen.
x 9,8·10^-7 Ω·m | 7.8*pi*(0.2e-3)^2 | De lengte is vergeten.
U $A=\pi\cdot(0,20\cdot 10^{-3})^2=1,26\cdot 10^{-7}$ m^2. $\rho=\frac{RA}{L}=\frac{7,8\cdot 1,26\cdot 10^{-7}}{2,0}=4,9\cdot 10^{-7}$ Ω·m. Dat past bij constantaan.
B 14

#f27 4.4.8 r s3
V De effectieve waarde van de netspanning is 230 V. Hoe groot is de maximale waarde bij een sinusvormige spanning?
= 325 V | 230[V]*sqrt(2)
x 163 V | 230/sqrt(2) | Hier is gedeeld. De maximale waarde is juist groter dan de effectieve.
x 460 V | 460 | De factor is √2, niet 2.
x 230 V | 230 | Dit is de effectieve waarde zelf.
U $V_0=V_{rms}\sqrt{2}=230\cdot 1,41=325$ V.
B 14

#f28 4.4.8 k
V Wat betekent de effectieve waarde van een wisselspanning?
= de gelijkspanning die in dezelfde weerstand gemiddeld evenveel vermogen geeft
x de gemiddelde waarde van de spanning over een hele periode | Dat gemiddelde is nul, want de spanning is even vaak positief als negatief.
x de grootste waarde die de spanning bereikt | Dat is de maximale waarde of amplitude.
U Het vermogen hangt af van $V^2$. De effectieve waarde is de wortel uit het gemiddelde van $V^2$ (rms).
B 14

#f29 4.4.8 r
V Een sinusvormige wisselspanning met een maximale waarde van 20 V staat over een weerstand van 50 Ω. Hoe groot is het gemiddelde vermogen?
= 4,0 W | (20[V]/sqrt(2))^2/(50[Ω])
x 8,0 W | 400/50 | Dit is het maximale vermogen. Hier is de maximale spanning gebruikt.
x 0,40 W | 20/50 | Dit getal is de maximale stroom in ampère.
x 2,0 W | 100/50 | Hier is de spanning gehalveerd. De effectieve waarde is de maximale waarde gedeeld door √2.
U $V_{rms}=\frac{20}{\sqrt{2}}=14,1$ V. $P=\frac{14,1^2}{50}=4,0$ W: de helft van het maximale vermogen.
B 14

#f30 4.4.8 r p3
V Door een straalkachel van 1,5 kW op 230 V (effectief) loopt een sinusvormige wisselstroom. Hoe groot is de maximale waarde van de stroom?
= 9,2 A | 1.5[kW]/(230[V])*sqrt(2)
x 6,5 A | 1500/230 | Dit is de effectieve waarde.
x 4,6 A | 1500/230/sqrt(2) | Hier is gedeeld door √2 in plaats van vermenigvuldigd.
x 13 A | 2*1500/230 | De factor is √2, niet 2.
U $I_{rms}=\frac{1500}{230}=6,5$ A. $I_0=6,5\cdot\sqrt{2}=9,2$ A.
B 14

#f31 4.4.9 r
V Op een waterkoker staat 230 V en 2,0 kW. Hoe groot is de weerstand van het verwarmingselement tijdens gebruik?
= 26 Ω | (230[V])^2/(2[kW])
x 0,12 Ω | 230/2000 | De spanning is niet gekwadrateerd.
x 8,7 Ω | 2000/230 | Dit getal is de stroom in ampère.
x 0,038 Ω | 2000/230^2 | De breuk is omgekeerd.
U $R=\frac{V^2}{P}=\frac{230^2}{2000}=26$ Ω.
B 14

#f32 4.4.9 r
V Een televisie van 80 W staat 5,0 uur per dag aan. Hoeveel energie verbruikt hij in 30 dagen?
= 12 kWh | 80[W]*150[uur]
x 0,40 kWh | 0.08*5 | Dit is het verbruik per dag.
x 1,2·10^4 kWh | 80*150 | Het vermogen is niet omgerekend naar kW.
x 43 kWh | 80*150*3600/1e6 | Dit getal is de energie in MJ.
U $E=Pt=0,080\cdot 150=12$ kWh.
B 0

#f33 4.4.9 i
V Twee weerstanden van 10 Ω en 20 Ω staan parallel op dezelfde spanningsbron. Welke weerstand zet het meeste vermogen om?
= die van 10 Ω
x die van 20 Ω | Dat geldt in serie, want dan is de stroom gelijk en $P=I^2R$.
x allebei evenveel | De spanning is gelijk, maar de stroom niet.
U Parallel is de spanning gelijk. Gebruik dan $P=\frac{V^2}{R}$: de kleinste weerstand krijgt het meeste vermogen.
B 14

#f34 4.4.9 r p1
V Een hoogspanningslijn heeft een weerstand van 5,0 Ω en vervoert 10 MW. De spanning is 100 kV. Hoe groot is het vermogensverlies in de lijn? Reken met $P=IV$.
= 50 kW | (10[MW]/(100[kV]))^2*5[Ω]
x 0,50 kW | 100*5/1000 | De stroom is niet gekwadrateerd. Dit getal is de spanningsval in kV.
x 2,0·10^6 kW | 1e10/5/1000 | Hier is de volle lijnspanning over de draad gezet. Over de draad zelf staat maar een klein deel.
x 0,10 kW | 0.1 | Dit getal is de stroom in kA.
U $I=\frac{10\cdot 10^{6}}{100\cdot 10^{3}}=100$ A. $P_{verlies}=I^2R=100^2\cdot 5,0=50$ kW.
B 14

#f35 4.4.10 i
V Door een defect raakt de fasedraad de metalen buitenkant van een wasmachine met randaarde. Wat is de taak van de aarddraad?
= de lekstroom direct naar de aarde leiden, zodat de beveiliging de stroom uitschakelt
x de stroom door het apparaat kleiner maken | De aarddraad voert bij normaal gebruik geen stroom en verandert niets aan het apparaat.
x de stroom terugleiden naar de meterkast bij normaal gebruik | Dat doet de nuldraad.
U Door de aarddraad loopt bij een defect meteen een stroom. De aardlekschakelaar of de zekering schakelt dan uit voordat iemand het apparaat aanraakt.
B 0

#f36 4.4.10 i
V Wanneer schakelt een aardlekschakelaar uit?
= als de stroom in de fasedraad en de nuldraad te veel van elkaar verschilt
x als de totale stroom in een groep te groot wordt | Dat doet de zekering of installatieautomaat.
x als de spanning in huis te hoog wordt | Een aardlekschakelaar vergelijkt stromen en meet geen spanning.
U Een verschil betekent dat er stroom weglekt, bijvoorbeeld door een persoon. In huis is de grens meestal 30 mA.
B 0

#f37 4.4.10 r
V Een groep is beveiligd met 16 A bij 230 V. Er staan al een oven van 2,0 kW en een lamp van 40 W aan. Hoeveel vermogen kan er nog bij? Neem de stroom en spanning in fase.
= 1,6 kW | 16[A]*230[V]-2040[W]
x 3,7 kW | 16*230/1000 | Dit is het totale vermogen van de groep.
x 5,7 kW | (16*230+2040)/1000 | Het vermogen dat al gebruikt wordt, is opgeteld in plaats van afgetrokken.
U Maximaal: $16\cdot 230=3680$ W. Over: $3680-2040=1640$ W, dus 1,6 kW.
B 14

#f38 4.4.10 i p2
V Iemand raakt met één hand de fasedraad aan en staat met blote voeten op een natte vloer. Welke beveiliging redt deze persoon het meest waarschijnlijk?
= de aardlekschakelaar, want er lekt stroom via het lichaam naar de aarde
x de zekering, want de stroom door het lichaam is groter dan 16 A | De stroom door het lichaam is veel kleiner, maar toch levensgevaarlijk.
x de randaarde van het stopcontact, want die leidt de stroom om de persoon heen | De persoon raakt de draad zelf aan, niet een geaard apparaat.
x de dubbele isolatie van de apparaten in huis | De persoon raakt een blote draad aan. Isolatie van apparaten helpt dan niet.
U Al rond 30 mA kan een stroom door het lichaam gevaarlijk zijn. Een zekering van 16 A merkt daar niets van.
B 0

#f39 4.4.10 i p3
V Waarom zijn de stopcontacten in een huis parallel aangesloten en niet in serie?
= dan krijgt elk apparaat de volle netspanning en werkt het onafhankelijk van de andere
x dan is de totale stroom kleiner | Parallel is de totale stroom juist de som van alle stromen.
x dan is de totale weerstand groter | Parallel wordt de totale weerstand kleiner bij elk extra apparaat.
x dan is er geen zekering nodig | Juist omdat de stroom oploopt, is een zekering nodig.
U In serie zouden de apparaten de 230 V moeten verdelen. Zet je er één uit, dan gaan ze allemaal uit.
B 14
`);
