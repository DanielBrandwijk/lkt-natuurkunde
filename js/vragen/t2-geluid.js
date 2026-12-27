// 3.2 Geluid. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#n01 3.2.1 r
V Een kleine luidspreker geeft 0,50 W aan geluid af, gelijkmatig in alle richtingen. Hoe groot is de geluidsintensiteit op 10 m?
= 4,0·10^-4 W/m^2 | 0.5[W]/(4*pi*(10[m])^2)
x 1,6·10^-3 W/m^2 | 0.5/(pi*100) | Hier is het oppervlak van een cirkel gebruikt. Het geluid verdeelt zich over een bol: 4πr².
x 5,0·10^-3 W/m^2 | 0.5/100 | De factor 4π is vergeten.
x 4,0·10^-3 W/m^2 | 0.5/(4*pi*10) | De afstand is niet gekwadrateerd.
U $I=\frac{P}{4\pi r^2}=\frac{0,50}{4\pi\cdot 10^2}=4,0\cdot 10^{-4}$ W/m^2.
B 12

#n02 3.2.1 i
V Je gaat 2 keer zo ver van een puntbron staan. Er is geen weerkaatsing. Wat gebeurt er met de geluidsintensiteit?
= die wordt 4 keer zo klein
x die wordt 2 keer zo klein | Het oppervlak van een bol groeit met het kwadraat van de straal.
x die wordt 8 keer zo klein | Het geluid verdeelt zich over het oppervlak van een bol, niet over de inhoud.
U $I=\frac{P}{4\pi r^2}$: hetzelfde vermogen gaat door een 4 keer zo groot oppervlak.
B 12

#n03 3.2.1 r
V Op een trommelvlies van 0,60 cm^2 valt geluid met een intensiteit van 1,0·10^-2 W/m^2. Hoeveel vermogen vangt het trommelvlies op?
= 6,0·10^-7 W | 1e-2[W/m^2]*0.6[cm^2]
x 6,0·10^-3 W | 1e-2*0.6 | De oppervlakte is niet omgerekend naar m^2.
x 6,0·10^-5 W | 1e-2*0.6e-2 | Hier is cm^2 omgerekend met een factor 100. Bij oppervlakte is dat 10 000.
U $P=IA=1,0\cdot 10^{-2}\cdot 6,0\cdot 10^{-5}=6,0\cdot 10^{-7}$ W.
B 12

#n04 3.2.1 r p1
V Op 5,0 m van een puntbron is de geluidsintensiteit 8,0·10^-3 W/m^2. Hoe groot is de intensiteit op 20 m?
= 5,0·10^-4 W/m^2 | 8e-3[W/m^2]*(5[m]/(20[m]))^2
x 2,0·10^-3 W/m^2 | 8e-3/4 | De afstand is 4 keer zo groot. De intensiteit is dan 16 keer zo klein.
x 1,3·10^-1 W/m^2 | 8e-3*16 | Verder weg wordt de intensiteit kleiner, niet groter.
U $8,0\cdot 10^{-3}\cdot\left(\frac{5,0}{20}\right)^2=5,0\cdot 10^{-4}$ W/m^2.
B 12

#n05 3.2.2 r d0
V De geluidsintensiteit is 2,0·10^-5 W/m^2. Hoe hoog is het geluidsniveau? Neem I₀ = 1,0·10^-12 W/m^2.
= 73 dB | 10[dB]*log(2e-5[W/m^2]/(1e-12[W/m^2]))
x 7 dB | log(2e7) | De factor 10 is vergeten. Dit is het niveau in bel.
x 168 dB | 10*ln(2e7) | Hier is de natuurlijke logaritme gebruikt in plaats van log met grondtal 10.
U $\beta=10\log\frac{2,0\cdot 10^{-5}}{1,0\cdot 10^{-12}}=10\cdot 7,3=73$ dB.
B 12

#n06 3.2.2 r
V Het geluidsniveau is 65 dB. Hoe groot is de geluidsintensiteit? Neem I₀ = 1,0·10^-12 W/m^2.
= 3,2·10^-6 W/m^2 | 1e-12[W/m^2]*10^6.5
x 6,5·10^-11 W/m^2 | 65e-12 | Hier is het niveau met I₀ vermenigvuldigd. Je moet eerst terugrekenen met een macht van 10.
x 3,2·10^6 W/m^2 | 10^6.5 | De vermenigvuldiging met I₀ is vergeten.
U $I=I_0\cdot 10^{\frac{\beta}{10}}=1,0\cdot 10^{-12}\cdot 10^{6,5}=3,2\cdot 10^{-6}$ W/m^2.
B 12

#n07 3.2.2 r d0
V Machine A geeft bij je oor 60 dB en machine B 63 dB. Hoe hoog is het niveau als ze tegelijk draaien?
= 65 dB | 10[dB]*log(10^6+10^6.3)
x 123 dB | 123 | Geluidsniveaus mag je niet optellen. Tel de intensiteiten op.
x 63 dB | 63 | Machine A telt ook mee en verhoogt de intensiteit met de helft.
x 66 dB | 66 | Dat hoort bij twee machines van elk 63 dB.
U $10^{6,0}+10^{6,3}=3,0\cdot 10^{6}$ keer $I_0$. $10\log(3,0\cdot 10^{6})=65$ dB.
B 12

#n08 3.2.2 r d0 p2
V Op 2,0 m van een puntbron is het geluidsniveau 80 dB. Hoe hoog is het niveau op 20 m, zonder weerkaatsing en absorptie?
= 60 dB | 80[dB]-10*log((20[m]/(2[m]))^2)
x 70 dB | 80-10 | De intensiteit is 100 keer zo klein, niet 10 keer.
x 8 dB | 80/10 | Het niveau is niet omgekeerd evenredig met de afstand.
x 40 dB | 80-40 | Hier is het kwadraat twee keer meegenomen.
U Een 10 keer zo grote afstand geeft een 100 keer zo kleine intensiteit: $10\log 100=20$ dB lager.
B 12

#n09 3.2.3 i
V In een hal draaien 10 gelijke machines, allemaal even ver van jou. Er blijft er 1 aan. Hoeveel daalt het geluidsniveau?
= 10 dB
x 90% van het oude niveau | De intensiteit wordt 10 keer zo klein, niet het aantal decibel.
x 1 dB | Een factor 10 in intensiteit is 10 dB. De factor 10 staat in de formule voor de logaritme.
x 90 dB | Het niveau per machine mag je niet zo aftrekken.
U Elke factor 10 in intensiteit is 10 dB.
B 12

#n10 3.2.3 i
V Het geluidsniveau stijgt van 70 dB naar 73 dB. Wat is er met de geluidsintensiteit gebeurd?
= die is ongeveer 2 keer zo groot geworden
x die is ongeveer 4% groter geworden | Een verschil in decibel is een verhouding van intensiteiten, geen percentage van het niveau.
x die is 3 keer zo groot geworden | Een factor 3 is bijna 5 dB.
x die is 1000 keer zo groot geworden | Dat hoort bij 30 dB verschil.
U $10^{0,3}\approx 2$. Voor je gehoor klinkt het maar iets harder, niet twee keer zo hard.
B 12

#n11 3.2.3 i
V Een gehoorbeschermer verlaagt het geluidsniveau met 20 dB. Welk deel van de geluidsintensiteit bereikt je oor nog?
= 1%
x 10% | Dat hoort bij 10 dB.
x 5% | De factor is geen 20, maar 10 tot de macht 2.
x 80% | Decibellen zijn geen procenten.
U 20 dB is twee stappen van 10 dB: $10\cdot 10=100$ keer zo weinig.
B 12

#n12 3.2.3 i p3
V Eén ventilator geeft op een plek 50 dB. Hoe hoog is het niveau als daar 8 van zulke ventilatoren op gelijke afstand draaien?
= ongeveer 59 dB
x ongeveer 58 dB | Hier is het aantal bij het niveau opgeteld.
x ongeveer 400 dB | Niveaus mag je niet vermenigvuldigen met het aantal bronnen.
x ongeveer 74 dB | Elke verdubbeling geeft 3 dB, niet 8 dB.
U 8 is drie keer verdubbelen: $3\cdot 3=9$ dB erbij.
B 12

#n13 3.2.4 k
V Waarom wordt geluid in de omgeving vaak gemeten in dB(A)?
= omdat de meting dan rekening houdt met de gevoeligheid van het oor per frequentie
x omdat de meting dan het gemiddelde over een hele dag geeft | De A geeft een weging naar frequentie aan, geen gemiddelde over tijd.
x omdat de meting dan alleen het hardste geluid telt | Dat is een piekmeting.
U Het A-filter verzwakt vooral lage tonen, omdat je oor daar minder gevoelig voor is.
B 0

#n14 3.2.4 i
V Een apparaat geeft een bromtoon van 50 Hz met een geluidsniveau van 70 dB. Wat geeft een meter in de stand dB(A) aan?
= duidelijk minder dan 70
x precies 70 | Dat zou gelden bij 1000 Hz. Daar is de correctie nul.
x duidelijk meer dan 70 | Het oor is voor lage tonen juist minder gevoelig.
U Bij 50 Hz trekt het A-filter ongeveer 30 dB af. De meter wijst dus rond 40 dB(A) aan.
B 0

#n15 3.2.4 i
V Twee tonen, van 100 Hz en 1000 Hz, hebben allebei een niveau van 60 dB. Welke geeft de hoogste waarde in dB(A)?
= de toon van 1000 Hz
x de toon van 100 Hz | Het A-filter verzwakt lage tonen.
x allebei evenveel, want het geluidsniveau is gelijk | De weging hangt af van de frequentie.
U Bij 1000 Hz is de correctie nul, bij 100 Hz ongeveer −19 dB.
B 0

#n16 3.2.5 i
V Een aangeslagen stemvork klinkt zacht. Zet je de voet op een tafel, dan klinkt hij veel harder. Waarom?
= de tafel trilt mee en brengt met zijn grote oppervlak meer lucht in trilling
x de tafel voegt energie toe aan de stemvork | De energie komt van de stemvork zelf. Die klinkt daardoor ook korter.
x de tafel verhoogt de frequentie van de toon | De tafel trilt mee met dezelfde frequentie.
U Een smalle stemvork duwt de lucht vooral om zich heen. Een groot vlak geeft de trilling veel beter door.
B 0

#n17 3.2.5 k
V Een luidsprekerconus beweegt naar voren. Wat gebeurt er met de lucht direct voor de conus?
= de lucht wordt samengedrukt: een verdichting met een iets hogere druk
x de lucht zet uit: een verdunning met een iets lagere druk | Dat gebeurt als de conus naar achteren beweegt.
x de lucht stroomt met de geluidssnelheid naar de luisteraar | De verstoring loopt weg, de lucht zelf blijft gemiddeld op zijn plaats.
U Verdichtingen en verdunningen lopen om en om weg van de bron.
B 0

#n18 3.2.5 i
V Een rinkelende bel hangt aan dunne draadjes onder een glazen stolp. Je pompt de lucht eruit. Wat neem je waar?
= je ziet de bel nog bewegen, maar hoort hem bijna niet meer
x je hoort de bel nog even goed, want het glas geeft geluid door | Tussen bel en glas is vrijwel geen lucht meer om de trilling door te geven.
x de toon van de bel wordt veel hoger | De bel trilt nog met dezelfde frequentie.
U Geluid heeft een tussenstof nodig, licht niet.
B 0

#n19 3.2.6 k
V Welke kracht laat de conus van een gewone (elektrodynamische) luidspreker bewegen?
= de lorentzkracht op de spoel in het veld van de magneet
x de elektrische kracht tussen de spoel en de geladen conus | De conus is niet geladen. Dat principe hoort bij een elektrostatische luidspreker.
x de zwaartekracht op de conus | Die is constant en kan geen trilling geven.
U De wisselstroom keert steeds om. De kracht op de spoel dus ook, en de conus beweegt mee.
B 15

#n20 3.2.6 i
V Door de spoel van een luidspreker loopt een sinusvormige wisselstroom van 500 Hz. Welke toon geeft de luidspreker?
= 500 Hz
x 250 Hz | De conus maakt in elke periode van de stroom één hele trilling.
x 1000 Hz | De kracht keert om als de stroom omkeert. Per periode is er dus één trilling, niet twee.
U Kracht en stroom zijn evenredig: $F=ILB$. De frequenties zijn gelijk.
B 15

#n21 3.2.6 i
V Je wilt dat een luidspreker bij dezelfde toon harder klinkt. Wat moet je met de stroom door de spoel doen?
= de amplitude groter maken
x de frequentie groter maken | Dan wordt de toon hoger.
x een constante gelijkstroom toevoegen | Dat verschuift alleen de middenstand van de conus.
U Een grotere stroom geeft een grotere lorentzkracht en een grotere uitwijking van de conus.
B 15

#n22 3.2.6 i p1
V Je sluit een luidspreker kort aan op een batterij van 1,5 V. Wat gebeurt er zolang de stroom constant loopt?
= de conus staat iets uit het midden en er klinkt geen toon
x de conus trilt en er klinkt een lage toon | Een constante stroom geeft een constante kracht, dus geen trilling.
x de conus beweegt niet, want een luidspreker werkt alleen op wisselstroom | Er is wel een lorentzkracht. De conus verschuift tot de ophanging evenveel terugduwt.
x de conus trilt en er klinkt een hoge toon | Daarvoor moet de stroom snel van richting wisselen.
U Je hoort alleen een tik bij het aansluiten en bij het losmaken.
B 15

#n23 3.2.7 k
V Hoe werkt een dynamische microfoon?
= geluid laat een spoel in een magneetveld bewegen, zodat er een inductiespanning ontstaat
x geluid laat een spoel in een magneetveld bewegen, zodat de weerstand van de spoel verandert | De weerstand blijft gelijk. De flux door de spoel verandert.
x een stroom door een spoel in een magneetveld laat het membraan bewegen | Dit is de werking van een luidspreker.
U Een dynamische microfoon is een luidspreker andersom. Je kunt een luidspreker zelfs als microfoon gebruiken.
B 15

#n24 3.2.7 i
V In een condensatormicrofoon is het membraan een van de twee platen van een condensator. Wat verandert er direct als het membraan door geluid beweegt?
= de afstand tussen de platen, en daardoor de capaciteit
x de magnetische flux door de platen | Er is geen magneet nodig in dit type microfoon.
x de lengte van een draad, en daardoor de weerstand | Dit type werkt niet met een veranderende weerstand.
U $C=\frac{\kappa\varepsilon_0A}{d}$. Een elektronische schakeling zet de verandering om in een spanning.
B 14

#n25 3.2.7 i
V Harder geluid met dezelfde toon valt op een dynamische microfoon. Waarom wordt de spanning groter?
= de spoel beweegt sneller, zodat de flux sneller verandert
x de spoel krijgt meer windingen | Het aantal windingen ligt vast.
x de magneet wordt sterker | De magneet verandert niet door geluid.
U Bij gelijke frequentie en grotere amplitude is de snelheid groter. Volgens Faraday is de spanning dan groter.
B 15

#n26 3.2.8 k
V Welk gebied kan een jong, gezond mens ongeveer horen?
= 20 Hz tot 20 kHz
x 2 Hz tot 2 kHz | Onder 20 Hz is geluid infrasoon. Spraak bevat ook tonen ver boven 2 kHz.
x 200 Hz tot 200 kHz | Boven 20 kHz is geluid ultrasoon.
U Bij het ouder worden daalt vooral de bovengrens.
B 0

#n27 3.2.8 r
V Een parkeersensor zendt ultrasoon geluid uit van 40 kHz. De geluidssnelheid is 343 m/s. Hoe groot is de golflengte?
= 8,6 mm | 343[m/s]/(40[kHz])
x 8,6·10^3 mm | 343/40*1000 | De frequentie is niet omgerekend naar hertz.
x 0,12 mm | 40/343 | De breuk is omgekeerd.
U $\lambda=\frac{v}{f}=\frac{343}{40\cdot 10^{3}}=8,6\cdot 10^{-3}$ m, dus 8,6 mm.
B 11

#n28 3.2.8 i
V Bij een echografie van iets vlak onder de huid kiest men een hogere frequentie dan bij diepe organen. Waarom?
= een hogere frequentie geeft een kleinere golflengte en dus meer detail, maar dringt minder diep door
x een hogere frequentie geeft een grotere golflengte en dringt dieper door | Bij gelijke snelheid hoort bij een hogere frequentie een kleinere golflengte.
x een hogere frequentie gaat veel sneller door het weefsel | De snelheid in weefsel hangt vrijwel niet van de frequentie af.
U Details die kleiner zijn dan de golflengte zijn niet te onderscheiden. Weefsel dempt hoge frequenties sterker.
B 0

#n29 3.2.8 i p2
V Een hondenfluitje geeft alleen een toon van 25 kHz. De hond reageert, de eigenaar hoort niets. Wat is de verklaring?
= de toon is ultrasoon voor mensen, maar valt binnen het gehoorgebied van een hond
x de toon is infrasoon voor mensen, maar valt binnen het gehoorgebied van een hond | Infrasoon geluid ligt onder 20 Hz.
x de toon is hoorbaar voor mensen, maar te zacht | Mensen horen 25 kHz ook niet als de toon harder is.
U De bovengrens bij mensen ligt rond 20 kHz, bij honden rond 45 kHz.
B 0

#n30 3.2.9 i
V Op een snelweg wordt fluisterasfalt gelegd. Waar grijpt deze maatregel in?
= bij de bron
x in de overdracht, tussen bron en ontvanger | Dat doet bijvoorbeeld een geluidsscherm.
x bij de ontvanger | Dat doet bijvoorbeeld een oordop.
U Het asfalt zorgt dat de banden minder geluid maken. Maatregelen bij de bron hebben de voorkeur, want iedereen heeft er iets aan.
B 0

#n31 3.2.9 i
V Achter een geluidsscherm hoor je vooral nog de lage tonen van het verkeer. Waarom?
= lage tonen hebben een grote golflengte en buigen sterker om het scherm heen
x lage tonen gaan sneller en komen eerder aan | Alle tonen gaan in lucht vrijwel even snel.
x lage tonen hebben een kleine golflengte en gaan door de kieren in het scherm | Lage tonen hebben juist een grote golflengte.
U Bij 100 Hz is de golflengte ongeveer 3,4 m, vergelijkbaar met de hoogte van het scherm.
B 0

#n32 3.2.9 i
V In een kale gymzaal galmt het sterk. Welke maatregel vermindert het galmen het meest?
= panelen van zacht, poreus materiaal aan wanden en plafond
x een extra dikke betonnen muur | Die houdt geluid naar buiten tegen, maar kaatst het binnen juist terug.
x gladde tegels aan wanden en plafond | Harde, gladde vlakken kaatsen geluid sterk terug.
U In poreus materiaal wordt trillingsenergie door wrijving omgezet in warmte. Absorberen is iets anders dan isoleren.
B 0

#n33 3.2.9 i p3
V Een werknemer staat naast een lawaaiige machine. Welke maatregel grijpt in bij de ontvanger?
= oorkappen dragen
x de machine beter smeren | Dit is een maatregel bij de bron.
x een kast om de machine bouwen | Dit is een maatregel in de overdracht, dicht bij de bron.
x een scherm tussen machine en werknemer zetten | Dit is een maatregel in de overdracht.
U De volgorde bij geluidshinder is: eerst de bron, dan de overdracht, als laatste de ontvanger.
B 0

#n34 3.2.10 r s3
V Een auto rijdt met 20,0 m/s recht van je af en toetert met 500 Hz. De geluidssnelheid is 343 m/s en je staat stil. Welke frequentie hoor je?
= 472 Hz | 500[Hz]*343[m/s]/(343[m/s]+20[m/s])
x 531 Hz | 500*343/323 | Dit hoor je als de auto naar je toe rijdt.
x 529 Hz | 500*363/343 | De breuk is omgekeerd. Van een bron die weggaat, hoor je een lagere toon.
x 500 Hz | 500 | Dit is de frequentie van de bron.
U $f_w=500\cdot\frac{343}{343+20,0}=472$ Hz. De snelheid van de bron is negatief, want hij gaat van de waarnemer af.
B 12

#n35 3.2.10 i
V Een ambulance rijdt met constante snelheid recht op je af, passeert je vlakbij en rijdt door. Hoe verandert de toonhoogte van een sirene met een vaste toon?
= eerst constant hoger, dan bij het passeren een snelle daling, daarna constant lager
x steeds hoger tijdens het naderen, daarna steeds lager | Het geluid wordt harder tijdens het naderen. De toonhoogte hangt af van de snelheid, niet van de afstand.
x eerst constant lager, dan bij het passeren een snelle stijging, daarna constant hoger | Bij naderen hoor je juist een hogere toon.
U In $f_w=f_b\frac{v}{v-v_b}$ staat geen afstand. Alleen de snelheid langs de lijn naar jou telt.
B 12

#n36 3.2.10 r s3
V Je rijdt met 34,3 m/s recht op een stilstaande sirene van 600 Hz af. De geluidssnelheid is 343 m/s. Welke frequentie hoor je?
= 660 Hz | 600[Hz]*(343[m/s]+34.3[m/s])/(343[m/s])
x 540 Hz | 600*(343-34.3)/343 | Dit hoor je als je van de sirene af rijdt.
x 600 Hz | 600 | Ook als de waarnemer beweegt, verandert de waargenomen frequentie.
U $f_w=600\cdot\frac{343+34,3}{343}=660$ Hz. De snelheid van de waarnemer is negatief, want die wijst van waarnemer naar bron.
B 12

#n37 3.2.10 i p1
V Een geluidsbron beweegt met constante snelheid door stilstaande lucht. Wat geldt voor het geluid vóór de bron?
= de golflengte is kleiner dan bij een stilstaande bron, de geluidssnelheid is gelijk
x de golflengte is gelijk, de geluidssnelheid is groter | De lucht bepaalt de geluidssnelheid, niet de beweging van de bron.
x de golflengte is groter dan bij een stilstaande bron, de geluidssnelheid is gelijk | Dat geldt achter de bron.
x de golflengte is kleiner dan bij een stilstaande bron, de geluidssnelheid is groter | De golflengte klopt, maar de snelheid ten opzichte van de lucht verandert niet.
U De bron loopt zijn eigen golven achterna. Daardoor liggen ze vóór de bron dichter op elkaar en is de toon hoger.
B 12

#n38 3.2.11 i
V Een gitarist drukt een snaar in bij een fret, verder naar de klankkast toe. Waarom wordt de toon hoger?
= het trillende deel van de snaar is korter, dus is de golflengte van de grondtoon kleiner
x de golfsnelheid in de snaar wordt veel groter | De spankracht verandert bij het indrukken maar heel weinig.
x de snaar trilt met een grotere amplitude | De amplitude bepaalt hoe hard de toon is, niet hoe hoog.
U $f=\frac{v}{2L}$. Bij gelijke $v$ geeft een kleinere $L$ een hogere frequentie.
B 12

#n39 3.2.11 i
V Een piano en een klarinet spelen dezelfde toon even hard. Waardoor hoor je toch het verschil?
= de sterkte van de boventonen verschilt
x de frequentie van de grondtoon verschilt | Dan zou de toonhoogte verschillen.
x de geluidssnelheid verschilt | Beide geluiden gaan even snel door de lucht.
U De verhouding tussen de boventonen bepaalt de klankkleur. Ook het begin en het einde van een toon spelen mee.
B 0

#n40 3.2.11 i
V Een dwarsfluit wordt tijdens het spelen warm. Wat gebeurt er met de toonhoogte, als je het uitzetten van de fluit verwaarloost?
= die wordt hoger, want de geluidssnelheid in warme lucht is groter
x die wordt lager, want de geluidssnelheid in warme lucht is kleiner | Geluid gaat in warme lucht juist sneller.
x die blijft gelijk, want de lengte van de fluit blijft gelijk | De golflengte blijft gelijk, maar de snelheid niet.
U $f=\frac{v}{2L}$. Daarom stemmen blazers pas als hun instrument op temperatuur is.
B 12

#n41 3.2.11 i p2
V Op een gitaar zijn alle snaren even lang en ongeveer even strak gespannen. Waarom geeft de dikste snaar de laagste toon?
= de massa per lengte is groter, zodat de golfsnelheid kleiner is
x de massa per lengte is groter, zodat de golfsnelheid groter is | Een zwaardere snaar komt trager op gang. De golfsnelheid is kleiner.
x de golflengte van de grondtoon in de snaar is groter | Die is bij alle snaren gelijk: twee keer de snaarlengte.
x de amplitude is kleiner | De amplitude bepaalt de sterkte, niet de toonhoogte.
U $v=\sqrt{\frac{F_sl}{m}}$ en $f=\frac{v}{2L}$. Meer massa geeft een lagere $v$ en een lagere $f$.
B 11

#n42 3.2.12 k
V Wanneer treedt er resonantie op?
= als een voorwerp wordt aangedreven met een frequentie die (bijna) gelijk is aan zijn eigenfrequentie
x als een voorwerp wordt aangedreven met een zo hoog mogelijke frequentie | Ver boven de eigenfrequentie kan het voorwerp de trilling niet volgen.
x als een voorwerp wordt aangedreven met een zo groot mogelijke kracht | Ook een kleine kracht geeft bij de goede frequentie een grote amplitude.
U Bij resonantie komt elke duw op het goede moment, zodat de energie zich ophoopt.
B 0

#n43 3.2.12 i
V Je wilt een kind op een schommel met kleine duwtjes steeds hoger laten gaan. Hoe duw je?
= één keer per schommeltijd, steeds op hetzelfde punt van de beweging
x zo vaak mogelijk per seconde | Dan duw je ook tegen de beweging in en neem je energie weg.
x met een willekeurige tijd tussen de duwtjes | Dan helpen sommige duwtjes en werken andere tegen.
U De frequentie van het duwen is dan gelijk aan de eigenfrequentie. Dat is resonantie.
B 0

#n44 3.2.12 i
V Je drijft een trillend systeem aan bij zijn eigenfrequentie. Wat gebeurt er als je de demping groter maakt?
= de amplitude bij resonantie wordt kleiner
x de amplitude bij resonantie wordt groter | Demping voert energie af.
x de amplitude bij resonantie blijft gelijk | De amplitude stelt zich in waar toegevoerde en afgevoerde energie gelijk zijn. Meer demping verlaagt dat punt.
U Daarom krijgen hoge gebouwen en bruggen dempers.
B 0

#n45 3.2.12 i p3
V In een oude bus rammelt een ruit hevig bij één bepaald toerental van de motor. Bij hogere en lagere toerentallen stopt het. Wat is de verklaring?
= de motor trilt bij dat toerental met de eigenfrequentie van de ruit
x de motor trilt bij dat toerental met de grootste kracht | Dan zou het rammelen bij een hoger toerental niet stoppen.
x het geluid van de motor heeft bij dat toerental de grootste snelheid | De geluidssnelheid hangt niet van het toerental af.
x de eigenfrequentie van de ruit verandert met het toerental | De eigenfrequentie ligt vast door massa en ophanging.
U Je kunt dit verhelpen door de ruit anders vast te zetten. Dan verschuift de eigenfrequentie.
B 0

#n46 3.2.13 i
V Bekijk het frequentiespectrum van een snaar. Wat is de frequentie van de grondtoon?
G 0 800 100 / 0 5 1 / staaf 150,2 300,4 450,3 600,1 / f (Hz) / sterkte
= 150 Hz
x 300 Hz | Dit is de sterkste toon. De grondtoon is de laagste, niet altijd de sterkste.
x 600 Hz | Dit is de hoogste gemeten boventoon.
x 375 Hz | Dit is het gemiddelde van de pieken.
U De pieken zijn veelvouden van 150 Hz: 1, 2, 3 en 4 keer. Dat past bij een grondtoon van 150 Hz.
B 12

#n47 3.2.13 i
V Een buisvormig instrument geeft pieken bij 250 Hz, 750 Hz en 1250 Hz en geen pieken daartussen. Wat voor buis is het?
= een buis met één open kant
x een buis met twee open kanten | Dan zouden ook 500 Hz en 1000 Hz voorkomen.
x dat kun je niet zien aan het spectrum | De verhouding 1 : 3 : 5 is kenmerkend.
U Bij één open kant komen alleen oneven veelvouden van de grondtoon voor.
B 13

#n48 3.2.13 r
V Op een oscilloscoop herhaalt het patroon van een klinkende snaar zich elke 2,5 ms. Hoe groot is de frequentie van de grondtoon?
= 4,0·10^2 Hz | 1/(2.5[ms])
x 0,40 Hz | 1/2.5 | De tijd is niet omgerekend naar seconde.
x 2,5·10^3 Hz | 2500 | Hier is de periode als frequentie gelezen.
U $f=\frac{1}{T}=\frac{1}{2,5\cdot 10^{-3}}=4,0\cdot 10^{2}$ Hz.
B 8

#n49 3.2.13 i p1
V Hoe ziet het frequentiespectrum van een zuivere toon (sinusvormig) eruit?
= één piek
x een reeks pieken op gelijke afstand van elkaar | Dat hoort bij een muziektoon met boventonen.
x een brede band zonder losse pieken | Dat hoort bij ruis.
x een sinusvormige lijn | Dat is het (u,t)-diagram van de toon, niet het spectrum.
U In een spectrum staat per frequentie hoe sterk die aanwezig is. Een zuivere toon bevat er maar één.
B 0

#n50 3.2.14 i
V In een isofonendiagram loopt de lijn van 40 foon door de punten (100 Hz; 64 dB) en (1000 Hz; 40 dB). Wat betekent dat?
= een toon van 100 Hz met 64 dB klinkt even hard als een toon van 1000 Hz met 40 dB
x een toon van 100 Hz met 64 dB klinkt harder dan een toon van 1000 Hz met 40 dB | Punten op dezelfde isofoon klinken voor het oor even hard.
x een toon van 100 Hz met 64 dB heeft dezelfde intensiteit als een toon van 1000 Hz met 40 dB | De intensiteiten verschillen 24 dB, dus een factor van ongeveer 250.
U Een isofoon verbindt tonen die even luid klinken. Het getal in foon is het niveau in dB bij 1000 Hz.
B 0

#n51 3.2.14 k
V Voor welke frequenties is het menselijk oor het gevoeligst?
= ongeveer 2 tot 5 kHz
x ongeveer 20 tot 50 Hz | Bij lage tonen is juist een veel hoger niveau nodig om iets te horen.
x ongeveer 15 tot 20 kHz | Dicht bij de bovengrens is het oor juist weinig gevoelig.
U In een isofonendiagram liggen de lijnen daar het laagst. Dat komt onder meer door resonantie in de gehoorgang.
B 0

#n52 3.2.14 i
V Je zet muziek veel zachter. De bas lijkt dan meer te verdwijnen dan de zang. Waarom?
= bij lage niveaus is het oor voor lage tonen veel minder gevoelig dan voor middentonen
x lage tonen worden door de lucht sterker gedempt dan hoge tonen | Lucht dempt juist hoge tonen sterker.
x lage tonen gaan langzamer en komen te laat aan | Alle tonen gaan in lucht vrijwel even snel.
U In het isofonendiagram lopen de lijnen bij lage niveaus links steil omhoog. Bij hoge niveaus zijn ze vlakker.
B 0

#n53 3.2.14 i p2
V In een isofonendiagram loopt de gehoordrempel door (50 Hz; 44 dB) en (1000 Hz; 2 dB). Iemand met een normaal gehoor krijgt twee losse tonen van elk 30 dB te horen: 50 Hz en 1000 Hz. Wat hoort die persoon?
= alleen de toon van 1000 Hz
x alleen de toon van 50 Hz | Die ligt met 30 dB onder de drempel van 44 dB.
x beide tonen, want 30 dB is meer dan 0 dB | De drempel hangt af van de frequentie. 0 dB is ongeveer de drempel bij 1000 Hz.
x geen van beide tonen | De toon van 1000 Hz ligt ver boven de drempel van 2 dB.
U Vergelijk elk niveau met de drempel bij dezelfde frequentie: 30 < 44 en 30 > 2.
B 0

#n54 3.2.7 i p3
V Je sluit de aansluitdraden van een losse luidspreker aan op een gevoelige spanningsmeter en praat hard tegen de conus. Wat gebeurt er?
= er ontstaat een kleine wisselspanning, want de spoel beweegt in het magneetveld
x er gebeurt niets, want een luidspreker heeft een stroombron nodig | Een bewegende spoel in een magneetveld wekt zelf spanning op.
x er ontstaat een constante gelijkspanning, want de magneet is permanent | De flux neemt om en om toe en af, dus wisselt de spanning van teken.
U De luidspreker werkt nu als dynamische microfoon. Beide apparaten hebben een spoel, een magneet en een membraan.
B 15
`);
