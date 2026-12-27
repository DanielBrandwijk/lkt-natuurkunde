// 4.5 Magnetisch veld en 4.6 Inductie en wisselstroom. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#g01 4.5.1 i
V Wat gebeurt er in een stuk ijzer als je het magnetiseert?
= de magnetische gebiedjes (weissgebiedjes) gaan meer dezelfde kant op wijzen
x er stromen magnetische deeltjes van de magneet het ijzer in | Er gaat geen stof over. De gebiedjes zaten al in het ijzer.
x de noordpolen gaan naar de ene kant en de zuidpolen naar de andere | Losse polen bestaan niet. Elk gebiedje houdt zijn eigen noord- en zuidpool.
U In ongemagnetiseerd ijzer wijzen de gebiedjes alle kanten op en heffen ze elkaar op. Door ze te richten, ontstaat een veld naar buiten.
B 0

#g02 4.5.1 i
V Je breekt een staafmagneet doormidden. Wat krijg je?
= twee magneten met elk een noordpool en een zuidpool
x één stuk met alleen een noordpool en één met alleen een zuidpool | Losse magnetische polen zijn nog nooit gevonden.
x twee stukken die niet meer magnetisch zijn | De weissgebiedjes blijven in beide helften gericht.
U De magneet bestaat uit heel veel kleine gerichte magneetjes. Elke helft is daardoor weer een complete magneet.
B 0

#g03 4.5.1 i
V Je verhit een permanente magneet tot ver boven de curietemperatuur en laat hem afkoelen zonder magneetveld in de buurt. Wat is het gevolg?
= de magneet heeft zijn magnetisme grotendeels verloren
x de magneet is sterker geworden | Warmte brengt juist wanorde in de richting van de gebiedjes.
x er verandert niets, want het materiaal is hetzelfde | Het materiaal is hetzelfde, maar de ordening is verdwenen.
U Boven de curietemperatuur is de warmtebeweging te sterk voor de ordening. Bij afkoelen ontstaan gebiedjes in willekeurige richtingen.
B 0

#g04 4.5.2 i
V Een niet-gemagnetiseerde spijker wordt aangetrokken door de noordpool van een magneet. Wat gebeurt er als je de magneet omdraait en de zuidpool bij de spijker houdt?
= de spijker wordt ook aangetrokken
x de spijker wordt afgestoten | De spijker heeft geen vaste polen. De magneet bepaalt welke pool er ontstaat.
x er gebeurt niets | Door influentie wordt de spijker bij elke pool tijdelijk magnetisch.
U De dichtstbijzijnde kant van de spijker wordt altijd de tegengestelde pool. Daarom is er steeds aantrekking.
B 0

#g05 4.5.2 i
V Twee staven zien er gelijk uit. Ze trekken elkaar aan, welke uiteinden je ook bij elkaar houdt. Wat volgt hieruit?
= precies één van de staven is een permanente magneet
x beide staven zijn permanente magneten | Dan zouden bepaalde uiteinden elkaar afstoten.
x geen van beide staven is een permanente magneet | Dan zou er geen aantrekking zijn.
U De andere staaf is van een ferromagnetisch materiaal dat niet gemagnetiseerd is. Alleen afstoting bewijst dat twee voorwerpen allebei magneten zijn. Aantrekking kan ook door influentie komen.
B 0

#g06 4.5.2 i
V Aan een sterke magneet hangt een ketting van paperclips. Je haalt de bovenste paperclip van de magneet los. Waarom valt de ketting vrij snel uit elkaar?
= de paperclips waren door influentie tijdelijk magnetisch en verliezen dat grotendeels
x de paperclips stoten elkaar nu af | Zonder magneet is er vrijwel geen magnetisme meer, dus ook geen afstoting.
x de magneet heeft zijn kracht aan de paperclips afgegeven | Een magneet raakt niets kwijt bij influentie.
U Zacht ijzer is makkelijk te magnetiseren en verliest het ook weer makkelijk. Staal houdt meer magnetisme vast.
B 0

#g07 4.5.3 k
V Hoe lopen de magnetische veldlijnen van een staafmagneet?
= buiten de magneet van noord naar zuid, binnen de magneet van zuid naar noord
x buiten de magneet van zuid naar noord, binnen de magneet van noord naar zuid | De richting is omgekeerd. Een kompasnaald wijst buiten van de noordpool af.
x ze beginnen op de noordpool en eindigen op de zuidpool | Dat past bij elektrische veldlijnen. Magnetische veldlijnen zijn gesloten.
U Magnetische veldlijnen hebben geen begin of eind. Dat past bij het feit dat losse polen niet bestaan.
B 0

#g08 4.5.3 i
V Door een verticale draad loopt een stroom recht omhoog. Welke vorm en richting hebben de veldlijnen, van bovenaf gezien?
= cirkels om de draad, tegen de klok in
x cirkels om de draad, met de klok mee | Dat hoort bij een stroom omlaag. Controleer met je rechterhand: duim omhoog.
x rechte lijnen van de draad af | Dat past bij het elektrische veld van een geladen draad.
x rechte lijnen evenwijdig aan de draad | Dat past bij het veld binnen in een lange spoel, niet bij een draad.
U Rechterhandregel: wijst je duim met de stroom mee, dan krullen je vingers met het veld mee.
B 0

#g09 4.5.3 i
V Je kijkt tegen het uiteinde van een stroomspoel aan. De stroom loopt daar tegen de klok in. Welke pool is dit uiteinde?
= een noordpool
x een zuidpool | Bij een zuidpool loopt de stroom met de klok mee, als je ertegenaan kijkt.
x dat hangt af van het aantal windingen | Het aantal windingen bepaalt de sterkte, niet de richting.
U Krul de vingers van je rechterhand met de stroom mee. Je duim wijst dan naar je toe, en daar komen de veldlijnen naar buiten.
B 0

#g10 4.5.3 i p1
V Door twee evenwijdige draden loopt een stroom in dezelfde richting. Wat doen de draden?
= ze trekken elkaar aan
x ze stoten elkaar af | Dat gebeurt bij tegengestelde stromen.
x ze oefenen geen kracht op elkaar uit, want ze zijn neutraal | De kracht is magnetisch en komt van de stroom, niet van een netto lading.
x ze draaien tot ze loodrecht op elkaar staan | De krachten liggen in het vlak van de draden en geven bij evenwijdige draden geen draaiing.
U Draad 1 maakt een veld bij draad 2. Met de lorentzkracht volgt een kracht naar draad 1 toe, en andersom.
B 15

#g11 4.5.4 k
V Welke stoffen zijn bij kamertemperatuur ferromagnetisch?
= ijzer, nikkel en kobalt
x ijzer, koper en aluminium | Koper en aluminium worden niet merkbaar door een magneet aangetrokken.
x alle metalen | De meeste metalen zijn niet ferromagnetisch.
x ijzer, zilver en goud | Zilver en goud worden niet merkbaar door een magneet aangetrokken.
U Ook veel legeringen met deze stoffen zijn ferromagnetisch. Sommige soorten roestvast staal zijn dat juist niet.
B 0

#g12 4.5.4 i
V Waarom maak je de kern van een elektromagneet voor een schroothijskraan van zacht ijzer en niet van hard magneetstaal?
= zacht ijzer verliest zijn magnetisme vrijwel direct als de stroom uitgaat
x zacht ijzer blijft magnetisch als de stroom uitgaat | Dat is juist de eigenschap van hard magneetstaal. Het schroot zou dan blijven hangen.
x zacht ijzer geleidt de stroom van de spoel beter | De stroom loopt door de windingen, niet door de kern.
U Zacht ijzer versterkt het veld sterk en is makkelijk te ontmagnetiseren. Hard staal kies je voor permanente magneten.
B 0

#g13 4.5.4 i
V Je schuift een ijzeren kern in een stroomspoel. De stroom blijft gelijk. Waarom wordt het magnetische veld veel sterker?
= de weissgebiedjes in het ijzer richten zich en leveren zelf een veld in dezelfde richting
x het ijzer verkleint de weerstand van de spoel | De weerstand van de draad verandert niet en de stroom blijft gelijk.
x het ijzer houdt de elektronen in de spoel vast | De elektronen in de draad worden niet door de kern beïnvloed bij een constante stroom.
U Een ferromagnetische kern kan het veld honderden keren versterken, tot alle gebiedjes gericht zijn. Dan is het ijzer verzadigd.
B 0

#g14 4.5.5 r
V Door een lange rechte draad loopt 10 A. Hoe groot is de magnetische veldsterkte op 5,0 cm van de draad?
= 4,0·10^-5 T | mu*10[A]/(2*pi*5[cm])
x 1,3·10^-4 T | 1.2566e-6*10/(2*0.05) | De factor π in de noemer is vergeten.
x 4,0·10^-7 T | 1.2566e-6*10/(2*pi*5) | De afstand is niet omgerekend naar meter.
x 8,0·10^-4 T | 1.2566e-6*10/(2*pi*0.05^2) | De afstand is gekwadrateerd. Bij een rechte draad neemt het veld af met 1/r.
U $B=\frac{\mu_0I}{2\pi r}=\frac{4\pi\cdot 10^{-7}\cdot 10}{2\pi\cdot 0,050}=4,0\cdot 10^{-5}$ T.
B 15

#g15 4.5.5 r
V Een lange spoel zonder kern heeft 500 windingen en is 0,25 m lang. Er loopt 2,0 A door. Hoe groot is de magnetische veldsterkte in de spoel?
= 5,0 mT | 500*mu*2[A]/(0.25[m])
x 1,3 mT | 1.2566e-6*500*2*1000 | Er is niet door de lengte gedeeld.
x 0,010 mT | 1.2566e-6*2/0.25*1000 | Het aantal windingen is vergeten.
x 0,31 mT | 1.2566e-6*500*2*0.25*1000 | Hier is met de lengte vermenigvuldigd in plaats van erdoor gedeeld.
U $B=N\frac{\mu_0I}{L}=500\cdot\frac{4\pi\cdot 10^{-7}\cdot 2,0}{0,25}=5,0\cdot 10^{-3}$ T.
B 15

#g16 4.5.5 i
V Je hebt een lange spoel. Je maakt het aantal windingen én de lengte twee keer zo groot, bij dezelfde stroom. Wat gebeurt er met de veldsterkte in de spoel?
= die blijft gelijk
x die wordt 2 keer zo groot | Hier is alleen het aantal windingen meegenomen.
x die wordt 2 keer zo klein | Hier is alleen de lengte meegenomen.
x die wordt 4 keer zo groot | Een grotere lengte maakt het veld juist zwakker.
U Het gaat om het aantal windingen per meter: $B=N\frac{\mu_0I}{L}$. Die verhouding verandert niet.
B 15

#g17 4.5.5 r p2
V Door twee evenwijdige lange draden op 10 cm van elkaar loopt 6,0 A in tegengestelde richting. Hoe groot is de magnetische veldsterkte precies midden tussen de draden?
= 4,8·10^-5 T | 2*mu*6[A]/(2*pi*5[cm])
x 0 T | 0 | Dat geldt bij stromen in dezelfde richting. Hier versterken de velden elkaar.
x 2,4·10^-5 T | 1.2566e-6*6/(2*pi*0.05) | Dit is het veld van één draad.
x 1,2·10^-5 T | 1.2566e-6*6/(2*pi*0.1) | Dit is het veld van één draad op 10 cm. Het midden ligt op 5,0 cm.
U Tussen de draden wijzen beide velden dezelfde kant op. $2\cdot 2,4\cdot 10^{-5}=4,8\cdot 10^{-5}$ T.
B 15

#g18 4.5.6 r
V Een draad van 0,20 m staat loodrecht op een magnetisch veld van 0,50 T. Er loopt 3,0 A door. Hoe groot is de lorentzkracht?
= 0,30 N | 3[A]*0.2[m]*0.5[T]
x 1,2 N | 3*0.2/0.5 | Hier is door de veldsterkte gedeeld.
x 7,5 N | 3*0.5/0.2 | Hier is door de lengte gedeeld.
x 0 N | 0 | Dat geldt als de draad evenwijdig aan het veld ligt.
U $F=ILB\sin\theta=3,0\cdot 0,20\cdot 0,50\cdot 1=0,30$ N.
B 15

#g19 4.5.6 i
V Een elektron beweegt naar rechts. Het magnetische veld wijst het papier in. Welke kant wijst de lorentzkracht op het elektron?
= naar de onderkant van het papier
x naar de bovenkant van het papier | Dat geldt voor een positief deeltje. Een elektron is negatief.
x het papier in | De kracht staat altijd loodrecht op het veld.
x naar links | De kracht staat altijd loodrecht op de snelheid en remt het deeltje dus niet af.
U Bepaal eerst de richting voor een positieve lading: naar boven. Draai die om voor het elektron.
B 15

#g20 4.5.6 i
V Een geladen deeltje beweegt loodrecht op een homogeen magnetisch veld. Wat gebeurt er met de kinetische energie door de lorentzkracht?
= die blijft gelijk
x die neemt toe, want er werkt een kracht op het deeltje | De kracht staat loodrecht op de snelheid en verricht geen arbeid.
x die neemt af, want het deeltje wordt afgebogen | Afbuigen verandert de richting, niet de grootte van de snelheid.
U De lorentzkracht werkt als middelpuntzoekende kracht. Het deeltje beschrijft een cirkel met constante snelheid.
B 15

#g21 4.5.6 i p1
V Een proton en een alfadeeltje (twee keer de lading en ongeveer vier keer de massa van een proton) bewegen even snel, loodrecht op hetzelfde magnetische veld. Hoe groot is de straal van de baan van het alfadeeltje vergeleken met die van het proton?
= 2 keer zo groot
x 4 keer zo groot | Hier is alleen de massa meegenomen.
x 2 keer zo klein | Hier is alleen de lading meegenomen.
x 8 keer zo groot | Een grotere lading maakt de straal juist kleiner.
U $r=\frac{mv}{qB}$. De teller wordt 4 keer en de noemer 2 keer zo groot.
B 15

#g22 4.5.6 r p3
V Een elektron beweegt met 2,0·10^7 m/s loodrecht op een homogeen magnetisch veld. De baan is een cirkel met een straal van 5,0 cm. Hoe groot is de veldsterkte?
= 2,3 mT | me*2e7[m/s]/(qe*5[cm])
x 4,2·10^3 mT | 1.6726e-27*2e7/(1.602e-19*0.05)*1000 | Hier is de massa van het proton gebruikt.
x 0,023 mT | 9.109e-31*2e7/(1.602e-19*5)*1000 | De straal is niet omgerekend naar meter.
x 4,5·10^7 mT | 9.109e-31*2e7^2/(1.602e-19*0.05)*1000 | Hier is de snelheid gekwadrateerd. Bij het gelijkstellen valt één factor v weg.
U $qvB=\frac{mv^2}{r}$, dus $B=\frac{mv}{qr}=\frac{9,11\cdot 10^{-31}\cdot 2,0\cdot 10^{7}}{1,60\cdot 10^{-19}\cdot 0,050}=2,3\cdot 10^{-3}$ T.
B 15

#g23 4.5.7 r
V Een spoel van 50 windingen met een oppervlakte van 4,0 cm^2 staat in een veld van 0,30 T. Er loopt 2,0 A door. Hoe groot is het maximale krachtmoment?
= 0,012 N·m | 50*2[A]*4[cm^2]*0.3[T]
x 2,4·10^-4 N·m | 2*4e-4*0.3 | Het aantal windingen is vergeten.
x 1,2 N·m | 50*2*0.04*0.3 | Hier is cm^2 omgerekend met een factor 100. Bij oppervlakte is dat 10 000.
U $M=NIAB=50\cdot 2,0\cdot 4,0\cdot 10^{-4}\cdot 0,30=0,012$ N·m.
B 15

#g24 4.5.7 i
V Een draadraam waar stroom door loopt, kan draaien in een homogeen magnetisch veld. In welke stand is het krachtmoment het grootst?
= als het vlak van het raam evenwijdig is aan het veld
x als het vlak van het raam loodrecht op het veld staat | De krachten trekken het raam dan alleen uit elkaar. Hun werklijnen geven geen moment.
x het krachtmoment is in elke stand even groot | De krachten blijven gelijk, maar de arm verandert.
U $M=NIAB\sin\varphi$, met φ de hoek tussen het veld en de normaal. Ligt het vlak langs het veld, dan is φ 90°.
B 15

#g25 4.5.7 r
V Bij een stroomspoel is het maximale krachtmoment 0,080 N·m. De normaal van de spoel maakt nu een hoek van 30° met het veld. Hoe groot is het krachtmoment?
= 0,040 N·m | 0.08[N·m]*sin(30)
x 0,069 N·m | 0.08*cos(30) | Hier is de cosinus gebruikt. Die hoort bij de hoek tussen het veld en het vlak van de spoel.
x 0,080 N·m | 0.08 | Dit geldt alleen als de normaal loodrecht op het veld staat.
x 0,046 N·m | 0.08*tan(30) | Hier is de tangens gebruikt.
U $M=NIAB\sin\varphi=0,080\cdot\sin 30°=0,040$ N·m.
B 15

#g26 4.5.7 i p2
V Je verdubbelt van een rechthoekige stroomspoel zowel het aantal windingen als de lengte van alle zijden. Stroom, veld en stand blijven gelijk. Hoeveel keer zo groot wordt het krachtmoment?
= 8 keer
x 4 keer | De oppervlakte wordt al 4 keer zo groot. De windingen geven nog een factor 2.
x 2 keer | Hier is alleen het aantal windingen meegenomen.
x 6 keer | De factoren moet je vermenigvuldigen, niet optellen.
U De oppervlakte wordt $2^2=4$ keer zo groot en $N$ 2 keer. $M=NIAB\sin\varphi$ wordt $2\cdot 4=8$ keer zo groot.
B 15

#g27 4.5.2 i p3
V Je houdt een uiteinde van een staaf bij de noordpool van een kompasnaald en daarna hetzelfde uiteinde bij de zuidpool van de naald. Beide keren is er aantrekking. Wat is de staaf?
= een ijzeren staaf die niet of nauwelijks gemagnetiseerd is
x een permanente magneet met de noordpool aan dat uiteinde | Die zou de noordpool van de naald afstoten.
x een permanente magneet met de zuidpool aan dat uiteinde | Die zou de zuidpool van de naald afstoten.
x een koperen staaf | Koper is niet ferromagnetisch en trekt een stilstaande naald niet merkbaar aan.
U De naald magnetiseert het ijzer door influentie. Bij elke pool van de naald ontstaat in de staaf de tegengestelde pool.
B 0

#h01 4.6.1 r
V Een ideale transformator heeft 1000 primaire en 50 secundaire windingen. De primaire wisselspanning is 230 V. Hoe groot is de secundaire spanning?
= 12 V | 230[V]*50/1000
x 4,6·10^3 V | 230*1000/50 | De verhouding is omgekeerd. Minder windingen geeft een lagere spanning.
x 4,6 V | 230/50 | Hier is het aantal primaire windingen niet meegenomen.
x 2,3·10^2 V | 230 | De spanning verandert met de verhouding van de windingen.
U $V_s=V_p\frac{N_s}{N_p}=230\cdot\frac{50}{1000}=11,5$ V, afgerond 12 V.
B 16

#h02 4.6.1 i
V Je sluit de primaire spoel van een transformator aan op een gelijkspanning van 12 V. Wat is de secundaire spanning, een tijdje na het inschakelen?
= nul
x een gelijkspanning volgens de verhouding van de windingen | Zonder verandering van de flux is er geen inductie.
x een wisselspanning volgens de verhouding van de windingen | Een constante stroom geeft een constant veld, geen wisselend veld.
U Een transformator werkt alleen als de flux verandert. Alleen tijdens het in- en uitschakelen is er even een spanning.
B 15

#h03 4.6.1 r
V Een ideale transformator zet 230 V om in 11,5 V. Op de secundaire kant is een lamp aangesloten waar 4,0 A door loopt. Hoe groot is de primaire stroom?
= 0,20 A | 4[A]*11.5[V]/(230[V])
x 80 A | 4*230/11.5 | De verhouding is omgekeerd. Aan de kant met de hoge spanning is de stroom klein.
x 4,0 A | 4 | Het vermogen is aan beide kanten gelijk, de stroom niet.
U Vermogen in is vermogen uit: $230\cdot I_p=11,5\cdot 4,0$. Dus $I_p=0,20$ A.
B 16

#h04 4.6.1 i p1
V Waarom wordt elektrische energie over lange afstand met een hoge spanning vervoerd?
= bij hetzelfde vermogen is de stroom dan kleiner, zodat er minder warmte in de kabels ontstaat
x bij een hogere spanning is de weerstand van de kabels kleiner | De weerstand hangt af van materiaal, lengte en dikte, niet van de spanning.
x bij een hogere spanning bewegen de elektronen sneller, zodat de energie eerder aankomt | De stroom is juist kleiner. Snelheid van aankomst speelt geen rol.
x bij een hogere spanning is de stroom ook groter, zodat er meer vermogen wordt vervoerd | Bij een vast vermogen hoort bij een hogere spanning een kleinere stroom.
U $P=IV$ ligt vast. Tien keer zoveel spanning geeft tien keer zo weinig stroom en, met $I^2R$, honderd keer zo weinig verlies.
B 14

#h05 4.6.2 i
V Bij een fietsdynamo draait een magneet in een spoel. Je gaat twee keer zo snel fietsen. Wat gebeurt er met de opgewekte spanning als er niets is aangesloten?
= de maximale spanning en de frequentie worden allebei 2 keer zo groot
x alleen de frequentie wordt 2 keer zo groot | De flux verandert ook sneller, dus neemt de spanning toe.
x alleen de maximale spanning wordt 2 keer zo groot | De magneet draait vaker per seconde rond, dus de frequentie neemt ook toe.
U $V_{ind}=NAB\omega\sin(\omega t)$. De hoeksnelheid ω bepaalt zowel de amplitude als de frequentie.
B 15

#h06 4.6.2 i
V Een magneet staat stil in een spoel. Wat meet een spanningsmeter op de spoel?
= niets, want de flux in de spoel verandert niet
x een constante spanning, want er is een magnetisch veld in de spoel | Een veld alleen is niet genoeg. De flux moet veranderen.
x een constante spanning die langzaam afneemt | Er is ook aan het begin geen spanning zolang de magneet stilstaat.
U Inductiespanning hoort bij fluxverandering. Beweeg je de magneet of de spoel, dan slaat de meter uit.
B 15

#h07 4.6.2 i
V Een dynamo op je fiets draait zwaarder als je de lamp aanzet. Waarom?
= de stroom door de spoel geeft een magnetische kracht die de draaiing tegenwerkt
x de lamp verbruikt lading, die de dynamo moet aanvullen | Lading wordt niet verbruikt. Het gaat om energie.
x de magneet wordt sterker door de stroom en trekt zwaarder aan de as | De permanente magneet verandert niet. Zonder lamp trekt hij even sterk.
U Wet van Lenz: de inductiestroom werkt zijn oorzaak tegen. De energie voor de lamp komt van jouw benen.
B 15

#h08 4.6.2 i p2
V Je wilt met een dynamo een hogere maximale spanning opwekken. Welke verandering helpt niet?
= de weerstand van de aangesloten lamp kleiner maken
x meer windingen op de spoel nemen | Dit helpt wel: de maximale spanning is evenredig met N.
x een sterkere magneet gebruiken | Dit helpt wel: de maximale spanning is evenredig met B.
x de dynamo sneller laten draaien | Dit helpt wel: de maximale spanning is evenredig met ω.
U De maximale inductiespanning is $NAB\omega$. Een kleinere weerstand geeft meer stroom, geen hogere inductiespanning.
B 15

#h09 4.6.3 i
V Een spoel draait met constante snelheid in een homogeen magnetisch veld. In welke stand is de opgewekte spanning het grootst?
= als het vlak van de spoel evenwijdig is aan het veld
x als het vlak van de spoel loodrecht op het veld staat | Dan is de flux maximaal, maar op dat moment verandert hij even niet.
x de spanning is in elke stand even groot | De flux verandert volgens een cosinus, dus niet steeds even snel.
U De spanning hangt af van hoe snel de flux verandert. Dat gaat het snelst als de flux door nul gaat.
B 15

#h10 4.6.3 r
V Een spoel van 200 windingen en 0,010 m^2 draait 50 keer per seconde rond in een homogeen veld van 0,10 T. Hoe groot is de maximale spanning?
= 63 V | 200*0.01[m^2]*0.1[T]*2*pi*50[Hz]
x 10 V | 200*0.01*0.1*50 | Hier is de frequentie als hoeksnelheid gebruikt. De factor 2π ontbreekt.
x 44 V | 200*0.01*0.1*2*pi*50/sqrt(2) | Dit is de effectieve waarde.
x 0,31 V | 0.01*0.1*2*pi*50 | Het aantal windingen is vergeten.
U $\omega=2\pi f=314$ rad/s. $V_{max}=NAB\omega=200\cdot 0,010\cdot 0,10\cdot 314=63$ V.
B 15

#h11 4.6.3 k
V Wat is het verschil tussen een generator en een elektromotor?
= een generator zet beweging om in elektrische energie, een motor doet het omgekeerde
x een generator zet elektrische energie om in beweging, een motor doet het omgekeerde | De omschrijvingen zijn verwisseld.
x een generator werkt met inductie en heeft geen magneetveld nodig, een motor wel | Beide hebben een magneetveld nodig.
U De bouw is vrijwel gelijk: een spoel in een magneetveld. Daarom kan een elektrische auto bij het remmen stroom opwekken.
B 0

#h12 4.6.3 r p3
V Een generator levert een sinusvormige spanning met een maximum van 40 V bij 25 omwentelingen per seconde. Je laat hem 40 keer per seconde draaien. Hoe groot wordt de maximale spanning?
= 64 V | 40[V]*40/25
x 25 V | 40*25/40 | De verhouding is omgekeerd. Sneller draaien geeft meer spanning.
x 40 V | 40 | Alleen de frequentie zou dan veranderen. De flux verandert ook sneller.
x 1,0·10^2 V | 40*(40/25)^2 | De spanning is evenredig met de hoeksnelheid, niet met het kwadraat.
U $V_{max}=NAB\omega$ is recht evenredig met ω: $40\cdot\frac{40}{25}=64$ V.
B 15

#h13 4.6.4 i
V Waarvoor dient de collector (commutator) in een gelijkstroommotor?
= hij keert de stroom in de spoel elke halve omwenteling om, zodat de motor dezelfde kant op blijft draaien
x hij maakt van de gelijkstroom een hogere spanning | De collector verandert de richting van de stroom in de spoel, niet de spanning.
x hij houdt de stroom in de spoel steeds in dezelfde richting | Dan zou het krachtmoment na een halve omwenteling omdraaien en ging de spoel heen en weer.
U Zonder omkering trekt het moment de spoel telkens terug naar de evenwichtsstand.
B 0

#h14 4.6.4 i
V Waarom loopt er door een elektromotor bij het starten een veel grotere stroom dan op volle snelheid?
= bij het starten is er nog geen tegenspanning door inductie
x bij het starten is de weerstand van de spoel veel kleiner | De draad is wel kouder, maar dat verklaart maar een klein deel van het verschil.
x bij het starten is de bronspanning hoger | De bronspanning is vrijwel gelijk of zakt zelfs iets in.
U Een draaiende motor werkt ook als dynamo. De inductiespanning werkt de bronspanning tegen, zodat de stroom daalt.
B 15

#h15 4.6.4 r
V Een gelijkstroommotor op 12 V heeft een spoelweerstand van 2,0 Ω. Op volle snelheid is de tegenspanning 9,0 V. Hoe groot is de stroom?
= 1,5 A | (12[V]-9[V])/(2[Ω])
x 6,0 A | 12/2 | Dit is de stroom als de motor stilstaat, zonder tegenspanning.
x 4,5 A | 9/2 | Hier is alleen de tegenspanning gebruikt.
x 11 A | 21/2 | De spanningen zijn opgeteld in plaats van afgetrokken.
U Over de weerstand blijft $12-9,0=3,0$ V over. $I=\frac{3,0}{2,0}=1,5$ A.
B 14

#h16 4.6.4 i p1
V Een elektrische boormachine loopt vast terwijl hij aanstaat. Waarom kan de motor dan doorbranden?
= de tegenspanning valt weg, zodat de stroom en de warmteontwikkeling sterk toenemen
x de tegenspanning wordt groter, zodat de stroom sterk toeneemt | Een stilstaande spoel wekt geen tegenspanning op. Een grotere tegenspanning zou de stroom juist verkleinen.
x de weerstand van de spoel valt weg, zodat er kortsluiting ontstaat | De draad heeft nog steeds zijn weerstand.
x de wrijving in de motor neemt toe doordat hij stilstaat | Als niets beweegt, ontstaat er geen wrijvingswarmte in de motor.
U Zonder draaiing geldt $I=\frac{V}{R}$ met de kleine spoelweerstand. De warmte neemt toe met $I^2R$.
B 15

#h17 4.6.5 r
V Een lus van 0,020 m^2 staat in een veld van 0,50 T. De normaal van de lus maakt een hoek van 60° met het veld. Hoe groot is de flux?
= 5,0·10^-3 Wb | 0.5[T]*0.02[m^2]*cos(60)
x 8,7·10^-3 Wb | 0.01*sin(60) | Hier is de sinus gebruikt. Die hoort bij de hoek tussen het veld en het vlak.
x 0,010 Wb | 0.01 | De hoek is niet meegenomen.
x 0,017 Wb | 0.01*tan(60) | Hier is de tangens gebruikt.
U $\Phi=BA\cos\varphi=0,50\cdot 0,020\cdot\cos 60°=5,0\cdot 10^{-3}$ Wb.
B 15

#h18 4.6.5 i
V Wanneer is de magnetische flux door een vlakke lus nul, terwijl er wel een homogeen veld is?
= als het vlak van de lus evenwijdig is aan het veld
x als het vlak van de lus loodrecht op het veld staat | Dan gaan er juist zoveel mogelijk veldlijnen door de lus.
x als de lus stilstaat | Dan is de inductiespanning nul, niet de flux.
U Flux telt de veldlijnen die door de lus gaan. Ligt het vlak langs het veld, dan scheren ze erlangs.
B 15

#h19 4.6.5 k
V Welke eenheid is gelijk aan 1 weber?
= 1 V·s
x 1 V/s | Bij de wet van Faraday is flux spanning keer tijd, niet spanning gedeeld door tijd.
x 1 T/m^2 | Flux is veldsterkte keer oppervlakte, dus T·m^2.
x 1 N/(A·m) | Dit is de tesla.
U Uit $V_{ind}=\frac{\Delta\Phi}{\Delta t}$ volgt dat Wb gelijk is aan V·s. Ook geldt 1 Wb = 1 T·m^2.
B 15

#h20 4.6.6 r
V De flux door een spoel van 100 windingen neemt in 0,20 s gelijkmatig af van 5,0·10^-3 Wb naar nul. Hoe groot is de inductiespanning?
= 2,5 V | 100*5e-3[Wb]/(0.2[s])
x 0,025 V | 5e-3/0.2 | Het aantal windingen is vergeten.
x 0,10 V | 100*5e-3*0.2 | Hier is met de tijd vermenigvuldigd in plaats van gedeeld.
x 0,50 V | 100*5e-3 | De tijd is vergeten.
U $V_{ind}=N\frac{\Delta\Phi}{\Delta t}=100\cdot\frac{5,0\cdot 10^{-3}}{0,20}=2,5$ V.
B 15

#h21 4.6.6 r
V Bekijk het (Φ,t)-diagram van één winding. Hoe groot is de inductiespanning tussen t = 4 s en t = 6 s, zonder op het teken te letten?
G 0 6 1 / 0 10 2 / 0,0 2,8 4,8 6,0 / t (s) / Φ (Wb)
= 4,0 V | 8[Wb]/(2[s])
x 0 V | 0 | Dat geldt tussen t = 2 s en t = 4 s, als de flux niet verandert.
x 8,0 V | 8 | Dit is de verandering van de flux. Je moet nog door de tijd delen.
x 1,3 V | 8/6 | Hier is door 6 s gedeeld. Dit stuk duurt maar 2 s.
U De spanning is de helling van de (Φ,t)-grafiek: $\frac{8}{2}=4,0$ V.
B 15

#h22 4.6.6 i
V Je laat een magneet door een spoel vallen. Waarom is de tweede spanningspiek, bij het verlaten van de spoel, hoger en korter dan de eerste?
= de magneet beweegt sneller, zodat de flux sneller verandert
x de magneet is door de spoel sterker geworden | De magneet verandert niet.
x de zwaartekracht op de magneet is onderaan groter | De zwaartekracht is vrijwel gelijk. De snelheid is groter.
U De twee pieken hebben ook een tegengesteld teken: eerst neemt de flux toe, daarna af. De oppervlakte onder beide pieken is even groot.
B 15

#h23 4.6.6 r p2
V Een spoel heeft 40 windingen met een oppervlakte van 25 cm^2. Het vlak van de windingen staat loodrecht op een homogeen veld. Het veld neemt in 0,10 s gelijkmatig toe van 0,20 T naar 0,60 T. Hoe groot is de inductiespanning?
= 0,40 V | 40*25[cm^2]*(0.6[T]-0.2[T])/(0.1[s])
x 0,60 V | 40*25e-4*0.6/0.1 | Hier is de eindwaarde gebruikt in plaats van de verandering.
x 0,010 V | 25e-4*0.4/0.1 | Het aantal windingen is vergeten.
x 40 V | 40*0.25*0.4/0.1 | Hier is cm^2 omgerekend met een factor 100. Bij oppervlakte is dat 10 000.
U $\Delta\Phi=25\cdot 10^{-4}\cdot 0,40=1,0\cdot 10^{-3}$ Wb. $V_{ind}=40\cdot\frac{1,0\cdot 10^{-3}}{0,10}=0,40$ V.
B 15

#h24 4.6.7 k
V Wat zegt de wet van Lenz?
= de inductiestroom heeft een richting die de fluxverandering tegenwerkt
x de inductiestroom heeft een richting die de fluxverandering versterkt | Dan zou de stroom zichzelf steeds groter maken. Dat is in strijd met energiebehoud.
x de inductiespanning is evenredig met de snelheid van de fluxverandering | Dat is de wet van Faraday.
U Het minteken in $V_{ind}=-N\frac{\Delta\Phi}{\Delta t}$ staat voor de wet van Lenz.
B 15

#h25 4.6.7 i
V Je trekt de noordpool van een magneet van een koperen ring weg. Welke pool ontstaat er aan de kant van de ring waar de magneet is?
= een zuidpool, zodat de magneet wordt teruggetrokken
x een noordpool, zodat de magneet wordt weggeduwd | Dat gebeurt als je de noordpool naar de ring toe beweegt.
x geen pool, want koper is niet magnetisch | Koper is niet ferromagnetisch, maar de inductiestroom maakt wel een magneetveld.
U De flux neemt af. De ring probeert die in stand te houden en trekt de magneet aan.
B 15

#h26 4.6.7 i
V Een sterke magneet valt door een verticale koperen buis veel langzamer dan door een plastic buis. Waarom?
= de vallende magneet wekt stromen op in het koper, en hun veld remt de magneet af
x koper trekt de magneet aan en houdt hem vast | Koper is niet ferromagnetisch. Een stilstaande magneet blijft er niet aan hangen.
x de wrijving met koper is groter dan met plastic | De magneet hoeft de buis niet eens te raken om af te remmen.
U Dit zijn wervelstromen. In plastic kunnen geen stromen lopen, dus is er geen remkracht.
B 15

#h27 4.6.7 i p3
V Een geleidende ring wordt met constante snelheid een gebied met een homogeen magnetisch veld in getrokken, erdoorheen en er weer uit. Het veld staat loodrecht op het vlak van de ring. Het gebied is breder dan de ring. Wanneer loopt er een inductiestroom?
= alleen tijdens het naar binnen en het naar buiten gaan
x de hele tijd dat de ring in het veld is | Als de ring helemaal in het homogene veld is, verandert de flux niet meer.
x alleen als de ring helemaal in het veld is | Juist dan is de flux constant en is er geen spanning.
x alleen tijdens het naar binnen gaan | Bij het naar buiten gaan verandert de flux ook. De stroom loopt dan andersom.
U Bewegen in een veld is niet genoeg. De flux door de ring moet veranderen.
B 15
`);
