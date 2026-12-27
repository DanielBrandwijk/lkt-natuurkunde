// 2.4 Gastheorie en 2.5 Thermodynamica. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#t01 2.4.1 r
V Hoe groot is de gemiddelde kinetische energie (translatie) van een molecuul in een ideaal gas van 20 °C?
= 6,1·10^-21 J | 1.5*kb*20[°C]
x 4,1·10^-22 J | 1.5*1.3806488e-23*20 | Hier is met graden Celsius gerekend. De formule vraagt kelvin.
x 4,0·10^-21 J | 1.3806488e-23*293.15 | De factor 3/2 is vergeten.
U $E_k=\frac{3}{2}kT=1,5\cdot 1,38\cdot 10^{-23}\cdot 293=6,1\cdot 10^{-21}$ J. De soort gas maakt niet uit.
B 10

#t02 2.4.1 i
V Een ideaal gas wordt verwarmd van 27 °C tot 327 °C. Wat gebeurt er met de gemiddelde kinetische energie van de moleculen?
= die wordt 2 keer zo groot
x die wordt 12 keer zo groot | Hier zijn de temperaturen in Celsius op elkaar gedeeld.
x die wordt 4 keer zo groot | De kinetische energie is evenredig met de temperatuur zelf, niet met het kwadraat.
x die wordt 1,4 keer zo groot | Dit geldt voor de rms-snelheid, niet voor de energie.
U 27 °C is 300 K en 327 °C is 600 K. De gemiddelde kinetische energie is evenredig met de absolute temperatuur.
B 10

#t03 2.4.1 i
V In een vat zit een mengsel van helium en argon met één temperatuur. Argonatomen zijn 10 keer zo zwaar. Wat klopt?
= de gemiddelde kinetische energie is gelijk, de heliumatomen zijn gemiddeld sneller
x de argonatomen hebben gemiddeld meer kinetische energie, want ze zijn zwaarder | Bij gelijke temperatuur is de gemiddelde kinetische energie gelijk. Zwaardere atomen bewegen langzamer.
x de heliumatomen hebben gemiddeld meer kinetische energie, want ze zijn sneller | De hogere snelheid valt precies weg tegen de kleinere massa.
x beide soorten atomen zijn gemiddeld even snel | Dan zou argon 10 keer zoveel kinetische energie hebben, en dus een hogere temperatuur.
U $\frac{1}{2}mv_{rms}^2=\frac{3}{2}kT$. Een kleinere massa hoort bij een grotere snelheid.
B 10

#t04 2.4.2 r s3
V Een stikstofmolecuul heeft een massa van $4,65\cdot 10^{-26}$ kg. Hoe groot is de rms-snelheid bij 300 K?
= 517 m/s | sqrt(3*kb*300[K]/(4.65e-26[kg]))
x 298 m/s | sqrt(1.3806488e-23*300/4.65e-26) | De factor 3 onder de wortel is vergeten.
x 2,67·10^5 m/s | 3*1.3806488e-23*300/4.65e-26 | Dit is het kwadraat van de snelheid. De wortel is vergeten.
U $v_{rms}=\sqrt{\frac{3kT}{m}}=\sqrt{\frac{3\cdot 1,38\cdot 10^{-23}\cdot 300}{4,65\cdot 10^{-26}}}=517$ m/s.
B 10

#t05 2.4.2 i
V Hoe moet de absolute temperatuur van een gas veranderen om de rms-snelheid van de moleculen 2 keer zo groot te maken?
= 4 keer zo groot worden
x 2 keer zo groot worden | De snelheid is evenredig met de wortel van de temperatuur. Je krijgt dan maar 1,4 keer de snelheid.
x 1,4 keer zo groot worden | Hier is de wortel van 2 genomen in plaats van het kwadraat.
x 8 keer zo groot worden | Het verband is kwadratisch, niet met een derde macht.
U $v_{rms}=\sqrt{\frac{3kT}{m}}$. Voor een 2 keer zo grote snelheid moet T $2^2=4$ keer zo groot worden.
B 10

#t06 2.4.2 i
V Welke aanname hoort niet bij het model van een ideaal gas?
= de moleculen trekken elkaar ook op afstand aan
x de moleculen zelf nemen verwaarloosbaar weinig ruimte in | Dit is wel een aanname van het model.
x de botsingen zijn volkomen elastisch | Dit is wel een aanname. Anders zou het gas vanzelf afkoelen.
x de moleculen bewegen willekeurig in alle richtingen | Dit is wel een aanname. Daardoor is de druk in alle richtingen gelijk.
U In een ideaal gas werken er alleen krachten tijdens botsingen. Een echt gas gedraagt zich zo bij lage druk en een temperatuur ver boven het kookpunt.
B 10

#t07 2.4.2 i p1
V Een zuurstofmolecuul is 16 keer zo zwaar als een waterstofmolecuul. Vergelijk de rms-snelheden bij gelijke temperatuur.
= die van waterstof is 4 keer zo groot
x die van waterstof is 16 keer zo groot | De massa staat onder een wortel.
x die van zuurstof is 4 keer zo groot | Het zwaarste molecuul is het langzaamst.
x ze zijn gelijk | De gemiddelde kinetische energie is gelijk, de snelheid niet.
U $v_{rms}=\sqrt{\frac{3kT}{m}}$. Een 16 keer zo kleine massa geeft een $\sqrt{16}=4$ keer zo grote snelheid.
B 10

#t08 2.4.3 i
V Onder een microscoop zie je rookdeeltjes in lucht schokkerig bewegen. Waardoor komt deze Brownse beweging?
= onzichtbare luchtmoleculen botsen van alle kanten onregelmatig tegen de rookdeeltjes
x rookdeeltjes stoten elkaar steeds af | De beweging is er ook als er maar één rookdeeltje is.
x warme lucht stroomt langs de rookdeeltjes | Door stroming bewegen alle deeltjes samen dezelfde kant op. Hier beweegt elk deeltje anders.
x het licht van de microscoop duwt tegen de rookdeeltjes | De beweging hangt af van de temperatuur en gaat ook door bij zwak licht.
U Op elk moment is het aantal botsingen aan de ene kant iets anders dan aan de andere kant. Einstein gaf hiervoor in 1905 een berekening. Perrin bevestigde die een paar jaar later met metingen. Dat was een sterk bewijs voor het bestaan van moleculen.
B 0

#t09 2.4.3 i
V Een theezakje geeft in heet water veel sneller kleur dan in koud water, ook als je niet roert. Welke verklaring met diffusie klopt?
= bij een hogere temperatuur bewegen de moleculen gemiddeld sneller
x bij een hogere temperatuur zijn de moleculen groter | De grootte van een molecuul verandert vrijwel niet met de temperatuur.
x in heet water zijn er veel minder watermoleculen | De dichtheid van water verandert maar een paar procent.
x heet water trekt kleurstof elektrisch aan | Er is geen elektrische aantrekking nodig. Diffusie komt door willekeurige beweging.
U Diffusie is vanzelf mengen door de willekeurige beweging van deeltjes, van een hoge naar een lage concentratie. In heet water helpt stroming ook nog mee.
B 10

#t10 2.4.3 i
V Moleculen in lucht hebben snelheden van honderden meters per seconde. Toch ruik je parfum aan de andere kant van een lokaal pas na een tijd. Hoe komt dat?
= de moleculen botsen voortdurend en veranderen steeds van richting
x parfummoleculen bewegen niet uit zichzelf | Alle moleculen boven 0 K bewegen.
x alleen de langzaamste moleculen bereiken je neus | De snelheid van losse moleculen is niet het probleem, maar hun kronkelige weg.
x de zwaartekracht houdt de moleculen op de tafel | De kinetische energie is daar veel te groot voor. Anders zou ook lucht op de grond liggen.
U Een molecuul in lucht legt gemiddeld maar ongeveer 0,1 μm af tussen twee botsingen. De meeste verspreiding in een lokaal komt daarom van luchtstroming, niet van diffusie.
B 10

#t11 2.4.3 i p3
V Je bekijkt grote en kleine stofdeeltjes in hetzelfde water. Bij welke deeltjes is de Brownse beweging het best te zien en waarom?
= bij de kleine, want de botsingen vallen minder goed tegen elkaar weg en de massa is klein
x bij de grote, want die worden door meer moleculen geraakt | Meer botsingen betekent juist dat het gemiddelde vlakker wordt.
x bij de grote, want die hebben meer kinetische energie | Bij gelijke temperatuur is de gemiddelde kinetische energie gelijk.
x bij beide even goed, want de temperatuur is gelijk | De gemiddelde kinetische energie is gelijk, maar kleine deeltjes hebben dan een grotere snelheid.
U Op een groot deeltje komen zoveel botsingen dat de krachten bijna in evenwicht zijn. Een klein deeltje krijgt merkbare duwtjes en komt makkelijk in beweging.
B 0

#t12 2.4.4 i
V Hoe ontstaat de druk van een gas op de wand van een vat?
= de moleculen botsen tegen de wand en geven daarbij een stoot
x de moleculen drukken door hun gewicht op de wand | Dan zou er alleen druk op de bodem zijn. Gasdruk werkt naar alle kanten.
x de moleculen stoten de wand op afstand af | In een ideaal gas zijn er alleen krachten tijdens de botsing.
x de moleculen zetten uit en vullen het vat op | Moleculen zetten niet uit. Ze bewegen door het hele vat.
U Bij elke botsing verandert de impuls van het molecuul. De wand krijgt daardoor een kleine stoot. Heel veel stoten per seconde geven samen een constante druk.
B 10

#t13 2.4.4 i
V Je halveert het volume van een gas bij constante temperatuur. De druk wordt 2 keer zo groot. Welke verklaring klopt?
= er zijn 2 keer zoveel botsingen per seconde op elke cm^2 wand
x elke botsing is 2 keer zo hard | Bij gelijke temperatuur blijft de gemiddelde snelheid gelijk. De botsingen zijn dus even hard.
x er zijn 2 keer zoveel moleculen in het vat | Het aantal moleculen blijft gelijk. Ze zitten alleen in een kleinere ruimte.
x de moleculen zijn 2 keer zo klein geworden | De moleculen veranderen niet. De ruimte ertussen wel.
U Bij een halve ruimte zijn er 2 keer zoveel moleculen per cm^3. De snelheid verandert niet, dus alleen het aantal botsingen neemt toe.
B 10

#t14 2.4.4 i
V Je verwarmt een gas in een gesloten vat met een vast volume. Waarom stijgt de druk?
= de moleculen botsen vaker en harder tegen de wand
x de moleculen botsen alleen vaker tegen de wand | De snelheid neemt toe, dus elke botsing geeft ook een grotere stoot.
x er komen moleculen bij | Het vat is gesloten. Het aantal moleculen blijft gelijk.
x de moleculen zetten uit en hebben minder ruimte | Een molecuul wordt niet merkbaar groter.
U Een hogere temperatuur betekent een hogere gemiddelde snelheid. Dat telt twee keer mee, en daarom is de druk evenredig met $v^2$ en dus met T.
B 10

#t15 2.4.5 r
V Een gasfles van 50 L bevat zuurstof met een druk van 200 bar en een temperatuur van 20 °C. Hoeveel mol zuurstof zit erin? Reken met de ideale gaswet.
= 4,1·10^2 mol | 200[bar]*50[L]/(R*20[°C])
x 6,0·10^3 mol | 200e5*0.05/(8.3144621*20) | Hier is met graden Celsius gerekend. De gaswet vraagt kelvin.
x 4,1·10^-3 mol | 200*0.05/(8.3144621*293.15) | De druk is in bar blijven staan. 1 bar is 10^5 Pa.
U $n=\frac{pV}{RT}=\frac{200\cdot 10^{5}\cdot 0,050}{8,31\cdot 293}=4,1\cdot 10^{2}$ mol.
B 10

#t16 2.4.5 r
V Een gas van 27 °C heeft een volume van 2,0 L en een druk van 1,0 bar. Het wordt samengeperst tot 0,50 L. Daarbij stijgt de temperatuur tot 127 °C. Hoe groot wordt de druk?
= 5,3 bar | 1[bar]*2[L]/(0.5[L])*127[°C]/(27[°C])
x 4,0 bar | 4 | De temperatuurstijging is vergeten.
x 19 bar | 4*127/27 | De verhouding van de temperaturen is met Celsius berekend.
x 3,0 bar | 4*300.15/400.15 | De verhouding van de temperaturen is omgekeerd. Een hogere temperatuur geeft een hogere druk.
U $\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}$, dus $p_2=1,0\cdot\frac{2,0}{0,50}\cdot\frac{400}{300}=5,3$ bar.
B 10

#t17 2.4.5 r
V Hoeveel moleculen zitten er in 1,0 L van een ideaal gas bij 0 °C en $1,013\cdot 10^{5}$ Pa?
= 2,7·10^22 | 1.013e5[Pa]*1[L]/(kb*0[°C])
x 2,7·10^25 | 1.013e5/(1.3806488e-23*273.15) | Hier is 1,0 L als 1,0 m^3 ingevuld.
x 0,045 | 101.3/(8.3144621*273.15) | Dit is het aantal mol. Je moet nog met het getal van Avogadro vermenigvuldigen.
U $n=\frac{pV}{RT}=\frac{1,013\cdot 10^{5}\cdot 1,0\cdot 10^{-3}}{8,31\cdot 273}=0,0446$ mol. $N=nN_A=0,0446\cdot 6,02\cdot 10^{23}=2,7\cdot 10^{22}$.
B 2 en 10

#t18 2.4.5 r d1 p2
V Een autoband heeft bij 7,0 °C een overdruk van 2,2 bar. De luchtdruk buiten is 1,0 bar. Door het rijden wordt de lucht in de band 47 °C. Het volume blijft gelijk. Hoe groot is de overdruk nu?
= 2,7 bar | (2.2[bar]+1[bar])*47[°C]/(7[°C])-1[bar]
x 2,5 bar | 2.2*320.15/280.15 | De gaswet geldt voor de absolute druk. Tel eerst de luchtdruk erbij.
x 3,7 bar | 3.2*320.15/280.15 | Dit is de absolute druk. Voor de overdruk trek je de luchtdruk er weer af.
x 20,5 bar | 3.2*47/7-1 | De verhouding van de temperaturen is met Celsius berekend.
U Absoluut: $p_2=3,2\cdot\frac{320}{280}=3,7$ bar. De overdruk is $3,7-1,0=2,7$ bar.
B 10

#t19 2.4.5 r p3
V Een ballon bevat 12 L helium van 20 °C bij een druk van $1,05\cdot 10^{5}$ Pa. De molaire massa van helium is 4,0 g/mol. Hoe groot is de massa van het helium?
= 2,1 g | 1.05e5[Pa]*12[L]/(R*20[°C])*4[g/mol]
x 0,52 g | 1.05e5*0.012/(8.3144621*293.15) | Dit is het aantal mol. Vermenigvuldig nog met de molaire massa.
x 0,13 g | 1.05e5*0.012/(8.3144621*293.15)/4 | Er is door de molaire massa gedeeld in plaats van ermee vermenigvuldigd.
x 30 g | 1.05e5*0.012/(8.3144621*20)*4 | Hier is met graden Celsius gerekend.
U $n=\frac{pV}{RT}=\frac{1,05\cdot 10^{5}\cdot 0,012}{8,31\cdot 293}=0,52$ mol. $m=0,52\cdot 4,0=2,1$ g.
B 10

#t20 2.5.1 r
V Een warmtemotor neemt per cyclus 800 J warmte op en staat 520 J warmte af. Hoe groot is het rendement?
= 35% | (800[J]-520[J])/(800[J])
x 65% | 100*520/800 | Dit is het deel dat als warmte wordt afgestaan, niet het deel dat arbeid wordt.
x 54% | 100*280/520 | Hier is gedeeld door de afgestane warmte. Deel door de opgenomen warmte.
U $W=Q_H-Q_C=800-520=280$ J. $e=\frac{W}{Q_H}=\frac{280}{800}=0,35$.
B 11

#t21 2.5.1 r
V Een ideale carnotmotor werkt tussen 500 K en 300 K. Per cyclus neemt hij 2,0 kJ warmte op. Hoeveel arbeid levert hij per cyclus?
= 0,80 kJ | 2[kJ]*(1-300[K]/(500[K]))
x 1,2 kJ | 2*300/500 | Dit is de warmte die de motor afstaat.
x 1,3 kJ | 2*(500/300-1) | Hier is door de lage temperatuur gedeeld in plaats van door de hoge.
U $e=1-\frac{T_C}{T_H}=1-\frac{300}{500}=0,40$. $W=eQ_H=0,40\cdot 2,0=0,80$ kJ.
B 11

#t22 2.5.1 i
V Een carnotmotor werkt tussen 600 K en 300 K. Je mag één temperatuur 20 K veranderen. Wat geeft het hoogste rendement?
= de lage temperatuur 20 K lager maken
x de hoge temperatuur 20 K hoger maken | Dit helpt ook, maar minder: van 50% naar 51,6%.
x de hoge temperatuur 20 K lager maken | Dan wordt het rendement kleiner.
x beide veranderingen naar een groter verschil zijn even goed | Het verschil is gelijk, maar je deelt door de hoge temperatuur. Die blijft in het ene geval kleiner.
U Lage temperatuur omlaag: $1-\frac{280}{600}=53,3$%. Hoge temperatuur omhoog: $1-\frac{300}{620}=51,6$%.
B 11

#t23 2.5.1 r p1
V Een elektriciteitscentrale levert 600 MW elektrisch vermogen met een rendement van 40%. Hoeveel warmte staat de centrale per seconde af aan de omgeving?
= 9,0·10^2 MJ | 600[MW]*1[s]*(1/0.4-1)
x 3,6·10^2 MJ | 600*0.6 | Hier is 60% van het geleverde vermogen genomen. Je moet 60% van het opgenomen vermogen nemen.
x 1,5·10^3 MJ | 600/0.4 | Dit is de warmte die de centrale per seconde opneemt.
x 2,4·10^2 MJ | 600*0.4 | Hier is het geleverde vermogen nog een keer met het rendement vermenigvuldigd.
U Opgenomen per seconde: $\frac{600}{0,40}=1500$ MJ. Afgestaan: $1500-600=9,0\cdot 10^{2}$ MJ.
B 11

#t24 2.5.2 r
V Een warmtepomp heeft een COP van 4,0 en geeft 6,0 kW warmte aan een huis. Hoeveel elektrisch vermogen gebruikt de pomp?
= 1,5 kW | 6[kW]/4
x 24 kW | 6*4 | Hier is vermenigvuldigd. De COP is warmte gedeeld door arbeid.
x 4,5 kW | 6-6/4 | Dit is het vermogen dat de pomp uit de buitenlucht of de bodem haalt.
U $e=\frac{Q_H}{W}$, dus per seconde $W=\frac{6,0}{4,0}=1,5$ kJ. De andere 4,5 kW komt gratis van buiten.
B 11

#t25 2.5.2 i
V Een warmtepomp levert 4 keer zoveel warmte als hij aan elektrische energie gebruikt. Waarom is dat niet in strijd met de wet van behoud van energie?
= de meeste warmte wordt van buiten naar binnen verplaatst en niet gemaakt
x de pomp heeft een rendement van 400% en maakt dus energie | Energie maken kan niet. Daarom heet dit getal COP en geen rendement.
x de wet van behoud van energie geldt niet voor warmte | Die wet geldt altijd. De eerste hoofdwet is er een vorm van.
x de elektrische energie wordt meerdere keren gebruikt | Elke joule elektrische energie wordt één keer omgezet.
U $Q_H=Q_C+W$. De arbeid is nodig om warmte van een koude naar een warme plaats te brengen. Dat gebeurt nooit vanzelf.
B 11

#t26 2.5.2 r
V Een koelkast haalt per cyclus 300 J warmte uit de binnenruimte. De COP is 3,0. Hoeveel warmte komt er per cyclus in de keuken?
= 4,0·10^2 J | 300[J]+300[J]/3
x 3,0·10^2 J | 300 | De arbeid van de compressor komt ook als warmte in de keuken terecht.
x 2,0·10^2 J | 300-100 | De arbeid moet erbij, niet eraf.
x 1,0·10^2 J | 300/3 | Dit is alleen de arbeid van de compressor.
U $W=\frac{Q_C}{e}=\frac{300}{3,0}=100$ J. $Q_H=Q_C+W=300+100=4,0\cdot 10^{2}$ J.
B 11

#t27 2.5.2 i p2
V Je laat de deur van een werkende koelkast openstaan in een goed geïsoleerde, dichte keuken. Wat gebeurt er op den duur met de gemiddelde temperatuur van de keuken?
= die stijgt
x die daalt | De koelkast haalt warmte uit de keuken, maar geeft aan de achterkant meer warmte af.
x die blijft gelijk | Dan zou de compressor geen energie mogen gebruiken.
U De koelkast geeft $Q_H=Q_C+W$ af aan dezelfde ruimte waar hij $Q_C$ uit haalt. Netto komt de elektrische energie erbij als warmte.
B 11

#t28 2.5.3 r
V Een gas zet uit bij constante druk. Hoeveel arbeid verricht het gas?
G 0 5 1 / 0 300 50 / 1,200:A 4,200:B / V (L) / p (kPa)
= 6,0·10^2 J | 200[kPa]*(4[L]-1[L])
x 8,0·10^2 J | 200*4 | Hier is het eindvolume gebruikt in plaats van de volumeverandering.
x 6,0·10^5 J | 200e3*3 | Het volume is in liter blijven staan. 1 L is 10^-3 m^3.
U $W=p\Delta V=200\cdot 10^{3}\cdot 3\cdot 10^{-3}=6,0\cdot 10^{2}$ J. Dit is de oppervlakte onder de lijn.
B 10

#t29 2.5.3 i
V Een gas in een vat met een vast volume neemt 500 J warmte op. Wat geldt voor de arbeid door het gas en de verandering van de inwendige energie?
= W = 0 en ΔU = 500 J
x W = 500 J en ΔU = 0 | Dat hoort bij een isotherm proces, waarbij het volume wel verandert.
x W = 500 J en ΔU = 500 J | Dan zou er samen 1000 J zijn, terwijl er maar 500 J is toegevoerd.
x W = 250 J en ΔU = 250 J | Zonder volumeverandering is er geen arbeid.
U Dit is een isochoor proces. $W=0$ omdat het volume gelijk blijft. Uit $\Delta U=Q-W$ volgt dan $\Delta U=500$ J.
B 10

#t30 2.5.3 i
V Een ideaal gas zet isotherm uit. Wat klopt?
= het gas neemt evenveel warmte op als het arbeid verricht
x het gas wisselt geen warmte uit met de omgeving | Dat is een adiabatisch proces. Dan zou het gas afkoelen.
x het gas verricht geen arbeid, want de temperatuur is constant | Het volume neemt toe, dus er is arbeid.
x de inwendige energie van het gas neemt toe | De inwendige energie van een ideaal gas hangt alleen af van de temperatuur en die blijft gelijk.
U Isotherm betekent $\Delta T=0$, dus $\Delta U=0$. Uit $\Delta U=Q-W$ volgt $Q=W$.
B 10

#t31 2.5.3 i
V In een dieselmotor wordt lucht zo snel samengeperst dat er vrijwel geen warmte kan ontsnappen. Wat gebeurt er met de temperatuur en waarom?
= die stijgt, want de arbeid op het gas komt in de inwendige energie
x die blijft gelijk, want er wordt geen warmte uitgewisseld | Zonder warmte kan de temperatuur toch veranderen, namelijk door arbeid.
x die daalt, want het volume wordt kleiner | Bij snel uitzetten daalt de temperatuur, bij samenpersen stijgt die.
x die stijgt, want de lucht neemt warmte op uit de cilinderwand | Het proces is adiabatisch: er is vrijwel geen warmte-uitwisseling.
U Dit is een adiabatisch proces: $Q=0$. Het gas verricht negatieve arbeid, dus $\Delta U=-W$ is positief. De lucht wordt zo heet dat de brandstof vanzelf ontbrandt.
B 10

#t32 2.5.3 r
V Een gas neemt 400 J warmte op en verricht daarbij 150 J arbeid op de omgeving. Hoeveel verandert de inwendige energie?
= +2,5·10^2 J | 400[J]-150[J]
x +5,5·10^2 J | 400+150 | Arbeid dóór het gas kost het gas energie. Die gaat eraf.
x −2,5·10^2 J | 150-400 | Het teken is omgekeerd. Er komt meer binnen dan eruit gaat.
U $\Delta U=Q-W=400-150=+2,5\cdot 10^{2}$ J. In deze afspraak is W de arbeid door het gas.
B 10

#t33 2.5.3 r
V Een hoeveelheid van 1,0 mol ideaal gas zet bij een constante temperatuur van 300 K uit van 10 L tot 20 L. Hoeveel arbeid verricht het gas?
= 1,7·10^3 J | R*300[K]*ln(20[L]/(10[L]))
x 7,5·10^2 J | 8.3144621*300*log(2) | Hier is de toets log gebruikt in plaats van ln.
x 5,0·10^3 J | 8.3144621*300*2 | De verhouding van de volumes staat in een natuurlijke logaritme. Die is vergeten.
x 2,5·10^3 J | 8.3144621*300 | Hier is gerekend alsof de druk constant op de beginwaarde blijft. Bij een isotherm proces daalt de druk.
U $W=nRT\ln\frac{V_f}{V_i}=1,0\cdot 8,31\cdot 300\cdot\ln 2=1,7\cdot 10^{3}$ J.
B 10

#t34 2.5.3 r p3
V Een gas doorloopt de kringloop A, B, C, D en weer A. Hoeveel arbeid verricht het gas netto in één kringloop?
G 0 5 1 / 0 400 50 / 1,100:A 1,300:B 4,300:C 4,100:D 1,100 / V (L) / p (kPa)
= 6,0·10^2 J | (300[kPa]-100[kPa])*(4[L]-1[L])
x 9,0·10^2 J | 300*3 | Dit is alleen de arbeid van B naar C. Van D naar A wordt er arbeid op het gas verricht.
x 1,2·10^3 J | 300*3+100*3 | De arbeid van D naar A is negatief en moet eraf.
x 3,0·10^2 J | 100*3 | Dit is alleen de grootte van de arbeid van D naar A.
U De netto arbeid is de oppervlakte binnen de kringloop: $200\cdot 10^{3}\cdot 3\cdot 10^{-3}=6,0\cdot 10^{2}$ J. Met de klok mee is die positief: een warmtemotor.
B 10

#t35 2.5.3 i
V Een ideaal gas gaat van A via B naar C. Wat voor proces is de stap van B naar C, en wat gebeurt er met de temperatuur?
G 0 5 1 / 0 400 50 / 1,300:A 4,300:B 4,100:C / V (L) / p (kPa)
= isochoor, de temperatuur daalt
x isochoor, de temperatuur stijgt | Bij een gelijk volume is de druk evenredig met de temperatuur. De druk daalt hier.
x isobaar, de temperatuur daalt | Isobaar betekent gelijke druk. Dat is de stap van A naar B.
x isotherm, de temperatuur blijft gelijk | Bij een isotherm is pV constant. Van B naar C wordt pV 3 keer zo klein.
U Een verticale lijn in het (p,V)-diagram betekent een constant volume. $T=\frac{pV}{nR}$ wordt kleiner als de druk daalt.
B 10
`);
