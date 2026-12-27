// 2.3 Warmte. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#v01 2.3.1 i
V Vergelijk een vol bad met water van 40 °C en een kopje thee van 90 °C. Beide koelen af tot 20 °C. Wat klopt?
= het bad staat meer warmte af, hoewel de thee een hogere temperatuur heeft
x de thee staat meer warmte af, want die heeft een hogere temperatuur | De warmte hangt ook af van de massa. Die is bij het bad veel groter.
x ze staan evenveel warmte af, want ze krijgen dezelfde eindtemperatuur | De eindtemperatuur is gelijk, maar massa en temperatuurdaling verschillen.
x het bad heeft een hogere temperatuur, want er zit meer energie in | Temperatuur is een maat voor de gemiddelde kinetische energie per deeltje, niet voor het totaal.
U $Q=cm\Delta T$. Een bad bevat ongeveer 150 kg water en een kopje 0,2 kg. De kleinere temperatuurdaling weegt daar niet tegen op.
B 9

#v02 2.3.1 i
V Welke zin gebruikt het woord warmte op de natuurkundig juiste manier?
= Het hete blok staat warmte af aan het koude water.
x Het hete blok heeft een warmte van 80 °C. | Hier is temperatuur bedoeld. Warmte meet je in joule.
x Het hete blok bevat meer warmte dan een koud blok. | Een voorwerp bevat inwendige energie. Warmte is energie die onderweg is.
x Kou stroomt van het water naar het hete blok. | Er stroomt geen kou. Er gaat energie van warm naar koud.
U Warmte is energie die door een temperatuurverschil van het ene naar het andere voorwerp gaat.
B 0

#v03 2.3.1 i
V Je pompt snel een fietsband op. De pomp wordt van binnen warm, terwijl er geen warmtebron is. Hoe komt dat?
= je verricht arbeid op de lucht, waardoor de inwendige energie toeneemt
x de lucht neemt warmte op uit de koudere omgeving | Warmte gaat vanzelf van warm naar koud, niet andersom.
x lucht wordt altijd warmer als je hem verplaatst | Verplaatsen alleen is niet genoeg. Het samenpersen kost arbeid.
x er ontstaat energie uit de druk | Energie ontstaat niet. Ze komt uit je spieren.
U Je kunt de inwendige energie op twee manieren verhogen: met warmte en met arbeid. Bij snel samenpersen is er nauwelijks tijd om warmte af te staan. Wrijving in de pomp draagt ook wat bij.
B 10

#v04 2.3.2 r
V Een metalen vat heeft een warmtecapaciteit van 850 J/K. Hoeveel warmte is nodig om het vat van 20 °C tot 65 °C te verwarmen?
= 38 kJ | 850[J/K]*45[K]
x 55 kJ | 0.85*65 | Hier is de eindtemperatuur gebruikt in plaats van het temperatuurverschil.
x 17 kJ | 0.85*20 | Hier is de begintemperatuur gebruikt in plaats van het temperatuurverschil.
U $Q=C\Delta T=850\cdot 45=38\cdot 10^{3}$ J, dus 38 kJ. De massa is niet nodig: die zit al in de warmtecapaciteit.
B 10

#v05 2.3.2 r
V Een waterkoker van 2,0 kW verwarmt 1,2 kg water van 15 °C tot 100 °C. De kan heeft een warmtecapaciteit van $3,0\cdot 10^{2}$ J/K en wordt even warm als het water. De soortelijke warmte van water is 4180 J/(kg·K). Hoe lang duurt dit minstens?
= 2,3·10^2 s | (1.2[kg]*4180[J/(kg·K)]+300[J/K])*85[K]/(2[kW])
x 2,1·10^2 s | 1.2*4180*85/2000 | De kan moet ook warm worden. Die is vergeten.
x 2,7·10^2 s | (1.2*4180+300)*100/2000 | Het temperatuurverschil is 85 °C en geen 100 °C.
x 13 s | 300*85/2000 | Dit is alleen de kan. Het water neemt de meeste warmte op.
U Per graad is $1,2\cdot 4180+300=5316$ J nodig. $Q=5316\cdot 85=4,5\cdot 10^{5}$ J. $t=\frac{Q}{P}=\frac{4,5\cdot 10^{5}}{2000}=2,3\cdot 10^{2}$ s.
B 9 en 10

#v06 2.3.2 i
V Voorwerp A heeft een 2 keer zo grote warmtecapaciteit als voorwerp B. Je geeft beide evenveel warmte. Hoe verhouden de temperatuurstijgingen zich?
= die van A is de helft van die van B
x die van A is 2 keer die van B | Een grote warmtecapaciteit betekent dat er meer warmte per graad nodig is.
x ze zijn gelijk | De warmte is gelijk, maar de warmtecapaciteit niet.
x dat hangt ook af van de massa's | De warmtecapaciteit geldt voor het hele voorwerp. De massa zit er al in.
U $\Delta T=\frac{Q}{C}$. Bij gelijke $Q$ geeft een 2 keer zo grote $C$ de helft van de temperatuurstijging.
B 10

#v07 2.3.3 r
V Een blokje metaal van 0,150 kg en 95,0 °C gaat in 0,200 kg water van 18,0 °C. De eindtemperatuur is 22,0 °C. Er gaat geen warmte verloren. De soortelijke warmte van water is 4180 J/(kg·K). Hoe groot is de soortelijke warmte van het metaal?
= 3,1·10^2 J/(kg·K) | 0.2[kg]*4180[J/(kg·K)]*4[K]/(0.15[kg]*73[K])
x 2,3·10^2 J/(kg·K) | 0.2*4180*4/(0.15*95) | Het metaal koelt af van 95,0 °C tot 22,0 °C. Dat is 73,0 °C en geen 95,0 °C.
x 1,0·10^5 J/(kg·K) | 0.2*4180*73/(0.15*4) | De temperatuurveranderingen van water en metaal zijn verwisseld.
U Opgenomen door het water: $0,200\cdot 4180\cdot 4,0=3344$ J. Afgestaan door het metaal: $0,150\cdot c\cdot 73,0$. Dus $c=\frac{3344}{0,150\cdot 73,0}=3,1\cdot 10^{2}$ J/(kg·K).
B 9

#v08 2.3.3 i
V Waarom is water geschikt als koelmiddel in een automotor?
= het neemt per kilogram en per graad veel warmte op
x het geleidt warmte beter dan metaal | Metalen geleiden veel beter dan water.
x het blijft altijd op dezelfde temperatuur | Water wordt in de motor wel warmer en staat die warmte af in de radiateur.
x het heeft een kleine soortelijke warmte en wordt dus snel warm | De soortelijke warmte van water is juist groot. Water wordt langzaam warm.
U De soortelijke warmte van water is 4180 J/(kg·K). Dat is ongeveer 4 keer die van lucht en 10 keer die van koper.
B 9

#v09 2.3.3 r
V Je mengt 0,20 kg water van 80 °C met 0,60 kg water van 20 °C. Er gaat geen warmte verloren. Wat wordt de eindtemperatuur?
= 35 °C | (0.2*80[°C]+0.6*20[°C])/0.8
x 50 °C | (80+20)/2 | Dit is het gewone gemiddelde. Er is 3 keer zoveel koud water als warm water.
x 65 °C | (0.6*80+0.2*20)/0.8 | De massa's zijn verwisseld.
U $0,20\cdot (80-T)=0,60\cdot (T-20)$. De soortelijke warmte valt weg. Dit geeft $T=\frac{0,20\cdot 80+0,60\cdot 20}{0,80}=35$ °C.
B 9

#v10 2.3.3 r p1
V Een dompelaar van 50 W verwarmt een goed geïsoleerd metalen blok van 1,0 kg. In 10 minuten stijgt de temperatuur van 20 °C tot 53 °C. Hoe groot is de soortelijke warmte?
= 9,1·10^2 J/(kg·K) | 50[W]*10[min]/(1[kg]*33[K])
x 5,7·10^2 J/(kg·K) | 50*600/53 | Hier is gedeeld door de eindtemperatuur. Je hebt het verschil nodig.
x 15 J/(kg·K) | 50*10/33 | De tijd is in minuten blijven staan. Watt is joule per seconde.
U $Q=Pt=50\cdot 600=3,0\cdot 10^{4}$ J. $c=\frac{Q}{m\Delta T}=\frac{3,0\cdot 10^{4}}{1,0\cdot 33}=9,1\cdot 10^{2}$ J/(kg·K). Dat past bij aluminium.
B 9

#v11 2.3.4 i
V Een thermosfles heeft een dubbele glaswand met een vacuüm ertussen en een spiegelende laag. Welke vorm van warmtetransport wordt vooral door de spiegelende laag beperkt?
= straling
x geleiding | Geleiding wordt beperkt door het vacuüm: daar zijn vrijwel geen deeltjes.
x stroming | Stroming wordt beperkt door het vacuüm. Zonder stof is er niets dat kan stromen.
x geleiding en stroming samen | Beide worden al tegengehouden door het vacuüm.
U Straling heeft geen tussenstof nodig en gaat dus wel door het vacuüm. Een spiegelend oppervlak zendt weinig straling uit en kaatst veel terug.
B 0

#v12 2.3.4 i
V Een radiator verwarmt een kamer. Hoe komt de meeste warmte bij de rest van de lucht in de kamer?
= door stroming: warme lucht stijgt op en koude lucht stroomt toe
x door geleiding door de lucht | Lucht is een slechte geleider. Geleiding speelt alleen dicht bij de radiator een rol.
x door straling die de lucht direct opwarmt | Een radiator straalt wel, maar lucht neemt daar weinig van op. Straling verwarmt vooral muren en mensen.
U Warme lucht heeft een kleinere dichtheid en stijgt op. Zo ontstaat een rondgaande stroming door de kamer.
B 0

#v13 2.3.4 i
V De zon verwarmt de aarde. Welke vorm van warmtetransport zorgt daarvoor in de ruimte tussen zon en aarde?
= straling, want die heeft geen tussenstof nodig
x stroming van heet gas van de zon naar de aarde | De zonnewind bestaat, maar brengt verwaarloosbaar weinig energie over vergeleken met de straling.
x geleiding door het vacuüm | Voor geleiding zijn deeltjes nodig die tegen elkaar botsen.
U Elektromagnetische straling gaat door vacuüm. Geleiding en stroming hebben stof nodig.
B 0

#v14 2.3.5 i p2
V Een metalen en een houten leuning staan al uren in dezelfde kamer van 18 °C. Toch voelt het metaal kouder. Waarom?
= metaal geleidt de warmte van je hand sneller weg
x metaal heeft een lagere temperatuur dan hout | Na uren in dezelfde kamer hebben beide dezelfde temperatuur.
x metaal straalt kou uit | Kou bestaat niet als energievorm. Je hand verliest warmte.
x hout maakt zelf een beetje warmte | Hout is geen warmtebron. Het houdt alleen de warmte van je hand beter vast.
U Je voelt niet de temperatuur, maar hoe snel je huid afkoelt. Bij een leuning van 50 °C is het andersom: dan voelt metaal juist heter.
B 10

#v15 2.3.5 i
V Waarom isoleert dubbel glas beter dan enkel glas van dezelfde totale glasdikte?
= de stilstaande gaslaag tussen de ruiten geleidt slecht
x dubbel glas laat minder zonlicht door | Dat scheelt maar weinig en is niet de reden van de isolatie.
x twee dunne ruiten geleiden samen beter dan één dikke | Dan zou dubbel glas juist slechter isoleren.
x tussen de ruiten zit warme lucht die de kamer verwarmt | Het gas is geen warmtebron. Het vormt een extra weerstand voor de warmtestroom.
U Gas heeft een veel kleinere warmtegeleidingscoëfficiënt dan glas. De spleet is zo smal dat er weinig stroming ontstaat. Vaak zit er argon in: dat geleidt nog slechter dan lucht.
B 10

#v16 2.3.5 i
V In een spouwmuur zit een luchtlaag van 6 cm. Lucht geleidt slecht. Waarom wordt de spouw dan toch gevuld met isolatiemateriaal?
= het materiaal houdt de lucht stil, zodat er geen stroming in de spouw ontstaat
x het materiaal geleidt veel slechter dan stilstaande lucht | De meeste isolatiematerialen geleiden ongeveer net zo goed als stilstaande lucht, of iets beter.
x het materiaal maakt zelf warmte | Isolatie is geen warmtebron.
x het materiaal maakt de muur zwaarder, en zware muren isoleren beter | Massa isoleert tegen geluid. Zwaar beton is juist een slechte warmte-isolator.
U In een brede spouw stijgt de lucht aan de warme kant en daalt die aan de koude kant. Die stroming brengt warmte over. Ook straling tussen de muren wordt door de vulling tegengehouden.
B 0

#v17 2.3.5 i
V Je pakt een ijsklontje in een wollen sjaal. Een ander ijsklontje ligt los op tafel. Welk smelt het eerst?
= het losse ijsklontje, want de sjaal houdt warmte uit de kamer tegen
x het ijsklontje in de sjaal, want wol is warm | Wol maakt geen warmte. Het vertraagt de warmtestroom, ook van buiten naar binnen.
x het ijsklontje in de sjaal, want de kou kan er niet uit | Er gaat geen kou naar buiten. Er gaat warmte naar het ijs toe.
x ze smelten even snel, want de kamer is even warm | De temperatuur is gelijk, maar de warmtestroom naar het ijs niet.
U Een isolator werkt twee kanten op. Hij houdt een warm lichaam warm en een koud ijsklontje koud.
B 0

#v18 2.3.6 r
V Een mens heeft een huidoppervlak van 1,5 m^2 en een huidtemperatuur van 33 °C. De omgeving is 20 °C. De emissiviteit is 0,97. Hoeveel vermogen straalt de blote huid netto uit?
= 1,2·10^2 W | 0.97*sb*1.5[m^2]*((33[°C])^4-(20[°C])^4)
x 7,2·10^2 W | 0.97*5.670373e-8*1.5*306.15^4 | Dit is het totale uitgestraalde vermogen. De straling die je van de omgeving terugkrijgt, moet er nog af.
x 0,085 W | 0.97*5.670373e-8*1.5*(33^4-20^4) | Hier is met graden Celsius gerekend. Bij de vierde macht is kelvin verplicht.
U $P=e\sigma A\left(T^4-T_0^4\right)=0,97\cdot 5,67\cdot 10^{-8}\cdot 1,5\cdot \left(306^4-293^4\right)=1,2\cdot 10^{2}$ W.
B 10

#v19 2.3.6 i
V De absolute temperatuur van een gloeidraad wordt 2 keer zo groot. Hoe verandert het uitgestraalde vermogen?
= het wordt 16 keer zo groot
x het wordt 2 keer zo groot | De temperatuur staat tot de vierde macht.
x het wordt 4 keer zo groot | Dit hoort bij een kwadraat. In de wet van Stefan-Boltzmann staat een vierde macht.
x het wordt 8 keer zo groot | Dit hoort bij een derde macht.
U $P$ is evenredig met $T^4$, en $2^4=16$. Dit geldt alleen voor de temperatuur in kelvin.
B 10

#v20 2.3.6 r
V Een zwart plaatje met een oppervlakte van 20 cm^2 straalt 100 W uit. De emissiviteit is 1,0. Wat is de temperatuur?
= 9,7·10^2 K | (100[W]/(sb*20[cm^2]))^0.25
x 97 K | (100/(5.670373e-8*20))^0.25 | De oppervlakte is in cm^2 blijven staan. 20 cm^2 is 0,0020 m^2.
x 9,4·10^5 K | (100/(5.670373e-8*0.002))^0.5 | Hier is de gewone wortel genomen in plaats van de vierdemachtswortel.
U $T^4=\frac{P}{e\sigma A}=\frac{100}{5,67\cdot 10^{-8}\cdot 0,0020}=8,8\cdot 10^{11}$. De vierdemachtswortel geeft $T=9,7\cdot 10^{2}$ K.
B 10

#v21 2.3.6 r p1
V Een kookplaat van 0,030 m^2 heeft een temperatuur van 500 K en een emissiviteit van 0,80. De omgeving is 293 K. Hoe groot is het netto stralingsvermogen?
= 75 W | 0.8*sb*0.03[m^2]*((500[K])^4-(293[K])^4)
x 85 W | 0.8*5.670373e-8*0.03*500^4 | De straling die de plaat van de omgeving opneemt, is vergeten.
x 94 W | 5.670373e-8*0.03*(500^4-293^4) | De emissiviteit is vergeten.
x 2,5 W | 0.8*5.670373e-8*0.03*207^4 | Het verschil van twee vierdemachten is niet de vierde macht van het verschil.
U $P=e\sigma A\left(T^4-T_0^4\right)=0,80\cdot 5,67\cdot 10^{-8}\cdot 0,030\cdot \left(500^4-293^4\right)=75$ W.
B 10

#v22 2.3.6 i p3
V Een matzwarte en een glimmende kan zijn even groot en gevuld met water van 80 °C. Daarna zet je dezelfde kannen met koud water in de zon. Wat klopt?
= de zwarte kan koelt het snelst af en warmt het snelst op
x de zwarte kan koelt het snelst af, de glimmende warmt het snelst op | Een oppervlak dat goed uitstraalt, neemt ook goed op.
x de zwarte kan koelt het langzaamst af en warmt het snelst op | Zwart houdt warmte niet vast. Het straalt juist sterk uit.
x beide kannen gedragen zich gelijk, want de temperatuur is gelijk | De emissiviteit verschilt en die telt mee in het stralingsvermogen.
U De emissiviteit van mat zwart is bijna 1, die van glimmend metaal bijna 0. Bij een bepaalde golflengte zijn uitstralen en opnemen even goed of even slecht.
B 10

#v23 2.3.7 r
V Een bakstenen muur van 10 m^2 is 20 cm dik. De warmtegeleidingscoëfficiënt is 0,80 W/(m·K). Het verschil tussen de oppervlaktetemperaturen is 15 °C. Hoe groot is de warmtestroom?
= 6,0·10^2 W | 0.8[W/(m·K)]*10[m^2]*15[K]/(20[cm])
x 24 W | 0.8*10*15*0.2 | Hier is met de dikte vermenigvuldigd. Een dikkere muur laat juist minder warmte door.
x 6,0 W | 0.8*10*15/20 | De dikte is in cm blijven staan.
U $P=\lambda\frac{A\Delta T}{d}=0,80\cdot\frac{10\cdot 15}{0,20}=6,0\cdot 10^{2}$ W.
B 10

#v24 2.3.7 i
V Je maakt een isolatielaag 2 keer zo dik. Het temperatuurverschil over de laag blijft gelijk. Wat gebeurt er met de warmtestroom door de laag?
= die wordt 2 keer zo klein
x die wordt 4 keer zo klein | De dikte staat er zonder kwadraat.
x die wordt nul | Een isolator houdt nooit alles tegen.
x die blijft gelijk, want de stof is gelijk | De warmtegeleidingscoëfficiënt is gelijk, maar de dikte telt ook mee.
U $P=\lambda\frac{A\Delta T}{d}$. De warmtestroom is omgekeerd evenredig met de dikte. De eerste centimeters isolatie leveren daarom het meeste op.
B 10

#v25 2.3.7 r
V Een ruit van 1,2 m^2 is 4,0 mm dik. De warmtegeleidingscoëfficiënt van glas is 0,80 W/(m·K). De twee glasoppervlakken verschillen 2,0 °C in temperatuur. Hoeveel warmte gaat er in 1,0 uur door de ruit?
= 1,7 MJ | 0.8[W/(m·K)]*1.2[m^2]*2[K]/(4[mm])*1[uur]
x 0,48 MJ | 0.8*1.2*2/0.004/1000 | Dit getal hoort bij kWh: 0,48 kW gedurende 1,0 uur. Je moet nog met 3,6 vermenigvuldigen.
x 0,029 MJ | 0.8*1.2*2/0.004*60/1e6 | Een uur is 3600 s, geen 60 s.
U $P=0,80\cdot\frac{1,2\cdot 2,0}{0,0040}=480$ W. $Q=Pt=480\cdot 3600=1,7\cdot 10^{6}$ J.
B 10

#v26 2.3.7 r p3
V Een muur bestaat uit 10 cm baksteen (0,60 W/(m·K)) en 5,0 cm isolatie (0,040 W/(m·K)). Door beide lagen gaat dezelfde warmtestroom. Hoeveel keer zo groot is het temperatuurverschil over de isolatie als over de baksteen?
= 7,5 | (5[cm]/(0.04[W/(m·K)]))/(10[cm]/(0.6[W/(m·K)]))
x 15 | 0.6/0.04 | Hier zijn alleen de coëfficiënten vergeleken. De isolatie is ook 2 keer zo dun.
x 0,50 | 5/10 | Hier zijn alleen de diktes vergeleken.
x 30 | 0.6/0.04*2 | De verhouding van de diktes is omgekeerd gebruikt.
U $\Delta T=\frac{Pd}{\lambda A}$, dus vergelijk $\frac{d}{\lambda}$. Isolatie: $\frac{0,050}{0,040}=1,25$. Baksteen: $\frac{0,10}{0,60}=0,167$. De verhouding is 7,5.
B 10

#v27 2.3.4 i p2
V Na een heldere, windstille nacht ligt er ijs op het dak van een auto. De luchttemperatuur is niet onder 2 °C geweest. Hoe kan dat?
= het dak straalt meer warmte uit naar de koude hemel dan het terugkrijgt
x het dak geleidt zijn warmte naar de koudere lucht | De lucht was 2 °C. Door geleiding wordt het dak niet kouder dan de lucht.
x metaal koelt altijd verder af dan de omgeving | In een gesloten ruimte krijgt metaal gewoon de temperatuur van de omgeving.
x stromende lucht heeft het dak onder 0 °C gekoeld | Lucht van 2 °C kan een droog dak niet onder 2 °C brengen. Bovendien was het windstil.
U Een heldere hemel straalt weinig terug. Bij bewolking straalt de onderkant van de wolken wel terug, en dan vriest het veel minder snel aan de grond.
B 10
`);
