// 6.1 Atoomfysica en 6.3 Kwantummechanica. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#p01 6.1.1 i
V Welk probleem had het atoommodel van Rutherford volgens de klassieke natuurkunde?
= een rondcirkelend elektron zou energie uitstralen en in de kern vallen
x een rondcirkelend elektron zou door de kern worden afgestoten | De kern is positief en trekt het elektron aan.
x een rondcirkelend elektron zou steeds sneller gaan en uit het atoom ontsnappen | Door energieverlies wordt de baan juist kleiner.
U Een versnelde lading zendt straling uit. Klassiek zou een atoom in een fractie van een seconde instorten.
B 0

#p02 6.1.1 k
V Hoe ziet een atoom eruit volgens Rutherford?
= een kleine, zware, positieve kern met elektronen eromheen op relatief grote afstand
x een positieve bol waarin de elektronen verspreid zitten | Dit is het model van Thomson.
x een kern met elektronen in banen met vaste energieën | De vaste energieën kwamen pas met het model van Bohr.
U De kern is ongeveer 10 000 tot 100 000 keer zo klein als het atoom, maar bevat bijna alle massa.
B 0

#p03 6.1.1 i
V Waarom kan het model van Rutherford het lijnenspectrum van waterstof niet verklaren?
= elke baanstraal is toegestaan, zodat je een doorlopend spectrum zou verwachten
x het model bevat geen elektronen die licht kunnen uitzenden | Het model bevat wel elektronen om de kern.
x het model heeft een positieve kern, die geen licht doorlaat | De lading van de kern houdt geen licht tegen.
U Scherpe lijnen vragen om vaste energieniveaus. Die voerde Bohr in.
B 0

#p04 6.1.2 i
V Bij de proef van Rutherford gingen de meeste alfadeeltjes rechtdoor de goudfolie. Wat volgt daaruit?
= een atoom is grotendeels leeg
x een atoom heeft geen lading | Een atoom is als geheel neutraal, maar dat volgt niet uit deze waarneming. Binnen het atoom zit wel lading: een deel van de alfadeeltjes werd afgebogen.
x alfadeeltjes hebben geen lading | Alfadeeltjes zijn positief: het zijn heliumkernen.
U Verreweg de meeste deeltjes kwamen niet in de buurt van een kern.
B 0

#p05 6.1.2 i
V Een heel klein deel van de alfadeeltjes kaatste bijna recht terug. Welke conclusie trok Rutherford?
= de positieve lading en bijna alle massa zitten in een heel klein gebied
x de positieve lading is gelijkmatig over het atoom verdeeld | Dan is het elektrische veld te zwak om een alfadeeltje terug te kaatsen.
x de alfadeeltjes botsten op de elektronen | Een elektron is ruim 7000 keer zo licht als een alfadeeltje en kan het niet terugkaatsen.
U Alleen een sterk geconcentreerde positieve lading met veel massa geeft een voldoende grote kracht.
B 0

#p06 6.1.2 i
V Welke uitkomst zou je bij de goudfolieproef verwachten als het model van Thomson klopte?
= alle alfadeeltjes gaan bijna rechtdoor, met hooguit een kleine afbuiging
x een deel van de alfadeeltjes kaatst recht terug | Dat werd juist wel gevonden en paste niet bij Thomson.
x alle alfadeeltjes kaatsen terug | Een uitgesmeerde positieve lading geeft daarvoor veel te weinig kracht.
U Rutherford vergeleek zijn resultaat met een granaat die terugkaatst van een vel papier.
B 0

#p07 6.1.3 r s3
V Hoe groot is de energie van een waterstofatoom in de toestand n = 3?
= −1,51 eV | 0[eV]-13.6[eV]/9
x −4,53 eV | 0-13.6/3 | Het kwantumgetal is niet gekwadrateerd.
x −13,6 eV | 0-13.6 | Dit is de energie van de grondtoestand.
U $E_3=-\frac{13,6}{3^2}=-1,51$ eV. Het minteken betekent dat het elektron gebonden is.
B 21

#p08 6.1.3 i
V In het model van Bohr is de baanstraal evenredig met het kwadraat van n. Hoeveel keer zo groot is de baan met n = 3 als die met n = 1?
= 9 keer
x 3 keer | De straal hangt af van het kwadraat van n.
x 6 keer | Kwadrateren is niet hetzelfde als keer 2.
U $r_n=n^2r_1$. Voor waterstof is $r_1$ ongeveer 0,053 nm.
B 0

#p09 6.1.3 r s3
V Hoeveel energie is nodig om het elektron uit een He⁺-ion (Z = 2) in de grondtoestand los te maken?
= 54,4 eV | 13.6[eV]*2^2
x 27,2 eV | 13.6*2 | Het atoomnummer is niet gekwadrateerd.
x 13,6 eV | 13.6 | Dit geldt voor waterstof, met Z = 1.
U $E_1=-13,6\cdot\frac{2^2}{1^2}=-54,4$ eV. Er is dus 54,4 eV nodig.
B 21

#p10 6.1.3 i p1
V Hoe loste Bohr het probleem op dat een rondcirkelend elektron energie zou uitstralen?
= hij nam aan dat het elektron in bepaalde banen niet straalt, en alleen bij een sprong tussen banen
x hij nam aan dat het elektron stilstaat op een vaste afstand van de kern | Een stilstaand elektron zou door de kern worden aangetrokken en vallen.
x hij nam aan dat het elektron geen lading heeft zolang het in het atoom zit | De aantrekking tussen de ladingen houdt het elektron juist in zijn baan.
x hij nam aan dat de uitgestraalde energie steeds door de kern wordt aangevuld | De kern levert geen energie aan de elektronen in een stabiel atoom.
U Dit was een aanname zonder verklaring. Later gaf de golf van De Broglie een beeld: in een toegestane baan past een heel aantal golflengten.
B 0

#p11 6.1.4 k
V Wat zegt het Pauli-principe?
= twee elektronen in een atoom kunnen niet dezelfde vier kwantumgetallen hebben
x twee elektronen in een atoom kunnen niet dezelfde energie hebben | Twee elektronen in één orbitaal hebben dezelfde energie, maar een tegengestelde spin.
x twee elektronen in een atoom hebben altijd dezelfde spin | In één orbitaal moeten de spins juist verschillen.
U Daardoor passen er hoogstens twee elektronen in één orbitaal.
B 0

#p12 6.1.4 i
V Hoeveel elektronen passen er hoogstens in de schil n = 3?
= 18
x 8 | Dat is het maximum voor n = 2. In het periodiek systeem heeft de derde rij wel 8 elementen, omdat 4s eerder wordt gevuld dan 3d.
x 9 | Dit is het aantal orbitalen. In elk orbitaal passen twee elektronen.
x 6 | Dit is het maximum van de subschil 3p.
U Maximaal $2n^2=2\cdot 3^2=18$: 2 in 3s, 6 in 3p en 10 in 3d.
B 0

#p13 6.1.4 i
V Een lithiumatoom heeft drie elektronen. Waarom zit het derde elektron in de grondtoestand niet in 1s?
= de twee mogelijke toestanden in 1s zijn al bezet
x 2s heeft een lagere energie dan 1s | 1s heeft de laagste energie. Zonder Pauli zou het elektron daar zitten.
x de kern kan maar twee elektronen aantrekken | De kern heeft lading +3 en trekt alle drie de elektronen aan.
U In 1s liggen n, l en m vast. Alleen de spin kan twee waarden hebben, dus is het vol met twee elektronen.
B 0

#p14 6.1.5 k
V Welke waarden kan het nevenkwantumgetal l hebben als n = 3?
= 0, 1 en 2
x 1, 2 en 3 | l begint bij 0 en is altijd kleiner dan n.
x 0, 1, 2 en 3 | l kan niet gelijk zijn aan n.
x −3 tot en met 3 | Negatieve waarden komen alleen voor bij m en bij de spin.
U l loopt van 0 tot en met n − 1. Deze waarden heten s, p en d.
B 0

#p15 6.1.5 i
V Welke combinatie van kwantumgetallen (n, l, m) kan niet bestaan?
= (2, 2, 0)
x (2, 1, −1) | Dit mag: l is kleiner dan n en m ligt tussen −1 en 1.
x (3, 0, 0) | Dit mag: het is een elektron in 3s.
x (3, 2, −2) | Dit mag: het is een elektron in 3d.
U l moet kleiner zijn dan n. Bij n = 2 kan l alleen 0 of 1 zijn.
B 0

#p16 6.1.5 i
V Hoeveel waarden kan het magnetische kwantumgetal m hebben bij l = 2?
= 5
x 2 | Dit is de waarde van l zelf.
x 4 | De waarde 0 telt ook mee.
x 10 | Dit is het aantal elektronen in een d-subschil, dus inclusief de twee spinwaarden.
U m loopt van −l tot en met +l: −2, −1, 0, 1 en 2. Dat zijn $2l+1=5$ waarden.
B 0

#p17 6.1.5 i p2
V Hoeveel verschillende toestanden, inclusief spin, zijn er met n = 3 en l = 1?
= 6
x 3 | Dit is het aantal waarden van m. Elke waarde kan met twee spinwaarden.
x 2 | Dit is alleen het aantal spinwaarden.
x 18 | Dit is het aantal toestanden in de hele schil n = 3.
U m kan −1, 0 en 1 zijn, elk met spin +½ of −½: $3\cdot 2=6$. Dit is de subschil 3p.
B 0

#p18 6.1.6 i
V Wit licht gaat door een koel gas. In het spectrum staan daarna donkere lijnen. Wat geldt voor de plaats van die lijnen?
= ze liggen op golflengten die het gas ook kan uitzenden
x ze liggen precies tussen de lijnen die het gas kan uitzenden | Het gas neemt juist fotonen op met de energie van een overgang.
x ze liggen bij elk gas op dezelfde golflengten | Elk element heeft zijn eigen energieniveaus en dus zijn eigen lijnen.
U Opnemen en uitzenden horen bij dezelfde energieverschillen. Zo weten we welke stoffen er in de zon zitten.
B 0

#p19 6.1.6 r s3
V Een elektron in een waterstofatoom valt van n = 2 naar n = 1. Hoe groot is de golflengte van het uitgezonden foton?
= 122 nm | 1/(RH*(1/1^2-1/2^2))
x 656 nm | 1e9/(1.096775834e7*(1/4-1/9)) | Dit hoort bij de overgang van n = 3 naar n = 2.
x 91,2 nm | 1e9/1.096775834e7 | De term voor het beginniveau is vergeten. Dit is de grens voor ionisatie.
U $\frac{1}{\lambda}=R_H\left(\frac{1}{1^2}-\frac{1}{2^2}\right)=0,75R_H$, dus $\lambda=122$ nm: ultraviolet.
B 21

#p20 6.1.6 i
V Je bekijkt een gloeilamp en een lage-druk-natriumlamp door een tralie. Wat zie je?
= bij de gloeilamp een doorlopend spectrum, bij de natriumlamp losse lijnen
x bij de gloeilamp losse lijnen, bij de natriumlamp een doorlopend spectrum | De lampen zijn verwisseld.
x bij beide een doorlopend spectrum, met een andere helderste kleur | In een ijl gas kunnen losse atomen alleen vaste energieën uitzenden.
U In de vaste gloeidraad beïnvloeden atomen elkaar sterk, zodat alle golflengten voorkomen.
B 0

#p21 6.1.6 i p3
V Zichtbaar licht gaat door koel, atomair waterstofgas. Alle atomen zijn in de grondtoestand. De niveaus liggen op −13,6 eV, −3,4 eV en −1,5 eV. Wat zie je in het zichtbare spectrum van het doorgelaten licht?
= geen absorptielijnen, want zichtbare fotonen hebben te weinig energie
x één absorptielijn bij 1,9 eV, van de overgang van −3,4 eV naar −1,5 eV | Daarvoor moet het elektron al in de toestand n = 2 zitten.
x absorptielijnen bij alle zichtbare golflengten | Een atoom neemt alleen fotonen op met precies de goede energie.
U Vanuit de grondtoestand is minstens 10,2 eV nodig. Zichtbaar licht komt niet verder dan ongeveer 3 eV.
B 20

#p22 6.1.7 r s3
V Hoe groot is de energie van een foton met een golflengte van 500 nm?
= 2,48 eV | h*c/(500[nm])
x 3,97·10^-19 eV | 6.62607e-34*2.99792458e8/5e-7 | Dit getal is de energie in joule.
x 0,403 eV | 1/(6.62607e-34*2.99792458e8/5e-7/1.602176565e-19) | De breuk is omgekeerd.
U $E=\frac{hc}{\lambda}=3,97\cdot 10^{-19}$ J. Delen door $1,602\cdot 10^{-19}$ geeft 2,48 eV.
B 20

#p23 6.1.7 i
V Een rode en een blauwe laser hebben hetzelfde vermogen. Welke zendt per seconde de meeste fotonen uit?
= de rode, want een rood foton heeft minder energie
x de blauwe, want een blauw foton heeft meer energie | Bij meer energie per foton zijn er juist minder fotonen nodig voor hetzelfde vermogen.
x allebei evenveel, want het vermogen is gelijk | Het vermogen is aantal per seconde keer energie per foton.
U $E=\frac{hc}{\lambda}$. Rood licht heeft een grotere golflengte en dus minder energie per foton.
B 20

#p24 6.1.7 r
V Een laser van 1,0 mW geeft licht met een golflengte van 633 nm. Hoeveel fotonen komen er per seconde uit?
= 3,2·10^15 | 1[mW]*1[s]*633[nm]/(h*c)
x 3,2·10^18 | 1/(6.62607e-34*2.99792458e8/633e-9) | Het voorvoegsel milli is vergeten.
x 3,1·10^-22 | 1e-3*6.62607e-34*2.99792458e8/633e-9 | Hier is met de fotonenergie vermenigvuldigd in plaats van erdoor gedeeld.
U Energie per foton: $\frac{hc}{\lambda}=3,14\cdot 10^{-19}$ J. Aantal: $\frac{1,0\cdot 10^{-3}}{3,14\cdot 10^{-19}}=3,2\cdot 10^{15}$.
B 20

#p25 6.1.7 r p1
V Hoe groot is de energie van een foton met een frequentie van 6,0·10^14 Hz?
= 4,0·10^-19 J | h*6e14[Hz]
x 2,5 J | 6.62607e-34*6e14/1.602176565e-19 | Dit getal is de energie in eV.
x 1,1·10^-48 J | 6.62607e-34/6e14 | Hier is gedeeld in plaats van vermenigvuldigd.
U $E=hf=6,63\cdot 10^{-34}\cdot 6,0\cdot 10^{14}=4,0\cdot 10^{-19}$ J.
B 20

#p26 6.1.8 r d1
V Een kwikatoom heeft energieniveaus bij −10,4 eV (grondtoestand), −5,5 eV en −3,7 eV. Hoe groot is de energie van het foton bij de overgang van −5,5 eV naar de grondtoestand?
= 4,9 eV | 10.4[eV]-5.5[eV]
x 15,9 eV | 10.4+5.5 | De energieën zijn opgeteld in plaats van afgetrokken.
x 1,8 eV | 5.5-3.7 | Dit hoort bij de overgang van −3,7 eV naar −5,5 eV.
U $E_{foton}=-5,5-(-10,4)=4,9$ eV.
B 20

#p27 6.1.8 i p2
V Een groep atomen heeft vier energieniveaus: de grondtoestand en drie aangeslagen toestanden. Alle energieverschillen zijn verschillend en alle overgangen zijn mogelijk. Hoeveel emissielijnen kunnen er hoogstens ontstaan?
= 6
x 3 | Dit zijn alleen de overgangen naar de grondtoestand.
x 4 | Dit is het aantal niveaus, niet het aantal overgangen.
x 12 | Hier zijn ook de overgangen omhoog geteld. Die geven absorptie.
U Vanaf het hoogste niveau zijn er 3 sprongen, dan 2, dan 1: $3+2+1=6$.
B 0

#p28 6.1.8 i
V Een atoom in de grondtoestand kan worden aangeslagen met 4,9 eV of 6,7 eV. De ionisatie-energie is 10,4 eV. Er komt een foton van 5,2 eV langs. Wat gebeurt er?
= het foton wordt niet opgenomen
x het foton wordt opgenomen en het atoom houdt 0,3 eV over als bewegingsenergie | Een foton geeft bij aanslaan al zijn energie of niets. Bij een botsing met een elektron kan een deel wel overblijven.
x het foton wordt opgenomen en gaat door als foton van 0,3 eV | Een foton staat bij aanslaan niet een deel van zijn energie af.
U Alleen fotonen met precies 4,9 of 6,7 eV slaan dit atoom aan. Boven 10,4 eV kan elk foton het atoom ioniseren.
B 0

#p29 6.1.8 r d1
V Een vrij elektron met een kinetische energie van 6,0 eV botst op een kwikatoom in de grondtoestand. Het atoom wordt aangeslagen met 4,9 eV. Hoeveel kinetische energie houdt het elektron over? Verwaarloos de beweging van het atoom.
= 1,1 eV | 6[eV]-4.9[eV]
x 10,9 eV | 6+4.9 | Het elektron staat energie af en krijgt er geen bij.
x 6,0 eV | 6 | Dat geldt alleen als de botsing elastisch is en het atoom niet wordt aangeslagen.
U Een elektron kan, anders dan een foton, een deel van zijn energie afstaan. Dit is de proef van Franck en Hertz.
B 0

#p30 6.1.4 i p3
V Een neonatoom heeft 10 elektronen. Hoe zijn ze in de grondtoestand over de schillen verdeeld, en waarom?
= 2 in n = 1 en 8 in n = 2, want meer toestanden zijn er in die schillen niet
x 10 in n = 1, want die schil heeft de laagste energie | Volgens Pauli passen er in n = 1 maar twee elektronen.
x 5 in n = 1 en 5 in n = 2, want de elektronen stoten elkaar af | In n = 1 passen er maar twee, en de laagste niveaus worden eerst gevuld.
x 2 in n = 1, 6 in n = 2 en 2 in n = 3, want 2p kan 6 elektronen bevatten | Ook 2s hoort bij n = 2, met nog 2 elektronen.
U $2n^2$ geeft 2 en 8. Neon heeft daardoor een volle buitenste schil en reageert vrijwel niet.
B 0

#r01 6.3.1 i
V Een voorwerp wordt heter. Wat gebeurt er met zijn stralingskromme (intensiteit tegen golflengte)?
= de kromme wordt overal hoger en de top schuift naar kortere golflengten
x de kromme wordt overal hoger en de top schuift naar langere golflengten | Een heter voorwerp gloeit van rood naar wit: naar kortere golflengten.
x de kromme houdt dezelfde hoogte en de top schuift naar kortere golflengten | Het uitgestraalde vermogen neemt sterk toe, met de vierde macht van de temperatuur.
U De oppervlakte onder de kromme is het totale vermogen per vierkante meter.
B 0

#r02 6.3.1 i
V Wat ging er mis met de klassieke voorspelling voor de straling van een heet voorwerp?
= de voorspelde intensiteit werd bij korte golflengten onbeperkt groot
x de voorspelde intensiteit was bij alle golflengten nul | De klassieke formule voorspelde juist veel te veel straling.
x de voorspelling klopte alleen bij korte golflengten | Bij lange golflengten klopte ze goed, bij korte niet.
U Dit heet de ultravioletcatastrofe. Planck loste het op met energie in pakketjes.
B 0

#r03 6.3.1 i
V Ster A is 6000 K en ster B is 3000 K. Vergelijk per vierkante meter oppervlak de straling bij een golflengte van 800 nm. Behandel de sterren als zwarte stralers.
= ster A straalt ook bij 800 nm sterker
x ster B straalt bij 800 nm sterker, want de top van B ligt bij een langere golflengte | De top van B ligt inderdaad verder naar rechts, maar de hele kromme ligt onder die van A.
x beide stralen bij 800 nm even sterk | De krommen van twee temperaturen snijden elkaar nergens.
U Een hetere zwarte straler zendt per vierkante meter bij elke golflengte meer uit.
B 0

#r04 6.3.1 i p1
V Hoe verklaart Planck dat een heet voorwerp bij heel korte golflengten bijna niets uitstraalt?
= de energie komt in kwanta hf, en zo'n groot kwantum is bij die temperatuur zelden beschikbaar
x licht met een korte golflengte gaat langzamer en komt later vrij | In vacuüm gaat alle straling even snel.
x licht met een korte golflengte wordt door de lucht opgenomen | De kromme beschrijft wat het voorwerp zelf uitzendt.
x de kwanta hebben bij korte golflengten bijna geen energie | Bij korte golflengten is de frequentie hoog en het kwantum juist groot.
U $E=hf$. Is $hf$ veel groter dan de gemiddelde warmte-energie, dan komt uitzending vrijwel niet voor.
B 20

#r05 6.3.2 r
V De stralingskromme van een ster heeft een top bij 5,0·10^-7 m. Hoe hoog is de temperatuur van het oppervlak?
= 5,8·10^3 K | kw/(5e-7[m])
x 1,4·10^-9 K | 2.8977721e-3*5e-7 | Hier is vermenigvuldigd in plaats van gedeeld.
x 1,7·10^-4 K | 5e-7/2.8977721e-3 | De breuk is omgekeerd.
U $T=\frac{k_W}{\lambda_{max}}=\frac{2,898\cdot 10^{-3}}{5,0\cdot 10^{-7}}=5,8\cdot 10^{3}$ K. Dat lijkt op de zon.
B 2

#r06 6.3.2 r s3
V Bij welke golflengte ligt de top van de warmtestraling van een lichaam van 310 K?
= 9,35 μm | kw/(310[K])
x 0,898 μm | 2.8977721e-3*310 | Hier is vermenigvuldigd in plaats van gedeeld.
x 78,3 μm | 2.8977721e-3/37*1e6 | Hier is de temperatuur in graden Celsius gebruikt.
U $\lambda_{max}=\frac{2,898\cdot 10^{-3}}{310}=9,35\cdot 10^{-6}$ m. Dat is infrarood. Een warmtecamera is daarop gemaakt.
B 2

#r07 6.3.2 i
V Je ziet twee sterren: een rode en een blauwachtige. Welke heeft het heetste oppervlak?
= de blauwachtige, want de top van de straling ligt bij een kortere golflengte
x de rode, want rood is de kleur van warmte | Op een kraan staat rood voor warm. Bij straling hoort rood juist bij de laagste temperatuur.
x dat kun je niet weten zonder de grootte van de sterren | De grootte bepaalt het totale vermogen, niet de kleur.
U Volgens Wien geldt $\lambda_{max}T$ = constant. Kortere golflengte betekent hogere temperatuur.
B 2

#r08 6.3.3 i
V Rood licht maakt uit een metaal geen elektronen los. Je maakt het rode licht 100 keer zo fel. Wat gebeurt er?
= er komen nog steeds geen elektronen los
x er komen elektronen los, want er valt genoeg energie op het metaal | Elk elektron neemt één foton op. De energie per foton is niet veranderd.
x er komen na een tijdje elektronen los, want de energie hoopt zich op | De elektronen verliezen de energie van een te klein foton meteen weer aan het metaal.
U Onder de grensfrequentie heeft geen enkel foton genoeg energie. Meer fotonen helpen dan niet.
B 20

#r09 6.3.3 r
V Een metaal heeft een uittree-energie van 2,0 eV. Hoe groot is de grensfrequentie?
= 4,8·10^14 Hz | 2[eV]/h
x 3,0·10^33 Hz | 2/6.62607e-34 | De energie is niet omgerekend naar joule.
x 2,1·10^-15 Hz | 6.62607e-34/(2*1.602176565e-19) | De breuk is omgekeerd.
U $f=\frac{W_u}{h}=\frac{2,0\cdot 1,602\cdot 10^{-19}}{6,626\cdot 10^{-34}}=4,8\cdot 10^{14}$ Hz.
B 20

#r10 6.3.3 r d1
V Licht van 300 nm valt op een metaal met een uittree-energie van 2,3 eV. Hoe groot is de remspanning waarbij de fotostroom net nul wordt?
= 1,8 V | (h*c/(300[nm])-2.3[eV])/qe
x 4,1 V | 6.62607e-34*2.99792458e8/3e-7/1.602176565e-19 | De uittree-energie is niet afgetrokken.
x 6,4 V | 6.62607e-34*2.99792458e8/3e-7/1.602176565e-19+2.3 | De uittree-energie is opgeteld in plaats van afgetrokken.
x 2,3 V | 2.3 | Dit getal is de uittree-energie in eV.
U Foton: 4,1 eV. Over: $4,1-2,3=1,8$ eV. De remspanning is dan 1,8 V.
B 20

#r11 6.3.3 i p2
V Licht maakt uit een metaal elektronen los met een maximale kinetische energie E. Je verdubbelt de frequentie van het licht. Wat wordt de maximale kinetische energie?
= meer dan 2E
x precies 2E | De fotonenergie verdubbelt, maar de uittree-energie blijft gelijk.
x meer dan E, maar minder dan 2E | De hele extra fotonenergie gaat naar het elektron, en die is groter dan E.
x nog steeds E | Dat geldt als je de intensiteit verhoogt en de frequentie gelijk laat.
U Eerst: $E=hf-W_u$. Daarna: $2hf-W_u=2E+W_u$. Dat is meer dan 2E.
B 20

#r12 6.3.4 r s3
V Een röntgenfoton botst op een vrij elektron en wordt over 90° verstrooid. Hoeveel neemt de golflengte toe?
= 2,43 pm | h/(me*c)*(1-cos(90))
x 4,85 pm | 2*6.62607e-34/(9.10938291e-31*2.99792458e8)*1e12 | Dit geldt bij verstrooiing over 180°.
x 0,00132 pm | 6.62607e-34/(1.672621777e-27*2.99792458e8)*1e12 | Hier is de massa van het proton gebruikt.
U $\Delta\lambda=\frac{h}{mc}(1-\cos 90°)=\frac{h}{mc}=2,43\cdot 10^{-12}$ m.
B 20

#r13 6.3.4 i
V Een foton botst op een stilstaand elektron en verandert van richting. Wat gebeurt er met de golflengte van het foton?
= die wordt groter, want het foton staat energie af
x die wordt kleiner, want het foton staat energie af | Minder energie betekent een lagere frequentie en dus een grotere golflengte.
x die blijft gelijk, want een foton behoudt altijd zijn snelheid | De snelheid blijft c, maar energie en golflengte veranderen wel.
U Het elektron krijgt bewegingsenergie. Behoud van energie en impuls geeft de formule van Compton.
B 20

#r14 6.3.4 i
V Waarom gebruikte Compton röntgenstraling en geen zichtbaar licht?
= de golflengteverandering is hooguit ongeveer 5 pm, en dat valt bij zichtbaar licht niet op
x zichtbaar licht bestaat niet uit fotonen | Ook zichtbaar licht bestaat uit fotonen.
x bij zichtbaar licht is de golflengteverandering veel groter en onmeetbaar | De verandering hangt alleen af van de hoek, niet van de golflengte van het licht.
U Bij 500 nm is 5 pm een verandering van 0,001%. Bij röntgenstraling van 70 pm is het ongeveer 7%.
B 20

#r15 6.3.4 r s3 p3
V Een foton wordt door een vrij elektron verstrooid over 60°. Hoeveel neemt de golflengte toe?
= 1,21 pm | h/(me*c)*(1-cos(60))
x 0,325 pm | 6.62607e-34/(9.10938291e-31*2.99792458e8)*1e12*(1-cos(30)) | Hier is de cosinus van 30° gebruikt.
x 3,64 pm | 6.62607e-34/(9.10938291e-31*2.99792458e8)*1e12*1.5 | Hier is cos θ opgeteld in plaats van afgetrokken.
x 2,43 pm | 6.62607e-34/(9.10938291e-31*2.99792458e8)*1e12 | De factor met de hoek is vergeten.
U $\Delta\lambda=2,43\cdot(1-\cos 60°)=2,43\cdot 0,50=1,21$ pm.
B 20

#r16 6.3.5 i
V Je stuurt elektronen één voor één door een dubbele spleet. Na heel veel elektronen ontstaat er een streepjespatroon. Wat laat dat zien?
= elk elektron gedraagt zich onderweg als een golf en komt aan als een deeltje
x de elektronen botsen onderweg op elkaar | Er is steeds maar één elektron onderweg.
x elk elektron splitst zich in twee halve elektronen | Er wordt altijd een heel elektron gemeten, op één plek.
U Eén elektron geeft één stip. De golf bepaalt de kans op elke plek.
B 0

#r17 6.3.5 i
V Welk verschijnsel laat zien dat licht zich als een stroom deeltjes kan gedragen?
= het foto-elektrisch effect
x interferentie bij een dubbele spleet | Dit laat het golfkarakter zien.
x polarisatie | Dit laat zien dat licht een transversale golf is.
x buiging bij een smalle spleet | Dit laat het golfkarakter zien.
U Bij het foto-elektrisch effect en bij het Comptoneffect gedraagt licht zich als fotonen met vaste energie en impuls.
B 0

#r18 6.3.5 i
V Een bundel elektronen valt op een dun laagje grafiet. Op een scherm verschijnen ringen. Wat blijkt daaruit?
= elektronen hebben een golflengte die vergelijkbaar is met de afstand tussen de atomen
x elektronen worden door de kernen van koolstof opgenomen en weer uitgezonden | Opname door kernen geeft geen scherp ringenpatroon.
x elektronen hebben allemaal een andere snelheid | Bij sterk verschillende snelheden zou het patroon juist vervagen.
U De regelmatige atoomlagen werken als een tralie. Ringen ontstaan door versterking in bepaalde richtingen.
B 0

#r19 6.3.6 r
V Een elektron beweegt met 2,0·10^6 m/s. Hoe groot is de De Broglie-golflengte?
= 3,6·10^-10 m | h/(me*2e6[m/s])
x 2,0·10^-13 m | 6.62607e-34/(1.672621777e-27*2e6) | Hier is de massa van het proton gebruikt.
x 7,3·10^-4 m | 6.62607e-34/9.10938291e-31 | De snelheid is vergeten.
U $\lambda=\frac{h}{mv}=\frac{6,63\cdot 10^{-34}}{9,11\cdot 10^{-31}\cdot 2,0\cdot 10^{6}}=3,6\cdot 10^{-10}$ m, ongeveer de afmeting van een atoom.
B 20

#r20 6.3.6 i
V Waarom merk je niets van het golfkarakter van een rollende voetbal?
= de golflengte is onvoorstelbaar veel kleiner dan elke opening of elk voorwerp
x een voetbal heeft geen De Broglie-golflengte, want die geldt alleen voor geladen deeltjes | De formule geldt voor elk voorwerp met impuls.
x de golflengte is zo groot dat het golfpatroon niet in beeld past | Een grote impuls geeft juist een kleine golflengte.
U Bij 0,43 kg en 10 m/s is $\lambda=\frac{h}{p}$ ongeveer $1,5\cdot 10^{-34}$ m.
B 20

#r21 6.3.6 r
V Een elektron wordt vanuit stilstand versneld over 100 V. Hoe groot is de De Broglie-golflengte?
= 1,2·10^-10 m | h/sqrt(2*me*qe*100[V])
x 1,7·10^-10 m | 6.62607e-34/sqrt(9.10938291e-31*1.602176565e-19*100) | De factor 2 is vergeten bij het berekenen van de impuls.
x 2,9·10^-12 m | 6.62607e-34/sqrt(2*1.672621777e-27*1.602176565e-19*100) | Hier is de massa van het proton gebruikt.
U $p=\sqrt{2mqV}=5,4\cdot 10^{-24}$ kg m/s. $\lambda=\frac{h}{p}=1,2\cdot 10^{-10}$ m.
B 20

#r22 6.3.6 i p1
V Een elektron en een proton hebben dezelfde kinetische energie. Beide bewegen veel langzamer dan het licht. Welke heeft de grootste De Broglie-golflengte?
= het elektron, want het heeft de kleinste impuls
x het proton, want het heeft de grootste massa | Een grotere massa geeft bij gelijke energie een grotere impuls en dus een kleinere golflengte.
x het proton, want het heeft de kleinste snelheid | Het proton is inderdaad trager, maar zijn massa is zoveel groter dat zijn impuls toch groter is.
x ze zijn gelijk, want de energie is gelijk | De golflengte hangt af van de impuls, niet direct van de energie.
U $p=\sqrt{2mE_k}$ is het kleinst voor de kleinste massa. $\lambda=\frac{h}{p}$ is dan het grootst.
B 20

#r23 6.3.7 k
V Wat zegt de onbepaaldheidsrelatie van Heisenberg over plaats en impuls?
= hoe nauwkeuriger de plaats vastligt, hoe minder nauwkeurig de impuls in dezelfde richting vastligt
x plaats en impuls zijn allebei nooit te meten | Elk van beide kun je op zich wel nauwkeurig meten. Het gaat om de combinatie.
x plaats en impuls zijn alleen met betere apparatuur samen precies te meten | De grens volgt uit het golfkarakter van deeltjes en niet uit de apparatuur.
U $\Delta p\Delta y\geq\frac{h}{4\pi}$. Een smalle golfgroep bestaat uit veel verschillende golflengten.
B 20

#r24 6.3.7 r
V De plaats van een elektron is bekend met een onzekerheid van 1,0·10^-10 m. Hoe groot is de onzekerheid in de impuls minstens?
= 5,3·10^-25 kg·m/s | h/(4*pi*1e-10[m])
x 6,6·10^-24 kg·m/s | 6.62607e-34/1e-10 | De factor 4π is vergeten.
x 1,1·10^-24 kg·m/s | 6.62607e-34/(2*pi*1e-10) | Hier is 2π gebruikt in plaats van 4π.
U $\Delta p\geq\frac{h}{4\pi\Delta y}=\frac{6,63\cdot 10^{-34}}{4\pi\cdot 1,0\cdot 10^{-10}}=5,3\cdot 10^{-25}$ kg m/s.
B 20

#r25 6.3.7 i
V Je maakt een spleet waar elektronen doorheen gaan smaller. Wat gebeurt er met de bundel achter de spleet?
= de bundel wordt breder, want de impuls dwars op de bundel wordt onzekerder
x de bundel wordt smaller, want de spleet houdt de buitenste elektronen tegen | Dat verwacht je bij kleine balletjes. Bij een heel smalle spleet overheerst de buiging.
x de bundel verandert niet, want de snelheid van de elektronen blijft gelijk | De richting wordt wel onzekerder.
U Een kleinere onzekerheid in plaats geeft een grotere onzekerheid in dwarse impuls. Dit is hetzelfde als buiging.
B 20

#r26 6.3.7 i p2
V Een elektron zit opgesloten in een doosje. Je maakt het doosje kleiner. Wat gebeurt er met de kleinst mogelijke kinetische energie van het elektron?
= die wordt groter
x die wordt kleiner | De plaats ligt nauwkeuriger vast, dus moet de spreiding in de impuls groter zijn.
x die blijft nul, want een elektron kan altijd stilliggen | Bij precies impuls nul zou de plaats volledig onbepaald zijn.
x die blijft gelijk, want de massa blijft gelijk | De massa is gelijk, maar de spreiding in de impuls niet.
U Dit verklaart ook waarom een elektron niet in de kern kan zitten: de benodigde energie zou veel te groot zijn.
B 20

#r27 6.3.5 i p3
V Elektronen gaan door een dun kristal en geven ringen op een scherm. Je laat ze sneller bewegen. Wat gebeurt er met de ringen?
= ze worden kleiner, want de golflengte wordt kleiner
x ze worden groter, want de golflengte wordt groter | Een grotere impuls geeft een kleinere golflengte.
x ze worden groter, want snelle elektronen worden sterker afgebogen | De hoeken volgen uit de golflengte. Die wordt kleiner.
x ze blijven gelijk, want het kristal is hetzelfde | De hoek hangt af van de verhouding tussen golflengte en atoomafstand.
U $\lambda=\frac{h}{p}$. Een kleinere golflengte geeft bij hetzelfde rooster kleinere hoeken.
B 20
`);
