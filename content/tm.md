# Kräfte und Freischnitt

Die Statik fragt, welche Kräfte in einem ruhenden Bauwerk wirken. Der Weg ist immer derselbe: freischneiden, Kräfte eintragen, Gleichgewicht aufstellen.

## Was Statik macht

Mechanik verknüpft Bewegung und Verformung mit ihren Ursachen, den Kräften. Grundlage ist Newtons zweites Gesetz $\vec F=m\vec a$. In der Statik bewegt sich nichts, also $\vec a=\vec0$, und es bleibt:

$$\sum\vec F=\vec0$$

Eine Kraft kann man nicht sehen, nur an ihrer Wirkung erkennen. Sie ist ein gebundener Vektor mit Betrag, Richtung und Angriffspunkt. Einheit: $1\,\text N=1\,\frac{\text{kg}\,\text m}{\text s^2}$.

Am starren Körper darf man eine Kraft entlang ihrer Wirkungslinie verschieben, ohne dass sich etwas ändert. Bei verformbaren Körpern nicht: Ziehen links ist etwas anderes als Drücken rechts.

## Rechnen mit Kräften

$$\vec F=\begin{pmatrix}F_x\\F_y\end{pmatrix}=\begin{pmatrix}F\cos\alpha\\F\sin\alpha\end{pmatrix},\qquad F=\sqrt{F_x^2+F_y^2}$$

$\alpha$ zählt ab der positiven $x$-Achse. Mehrere Kräfte addiert man komponentenweise zur **Resultierenden**, zeichnerisch im Parallelogramm oder Krafteck.

![Kräfte zerlegen und addieren](img/tm/kraefte.svg)

**Sinus oder Kosinus?** Die Komponente, die am Winkel anliegt, bekommt den Kosinus, die andere den Sinus. Kontrolle über Grenzfälle: Bei $\alpha=0$ muss die ganze Kraft in $x$ liegen.

## Schnittprinzip

> [!merke] Der wichtigste Handgriff der ganzen TM
> Körper gedanklich von allem lösen, was ihn berührt (Boden, Seil, Lager). An jeder Schnittstelle trägt man die Kraft ein, die vorher dort gewirkt hat. Nach dem dritten Newtonschen Gesetz tritt sie paarweise auf: gleicher Betrag, entgegengesetzte Richtung, auf dem jeweils anderen Körper.

Ablauf:

1. Freischneiden und Skizze mit allen Kräften
2. Koordinatensystem festlegen
3. Gleichgewicht aufstellen
4. Auflösen, Vorzeichen deuten: negativ heißt, die Kraft zeigt andersherum als angenommen

![Freischnitt und zwei Seile](img/tm/zwei-seile.svg)

> [!beispiel] Last an zwei Seilen
> Seile unter $\alpha_1$ und $\alpha_2$ zur Waagerechten, Last $F_G$.
>
> $x$: $F_1\cos\alpha_1=F_2\cos\alpha_2$, $\quad y$: $F_1\sin\alpha_1+F_2\sin\alpha_2=F_G$
>
> $$F_1=\frac{\cos\alpha_2}{\sin(\alpha_1+\alpha_2)}F_G,\qquad F_2=\frac{\cos\alpha_1}{\sin(\alpha_1+\alpha_2)}F_G$$
>
> Je flacher die Seile, desto kleiner der Nenner und desto größer die Seilkraft. Ein waagerechtes Seil könnte gar keine Last tragen.

> [!beispiel] Resultierende
> $F_1=50$ N unter $30^\circ$ nach oben, $F_2=60$ N unter $45^\circ$ nach unten.
>
> $F_x=50\cos30^\circ+60\cos45^\circ=85{,}73$ N, $\ F_y=50\sin30^\circ-60\sin45^\circ=-17{,}43$ N
>
> $F_R=87{,}48$ N, $\ \varphi=-11{,}49^\circ$ (IV. Quadrant).

> [!achtung] Typische Fehler beim Freischneiden
> - Gewicht vergessen oder eine Kraft doppelt eintragen, als Kraft und zusätzlich als Komponenten.
> - Seile auf Druck belasten. Ein Seil kann nur ziehen, immer in seiner Richtung.
> - Kräfte einzeichnen, die der Körper ausübt, statt der, die auf ihn wirken.

# Momente und Gleichgewicht

Kräfte verschieben und drehen. Das Moment beschreibt den zweiten Teil, erst mit ihm ist das Gleichgewicht eines ausgedehnten Körpers vollständig.

## Moment

Ein Moment ist die Drehwirkung einer Kraft. Entscheidend sind Kraft und Hebelarm, also der senkrechte Abstand der Wirkungslinie vom Bezugspunkt:

$$M=F\cdot a,\qquad\vec M=\vec r\times\vec F=\begin{pmatrix}yF_z-zF_y\\zF_x-xF_z\\xF_y-yF_x\end{pmatrix},\qquad|\vec M|=rF\sin\alpha$$

Zeigt die Wirkungslinie durch den Bezugspunkt, ist das Moment null. In der Ebene bleibt nur $M_z=xF_y-yF_x$. Positiv ist gegen den Uhrzeigersinn. Einheit: Nm.

Oft ist es leichter, die Kraft zu zerlegen, als den schrägen Hebelarm zu suchen: Moment der Resultierenden = Summe der Momente ihrer Komponenten.

> [!beispiel] Zwei Wege, ein Ergebnis
> $F=100$ N unter 30° am Ende eines 2 m langen waagerechten Stabs. Über den Hebelarm: $a=2\sin30^\circ=1$ m, $M=100$ Nm. Über Komponenten: $F_y\cdot2=50\cdot2=100$ Nm, $F_x$ geht durch den Bezugspunkt.

## Kräftepaar

Zwei gleich große, entgegengesetzte, parallele Kräfte im Abstand $a$ schieben nichts, sie drehen nur: $M=F\cdot a$. Dieses Moment ist für jeden Bezugspunkt gleich, deshalb heißt es freies Moment und darf beliebig verschoben werden.

## Versatzmoment

Eine Kraft darf man parallel verschieben, wenn man zum Ausgleich ein Moment ergänzt: Die Kraft in $P$ wirkt genauso wie dieselbe Kraft in $A$ plus $\vec M=\vec r_{AP}\times\vec F$. So fasst man viele Kräfte zu einer Resultierenden und einem Moment zusammen.

![Kräftepaar und Versatzmoment](img/tm/momente.svg)

## Gleichgewicht am starren Körper

> [!merke] In der Ebene genau drei Gleichungen
> $$\sum F_x=0,\qquad\sum F_y=0,\qquad\sum M^{(A)}=0$$
> Im Raum sind es sechs. Der Bezugspunkt $A$ ist frei wählbar.

> [!tipp] Bezugspunkt klug wählen
> Nimm den Punkt, durch den die meisten Unbekannten gehen. Sie fallen dann aus der Momentengleichung heraus, oft bleibt nur eine übrig.

> [!beispiel] Baum im Wind
> Baum, im Boden eingespannt. Windkraft $F_W$ in Höhe $h$, Gewicht $F_G$ im waagerechten Abstand $l$, beide drehen in dieselbe Richtung.
>
> $A_x=F_W$, $\ A_y=F_G$, $\ M_A=-(l\,F_G+h\,F_W)$. Die Wurzel muss beide Momente aufnehmen.

> [!beispiel] Schrägaufzug
> Kraftrichtungen parallel und senkrecht zur schiefen Ebene wählen. Parallel: $F=F_G\sin30^\circ=0{,}5F_G$. Senkrecht: $A+B=F_G\cos30^\circ=0{,}87F_G$. Wie sich beide aufteilen, folgt aus dem Momentengleichgewicht.

> [!achtung] Mehr Momentengleichungen helfen nicht
> Man darf Kräftegleichungen durch Momente um andere Punkte ersetzen, aber in der Ebene bleiben es drei unabhängige. Eine vierte dient nur als Probe.

# Lager und statische Bestimmtheit

Lager verbinden ein Bauteil mit seiner Umgebung. Sie nehmen Bewegungen weg und liefern dafür Kräfte, die man aus dem Gleichgewicht berechnet.

## Arten von Kräften

| | äußere Kräfte | innere Kräfte |
|---|---|---|
| eingeprägt | Wind, Schneelast | Eigengewicht |
| Reaktion | Lagerreaktionen | Stabkräfte |

Eingeprägte Kräfte sind vorgegeben, Reaktionskräfte stellen sich so ein, dass Gleichgewicht herrscht. Sie sind unsere Unbekannten.

## Lager

Ein Lager verhindert Bewegungen. Für jede verhinderte Bewegung gibt es eine Reaktion. Ihre Anzahl heißt Wertigkeit:

| Lager | verhindert | Reaktionen | Wertigkeit |
|---|---|---|---|
| Loslager, Pendelstütze | eine Verschiebung | eine Kraft senkrecht zur Verschieberichtung | 1 |
| Festlager | beide Verschiebungen | $A_x,A_y$ | 2 |
| Parallelführung | eine Verschiebung und Drehung | eine Kraft, $M_A$ | 2 |
| feste Einspannung | alles | $A_x,A_y,M_A$ | 3 |

![Lagerarten: Symbol oben, Freischnitt unten](img/tm/lagerarten.svg)

Brücken lagert man fest-los, damit sie sich bei Wärme ausdehnen können.

**Merkregel:** Wo eine Bewegung möglich ist, gibt es keine Reaktion. Ein Loslager kann rollen, also keine Kraft in Rollrichtung. Ein Festlager kann drehen, also kein Moment.

## Statisch bestimmt?

- Notwendig: Anzahl Unbekannte = Anzahl Gleichungen. In der Ebene für einen Körper: Summe der Wertigkeiten $=3$.
- Hinreichend: Das Gleichungssystem ist eindeutig lösbar, Determinante $\neq0$. Anschaulich: Das System ist nicht beweglich.

Mehr als drei Unbekannte: statisch überbestimmt, mit Gleichgewicht allein nicht lösbar. Weniger: beweglich.

> [!achtung] Drei Wertigkeiten reichen nicht immer
> Drei parallele Loslager haben zusammen Wertigkeit 3, der Balken rutscht trotzdem seitlich weg. Ebenso problematisch: Alle Lagerkräfte schneiden sich in einem Punkt, dann kann sich der Körper um ihn drehen.

![Welche Balken sind statisch bestimmt?](img/tm/statisch-bestimmt.svg)

> [!beispiel] Lagerreaktionen
> Vorgehen: Balken freischneiden, am zweiwertigen Lager $B$ das Momentengleichgewicht bilden, dort fallen $B_x$ und $B_y$ weg und $A$ folgt sofort. Danach liefern die beiden Kräftegleichungen $B_x$ und $B_y$. Kontrolle: Momentensumme um $A$.

Überbestimmte Systeme sind nicht falsch, viele Bauwerke sind so gebaut, weil sie bei Ausfall eines Lagers noch halten. Man braucht dann zusätzlich die Verformung. Außerdem erzeugen Temperatur und Setzungen Spannungen, was bei statisch bestimmten Systemen nicht passiert.

> [!beispiel] Einzellast auf Balken
> Länge 6 m, 12 kN bei 2 m von $A$. $\sum M^{(A)}$: $B\cdot6=12\cdot2$, $B=4$ kN, $A=8$ kN. Probe um $B$: $8\cdot6=12\cdot4$.

# Verteilte Lasten

Eigengewicht, Schnee, Wind und Wasserdruck wirken nicht in einem Punkt, sondern über eine Strecke oder Fläche. Für die Lagerkräfte ersetzt man sie durch eine einzige gleichwertige Kraft.

## Von der Einzelkraft zur Verteilung

Einzelkräfte sind eine Idealisierung. In Wirklichkeit wirken **Volumenkräfte** (Gewicht), **Flächenkräfte** (Druck, Wind) oder am schlanken Balken **Streckenlasten** $q(x)$ in N/m, etwa Schnee auf einem Dach.

## Ersatzkraft einer Streckenlast

Der Balken wird in kleine Stücke $d\xi$ zerlegt, jedes trägt $q(\xi)\,d\xi$. Aufsummieren:

$$F_R=\int_0^\ell q(\xi)\,d\xi,\qquad x_R=\frac{\int_0^\ell\xi\,q(\xi)\,d\xi}{F_R}$$

> [!merke] Als Bild
> Die Ersatzkraft ist die Fläche unter der Lastkurve und greift in deren Schwerpunkt an.

| Last | Ersatzkraft | Angriffspunkt |
|---|---|---|
| konstant $q_0$ | $q_0\ell$ | $\frac\ell2$ |
| Dreieck, von $0$ auf $q_0$ | $\frac12q_0\ell$ | $\frac23\ell$ (zum dicken Ende hin) |

![Dreieckslast und äquivalente Einzelkraft](img/tm/dreieckslast.svg)

> [!beispiel] Balken auf zwei Stützen mit Dreieckslast
> $\sum M^{(A)}$: $B\,\ell=\frac12q_0\ell\cdot\frac23\ell$, also $B=\frac13q_0\ell$ und $A=\frac12q_0\ell-\frac13q_0\ell=\frac16q_0\ell$.

> [!achtung] Ersatzkraft nur für Lagerreaktionen
> Für die Schnittgrößen im Balken darf man die Last erst nach dem Schnitt zusammenfassen, und zwar nur den Teil, der auf dem abgeschnittenen Stück liegt.

**Woher $x_R$ kommt:** Die Ersatzkraft muss um jeden Punkt dasselbe Moment haben wie die verteilte Last, also $F_Rx_R=\int\xi\,q\,d\xi$. Das ist dieselbe Rechnung wie beim Schwerpunkt.

**Zusammengesetzte Lasten** zerlegt man in Rechtecke und Dreiecke. Ein Trapez ist ein Rechteck plus ein Dreieck.

> [!beispiel] Trapezlast
> 6 m lang, von 2 auf 5 kN/m. Rechteck: 12 kN bei 3 m. Dreieck: $\frac12\cdot3\cdot6=9$ kN bei 4 m. Zusammen 21 kN bei $\frac{12\cdot3+9\cdot4}{21}=3{,}43$ m.

> [!beispiel] Staumauer
> Der Wasserdruck wächst linear mit der Tiefe, also eine Dreieckslast. Je Meter Breite: $\frac12\varrho gh^2$, Angriffspunkt $\frac h3$ über dem Grund. Bei 20 m Tiefe 1,96 MN.

# Mehrteilige Tragwerke

Brücken, Hallen und Maschinen bestehen aus mehreren Körpern. Man schneidet sie an den Gelenken auseinander und behandelt jedes Teil für sich.

## Gelenke

Ein Gelenk verbindet zwei Körper. Es überträgt Kräfte, aber kein Moment. Schneidet man es auf, erscheinen $G_x$ und $G_y$ an beiden Teilen, entgegengesetzt gerichtet.

| Verbindung | Wertigkeit |
|---|---|
| Seil, Pendelstab, Führung | 1 |
| Scharnier (Drehgelenk) | 2 |

![Gelenkarten und zwei Beispiele](img/tm/gelenke.svg)

Die Gelenkkräfte sind innere Kräfte. Am ganzen System tauchen sie nicht auf, erst beim Trennen. Dabei muss man sich für eine Richtung entscheiden und sie am anderen Teil umkehren.

> [!achtung] Last genau am Gelenk
> Eine Einzelkraft im Gelenk gehört nur zu einem der beiden Teile. Zu welchem, ist egal, aber sie darf nicht doppelt vorkommen.

## Abzählen

Jeder Körper bringt 3 Gleichungen mit. Notwendig ist also

$$3\cdot\text{Anzahl Körper}=\sum\text{Lagerwertigkeiten}+\sum\text{Gelenkwertigkeiten}$$

Hinreichend wieder: nicht beweglich.

## Dreigelenkbogen

Zwei Körper, zwei Festlager, ein Gelenk: $2\cdot3=6=2+2+2$. Obwohl an beiden Enden Festlager sitzen, ist er statisch bestimmt, weil das Gelenk die Drehung freigibt.

> [!beispiel] Symmetrischer Bogen, Last $F$ in der Mitte des linken Stabs
> Rechter Teil unbelastet: Seine Kraft muss entlang des Stabs laufen. Das spart Rechnung.
>
> Ergebnis: $A_y=\frac34F$, $\ B_y=\frac14F$, $\ A_x=-B_x=\frac{F}{4\tan\alpha}$.
>
> Je flacher der Bogen, desto größer der Horizontalschub.

![Dreigelenkbogen und Freischnitt](img/tm/dreigelenkbogen.svg)

> [!beispiel] Symmetrisch, Last $F$ im Scheitelgelenk
> Spannweite $2l$, Höhe $h$. Aus Symmetrie $A_y=B_y=\frac F2$. Moment am linken Teil um das Gelenk: $A_xh=\frac F2l$, also $A_x=\frac{Fl}{2h}$. Halbe Höhe, doppelter Schub.

## Gerberträger

Ein durchlaufender Balken auf vielen Stützen wäre überbestimmt. Mit eingebauten Gelenken wird er bestimmt. Regeln:

- Anzahl Gelenke = Anzahl Felder $-1$ (= Anzahl Lager $-2$)
- höchstens 2 Lager pro Teilstück
- höchstens 1 Gelenk im Endfeld, 2 im Mittelfeld
- Endfeld und Nachbarfeld zusammen höchstens 2

**Rechenweg:** Mit dem Teil beginnen, der nur auf anderen aufliegt (Einhängeträger). Seine Gelenkkraft ist dann bekannte Last für den nächsten.

![Gerberträger und Freischnitt](img/tm/gerbertraeger.svg)

> [!beispiel] Eingespannter Träger mit angehängtem Balken
> 2 Körper: $6=3$ (Einspannung) $+1$ (Lager B) $+2$ (Gelenk).
>
> Rechter Teil, Momente um $G$: $B\cdot a=F_2\sin\alpha\cdot2a$, also $B=2F_2\sin\alpha$. Damit $G_y=F_2\sin\alpha$, $G_x=F_2\cos\alpha$. Linker Teil: $A_y=F_1-F_2\sin\alpha$, $\ M_A=(F_1-2F_2\sin\alpha)\,a$.

Beispiel: Carolabrücke Dresden (1971), 2024 teilweise eingestürzt.

# Fachwerke

Fachwerke bestehen aus geraden Stäben, die in Dreiecken verbunden sind. Weil jeder Stab nur gezogen oder gedrückt wird, tragen sie mit wenig Material viel.

## Idealisierung

1. Alle Knoten sind reibungsfreie Gelenke.
2. Stäbe sind gerade und zentrisch angeschlossen.
3. Lasten greifen nur in Knoten an.

Folge: Jeder Stab überträgt nur Längskraft, Zug (positiv) oder Druck (negativ). Keine Biegung, deshalb sind Fachwerke bei wenig Material sehr tragfähig.

Echte Knoten sind geschweißt oder verschraubt und übertragen etwas Biegung. Bei schlanken Stäben ist dieser Anteil klein, darum passt das Modell trotzdem gut. Druckstäbe muss man zusätzlich auf Knicken prüfen, Zugstäbe nicht.

## Bestimmtheit

- äußerlich: Lagerreaktionen aus 3 Gleichungen bestimmbar
- innerlich: $\boxed{s+3=2k}$ mit $s$ Stäben und $k$ Knoten (jeder Knoten liefert 2 Gleichungen)
- und unbeweglich: Dreiecke sind starr, ein Gelenkviereck klappt um

## Nullstäbe erkennen

Spart viel Arbeit, immer zuerst prüfen:

1. Unbelasteter Knoten, 2 Stäbe (nicht parallel): beide sind Nullstäbe.
2. Unbelasteter Knoten, 3 Stäbe, zwei davon auf einer Linie: der dritte ist Nullstab.
3. Belasteter Knoten, 2 Stäbe, Kraft in Richtung des einen: der andere ist Nullstab.

![Nullstabregeln](img/tm/nullstaebe.svg)

Nullstäbe sind nicht überflüssig, sie sichern gegen Ausknicken und tragen bei anderer Last.

## Knotenschnitt

Jeden Knoten einzeln freischneiden, $\sum F_x=0$, $\sum F_y=0$. Mit einem Knoten beginnen, an dem höchstens zwei Kräfte unbekannt sind. Gut, wenn man alle Stabkräfte braucht.

> [!beispiel] Gleichseitiges Dreieck, Last $F$ oben
> Lagerkräfte je $\frac F2$. Am unteren Knoten senkrecht: $S_1\sin60^\circ=-\frac F2$, $S_1=-0{,}58F$ (Druck). Waagerecht: $S_2=0{,}58F\cos60^\circ=0{,}29F$ (Zug). Der Untergurt hält die Streben zusammen.

## Ritterschnitt

> [!merke] Für einzelne Stäbe viel schneller
> 1. Auflagerkräfte bestimmen.
> 2. Fachwerk so durchschneiden, dass genau 3 Stäbe getroffen werden, die nicht alle durch einen Knoten gehen. Alle als Zugkräfte ansetzen.
> 3. Moment um den Schnittpunkt von zwei der drei Stäbe bilden. Nur der dritte bleibt übrig.

![Ritterschnitt am Beispiel](img/tm/ritterschnitt.svg)

> [!beispiel] Fachwerk mit 7 Knoten und 11 Stäben
> Probe: $11+3=14=2\cdot7$. Der Schnitt trifft drei Stäbe, drei Momentengleichungen um die Ritterpunkte liefern jede Stabkraft einzeln. Ein negatives Vorzeichen bedeutet Druck.

# Schnittgrößen

Schnittgrößen beschreiben, wie stark ein Balken an jeder Stelle innen beansprucht ist. Aus ihrem größten Wert folgt, wie dick er sein muss.

## Wozu

Lagerkräfte sagen nichts darüber, wo ein Balken bricht. Dafür schneidet man ihn gedanklich an der Stelle $x$ durch und fragt, was dort übertragen werden muss:

- Normalkraft $N$: längs, zieht oder drückt
- Querkraft $Q$: quer, schert ab
- Biegemoment $M$: verbiegt, meist maßgebend für die Festigkeit

**Vorzeichen:** Am positiven Schnittufer (Koordinate $x$ zeigt aus dem Schnitt heraus) zeigen positive Schnittgrößen in positive Koordinatenrichtung ($x$ nach rechts, $z$ nach unten). Am negativen Ufer umgekehrt. Das Momentendiagramm trägt man nach unten positiv auf, also auf der Zugseite.

![Vorzeichen an den Schnittufern](img/tm/schnittufer.svg)

## Vorgehen

1. Lagerreaktionen bestimmen.
2. Bereiche einteilen: neue Grenze bei jeder Einzelkraft, jedem Lager, jedem Knick, jedem Beginn oder Ende einer Streckenlast.
3. In jedem Bereich bei $x$ schneiden, das einfachere Teilstück wählen, Gleichgewicht aufstellen. Momente um die Schnittstelle, dann fallen $N$ und $Q$ heraus.
4. Verläufe zeichnen und mit den Randbedingungen prüfen.

> [!beispiel] Balken auf zwei Stützen, schräge Einzellast bei $\ell_1$
> $F_x=F\sin\alpha$, $F_z=F\cos\alpha$
>
> | | $0<x<\ell_1$ | $\ell_1<x<\ell$ |
> |---|---|---|
> | $N$ | $F_x$ | $0$ |
> | $Q$ | $\left(1-\frac{\ell_1}\ell\right)F_z$ | $-\frac{\ell_1}\ell F_z$ |
> | $M$ | $x\left(1-\frac{\ell_1}\ell\right)F_z$ | $\ell_1\left(1-\frac x\ell\right)F_z$ |
>
> $Q$ springt um $F_z$, $M$ hat dort einen Knick und sein Maximum.

![Schnittgrößenverläufe zur Einzellast](img/tm/schnittgroessen-einzellast.svg)

> [!beispiel] Kragarm mit Endlast
> Links eingespannt, Länge $\ell$, am freien Ende $F$ nach unten. $Q=F$ überall, $M=-F(\ell-x)$. Am größten an der Einspannung: $|M|=F\ell$. Negativ heißt: Oben wird gezogen, deshalb liegt die Bewehrung bei Balkonplatten oben.

## Zusammenhang mit der Streckenlast

$$\boxed{\frac{dQ}{dx}=-q\qquad\frac{dM}{dx}=Q}$$

Daraus lässt sich fast alles ohne Rechnung ablesen:

| Last im Bereich | $Q$ | $M$ |
|---|---|---|
| keine | konstant | linear |
| konstant $q_0$ | linear | Parabel |
| linear | Parabel | kubisch |
| Einzelkraft | Sprung | Knick |
| Einzelmoment | keine Änderung | Sprung |

**$M$ ist extremal, wo $Q=0$ ist.**

> [!beispiel] Konstante Streckenlast
> $A=\frac12q_0\ell$, $\ Q=q_0\left(\frac\ell2-x\right)$, $\ M=\frac12q_0x(\ell-x)$.
>
> $Q=0$ in der Mitte: $M_{\max}=\frac{q_0\ell^2}8$. Diese Formel kommt sehr oft vor.

![Konstante Streckenlast: Q linear, M Parabel](img/tm/schnittgroessen-streckenlast.svg)

**Herkunft:** Man schneidet ein Stück der Länge $dx$ heraus. Die Last $q\,dx$ verringert die Querkraft: $dQ=-q\,dx$. Momente um die Schnittstelle: $dM=Q\,dx$, der Rest ist von zweiter Ordnung klein.

## Randbedingungen

| Stelle | $Q$ | $M$ |
|---|---|---|
| freies Ende (unbelastet) | $0$ | $0$ |
| gelenkiges Endlager | $\neq0$ | $0$ |
| Einspannung | $\neq0$ | $\neq0$ |
| Gelenk im Balken | $\neq0$ | $0$ |

> [!achtung] Schnelle Kontrolle
> Hat $Q$ einen Sprung ohne Einzelkraft oder $M$ einen Sprung ohne Einzelmoment, steckt ein Fehler in der Rechnung. Am freien Ende und am Gelenk muss $M$ null sein.

## Rahmen und Bögen

Gleiches Verfahren, die Koordinate $s$ folgt der Mittellinie. An einer rechtwinkligen Ecke ohne äußere Last tauschen Normal- und Querkraft die Rollen (bis aufs Vorzeichen), das Moment geht unverändert um die Ecke.

> [!beispiel] Deckenhaken, Bogen mit Radius $r$
> Im Bogen beim Winkel $\varphi$: $\ N=F\sin\varphi$, $\ Q=-F\cos\varphi$, $\ M=-Fr\sin\varphi$.
>
> $|M|_{\max}=Fr$ bei $\varphi=\frac\pi2$, also dort, wo der Querschnitt den größten Abstand zur Wirkungslinie von $F$ hat. Genau dort ist auch $Q=0$, und genau dort biegt ein überlasteter Haken auf.

> [!beispiel] Träger der Länge $3\ell$ mit konstanter Last
> $A=B=\frac32q_0\ell$, $\ Q=\frac32q_0\ell-q_0s$, $\ M=\frac32q_0\ell s-\frac12q_0s^2$. Probe: $M'=Q$ und $Q'=-q_0$.

# Reibung

Reibung hält Schrauben, Leitern und Bremsen. In der Statik geht es darum, ob das Gleichgewicht mit der verfügbaren Haftung noch möglich ist.

## Haften oder Gleiten

Haften ist Statik: Die Haftkraft ist eine Reaktionskraft und wird genau so groß wie nötig, bis zu einer Grenze.

$$|F_R|\le\mu_0F_N$$

Gleiten ist Dynamik: Die Gleitreibung ist eine eingeprägte Kraft, entgegen der Bewegung.

$$F_R=\mu F_N,\qquad\mu<\mu_0$$

> [!achtung] Der häufigste Fehler
> $F_R=\mu_0F_N$ gilt nur an der Haftgrenze. Sonst folgt die Haftkraft aus dem Gleichgewicht, danach prüft man die Ungleichung.

Die Reibwerte hängen von Material, Oberfläche, Verschmutzung und Temperatur ab, in diesem Modell aber nicht von der Größe der Kontaktfläche.

**Vorgehen:**

1. Haftkraft als unbekannte Reaktion eintragen, Richtung beliebig.
2. $F_R$ und $F_N$ aus dem Gleichgewicht berechnen.
3. Erst dann $|F_R|\le\mu_0F_N$ prüfen.

## Schiefe Ebene und Reibkegel

Auf der schiefen Ebene ist $F_N=mg\cos\varphi$ und $F_R=mg\sin\varphi$. Der Körper rutscht, sobald $\tan\varphi>\mu_0$. Damit kann man $\mu_0$ einfach messen: Ebene kippen, bis es rutscht.

Der Winkel $\rho_0$ mit $\tan\rho_0=\mu_0$ spannt um die Normale den Reibkegel auf. Solange die Gesamtkraft aus $F_N$ und $F_R$ innerhalb liegt, haftet der Körper, egal wie groß sie ist (Selbsthemmung).

![Schiefe Ebene und Reibkegel](img/tm/reibung.svg)

> [!beispiel] Leiter mit Rolle oben
> Leiter unter $\alpha$, oben reibungsfrei, unten $\mu_0$. Last $F$ im Abstand $a$ (waagerecht) vom Fuß.
>
> Senkrecht: $F_N=F$. Waagerecht: $F_R=F_{NA}$. Momente um den Fuß: $F_{NA}\,l\sin\alpha=F\,a$.
>
> Haftbedingung: $\frac{a}{l\sin\alpha}\le\mu_0$, also $a\le\mu_0\,l\sin\alpha$. Damit man ganz hinaufsteigen kann ($a=l\cos\alpha$): $\tan\alpha\ge\frac1{\mu_0}$.
>
> $F$ kürzt sich: Eine schwere Person rutscht nicht früher als eine leichte.

Haftet die Leiter oben und unten, gibt es 4 Unbekannte bei 3 Gleichungen, statisch überbestimmt. Die Grenze findet man dann zeichnerisch: Die Wirkungslinie der Last muss durch den gemeinsamen Bereich beider Reibkegel gehen.

> [!beispiel] Keil und Schraube
> Ein Gewinde ist eine aufgewickelte schiefe Ebene mit $\tan\varphi=\frac{\text{Steigung}}{\pi d}$. M10 hat 1,5 mm Steigung bei 9 mm Flankendurchmesser: $\varphi=3{,}0^\circ$. Mit $\mu_0=0{,}15$ ist $\rho_0=8{,}5^\circ$, die Schraube löst sich unter Last nicht von selbst.

## Seilreibung

Ein Seil um einen Poller. An jedem kleinen Winkelstück $d\varphi$ ist $dF_N=F_Sd\varphi$, die Reibung $dF_S=\mu_0F_Sd\varphi$. Integrieren ergibt die Euler-Eytelwein-Formel:

$$F_{S2}\le F_{S1}\,e^{\mu_0\alpha}$$

$F_{S2}$ ist die größere Kraft, $\alpha$ der Umschlingungswinkel im Bogenmaß, auch über $2\pi$. Der Radius spielt keine Rolle.

> [!beispiel] Wirkung der Windungen
> $\mu_0=0{,}3$. Eine Windung: $e^{0{,}3\cdot2\pi}\approx6{,}6$. Drei Windungen: $\approx286$. Mit 100 N hält man dann ein Schiff, das mit 28,6 kN zieht.

![Umschlingung und Kraftverhältnis](img/tm/seilreibung.svg)

> [!beispiel] Klemmgesperre
> $F_R=\frac{r_i}{r_a}F_G$ und $F_N=\frac{b}{a}F_R$. Haften verlangt $F_R\le\mu_0F_N$, also $\frac ab\le\mu_0$. Die Last fällt heraus: Die Bremse zieht sich selbst fest, je schwerer die Last, desto stärker.

# Schwerpunkt

Im Schwerpunkt kann man sich das gesamte Gewicht eines Körpers vereint denken. Man braucht ihn für Lagerkräfte, Standsicherheit und jede Biegerechnung.

## Definition

$$x_S=\frac{\int x\,dm}{\int dm},\qquad\text{aus Einzelteilen:}\quad x_S=\frac{\sum x_im_i}{\sum m_i}$$

Der Schwerpunkt ist der Punkt, um den sich die Momente des Gewichts aufheben. Bei gleichmäßiger Dichte kürzt sie sich, und man rechnet mit Volumen, bei dünnen Platten mit Flächen, bei Drähten mit Längen.

**Symmetrie zuerst:** Auf jeder Symmetrieachse liegt der Schwerpunkt. Zwei Achsen legen ihn schon fest.

| Fläche | Schwerpunkt |
|---|---|
| Rechteck | Mitte |
| Dreieck | $\frac h3$ über der Grundseite |
| Halbkreis | $\frac{4r}{3\pi}\approx0{,}42\,r$ über dem Durchmesser |
| Viertelkreis | $\frac{4r}{3\pi}$ von beiden Kanten |

## Zusammengesetzte Flächen

1. In einfache Teile zerlegen, Koordinatensystem in eine Ecke legen.
2. Für jedes Teil Fläche $A_i$ und Schwerpunkt $x_i,y_i$ notieren.
3. $x_S=\frac{\sum x_iA_i}{\sum A_i}$, genauso $y_S$. **Löcher zählen mit negativer Fläche.**

![L-Profil aus zwei Rechtecken](img/tm/schwerpunkt.svg)

> [!beispiel] L-Profil
> Senkrecht 2 × 8, daneben unten 6 × 2 (in cm). $A_1=16$ bei $(1|4)$, $A_2=12$ bei $(5|1)$.
>
> $x_S=\frac{16\cdot1+12\cdot5}{28}=2{,}71$, $\ y_S=\frac{16\cdot4+12\cdot1}{28}=2{,}71$. Der Punkt liegt außerhalb des Materials.

> [!beispiel] Scheibe mit Loch
> Radius 10, Loch mit Radius 4 im Abstand 5 von der Mitte: $x_S=\frac{0-16\pi\cdot5}{100\pi-16\pi}=-0{,}95$. Der Schwerpunkt rückt vom Loch weg.

## Standsicherheit

Ein Körper steht, solange das Lot vom Schwerpunkt durch seine Standfläche geht. Bei einem Quader mit Breite $b$ und Schwerpunkthöhe $h$ ist der Kippwinkel $\tan\alpha=\frac{b/2}h$. Auf der schiefen Ebene kippt er zuerst, wenn $\frac b{2h}<\mu_0$ ist, sonst rutscht er.

> [!achtung] Massenmittelpunkt und Flächenschwerpunkt
> Beide stimmen nur überein, wenn der Körper überall gleich dicht und gleich dick ist.

# Biegung von Balken

Das Biegemoment sagt, wie stark ein Balken beansprucht wird. Ob er hält, hängt zusätzlich von Form und Größe des Querschnitts ab.

## Spannung im Querschnitt

Beim Biegen wird eine Seite gedehnt, die andere gestaucht. Dazwischen liegt die **neutrale Faser** durch den Schwerpunkt, dort ist die Spannung null. Nach außen wächst sie linear:

$$\sigma(z)=\frac{M}{I}\,z,\qquad|\sigma|_{\max}=\frac{|M|}{W},\qquad W=\frac I{z_{\max}}$$

![Spannungsverlauf im Rechteckquerschnitt](img/tm/biegespannung.svg)

Vorausgesetzt sind kleine Verformungen, elastisches Material und Querschnitte, die eben bleiben. Für schlanke Balken stimmt das gut.

## Flächenträgheitsmoment

$$I=\int z^2\,dA$$

Es misst, wie weit die Fläche von der neutralen Faser entfernt liegt. Der Abstand zählt quadratisch.

| Querschnitt | $I$ | $W$ |
|---|---|---|
| Rechteck, Breite $b$, Höhe $h$ | $\frac{bh^3}{12}$ | $\frac{bh^2}6$ |
| Kreis, Durchmesser $d$ | $\frac{\pi d^4}{64}$ | $\frac{\pi d^3}{32}$ |
| Rohr | $\frac{\pi(D^4-d^4)}{64}$ | $\frac{\pi(D^4-d^4)}{32D}$ |

Für zusammengesetzte Querschnitte gilt Steiner: $I=\sum\left(I_i+a_i^2A_i\right)$ mit $a_i$ als Abstand vom Gesamtschwerpunkt.

> [!beispiel] Brett hochkant oder flach
> 20 cm × 5 cm. Hochkant: $W=\frac{5\cdot20^2}6=333\,\text{cm}^3$, flach $\frac{20\cdot5^2}6=83\,\text{cm}^3$. Viermal so tragfähig und 16-mal so steif, bei gleichem Material.

> [!beispiel] Hält der Holzbalken?
> 4 m Spannweite, 3 kN/m, Querschnitt 10 × 20 cm: $M=\frac{q\ell^2}8=6$ kNm, $W=667\,\text{cm}^3$, $\sigma=9$ MPa. Bauholz erlaubt rechnerisch rund 14 MPa.

## Durchbiegung

$$E\,I\,w''=-M$$

Zweimal integrieren, die Konstanten folgen aus den Lagern.

| Fall | größte Durchbiegung |
|---|---|
| Kragarm, Kraft am Ende | $\frac{F\ell^3}{3EI}$ |
| zwei Stützen, Kraft in der Mitte | $\frac{F\ell^3}{48EI}$ |
| zwei Stützen, Streckenlast | $\frac{5q\ell^4}{384EI}$ |

> [!achtung] Fest genug heißt nicht steif genug
> Die Spannung hängt von $W$ ab, die Durchbiegung von $E\,I$ und stark von der Länge. Bei langen Decken bestimmt oft die Durchbiegung die Balkenhöhe, nicht die Festigkeit.

**Knicken:** Schlanke Druckstäbe weichen seitlich aus, lange bevor das Material versagt: $F_K=\frac{\pi^2EI}{s^2}$ mit der Knicklänge $s$ (Euler). Beidseitig gelenkig ist $s=\ell$, einseitig eingespannt mit freiem Ende $s=2\ell$.
