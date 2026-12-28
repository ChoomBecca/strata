# Komplexe Zahlen

## Worum es geht

Die Gleichung $x^2=-1$ hat keine reelle Lösung. Statt aufzugeben, erweitert man den Zahlenbereich: Zur waagerechten Zahlengeraden kommt eine senkrechte Achse mit der Einheit $i$ dazu. Eine komplexe Zahl ist damit ein Punkt in der Ebene, und man kann ihn auf zwei Arten beschreiben:

- mit Koordinaten: $z=x+iy$. Gut zum Addieren und Subtrahieren.
- mit Abstand und Winkel: $z=re^{i\varphi}$. Gut zum Multiplizieren, Dividieren, Potenzieren und Wurzelziehen.

> [!merke] Kernidee
> Entscheidend ist fast immer, zuerst die passende Form zu wählen. Multiplizieren heißt geometrisch: Längen multiplizieren, Winkel addieren.

## Definition und algebraische Form

Die Menge der komplexen Zahlen $\mathbb{C}$ erweitert die reellen Zahlen $\mathbb{R}$ um die imaginäre Einheit $i$, für die gilt:

$$i^2 = -1$$

Eine komplexe Zahl $z \in \mathbb{C}$ wird in der algebraischen Form geschrieben als:

$$z = x + iy$$

Hierbei ist $x = \text{Re}(z)$ der Realteil und $y = \text{Im}(z)$ der Imaginärteil.

![Komplexe Zahl in der Ebene](img/mathe/zahlenebene.svg)

- Zahlenebene: $x + iy \leftrightarrow (x, y) \in \mathbb{R}^2$, $1 \leftrightarrow (1,0)$, $i \leftrightarrow (0,1)$. Reelle Zahlen: $y = 0$, also $\mathbb{R} \subset \mathbb{C}$.
- Warum $i^2 = -1$? $i^2 = +1$ ergäbe $i = \pm 1$ (keine neue Einheit). Bei $i^2 = -1$ ist $i$ nicht reell (Quadrate reeller Zahlen sind $\ge 0$) und löst $x^2 = -1$ (ebenso $-i$).
- Potenzen von $i$ (Periode 4):

$$i^1 = i,\quad i^2 = -1,\quad i^3 = -i,\quad i^4 = 1 \quad\Rightarrow\quad i^n = i^{\,n \bmod 4}$$

## Filter-Eigenschaften (Extrahieren von Real- und Imaginärteil)

$$\text{Re}(z) = \frac{1}{2}(z + \bar{z}) \qquad \text{Im}(z) = \frac{1}{2i}(z - \bar{z})$$

## Grundrechenarten

- Addition und Subtraktion erfolgen komponentenweise (Vektoraddition, Parallelogramm):

    $$z_1 \pm z_2 = (x_1 \pm x_2) + i(y_1 \pm y_2)$$
- Multiplikation durch Ausmultiplizieren mit $i^2 = -1$:

    $$z_1 \cdot z_2 = (x_1 x_2 - y_1 y_2) + i(x_1 y_2 + x_2 y_1)$$

## Konjugation und Betrag

- Konjugiert komplexe Zahl (Spiegelung an der reellen Achse): $\bar{z} = x - iy$
- Betrag (Abstand zum Ursprung): $|z| = \sqrt{x^2 + y^2} = \sqrt{z \bar{z}}$

**Rechenregeln:**

1. $\bar{\bar{z}} = z$
2. $\overline{z_1 + z_2} = \bar{z}_1 + \bar{z}_2$
3. $\overline{z_1 z_2} = \bar{z}_1 \, \bar{z}_2$
4. $z \in \mathbb{R} \iff z = \bar{z}$
5. $z\bar{z} = |z|^2$
6. $|z_1 z_2| = |z_1|\,|z_2|$
7. $|z_1 + z_2| \le |z_1| + |z_2|$ (Dreiecksungleichung)

## Division

Mit dem Konjugierten des Nenners erweitern:

$$\frac{z_1}{z_2} = \frac{z_1 \bar{z}_2}{z_2 \bar{z}_2} = \frac{z_1 \bar{z}_2}{|z_2|^2} \qquad \text{speziell:} \quad \frac{1}{z} = \frac{\bar{z}}{|z|^2}, \quad \frac{1}{i} = -i$$

> [!beispiel] $\frac{2+i}{1-3i}$
> Erweitern mit $1+3i$: $\frac{(2+i)(1+3i)}{1+9}=\frac{2+6i+i-3}{10}=-0{,}1+0{,}7i$.

## Trigonometrische Form (Polarkoordinaten)

$$z = r (\cos\varphi + i \sin\varphi), \qquad x = r\cos\varphi, \quad y = r\sin\varphi, \quad r = |z|$$

Winkelbestimmung über $\tan\varphi = \frac{y}{x}$ (Bogenmaß; $\arctan$ liefert nur Werte in $(-\frac{\pi}{2}, \frac{\pi}{2})$, daher entscheidet der Quadrant):

|Quadrant|Vorzeichen|Argument φ|
|---|---|---|
|I. Quadrant|$x > 0, y > 0$|$\arctan\left(\frac{y}{x}\right)$|
|II. Quadrant|$x < 0, y > 0$|$\arctan\left(\frac{y}{x}\right) + \pi$|
|III. Quadrant|$x < 0, y < 0$|$\arctan\left(\frac{y}{x}\right) + \pi$|
|IV. Quadrant|$x > 0, y < 0$|$\arctan\left(\frac{y}{x}\right) + 2\pi$|

- Auf den Achsen: $\varphi = 0$ (pos. reell), $\frac{\pi}{2}$ (pos. imaginär), $\pi$ (neg. reell), $\frac{3\pi}{2}$ (neg. imaginär); für $z = 0$ ist $\varphi$ beliebig.
- Alternative über Kosinus: $y \ge 0: \ \varphi = \arccos\frac{x}{r}$, $\quad y < 0: \ \varphi = 2\pi - \arccos\frac{x}{r}$
- Vorgehen: 1. Skizze/Quadrant bestimmen, 2. Winkel grob schätzen, 3. erst dann rechnen.
- Winkelbereich: Mathematik $\varphi \in [0, 2\pi)$, Technik (DIN) $\varphi \in (-\pi, \pi]$. Beispiel $3 - 3i$: $\frac{7\pi}{4}$ bzw. $-\frac{\pi}{4}$ (gleiche Zahl).

**Wichtige Werte:**

|$\varphi$|$0$|$\frac{\pi}{6}$|$\frac{\pi}{4}$|$\frac{\pi}{3}$|$\frac{\pi}{2}$|$\pi$|$\frac{3\pi}{2}$|
|---|---|---|---|---|---|---|---|
|$\cos\varphi$|$1$|$\frac{\sqrt3}{2}$|$\frac{\sqrt2}{2}$|$\frac12$|$0$|$-1$|$0$|
|$\sin\varphi$|$0$|$\frac12$|$\frac{\sqrt2}{2}$|$\frac{\sqrt3}{2}$|$1$|$0$|$-1$|

**Multiplikation/Division trigonometrisch:** Beträge multiplizieren (dividieren), Winkel addieren (subtrahieren). Beweis über Additionstheoreme:

$$\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta, \qquad \sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$$

Geometrisch: Multiplikation mit $z_2$ = Drehstreckung (Drehung um $\varphi_2$, Streckung um $r_2$).

## Exponentielle Form (Eulersche Formel)

$$e^{i\varphi} = \cos\varphi + i\sin\varphi \qquad\Rightarrow\qquad z = r e^{i\varphi}$$

- $|e^{i\varphi}| = 1$, $2\pi$-periodisch
- $e^{i\pi} = -1$, $\ e^{i\pi/2} = i$, $\ e^{2\pi i k} = 1 \ (k \in \mathbb{Z})$
- Begründung: Die Potenzreihe $e^{ix} = \sum \frac{(ix)^k}{k!}$ zerfällt in die Reihen von $\cos x$ (gerade Potenzen) und $i\sin x$ (ungerade).
- $\cos x = \text{Re}(e^{ix})$, $\ \sin x = \text{Im}(e^{ix})$
- Multiplikation: $z_1 z_2 = r_1 r_2 e^{i(\varphi_1 + \varphi_2)}$
- Division: $\frac{z_1}{z_2} = \frac{r_1}{r_2} e^{i(\varphi_1 - \varphi_2)}$
- Ausblick: $\frac{d}{dt}e^{i\omega t} = i\omega\, e^{i\omega t}$ (Ableiten = Drehung um $90^\circ$ + Streckung)

**Warum gerade $e$?** Leitet man $\cos\varphi+i\sin\varphi$ nach $\varphi$ ab, kommt $i$ mal dieselbe Funktion heraus. Diese Eigenschaft, Ableitung gleich Vielfaches der Funktion, haben nur Exponentialfunktionen, und der Startwert bei $\varphi=0$ ist 1.

## Gleichheit komplexer Zahlen

- Algebraisch: $x_1 + iy_1 = x_2 + iy_2 \iff x_1 = x_2 \text{ und } y_1 = y_2$ (Koeffizientenvergleich → zwei reelle Gleichungen)
- Trigonometrisch/Exponentiell: $r_1 = r_2 \text{ und } \varphi_2 = \varphi_1 + 2k\pi \quad (k \in \mathbb{Z})$

## Potenzen und Einheitswurzeln

- Potenzen: $z^n = r^n e^{in\varphi} = r^n (\cos(n\varphi) + i \sin(n\varphi))$
- Formel von Moivre ($r = 1$): $(\cos\varphi + i\sin\varphi)^n = \cos(n\varphi) + i\sin(n\varphi)$
    - Für $n = 2$: $\cos 2\varphi = \cos^2\varphi - \sin^2\varphi$, $\ \sin 2\varphi = 2\sin\varphi\cos\varphi$
- Einheitswurzeln ($z^n = 1$): Ansatz $r^n e^{in\varphi} = 1 \Rightarrow r = 1,\ n\varphi = 2k\pi$:

    $$z_k = e^{i\frac{2k\pi}{n}} \quad (k = 0, \dots, n-1)$$

    Regelmäßiges $n$-Eck auf dem Einheitskreis mit Ecke $z_0 = 1$; wegen $z_{k+n} = z_k$ keine weiteren. Beispiele: $n=2$: $\pm1$; $n=4$: $1, i, -1, -i$; $n=3$: $1, -\frac12 \pm \frac{\sqrt3}{2}i$.

![Die fünften Einheitswurzeln](img/mathe/einheitswurzeln.svg)

> [!beispiel] Doppelwinkel ohne Formelsammlung
> $(\cos\varphi+i\sin\varphi)^3$ ausmultiplizieren und mit Moivre vergleichen: Der Realteil liefert $\cos3\varphi=\cos^3\varphi-3\cos\varphi\sin^2\varphi=4\cos^3\varphi-3\cos\varphi$.

## Wurzeln aus beliebigen komplexen Zahlen

$z^n = A$ mit $A = R e^{i\Phi} \neq 0$ hat genau $n$ Lösungen:

$$z_k = \sqrt[n]{R}\, e^{i\frac{\Phi + 2k\pi}{n}} \quad (k = 0, \dots, n-1)$$

1. $A$ in Polarform bringen, 2. $\sqrt[n]{R}$ berechnen, 3. Winkel $\frac{\Phi + 2k\pi}{n}$.
- $z_k = z_0\, e^{i\frac{2k\pi}{n}}$: regelmäßiges $n$-Eck mit Radius $\sqrt[n]{R}$, gedreht um $\frac{\Phi}{n}$.
- Beispiel: $z^3 = -8 = 8e^{i\pi}$: $z_0 = 1 + i\sqrt3$, $z_1 = -2$, $z_2 = 1 - i\sqrt3$.

## Quadratische Gleichungen ($p, q \in \mathbb{C}$)

$z^2 + pz + q = 0$. Quadratische Ergänzung: $\left(z + \frac{p}{2}\right)^2 = \frac{p^2}{4} - q$.

1. Diskriminante $D = \frac{p^2}{4} - q$, Substitution $w = z + \frac{p}{2}$ → $w^2 = D$
2. $D = R e^{i\Phi}$: $\ w_{0,1} = \sqrt{R}\, e^{i\frac{\Phi + 2k\pi}{2}}$ (für $k=0,1$; es gilt $w_1 = -w_0$)
3. Rücksubstitution: $z_{1,2} = -\frac{p}{2} + w_{0,1}$

- $D = 0$: doppelte Lösung $z = -\frac{p}{2}$.
- Reelle Koeffizienten, $D < 0$: $z = -\frac{p}{2} \pm i\sqrt{|D|}$ (konjugiert komplexes Paar). Beispiel $z^2 + 2z + 5 = 0$: $z = -1 \pm 2i$.

## Fundamentalsatz der Algebra

Jedes komplexe Polynom vom Grad $n \ge 1$ hat genau $n$ Nullstellen (mit Vielfachheit):

$$p(z) = a_n (z - z_1)(z - z_2) \cdots (z - z_n)$$

Beispiel: $z^2 + 2z + 2 = (z + 1 - i)(z + 1 + i)$; $\ z^3 - 1 = (z-1)(z - z_1)(z - z_2)$ mit den 3. Einheitswurzeln.

## Mengen in der Gaußschen Zahlenebene

Eine Bedingung an $z$ beschreibt eine Menge von Punkten. Der Schlüssel ist der Betrag: $|z-z_0|$ **ist der Abstand von $z$ zum Punkt $z_0$.** Damit liest man viele Mengen ab, ohne zu rechnen.

![Sechs Grundformen, gestrichelter Rand gehört nicht dazu](img/mathe/mengen-grundformen.svg)

- $|z-z_0|=r$: nur die Kreislinie. $\le$ Scheibe mit Rand, $<$ ohne Rand, $>$ alles außerhalb.
- $|z-z_1|=|z-z_2|$: gleich weit von beiden Punkten entfernt, also die Mittelsenkrechte. Mit $<$ die Halbebene auf der Seite von $z_1$.
- $\le,\ge,=$: Rand durchgezogen. $<,>$: Rand gestrichelt.

> [!achtung] Vorzeichen des Mittelpunkts
> In der Klammer steht immer $z$ minus Mittelpunkt. $|z+2-i|=|z-(-2+i)|$ hat die Mitte $-2+i$, nicht $2-i$.

### Vorgehen

1. Steht nur ein Abstand da? Mittelpunkt und Radius ablesen, fertig.
2. Sonst $z=x+iy$ einsetzen und nach $x$ und $y$ vereinfachen.
3. Zuerst den Rand zeichnen, also $=$ statt $<$ oder $\le$.
4. Einen Testpunkt einsetzen, der nicht auf dem Rand liegt, oft $z=0$. Stimmt die Bedingung, gehört seine Seite dazu.
5. Bei „und“ jede Menge einzeln zeichnen, das Ergebnis ist die Überlappung.

| Ausdruck | mit $z=x+iy$ |
|---|---|
| $\lvert z\rvert^2$ | $x^2+y^2$ |
| $\text{Re}(z^2)$ | $x^2-y^2$ |
| $\text{Im}(z^2)$ | $2xy$ |
| $\text{Re}(iz)$ | $-y$ |
| $\text{Im}(iz)$ | $x$ |
| $\lvert\bar z-z_0\rvert$ | $\lvert z-\bar z_0\rvert$, Mittelpunkt an der reellen Achse gespiegelt |

Bei Beträgen wie $|x|$ oder $|y|$ zwei Fälle unterscheiden: Für $x\ge0$ ist $|x|=x$, für $x<0$ ist $|x|=-x$. Die Menge ist dann oft symmetrisch, und eine Hälfte genügt.

![Die drei folgenden Beispiele](img/mathe/mengen-beispiele.svg)

> [!beispiel] $|\bar z-1{,}5-2i|\le1$
> Der Mittelpunkt wäre $1{,}5+2i$, durch $\bar z$ wird er gespiegelt: Scheibe um $1{,}5-2i$ mit Radius 1, Rand dabei.

> [!beispiel] $|z|^2-\text{Re}(z^2)\le2$ und $|z|\le2$
> Links: $x^2+y^2-(x^2-y^2)=2y^2\le2$, also $|y|\le1$. Das ist ein waagerechter Streifen, davon bleibt der Teil in der Scheibe mit Radius 2.

> [!beispiel] $\text{Re}(z)+|\text{Im}(z)|<2$ und $\text{Im}(iz)>0$
> Erste Bedingung: $x<2-|y|$, ein nach links offener Keil mit Spitze bei 2. Zweite: $x>0$, die rechte Halbebene. Es bleibt das Dreieck mit den Ecken $2$, $2i$, $-2i$, ohne Rand. Test mit $z=1$: $1<2$ und $1>0$, passt.

## Typische Fehler

- Quadrant vergessen: $z = -1 - i$: nicht $\frac{\pi}{4}$, sondern $\frac{\pi}{4} + \pi = \frac{5\pi}{4}$.
- Taschenrechner: `RAD`, nicht `DEG` ($\cos\pi = -1$, nicht $0{,}9985$).
- Lösungen vergessen: $z^2 = -4$ hat zwei Lösungen $\pm 2i$; $z^n = A$ hat immer $n$.
- Betrag: $|3 + 4i| = \sqrt{9+16} = 5$, nicht $7$.
- Wurzelgesetze: $\sqrt{a}\sqrt{b} = \sqrt{ab}$ nur für $a, b \ge 0$; $i \cdot i = -1$, nicht $\sqrt{(-1)(-1)} = 1$.

## Anwendungen

- Elektrotechnik: Wechselstrom, Wirk-/Blindgrößen, Zeigerdiagramme.
- Schwingungen: $u(t) = \text{Re}(\hat{U}e^{i\omega t})$.
- Geometrie & Signale: Drehungen, Fourier-Reihen/-Transformation.

## Durchgerechnet

> [!beispiel] Alle Lösungen von $z^2=-2+2\sqrt3\,i$
> 1. Polarform: $R=\sqrt{4+12}=4$. Die Zahl liegt im II. Quadranten, also $\Phi=\pi-\arctan\sqrt3=\frac{2\pi}{3}$.
>
> 2. Wurzeln: $z_k=\sqrt4\,e^{i\frac{2\pi/3+2k\pi}{2}}$, also Winkel $\frac{\pi}{3}$ und $\frac{4\pi}{3}$.
>
> 3. Kartesisch: $z_0=2\left(\tfrac12+\tfrac{\sqrt3}{2}i\right)=1+\sqrt3\,i$ und $z_1=-1-\sqrt3\,i$.
>
> Probe: $(1+\sqrt3 i)^2=1+2\sqrt3i-3=-2+2\sqrt3i$.

> [!beispiel] $(\sqrt3+i)^4$ mit Moivre
> $r=2$, $\varphi=\frac{\pi}{6}$. Also $2^4e^{i\frac{4\pi}{6}}=16\left(-\tfrac12+\tfrac{\sqrt3}{2}i\right)=-8+8\sqrt3\,i$. Ausmultiplizieren mit dem Binomischen Satz dauert deutlich länger.

# Funktionen, Grenzwerte und Stetigkeit

## Worum es geht

Ein **Grenzwert** beantwortet die Frage: Welchem Wert nähert sich $f(x)$, wenn $x$ gegen $a$ geht? Was genau in $a$ passiert, ist dabei egal. Erst die **Stetigkeit** verlangt, dass dieser Wert auch tatsächlich angenommen wird, anschaulich: Der Graph lässt sich ohne Absetzen zeichnen.

> [!merke] So liest man die $\varepsilon$-$\delta$-Definition
> Jemand gibt eine Toleranz $\varepsilon$ für den Funktionswert vor. Du musst dazu eine Toleranz $\delta$ für $x$ liefern, die garantiert ausreicht. Schaffst du das für jedes noch so kleine $\varepsilon$, dann existiert der Grenzwert.

## Grundbegriffe

Eine Funktion $f$ ordnet jedem $x \in D_f \subseteq \mathbb{R}$ genau ein $y = f(x)$ zu.
- Bild/Wertebereich: $f(D_f) = \{y : \exists x \in D_f \text{ mit } f(x) = y\}$
- Graph: $G_f = \{(x, f(x)) : x \in D_f\}$
- Definitionsbereich bestimmen: Nenner $\neq 0$, Radikand $\ge 0$, Logarithmusargument $> 0$.

## Eigenschaften

- Injektiv: $x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$ (waagerechte Gerade schneidet höchstens einmal)
- Surjektiv: Jedes $y \in W_f$ hat mindestens ein Urbild.
- Bijektiv: injektiv und surjektiv.
- Monotonie: $x_1 < x_2 \implies f(x_1) \le f(x_2)$ (wachsend) bzw. $\ge$ (fallend); streng mit $<$/$>$. Streng monoton $\Rightarrow$ injektiv.
- Gerade: $f(-x) = f(x)$; ungerade: $f(-x) = -f(x)$.
    - gerade·gerade = gerade, ungerade·ungerade = gerade, gerade·ungerade = ungerade (z. B. $x\sin x$ gerade).
- Beschränkt: $|f(x)| \le K$ für alle $x \in D_f$.
- Periodisch: $f(x + T) = f(x)$. $\sin(\omega x)$ hat Periode $\frac{2\pi}{\omega}$.

**Verschieben und strecken:** $f(x-a)$ verschiebt nach rechts, $f(x)+b$ nach oben, $c\,f(x)$ streckt in $y$, $f(cx)$ staucht in $x$. Alles im Argument wirkt also umgekehrt, als man zuerst denkt: $f(x-2)$ erreicht den alten Wert erst zwei Einheiten später.

## Umkehrfunktion

Existiert genau dann, wenn $f$ bijektiv ist: $y = f(x) \iff x = f^{-1}(y)$.
Bestimmung: nach $x$ auflösen, $x$ und $y$ vertauschen (Spiegelung an $y = x$). $D_{f^{-1}} = W_f$, $W_{f^{-1}} = D_f$.

![Umkehrfunktion: Spiegelung an y = x](img/mathe/umkehrfunktion.svg)

Beispiel: $f(x) = \frac{2x+1}{x-3} \Rightarrow f^{-1}(x) = \frac{3x+1}{x-2}$.

Ist $f$ nicht injektiv, schränkt man den Definitionsbereich ein, bis es passt. Genau so entstehen $\sqrt x$ und die Arcusfunktionen. $f^{-1}(x)$ ist nicht $\frac1{f(x)}$.

## Potenz- und Wurzelfunktionen

- $x^{2n}$: $D = \mathbb{R}$, $W = [0, \infty)$, gerade, nicht injektiv.
- $x^{2n-1}$: $D = W = \mathbb{R}$, ungerade, streng monoton wachsend, injektiv.
- Reelle Wurzel $\sqrt[n]{a}$: nur für $a \ge 0$, Ergebnis $\ge 0$. Umkehrfunktion von $x^n$ auf $[0, \infty)$.
    - Grund: Mit $\sqrt[3]{-8} = -2$ wäre $-2 = (-8)^{2/6} = \sqrt[6]{64} = 2$ (Widerspruch).
    - $x^2$ auf $(-\infty, 0]$ hat die Umkehrfunktion $-\sqrt{x}$.
    - $\sqrt{x^2} = |x|$, z. B. $\sqrt{(-3)^2} = 3$.
- In $\mathbb{C}$ hat jede Zahl $\neq 0$ genau $n$ verschiedene $n$-te Wurzeln.

## Trigonometrische Funktionen

- $(\cos x, \sin x)$ = Punkt auf dem Einheitskreis; $D = \mathbb{R}$, $W = [-1, 1]$, $2\pi$-periodisch.
- $\sin^2 x + \cos^2 x = 1$; $\ \sin(-x) = -\sin x$ (ungerade); $\ \cos(-x) = \cos x$ (gerade); $\ \sin(x + \frac{\pi}{2}) = \cos x$
- $\tan x = \frac{\sin x}{\cos x}$ ($x \neq \frac{\pi}{2} + k\pi$), $\ \cot x = \frac{\cos x}{\sin x}$ ($x \neq k\pi$): beide $\pi$-periodisch und ungerade.

![Sinus und Kosinus am Einheitskreis](img/mathe/einheitskreis.svg)

## Arcusfunktionen (Hauptwerte)

|Funktion|Definitionsbereich|Wertebereich|
|---|---|---|
|$y = \arcsin x$|$[-1, 1]$|$\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$|
|$y = \arccos x$|$[-1, 1]$|$[0, \pi]$|
|$y = \arctan x$|$(-\infty, \infty)$|$\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$|
|$y = \text{arccot } x$|$(-\infty, \infty)$|$(0, \pi)$|

**Achtung:** $\sin(\arcsin x) = x$ für $x \in [-1, 1]$, aber $\arcsin(\sin x) = x$ nur für $x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$.
Beispiel: $\arcsin(\sin\frac{4\pi}{3}) = \arcsin(-\frac{\sqrt3}{2}) = -\frac{\pi}{3}$.

## Grenzwerte ($\varepsilon$-$\delta$)

$\lim_{x \to a} f(x) = c$: Zu jedem $\varepsilon > 0$ gibt es ein $\delta > 0$ mit

$$|f(x) - c| < \varepsilon \quad \text{für alle } x \text{ mit } 0 < |x - a| < \delta$$

![Zu jedem ε gibt es ein δ](img/mathe/grenzwert.svg)

- $f(a)$ spielt keine Rolle; $f$ muss in $a$ nicht definiert sein.
- Ein endlicher Grenzwert ist eindeutig.
- Verneinung: Es gibt ein $\varepsilon > 0$, sodass zu jedem $\delta > 0$ ein $x$ mit $0 < |x-a| < \delta$ und $|f(x) - c| \ge \varepsilon$ existiert.
- $\delta$ finden (Beispiel): $\lim_{x\to2}(3x-1) = 5$: $|3x - 6| = 3|x-2| < \varepsilon$ für $\delta = \frac{\varepsilon}{3}$.
- Einseitig ($x \to a^\pm$): beidseitiger Grenzwert existiert $\iff$ beide einseitigen existieren und sind gleich.

## Uneigentliche Grenzwerte und Grenzwerte im Unendlichen

- $\lim_{x \to a} f(x) = +\infty$: Zu jedem $K > 0$ gibt es $\delta > 0$ mit $f(x) > K$ für $0 < |x - a| < \delta$.
- $\lim_{x \to \infty} f(x) = c$: Zu jedem $\varepsilon > 0$ gibt es $K > 0$ mit $|f(x) - c| < \varepsilon$ für alle $x > K$.
- $\pm\infty$ sind keine Zahlen. $\lim_{x\to0}\frac1x$ existiert nicht ($-\infty$ links, $+\infty$ rechts).

## Rechnen mit Unendlich

- Erlaubt ($c \in \mathbb{R}$): $c \pm \infty = \pm\infty$, $\ \infty + \infty = \infty$, $\ \infty \cdot \infty = \infty$, $\ c \cdot \infty = \infty \ (c > 0)$, $\ \frac{c}{\pm\infty} = 0$
- Unbestimmt: $\frac{0}{0},\ \frac{\infty}{\infty},\ \infty - \infty,\ 0 \cdot \infty,\ 0^0,\ 1^\infty,\ \infty^0$ → umformen.

## Rechenregeln für Grenzwerte

Aus $\lim f = L$, $\lim g = K$ ($L, K$ endlich, auch für $a = \pm\infty$):

$$\lim(f \pm g) = L \pm K, \qquad \lim(fg) = LK, \qquad \lim\frac{f}{g} = \frac{L}{K}\ (K \neq 0)$$

Die Regeln gelten nur, wenn beide Einzelgrenzwerte endlich existieren. Aus $\lim(f+g)$ darf man nicht rückwärts auf $\lim f$ schließen: $\frac1x-\frac1x\to0$, obwohl $\frac1x$ für $x\to0$ keinen Grenzwert hat.

## Techniken

1. Ausklammern und Kürzen: $\frac{x^2-9}{x-3} = x+3$; gebrochen rational für $x \to \infty$: höchste Potenz ausklammern ($\frac{4x^2 - x}{2x^2+3} \to 2$).
2. 3. binomische Formel: $\frac{\sqrt{x+1}-1}{x} = \frac{1}{\sqrt{x+1}+1} \to \frac12$; $\ \sqrt{x^2+x} - x \to \frac12$.
3. Rechenregeln.
4. Einsetzen bei stetigen Funktionen.
5. Vergleichskriterium (Einschließungssatz): $g \le f \le h$ nahe $a$, $g, h \to c$ $\Rightarrow$ $f \to c$.

## Standard-Grenzwerte

- $\lim_{x \to 0} \frac{\sin x}{x} = 1$ (Beweis: $\sin x \le x \le \tan x \Rightarrow \cos x \le \frac{\sin x}{x} \le 1$, einschließen)
- $\lim_{x \to 0} \frac{\sin(kx)}{x} = k$, $\ \lim_{x\to0}\frac{\tan(2x)}{x} = 2$
- $\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac12$, $\ \lim_{x\to0}\frac{\cos x - 1}{x} = 0$
- $\lim_{x \to 0} x \sin\frac{1}{x} = 0$ (eingeschlossen zwischen $\pm|x|$); $\sin\frac1x$ selbst hat keinen Grenzwert.
- $\lim_{x \to \infty} \frac{\sin x}{x} = 0$ (da $|\frac{\sin x}{x}| \le \frac1x$)
- $\lim_{x \to \infty} x\sin\frac1x = 1$ (Substitution $t = \frac1x$)

## Stetigkeit

$f$ ist in $x_0$ stetig, wenn

$$\lim_{x \to x_0} f(x) = f(x_0)$$

d. h. einseitige Grenzwerte existieren, sind endlich, gleich und gleich $f(x_0)$.
- $\varepsilon$-$\delta$: $|x - x_0| < \delta \Rightarrow |f(x) - f(x_0)| < \varepsilon$
- Randpunkte: nur einseitiger Grenzwert.
- Rechenregeln: $f + g$, $\alpha f$, $fg$, $\frac{f}{g}$ ($g \neq 0$) und Verkettungen stetiger Funktionen sind stetig; $\lim f(g(x)) = f(\lim g(x))$.
- Stetig auf $\mathbb{R}$: Polynome, $e^x$, $\sin$, $\cos$. $\frac1x$, $\tan x$ sind auf ihrem Definitionsbereich stetig (Polstellen gehören nicht dazu).
- Stetige Fortsetzung: Fehlt $f(x_0)$, aber $\lim_{x\to x_0} f(x) = c$ existiert, setzt man $f(x_0) = c$. Beispiel: $\frac{\sin x}{x}$ mit $f(0) = 1$.
- Stückweise Funktionen: Stetig an der Nahtstelle, wenn linker = rechter Grenzwert (= Funktionswert) → Gleichung für Parameter.
- Komplexwertig: $f = u + iv$ stetig $\iff$ $u, v$ stetig. $e^{i\omega t}$ ist stetig.

## Unstetigkeitsstellen

|Fall|Grenzwerte in a|Beispiel|
|---|---|---|
|Sprungstelle|einseitige endlich, aber verschieden|$\frac{\vert x\vert}{x}$ in $0$|
|Polstelle|mindestens ein einseitiger $= \pm\infty$|$\frac{1}{x^2}$ in $0$|
|Fehlstelle|Grenzwert existiert, $f(a)$ fehlt oder weicht ab|$\frac{x^2-9}{x-3}$ in $3$|
|Oszillation|kein (auch kein einseitiger) Grenzwert|$\sin\frac1x$ in $0$|

![Vier Arten von Unstetigkeit](img/mathe/unstetigkeit.svg)

## Stetige Funktionen auf $[a, b]$

1. Schrankensatz: $|f(x)| \le K$.
2. Maximum und Minimum werden angenommen (auch im Inneren, nicht nur am Rand).
3. Zwischenwertsatz: Jeder Wert zwischen Min und Max wird angenommen.
4. Nullstellensatz: $f(a)f(b) < 0 \Rightarrow$ Nullstelle in $(a, b)$.
    - Jedes reelle Polynom ungeraden Grades hat mindestens eine reelle Nullstelle ($\pm\infty$ an den Enden). $x^2+1$ nicht.
    - Vorzeichenwechsel ist hinreichend, nicht notwendig ($x^2 - 1$ auf $[-2,2]$).
5. Fixpunktsatz: $f: [a, b] \to [a, b]$ stetig $\Rightarrow$ $\exists \bar{x}: f(\bar{x}) = \bar{x}$.
    - Beweis: $g(x) = f(x) - x$, $g(a) \ge 0$, $g(b) \le 0$, Nullstellensatz.
    - Allgemeiner Trick: Differenz bilden, Nullstellensatz anwenden (z. B. Gleichung $\cos x = x$).

**Voraussetzungen nötig (Gegenbeispiele):** $\frac1x$ auf $(0, 1]$ unbeschränkt; $x$ auf $(0,1)$ ohne Max/Min (offenes Intervall); Sprungfunktion verletzt den Zwischenwertsatz; $x+1$ auf $[0,1]$ hat keinen Fixpunkt (bildet nicht in $[0,1]$ ab).

Zwischenwert-/Nullstellensatz gelten nur für reellwertige Funktionen (Anordnung von $\mathbb{R}$).

## Intervallhalbierung (Bisektion)

$f$ stetig, $f(a)f(b) < 0$. Mittelpunkt $m = \frac{a+b}{2}$; behalte die Hälfte mit Vorzeichenwechsel.
- Intervalllänge nach $n$ Schritten: $\frac{b-a}{2^n}$
- Für Genauigkeit $< \varepsilon$: $2^n > \frac{b-a}{\varepsilon}$, z. B. $[0,1]$, $10^{-3}$: $n = 10$ ($2^{10} = 1024$).

## Typische Fehler

1. $\frac{0}{0} = 1$ → unbestimmt, umformen.
2. $\lim_{x\to0}\frac1x = \infty$ → existiert nicht (einseitig $\pm\infty$).
3. Grenzwert existiert $\Rightarrow$ stetig → $f(x_0)$ muss zusätzlich existieren und gleich sein.
4. Umkehrfunktion von $x^2$ ist $\sqrt{x}$ → nur auf $[0, \infty)$.
5. $\lim_{x\to\infty}\frac{\sin x}{x} = 1$ → $= 0$; der Wert 1 gilt nur für $x \to 0$.
6. $f(a)f(b) > 0 \Rightarrow$ keine Nullstelle → falsch.

## Durchgerechnet

> [!beispiel] Grenzwerte klassifizieren
> - $\displaystyle\lim_{x\to2}\frac{x^2+x-6}{x^2+2x-8}$ ist $\frac00$. Faktorisieren: $\frac{(x-2)(x+3)}{(x-2)(x+4)}\to\frac56$. Hebbare Lücke.
>
> - Mit $(x^2+2x-8)^2$ im Nenner bleibt $\frac{x+3}{(x-2)(x+4)^2}$ übrig. Der Nenner geht gegen 0, der Zähler nicht: Polstelle mit Vorzeichenwechsel, links $-\infty$, rechts $+\infty$.
>
> - $\displaystyle\lim_{x\to-1}\left(\frac{3}{x^3+1}-\frac1{x+1}\right)$ ist $\infty-\infty$. Hauptnenner $x^3+1=(x+1)(x^2-x+1)$: $\frac{3-(x^2-x+1)}{x^3+1}=\frac{-(x-2)(x+1)}{(x+1)(x^2-x+1)}\to\frac{3}{3}=1$.

> [!beispiel] Warum hat $2^x=4x$ genau eine Lösung in $(0,1)$?
> Mindestens eine: $g(x)=2^x-4x$ ist stetig, $g(0)=1>0$, $g(1)=-2<0$. Nach dem Nullstellensatz gibt es eine Nullstelle.
>
> Höchstens eine: $g'(x)=2^x\ln2-4<0$ auf $[0,1]$, denn $2\ln 2\approx1{,}39<4$. $g$ fällt also streng und trifft die Null nur einmal.

# Differentialrechnung

## Worum es geht

Die Ableitung misst die momentane Änderungsrate. Man startet mit der Steigung einer Sekante durch zwei Punkte und schiebt den zweiten Punkt an den ersten heran. Die Sekante dreht sich dabei in die Tangente. Aus dem Weg wird so die Geschwindigkeit, aus der Ladung die Stromstärke.

> [!merke] Welche Regel wann?
> Produkt zweier Funktionen: Produktregel. Bruch: Quotientenregel. „Funktion in Funktion“: Kettenregel. Variable in Basis und Exponent: erst logarithmieren.

## Ableitung und Tangente

$$f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}$$

![Aus Sekanten wird die Tangente](img/mathe/tangente.svg)

- Differenzenquotient = Sekantensteigung (mittlere Änderungsrate); Grenzwert = Tangentensteigung (lokale Änderungsrate).
- Schreibweise $f'(x_0) = \frac{df}{dx}(x_0)$; einseitige Ableitungen $f'(x_0^+)$, $f'(x_0^-)$.
- Tangente: $y = f(x_0) + f'(x_0)(x - x_0)$
- Normale (senkrecht zur Tangente, Steigungsprodukt $-1$):

    $$y = f(x_0) - \frac{1}{f'(x_0)}(x - x_0) \quad (f'(x_0) \neq 0)$$
- Waagerechte Tangente: $f'(x) = 0$. Parallel zu $y = mx + b$: $f'(x) = m$.

## Differenzierbarkeit und Stetigkeit

- Differenzierbar $\Rightarrow$ stetig. Umkehrung falsch: $|x|$ hat in $0$ einen Knick ($f'(0^-) = -1 \neq 1 = f'(0^+)$).
- Unstetig $\Rightarrow$ nicht differenzierbar.
- Stückweise Funktion an Nahtstelle $x_0$ differenzierbar: (1) stetig (Funktionswerte gleich) und (2) einseitige Ableitungen gleich. Beispiel: $x^2$ ($x \le 2$), $ax + b$ ($x > 2$): $4 = 2a + b$, $4 = a$ $\Rightarrow$ $a = 4, b = -4$.

## Differentiationsregeln

- Summen-/Faktorregel: $(f \pm g)' = f' \pm g'$, $(cf)' = cf'$
- Produktregel: $(fg)' = f'g + fg'$
- Quotientenregel: $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$; speziell $\left(\frac{1}{g}\right)' = -\frac{g'}{g^2}$
- Kettenregel: $(f(g(x)))' = f'(g(x)) \cdot g'(x)$ („äußere mal innere“), Leibniz: $\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$
    - Mehrfach verkettet: von außen nach innen, jede Schicht liefert einen Faktor:

    $$\left(\sin^3(x^2+1)\right)' = 3\sin^2(x^2+1)\cdot\cos(x^2+1)\cdot 2x$$
- Umkehrfunktion: $f$ stetig differenzierbar, $f' \neq 0$ $\Rightarrow$ $f$ streng monoton, umkehrbar, und

    $$(f^{-1})'(y) = \frac{1}{f'(f^{-1}(y))}$$

    (Herleitung: $f(f^{-1}(y)) = y$ ableiten.) Beispiel: $f(x) = x^3 + x$, $f(2) = 10 \Rightarrow (f^{-1})'(10) = \frac{1}{f'(2)} = \frac{1}{13}$.
- Logarithmische Ableitung: $f' = f \cdot (\ln|f|)'$. Für $f(x)^{g(x)}$ und Produkte/Quotienten vieler Faktoren.

    $$(x^x)' = x^x(1 + \ln x), \qquad \left(x^{\cos x}\right)' = x^{\cos x}\left(\frac{\cos x}{x} - \sin x\ln x\right)$$

**Woher die Produktregel kommt:** Ein Rechteck mit den Seiten $f$ und $g$ wächst um zwei Streifen, $f'\,g\,dx$ und $f\,g'\,dx$. Die kleine Ecke $f'g'\,dx^2$ verschwindet im Grenzwert.

## Höhere Ableitungen

$f'' = (f')'$, $f^{(n)} = (f^{(n-1)})'$, auch $\frac{d^n f}{dx^n}$.
- $(\sin x)^{(n)}$ ist 4-periodisch: $\sin, \cos, -\sin, -\cos$ → $(\sin x)^{(100)} = \sin x$.
- Polynom vom Grad $m$: $f^{(n)} = 0$ für $n > m$.
- Differenzierbar $\not\Rightarrow$ zweimal differenzierbar: $x|x|$ hat $f' = 2|x|$ (Knick in 0).

In der Physik ist $f''$ die Beschleunigung, in der Geometrie die Krümmung des Graphen.

## Ableitungen der Grundfunktionen

|$f(x)$|$f'(x)$|
|---|---|
|$c$|$0$|
|$x^\alpha$ ($\alpha \in \mathbb{Q}$)|$\alpha x^{\alpha - 1}$|
|$\frac{1}{x^n}$|$-\frac{n}{x^{n+1}}$|
|$\sqrt{x}$|$\frac{1}{2\sqrt{x}}$|
|$\sqrt[n]{x}$|$\frac1n x^{\frac1n - 1}$|
|$\sin x$|$\cos x$|
|$\cos x$|$-\sin x$|
|$\tan x$|$\frac{1}{\cos^2 x} = 1 + \tan^2 x$|
|$\cot x$|$-\frac{1}{\sin^2 x}$|
|$\arcsin x$|$\frac{1}{\sqrt{1 - x^2}}$ ($\vert x\vert < 1$)|
|$\arccos x$|$-\frac{1}{\sqrt{1 - x^2}}$ ($\vert x\vert < 1$)|
|$\arctan x$|$\frac{1}{1 + x^2}$|
|$\text{arccot } x$|$-\frac{1}{1 + x^2}$|
|$e^x$|$e^x$|
|$a^x$|$a^x \ln a$ (da $a^x = e^{x\ln a}$)|
|$\ln x$|$\frac{1}{x}$|
|$\ln\vert x\vert$|$\frac1x$|
|$\log_a x$|$\frac{1}{x\ln a}$|

**Mit Kettenregel:** $(e^{g})' = g' e^{g}$, $\ (\ln g)' = \frac{g'}{g}$.

**Log-/Exp-Regeln:** $e^{x+y} = e^x e^y$, $e^x > 0$, $e^0 = 1$; $\ \ln(xy) = \ln x + \ln y$, $\ln\frac{x}{y} = \ln x - \ln y$, $\ln x^r = r\ln x$, $\log_a x = \frac{\ln x}{\ln a}$.

## Komplexwertige Funktionen (reelle Variable)

- $f = u + iv$ differenzierbar $\iff$ $u, v$ differenzierbar; $f' = u' + iv'$. Alle Regeln gelten.
- $(e^{i\omega t})' = i\omega e^{i\omega t}$; allgemein $(e^{\lambda t})' = \lambda e^{\lambda t}$ für $\lambda \in \mathbb{C}$.
    - Beispiel: $\text{Re}\left(e^{(-1+2i)t}\right) = e^{-t}\cos 2t \Rightarrow (e^{-t}\cos 2t)' = e^{-t}(-\cos 2t - 2\sin 2t)$.
- Elektrotechnik: Ableiten = Multiplikation mit $i\omega$: Spule $u = L\frac{di}{dt} \to \hat{U} = i\omega L \hat{I}$.

## Komplexe Differenzierbarkeit (Ausblick)

$f'(z_0) = \lim_{h\to0}\frac{f(z_0+h) - f(z_0)}{h}$ mit $h \in \mathbb{C}$: Grenzwert muss aus jeder Richtung gleich sein.
- Holomorph: auf offener Menge überall komplex differenzierbar; ganz: auf ganz $\mathbb{C}$.
- $(z^n)' = nz^{n-1}$, $(e^z)' = e^z$, $(\sin z)' = \cos z$, $(\cos z)' = -\sin z$. Polynome, $e^z$, $\sin z$, $\cos z$ sind ganz.

## Differential, Näherungs- und Fehlerrechnung

$$dy = f'(x_0)\,dx, \qquad \Delta y = f(x) - f(x_0) \approx dy$$

- Linearisierung: $f(x) \approx f(x_0) + f'(x_0)(x - x_0)$ (nur nahe $x_0$!)
    - $\sqrt{25{,}3} \approx 5 + \frac{1}{10}\cdot 0{,}3 = 5{,}03$; $\ \sin x \approx x$ nahe $0$.
- Absoluter Fehler: $\Delta f \approx |f'(x_0)|\,\Delta x$
- Relativer Fehler: $\frac{\Delta f}{|f(x_0)|}$
    - Für $f = c\,x^n$: $\frac{\Delta f}{f} \approx n\frac{\Delta x}{x}$ (Kreisfläche: $2\frac{\Delta r}{r}$, Kugelvolumen: $3\frac{\Delta r}{r}$).

## Typische Fehler

1. $(x^2\sin x)' = 2x\cos x$ → Produktregel: $2x\sin x + x^2\cos x$.
2. $\left(\frac{f}{g}\right)' = \frac{f'}{g'}$ → Quotientenregel.
3. Stetig $\Rightarrow$ differenzierbar → falsch ($|x|$).
4. $\left(\frac1x\right)' = \ln x$ → $-\frac{1}{x^2}$.
5. $\sin 3 \approx 3$ → Näherung nur nahe $0$ ($\sin 3 \approx 0{,}14$).
6. $(\sin(x^2))' = \cos(x^2)$ → innere Ableitung: $\cos(x^2)\cdot 2x$.
7. $(e^{2x})' = e^{2x}$ → $2e^{2x}$.
8. $(x^x)' = x\cdot x^{x-1}$ → Potenzregel nur für konstante Exponenten; $x^x(1 + \ln x)$.
9. $(\ln 2x)' = \frac{1}{2x}$ → $\frac{2}{2x} = \frac1x$.
10. $(f^{-1})'(y) = \frac{1}{f'(y)}$ → $f'$ an der Stelle $f^{-1}(y)$ auswerten.

## Durchgerechnet

> [!beispiel] Fehler bei hoher Potenz
> $Q(r)=c\,r^4$. Für Potenzen vervielfacht der Exponent den relativen Fehler: $\frac{\Delta Q}{Q}\approx4\cdot\frac{\Delta r}{r}=4\cdot3\,\%=12\,\%$.
>
> Mit $Q(2\,\text{mm})\approx3{,}59\cdot10^{-6}\,\frac{\text{m}^3}{\text s}$ ist der absolute Fehler $\approx4{,}3\cdot10^{-7}\,\frac{\text{m}^3}{\text s}$.
>
> Verengt sich der Radius um $10\,\%$, sagt das Differential $-40\,\%$ voraus. Exakt sind es $1-0{,}9^4=34{,}4\,\%$. Das Differential ist nur für kleine Änderungen gut.

> [!beispiel] Bleiplatte
> $I=I_0e^{-\mu d}$, also $\frac{dI}{I}=-\mu\,dd$. Mit $\mu=1{,}2\,\text{cm}^{-1}$ und $\Delta d=0{,}1\,\text{cm}$: rund $12\,\%$ Abweichung.

# L’Hospital und Hyperbelfunktionen

Unbestimmte Ausdrücke wie $\frac00$ sagen nichts über den Grenzwert. Die Regel von l’Hospital ersetzt Zähler und Nenner durch ihre Ableitungen und macht viele davon berechenbar.

## Regel von l’Hospital

Streben Zähler und Nenner beide gegen 0 oder beide gegen $\pm\infty$, entscheidet, wer schneller ist. „Schnelligkeit“ misst die Ableitung, deshalb darf man beide getrennt ableiten:

$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$

Das gilt, wenn der rechte Grenzwert existiert (endlich oder $\pm\infty$), auch für $x\to\pm\infty$. Man darf die Regel mehrfach anwenden, solange jedes Mal wieder $\frac00$ oder $\frac\infty\infty$ vorliegt.

> [!beispiel] Zweimal anwenden
> $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}\overset{0/0}{=}\lim_{x\to0}\frac{\sin x}{2x}\overset{0/0}{=}\lim_{x\to0}\frac{\cos x}{2}=\frac12$

**Warum das stimmt:** Nahe $a$ ist $f(x)\approx f'(a)(x-a)$ und $g(x)\approx g'(a)(x-a)$, weil beide bei $a$ null sind. Im Quotienten kürzt sich $(x-a)$, übrig bleibt $\frac{f'(a)}{g'(a)}$.

## Andere Typen umformen

| Typ | Trick | Beispiel |
|---|---|---|
| $0\cdot\infty$ | als Bruch schreiben: $f\cdot g=\frac{f}{1/g}$ | $x\ln x=\frac{\ln x}{1/x}\to0$ für $x\to0^+$ |
| $\infty-\infty$ | Hauptnenner | $\frac1x-\frac1{\sin x}=\frac{\sin x-x}{x\sin x}\to0$ |
| $0^0,\,1^\infty,\,\infty^0$ | $f^g=e^{g\ln f}$ | $x^x=e^{x\ln x}\to1$ für $x\to0^+$ |

> [!beispiel] Der Typ $1^\infty$
> $\left(1+\frac1x\right)^x=e^{x\ln(1+1/x)}$. Der Exponent $\frac{\ln(1+1/x)}{1/x}$ geht nach l’Hospital gegen $1$, also ist der Grenzwert $e$. Genauso: $(1+2x)^{1/x}\to e^2$ für $x\to0$.

> [!achtung] Wann die Regel nicht funktioniert
> - Typ nicht geprüft: $\frac{\cos x}{x+1}$ für $x\to0$ ist einfach $1$. L’Hospital würde fälschlich $0$ liefern.
> - Grenzwert der Ableitungen existiert nicht: $\frac{x+\sin x}{x}$ führt auf $1+\cos x$, das schwankt. Der Grenzwert ist trotzdem $1$ (Einschließung).
> - Keine Quotientenregel! Zähler und Nenner werden getrennt abgeleitet.
> - Folgen haben keine Ableitung. Erst zur Funktion von $x$ übergehen, dann $x=n$ setzen.

## Hyperbelfunktionen

$$\sinh x=\frac{e^x-e^{-x}}2,\qquad\cosh x=\frac{e^x+e^{-x}}2,\qquad\tanh x=\frac{\sinh x}{\cosh x}$$

![sinh, cosh und tanh](img/mathe/hyperbelfunktionen.svg)

Sie heißen so, weil $(\cosh t,\sinh t)$ auf der Hyperbel $x^2-y^2=1$ liegt, so wie $(\cos t,\sin t)$ auf dem Kreis. $\cosh$ ist gerade und immer $\ge1$, $\sinh$ und $\tanh$ sind ungerade. Ein frei hängendes Seil hat die Form einer $\cosh$-Kurve, der Kettenlinie.

$$\cosh^2x-\sinh^2x=1$$

| Funktion | Ableitung |
|---|---|
| $\sinh x$ | $\cosh x$ |
| $\cosh x$ | $\sinh x$ (kein Minus!) |
| $\tanh x$ | $\frac1{\cosh^2x}$ |
| $\coth x$ | $-\frac1{\sinh^2x}$ |
| $\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right)$ | $\frac1{\sqrt{x^2+1}}$ |
| $\operatorname{arcosh}x=\ln\left(x+\sqrt{x^2-1}\right),\ x\ge1$ | $\frac1{\sqrt{x^2-1}},\ x>1$ |

> [!beispiel] Woher kommt der Logarithmus?
> $y=\frac{e^x-e^{-x}}2$. Mit $t=e^x$ wird daraus $t^2-2yt-1=0$, also $t=y+\sqrt{y^2+1}$ (das Minuszeichen fällt weg, da $t>0$). Logarithmieren liefert $x=\ln(y+\sqrt{y^2+1})$.

Aus der Euler-Formel folgt $\cosh(ix)=\cos x$ und $\sinh(ix)=i\sin x$. Deshalb sehen die Additionstheoreme fast gleich aus, nur mit anderen Vorzeichen.

# Mittelwertsatz und Kurvendiskussion

Die Ableitung verrät, wo eine Funktion steigt, fällt, ihre Extremwerte hat und wie sie sich krümmt. Der Mittelwertsatz ist die Begründung dafür.

## Mittelwertsatz

$f$ sei auf $[a,b]$ stetig und auf $(a,b)$ differenzierbar. Dann gibt es ein $x_0\in(a,b)$ mit

$$f'(x_0)=\frac{f(b)-f(a)}{b-a}$$

![Irgendwo ist die Tangente parallel zur Sekante](img/mathe/mittelwertsatz.svg)

Wer 100 km in einer Stunde fährt, muss irgendwann exakt 100 km/h auf dem Tacho gehabt haben. Geometrisch: Irgendwo ist die Tangente parallel zur Sekante. Der Spezialfall $f(a)=f(b)$ heißt Satz von Rolle und liefert $f'(x_0)=0$.

Er ist das Bindeglied zwischen Ableitung (lokal) und Verhalten auf einem Intervall (global). Aus ihm folgt die Monotonie-Aussage:

- $f'>0$: streng wachsend, $f'<0$: streng fallend
- $f'\ge0\iff$ monoton wachsend, $f'=0\iff$ konstant

$f'>0$ ist hinreichend, aber nicht notwendig: $x^3$ wächst streng, obwohl $f'(0)=0$.

## Extrema

Kandidaten (nur dort kann ein Extremum liegen):

1. stationäre Stellen im Innern, $f'(x_0)=0$
2. Stellen, an denen $f$ nicht differenzierbar ist (Knick)
3. Randpunkte des Intervalls

![Vorzeichenwechsel der Ableitung](img/mathe/extrema.svg)

**Prüfen:**

| Test | Minimum | Maximum |
|---|---|---|
| Vorzeichenwechsel von $f'$ | $-\to+$ | $+\to-$ |
| Zweite Ableitung | $f''(x_0)>0$ | $f''(x_0)<0$ |

Ist $f''(x_0)=0$, sagt der zweite Test nichts. Dann den Vorzeichenwechsel prüfen oder so lange weiter ableiten, bis $f^{(n)}(x_0)\ne0$: $n$ gerade heißt Extremum, $n$ ungerade heißt keines.

**Global auf $[a,b]$:** Funktionswerte an allen Kandidaten vergleichen, der größte und der kleinste gewinnen.

> [!beispiel] Dose mit wenig Blech
> Volumen fest, $h=\frac V{\pi r^2}$. Oberfläche $O=2\pi r^2+\frac{2V}r$. $O'=4\pi r-\frac{2V}{r^2}=0$ gibt $V=2\pi r^3$, also $h=2r$: Höhe gleich Durchmesser.

> [!achtung] $f'(x_0)=0$ genügt nicht
> $x^3$ hat bei 0 eine waagerechte Tangente, aber kein Extremum. Und auf einem Intervall sitzt das globale Maximum oft am Rand, wo $f'\neq0$ ist.

## Krümmung und Wendepunkte

- $f''>0$: konvex (Linkskurve, Graph über den Tangenten)
- $f''<0$: konkav (Rechtskurve, Graph unter den Tangenten)
- Wendepunkt: Die Krümmung wechselt. Notwendig $f''(x_0)=0$, hinreichend zusätzlich $f'''(x_0)\ne0$ oder Vorzeichenwechsel von $f''$.

## Asymptoten

- Schief oder waagerecht $y=ax+b$: $\ a=\lim\limits_{x\to\pm\infty}\frac{f(x)}x,\quad b=\lim\limits_{x\to\pm\infty}(f(x)-ax)$. Bei rationalen Funktionen geht es schneller mit Polynomdivision.
- Senkrecht $x=c$: an Polstellen.

## Ablauf der Kurvendiskussion

1. Definitionsbereich
2. Nullstellen
3. Symmetrie (zuerst prüfen spart oft die halbe Arbeit)
4. Monotonie und Extrema über $f'$
5. Krümmung und Wendepunkte über $f''$
6. Verhalten im Unendlichen
7. Asymptoten
8. Wertebereich
9. Skizze

> [!beispiel] $f(x)=\dfrac{x^2}{x^2-1}=1+\dfrac1{x^2-1}$
> - $D=\mathbb R\setminus\{\pm1\}$, Nullstelle $x=0$, gerade Funktion.
> - $f'=\frac{-2x}{(x^2-1)^2}$: wachsend für $x<0$, fallend für $x>0$, also lokales Maximum $(0,0)$.
> - $f''=\frac{6x^2+2}{(x^2-1)^3}$: nie null, also kein Wendepunkt. Konkav für $|x|<1$, konvex für $|x|>1$.
> - $f\to1$ für $x\to\pm\infty$: Asymptote $y=1$. Pole bei $x=\pm1$.
> - Wertebereich $(-\infty,0]\cup(1,\infty)$.

# Integral und Hauptsatz

Das Integral summiert unendlich viele kleine Beiträge. Aus Geschwindigkeit wird Weg, aus Leistung Energie, aus Querschnitten Volumen.

## Zwei Fragen, eine Antwort

Das bestimmte Integral ist zunächst eine Fläche: Man zerlegt $[a,b]$ in schmale Streifen und addiert Rechtecke $f(\xi_i)\cdot\Delta x_i$. Werden die Streifen beliebig schmal, wird daraus

$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(\xi_i)(x_i-x_{i-1})$$

![Rechtecke nähern die Fläche an](img/mathe/integral-streifen.svg)

Es existiert für jede beschränkte Funktion mit höchstens endlich vielen Unstetigkeitsstellen.

Die **Stammfunktion** $F$ ist etwas anderes: eine Funktion mit $F'=f$. Der Hauptsatz sagt, dass beides zusammengehört.

> [!merke] Hauptsatz der Differential- und Integralrechnung ($f$ stetig)
> Teil 1: $\displaystyle\frac{d}{dx}\int_a^xf(t)\,dt=f(x)$. Integrieren und dann Ableiten hebt sich auf.
>
> Teil 2: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$. Statt unendlich vieler Rechtecke braucht man nur zwei Funktionswerte.

**Warum Teil 1 stimmt:** Rückt man die obere Grenze um $h$ weiter, kommt ein schmaler Streifen mit Fläche $\approx f(x)\cdot h$ dazu. Geteilt durch $h$ bleibt $f(x)$.

Die Integrationskonstante $C$ gehört zum unbestimmten Integral, weil eine Verschiebung nach oben die Ableitung nicht ändert. Beim bestimmten hebt sie sich in $F(b)-F(a)$ auf.

## Vorzeichen und Fläche

Flächen unter der $x$-Achse zählen negativ. Das Integral ist eine Bilanz, kein Flächeninhalt. Für den echten Flächeninhalt an den Nullstellen teilen und Beträge addieren: $A=\int_a^b|f(x)|\,dx$.

![Flächen unter der Achse zählen negativ](img/mathe/integral-vorzeichen.svg)

> [!beispiel] $f(x)=x^3-3x^2+2x$ auf $[-1,2]$
> Nullstellen $0,1,2$. $F=\frac{x^4}4-x^3+x^2$.
>
> Integral: $F(2)-F(-1)=0-\frac94=-\frac94$.
>
> Fläche: $\left|-\frac94\right|+\frac14+\left|-\frac14\right|=\frac{11}4$.

## Rechenregeln

- Linearität: $\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$
- Additivität: $\int_a^b=\int_a^c+\int_c^b$
- $\int_a^a=0$, $\ \int_b^a=-\int_a^b$
- Abschätzung: $m\le f\le M\Rightarrow m(b-a)\le\int_a^bf\le M(b-a)$
- $\left|\int f\right|\le\int|f|$
- Mittelwertsatz: Es gibt $\xi\in[a,b]$ mit $\int_a^bf\,dx=f(\xi)(b-a)$. Der Mittelwert von $f$ ist $\bar f=\frac1{b-a}\int_a^bf\,dx$.

Es gibt keine Produktregel für Integrale.

> [!beispiel] Mittelwert
> $\sin x$ auf $[0,\pi]$: $\bar f=\frac1\pi\int_0^\pi\sin x\,dx=\frac2\pi\approx0{,}64$. Das ist der Gleichrichtwert einer Wechselspannung, bezogen auf die Spitze.

## Grundintegrale

| $f(x)$ | $F(x)$ |
|---|---|
| $x^n,\ n\neq-1$ | $\frac{x^{n+1}}{n+1}$ |
| $\frac1x$ | $\ln\lvert x\rvert$ |
| $e^x$ | $e^x$ |
| $a^x$ | $\frac{a^x}{\ln a}$ |
| $\sin x$ | $-\cos x$ |
| $\cos x$ | $\sin x$ |
| $\frac1{\cos^2x}$ | $\tan x$ |
| $\frac1{1+x^2}$ | $\arctan x$ |
| $\frac1{\sqrt{1-x^2}}$ | $\arcsin x$ |
| $\frac1{\sqrt{1+x^2}}$ | $\operatorname{arsinh}x$ |
| $\sinh x,\ \cosh x$ | $\cosh x,\ \sinh x$ |

Dazu zwei Regeln, die man ständig braucht:

$$\int f(ax+b)\,dx=\frac1aF(ax+b)+C\qquad\qquad\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C$$

## Erst umformen, dann integrieren

| Methode | Beispiel |
|---|---|
| Ausmultiplizieren | $(1+e^x)^2=1+2e^x+e^{2x}$ |
| Zerlegen | $\frac{1+x}{1+x^2}=\frac1{1+x^2}+\frac x{1+x^2}$ |
| Unecht gebrochen: dividieren | $\frac{x^2}{x^2+1}=1-\frac1{x^2+1}$ |
| Quadratisch ergänzen | $\frac1{\sqrt{2x-x^2}}=\frac1{\sqrt{1-(x-1)^2}}$, also $\arcsin(x-1)$ |
| Erweitern | $\frac1{1+\sin x}=\frac{1-\sin x}{\cos^2x}$ |

**Komplexwertig:** Real- und Imaginärteil getrennt integrieren. Wichtigstes Integral: $\int e^{i\omega t}dt=\frac{e^{i\omega t}}{i\omega}+C$. Für ganzzahliges $k\ne0$ ist $\int_0^{2\pi}e^{ikt}dt=0$, die Grundlage der Fourier-Reihen.

> [!achtung] Der Hauptsatz braucht Stetigkeit
> $\int_{-1}^1\frac{dx}{x^2}=\left[-\frac1x\right]_{-1}^1=-2$ ist falsch. Der Integrand hat in $0$ einen Pol, das Integral divergiert. Ein negatives Ergebnis bei positivem Integranden ist immer ein Warnsignal.

# Substitution und partielle Integration

Ableiten geht immer nach festen Regeln, Integrieren nicht. Zwei Techniken führen aber sehr viele Integrale auf bekannte zurück.

## Die Idee

Jede Ableitungsregel ergibt rückwärts gelesen eine Integrationsregel: Aus der Kettenregel wird die Substitution, aus der Produktregel die partielle Integration.

**Welche Technik?** Steht die Ableitung einer inneren Funktion als Faktor da, substituieren. Ist es ein Produkt aus zwei verschiedenen Funktionstypen, partiell integrieren. Bei Brüchen aus Polynomen hilft die Partialbruchzerlegung. Manche Funktionen haben gar keine Stammfunktion aus bekannten Funktionen, etwa $e^{-x^2}$.

## Substitution vorwärts

$$\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du,\qquad u=g(x),\ du=g'(x)\,dx$$

Suche eine innere Funktion, deren Ableitung (bis auf einen Faktor) ebenfalls im Integranden steht. Ersetze drei Dinge: Integrand, Differential und Grenzen.

> [!beispiel] $\int_0^{\pi/2}\sin x\cos^2x\,dx$
> $u=\cos x$, $du=-\sin x\,dx$, Grenzen $1\to0$. Also $-\int_1^0u^2du=\int_0^1u^2du=\frac13$.

## Substitution invers

Passt nichts, ersetzt man $x$ selbst durch eine Funktion: $x=g(u)$, $dx=g'(u)\,du$. Die Grenzen sind dann $g^{-1}(a)$ und $g^{-1}(b)$.

| Im Integranden steht | Substitution |
|---|---|
| $\sqrt{ax+b}$ | $u=\sqrt{ax+b}$ |
| $\sqrt x$ | $x=u^2$ |
| $e^x$ | $u=e^x$ |
| $\sqrt{1-x^2}$ | $x=\sin u$ |
| $\sqrt{1+x^2}$ | $x=\sinh u$ |

> [!beispiel] Fläche des Viertelkreises
> $\int_0^1\sqrt{1-x^2}\,dx$ mit $x=\sin u$, $dx=\cos u\,du$: $\int_0^{\pi/2}\cos^2u\,du=\int_0^{\pi/2}\frac{1+\cos2u}2du=\frac\pi4$.

> [!beispiel] $\int_1^5\frac{x}{\sqrt{2x-1}}dx$
> $u=\sqrt{2x-1}$, also $x=\frac{u^2+1}2$, $dx=u\,du$, Grenzen $1\to3$. Es bleibt $\int_1^3\frac{u^2+1}2du=\left[\frac{u^3}6+\frac u2\right]_1^3=6-\frac23=\frac{16}3$.

## Partielle Integration

$$\int u'v\,dx=uv-\int uv'\,dx$$

Ein Faktor wird integriert, der andere abgeleitet. Das lohnt sich nur, wenn das neue Integral einfacher ist.

- Polynom mal $e^{ax}$, $\sin$, $\cos$: Polynom ableiten, es verliert jedes Mal einen Grad.
- $\ln$, $\arctan$, $\arcsin$: diese Funktion ableiten, notfalls $u'=1$ ergänzen.
- $e^{ax}\sin bx$: zweimal partiell, dann nach dem Ausgangsintegral auflösen.

> [!beispiel] Der Trick mit der Eins
> $\int\ln x\,dx=\int1\cdot\ln x\,dx=x\ln x-\int x\cdot\frac1xdx=x\ln x-x+C$

> [!beispiel] Im Kreis gelaufen und trotzdem fertig
> $I=\int e^x\sin x\,dx=e^x\sin x-\int e^x\cos x\,dx=e^x\sin x-e^x\cos x-I$. Auflösen: $I=\frac{e^x}2(\sin x-\cos x)+C$.

> [!beispiel] Beides nacheinander
> $\int_0^1e^{\sqrt x}dx$ mit $x=u^2$: $\int_0^12u\,e^u\,du=2\left[(u-1)e^u\right]_0^1=2$.

> [!achtung] Typische Fehler
> - Grenzen nicht umgerechnet: $\int_0^22xe^{x^2}dx=\int_0^{\mathbf4}e^udu=e^4-1$.
> - Differential vergessen: $\int xe^{x^2}dx=\frac12e^{x^2}+C$.
> - Beim unbestimmten Integral nicht zurücksubstituiert.
> - Beide Faktoren integriert: $\int xe^xdx=(x-1)e^x+C$, nicht $\frac{x^2}2e^x$.

# Partialbrüche

Brüche aus Polynomen treten bei Integralen, Differentialgleichungen und in der Regelungstechnik auf. Zerlegt man sie, bleiben nur wenige Grundtypen übrig.

## Wozu

Quotienten von Polynomen lassen sich immer integrieren, wenn man sie in einfache Brüche zerlegt. Man macht das Addieren auf den Hauptnenner rückgängig.

Beispiel: $\frac1{x-1}-\frac1{x+1}=\frac2{x^2-1}$. Von links nach rechts ist das Bruchrechnen. Von rechts nach links ist es die Zerlegung, und die linke Seite kann man sofort integrieren.

## Rezept

0. Unecht gebrochen? Ist der Zählergrad $\ge$ Nennergrad, zuerst Polynomdivision.

1. Nenner faktorisieren in $(x-a)^k$ und quadratische Faktoren $x^2+px+q$ ohne reelle Nullstellen ($p^2-4q<0$).

2. Ansatz:

| Faktor im Nenner | Ansatz |
|---|---|
| $(x-a)$ | $\frac A{x-a}$ |
| $(x-a)^k$ | $\frac{A_1}{x-a}+\dots+\frac{A_k}{(x-a)^k}$, alle Potenzen |
| $x^2+px+q$ | $\frac{Bx+C}{x^2+px+q}$ |

3. Mit dem Nenner multiplizieren, dann die Nullstellen einsetzen. Reicht das nicht, Koeffizienten vergleichen.

4. Gliedweise integrieren:

$$\int\frac{dx}{x-a}=\ln|x-a|,\qquad\int\frac{dx}{(x-a)^k}=-\frac1{(k-1)(x-a)^{k-1}}$$

$$\int\frac{dx}{x^2+px+q}=\frac2{\sqrt{4q-p^2}}\arctan\frac{2x+p}{\sqrt{4q-p^2}}$$

Steht bei einem quadratischen Nenner ein $x$ im Zähler, spaltet man ihn auf in ein Vielfaches von $2x+p$ (gibt $\ln$) und einen konstanten Rest (gibt $\arctan$).

> [!beispiel] Einfache Nullstellen
> $\frac{3x+5}{(x-1)(x+3)}=\frac A{x-1}+\frac B{x+3}$, also $3x+5=A(x+3)+B(x-1)$.
>
> $x=1$: $8=4A$, $A=2$. $\ x=-3$: $-4=-4B$, $B=1$.
>
> Integral: $2\ln|x-1|+\ln|x+3|+C$.

> [!beispiel] Doppelte Nullstelle
> $\frac{x+1}{(x-1)^2(x-2)}=\frac A{x-1}+\frac B{(x-1)^2}+\frac C{x-2}$
>
> $x=1$: $2=-B$, $B=-2$. $\ x=2$: $3=C$. Koeffizient von $x^2$: $0=A+C$, $A=-3$.
>
> Integral: $-3\ln|x-1|+\frac2{x-1}+3\ln|x-2|+C$.

> [!beispiel] Quadratischer Faktor
> $\int\frac{2x+3}{x^2+2x+5}dx=\int\frac{2x+2}{x^2+2x+5}dx+\int\frac{dx}{(x+1)^2+4}=\ln(x^2+2x+5)+\frac12\arctan\frac{x+1}2+C$

Stückweise stetige Funktionen und Beträge integriert man, indem man an den Sprung- oder Knickstellen teilt: $\int_{-2}^3|x-1|dx=\frac92+2=\frac{13}2$.

**Zuhaltemethode** bei einfachen Nullstellen: Für $A$ zu $(x-a)$ hält man diesen Faktor im Nenner zu und setzt in den Rest $x=a$ ein. Bei $\frac{3x+5}{(x-1)(x+3)}$ gibt das $A=\frac{3+5}{1+3}=2$.

> [!achtung] Zahl der Unbekannten prüfen
> Der Ansatz braucht genau so viele Konstanten, wie der Nenner Grad hat. Sind es weniger, fehlt ein Term, meist eine Potenz bei einer mehrfachen Nullstelle.

# Uneigentliche Integrale, Flächen, Volumen

Mit Grenzwerten lassen sich auch unendlich ausgedehnte Bereiche integrieren. Dieselbe Idee, dünne Streifen oder Scheiben zu summieren, liefert Flächen, Volumen und Längen.

## Uneigentliche Integrale

Zwei Fälle, in denen „normales“ Integrieren nicht definiert ist. Beide löst man mit einem Grenzwert:

- Unendlicher Bereich: $\displaystyle\int_a^\infty f\,dx=\lim_{c\to\infty}\int_a^cf\,dx$
- Pol am Rand $b$: $\displaystyle\int_a^bf\,dx=\lim_{c\to b^-}\int_a^cf\,dx$

![Endliche und unendliche Fläche](img/mathe/uneigentliches-integral.svg)

Existiert der Grenzwert endlich, konvergiert das Integral. Eine unendlich lange Fläche kann also einen endlichen Inhalt haben, wenn die Funktion schnell genug abfällt.

> [!merke] Der Maßstab: $\int x^{-\alpha}$
> $$\int_1^\infty\frac{dx}{x^\alpha}\ \text{konvergiert genau für }\alpha>1,\qquad\int_0^1\frac{dx}{x^\alpha}\ \text{genau für }\alpha<1$$
> $\frac1x$ divergiert in beiden Fällen.

**Pol im Innern:** An der Polstelle teilen und beide Teile unabhängig prüfen. Divergiert einer, divergiert alles.

**Cauchyscher Hauptwert:** Nähert man sich dem Pol von beiden Seiten gleich schnell, können sich Unendlichkeiten wegheben: $\text{CHW}\int_{-1}^1\frac{dx}x=0$. Das ist eine andere Definition, das uneigentliche Integral existiert trotzdem nicht.

**Majorantenkriterium:** Will man nur wissen, ob ein Integral konvergiert, vergleicht man.

- $|f|\le g$ und $\int g$ konvergiert $\Rightarrow\int f$ konvergiert.
- $f\ge g\ge0$ und $\int g$ divergiert $\Rightarrow\int f$ divergiert.

> [!beispiel] $\int_1^\infty\frac{\ln x}{x^2}dx$
> Partiell: $\left[-\frac{\ln x}x\right]_1^c+\int_1^c\frac{dx}{x^2}=\left[-\frac{\ln x+1}x\right]_1^c\to0+1=1$. Konvergent.

> [!beispiel] Halbwertszeit und mittlere Lebensdauer
> $\int_0^\infty t\,\lambda e^{-\lambda t}\,dt=\frac1\lambda$. Ein radioaktiver Kern lebt im Mittel $\frac1\lambda=1{,}44\,t_{1/2}$.

## Fläche zwischen zwei Kurven

$$A=\int_a^b(y_{\text{oben}}-y_{\text{unten}})\,dx$$

![Fläche zwischen Gerade und Parabel](img/mathe/flaeche-zwischen.svg)

1. Schnittpunkte bestimmen, das sind die Grenzen. 2. Prüfen, welche Kurve oben liegt. 3. Integrieren.

> [!beispiel] $y=x^2$ und $y=2-x$
> Schnitt: $x^2+x-2=0$, also $x=-2$ und $x=1$. Die Gerade liegt oben: $\int_{-2}^1(2-x-x^2)dx=\frac92$.

## Rotationskörper

Man schneidet den Körper in dünne Scheiben mit Radius $f(x)$ und Fläche $\pi f(x)^2$:

$$V=\pi\int_a^bf(x)^2\,dx\qquad\text{mit Hohlraum: }V=\pi\int_a^b(y_1^2-y_2^2)\,dx$$

![Rotationskörper aus dünnen Scheiben](img/mathe/rotationskoerper.svg)

Damit folgen bekannte Formeln: Kegel $\frac\pi3r^2h$, Kugel $\frac43\pi r^3$, Torus $2\pi^2Rr^2$.

> [!beispiel] Kugelschicht
> Einheitskugel zwischen $x=-0{,}3$ und $0{,}3$: $V=\pi\int_{-0{,}3}^{0{,}3}(1-x^2)dx=0{,}582\pi\approx1{,}83$.

Mantelfläche $M=2\pi\int_a^bf\sqrt{1+f'^2}\,dx$, Kurvenlänge $L=\int_a^b\sqrt{1+f'^2}\,dx$.

> [!beispiel] Gabriels Horn
> $f=\frac1x$ auf $[1,\infty)$ rotiert: $V=\pi\int_1^\infty\frac{dx}{x^2}=\pi$. Endliches Volumen, obwohl die Fläche unter $\frac1x$ unendlich ist.

Dreht man um die $y$-Achse, nimmt man entweder $x=f^{-1}(y)$ oder dünne Rohre: $V=2\pi\int_a^bx\,f(x)\,dx$.

# Folgen

Eine Folge ist eine geordnete Liste von Zahlen. Interessant ist, wohin sie auf lange Sicht läuft, denn Näherungsverfahren am Rechner sind genau solche Folgen.

## Konvergenz

Eine Folge ist eine Funktion auf $0,1,2,\dots$. Sie konvergiert gegen $a$, wenn es zu jedem $\varepsilon>0$ ein $n_0$ gibt mit $|a_n-a|<\varepsilon$ für alle $n\ge n_0$. Bildlich: Ab einem bestimmten Index verlässt die Folge den $\varepsilon$-Schlauch um $a$ nie wieder.

![Konvergente Folge im ε-Schlauch](img/mathe/folge-konvergenz.svg)

> [!achtung] Zwei falsche Vorstellungen
> „Kommt immer näher“ reicht nicht: $1+\frac1n$ kommt auch der $0$ immer näher.
>
> „Kommt beliebig nahe“ reicht nicht: $(-1)^n+\frac1n$ kommt $1$ und $-1$ beliebig nahe und divergiert.

- Der Grenzwert ist eindeutig, jede Teilfolge hat denselben. Zwei Teilfolgen mit verschiedenen Grenzwerten beweisen also Divergenz.
- Konvergent $\Rightarrow$ beschränkt. Umkehrung falsch: $(-1)^n$.
- Bestimmt divergent: $a_n\to\pm\infty$.

> [!beispiel] $n_0$ bestimmen
> $a_n=\frac{2n+1}{n}\to2$. $|a_n-2|=\frac1n<\varepsilon$ gilt für $n>\frac1\varepsilon$. Für $\varepsilon=0{,}01$ also ab $n_0=101$.

## Standardgrenzwerte

| Folge | Grenzwert |
|---|---|
| $q^n$ | $0$ für $\lvert q\rvert<1$, $\ 1$ für $q=1$, $\ \infty$ für $q>1$, divergent für $q\le-1$ |
| $\sqrt[n]c\ (c>0),\ \sqrt[n]n$ | $1$ |
| $\left(1+\frac an\right)^n$ | $e^a$ |

Wachstum im Vergleich: $\ln n\ll n^2\ll2^n\ll n!\ll n^n$. Der Quotient aus langsamer und schneller geht gegen $0$.

## Techniken

1. Höchste Potenz ausklammern: $\frac{3n^2+n}{n^2-2}\to3$. Bei $\frac{2^n+3^n}{2^{n+1}+3^{n+1}}$ den größten Term $3^n$: $\to\frac13$.
2. Wurzeldifferenz erweitern (3. binomische Formel): $\sqrt{n^2+n}-n=\frac n{\sqrt{n^2+n}+n}\to\frac12$.
3. Einschnüren: $\frac{n-1}{n+1}\le\frac{n+\cos n}{n+1}\le1$, also $\to1$.
4. Auf $e$ zurückführen: $\left(\frac n{n+1}\right)^n=\frac1{(1+1/n)^n}\to\frac1e$.
5. L’Hospital nur über die Funktion: $\frac{\ln x}x\to0$, also $\frac{\ln n}n\to0$.

## Monotone und rekursive Folgen

> [!merke] Monotoniekriterium
> Jede monotone und beschränkte Folge konvergiert. Man weiß dann, dass es einen Grenzwert gibt, ohne ihn zu kennen.

Bei $a_{n+1}=g(a_n)$ in dieser Reihenfolge:

1. Beschränktheit und Monotonie zeigen (Induktion).
2. Also existiert $L$.
3. Erst jetzt $L=g(L)$ lösen.

> [!beispiel] $a_{n+1}=\sqrt{6+a_n}$, $a_0=0$
> Beschränkt: $a_n<3\Rightarrow a_{n+1}<\sqrt9=3$.
>
> Wachsend: $a_{n+1}>a_n\iff(a_n-3)(a_n+2)<0$, wahr für $0\le a_n<3$.
>
> Grenzwert: $L^2-L-6=0$, $L=3$ ($L=-2$ entfällt).

Schritt 1 darf man nicht überspringen: $a_{n+1}=2a_n$, $a_0=1$ liefert $L=0$, die Folge $2^n$ divergiert aber.

**Heron-Verfahren:** $a_{n+1}=\frac12\left(a_n+\frac2{a_n}\right)$ mit $a_0=1$ liefert $1{,}5;\ 1{,}4167;\ 1{,}41422$. Die Zahl richtiger Stellen verdoppelt sich in jedem Schritt, Grenzwert ist $\sqrt2$.

## Die Zahl $e$

Verzinst man 1 € mit 100 % im Jahr, aber in $n$ Raten, erhält man $\left(1+\frac1n\right)^n$. Das wächst mit $n$, bleibt aber unter $3$ und konvergiert gegen $e\approx2{,}71828$. Der Typ ist $1^\infty$: Die Basis geht gegen $1$, der Exponent gegen $\infty$, und beides hält sich die Waage.

# Reihen

Eine Reihe ist eine Summe ohne Ende. Manche wächst über alle Grenzen, andere nähert sich einer festen Zahl, und mit dieser lässt sich rechnen.

## Was eine Reihe ist

Eine unendliche Summe kann man nicht ausrechnen. Man addiert deshalb nur bis $n$ und schaut, wohin diese Partialsummen $S_n=\sum_{k=0}^na_k$ laufen. Konvergenz der Reihe heißt Konvergenz von $S_n$, nicht von $a_k$.

![Geometrische Reihe als Fläche](img/mathe/geometrische-reihe.svg)

> [!merke] Geometrische Reihe
> $$\sum_{k=0}^\infty q^k=\frac1{1-q}\quad\text{für }|q|<1,\qquad\sum_{k=m}^\infty q^k=\frac{q^m}{1-q}$$
> Sonst divergent. Endlich viele Glieder: $\sum_{k=0}^nq^k=\frac{1-q^{n+1}}{1-q}$.

Beispiel Periode: $0{,}\overline{36}=36\sum_{k\ge1}100^{-k}=\frac{36}{99}=\frac4{11}$.

## Kriterien

**Notwendig:** Konvergiert $\sum a_k$, dann $a_k\to0$. Umgekehrt genutzt als Divergenztest: $a_k\not\to0\Rightarrow$ divergent. Aus $a_k\to0$ folgt nichts, denn die harmonische Reihe $\sum\frac1k$ divergiert.

| Kriterium | Aussage | Gut für |
|---|---|---|
| Vergleich ($a_k\ge0$) | kleiner als konvergent: konvergent. Größer als divergent: divergent | rational in $n$ |
| Integral ($f$ positiv, fallend) | $\sum f(n)$ und $\int f\,dx$ verhalten sich gleich | $\frac1{n\ln n}$ |
| Leibniz | $a_n$ fällt monoton gegen $0$: $\sum(-1)^na_n$ konvergiert, Fehler $\le a_{n+1}$ | alternierend |
| Quotient | $L=\lim\left\lvert\frac{a_{k+1}}{a_k}\right\rvert$ | Fakultäten, $c^k$ |
| Wurzel | $L=\lim\sqrt[k]{\lvert a_k\rvert}$ | $n$ im Exponenten |

Für Quotient und Wurzel gilt: $L<1$ absolut konvergent, $L>1$ divergent, $L=1$ keine Aussage.

**$p$-Reihen:** $\sum\frac1{n^p}$ konvergiert genau für $p>1$. Zusammen mit der geometrischen Reihe der wichtigste Vergleich.

**Warum die harmonische Reihe divergiert:** Man fasst zusammen: $\frac13+\frac14>\frac12$, $\frac15+\dots+\frac18>\frac12$ und so weiter. Es kommt unendlich oft mehr als $\frac12$ dazu. Sie wächst aber sehr langsam, für eine Summe von 20 braucht man über 270 Millionen Glieder.

## Welches Kriterium wann?

1. $a_n\to0$? Wenn nein, fertig: divergent.
2. Bekannte Form? Geometrisch, $p$-Reihe oder alternierend.
3. Fakultäten oder $c^n$: Quotient.
4. $(\dots)^n$ oder $(\dots)^{n^2}$: Wurzel.
5. $f(n)$ leicht integrierbar: Integral.
6. Rational in $n$: Vergleich mit $\sum\frac1{n^p}$ über die höchsten Potenzen.

> [!beispiel] In die richtige Richtung abschätzen
> $\sum\frac1{n+\sqrt n}$: „$<\frac1{\sqrt n}$“ bringt nichts, denn $\sum\frac1{\sqrt n}$ divergiert, und kleiner als divergent sagt nichts. Richtig: $n+\sqrt n\le2n$, also Glieder $\ge\frac1{2n}$: divergent.

> [!beispiel] $\sum\frac{n!}{n^n}$
> $\frac{a_{n+1}}{a_n}=\left(\frac n{n+1}\right)^n\to\frac1e<1$: konvergent.

## Absolut und bedingt konvergent

- Absolut: $\sum|a_k|$ konvergiert. Dann konvergiert auch $\sum a_k$, und man darf beliebig umordnen.
- Bedingt: $\sum a_k$ konvergiert, $\sum|a_k|$ nicht. Beispiel $\sum\frac{(-1)^{k+1}}k=\ln2$.

![Harmonische und alternierende harmonische Reihe](img/mathe/harmonische-reihe.svg)

> [!achtung] Unendliche Summen sind keine endlichen Summen
> Ordnet man die alternierende harmonische Reihe um, kommt $\frac32\ln2$ heraus statt $\ln2$. Auch Klammern weglassen ist verboten: $(1-1)+(1-1)+\dots=0$, aber $1-1+1-1\dots$ divergiert. Aufteilen in zwei Reihen geht nur, wenn beide konvergieren.

**Teleskopsumme:** $\sum_{k\ge1}\frac1{k(k+1)}=\sum\left(\frac1k-\frac1{k+1}\right)$. In $S_n$ hebt sich fast alles weg: $S_n=1-\frac1{n+1}\to1$.

# Taylor-Polynome und Taylor-Reihen

Polynome kann man leicht ableiten, integrieren und ausrechnen. Taylor-Polynome ersetzen komplizierte Funktionen in der Nähe einer Stelle durch solche einfachen.

## Idee

Die Tangente stimmt in $x_0$ mit $f$ in Wert und Steigung überein. Nimmt man ein Polynom höheren Grades, kann man auch Krümmung und alle weiteren Ableitungen anpassen. Das ergibt eine immer bessere Näherung nahe $x_0$:

$$T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$$

![Taylor-Polynome von sin x](img/mathe/taylor.svg)

Das $k!$ steht dort, weil es beim $k$-maligen Ableiten von $(x-x_0)^k$ entsteht und so gekürzt wird.

## Wie groß ist der Fehler?

$$f(x)=T_n(x)+R_n,\qquad R_n=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$$

mit einem unbekannten $\xi$ zwischen $x_0$ und $x$ (Restglied nach Lagrange). Man kennt $\xi$ nicht, schätzt aber $|f^{(n+1)}|$ auf dem Intervall nach oben ab.

> [!beispiel] $e$ mit Fehler unter $10^{-3}$
> Für $|x|\le1$ ist $|R_n|\le\frac3{(n+1)!}$. Es muss $(n+1)!>3000$ gelten. $7!=5040$ reicht, also $n=6$: $e\approx1+1+\frac12+\frac16+\frac1{24}+\frac1{120}+\frac1{720}\approx2{,}7181$.

> [!beispiel] $\sqrt{1{,}1}$ mit $T_2$
> $f=\sqrt{1+x}$, $f'(0)=\frac12$, $f''(0)=-\frac14$, also $T_2=1+\frac x2-\frac{x^2}8$.
>
> $T_2(0{,}1)=1{,}04875$. Fehler: $f'''=\frac38(1+x)^{-5/2}\le\frac38$, also $|R_2|\le\frac{3/8}6\cdot10^{-3}=6{,}25\cdot10^{-5}$.

## Taylor-Reihe

Lässt man $n\to\infty$ laufen, erhält man die Taylor-Reihe. Sie ist genau dort gleich $f(x)$, wo $R_n\to0$.

| Funktion ($x_0=0$) | Reihe | gilt für |
|---|---|---|
| $e^x$ | $\sum\frac{x^k}{k!}$ | alle $x$ |
| $\cos x$ | $\sum(-1)^k\frac{x^{2k}}{(2k)!}$ | alle $x$ |
| $\sin x$ | $\sum(-1)^k\frac{x^{2k+1}}{(2k+1)!}$ | alle $x$ |
| $\ln(1+x)$ | $x-\frac{x^2}2+\frac{x^3}3-\dots$ | $-1<x\le1$ |
| $\frac1{1-x}$ | $\sum x^k$ | $\lvert x\rvert<1$ |

Um $x_0=1$: $\frac1x=\frac1{1+(x-1)}=\sum(-1)^k(x-1)^k$, geometrische Reihe, konvergent für $0<x<2$.

> [!achtung] Konvergenz allein genügt nicht
> $f(x)=e^{-1/x^2}$ mit $f(0)=0$ hat in $0$ lauter Ableitungen $0$. Die Taylor-Reihe ist die Nullfunktion, sie konvergiert also, aber nicht gegen $f$.

**Reihen kombinieren** statt neu ableiten: Für $e^{-x^2}$ setzt man $-x^2$ in die $e$-Reihe ein: $1-x^2+\frac{x^4}2-\dots$. Gliedweise integriert liefert das $\int_0^1e^{-x^2}dx\approx0{,}747$, obwohl es keine Stammfunktion in geschlossener Form gibt.

> [!beispiel] Grenzwert ohne l’Hospital
> $\frac{x-\sin x}{x^3}=\frac{\frac{x^3}6-\frac{x^5}{120}+\dots}{x^3}\to\frac16$.

## Konvergenzradius

Eine Potenzreihe $\sum a_k(x-x_0)^k$ konvergiert innerhalb eines Abstands $R$ von $x_0$ und divergiert außerhalb:

$$R=\lim_{k\to\infty}\left|\frac{a_k}{a_{k+1}}\right|$$

falls der Grenzwert existiert. Am Rand muss man einzeln prüfen. $R$ reicht bis zur nächsten Problemstelle, auch wenn diese komplex ist: $\frac1{1+x^2}$ ist auf ganz $\mathbb R$ glatt, die Reihe um 0 konvergiert trotzdem nur für $|x|<1$, weil bei $\pm i$ Pole liegen.

# Vektoren

Ein Vektor hat Betrag und Richtung. Kräfte, Geschwindigkeiten und Felder sind Vektoren, und mit ihnen wird räumliche Geometrie zur Rechnung.

## Grundlagen

$$\vec a=\begin{pmatrix}a_1\\a_2\\a_3\end{pmatrix},\qquad|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2},\qquad\vec e_a=\frac{\vec a}{|\vec a|}$$

Addiert wird komponentenweise, anschaulich hängt man Pfeile aneinander. Der Vektor von $A$ nach $B$ ist $\vec b-\vec a$, also Ziel minus Start. $\vec e_a$ hat die Länge 1 und gibt nur die Richtung an.

## Skalarprodukt

$$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3=|\vec a||\vec b|\cos\varphi$$

Das Ergebnis ist eine Zahl. Sie misst, wie weit $\vec b$ in Richtung von $\vec a$ zeigt.

- Null genau dann, wenn beide senkrecht stehen.
- Positiv bei spitzem, negativ bei stumpfem Winkel.
- Winkel: $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$
- Projektion von $\vec b$ auf $\vec a$: $\frac{\vec a\cdot\vec b}{|\vec a|^2}\,\vec a$

![Skalarprodukt als Projektion, Kreuzprodukt als Fläche](img/mathe/vektorprodukte.svg)

> [!beispiel] Tetraederwinkel
> Ecken $(1,1,1)$ und $(1,-1,-1)$, Mitte im Ursprung: $\cos\varphi=\frac{1-1-1}{3}=-\frac13$, $\varphi=109{,}5^\circ$. Das ist der Bindungswinkel in Methan.

## Kreuzprodukt

$$\vec a\times\vec b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix},\qquad|\vec a\times\vec b|=|\vec a||\vec b|\sin\varphi$$

Das Ergebnis ist ein Vektor senkrecht auf beiden, seine Länge ist die Fläche des Parallelogramms. Null heißt parallel. Vertauschen dreht das Vorzeichen.

**Spatprodukt:** $(\vec a\times\vec b)\cdot\vec c$ ist das Volumen des aufgespannten Körpers. Null heißt, alle drei liegen in einer Ebene.

## Geraden und Ebenen

| Objekt | Gleichung |
|---|---|
| Gerade | $\vec x=\vec p+t\,\vec u$ |
| Ebene, Parameterform | $\vec x=\vec p+s\,\vec u+t\,\vec v$ |
| Ebene, Normalenform | $\vec n\cdot(\vec x-\vec p)=0$ mit $\vec n=\vec u\times\vec v$ |
| Ebene, Koordinatenform | $n_1x+n_2y+n_3z=d$ |

Abstand eines Punktes $\vec q$ von der Ebene: $\frac{|\vec n\cdot(\vec q-\vec p)|}{|\vec n|}$. Zwei Geraden im Raum schneiden sich, sind parallel, identisch oder **windschief**, also weder parallel noch schneidend.

> [!beispiel] Ebene durch drei Punkte
> $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$: $\vec u=(-1,2,0)$, $\vec v=(-1,0,3)$, $\vec n=(6,3,2)$. Ebene: $6x+3y+2z=6$. Abstand des Ursprungs: $\frac6{\sqrt{49}}=\frac67$.

## Lineare Unabhängigkeit

Vektoren sind linear unabhängig, wenn sich keiner aus den anderen zusammensetzen lässt. Drei unabhängige Vektoren im Raum bilden eine **Basis**: Jeder andere Vektor lässt sich eindeutig daraus kombinieren.

> [!achtung] Durch Vektoren teilen geht nicht
> Aus $\vec a\cdot\vec b=\vec a\cdot\vec c$ folgt nicht $\vec b=\vec c$. Die beiden können sich um einen Vektor senkrecht zu $\vec a$ unterscheiden.

# Matrizen und Gleichungssysteme

Eine Matrix ist eine Zahlentabelle, die Vektoren in Vektoren umwandelt. Mit ihr schreibt und löst man viele lineare Gleichungen auf einmal.

## Rechnen mit Matrizen

Das Element in Zeile $i$ und Spalte $k$ des Produkts ist das Skalarprodukt aus Zeile $i$ der linken und Spalte $k$ der rechten Matrix:

$$(AB)_{ik}=\sum_ja_{ij}b_{jk}$$

Die Spaltenzahl links muss zur Zeilenzahl rechts passen. $A\vec x$ bedeutet: Kombiniere die Spalten von $A$ mit den Gewichten $x_i$. Die Spalten sind also die Bilder der Einheitsvektoren.

| Matrix | Wirkung in der Ebene |
|---|---|
| $\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$ | Drehung um $\varphi$ |
| $\begin{pmatrix}a&0\\0&b\end{pmatrix}$ | Streckung in $x$ und $y$ |
| $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ | Spiegelung an der $x$-Achse |
| $\begin{pmatrix}1&s\\0&1\end{pmatrix}$ | Scherung |

> [!achtung] $AB$ ist meist nicht $BA$
> Erst drehen, dann spiegeln ist etwas anderes als umgekehrt. Beim Transponieren und Invertieren dreht sich die Reihenfolge um: $(AB)^{-1}=B^{-1}A^{-1}$.

## Lineare Gleichungssysteme

$A\vec x=\vec b$ löst man mit dem **Gauß-Verfahren**. Erlaubt ist: Zeilen tauschen, mit einer Zahl ungleich null multiplizieren, ein Vielfaches einer Zeile zu einer anderen addieren. Ziel ist eine Stufenform, die man von unten auflöst.

> [!beispiel] Drei Unbekannte
> $x+y+z=6,\ \ 2x-y+z=3,\ \ x+2y-z=2$
>
> II − 2·I: $-3y-z=-9$. $\ $ III − I: $y-2z=-4$. $\ $ Aus der letzten $y=2z-4$, eingesetzt: $-7z+12=-9$, $z=3$.
>
> Zurück: $y=2$, $x=1$.

![Zwei Gleichungen, drei mögliche Fälle](img/mathe/gleichungssysteme.svg)

| In der Stufenform | Lösungen |
|---|---|
| so viele Stufen wie Unbekannte | genau eine |
| weniger Stufen, kein Widerspruch | unendlich viele, freie Parameter |
| Zeile $0=c$ mit $c\neq0$ | keine |

Die Zahl der Stufen heißt **Rang**.

## Determinante und Inverse

$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc,\qquad\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$

Die Determinante gibt an, um welchen Faktor die Abbildung Flächen oder Volumen verändert. Ein Minus steht für eine Spiegelung. $\det A=0$ heißt, der Raum wird flachgedrückt: Die Matrix ist nicht umkehrbar, das Gleichungssystem nicht eindeutig lösbar.

Für 3×3 gibt es die Regel von Sarrus oder das Spatprodukt der Spalten. Bei größeren bringt man auf Dreiecksform und multipliziert die Diagonale.

## Eigenwerte

$$A\vec v=\lambda\vec v,\qquad\det(A-\lambda E)=0$$

Eigenvektoren ändern unter $A$ nur ihre Länge, nicht ihre Richtung. $\lambda$ ist der Streckfaktor. Anwendungen: Eigenfrequenzen von Bauwerken, Hauptspannungen, Hauptträgheitsachsen, Energieniveaus in der Quantenmechanik.

> [!beispiel] $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$
> $(2-\lambda)^2-1=0$, also $\lambda=3$ und $\lambda=1$. Eigenvektoren $(1,1)$ und $(1,-1)$. Bei symmetrischen Matrizen stehen Eigenvektoren zu verschiedenen Eigenwerten senkrecht aufeinander.

# Differentialgleichungen

In einer Differentialgleichung ist die Unbekannte eine Funktion, gegeben ist ein Zusammenhang mit ihrer Ableitung. Naturgesetze haben fast immer diese Form, weil sie sagen, wie sich etwas ändert.

## Grundbegriffe

Die **Ordnung** ist die höchste vorkommende Ableitung. Eine Gleichung $n$-ter Ordnung hat $n$ freie Konstanten, die man aus Anfangs- oder Randwerten bestimmt. **Linear** heißt, $y$ und seine Ableitungen stehen nur in erster Potenz und nicht miteinander multipliziert. **Homogen** heißt, es gibt keinen Term ohne $y$.

![Richtungsfeld mit drei Lösungen](img/mathe/richtungsfeld.svg)

An jedem Punkt gibt $y'=f(x,y)$ eine Steigung vor. Eine Lösung ist eine Kurve, die diesen Steigungen überall folgt.

## Trennung der Variablen

Lässt sich die Gleichung als $y'=g(x)\,h(y)$ schreiben, bringt man alles mit $y$ nach links:

$$\int\frac{dy}{h(y)}=\int g(x)\,dx$$

> [!beispiel] Wachstum und Zerfall
> $y'=ky$: $\ln|y|=kx+c$, also $y=y_0e^{kx}$. Für $k<0$ ist das der radioaktive Zerfall.

> [!beispiel] Abkühlung
> $\dot T=-k(T-T_U)$ gibt $T=T_U+(T_0-T_U)e^{-kt}$. Fällt der Kaffee in 5 Minuten von 90 auf 70 °C bei 20 °C Raumtemperatur, ist $e^{-5k}=\frac57$. Nach 15 Minuten hat er $20+70\left(\frac57\right)^3=45{,}5$ °C.

## Lineare Gleichung erster Ordnung

Für $y'+a(x)y=b(x)$ löst man zuerst die homogene Gleichung, $y_h=Ce^{-A(x)}$ mit $A'=a$. Dann ersetzt man die Konstante durch eine Funktion $C(x)$ und setzt ein (**Variation der Konstanten**):

$$C'(x)=b(x)\,e^{A(x)}$$

Allgemein gilt: Lösung = alle homogenen Lösungen + eine partikuläre.

> [!beispiel] $y'+y=x$
> $y_h=Ce^{-x}$, $C'=xe^x$, $C=(x-1)e^x$. Lösung: $y=x-1+Ce^{-x}$. Probe: $y'+y=1-Ce^{-x}+x-1+Ce^{-x}=x$.

## Zweite Ordnung, konstante Koeffizienten

Für $y''+py'+qy=0$ setzt man $y=e^{\lambda x}$ ein und erhält $\lambda^2+p\lambda+q=0$:

| Nullstellen | Lösung |
|---|---|
| zwei reelle | $C_1e^{\lambda_1x}+C_2e^{\lambda_2x}$ |
| eine doppelte | $(C_1+C_2x)e^{\lambda x}$ |
| $\alpha\pm i\beta$ | $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

Das sind genau Kriechfall, Grenzfall und Schwingfall der gedämpften [Schwingung](#/physik/schwingungen).

Steht rechts eine Störfunktion, probiert man einen Ansatz gleicher Bauart: Polynom zu Polynom, $e^{kx}$ zu $e^{kx}$, Sinus zu Sinus **und** Kosinus. Löst der Ansatz schon die homogene Gleichung, multipliziert man ihn mit $x$. In der Physik ist das die Resonanz.

> [!achtung] Beim Teilen gehen Lösungen verloren
> Bei $y'=y^2$ teilt man durch $y^2$ und verliert $y=0$. Nullstellen von $h(y)$ immer getrennt notieren.
