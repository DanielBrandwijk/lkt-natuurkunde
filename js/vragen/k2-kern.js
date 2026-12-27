// 6.2 Kernfysica en ioniserende straling, en wiskunde bij domein 3 en 6. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#q01 6.2.1 i
V Hoeveel neutronen heeft een kern van ijzer-56? IJzer heeft atoomnummer 26.
= 30
x 26 | Dit is het aantal protonen.
x 56 | Dit is het totale aantal kerndeeltjes.
x 82 | Hier zijn massagetal en atoomnummer opgeteld.
U $N=A-Z=56-26=30$.
B 0

#q02 6.2.1 i
V Hoeveel elektronen heeft een Al³⁺-ion? Aluminium heeft atoomnummer 13 en massagetal 27.
= 10
x 13 | Dit geldt voor een neutraal atoom.
x 16 | Een positief ion heeft juist elektronen te weinig.
x 14 | Dit is het aantal neutronen.
U Een neutraal atoom heeft 13 elektronen. Bij een lading van 3+ zijn er 3 weg.
B 0

#q03 6.2.1 k
V Wat bepaalt welk element een atoom is?
= het aantal protonen
x het aantal neutronen | Dit bepaalt welke isotoop het is.
x het aantal elektronen | Dit verandert als het atoom een ion wordt, maar het element blijft gelijk.
x het massagetal | Verschillende elementen kunnen hetzelfde massagetal hebben, zoals argon-40 en kalium-40.
U Het atoomnummer Z is het aantal protonen en geeft de plaats in het periodiek systeem.
B 0

#q04 6.2.2 k
V Wat zijn isotopen?
= atomen met evenveel protonen, maar een verschillend aantal neutronen
x atomen met evenveel neutronen, maar een verschillend aantal protonen | Dan zijn het verschillende elementen.
x atomen met evenveel protonen, maar een verschillend aantal elektronen | Dat zijn een atoom en zijn ionen.
x atomen met hetzelfde massagetal, maar een verschillend atoomnummer | Dat zijn isobaren.
U Voorbeeld: koolstof-12 en koolstof-14 hebben allebei 6 protonen, met 6 en 8 neutronen.
B 0

#q05 6.2.2 i
V Waarom neemt een plant koolstof-14 op dezelfde manier op als koolstof-12?
= de elektronen zijn gelijk verdeeld, dus is het chemische gedrag vrijwel gelijk
x de kernen zijn gelijk | De kern van koolstof-14 heeft twee neutronen meer.
x de massa's zijn gelijk | De massa verschilt ongeveer 17%.
U Chemische reacties gaan over de elektronen. Daarom kun je een radioactieve isotoop als tracer gebruiken.
B 0

#q06 6.2.2 r s3
V Lithium bestaat voor 7,59% uit lithium-6 (6,015 u) en voor 92,41% uit lithium-7 (7,016 u). Hoe groot is de gemiddelde atoommassa?
= 6,94 u | 0.0759*6.015[u]+0.9241*7.016[u]
x 6,52 u | (6.015+7.016)/2 | Dit is het gewone gemiddelde, zonder de percentages.
x 6,09 u | 0.9241*6.015+0.0759*7.016 | De percentages zijn verwisseld.
U $0,0759\cdot 6,015+0,9241\cdot 7,016=6,94$ u. Dat ligt dicht bij de isotoop die het meest voorkomt.
B 0

#q07 6.2.2 i p1
V Welke twee kernen zijn isotopen van elkaar? Tussen haakjes staan het massagetal A en het atoomnummer Z.
= kern P (A = 39, Z = 19) en kern Q (A = 40, Z = 19)
x kern Q (A = 40, Z = 19) en kern R (A = 40, Z = 18) | Deze hebben hetzelfde massagetal, maar zijn verschillende elementen.
x kern P (A = 39, Z = 19) en kern S (A = 40, Z = 20) | Deze hebben evenveel neutronen, maar zijn verschillende elementen.
U Isotopen hebben hetzelfde atoomnummer. P en Q zijn allebei kalium.
B 0

#q08 6.2.3 i
V Je kijkt naar één radioactieve kern. Wat weet je over het moment waarop die vervalt?
= alleen de kans op verval per seconde is bekend, niet het moment
x de kern vervalt precies na één halveringstijd | De halveringstijd geldt voor een grote groep kernen.
x de kern vervalt uiterlijk na twee halveringstijden | Na twee halveringstijden is nog ongeveer een kwart van de kernen over.
U Verval is toeval. Bij heel veel kernen is het gemiddelde wel goed te voorspellen.
B 0

#q09 6.2.3 r
V Een preparaat bevat 8,0·10^10 radioactieve kernen. De vervalconstante is 0,050 per uur. Hoeveel kernen zijn er na 10 uur nog over?
= 4,9·10^10 | 8e10*2.718281828^(-0.05[1/uur]*10[uur])
x 4,0·10^10 | 8e10*0.5 | Hier is lineair gerekend: 10 keer 5% van het begin.
x 3,1·10^10 | 8e10*(1-2.718281828^(-0.5)) | Dit is het aantal dat is vervallen.
x 1,3·10^11 | 8e10*2.718281828^0.5 | Het minteken in de exponent is vergeten.
U $N=N_0e^{-\lambda t}=8,0\cdot 10^{10}\cdot e^{-0,50}=4,9\cdot 10^{10}$.
B 21

#q10 6.2.3 r
V Jood-131 heeft een halveringstijd van 8,0 dagen. Hoe groot is de vervalconstante?
= 1,0·10^-6 per seconde | ln(2)/(8[dag])
x 0,087 per seconde | ln(2)/8 | Dit getal is per dag, niet per seconde.
x 1,4·10^-6 per seconde | 1/(8*86400) | De factor ln 2 is vergeten.
U $\lambda=\frac{0,693}{T_{1/2}}=\frac{0,693}{8,0\cdot 86400}=1,0\cdot 10^{-6}$ per seconde.
B 21

#q11 6.2.3 i p2
V Een radioactieve kern heeft al drie halveringstijden overleefd. Hoe groot is de kans dat hij in de volgende halveringstijd vervalt?
= 50%
x 94% | Dit is de kans dat een verse kern binnen vier halveringstijden vervalt.
x bijna 100%, want de kern is over tijd | Een kern veroudert niet en heeft geen geheugen.
x 6% | Dit is de kans dat een verse kern vier halveringstijden overleeft.
U De kans op verval per tijd is altijd even groot, hoe lang de kern ook al bestaat.
B 0

#q12 6.2.4 i
V Welke volgorde klopt voor het doordringend vermogen, van klein naar groot?
= alfa, bèta, gamma
x gamma, bèta, alfa | Dit is de volgorde van het ioniserend vermogen, van klein naar groot.
x bèta, alfa, gamma | Alfastraling wordt al tegengehouden door papier, bèta pas door enkele millimeters aluminium.
U Hoe sterker straling ioniseert, hoe sneller ze haar energie kwijt is en hoe minder ver ze komt.
B 0

#q13 6.2.4 i
V Alfa-, bèta-min- en gammastraling gaan samen door een magneetveld, loodrecht op de veldlijnen. Wat gebeurt er?
= alfa en bèta buigen naar tegengestelde kanten af, gamma gaat rechtdoor
x alfa en bèta buigen naar dezelfde kant af, gamma gaat rechtdoor | Alfa is positief en bèta-min negatief. De lorentzkrachten zijn tegengesteld.
x alle drie buigen af, gamma het sterkst | Gammastraling heeft geen lading.
U Bètadeeltjes zijn veel lichter en buigen in de praktijk veel sterker af dan alfadeeltjes.
B 15

#q14 6.2.4 i
V Waarom is een alfabron in je longen veel gevaarlijker dan dezelfde bron buiten je lichaam?
= van buiten houdt de dode huidlaag de straling tegen, van binnen komt alle energie in levend weefsel
x in de longen vervallen de kernen sneller | De halveringstijd hangt niet af van de omgeving.
x in de longen verandert alfastraling in gammastraling | De soort straling wordt bepaald door de kern.
U Alfastraling ioniseert sterk over een heel korte afstand. Dit speelt bij radon in huis.
B 0

#q15 6.2.4 i p3
V Je meet de straling van een bron. Papier verandert de meting niet. Een plaat aluminium van 5 mm verlaagt de meting sterk, maar niet tot de achtergrond. Dik lood laat bijna niets door. Wat zendt de bron uit?
= bèta- en gammastraling
x alfa- en bètastraling | Dan zou papier de meting al verlagen.
x alleen gammastraling | Een dunne plaat aluminium houdt gammastraling maar weinig tegen.
x alleen bètastraling | Dan zou er na 5 mm aluminium vrijwel niets overblijven.
U Papier stopt alfa, enkele millimeters aluminium stoppen bèta, gamma wordt alleen door dik lood sterk verzwakt.
B 0

#q16 6.2.5 i
V Bètadeeltjes van één soort kern hebben allerlei energieën, van nul tot een maximum. Hoe verklaarde Pauli dat?
= er komt nog een deeltje vrij dat een wisselend deel van de energie meeneemt
x bij bètaverval gaat een wisselend deel van de energie verloren | Dan zou energiebehoud niet gelden.
x de kernen hebben bij het verval verschillende halveringstijden | Kernen van dezelfde soort hebben dezelfde halveringstijd, en die bepaalt de energie van het deeltje niet.
U Bij alfaverval zijn er maar twee eindproducten en heeft het deeltje een vaste energie. Bij bètaverval zijn er drie.
B 0

#q17 6.2.5 k
V Welke eigenschappen heeft een neutrino?
= geen lading, een heel kleine massa en nauwelijks wisselwerking met stof
x geen lading en ongeveer de massa van een proton | Dat is een neutron.
x een positieve lading en de massa van een elektron | Dat is een positron.
U Er gaan elke seconde vele miljarden neutrino's van de zon door je heen, vrijwel zonder gevolg.
B 0

#q18 6.2.5 i
V Bij bèta-min-verval verandert een neutron in een proton. Welke deeltjes komen daarbij vrij?
= een elektron en een antineutrino
x een positron en een neutrino | Dat hoort bij bèta-plus-verval.
x alleen een elektron | Dan zouden energie en impuls niet kloppen met de metingen.
x een elektron en een neutron | Het neutron is juist veranderd in een proton.
U Lading: $0=+1-1+0$. Het antineutrino zorgt dat ook energie, impuls en leptongetal behouden zijn.
B 0

#q19 6.2.6 r
V Bij een kernreactie verdwijnt 0,10 g massa. Hoeveel energie komt er vrij?
= 9,0·10^12 J | 0.1[g]*c^2
x 9,0·10^15 J | 0.1*2.99792458e8^2 | De massa is niet omgerekend naar kilogram.
x 3,0·10^4 J | 1e-4*2.99792458e8 | De lichtsnelheid is niet gekwadrateerd.
U $E=\Delta mc^2=1,0\cdot 10^{-4}\cdot(3,00\cdot 10^{8})^2=9,0\cdot 10^{12}$ J.
B 21

#q20 6.2.6 r s3
V Een heliumkern heeft een massa van 4,00151 u. Een proton is 1,00728 u en een neutron 1,00867 u. Hoe groot is de energie die hoort bij het massadefect?
= 28,3 MeV | (2*1.00728[u]+2*1.00867[u]-4.00151[u])*c^2
x 0,0304 MeV | 2*1.00728+2*1.00867-4.00151 | Dit getal is het massadefect in u.
x 7,08 MeV | (2*1.00728+2*1.00867-4.00151)*931.494/4 | Dit is de energie per kerndeeltje.
U $\Delta m=0,03039$ u. Elke u komt overeen met 931,5 MeV: $0,03039\cdot 931,5=28,3$ MeV.
B 21

#q21 6.2.6 i
V Bij een kernsplijting is de massa van de producten samen kleiner dan de massa vóór de reactie. Waar is het verschil gebleven?
= in de energie die vrijkomt, vooral als kinetische energie van de producten
x in elektronen die bij de splijting vernietigd worden | Er verdwijnen geen elektronen. Ook het aantal kerndeeltjes blijft gelijk.
x in neutronen die bij de splijting verdwijnen | De neutronen komen vrij, maar verdwijnen niet. Ze zijn meegeteld bij de producten.
U Massa en energie zijn gelijkwaardig: $E=\Delta mc^2$. Het aantal kerndeeltjes blijft behouden.
B 21

#q22 6.2.6 r s3 p1
V Een elektron en een positron staan vrijwel stil en annihileren tot twee gelijke fotonen. Hoe groot is de energie van elk foton?
= 511 keV | me*c^2
x 1,02·10^3 keV | 2*9.10938291e-31*2.99792458e8^2/1.602176565e-16 | Dit is de energie van beide fotonen samen.
x 0,511 keV | 9.10938291e-31*2.99792458e8^2/1.602176565e-13 | Dit getal is de energie in MeV.
U Elk foton krijgt de rustenergie van één deeltje: $mc^2=8,19\cdot 10^{-14}$ J = 511 keV. Een PET-scan meet deze fotonen.
B 21

#q23 6.2.7 i
V De bindingsenergie per kerndeeltje is het grootst rond ijzer en nikkel. Wat volgt daaruit?
= energie komt vrij bij fusie van lichte kernen en bij splijting van zware kernen
x energie komt vrij bij splijting van lichte kernen en bij fusie van zware kernen | Dan daalt de bindingsenergie per kerndeeltje en kost de reactie energie.
x energie komt vrij bij elke fusie en bij elke splijting | Bij fusie voorbij ijzer en splijting van lichte kernen moet er energie bij.
U Energie komt vrij als de kerndeeltjes daarna sterker gebonden zijn, dus bij een stap richting ijzer.
B 0

#q24 6.2.7 r s3
V De totale bindingsenergie van ijzer-56 is 492 MeV. IJzer heeft atoomnummer 26. Hoe groot is de bindingsenergie per kerndeeltje?
= 8,79 MeV | 492[MeV]/56
x 18,9 MeV | 492/26 | Hier is gedeeld door het aantal protonen.
x 16,4 MeV | 492/30 | Hier is gedeeld door het aantal neutronen.
U $\frac{492}{56}=8,79$ MeV. Kerndeeltjes zijn protonen en neutronen samen.
B 0

#q25 6.2.7 k
V Wat is de bindingsenergie van een kern?
= de energie die nodig is om de kern in losse protonen en neutronen te splitsen
x de energie die nodig is om alle elektronen van het atoom los te maken | Dat is de totale ionisatie-energie en die is veel kleiner.
x de energie die de kern bij verval uitzendt | Dat is de vervalenergie.
U Een kern is lichter dan zijn losse deeltjes samen. Dat massaverschil hoort bij de bindingsenergie.
B 0

#q26 6.2.8 r
V Een preparaat bevat 4,0·10^12 kernen met een vervalconstante van 1,0·10^-6 per seconde. Hoe groot is de activiteit?
= 4,0·10^6 Bq | 1e-6[1/s]*4e12
x 4,0·10^18 Bq | 4e12/1e-6 | Hier is gedeeld in plaats van vermenigvuldigd.
x 2,8·10^6 Bq | 4e6*ln(2) | De factor 0,693 hoort bij het omrekenen van halveringstijd, en die is hier niet gegeven.
U $A=\lambda N=1,0\cdot 10^{-6}\cdot 4,0\cdot 10^{12}=4,0\cdot 10^{6}$ Bq.
B 21

#q27 6.2.8 i
V Twee preparaten bevatten evenveel radioactieve kernen. Preparaat A heeft een halveringstijd van 1 uur, preparaat B van 1 jaar. Welke heeft op dit moment de grootste activiteit?
= A, want de kernen hebben per seconde een grotere kans om te vervallen
x B, want de kernen blijven langer straling geven | B straalt langer, maar per seconde vervallen er minder kernen.
x ze zijn gelijk, want er zijn evenveel kernen | De activiteit hangt ook af van de vervalconstante.
U $A=\lambda N$ en $\lambda=\frac{0,693}{T_{1/2}}$. Een korte halveringstijd geeft bij gelijke $N$ een hoge activiteit.
B 21

#q28 6.2.8 r
V In een bron vervallen 3,0·10^4 kernen per minuut. Hoe groot is de activiteit?
= 5,0·10^2 Bq | 3e4/(1[min])
x 3,0·10^4 Bq | 3e4 | Dit is het aantal per minuut. Becquerel is per seconde.
x 1,8·10^6 Bq | 3e4*60 | Hier is met 60 vermenigvuldigd in plaats van erdoor gedeeld.
U $\frac{3,0\cdot 10^{4}}{60}=5,0\cdot 10^{2}$ Bq. 1 Bq is één verval per seconde.
B 0

#q29 6.2.8 r p2
V Een bron heeft een activiteit van 60 kBq en een halveringstijd van 2,0 uur. Hoe groot is de activiteit na 5,0 uur?
= 11 kBq | 60[kBq]*0.5^(5[uur]/(2[uur]))
x 24 kBq | 60/2.5 | Hier is gedeeld door het aantal halveringstijden.
x 15 kBq | 15 | Dit is de activiteit na 4,0 uur, dus 2 halveringstijden.
x 7,5 kBq | 7.5 | Dit is de activiteit na 6,0 uur, dus 3 halveringstijden.
U $n=\frac{5,0}{2,0}=2,5$. $A=60\cdot\left(\frac{1}{2}\right)^{2,5}=11$ kBq.
B 21

#q30 6.2.9 r
V Bekijk de activiteit van een bron als functie van de tijd. Hoe groot is de halveringstijd?
G 0 12 1 / 0 800 100 / exp 800 3 / t (dagen) / A (Bq)
= 3,0 dagen | 3[dag]
x 6,0 dagen | 6 | Dan is de activiteit gedaald naar 200 Bq, een kwart van het begin.
x 12 dagen | 12 | Dan is de activiteit gedaald naar 50 Bq, een zestiende van het begin.
U Zoek de tijd waarop de activiteit gehalveerd is van 800 naar 400 Bq: 3,0 dagen. Controle: na nog eens 3,0 dagen is het 200 Bq.
B 0

#q31 6.2.9 r
V De activiteit van een bron daalt in 12 uur tot een zestiende van de beginwaarde. Hoe groot is de halveringstijd?
= 3,0 uur | 12[uur]*ln(2)/ln(16)
x 0,75 uur | 12/16 | Hier is de tijd gedeeld door de factor 16 in plaats van door het aantal halveringen.
x 1,5 uur | 12/8 | Hier is gerekend met 8 halveringen: de helft van 16. Het zijn er 4.
U $\frac{1}{16}=\left(\frac{1}{2}\right)^4$, dus 4 halveringstijden in 12 uur: elk 3,0 uur.
B 0

#q32 6.2.9 i
V Welk deel van de radioactieve kernen is na twee halveringstijden vervallen?
= 75%
x 100% | In elke halveringstijd halveert wat er nog over is, niet wat er aan het begin was.
x 50% | Dit geldt na één halveringstijd.
x 25% | Dit is het deel dat nog over is.
U Over: $\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{4}$. Vervallen: driekwart.
B 0

#q33 6.2.10 r s3
V In een stuk hout is nog 25,0% van de oorspronkelijke hoeveelheid koolstof-14 over. De halveringstijd is 5730 jaar. Hoe oud is het hout?
= 1,15·10^4 jaar | 5730[jaar]*ln(1/0.25)/ln(2)
x 5,73·10^3 jaar | 5730 | Dan zou nog 50% over zijn.
x 2,29·10^4 jaar | 4*5730 | Een kwart betekent 2 halveringen, niet 4.
U 25,0% is twee halveringen: $2\cdot 5730=1,15\cdot 10^{4}$ jaar.
B 0

#q34 6.2.10 i
V Waarom kun je de ouderdom van dinosaurusbotten (meer dan 66 miljoen jaar) niet met koolstof-14 bepalen?
= er is na zoveel halveringstijden geen meetbare hoeveelheid koolstof-14 meer over
x dinosaurussen namen geen koolstof-14 op | Alle levende dieren krijgen koolstof-14 binnen via hun voedsel.
x koolstof-14 vervalt in botten langzamer dan in hout | De halveringstijd hangt niet af van het materiaal.
U Na ongeveer 50 000 jaar is de methode onbruikbaar. Voor oude gesteenten gebruik je bijvoorbeeld kalium-40 of uranium.
B 0

#q35 6.2.10 r
V In een oud stuk textiel is nog 80% van de oorspronkelijke hoeveelheid koolstof-14 over. De halveringstijd is 5730 jaar. Hoe oud is het textiel?
= 1,8·10^3 jaar | 5730[jaar]*ln(1/0.8)/ln(2)
x 1,1·10^3 jaar | 0.2*5730 | Hier is het verval lineair genomen: 20% van de halveringstijd.
x 4,6·10^3 jaar | 0.8*5730 | Hier is het percentage dat over is met de halveringstijd vermenigvuldigd.
x 1,3·10^4 jaar | 5730*ln(5)/ln(2) | Hier is gerekend alsof nog 20% over is.
U $t=T_{1/2}\cdot\frac{\log 0,80}{\log 0,50}=5730\cdot 0,322=1,8\cdot 10^{3}$ jaar.
B 21

#q36 6.2.10 i p3
V Een archeologisch monster raakt vervuild met verse plantenresten. Je weet dat niet en bepaalt de ouderdom met koolstof-14. Wat is het gevolg?
= je schat de ouderdom te laag
x je schat de ouderdom te hoog | De verse resten bevatten juist veel koolstof-14, zodat het monster jonger lijkt.
x het heeft geen invloed, want de halveringstijd verandert niet | De halveringstijd is gelijk, maar de gemeten hoeveelheid koolstof-14 niet.
U Meer koolstof-14 lijkt op minder verval, dus op een kortere tijd.
B 0

#q37 6.2.11 r
V Een persoon van 75 kg neemt over het hele lichaam 0,15 J stralingsenergie op. Hoe groot is de geabsorbeerde dosis?
= 2,0 mGy | 0.15[J]/(75[kg])
x 0,0020 mGy | 0.15/75 | Dit getal is de dosis in Gy.
x 5,0·10^2 mGy | 75/0.15 | De breuk is omgekeerd.
U $D=\frac{E}{m}=\frac{0,15}{75}=2,0\cdot 10^{-3}$ Gy.
B 22

#q38 6.2.11 r
V Weefsel krijgt een geabsorbeerde dosis van 0,50 mGy door alfastraling. De weegfactor is 20. Hoe groot is het dosisequivalent?
= 10 mSv | 20*0.5[mGy]
x 0,50 mSv | 0.5 | De weegfactor is niet meegenomen. Dit geldt voor bèta- en gammastraling.
x 0,025 mSv | 0.5/20 | Hier is door de weegfactor gedeeld.
U $H=w\cdot D=20\cdot 0,50=10$ mSv.
B 22

#q39 6.2.11 i
V Persoon A krijgt 1 mGy gammastraling, persoon B 1 mGy alfastraling, beide in hetzelfde levende weefsel. Wat klopt?
= ze nemen per kilogram evenveel energie op, maar bij B is de schade groter
x bij B is per kilogram meer energie opgenomen, dus is de schade groter | De gray is energie per kilogram, en die is gelijk.
x de schade is gelijk, want de dosis is gelijk | Alfastraling ioniseert dichter op elkaar en beschadigt cellen meer.
U Daarom bestaat het dosisequivalent in sievert. Dat weegt de soort straling mee.
B 22

#q40 6.2.11 r p1
V Een orgaan van 0,050 kg vangt 4,0·10^9 alfadeeltjes op van elk 5,0 MeV. Hoe groot is de geabsorbeerde dosis?
= 64 mGy | 4e9*5[MeV]/(0.05[kg])
x 1,3·10^3 mGy | 20*4e9*5*1.602176565e-13/0.05*1000 | Dit getal is het dosisequivalent in mSv, met weegfactor 20.
x 3,2 mGy | 4e9*5*1.602176565e-13*1000 | Dit getal is de energie in mJ. Je moet nog door de massa delen.
U $E=4,0\cdot 10^{9}\cdot 5,0\cdot 1,602\cdot 10^{-13}=3,2\cdot 10^{-3}$ J. $D=\frac{3,2\cdot 10^{-3}}{0,050}=0,064$ Gy.
B 22

#q41 6.2.12 i
V Radium-226 (atoomnummer 88) zendt een alfadeeltje uit. Welke kern ontstaat er?
= een kern met massagetal 222 en atoomnummer 86
x een kern met massagetal 222 en atoomnummer 88 | Een alfadeeltje neemt ook 2 protonen mee.
x een kern met massagetal 224 en atoomnummer 86 | Een alfadeeltje heeft massagetal 4, niet 2.
x een kern met massagetal 226 en atoomnummer 89 | Dat hoort bij bèta-min-verval.
U Een alfadeeltje is een heliumkern: A daalt 4 en Z daalt 2. Hier ontstaat radon-222.
B 0

#q42 6.2.12 i
V Koolstof-14 (atoomnummer 6) vervalt door bèta-min-straling. Welke kern ontstaat er?
= stikstof-14 (atoomnummer 7)
x boor-14 (atoomnummer 5) | Dat zou bij bèta-plus-verval horen. Bij bèta-min neemt het atoomnummer toe.
x koolstof-13 (atoomnummer 6) | Er verdwijnt geen neutron uit de kern. Een neutron wordt een proton.
x beryllium-10 (atoomnummer 4) | Dat zou bij alfaverval horen.
U Bij bèta-min blijft het massagetal gelijk en stijgt het atoomnummer met 1.
B 0

#q43 6.2.12 i
V Uranium-235 vangt een neutron in en splijt in barium-141 en krypton-92. Hoeveel neutronen komen er vrij?
= 3
x 2 | Hier is het ingevangen neutron vergeten: 235 min 233.
x 1 | Dan zou het massagetal rechts 234 zijn in plaats van 236.
x 4 | Dan zou het massagetal rechts 237 zijn in plaats van 236.
U Massagetallen: $235+1=141+92+x$, dus $x=3$. Die neutronen kunnen een kettingreactie geven.
B 0

#q44 6.2.12 i p2
V Natrium-22 (atoomnummer 11) vervalt door bèta-plus-straling. Welke reactie klopt?
= er ontstaan neon-22 (atoomnummer 10), een positron en een neutrino
x er ontstaan magnesium-22 (atoomnummer 12), een elektron en een antineutrino | Dit is bèta-min-verval.
x er ontstaan neon-21 (atoomnummer 10), een proton en een neutrino | Bij bèta-plus verlaat er geen proton de kern. Een proton wordt een neutron.
x er ontstaan neon-22 (atoomnummer 10), een elektron en een neutrino | De lading klopt dan niet: 11 wordt 10 − 1 = 9.
U Lading: $11=10+1$. Massagetal: $22=22+0$.
B 0

#q45 6.2.13 k
V Waar komt in Nederland een groot deel van de natuurlijke achtergrondstraling vandaan?
= van radioactieve stoffen in de bodem en bouwmaterialen, zoals radon in huis
x van zendmasten en mobiele telefoons | Dat is geen ioniserende straling.
x van kerncentrales in de omgeving | Hun bijdrage is bij normaal gebruik heel klein, en het is geen natuurlijke bron.
U Andere natuurlijke bronnen zijn kosmische straling en kalium-40 in je eigen lichaam.
B 0

#q46 6.2.13 r
V Een teller geeft bij een bron 460 pulsen in 60 s. Zonder bron geeft hij 120 pulsen in 300 s. Hoeveel pulsen per seconde komen van de bron?
= 7,3 per seconde | 460/(60[s])-120/(300[s])
x 5,7 per seconde | (460-120)/60 | De meettijden zijn verschillend. Reken eerst allebei om naar pulsen per seconde.
x 7,7 per seconde | 460/60 | De achtergrond is niet afgetrokken.
U $\frac{460}{60}-\frac{120}{300}=7,67-0,40=7,3$ per seconde.
B 0

#q47 6.2.13 i
V Waarom krijgt een piloot per jaar meer natuurlijke straling dan iemand op de grond?
= op grote hoogte houdt minder lucht de kosmische straling tegen
x op grote hoogte is de lucht radioactiever | De extra dosis komt van deeltjes uit de ruimte.
x op grote hoogte is de afstand tot de zon merkbaar kleiner | 10 km is niets vergeleken met 150 miljoen km.
U De atmosfeer werkt als een dikke beschermlaag. Voor vliegend personeel wordt de dosis daarom bijgehouden.
B 0

#q48 6.2.13 i p3
V Een teller geeft bij een bron 100 pulsen per minuut. De achtergrond is 20 pulsen per minuut. Hoeveel pulsen per minuut verwacht je na één halveringstijd van de bron?
= 60
x 50 | Alleen de straling van de bron halveert, niet de achtergrond.
x 40 | Dit is alleen de bijdrage van de bron. De teller meet ook de achtergrond.
x 80 | Dit is de bijdrage van de bron aan het begin.
U Bron: $100-20=80$, na een halveringstijd 40. Met de achtergrond erbij: $40+20=60$.
B 0

#q49 6.2.14 r
V De halveringsdikte van lood voor een bepaalde gammastraling is 1,2 cm. Welk deel van de straling gaat door 6,0 cm lood?
= 3,1% | 0.5^(6[cm]/(1.2[cm]))
x 20% | 100/5 | Hier is gedeeld door het aantal halveringen.
x 97% | 100*(1-0.5^5) | Dit is het deel dat wordt tegengehouden.
x 6,3% | 100*0.5^4 | Hier is gerekend met 4 halveringen in plaats van 5.
U $n=\frac{6,0}{1,2}=5$. $\left(\frac{1}{2}\right)^5=0,031$.
B 0

#q50 6.2.14 r
V De halveringsdikte van beton voor een bepaalde gammastraling is 5,0 cm. Hoe dik moet een muur zijn om nog 10% door te laten?
= 17 cm | 5[cm]*ln(10)/ln(2)
x 50 cm | 50 | Hier is gerekend met 10 halveringsdiktes. Dan komt er nog maar 0,1% door.
x 9,0 cm | 0.9*2*5 | Hier is het verloop lineair genomen: 50% per 5,0 cm.
U $n=\frac{\log 0,10}{\log 0,50}=3,32$. $d=3,32\cdot 5,0=17$ cm.
B 21

#q51 6.2.14 i
V Waar hangt de halveringsdikte van gammastraling van af?
= van het materiaal en van de energie van de fotonen
x van het materiaal en van de activiteit van de bron | Bij een sterkere bron gaat er meer straling door, maar het percentage blijft gelijk.
x van de activiteit van de bron en van de halveringstijd | Die zeggen iets over de bron, niet over de doorlaatbaarheid van het materiaal.
U Lood heeft een kleinere halveringsdikte dan beton. Fotonen met meer energie dringen over het algemeen dieper door in het gebied tot enkele MeV.
B 0

#q52 6.2.14 r p1
V Een plaat van 3,6 cm laat een achtste van de gammastraling door. Hoe groot is de halveringsdikte van het materiaal?
= 1,2 cm | 3.6[cm]*ln(2)/ln(8)
x 0,45 cm | 3.6/8 | Hier is de dikte gedeeld door 8 in plaats van door het aantal halveringen.
x 0,90 cm | 3.6/4 | Hier is gerekend met 4 halveringen. Een achtste is er 3.
x 1,8 cm | 3.6/2 | Hier is gerekend met 2 halveringen. Dan komt er een kwart door.
U $\frac{1}{8}=\left(\frac{1}{2}\right)^3$. De halveringsdikte is $\frac{3,6}{3}=1,2$ cm.
B 0

#q53 6.2.7 i p2
V Uranium-235 heeft een bindingsenergie van ongeveer 7,6 MeV per kerndeeltje. De splijtingsproducten hebben ongeveer 8,5 MeV per kerndeeltje. Hoeveel energie komt er ongeveer vrij per splijting?
= 200 MeV
x 0,9 MeV | Dit is het verschil per kerndeeltje. Er zijn ruim 230 kerndeeltjes.
x 2000 MeV | Dit is ongeveer de totale bindingsenergie van de producten.
x er komt geen energie vrij, want de bindingsenergie neemt toe | Als kerndeeltjes sterker gebonden raken, komt er juist energie vrij.
U $235\cdot(8,5-7,6)\approx 210$ MeV, dus ongeveer 200 MeV.
B 0

#q54 6.2.6 r s3 p3
V Deuterium (2,01355 u) en tritium (3,01550 u) fuseren tot helium-4 (4,00151 u) en een neutron (1,00867 u). Dit zijn kernmassa's. Hoeveel energie komt er vrij?
= 17,6 MeV | (2.01355[u]+3.0155[u]-4.00151[u]-1.00867[u])*c^2
x 0,0189 MeV | 2.01355+3.0155-4.00151-1.00867 | Dit getal is het massaverschil in u.
x 3,52 MeV | (2.01355+3.0155-4.00151-1.00867)*931.494/5 | Dit is de energie per kerndeeltje.
x 957 MeV | (2.01355+3.0155-4.00151)*931.494 | Het neutron is vergeten.
U $\Delta m=5,02905-5,01018=0,01887$ u. $0,01887\cdot 931,5=17,6$ MeV.
B 21

#z01 W6 r d1
V Hoeveel is $\log(2,0\cdot 10^{6})$?
= 6,3 | log(2e6)
x 14,5 | ln(2e6) | Dit is de natuurlijke logaritme (ln).
x 12,0 | 2*6 | Hier zijn 2 en 6 vermenigvuldigd. De logaritme van een product is een som.
U $\log 2,0+\log 10^{6}=0,3+6=6,3$.

#z02 W6 r
V Er geldt $10^{x}=50$. Hoe groot is x?
= 1,7 | log(50)
x 5,0 | 50/10 | Hier is gedeeld door 10. Je zoekt een exponent.
x 3,9 | ln(50) | Hier is de natuurlijke logaritme gebruikt.
U $x=\log 50=1,7$. Schatting: 50 ligt tussen $10^{1}$ en $10^{2}$.

#z03 W6 k
V Welke regel klopt voor logaritmen, als a en b positief zijn?
= $\log(ab)=\log a+\log b$
x $\log(a+b)=\log a+\log b$ | Voor een som bestaat zo'n regel niet.
x $\log(ab)=\log a\cdot\log b$ | Een product wordt een som, geen product.
U Daarom mag je bij gelijktijdige geluidsbronnen de decibellen niet optellen, want daar tel je intensiteiten op.

#z04 W7 r
V Hoeveel is $\left(\frac{1}{2}\right)^{2,5}$?
= 0,18 | 0.5^2.5
x 0,20 | 0.5/2.5 | Hier is ½ gedeeld door 2,5.
x 5,7 | 2^2.5 | Hier is 2 tot de macht 2,5 genomen. Een macht van ½ is kleiner dan 1.
U Het antwoord moet tussen $\frac{1}{4}$ en $\frac{1}{8}$ liggen. De rekenmachine geeft 0,18.

#z05 W7 k
V Je weet $N$, $N_0$ en $\lambda$ in $N=N_0e^{-\lambda t}$. Welke formule geeft t?
= $t=\frac{1}{\lambda}\ln\frac{N_0}{N}$
x $t=\frac{1}{\lambda}\ln\frac{N}{N_0}$ | Dit is negatief, want N is kleiner dan N₀. Het minteken is vergeten.
x $t=\lambda\ln\frac{N_0}{N}$ | Je moet delen door λ, niet vermenigvuldigen.
U $\ln\frac{N}{N_0}=-\lambda t$. Omdraaien van de breuk neemt het minteken weg.

#z06 W7 r
V Voor welke waarde van $\lambda t$ geldt $e^{-\lambda t}=0,50$?
= 0,69 | ln(2)
x 0,50 | 0.5 | Dit is de uitkomst van de macht, niet de exponent.
x 0,30 | log(2) | Hier is log met grondtal 10 gebruikt.
x 0,61 | 2.718281828^(-0.5) | Hier is 0,50 als exponent ingevuld.
U $\lambda t=\ln 2=0,69$. Daar komt de 0,693 in de formule voor de halveringstijd vandaan.

#z07 W5 r
V Hoeveel is $\sin(\omega t)$ met ω = 10 rad/s en t = 0,30 s?
= 0,14 | sin(3*180/pi)
x 0,052 | sin(3) | De rekenmachine stond op graden. De hoek is 3,0 radialen.
x 3,0 | 3 | Dit is de hoek zelf. Een sinus is nooit groter dan 1.
U Zet de rekenmachine op radialen: $\sin(3,0)=0,14$.

#z08 W8 k
V De uitwijking is $u=r\sin(\omega t)$. Wat is de snelheid?
= $v=\omega r\cos(\omega t)$
x $v=r\cos(\omega t)$ | De factor ω uit de kettingregel is vergeten.
x $v=-\omega r\cos(\omega t)$ | Het minteken hoort bij het afleiden van een cosinus, niet van een sinus.
x $v=\omega r\sin(\omega t)$ | De sinus wordt bij het afleiden een cosinus.
U Snelheid is de afgeleide van de uitwijking naar de tijd. De grootste waarde is ωr.

#z09 W10 r
V Hoeveel joule is 3,0 eV?
= 4,8·10^-19 J | 3[eV]
x 1,9·10^19 J | 3/1.602176565e-19 | Hier is gedeeld in plaats van vermenigvuldigd.
x 5,3·10^-20 J | 1.602176565e-19/3 | Hier is door 3 gedeeld in plaats van ermee vermenigvuldigd.
U $3,0\cdot 1,602\cdot 10^{-19}=4,8\cdot 10^{-19}$ J.

#z10 W1 k
V Je weet $T$ en $g$ in $T=2\pi\sqrt{\frac{l}{g}}$. Welke formule geeft l?
= $l=\frac{gT^2}{4\pi^2}$
x $l=\frac{gT^2}{2\pi}$ | De factor 2π is niet gekwadrateerd.
x $l=\frac{gT}{4\pi^2}$ | T moet ook in het kwadraat.
x $l=\frac{T^2}{4\pi^2g}$ | g staat onder de breukstreep en komt aan de andere kant als factor.
U Deel door 2π, kwadrateer en vermenigvuldig met g.
`);
