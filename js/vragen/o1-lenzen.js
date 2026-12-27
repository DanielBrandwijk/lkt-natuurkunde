// 5.1 Geometrische optica. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#o01 5.1.1 i
V In een gaatjescamera staat het beeld op de achterwand op zijn kop. Hoe komt dat?
= licht gaat rechtdoor, dus stralen van boven en onder kruisen elkaar in het gaatje
x het gaatje breekt het licht zoals een lens | In een gaatje zit geen andere stof. Er is geen breking.
x licht kaatst tegen de rand van het gaatje terug | Het licht dat het beeld maakt, gaat zonder terugkaatsing door het gaatje.
x de achterwand spiegelt het beeld om | Het beeld staat al op zijn kop als het de achterwand raakt.
U Een straal van de top van een boom gaat door het gaatje schuin naar beneden. Een straal van de voet gaat schuin omhoog. Het beeld is dus omgekeerd.
B 0

#o02 5.1.1 r
V Een persoon van 1,8 m staat 3,0 m voor het gaatje van een gaatjescamera. De achterwand zit 20 cm achter het gaatje. Hoe hoog is het beeld?
= 12 cm | 1.8[m]*20[cm]/(3[m])
x 36 cm | 1.8*20 | De afstand van 3,0 m is vergeten.
x 33 cm | 3/1.8*20 | De verhouding van lengte en afstand is omgekeerd.
U Gelijkvormige driehoeken: $\frac{h}{1,8}=\frac{0,20}{3,0}$. Dus $h=0,12$ m, dat is 12 cm.
B 0

#o03 5.1.1 i
V Een laserstraal gaat door schone lucht langs je heen. Je ziet de straal niet van opzij. Waarom niet?
= er komt geen licht van de straal in je oog
x laserlicht is van opzij te snel om te zien | Alle licht heeft in lucht dezelfde snelheid.
x laserlicht heeft een golflengte die je niet kunt zien | Je ziet wel een vlek als de straal een muur raakt.
x het licht buigt om je oog heen | In lucht gaat licht rechtdoor.
U Je ziet iets alleen als er licht van dat voorwerp in je oog komt. Met rook of stof in de lucht wordt een deel van het licht verstrooid en zie je de straal wel.
B 0

#o04 5.1.2 i
V Drie lichtstralen gaan van links naar rechts door punt P. Wat voor bundel is er links en wat voor bundel is er rechts van P?
T 100 50 / r 5,40 95,10; r 5,25 95,25; r 5,10 95,40; d 50,25; t 48,31 P / Drie lichtstralen komen van links, snijden elkaar in punt P in het midden en gaan daarna verder naar rechts
= links convergent, rechts divergent
x links divergent, rechts convergent | De twee namen zijn verwisseld. Convergent betekent: naar elkaar toe.
x links en rechts convergent | Voorbij P gaan de stralen uit elkaar.
x links en rechts evenwijdig | Evenwijdige stralen snijden elkaar niet.
U Links lopen de stralen naar elkaar toe: convergent. Na het snijpunt gaan ze rechtdoor en lopen ze uit elkaar: divergent.
B 0

#o05 5.1.2 i
V Een evenwijdige lichtbundel valt op een holle (negatieve) lens. Hoe is de bundel na de lens?
= divergent, alsof het licht uit het brandpunt vóór de lens komt
x convergent, naar het brandpunt achter de lens | Dit doet een bolle (positieve) lens.
x evenwijdig, maar smaller | Een lens met een brandpuntsafstand verandert de richting van de stralen.
x evenwijdig, maar breder | Achter de lens wordt de bundel steeds breder. Hij is dus niet evenwijdig.
U Een holle lens spreidt het licht. De verlengde stralen snijden elkaar in het virtuele brandpunt aan de kant waar het licht vandaan komt.
B 0

#o06 5.1.2 i
V Waarom kun je zonlicht op aarde als een evenwijdige bundel zien, terwijl de zon in alle richtingen straalt?
= de zon staat zo ver weg dat stralen uit één punt van de zon hier bijna dezelfde richting hebben
x de dampkring maakt de stralen evenwijdig | De dampkring breekt en verstrooit licht, maar maakt het niet evenwijdig.
x de zon zendt alleen licht uit in de richting van de aarde | De zon straalt naar alle kanten.
x de zon is groter dan de aarde | De grootte van de zon zorgt juist voor kleine verschillen in richting, ongeveer 0,5°.
U Een divergente bundel wordt op grote afstand over een klein stukje bijna evenwijdig. Daarom kun je met zonlicht het brandpunt van een lens vinden.
B 0

#o07 5.1.3 r
V Een puntvormige lamp staat 0,50 m voor een voorwerp van 10 cm hoog. Het scherm staat 2,0 m achter de lamp, aan de kant van het voorwerp. Hoe hoog is de schaduw?
T 100 50 / v 25,20 85,5 85,45 25,30; s 5,25 85,45; s 5,25 85,5; d 5,25; l 25,20 25,30; l 85,3 85,47; t 3,31 lamp; t 16,12 voorwerp; t 72,1 scherm / Een puntlamp links, een voorwerp op korte afstand en rechts een scherm met de schaduw
= 40 cm | 10[cm]*2[m]/(0.5[m])
x 30 cm | 10*1.5/0.5 | Hier is de afstand van voorwerp tot scherm gebruikt. Reken vanaf de lamp.
x 2,5 cm | 10*0.5/2 | De verhouding is omgekeerd. Een schaduw van een puntlamp is altijd groter dan het voorwerp.
U Gelijkvormige driehoeken met de lamp als top: $\frac{h}{10}=\frac{2,0}{0,50}$. De schaduw is 4,0 keer zo groot: 40 cm.
B 0

#o08 5.1.3 i
V Wanneer krijg je naast een kernschaduw ook een halfschaduw?
= als de lichtbron niet puntvormig is
x als het voorwerp doorzichtig is | Een doorzichtig voorwerp geeft geen duidelijke schaduw. Halfschaduw komt door de lichtbron.
x als het scherm ver van het voorwerp staat | Bij een puntbron blijft de schaduw ook dan scherp begrensd.
x als de lichtbron erg fel is | De felheid verandert niets aan de vorm van de schaduw.
U In de halfschaduw komt licht van een deel van de bron. In de kernschaduw komt van geen enkel deel van de bron licht. Ook met twee puntlampen krijg je halfschaduw.
B 0

#o09 5.1.3 i
V Je houdt je hand tussen een kleine lamp en de muur. Hoe maak je de schaduw op de muur groter?
= je hand dichter bij de lamp houden
x je hand dichter bij de muur houden | Dan wordt de schaduw juist kleiner, bijna zo groot als je hand.
x een fellere lamp gebruiken | Het contrast wordt groter, de schaduw niet.
x de lamp verder van je hand zetten | Dan lopen de stralen bij je hand minder uit elkaar en wordt de schaduw kleiner.
U De vergroting is de afstand van lamp tot muur gedeeld door de afstand van lamp tot hand. Een kleinere afstand tot de hand geeft een grotere schaduw.
B 0

#o10 5.1.3 i p1
V Bij een zonsverduistering zien mensen op plaats A de zon helemaal bedekt en mensen op plaats B gedeeltelijk bedekt. Wat klopt?
= A ligt in de kernschaduw van de maan, B in de halfschaduw
x A ligt in de halfschaduw van de maan, B in de kernschaduw | In de halfschaduw zie je nog een deel van de bron.
x A en B liggen beide in de kernschaduw van de maan | Dan zou op beide plaatsen de hele zon bedekt zijn.
x A ligt in de kernschaduw van de aarde, B in die van de maan | Bij een zonsverduistering staat de maan tussen zon en aarde. De schaduw van de aarde speelt bij een maansverduistering.
U De zon is een uitgebreide bron. Daarom heeft de maan een kernschaduw en een halfschaduw. De kernschaduw op aarde is maar een kleine vlek. Die trekt als een smalle strook over de aarde.
B 0

#o11 5.1.4 i
V Je ziet een wit vel papier vanuit alle hoeken van de kamer even goed. Hoe komt dat?
= het ruwe oppervlak kaatst licht diffuus terug, in alle richtingen
x het papier zendt zelf licht uit | In het donker zie je het papier niet. Het is geen lichtbron.
x het oppervlak kaatst licht spiegelend terug | Dan zou je alleen vanuit één richting een felle weerkaatsing zien.
x het papier breekt het licht naar je oog toe | Je ziet teruggekaatst licht, geen licht dat door het papier heen is gebroken.
U Op de schaal van de golflengte is papier heel ruw. Elk stukje heeft een andere stand en kaatst het licht dus een andere kant op.
B 0

#o12 5.1.4 i
V Waarom is een nat wegdek 's nachts voor een automobilist donkerder dan een droog wegdek?
= het water maakt het oppervlak glad, waardoor het licht van de koplampen vooral naar voren wordt teruggekaatst
x water neemt al het licht op | Een dunne laag water neemt bijna geen zichtbaar licht op.
x het natte wegdek kaatst het licht diffuus in alle richtingen terug | Dat doet juist een droog, ruw wegdek. Daarvan komt wel licht terug bij de bestuurder.
x de koplampen geven minder licht als het regent | De lampen geven evenveel licht.
U Bij spiegelende terugkaatsing gaat het licht van de auto weg. Het komt wel bij tegenliggers terecht. Die worden daarom op een nat wegdek extra verblind.
B 0

#o13 5.1.4 i
V Geldt de spiegelwet ook bij diffuse terugkaatsing?
= ja, voor elke straal apart, maar de normaal staat op elke plek anders
x nee, bij een ruw oppervlak kiest elke straal een willekeurige hoek | De richting volgt gewoon uit de stand van het oppervlak op die plek.
x nee, die geldt alleen voor spiegels van metaal | De spiegelwet geldt voor elk glad stukje oppervlak, ook voor water en glas.
x ja, en daarom blijft een evenwijdige bundel evenwijdig | Dat is alleen zo bij een glad, vlak oppervlak.
U Een ruw oppervlak bestaat uit heel veel kleine vlakjes met verschillende standen. Op elk vlakje geldt: hoek van inval is hoek van terugkaatsing.
B 17

#o14 5.1.5 r
V Een lichtstraal valt op een vlakke spiegel. De hoek tussen de straal en het spiegeloppervlak is 35°. Hoe groot is de hoek van terugkaatsing?
T 100 50 / l 10,10 90,10; s 50,10 50,46; r 17.2,32.9 50,10; t 30,13 35°; t 52,42 normaal / Een lichtstraal valt van linksboven op een vlakke spiegel. De hoek tussen de straal en de spiegel is 35 graden. De normaal is gestippeld
= 55° | 90[°]-35[°]
x 35° | 35 | De hoek van terugkaatsing meet je vanaf de normaal, niet vanaf de spiegel.
x 110° | 2*55 | Dit is de hoek tussen de invallende en de teruggekaatste straal.
U De hoek van inval is $90°-35°=55°$. De hoek van terugkaatsing is even groot.
B 17

#o15 5.1.5 i
V Een vaste lichtstraal valt op een vlakke spiegel. Je draait de spiegel 10°. Hoeveel draait de teruggekaatste straal?
= 20°
x 10° | De normaal draait 10°. Daardoor veranderen de hoek van inval en de hoek van terugkaatsing allebei 10°.
x 5° | De straal draait meer dan de spiegel, niet minder.
x 0° | De invallende straal blijft gelijk, maar de normaal draait mee met de spiegel.
U De hoek tussen invallende en teruggekaatste straal is 2 keer de hoek van inval. Die hoek van inval verandert 10°, dus de teruggekaatste straal draait 20°.
B 17

#o16 5.1.5 r
V Je staat 1,5 m voor een vlakke spiegel en maakt een foto van je spiegelbeeld. Op welke afstand moet de camera scherpstellen?
= 3,0 m | 2*1.5[m]
x 1,5 m | 1.5 | Dit is de afstand tot de spiegel. Het beeld ligt achter de spiegel.
x 0,75 m | 1.5/2 | Het beeld ligt verder weg dan de spiegel, niet dichterbij.
U Het spiegelbeeld is virtueel en ligt even ver achter de spiegel als jij ervoor staat: $1,5+1,5=3,0$ m.
B 0

#o17 5.1.5 i p2
V Iemand van 1,80 m wil zichzelf helemaal zien in een verticale vlakke spiegel. Hoe hoog moet de spiegel minstens zijn?
= 0,90 m, op elke afstand van de spiegel
x 1,80 m, op elke afstand van de spiegel | De stralen van je voeten naar je ogen raken de spiegel halverwege. De helft is genoeg.
x 0,90 m, maar alleen als je dichtbij staat | De afstand valt weg: het spiegelbeeld gaat even ver mee naar achteren.
x minder dan 0,90 m als je ver weg gaat staan | Verder weg gaan staan helpt niet bij een vlakke spiegel.
U Een straal van je voeten raakt de spiegel op de halve hoogte tussen voeten en ogen. Boven geldt hetzelfde voor je kruin. Samen is dat de helft van je lengte.
B 17

#o18 5.1.6 i
V Een lichtstraal gaat schuin van lucht naar glas. Wat gebeurt er?
= de snelheid wordt kleiner en de straal breekt naar de normaal toe
x de snelheid wordt groter en de straal breekt naar de normaal toe | Glas heeft een grotere brekingsindex. Daarin is licht juist langzamer.
x de snelheid wordt kleiner en de straal breekt van de normaal af | Van de normaal af breekt licht als het naar een stof met een kleinere brekingsindex gaat.
x de snelheid blijft gelijk en de straal gaat rechtdoor | Dat gebeurt alleen als de brekingsindices gelijk zijn.
U $n=\frac{c}{v}$. Bij een grotere n hoort een kleinere snelheid en een kleinere hoek met de normaal.
B 18

#o19 5.1.6 i
V Je kijkt vanaf de kant schuin in een vijver naar een vis. Waar lijkt de vis te zijn?
= hoger dan hij in werkelijkheid is
x dieper dan hij in werkelijkheid is | Licht breekt bij het uittreden van de normaal af. De verlengde straal komt daardoor hoger uit.
x precies waar hij in werkelijkheid is | Dat klopt alleen als het licht niet zou breken.
U De straal van de vis breekt bij het wateroppervlak van de normaal af. Je hersenen trekken de straal in je oog recht door. Daardoor lijkt de vis minder diep.
B 18

#o20 5.1.6 i
V Een lichtstraal valt loodrecht op een glasplaat. Wat verandert er als het licht het glas in gaat?
= de snelheid, maar niet de richting
x de richting, maar niet de snelheid | Bij een hoek van inval van 0° is de hoek van breking ook 0°.
x de snelheid en de richting | De richting verandert alleen als de straal schuin invalt.
x niets | Glas heeft een andere brekingsindex dan lucht, dus de snelheid verandert altijd.
U Uit $n_1\sin 0°=n_2\sin\theta_2$ volgt $\theta_2=0°$. Ook de golflengte verandert, de frequentie niet.
B 18

#o21 5.1.7 r
V Een lichtstraal gaat van lucht naar water. De hoek van inval is 45° en de brekingsindex van water is 1,33. Hoe groot is de hoek van breking?
= 32° | asin(sin(45)/1.33)
x 70° | asin(sin(45)*1.33) | Hier is met de brekingsindex vermenigvuldigd. Naar water toe wordt de hoek juist kleiner.
x 34° | 45/1.33 | Hier is de hoek zelf gedeeld door n. De wet van Snellius gaat over de sinus van de hoek.
U $\sin\theta_2=\frac{\sin 45°}{1,33}=0,532$. Dus $\theta_2=32°$.
B 18

#o22 5.1.7 r s3
V Een lichtstraal valt vanuit lucht op een doorzichtige stof. De hoek van inval is 50,0° en de hoek van breking 30,0°. Hoe groot is de brekingsindex van de stof?
= 1,53 | sin(50)/sin(30)
x 1,67 | 50/30 | Hier zijn de hoeken op elkaar gedeeld in plaats van de sinussen.
x 0,653 | sin(30)/sin(50) | De breuk is omgekeerd. De brekingsindex van een stof is voor zichtbaar licht groter dan 1.
x 1,35 | cos(30)/cos(50) | Hier is de cosinus gebruikt en is de breuk ook nog omgekeerd. De wet van Snellius gaat over de sinus van de hoek met de normaal.
U $n=\frac{\sin 50,0°}{\sin 30,0°}=\frac{0,766}{0,500}=1,53$.
B 18

#o23 5.1.7 r s3
V Hoe groot is de snelheid van licht in glas met een brekingsindex van 1,50?
= 2,00·10^8 m/s | c/1.5
x 4,50·10^8 m/s | 1.5*2.99792458e8 | Dit is sneller dan licht in vacuüm. Dat kan niet.
x 3,00·10^8 m/s | 2.99792458e8 | Dit is de snelheid in vacuüm.
U $n=\frac{c}{v}$, dus $v=\frac{3,00\cdot 10^{8}}{1,50}=2,00\cdot 10^{8}$ m/s.
B 18

#o24 5.1.7 r s3 p1
V Een lichtstraal gaat van glas (n = 1,50) naar water (n = 1,33). De hoek van inval is 40,0°. Hoe groot is de hoek van breking?
= 46,5° | asin(1.5*sin(40)/1.33)
x 34,7° | asin(1.33*sin(40)/1.5) | De brekingsindices zijn verwisseld. Naar water toe wordt de hoek groter.
x 74,6° | asin(1.5*sin(40)) | Hier is gerekend alsof het licht naar lucht gaat.
x 45,1° | 40*1.5/1.33 | Hier zijn de hoeken zelf gebruikt in plaats van de sinussen.
U $\sin\theta_2=\frac{n_1\sin\theta_1}{n_2}=\frac{1,50\cdot\sin 40,0°}{1,33}=0,725$. Dus $\theta_2=46,5°$.
B 18

#o25 5.1.8 r s3
V Hoe groot is de grenshoek voor licht dat van glas (n = 1,52) naar lucht gaat?
= 41,1° | asin(1/1.52)
x 48,9° | acos(1/1.52) | Hier is de inverse cosinus gebruikt in plaats van de inverse sinus.
x 61,0° | asin(1.33/1.52) | Dit is de grenshoek van glas naar water.
U $\sin\theta_c=\frac{n_2}{n_1}=\frac{1}{1,52}=0,658$. Dus $\theta_c=41,1°$.
B 18

#o26 5.1.8 i
V Wanneer treedt totale inwendige reflectie op?
= als licht naar een stof met een kleinere brekingsindex gaat en de hoek van inval groter is dan de grenshoek
x als licht naar een stof met een grotere brekingsindex gaat en de hoek van inval groter is dan de grenshoek | Naar een grotere brekingsindex breekt licht naar de normaal toe. Dan bestaat er altijd een gebroken straal.
x als licht naar een stof met een kleinere brekingsindex gaat en de hoek van inval kleiner is dan de grenshoek | Dan gaat een deel van het licht nog gewoon door.
x altijd als licht op een glad oppervlak valt | Een glad oppervlak kaatst een deel terug. Totaal wordt het pas boven de grenshoek.
U Bij de grenshoek is de hoek van breking 90°. Bij een nog grotere hoek zou de sinus groter dan 1 moeten zijn, en dat kan niet.
B 18

#o27 5.1.8 i
V Een glasvezel heeft een kern met daaromheen een mantel. Hoe moeten de brekingsindices zijn om licht in de kern te houden?
= die van de kern groter dan die van de mantel
x die van de kern kleiner dan die van de mantel | Dan breekt het licht de mantel in en gaat het verloren.
x gelijk aan elkaar | Dan is er geen grensvlak voor het licht en gaat het rechtdoor de mantel in.
x dat maakt niet uit, als de mantel maar spiegelt | Een glasvezel werkt met totale reflectie, niet met een spiegelende metaallaag.
U Totale reflectie kan alleen aan de kant met de grootste brekingsindex. Het licht valt heel schuin in, dus de hoek met de normaal is groter dan de grenshoek.
B 18

#o28 5.1.8 i p3
V Een duiker kijkt vanuit helder, stil water omhoog. De brekingsindex van water is 1,33. Wat ziet de duiker?
= alles boven water binnen een cirkel, en daarbuiten de weerspiegeling van de bodem
x alles boven water over het hele wateroppervlak verspreid | Onder een hoek groter dan 49° met de normaal komt er geen licht van boven water in het oog.
x alleen de weerspiegeling van de bodem | Recht boven de duiker is de hoek kleiner dan de grenshoek. Daar komt licht van boven door.
x binnen een cirkel de weerspiegeling van de bodem, en daarbuiten alles boven water | Het is andersom: totale reflectie treedt op bij de grote hoeken.
U De grenshoek volgt uit $\sin\theta_c=\frac{1}{1,33}$ en is 49°. Licht van de hele wereld boven water komt binnen een kegel van 49° rond de verticaal.
B 18

#o29 5.1.9 i
V Een lichtstraal valt evenwijdig aan de hoofdas op een bolle lens. Hoe gaat de straal verder?
= door het brandpunt achter de lens
x rechtdoor, evenwijdig aan de hoofdas | Alleen een straal door het optische midden gaat rechtdoor.
x door het optische midden van de lens | De straal raakt de lens boven of onder het midden en buigt daar af.
x alsof hij uit het brandpunt voor de lens komt | Dat doet een holle lens.
U De drie constructiestralen bij een bolle lens: evenwijdig wordt door het brandpunt, door het midden gaat rechtdoor, en door het voorste brandpunt wordt evenwijdig.
B 0

#o30 5.1.9 i
V Een leerling tekent drie constructiestralen bij een bolle lens. Welke straal is fout getekend?
T 100 50 / as 0,25 100,25; bol 50,5 45; p 10,25 10,35; d 30,25; d 70,25; t 27,19 F; t 68,31 F′; r 10,35 50,35 92,14; r 10,35 50,25 90,15; r 10,35 50,15 90,35; t 40,38 A; t 41,29 B; t 40,14 C / Bolle lens met voorwerp links. Straal A loopt evenwijdig aan de as en gaat na de lens door F′. Straal B gaat door het midden van de lens rechtdoor. Straal C gaat voor de lens door F en na de lens door F′
= straal C
x straal A | Een straal evenwijdig aan de hoofdas gaat inderdaad door het brandpunt F′ achter de lens.
x straal B | Een straal door het optische midden gaat inderdaad rechtdoor.
x geen van de drie | Straal C klopt niet. Een straal door het voorste brandpunt gaat niet door het achterste brandpunt.
U Een straal die voor de lens door F gaat, loopt na de lens evenwijdig aan de hoofdas. Goed getekend komen de drie stralen in één beeldpunt samen.
B 0

#o31 5.1.9 i
V Bij een bolle lens lopen de constructiestralen na de lens uit elkaar. Hoe vind je dan het beeld?
= de stralen naar achteren verlengen tot ze elkaar aan de kant van het voorwerp snijden
x er is geen beeld als de stralen elkaar achter de lens niet snijden | Er is geen reëel beeld, maar wel een virtueel beeld.
x de stralen achter de lens verder tekenen tot ze elkaar snijden | Stralen die uit elkaar lopen, snijden elkaar verderop nooit.
x de stralen naar het brandpunt achter de lens ombuigen | Na de lens gaan stralen rechtdoor.
U Je oog trekt de stralen recht door naar achteren. Het beeld lijkt daar te staan: een virtueel beeld. Teken de verlengde delen als stippellijn.
B 0

#o32 5.1.9 i
V Een lichtstraal valt evenwijdig aan de hoofdas op een holle lens. Welke straal na de lens is goed getekend?
T 100 50 / as 0,25 100,25; hol 50,5 45; d 30,25; d 70,25; t 27,19 F; t 71,19 F′; r 10,35 50,35; s 30,25 50,35; r 50,35 74,47; r 50,35 92,35; r 50,35 90,15; t 77,45 A; t 94,34 B; t 92,12 C / Holle lens. Een straal valt boven de hoofdas evenwijdig in. Straal A buigt van de hoofdas af, precies in het verlengde van de lijn vanuit F voor de lens. Straal B gaat rechtdoor. Straal C buigt naar de hoofdas toe en gaat door F′ achter de lens
= straal A
x straal B | Alleen een straal door het optische midden gaat rechtdoor.
x straal C | Zo breekt een bolle lens. Een holle lens buigt het licht van de hoofdas af.
U Een holle lens maakt van een evenwijdige bundel een divergente bundel. De stralen lijken uit het brandpunt F te komen, aan de kant waar het licht vandaan komt.
B 0

#o33 5.1.9 i p2
V Een bolle lens maakt een scherp beeld van een kaars op een scherm. Je dekt de bovenste helft van de lens af met karton. Wat zie je?
= het hele beeld, maar minder helder
x alleen de bovenste helft van het beeld | Van elk punt van de kaars gaat licht door de hele lens, ook door de onderste helft.
x alleen de onderste helft van het beeld | Elk deel van de lens maakt het hele beeld, niet een eigen helft.
x geen beeld, want de constructiestralen worden tegengehouden | Constructiestralen zijn hulplijnen. Het licht gaat ook langs andere wegen naar het beeldpunt.
U Elk stukje van de lens maakt het hele beeld. Met de halve lens komt er nog maar de helft van het licht op het scherm.
B 0

#o34 5.1.10 i
V Een voorwerp staat verder dan 2 keer de brandpuntsafstand voor een bolle lens. Wat voor beeld ontstaat er?
= reëel, omgekeerd en verkleind
x reëel, omgekeerd en vergroot | Vergroot wordt het beeld als het voorwerp tussen f en 2f staat.
x virtueel, rechtop en vergroot | Dat hoort bij een voorwerp binnen de brandpuntsafstand.
x reëel, rechtop en verkleind | Een reëel beeld van één lens staat altijd omgekeerd.
U Zo werken een fotocamera en het oog. Het beeld ligt dan tussen f en 2f achter de lens.
B 18

#o35 5.1.10 i
V Een voorwerp staat binnen de brandpuntsafstand van een bolle lens. Wat voor beeld zie je door de lens?
= virtueel, rechtop en vergroot
x virtueel, rechtop en verkleind | Dat hoort bij een holle lens.
x reëel, omgekeerd en vergroot | Dat hoort bij een voorwerp tussen f en 2f.
x reëel, rechtop en vergroot | Een reëel beeld van één lens staat altijd omgekeerd.
U De lens is niet sterk genoeg om de stralen naar elkaar toe te buigen. Ze lopen na de lens nog uit elkaar. Zo gebruik je een vergrootglas.
B 18

#o36 5.1.10 i
V Welk beeld geeft een holle lens van een gewoon voorwerp, waar je het voorwerp ook zet?
= altijd virtueel, rechtop en verkleind
x altijd virtueel, omgekeerd en verkleind | Een virtueel beeld van één lens staat rechtop.
x altijd reëel, omgekeerd en verkleind | Een holle lens spreidt het licht. De stralen komen achter de lens niet samen.
x virtueel of reëel, afhankelijk van de afstand | Dat geldt voor een bolle lens.
U In $\frac{1}{b}=\frac{1}{f}-\frac{1}{v}$ is f negatief. Dan is b altijd negatief. Zonder het minteken is b kleiner dan v, dus het beeld is verkleind.
B 18

#o37 5.1.10 i p3
V Een kaars staat op 3f van een bolle lens en je hebt een scherp beeld op een scherm. Je zet de kaars op 1,5f. Wat moet je met het scherm doen en wat gebeurt er met het beeld?
= het scherm verder van de lens zetten, het beeld wordt groter
x het scherm dichter bij de lens zetten, het beeld wordt groter | Als v kleiner wordt, moet b juist groter worden.
x het scherm verder van de lens zetten, het beeld wordt kleiner | De vergroting is b gedeeld door v. Die neemt toe.
x het scherm laten staan, alleen het beeld wordt groter | Bij een andere voorwerpsafstand hoort een andere beeldafstand.
U Bij v = 3f is b = 1,5f en is de vergroting 0,5. Bij v = 1,5f is b = 3f en is de vergroting 2.
B 18

#o38 5.1.11 r
V Een voorwerp staat 30 cm voor een bolle lens met een brandpuntsafstand van 20 cm. Hoe groot is de beeldafstand?
= 60 cm | 1/(1/(20[cm])-1/(30[cm]))
x 12 cm | 1/(1/20+1/30) | Hier zijn de breuken opgeteld. Trek $\frac{1}{v}$ van $\frac{1}{f}$ af.
x 10 cm | 30-20 | Je mag de afstanden niet zelf van elkaar aftrekken, alleen hun omgekeerden.
x 0,017 cm | 1/20-1/30 | Dit is $\frac{1}{b}$. Neem nog het omgekeerde.
U $\frac{1}{b}=\frac{1}{f}-\frac{1}{v}=\frac{1}{20}-\frac{1}{30}=\frac{1}{60}$, dus $b=60$ cm.
B 18

#o39 5.1.11 r
V Een postzegel ligt 6,0 cm onder een bolle lens met een brandpuntsafstand van 10 cm. Hoe groot is de beeldafstand?
= −15 cm | 1/(1/(10[cm])-1/(6[cm]))
x +15 cm | 15 | Het teken is vergeten. Het voorwerp staat binnen de brandpuntsafstand, dus het beeld is virtueel.
x +3,8 cm | 1/(1/10+1/6) | Hier zijn de breuken opgeteld in plaats van afgetrokken.
x −4,0 cm | 6-10 | Je mag de afstanden niet zelf van elkaar aftrekken.
U $\frac{1}{b}=\frac{1}{10}-\frac{1}{6,0}=-0,0667$, dus $b=-15$ cm. Het minteken betekent: een virtueel beeld aan de kant van het voorwerp.
B 18

#o40 5.1.11 r
V Een voorwerp staat 30 cm voor een holle lens met een brandpuntsafstand van −20 cm. Hoe groot is de beeldafstand?
= −12 cm | 1/(-1/(20[cm])-1/(30[cm]))
x +60 cm | 1/(1/20-1/30) | Hier is f positief ingevuld. Bij een holle lens is f negatief.
x −60 cm | 1/(1/30-1/20) | Het teken van $\frac{1}{v}$ is omgekeerd.
x −50 cm | -20-30 | Je mag de afstanden niet zelf optellen, alleen hun omgekeerden.
U $\frac{1}{b}=\frac{1}{-20}-\frac{1}{30}=-\frac{5}{60}$, dus $b=-12$ cm. Virtueel, zoals altijd bij een holle lens.
B 18

#o41 5.1.11 r p1
V Een lens maakt een scherp beeld op een scherm. Het voorwerp staat 24 cm voor de lens en het scherm 48 cm erachter. Hoe groot is de brandpuntsafstand?
= 16 cm | 1/(1/(24[cm])+1/(48[cm]))
x 48 cm | 1/(1/24-1/48) | Hier zijn de breuken afgetrokken. Bij het zoeken van f tel je ze op.
x 36 cm | (24+48)/2 | Dit is het gemiddelde van de twee afstanden.
x 24 cm | 48-24 | Dit is het verschil van de twee afstanden.
U $\frac{1}{f}=\frac{1}{v}+\frac{1}{b}=\frac{1}{24}+\frac{1}{48}=\frac{3}{48}$, dus $f=16$ cm.
B 18

#o42 5.1.11 r p3
V Een lens heeft een sterkte van +5,0 dpt. Een voorwerp staat 25 cm voor de lens. Hoe groot is de lineaire vergroting?
= 4,0 | 1/(5[dpt]-1/(25[cm]))/(25[cm])
x 0,25 | 0.25 | De vergroting is b gedeeld door v, niet v gedeeld door b.
x 0,80 | 20/25 | Hier is f door v gedeeld. Je hebt de beeldafstand nodig.
x 5,0 | 5 | Dit is de sterkte van de lens in dioptrie.
U $f=\frac{1}{5,0}=0,20$ m. $\frac{1}{b}=\frac{1}{0,20}-\frac{1}{0,25}=1,0$, dus $b=1,0$ m. $N=\frac{b}{v}=\frac{1,0}{0,25}=4,0$.
B 18

#o43 5.1.12 i
V Je maakt met een camera eerst een foto van een berg en daarna van een bloem dichtbij. De brandpuntsafstand van de lens is vast. Hoe stelt de camera scherp op de bloem?
= de afstand tussen lens en sensor wordt groter
x de afstand tussen lens en sensor wordt kleiner | Bij een kleinere voorwerpsafstand hoort een grotere beeldafstand.
x de lens wordt boller | Dat doet het oog. Een vaste lens van glas verandert niet van vorm.
x het diafragma gaat verder open | Dat regelt de hoeveelheid licht en de scherptediepte, niet de plaats van het beeld.
U Voor de berg is b ongeveer gelijk aan f. Voor de bloem is v kleiner, dus moet b groter zijn dan f.
B 18

#o44 5.1.12 r
V Een projector maakt van een dia van 36 mm breed een beeld van 1,8 m breed. Het scherm staat 5,0 m van de lens. Hoe ver staat de dia van de lens?
= 10 cm | 5[m]*36[mm]/(1.8[m])
x 2,8 cm | 5/1.8 | Hier is alleen door de beeldbreedte gedeeld. Deel door de vergroting.
x 14 cm | 5/36*100 | Hier is door 36 gedeeld alsof dat de vergroting is.
U $N=\frac{1,8}{0,036}=50$. $N=\frac{b}{v}$, dus $v=\frac{5,0}{50}=0,10$ m.
B 18

#o45 5.1.12 i
V Hoe moet een dia in een diaprojector staan voor een groot, rechtopstaand beeld op een scherm ver weg?
= op zijn kop, net buiten het brandpunt van de lens
x rechtop, net buiten het brandpunt van de lens | Een reëel beeld staat omgekeerd. Dan zou het beeld op zijn kop staan.
x op zijn kop, net binnen het brandpunt van de lens | Binnen het brandpunt ontstaat een virtueel beeld. Dat kun je niet op een scherm opvangen.
x rechtop, op meer dan 2 keer de brandpuntsafstand | Dan wordt het beeld verkleind.
U Een sterk vergroot reëel beeld krijg je als v iets groter is dan f. Het beeld staat omgekeerd, dus de dia zet je op zijn kop.
B 18

#o46 5.1.12 i p1
V Bij een camera maak je de diameter van de lensopening 2 keer zo klein. De rest blijft gelijk. Hoeveel licht komt er nog op de sensor?
= een kwart
x de helft | De hoeveelheid licht hangt af van de oppervlakte, niet van de diameter.
x een achtste | De oppervlakte gaat met het kwadraat van de diameter, niet met de derde macht.
x evenveel, maar van een kleiner deel van het beeld | Elk deel van de lens maakt het hele beeld. Het beeld wordt alleen donkerder.
U De oppervlakte is evenredig met het kwadraat van de diameter: $\left(\frac{1}{2}\right)^2=\frac{1}{4}$. Voor dezelfde belichting moet de sluitertijd 4 keer zo lang zijn.
B 2

#o47 5.1.6 i p2
V Een lichtstraal valt schuin op een vlakke glasplaat met evenwijdige kanten en komt er aan de andere kant weer uit. Wat klopt voor de uittredende straal in lucht?
= die is evenwijdig aan de invallende straal, maar iets verschoven
x die ligt precies in het verlengde van de invallende straal | In het glas loopt de straal in een andere richting. Daardoor komt hij op een andere plek uit.
x die is naar de normaal toe gebroken en dus minder schuin | Bij het tweede oppervlak breekt de straal weer evenveel terug.
x die komt er niet uit door totale reflectie | De hoek in het glas is altijd kleiner dan de grenshoek als het licht uit lucht komt.
U Bij het binnengaan geldt $\sin\theta_1=n\sin\theta_2$, bij het uitgaan precies het omgekeerde. De hoek is dus weer $\theta_1$.
B 18

#o48 5.1.5 i p3
V Twee vlakke spiegels staan loodrecht op elkaar. Een lichtstraal kaatst eerst op de ene en dan op de andere spiegel, in een vlak loodrecht op beide spiegels. In welke richting gaat de straal weg?
= evenwijdig aan de invallende straal, maar in tegengestelde richting
x loodrecht op de invallende straal | De twee terugkaatsingen draaien de straal samen 180°, niet 90°.
x in dezelfde richting als de invallende straal | Elke spiegel keert één component van de richting om. Na twee keer zijn beide componenten omgekeerd.
x dat hangt af van de hoek van inval | Voor elke hoek van inval is de totale draaiing 180°.
U De ene spiegel keert de horizontale component om, de andere de verticale. Met drie spiegels werkt dit in de ruimte ook. Zo werkt een fietsreflector.
B 17
`);
