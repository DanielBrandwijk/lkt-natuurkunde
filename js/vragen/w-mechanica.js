// Wiskunde die je bij mechanica nodig hebt. De schrijfwijze staat uitgelegd in js/bron.js.
import { bron } from '../bron.js';
export default bron(String.raw`
#x01 W3 r
V Een snelheid van 10 m/s maakt een hoek van 60° met de x-as. Hoe groot is de x-component?
= 5,0 m/s | 10[m/s]*cos(60)
x 8,7 m/s | 10*sin(60) | Dit is de y-component.
x 17 m/s | 10*tan(60) | Een component kan nooit groter zijn dan de vector zelf.
U De x-component ligt aan de hoek vast: $10\cos 60°=5,0$ m/s.

#x02 W3 r d1
V Een vector heeft de componenten x = 3,0 en y = −4,0. Hoe groot is de lengte?
= 5,0 | sqrt(3^2+4^2)
x −1,0 | -1 | Hier zijn de componenten opgeteld. Een lengte is nooit negatief.
x 7,0 | 7 | Hier zijn de groottes opgeteld. Dat mag alleen als ze in één lijn liggen.
U $\sqrt{3,0^2+(-4,0)^2}=\sqrt{25}=5,0$. Door het kwadraat verdwijnt het minteken.

#x03 W3 r
V Je zwemt met 1,2 m/s loodrecht op de stroming. De rivier stroomt met 0,90 m/s. Hoe groot is je snelheid ten opzichte van de oever?
= 1,5 m/s | sqrt((1.2[m/s])^2+(0.9[m/s])^2)
x 2,1 m/s | 2.1 | Optellen mag alleen als je met de stroom mee zwemt.
x 0,30 m/s | 0.3 | Aftrekken mag alleen als je recht tegen de stroom in zwemt.
U $\sqrt{1,2^2+0,90^2}=1,5$ m/s.

#x04 W3 i
V Hoe teken je het verschil $a-b$ van twee vectoren?
= je draait b om en legt die met zijn staart aan de kop van a
x je legt b met zijn staart aan de kop van a, zonder te draaien | Dat is de som a + b.
x je trekt de lengtes van elkaar af | Dat klopt alleen als de vectoren dezelfde richting hebben.
U $a-b=a+(-b)$. Dit gebruik je bij $\Delta v$, bijvoorbeeld als een bal terugkaatst.

#x05 W3 i
V Twee krachten van elk 10 N maken een hoek van 120° met elkaar. Hoe groot is de resultante?
= 10 N
x 20 N | Dat geldt alleen als de krachten dezelfde richting hebben.
x 14 N | Dat is Pythagoras. Die geldt bij een hoek van 90°.
x 0 N | Dat geldt alleen bij een hoek van 180°.
U Elke kracht maakt 60° met de resultante: $2\cdot 10\cos 60°=10$ N.

#x06 W4 r
V Een ladder van 5,0 m staat tegen een muur en maakt een hoek van 70° met de grond. Hoe hoog komt de ladder?
= 4,7 m | 5[m]*sin(70)
x 1,7 m | 5*cos(70) | Dit is de afstand van de voet tot de muur.
x 14 m | 5*tan(70) | De hoogte kan niet groter zijn dan de ladder.
x 5,3 m | 5/sin(70) | Hier is gedeeld in plaats van vermenigvuldigd.
U De hoogte ligt tegenover de hoek en de ladder is de schuine zijde: $5,0\sin 70°=4,7$ m.

#x07 W4 r
V Een helling stijgt 40 m over een horizontale afstand van 100 m. Hoe groot is de hellingshoek?
= 22° | atan(0.4)
x 24° | asin(0.4) | Hier is 100 m als schuine zijde gebruikt.
x 66° | acos(0.4) | Dit is niet de hoek met de horizontale lijn.
x 0,40° | 0.4 | Dit is de tangens zelf. Je moet nog de inverse tangens nemen.
U $\tan\alpha=\frac{40}{100}=0,40$, dus $\alpha=22°$. Zet je rekenmachine op graden.

#x08 W4 r
V In een driehoek zijn twee zijden 5,0 cm en 7,0 cm. De hoek ertussen is 60°. Hoe lang is de derde zijde?
= 6,2 cm | sqrt((5[cm])^2+(7[cm])^2-2*5[cm]*7[cm]*cos(60))
x 8,6 cm | sqrt(74) | Pythagoras geldt alleen bij een hoek van 90°.
x 10 cm | sqrt(109) | Het minteken in de cosinusregel is een plus geworden.
x 12 cm | 12 | De derde zijde is altijd korter dan de som van de andere twee.
U Cosinusregel: $c^2=a^2+b^2-2ab\cos\gamma=25+49-35=39$. Dus $c=6,2$ cm.

#x09 W4 r
V In een driehoek ligt een zijde van 8,0 cm tegenover een hoek van 30°. Hoe lang is de zijde tegenover de hoek van 45°?
= 11 cm | 8[cm]*sin(45)/sin(30)
x 5,7 cm | 8*sin(30)/sin(45) | De verhouding is omgekeerd. Tegenover de grootste hoek ligt de langste zijde.
x 12 cm | 8*45/30 | Zijden zijn evenredig met de sinus van de hoek, niet met de hoek zelf.
U Sinusregel: $\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}$. Dus $b=\frac{8,0\sin 45°}{\sin 30°}=11$ cm.

#x10 W4 k
V Welke gelijkheid klopt?
= $\sin 30°=\cos 60°$
x $\sin 30°=\cos 30°$ | Sinus en cosinus zijn alleen gelijk bij 45°.
x $\sin 60°=2\sin 30°$ | De sinus is niet evenredig met de hoek: 0,87 tegen 1,0.
x $\sin 30°+\cos 30°=1$ | Dit geldt voor de kwadraten, niet voor de waarden zelf.
U Sinus van een hoek is cosinus van de aanvullende hoek: samen 90°. Altijd geldt $\sin^2\alpha+\cos^2\alpha=1$.

#x11 W4 i
V Je twijfelt bij een helling tussen sinus en cosinus voor de component langs de helling. Welke controle helpt?
= vul 0° in: op een vlakke vloer moet de component langs de vloer nul zijn
x vul 45° in: dan moet de sinus groter zijn dan de cosinus | Bij 45° zijn ze even groot, dus zie je geen verschil.
x vul 90° in: dan moet de component langs de helling nul zijn | Bij een verticale wand werkt juist de hele zwaartekracht langs de wand.
U $\sin 0°=0$ en $\cos 0°=1$. Langs de helling hoort dus de sinus.

#x12 W8 r
V Voor een vallend voorwerp op een andere planeet geldt $s=5,0t^2$, met s in m en t in s. Hoe groot is de snelheid op t = 3,0 s?
= 30 m/s | 2*5[m/s^2]*3[s]
x 45 m/s | 45 | Dit getal is de plaats op t = 3,0 s.
x 15 m/s | 15 | De factor 2 van het afleiden ontbreekt.
U De afgeleide van $5,0t^2$ is $10t$. Op t = 3,0 s is dat 30 m/s.

#x13 W8 r
V De snelheid van een karretje is $v=12t-3,0t^2$, met v in m/s en t in s. Op welk tijdstip is de snelheid het grootst?
= 2,0 s | 12[m/s^2]/(2*3[m/s^2])*1[s]
x 4,0 s | 12/3 | Op dit tijdstip is de snelheid juist weer nul.
x 12 s | 12 | Dit getal is de grootste snelheid in m/s.
U De snelheid is maximaal als de afgeleide nul is: $12-6,0t=0$, dus t = 2,0 s.

#x14 W8 k
V Wat is de afgeleide van $\sin(\omega t)$ naar $t$?
= $\omega\cos(\omega t)$
x $\cos(\omega t)$ | De kettingregel is vergeten. De factor ω komt ervoor.
x $-\omega\cos(\omega t)$ | Het minteken hoort bij de afgeleide van de cosinus.
x $\omega\sin(\omega t)$ | De sinus wordt een cosinus.
U Kettingregel: afgeleide van de sinus keer de afgeleide van $\omega t$. Je gebruikt dit bij trillingen.

#x15 W8 i
V Op een tijdstip is de snelheid positief en de afgeleide van de snelheid negatief. Wat doet het voorwerp?
= het beweegt vooruit en remt af
x het beweegt achteruit en gaat steeds sneller | De snelheid is positief, dus het beweegt vooruit.
x het staat stil | De snelheid is niet nul.
U De afgeleide van de snelheid is de versnelling. Snelheid en versnelling hebben een tegengesteld teken, dus neemt de snelheid af.

#x16 W9 r d0
V De snelheid van een voorwerp is $v=6t$, met v in m/s en t in s. Hoe groot is de verplaatsing tussen t = 1 s en t = 3 s?
= 24 m | 3[m/s^2]*(3[s])^2-3[m/s^2]*(1[s])^2
x 27 m | 27 | Dit is de verplaatsing vanaf t = 0. De eerste seconde moet eraf.
x 12 m | 12 | Hier is met de beginsnelheid van 6 m/s gerekend.
x 36 m | 36 | Hier is met de eindsnelheid van 18 m/s gerekend.
U De primitieve van $6t$ is $3t^2$. $3\cdot 3^2-3\cdot 1^2=24$ m.

#x17 W9 k
V Om een veer uit te rekken is een kracht $F=kx$ nodig. Wat is de integraal van deze kracht van 0 tot $u$?
= $\frac{1}{2}ku^2$
x $ku^2$ | De factor ½ van het primitiveren ontbreekt.
x $ku$ | Dit is de kracht op het eind.
x $k$ | Dit is de afgeleide.
U De primitieve van $kx$ is $\frac{1}{2}kx^2$. Zo ontstaat de formule voor de veerenergie.

#x18 W9 r d0
V De versnelling van een voorwerp is $a=2t$, met a in m/s^2 en t in s. Het start vanuit stilstand. Hoe groot is de snelheid op t = 3 s?
= 9 m/s | 1[m/s^2]*(3[s])^2/(1[s])
x 6 m/s | 6 | Dit getal is de versnelling op t = 3 s.
x 18 m/s | 18 | Hier is de eindversnelling keer de tijd genomen. De versnelling was eerst kleiner.
U De snelheid is de integraal van de versnelling: $t^2$. Op t = 3 s is dat 9 m/s.

#x19 W2 r d0
V Er geldt $x+y=8$ en $x-y=2$. Hoe groot is $x$?
= 5 | (8+2)/2
x 3 | 3 | Dit is y.
x 10 | 10 | Dit is 2x. Je moet nog door 2 delen.
U Tel de vergelijkingen op: $2x=10$, dus $x=5$.

#x20 W2 r d0
V Er geldt $2a+3b=16$ en $b=a+2$. Hoe groot is $b$?
= 4 | (16-3*2)/5+2
x 2 | 2 | Dit is a. Er wordt naar b gevraagd.
x 6 | 6 | Controle: dan is a = 4 en komt er 26 uit in plaats van 16.
U Vul in: $2a+3(a+2)=16$, dus $5a=10$ en $a=2$. Dan is $b=4$.
`);
