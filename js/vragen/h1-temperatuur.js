// 2.1 Temperatuur en 2.2 Fasen. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#u01 2.1.1 r d0
V Stikstof kookt bij standaarddruk bij 77 K. Hoeveel graden Celsius is dat?
= −196 °C | 77[K]
x 350 °C | 77+273.15 | Hier is 273 opgeteld. Van kelvin naar Celsius trek je 273 af.
x −350 °C | -(77+273.15) | Dit is kouder dan het absolute nulpunt van −273 °C. Dat kan niet.
U $t=T-273,15=77-273,15=-196$ °C.
B 2

#u02 2.1.1 i
V Water wordt opgewarmd van 20 °C tot 40 °C. Welke uitspraak klopt?
= de absolute temperatuur wordt ongeveer 7% groter
x de absolute temperatuur wordt 2 keer zo groot | Verhoudingen mag je alleen met kelvin berekenen. Het nulpunt van de schaal van Celsius is een afspraak.
x de temperatuur stijgt met 293 K | Een verschil van 20 °C is ook een verschil van 20 K. Bij een verschil tel je geen 273 op.
x de absolute temperatuur verandert niet | De absolute temperatuur stijgt met 20 K.
U $\frac{313}{293}=1,07$. Het verschil is op beide schalen even groot: 20 °C of 20 K.
B 2

#u03 2.1.1 i
V In welke formule mag je de temperaturen in graden Celsius invullen?
= $Q=cm\Delta T$
x $pV=nRT$ | Hier staat de temperatuur zelf en geen verschil. Dan is kelvin verplicht.
x $e=1-\frac{T_C}{T_H}$ | Een verhouding van temperaturen klopt alleen in kelvin.
x $P=e\sigma A\left(T^4-T_0^4\right)$ | De vierde macht van een temperatuur klopt alleen in kelvin. Dit is iets anders dan een temperatuurverschil tot de vierde.
U Alleen als er een gewoon temperatuurverschil staat, maakt het niet uit. Een verschil in °C is even groot als in K.
B 9

#u04 2.1.1 r d0 p1
V Een gas van 20 °C wordt verwarmd tot de absolute temperatuur 1,5 keer zo groot is. Wat is de nieuwe temperatuur?
= 167 °C | 1.5*20[°C]
x 30 °C | 1.5*20 | Hier is met graden Celsius vermenigvuldigd. Een verhouding klopt alleen in kelvin.
x 440 °C | 1.5*293.15 | Dit getal is de nieuwe temperatuur in kelvin.
U $T=1,5\cdot 293=440$ K. Dat is $440-273=167$ °C.
B 2

#u05 2.1.2 i
V Waarom stijgt de vloeistof in een glazen thermometer als het warmer wordt?
= de vloeistof zet meer uit dan het glas
x het glas krimpt als het warmer wordt | Glas zet ook uit, alleen minder dan de vloeistof.
x de vloeistof krijgt meer massa | De massa blijft gelijk. Alleen het volume wordt groter.
x de vloeistof gaat koken en wordt omhoog geduwd | De vloeistof blijft vloeibaar. Een thermometer is juist bedoeld voor temperaturen onder het kookpunt.
U Beide zetten uit, maar de vloeistof veel meer. In een dunne buis wordt een kleine volumetoename goed zichtbaar.
B 9

#u06 2.1.2 i
V Een rechte bimetaalstrip bestaat uit een laag messing en een laag staal. Messing zet meer uit dan staal. Wat gebeurt er als je de strip verwarmt?
= de strip buigt, met het messing aan de buitenkant van de bocht
x de strip buigt, met het staal aan de buitenkant van de bocht | De buitenbocht is het langst. Daar hoort het metaal dat het meest uitzet.
x de strip wordt langer maar blijft recht | De lagen zitten aan elkaar vast en willen verschillende lengtes hebben. Dan moet de strip krommen.
U Het messing wordt langer dan het staal. De langste laag ligt in de buitenbocht. Zo werken een wijzerthermometer en een oude thermostaat.
B 9

#u07 2.1.2 i
V Welke thermometer is geschikt om de temperatuur in een oven van 1200 °C te meten?
= een thermokoppel
x een thermometer met alcohol | Alcohol kookt al bij 78 °C.
x een thermometer met kwik | Kwik kookt bij 357 °C en het glas wordt zacht.
x een koortsthermometer | Die meet alleen rond de lichaamstemperatuur.
U Een thermokoppel bestaat uit twee verschillende metalen. Het geeft een spanning die afhangt van het temperatuurverschil tussen de lasplaats en de aansluitpunten. Met geschikte metalen werkt dat tot ver boven 1200 °C.
B 0

#u08 2.1.2 i
V In een digitale thermometer staat een NTC in serie met een vaste weerstand op een constante spanning. Wat gebeurt er met de spanning over de NTC als het warmer wordt?
= die daalt, want de weerstand van de NTC wordt kleiner
x die stijgt, want de weerstand van de NTC wordt groter | Dat hoort bij een PTC. Bij een NTC daalt de weerstand als het warmer wordt.
x die stijgt, want er loopt meer stroom | De stroom wordt wel groter. Daardoor neemt de vaste weerstand een groter deel van de spanning over.
x die blijft gelijk, want de totale spanning is constant | De verdeling van de spanning verandert wel, omdat één van de weerstanden verandert.
U NTC betekent: negatieve temperatuurcoëfficiënt. In serie krijgt de kleinste weerstand de kleinste spanning.
B 0

#u09 2.1.2 i p2
V Een infraroodthermometer wijst bij een glimmende metalen pan met kokend water maar 45 °C aan. Hoe komt dat?
= de pan heeft een kleine emissiviteit en zendt minder straling uit dan de meter verwacht
x de buitenkant van een metalen pan met kokend water is maar 45 °C | Metaal geleidt goed. De buitenkant is bijna net zo warm als het water.
x metaal zendt geen warmtestraling uit | Elk voorwerp boven 0 K straalt. Glimmend metaal doet dat ook, maar zwak.
x de meter meet alleen de temperatuur van de lucht | De meter vangt straling van het oppervlak op, niet van de lucht ertussen.
U De meter rekent met een vaste emissiviteit, vaak 0,95. Glimmend metaal zit daar ver onder. Een stukje mat plakband op de pan geeft wel een goede meting.
B 10

#u10 2.1.3 r
V Een stalen rail is 25 m lang bij −10 °C. De uitzettingscoëfficiënt is $12\cdot 10^{-6}$ 1/K. Hoeveel langer is de rail bij 40 °C?
= 15 mm | 12e-6[1/K]*25[m]*50[K]
x 9,0 mm | 12e-6*25000*30 | Het temperatuurverschil van −10 °C tot 40 °C is 50 °C en geen 30 °C.
x 0,60 mm | 12e-6*50*1000 | Dit is de uitzetting van 1 m rail. De lengte is vergeten.
x 12 mm | 12e-6*25000*40 | Hier is de eindtemperatuur gebruikt in plaats van het verschil.
U $\Delta L=\alpha L_0\Delta T=12\cdot 10^{-6}\cdot 25\cdot 50=0,015$ m, dus 15 mm.
B 9

#u11 2.1.3 i
V In een metalen plaat zit een rond gat. Je verwarmt de hele plaat gelijkmatig. Wat gebeurt er met het gat?
= het wordt groter
x het wordt kleiner | De plaat zet in alle richtingen naar verhouding evenveel uit, ook de rand van het gat.
x het blijft even groot | De omtrek van het gat is een rand van metaal. Die wordt langer.
U Alle afstanden in de plaat worden met dezelfde factor groter, ook de diameter van het gat. Daarom laat een vastzittend metalen deksel los als je het deksel verwarmt.
B 9

#u12 2.1.3 r
V Een tank is tot de rand gevuld met 50 L benzine van 10 °C. De volume-uitzettingscoëfficiënt is $9,5\cdot 10^{-4}$ 1/K. Hoeveel benzine loopt eruit bij 30 °C? Verwaarloos de uitzetting van de tank.
= 0,95 L | 9.5e-4[1/K]*50[L]*20[K]
x 1,4 L | 9.5e-4*50*30 | Hier is de eindtemperatuur gebruikt in plaats van het verschil van 20 °C.
x 0,019 L | 9.5e-4*20 | Dit is de uitzetting van 1 L. Je moet nog met 50 L vermenigvuldigen.
U $\Delta V=\beta V_0\Delta T=9,5\cdot 10^{-4}\cdot 50\cdot 20=0,95$ L.
B 9

#u13 2.1.3 i p1
V Een metalen staaf van 2,0 m wordt 1,2 mm langer als je hem 50 °C opwarmt. Je warmt een staaf van 1,0 m van hetzelfde metaal 100 °C op. Hoeveel langer wordt die?
= 1,2 mm
x 0,6 mm | Hier is alleen de halve lengte meegeteld. Het temperatuurverschil is ook 2 keer zo groot.
x 2,4 mm | Hier is alleen het grotere temperatuurverschil meegeteld.
x 4,8 mm | De halve lengte maakt de uitzetting kleiner, niet groter.
U $\Delta L=\alpha L_0\Delta T$. De lengte is 2 keer zo klein en het temperatuurverschil 2 keer zo groot. Samen blijft de uitzetting gelijk.
B 9

#u14 2.1.3 r p3
V Een aluminium staaf van 1,00 m en 20 °C wordt 1,44 mm langer door verwarmen. De uitzettingscoëfficiënt is $24\cdot 10^{-6}$ 1/K. Wat is de eindtemperatuur?
= 80 °C | 20[°C]+1.44[mm]/(24e-6[1/K]*1[m])
x 60 °C | 1.44e-3/24e-6 | Dit is het temperatuurverschil. De begintemperatuur moet er nog bij.
x 40 °C | 1.44e-3/24e-6-20 | De begintemperatuur is afgetrokken in plaats van opgeteld.
U $\Delta T=\frac{\Delta L}{\alpha L_0}=\frac{1,44\cdot 10^{-3}}{24\cdot 10^{-6}\cdot 1,00}=60$ K. De eindtemperatuur is $20+60=80$ °C.
B 9

#u15 2.1.4 i
V Wat gebeurt er met de deeltjes van een stof als de temperatuur naar het absolute nulpunt gaat?
= hun bewegingsenergie nadert de kleinst mogelijke waarde
x hun massa nadert nul | De massa van deeltjes verandert niet door afkoelen.
x hun bewegingsenergie wordt negatief | Kinetische energie kan niet negatief zijn.
x ze worden zelf steeds kleiner | Niet de deeltjes krimpen. Meestal komen ze alleen dichter bij elkaar.
U Temperatuur hangt samen met de beweging van de deeltjes. Minder dan de kleinste waarde kan niet, dus er is een laagste temperatuur: 0 K of −273,15 °C.
B 2

#u16 2.1.4 r d0
V Van een afgesloten hoeveelheid gas met een vast volume is de druk gemeten. Bij 0 °C is die 100 kPa, bij 100 °C is die 137 kPa. Je trekt de lijn door tot de druk nul is. Welke temperatuur lees je daar af?
G 0 100 20 / 0 160 20 / 0,100 100,137 / t (°C) / p (kPa)
= −270 °C | 0[°C]-100[kPa]*100[K]/(137[kPa]-100[kPa])
x −370 °C | -137/0.37 | Van 137 kPa naar nul is het 370 graden omlaag. Die tel je vanaf 100 °C, niet vanaf 0 °C.
x −37 °C | 100-137 | Dit getal is het drukverschil in kPa, geen temperatuur.
U De druk daalt 0,37 kPa per graad. Van 100 kPa naar nul is dat $\frac{100}{0,37}=270$ °C onder nul. De werkelijke waarde is −273 °C. Het verschil komt door kleine meetfouten.
B 0

#u17 2.1.4 i
V Waarom vind je het absolute nulpunt met een gasthermometer alleen door de grafiek door te trekken?
= elk echt gas wordt vloeibaar of vast voordat 0 K is bereikt
x de druk van een gas is onder 0 °C altijd nul | Ook onder 0 °C heeft een gas druk. Die daalt gelijkmatig.
x de druk van een gas wordt onder 0 °C negatief | De druk wordt pas bij 0 K nul en wordt niet negatief.
x een manometer werkt alleen boven 0 °C | De beperking zit in het gas, niet in de manometer.
U De rechte lijn hoort bij een ideaal gas. Bij lage temperaturen gaan de krachten tussen de deeltjes meetellen en condenseert het gas.
B 10

#u18 2.2.1 i
V Water kookt en je blijft verwarmen. De temperatuur blijft 100 °C. Waar gaat de toegevoerde energie vooral naartoe?
= naar het losmaken van de moleculen van elkaar
x naar een hogere gemiddelde snelheid van de moleculen | Dan zou de temperatuur stijgen.
x naar het splitsen van moleculen in waterstof en zuurstof | Dat is een chemische reactie. Bij koken blijven de watermoleculen heel.
x nergens naartoe, de energie verdwijnt | Energie gaat niet verloren.
U De potentiële energie van de moleculen neemt toe. Een klein deel gaat naar het wegduwen van de buitenlucht. De gemiddelde kinetische energie blijft gelijk, dus de temperatuur ook.
B 10

#u19 2.2.1 i
V Wat is het verschil tussen verdampen en koken?
= verdampen gebeurt aan het oppervlak bij elke temperatuur, koken in de hele vloeistof bij het kookpunt
x verdampen gebeurt alleen boven 100 °C, koken alleen bij 100 °C | Een plas droogt ook op bij 10 °C.
x bij verdampen is geen energie nodig, bij koken wel | Voor beide is verdampingswarmte nodig. Bij verdampen komt die vaak uit de omgeving.
x bij verdampen ontstaat damp, bij koken ontstaat lucht | De bellen in kokend water bestaan uit waterdamp.
U Bij het kookpunt is de dampdruk gelijk aan de buitendruk. Dan kunnen er ook binnen in de vloeistof dampbellen blijven bestaan.
B 0

#u20 2.2.1 i
V Op een glas koude limonade ontstaan druppels aan de buitenkant. Wat gebeurt hier?
= waterdamp uit de lucht condenseert op het koude glas
x limonade lekt door kleine gaatjes in het glas | Glas laat geen water door. Je ziet het ook bij een dicht blikje.
x de lucht zelf wordt vloeibaar | Stikstof en zuurstof worden pas rond −190 °C vloeibaar.
x limonade verdampt en gaat door het glas heen | De damp komt uit de lucht in de kamer.
U De lucht langs het glas koelt af. Onder het dauwpunt kan de lucht niet alle waterdamp vasthouden. Bij condenseren komt warmte vrij.
B 0

#u21 2.2.1 i p2
V Vergelijk vloeibaar water van 100 °C met waterdamp van 100 °C. Wat klopt voor de moleculen?
= de gemiddelde kinetische energie is gelijk, de potentiële energie is in de damp groter
x de gemiddelde kinetische energie is in de damp groter, de potentiële energie is gelijk | Gelijke temperatuur betekent een gelijke gemiddelde kinetische energie.
x beide energieën zijn in de damp groter | De potentiële energie wel, de kinetische niet. De temperatuur is gelijk.
x beide energieën zijn gelijk | Dan zou er geen verdampingswarmte nodig zijn.
U De verdampingswarmte zit in de grotere afstand tussen de moleculen. Daarom geeft stoom van 100 °C veel ergere brandwonden dan water van 100 °C.
B 10

#u22 2.2.2 i
V Op een koude nacht ontstaan er ijskristallen op een autoruit. De waterdamp uit de lucht wordt meteen vast. Hoe heet deze faseovergang?
= rijpen
x stollen | Stollen is van vloeibaar naar vast. Hier is geen vloeistof geweest.
x condenseren | Condenseren is van gas naar vloeibaar.
x sublimeren | Sublimeren is de omgekeerde weg: van vast naar gas.
U De fasedriehoek heeft zes overgangen: smelten, stollen, verdampen, condenseren, sublimeren (vervluchtigen) en rijpen (desublimeren).
B 0

#u23 2.2.2 i
V Dit is het fasediagram van een stof. In welk gebied is de stof vloeibaar?
G 100 400 50 / 0 80 10 / 100,0 150,5 200,20 220,80 200,20 250,30 300,46 350,70 *150,50:A *260,60:B *300,15:C / T (K) / p (bar)
= gebied B
x gebied A | Bij lage temperatuur en hoge druk is de stof vast.
x gebied C | Bij hoge temperatuur en lage druk is de stof een gas.
U Van links naar rechts bij hoge druk: vast, vloeibaar en bij nog hogere temperatuur gasvormig. De vloeistof ligt tussen de smeltlijn en de dampdruklijn.
B 0

#u24 2.2.2 i
V Dit is het fasediagram van een stof. A is vast, B is vloeibaar en C is gas. Je verwarmt de vaste stof bij een constante druk van 10 bar. Wat gebeurt er?
G 100 400 50 / 0 80 10 / 100,0 150,5 200,20 220,80 200,20 250,30 300,46 350,70 *150,50:A *260,60:B *300,15:C / T (K) / p (bar)
= de stof sublimeert
x de stof smelt en verdampt daarna | Dat gebeurt pas bij een druk boven die van het tripelpunt, hier 20 bar.
x de stof smelt en blijft vloeibaar | Bij 10 bar kom je nergens in gebied B.
x de stof blijft vast | De lijn van 10 bar gaat van gebied A naar gebied C.
U Trek een horizontale lijn bij 10 bar. Die gaat rechtstreeks van vast naar gas. Zo gedraagt droogijs (vast CO2) zich bij gewone luchtdruk.
B 0

#u25 2.2.2 i p3
V In het (p,T)-diagram van water helt de smeltlijn naar links. Bij de meeste stoffen helt die naar rechts. Wat betekent dat voor water?
= bij een hogere druk smelt ijs bij een lagere temperatuur
x bij een hogere druk smelt ijs bij een hogere temperatuur | Dat hoort bij een smeltlijn die naar rechts helt.
x bij een hogere druk kookt water bij een lagere temperatuur | De smeltlijn zegt niets over koken. Bij een hogere druk ligt het kookpunt juist hoger.
x ijs heeft een grotere dichtheid dan water | Het is andersom. IJs neemt meer ruimte in, en een hogere druk werkt dat tegen.
U Volg de lijn omhoog: bij een hogere druk hoort een lagere temperatuur. Water is hierin een uitzondering. Dat komt doordat ijs een kleinere dichtheid heeft dan water. Daarom drijft ijs ook.
B 0

#u26 2.2.3 i
V Een vaste stof wordt met een constant vermogen verwarmd. Aan het eind van de meting is alles vloeibaar en al verder opgewarmd. De grafiek toont de temperatuur. Wat kun je zeggen over de stof?
G 0 14 2 / 0 120 20 / 0,20 4,60 10,60 14,100 / t (min) / T (°C)
= een zuivere stof met een smeltpunt van 60 °C
x een zuivere stof met een smeltpunt van 100 °C | Bij 100 °C is geen vlak stuk te zien. Daar stopt alleen de meting.
x een mengsel met een smelttraject van 20 °C tot 60 °C | In dat deel stijgt de temperatuur gelijkmatig: daar wordt de vaste stof warmer.
x een mengsel met een smelttraject van 60 °C tot 100 °C | In dat deel is de stof al vloeibaar en wordt die warmer.
U Tijdens het smelten blijft de temperatuur van een zuivere stof gelijk. Het vlakke stuk ligt bij 60 °C.
B 0

#u27 2.2.3 i
V Een vast mengsel wordt met een constant vermogen verwarmd. Aan het eind van de meting is alles vloeibaar en al verder opgewarmd. Wat is het smelttraject?
G 0 14 2 / 0 100 10 / 0,20 4,50 10,60 13,90 / t (min) / T (°C)
= van 50 °C tot 60 °C
x van 20 °C tot 50 °C | Hier stijgt de temperatuur snel: het mengsel is nog vast.
x van 60 °C tot 90 °C | Hier is alles al gesmolten.
x alleen bij 50 °C | Een vast smeltpunt geeft een vlak stuk. Hier loopt de temperatuur tijdens het smelten langzaam op.
U Tijdens het smelten gaat een groot deel van de warmte naar de faseovergang. De temperatuur stijgt dan langzamer. Bij een mengsel blijft die niet gelijk.
B 0

#u28 2.2.3 i
V Een vloeistof stolt in een koude ruimte. De temperatuur blijft een tijd gelijk, terwijl de stof wel warmte afstaat. Hoe kan dat?
= bij het vormen van de vaste stof komt energie vrij die het warmteverlies aanvult
x de ruimte geeft evenveel warmte terug aan de stof | De ruimte is kouder. Er gaat netto warmte van de stof naar de ruimte.
x de deeltjes gaan tijdens het stollen sneller bewegen | Dan zou de temperatuur stijgen. De gemiddelde kinetische energie blijft gelijk.
x de thermometer reageert te langzaam | Het vlakke stuk is echt. Het komt terug bij elke zuivere stof.
U Bij stollen wordt de potentiële energie van de deeltjes kleiner. Die energie komt vrij als stollingswarmte. Pas als alles vast is, daalt de temperatuur weer.
B 10

#u29 2.2.4 r p2
V Je verwarmt 0,50 kg van een vaste stof met een constant vermogen van 200 W. Alle warmte gaat naar de stof. Hoe groot is de smeltwarmte?
G 0 14 2 / 0 120 20 / 0,20 4,60 10,60 14,100 / t (min) / T (°C)
= 1,4·10^5 J/kg | 200[W]*6[min]/(0.5[kg])
x 2,4·10^5 J/kg | 200*600/0.5 | Hier zijn alle 10 minuten geteld. Het smelten begint pas na 4 minuten.
x 7,2·10^4 J/kg | 200*360 | Dit is de warmte in joule. Je moet nog door de massa delen.
x 2,4·10^3 J/kg | 200*6/0.5 | De tijd is in minuten blijven staan.
U Het smelten duurt 6 minuten, dus 360 s. $Q=Pt=200\cdot 360=7,2\cdot 10^{4}$ J. $L=\frac{Q}{m}=\frac{7,2\cdot 10^{4}}{0,50}=1,4\cdot 10^{5}$ J/kg.
B 10

#u30 2.2.4 r
V Hoeveel warmte is nodig om 0,20 kg ijs van 0 °C te smelten? De smeltwarmte van ijs is 334 kJ/kg.
= 67 kJ | 0.2[kg]*334000[J/kg]
x 1,7·10^3 kJ | 334/0.2 | Hier is gedeeld door de massa in plaats van vermenigvuldigd.
x 84 kJ | 0.2*4.18*100 | Dit is de warmte om 0,20 kg water van 0 °C tot 100 °C te verwarmen.
U $Q=mL=0,20\cdot 334=67$ kJ. Er komt geen temperatuurverschil in voor: het ijs wordt water van 0 °C.
B 10

#u31 2.2.4 r
V Je maakt van 0,10 kg ijs van 0 °C water van 20 °C. De smeltwarmte is 334 kJ/kg, de soortelijke warmte van water is 4,18 kJ/(kg·K). Hoeveel warmte is nodig?
= 42 kJ | 0.1[kg]*334000[J/kg]+0.1[kg]*4180[J/(kg·K)]*20[K]
x 33 kJ | 0.1*334 | Dit is alleen het smelten. Het water moet daarna nog warmer worden.
x 8,4 kJ | 0.1*4.18*20 | Dit is alleen het opwarmen. Het smelten is vergeten.
x 25 kJ | 0.1*334-0.1*4.18*20 | De twee bijdragen zijn van elkaar afgetrokken. Voor beide stappen is warmte nodig.
U Smelten: $0,10\cdot 334=33,4$ kJ. Opwarmen: $0,10\cdot 4,18\cdot 20=8,4$ kJ. Samen 42 kJ.
B 9 en 10

#u32 2.2.4 r
V Je leidt 0,050 kg stoom van 100 °C in 1,00 kg water van 20 °C. Alle stoom condenseert en er gaat geen warmte verloren. De verdampingswarmte is $2,26\cdot 10^{6}$ J/kg, de soortelijke warmte van water 4180 J/(kg·K). Wat wordt de eindtemperatuur?
= 50 °C | (0.05[kg]*2.26e6[J/kg]+0.05[kg]*4180[J/(kg·K)]*100[°C]+1[kg]*4180[J/(kg·K)]*20[°C])/(1.05[kg]*4180[J/(kg·K)])
x 24 °C | (0.05*100+20)/1.05 | Hier is alleen warm water met koud water gemengd. De condensatiewarmte is vergeten.
x 47 °C | 20+0.05*2.26e6/4180 | Het gecondenseerde water van 100 °C koelt daarna ook nog af. Die warmte ontbreekt.
x 60 °C | 60 | Dit is het gemiddelde van 20 °C en 100 °C.
U Afgestaan: $0,050\cdot 2,26\cdot 10^{6}+0,050\cdot 4180\cdot (100-T)$. Opgenomen: $1,00\cdot 4180\cdot (T-20)$. Gelijkstellen geeft T = 50 °C.
B 9 en 10

#u33 2.2.4 i
V Waarom koel je af als zweet op je huid verdampt?
= het verdampen kost warmte en die komt vooral uit je huid
x zweet is altijd kouder dan de lucht | Zweet heeft ongeveer de temperatuur van je huid. Het verdampen zorgt voor de koeling.
x bij verdampen komt warmte vrij die wegwaait | Bij verdampen wordt juist warmte opgenomen. Warmte komt vrij bij condenseren.
x water is een slechte warmtegeleider | Dat verklaart niet waarom het verdwijnen van water verkoeling geeft.
U De snelste moleculen ontsnappen. De rest heeft gemiddeld minder kinetische energie en is dus kouder. Voor 1 g water is ongeveer 2,4 kJ nodig.
B 10

#u34 2.2.5 i
V Wat is het tripelpunt van een stof?
= de druk en temperatuur waarbij vast, vloeibaar en gas naast elkaar in evenwicht zijn
x de temperatuur waarboven de stof niet meer vloeibaar kan worden door samenpersen | Dat is de kritische temperatuur.
x de temperatuur waarbij de stof bij standaarddruk smelt | Dat is het gewone smeltpunt.
x de druk en temperatuur waarbij de drie fasen dezelfde dichtheid hebben | De fasen zijn in evenwicht, maar hebben verschillende dichtheden.
U In het fasediagram komen de drie lijnen daar samen. Voor water is dat bij 273,16 K en 611 Pa.
B 0

#u35 2.2.5 i
V De kritische temperatuur van zuurstof is 155 K. Wat betekent dat?
= boven 155 K kun je zuurstof niet vloeibaar maken door alleen samen te persen
x bij 155 K stolt zuurstof bij elke druk | De kritische temperatuur gaat over het verschil tussen vloeistof en gas, niet over stollen.
x onder 155 K is zuurstof altijd vloeibaar | Bij een lage druk kan zuurstof ook onder 155 K een gas zijn.
x bij 155 K kookt zuurstof bij standaarddruk | Het kookpunt bij standaarddruk ligt lager, bij 90 K.
U Boven de kritische temperatuur bestaat er geen grens meer tussen vloeistof en gas. Voor vloeibare zuurstof moet je dus altijd eerst koelen.
B 0

#u36 2.2.5 i
V Dit is het fasediagram van een stof. Waar ligt het tripelpunt en waar het kritische punt?
G 100 400 50 / 0 80 10 / 100,0 150,5 200,20:P 220,80:Q 200,20 250,30 300,46 350,70:R / T (K) / p (bar)
= tripelpunt P, kritisch punt R
x tripelpunt R, kritisch punt P | De twee zijn verwisseld. In het tripelpunt komen drie lijnen samen.
x tripelpunt P, kritisch punt Q | Q ligt op de smeltlijn. Die heeft geen eindpunt, de tekening houdt daar alleen op.
x tripelpunt Q, kritisch punt R | In Q komen geen drie lijnen samen.
U In P komen de drie lijnen samen. De dampdruklijn eindigt in R. Voorbij R is er geen verschil meer tussen vloeistof en gas.
B 0

#u37 2.2.5 i p1
V De kritische temperatuur van stikstof is 126 K, die van propaan 370 K. Je perst beide gassen bij kamertemperatuur sterk samen in een stalen fles. In welke fles kan vloeistof ontstaan?
= alleen in de fles met propaan
x alleen in de fles met stikstof | Kamertemperatuur (293 K) ligt ver boven 126 K. Dan lukt het met druk alleen niet.
x in beide flessen | Voor stikstof is kamertemperatuur te hoog, hoe groot de druk ook is.
x in geen van beide flessen | Propaan is bij 293 K onder zijn kritische temperatuur en wordt al bij ongeveer 8 bar vloeibaar.
U Samenpersen helpt alleen onder de kritische temperatuur. Daarom hoor je een gasfles met propaan klotsen, en een fles met stikstof niet.
B 0
`);
