# Physikalisch arbeiten

## Erkenntnisprozess

- Induktion: aus vielen Experimenten eine allgemeine Regel ableiten.
- Deduktion: aus der Theorie eine Vorhersage ableiten und im Experiment prüfen.

Beides wechselt sich ab. Eine Theorie lässt sich nie endgültig beweisen, aber widerlegen. Jedes Modell gilt nur in Grenzen: Die Punktmasse beschreibt den Flug eines Balls, nicht seine Drehung.

Supraleitung zeigt den Weg von der Grundlagenforschung zur Technik: 1911 von Kamerlingh Onnes an Quecksilber entdeckt, unterhalb der Sprungtemperatur verschwindet der elektrische Widerstand.

## Größe = Zahl mal Einheit

$$A=\{A\}\cdot[A],\qquad\text{z. B. }t=90\,\text{min}=5400\,\text s$$

Zahl und Einheit werden beide mitgerechnet. Kommt am Ende die falsche Einheit heraus, ist die Rechnung falsch. Diese Einheitenkontrolle findet die meisten Fehler.

| Basisgröße | Einheit |
|---|---|
| Zeit | s |
| Länge | m |
| Masse | kg |
| Temperatur | K |
| Stoffmenge | mol |
| Stromstärke | A |
| Lichtstärke | cd |

Alles andere ist abgeleitet: $1\,\text N=1\,\frac{\text{kg m}}{\text s^2}$, $1\,\text J=1\,\text{Nm}$, $1\,\text W=1\,\frac{\text J}{\text s}$, $1\,\text{Pa}=1\,\frac{\text N}{\text m^2}$.

| T | G | M | k | m | µ | n | p |
|---|---|---|---|---|---|---|---|
| $10^{12}$ | $10^9$ | $10^6$ | $10^3$ | $10^{-3}$ | $10^{-6}$ | $10^{-9}$ | $10^{-12}$ |

> [!beispiel] Amazonas gegen Bleilochtalsperre
> $V=0{,}215\,\text{km}^3$, $\ I=1{,}2\cdot10^5\,\frac{\text m^3}{\text s}$: $\ t=\frac VI=\frac{0{,}215\cdot10^9}{1{,}2\cdot10^5}\,\text s=1{,}8\cdot10^3\,\text s\approx0{,}5$ h.

## Messfehler

- Systematisch: immer in dieselbe Richtung, etwa ein falsch geteilter Maßstab. Wiederholen hilft nicht.
- Zufällig: streut um den wahren Wert. Mitteln vieler Messungen hilft.
- Relativer Fehler: Fehler geteilt durch Messwert, ohne Einheit.

Das Ergebnis bekommt etwa so viele Stellen wie die ungenaueste Eingabe. 5,3 mm und 5,300 mm sind verschiedene Aussagen.

# Geradlinige Bewegung

## Ort, Geschwindigkeit, Beschleunigung

$$x(t)\ \xrightarrow{\text{ableiten}}\ v=\dot x\ \xrightarrow{\text{ableiten}}\ a=\dot v=\ddot x$$

Rückwärts geht es mit Integrieren. In der Ort-Zeit-Kurve ist $v$ die Steigung, in der Geschwindigkeit-Zeit-Kurve ist der Weg die Fläche. Kinematik fragt nur nach dem Ablauf, nicht nach der Ursache.

## Konstante Beschleunigung

$$v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2,\qquad v^2=v_0^2+2a(x-x_0)$$

![Ort, Geschwindigkeit und Beschleunigung](img/physik/bewegung.svg)

Die dritte Formel ist praktisch, wenn die Zeit keine Rolle spielt.

**Freier Fall:** $a=g=9{,}81\,\frac{\text m}{\text s^2}$ für alle Körper gleich, solange der Luftwiderstand fehlt. $h=\frac12gt^2$, $\ v=\sqrt{2gh}$.

> [!beispiel] Fall aus 20 m
> $t=\sqrt{\frac{2h}g}=2{,}02$ s, $\ v=gt=19{,}8\,\frac{\text m}{\text s}\approx71$ km/h.

## Geschwindigkeiten zusammensetzen

Läuft jemand mit $v_2$ auf einem Band, das sich mit $v_1$ bewegt, sieht ein ruhender Beobachter $v=v_1+v_2$. Geschwindigkeiten überlagern sich ungestört, das ist die Grundlage für alle Bewegungen in der Ebene.

# Bewegung in der Ebene

## Vektoren

$$\vec v=\dot{\vec r},\qquad\vec a=\ddot{\vec r},\qquad v=\sqrt{v_x^2+v_y^2+v_z^2}$$

$\vec v$ zeigt immer entlang der Bahntangente. $\vec a$ zerlegt man in zwei Teile:

- tangential: ändert den Betrag der Geschwindigkeit
- normal: ändert die Richtung. Tritt in jeder Kurve auf, auch bei konstantem Tempo.

## Wurf

> [!merke] Unabhängigkeitsprinzip
> Waagerechte und senkrechte Bewegung laufen getrennt ab: $x$ gleichförmig, $z$ mit $-g$ beschleunigt. Eine fallen gelassene und eine waagerecht geworfene Kugel treffen gleichzeitig auf.

![Schräger Wurf bei 30, 45 und 60 Grad](img/physik/wurf.svg)

$$x=v_0\cos\alpha\cdot t,\qquad z=v_0\sin\alpha\cdot t-\tfrac12gt^2$$

Zeit eliminieren gibt eine Parabel:

$$z=x\tan\alpha-\frac{g\,x^2}{2v_0^2\cos^2\alpha}$$

| Größe | Formel |
|---|---|
| Steigzeit | $\frac{v_0\sin\alpha}g$ |
| Steighöhe | $\frac{v_0^2\sin^2\alpha}{2g}$ |
| Wurfweite, gleiche Höhe | $\frac{v_0^2\sin2\alpha}g$, maximal bei 45° |

30° und 60° treffen denselben Punkt, weil $\sin2\alpha$ für beide gleich ist.

## Kreisbewegung

![Geschwindigkeit und Beschleunigung auf dem Kreis](img/physik/kreis.svg)

$$s=r\varphi,\qquad v=\omega r,\qquad\omega=\frac{2\pi}T=2\pi f$$

$$a_r=\frac{v^2}r=\omega^2r\ \text{ zum Mittelpunkt},\qquad a_t=\dot\omega\,r\ \text{ längs der Bahn}$$

> [!beispiel] Zentrifuge mit zehnfacher Fallbeschleunigung
> $a_r=98\,\frac{\text m}{\text s^2}$, $r=5$ m: $\ v=\sqrt{a_rr}=22\,\frac{\text m}{\text s}$, $\ \omega=4{,}4\,\text s^{-1}$, $\ T=1{,}4$ s.

# Newtonsche Axiome und Kräfte

## Die drei Axiome

1. Trägheit: Ohne resultierende Kraft bleibt ein Körper in Ruhe oder gleichförmig geradliniger Bewegung.
2. Grundgesetz: $\vec F=m\vec a$, mit $\vec F$ als Summe aller äußeren Kräfte.
3. Actio = Reactio: Kräfte treten immer paarweise auf, gleich groß und entgegengesetzt.

> [!achtung] Warum heben sich Actio und Reactio nicht auf?
> Weil sie an verschiedenen Körpern angreifen. Addieren darf man nur Kräfte am selben Körper.

> [!merke] Vorgehen in der Dynamik
> Körper freischneiden, alle Kräfte einzeichnen, Achsen festlegen, $\sum F=ma$ für jede Richtung aufschreiben, auflösen.

## Wichtige Kräfte

| Kraft | Formel |
|---|---|
| Gewicht | $F=mg$ |
| Feder | $F=-kx$, immer zur Ruhelage |
| Gravitation | $F=G\frac{m_1m_2}{r^2}$, $\ G=6{,}67\cdot10^{-11}\,\frac{\text m^3}{\text{kg s}^2}$ |
| Zwangskraft | so groß, wie die Unterlage oder das Seil gerade halten muss |

Gewicht ist Gravitation: $g=\frac{GM_E}{R^2}$. Umgestellt kann man damit die Erde wiegen: $M_E=\frac{gR^2}G=6{,}0\cdot10^{24}$ kg.

> [!beispiel] Atwoodsche Fallmaschine
> Zwei Massen $M$ am Seil über einer Rolle, rechts zusätzlich $m'$. Es zieht nur $m'g$, bewegt wird aber alles: $a=\frac{m'}{2M+m'}\,g$.

## Radialkraft

Wer auf einer Kreisbahn bleiben soll, braucht eine Kraft zum Mittelpunkt:

$$F_r=m\frac{v^2}r=m\omega^2r$$

Das ist keine neue Kraftart, sondern eine Aufgabe, die eine vorhandene Kraft übernimmt: Reibung in der Kurve, Gravitation beim Mond, das Seil beim Hammerwerfen. Fällt sie weg, fliegt der Körper tangential weiter, nicht nach außen.

## Kraftstoß und Impuls

$$\int\vec F\,dt=m\vec v_2-m\vec v_1=\Delta\vec p$$

Dieselbe Impulsänderung über längere Zeit bedeutet weniger Kraft. Darum schützen Knautschzone und Airbag.

# Reibung und schiefe Ebene

## Haften und Gleiten

$$F_\text{Haft}\le\mu_0F_n,\qquad F_\text{Gleit}=\mu F_n,\qquad\mu<\mu_0$$

Haftreibung passt sich an: Sie ist genau so groß wie nötig, bis zum Höchstwert. Gleitreibung hat einen festen Wert und wirkt gegen die Relativbewegung. Beide hängen nicht von der Auflagefläche ab.

| Paarung | $\mu_0$ | $\mu$ |
|---|---|---|
| Stahl auf Stahl, trocken | 0,15 | 0,03–0,09 |
| Gummi auf Asphalt | 0,9 | 0,85, nass 0,45 |

## Schiefe Ebene

![Kräfte am Hang](img/physik/hang.svg)

Achsen entlang und senkrecht zum Hang legen:

- Hangabtrieb: $mg\sin\alpha$
- Normalkraft: $mg\cos\alpha$

$$a=g(\sin\alpha-\mu\cos\alpha)$$

Die Masse kürzt sich heraus. Der Körper beginnt zu rutschen, sobald $\tan\alpha>\mu_0$. So misst man $\mu_0$ mit einem Brett.

**Reibungskegel:** Drückt eine Kraft steiler als der Reibungswinkel $\arctan\mu_0$ auf die Unterlage, hält der Körper bei beliebiger Kraft. Darum darf man eine Leiter nicht zu flach stellen.

## Seil um einen Poller

$$F_1=F_0\,e^{\mu_0\varphi}$$

> [!beispiel] Drei Windungen, $\mu_0=0{,}75$
> $e^{0{,}75\cdot6\pi}=1{,}4\cdot10^6$. Ein Mensch hält damit ein Schiff.

**Antrieb:** Eine Lokomotive kann höchstens $F=\mu_0mg$ ziehen, mit $m$ als Last auf den angetriebenen Achsen. Rutschen die Räder, gilt nur noch das kleinere $\mu$.

# Arbeit, Energie, Leistung

## Arbeit und Leistung

$$W=\int\vec F\cdot d\vec r\quad(=Fs\cos\alpha\text{ bei konstanter Kraft}),\qquad P=\frac{dW}{dt}=\vec F\cdot\vec v$$

Senkrecht zum Weg wird keine Arbeit verrichtet. Ein Gewicht nur zu halten ist anstrengend, aber physikalisch keine Arbeit.

> [!beispiel] 75 kg auf einen 2000 m hohen Berg
> $W=mgh=1{,}5\cdot10^6$ J $\approx0{,}4$ kWh. Aus der Steckdose kostet das ein paar Cent.

## Energieformen

| Energie | Formel |
|---|---|
| kinetisch | $\frac12mv^2$ |
| Höhe | $mgh$ |
| Feder | $\frac12kx^2$ |
| Gravitation | $-G\frac{m_1m_2}r$, Nullpunkt im Unendlichen |

Potentielle Energie gibt es nur für konservative Kräfte: Die Arbeit hängt nur von Anfang und Ende ab und kommt vollständig zurück. Reibung ist nicht konservativ.

## Energieerhaltung

$$\boxed{E_\text{kin}+E_\text{pot}=\text{const}}\qquad\text{wenn nur konservative Kräfte Arbeit verrichten}$$

Mit Reibung: $E_\text{vorher}=E_\text{nachher}+W_\text{Reibung}$.

> [!merke] Wann Energie statt Newton?
> Wenn nur Anfang und Ende interessieren, nicht der Verlauf oder die Zeit.

![Loopingbahn](img/physik/looping.svg)

> [!beispiel] Wie hoch muss man für den Looping starten?
> Im höchsten Punkt muss das Gewicht höchstens die Radialkraft liefern: $mg\le\frac{mv^2}r$, also $v^2\ge gr$.
>
> Energiesatz vom Start (Höhe $h$ über dem tiefsten Punkt) bis oben ($2r$): $v^2=2g(h-2r)$.
>
> Zusammen: $h\ge\frac52r$. Eine rollende Kugel braucht mehr, weil ein Teil der Energie in die Drehung geht.

# Impuls und Stoß

## Impulserhaltung

$$\sum\vec p_i=\text{const}\qquad\text{ohne äußere Kräfte}$$

Innere Kräfte heben sich paarweise auf. Der Impulssatz gilt deshalb auch dann, wenn mechanische Energie verloren geht, er ist allgemeiner als der Energiesatz.

**Schwerpunkt:** $\vec r_M=\frac{\sum m_i\vec r_i}{\sum m_i}$. Er bewegt sich so, als wäre alle Masse dort vereint und alle äußeren Kräfte griffen dort an. Eine explodierende Rakete: Die Trümmer fliegen auseinander, ihr Schwerpunkt folgt weiter der Wurfparabel.

## Zwei Grenzfälle

![Elastischer und unelastischer Stoß gleicher Massen](img/physik/stoss.svg)

| | elastisch | vollkommen unelastisch |
|---|---|---|
| Impuls erhalten | ja | ja |
| kinetische Energie erhalten | ja | nein |
| danach | getrennt | gemeinsam |

**Unelastisch:** $\ v'=\dfrac{m_1v_1+m_2v_2}{m_1+m_2}$, $\quad$ Verlust $\ \Delta E=\dfrac{m_1m_2}{2(m_1+m_2)}(v_1-v_2)^2$

**Elastisch:**

$$v_1'=\frac{(m_1-m_2)v_1+2m_2v_2}{m_1+m_2},\qquad v_2'=\frac{(m_2-m_1)v_2+2m_1v_1}{m_1+m_2}$$

| Sonderfall ($v_2=0$) | Ergebnis |
|---|---|
| gleiche Massen | Geschwindigkeitstausch |
| leicht gegen schwer | leichte prallt mit $-v_1$ zurück |
| schwer gegen leicht | leichte fliegt mit $2v_1$ davon |

> [!beispiel] Ballistisches Pendel
> Ein Geschoss bleibt im Klotz stecken: erst Impulssatz (unelastisch), danach Energiesatz beim Ausschwingen: $v_1=\frac{m_1+m_2}{m_1}\sqrt{2gh}$. Beide Sätze auf den ganzen Vorgang anzuwenden wäre falsch.

## Rakete

Ausgestoßener Treibstoff trägt Impuls nach hinten, die Rakete bekommt ihn nach vorn:

$$v=v_0+v_T\ln\frac{m_0}m,\qquad F_\text{Schub}=\dot m\,v_T$$

> [!beispiel] Reicht eine Stufe?
> $v_T=2{,}0$ km/s, Treibstoff = 6 × Leermasse: $v_B=2{,}0\cdot\ln7=3{,}9$ km/s. Für die Umlaufbahn braucht man $\sqrt{gR}=7{,}9$ km/s. Deshalb mehrere Stufen.

# Starrer Körper im Gleichgewicht

## Freiheitsgrade

Eine Punktmasse im Raum hat 3 Freiheitsgrade, ein starrer Körper 6: drei Verschiebungen und drei Drehungen.

## Drehmoment

$$\vec M=\vec r\times\vec F,\qquad M=F\cdot a$$

![Hebelarm und Wirkungslinie](img/physik/drehmoment.svg)

$a$ ist der senkrechte Abstand der Wirkungslinie vom Drehpunkt. Entlang ihrer Wirkungslinie darf man eine Kraft verschieben, quer dazu nicht. Ein **Kräftepaar** (zwei gleich große, entgegengesetzte Kräfte) dreht nur und hat um jeden Punkt dasselbe Moment.

**Kreuzprodukt:** steht senkrecht auf beiden Vektoren, rechte Hand: Daumen $\vec r$, Zeigefinger $\vec F$, Mittelfinger $\vec M$. Reihenfolge tauschen dreht das Vorzeichen.

## Gleichgewicht

$$\sum\vec F=0\qquad\text{und}\qquad\sum\vec M=0$$

> [!beispiel] Balken auf zwei Stützen
> Schwerpunkt $l_1$ von Stütze 1 und $l_2$ von Stütze 2 entfernt. Momente um Stütze 1: $F_2=G\frac{l_1}l$, um Stütze 2: $F_1=G\frac{l_2}l$. Die nähere Stütze trägt mehr.

Ausführlich mit Lagern und Fachwerken: [Technische Mechanik](#/tm).

## Stabil, labil, indifferent

| | $E_p$ hat | nach kleiner Störung |
|---|---|---|
| stabil | Minimum, $E_p''>0$ | kehrt zurück |
| labil | Maximum, $E_p''<0$ | entfernt sich weiter |
| indifferent | konstant | bleibt, wo er ist |

![Drei Arten von Gleichgewicht](img/physik/gleichgewichtsarten.svg)

**Kippen:** Eine Kraft $F$ in Höhe $h$ kippt den Körper, wenn $Fh>Gb$ mit $b$ als Abstand vom Schwerpunktlot zur Kippkante. Standfest ist, was schwer, breit und niedrig ist.

# Drehbewegung

## Alles hat eine Entsprechung

| Translation | Rotation |
|---|---|
| Weg $x$ | Winkel $\varphi$ |
| $v=\dot x$ | $\omega=\dot\varphi$ |
| $a$ | $\alpha=\dot\omega$ |
| Masse $m$ | Trägheitsmoment $J$ |
| Kraft $F=ma$ | Drehmoment $M=J\alpha$ |
| $\frac12mv^2$ | $\frac12J\omega^2$ |
| $P=Fv$ | $P=M\omega$ |
| Impuls $p=mv$ | Drehimpuls $L=J\omega$ |

Wer die linke Spalte kann, kann die rechte.

## Trägheitsmoment

$$J=\int r^2\,dm$$

Der Abstand geht quadratisch ein: Masse weit außen macht träge.

| Körper, Achse durch den Schwerpunkt | $J_S$ |
|---|---|
| dünner Hohlzylinder | $mR^2$ |
| Vollzylinder, Scheibe | $\frac12mR^2$ |
| Vollkugel | $\frac25mR^2$ |
| dünne Hohlkugel | $\frac23mR^2$ |
| Stab, quer | $\frac1{12}ml^2$ |

Steiner für jede parallele Achse im Abstand $s$ vom Schwerpunkt:

$$J_A=J_S+ms^2$$

> [!beispiel] Stab um sein Ende
> $\frac1{12}ml^2+m\left(\frac l2\right)^2=\frac13ml^2$.

## Rollen

Beim Rollen ohne Rutschen gilt $v=\omega R$. Die Energie teilt sich auf:

$$E=\tfrac12mv^2+\tfrac12J_S\omega^2,\qquad a=\frac{g\sin\alpha}{1+\frac{J_S}{mR^2}}$$

| Körper | $a$ am Hang |
|---|---|
| gleitende Punktmasse, reibungsfrei | $g\sin\alpha$ |
| Kugel | $\frac57g\sin\alpha$ |
| Vollzylinder | $\frac23g\sin\alpha$ |
| Hohlzylinder | $\frac12g\sin\alpha$ |

Masse und Radius spielen keine Rolle, nur die Form. Die Kugel gewinnt jedes Rennen gegen Zylinder.

# Drehimpuls und Kreisel

## Drehimpulserhaltung

$$\vec L=J\vec\omega,\qquad\vec M=\frac{d\vec L}{dt}$$

Ohne äußeres Drehmoment bleibt $\vec L$ nach Betrag und Richtung konstant.

> [!beispiel] Pirouette
> Arme anziehen verkleinert $J$, also muss $\omega$ steigen: $J_1\omega_1=J_2\omega_2$. Die Rotationsenergie $\frac{L^2}{2J}$ wächst dabei. Sie kommt aus der Muskelarbeit beim Anziehen.

Derselbe Effekt: Eine kollabierende Gaswolke dreht sich immer schneller, so entstand die Scheibe des Sonnensystems.

## Präzession

Wirkt ein Drehmoment quer zu $\vec L$, ändert sich nur die Richtung. Der Kreisel kippt nicht, sondern weicht seitlich aus:

$$\omega_P=\frac ML=\frac{mgs}{J\omega}$$

![Präzession eines Kreisels](img/physik/praezession.svg)

Je schneller er rotiert, desto langsamer die Präzession.

**Anwendung:** Der Kreiselkompass stellt sich durch die Erddrehung nach geographisch Nord ein, ohne Magnetfeld. Raumsonden richten sich mit Schwungrädern aus.

# Schwingungen

## Harmonische Schwingung

> [!merke] Wann schwingt etwas harmonisch?
> Wenn die rücktreibende Kraft proportional zur Auslenkung ist. Dann gilt immer $\ddot x+\omega_0^2x=0$ mit der Lösung $x=x_m\cos(\omega_0t+\varphi)$.

![Ort, Geschwindigkeit und Beschleunigung der Schwingung](img/physik/harmonische-schwingung.svg)

$\omega_0$ liest man direkt aus der Gleichung ab, zum Beispiel aus $m\ddot x=-kx$: $\omega_0^2=\frac km$.

| System | Schwingungsdauer |
|---|---|
| Feder | $T=2\pi\sqrt{\frac mk}$ |
| mathematisches Pendel | $T=2\pi\sqrt{\frac lg}$ |
| physikalisches Pendel | $T=2\pi\sqrt{\frac{J_A}{mgs}}$ |
| Drehschwingung | $T=2\pi\sqrt{\frac{J_A}D}$ |
| elektrischer Schwingkreis | $T=2\pi\sqrt{LC}$ |

$T$ hängt nicht von der Amplitude ab, beim Pendel nur für kleine Winkel ($\sin\varphi\approx\varphi$) und dann auch nicht von der Masse.

$v$ ist in der Mitte maximal ($x_m\omega$), $a$ an den Umkehrpunkten ($x_m\omega^2$). Energie pendelt zwischen kinetisch und potentiell, die Summe ist $\frac12kx_m^2$.

## Dämpfung

$$\ddot x+2\delta\dot x+\omega_0^2x=0,\qquad\delta=\frac r{2m}\ \text{ bei }F_R=-rv$$

![Drei Fälle der Dämpfung](img/physik/daempfung.svg)

| Fall | Bedingung | Verhalten |
|---|---|---|
| Schwingfall | $\delta<\omega_0$ | $x=x_Ae^{-\delta t}\cos(\omega t+\varphi)$, $\ \omega=\sqrt{\omega_0^2-\delta^2}$ |
| aperiodischer Grenzfall | $\delta=\omega_0$ | schnellste Rückkehr ohne Überschwingen |
| Kriechfall | $\delta>\omega_0$ | langsame Rückkehr |

Stoßdämpfer legt man nahe an den Grenzfall. Logarithmisches Dekrement: $\Lambda=\ln\frac{x(t)}{x(t+T)}=\delta T$.

## Erzwungene Schwingung und Resonanz

Treibt man mit $\omega$ an, schwingt das System nach dem Einschwingen mit der Anregungsfrequenz:

$$x_m=\frac{F_m/m}{\sqrt{(\omega_0^2-\omega^2)^2+4\delta^2\omega^2}},\qquad\omega_R=\sqrt{\omega_0^2-2\delta^2}$$

![Resonanzkurven für verschiedene Dämpfung](img/physik/resonanz.svg)

Bei wenig Dämpfung wird die Amplitude nahe $\omega_0$ riesig. Langsam angeregt schwingt das System mit, bei Resonanz hinkt es 90° hinterher, weit darüber schwingt es gegenläufig.

# Wellen

## Was sich ausbreitet

Eine Welle transportiert Energie und Impuls, keine Materie. Jeder Punkt schwingt nur um seine Ruhelage.

![Transversal- und Longitudinalwelle](img/physik/welle.svg)

- Transversal: Schwingung quer zur Ausbreitung (Licht, Seil, S-Wellen)
- Longitudinal: längs (Schall, P-Wellen)

$$A=A_0\cos(\omega t-kx+\varphi),\qquad\omega=\frac{2\pi}T,\quad k=\frac{2\pi}\lambda,\qquad\boxed{c=\lambda f}$$

Minus vor $kx$ heißt: läuft nach $+x$. Beim Wechsel des Mediums bleibt $f$ gleich, $c$ und $\lambda$ ändern sich.

**Phasengeschwindigkeit** $c=\frac\omega k$, **Gruppengeschwindigkeit** $v_G=\frac{d\omega}{dk}$ (so schnell läuft ein Wellenpaket). Beide sind verschieden, wenn $c$ von $\lambda$ abhängt: **Dispersion**.

## Überlagerung

Wellen durchdringen sich, ihre Auslenkungen addieren sich.

![Stehende Wellen auf einer Saite](img/physik/stehende-welle.svg)

- Verstärkung: Gangunterschied $m\lambda$
- Auslöschung: Gangunterschied $\left(m+\frac12\right)\lambda$
- Stehende Welle: zwei gegenläufige gleiche Wellen, feste Knoten im Abstand $\frac\lambda2$. Saite mit festen Enden: $l=n\frac\lambda2$, daher nur bestimmte Töne.

Doppler-Effekt (Schall, bewegte Quelle): $f'=\frac f{1\mp v/c}$, Minus beim Näherkommen. Bei Licht führt er zur Rotverschiebung ferner Galaxien.

# Verformung fester Körper

## Spannung und Dehnung

$$\sigma=\frac{F_n}A,\qquad\tau=\frac{F_t}A$$

![Spannungs-Dehnungs-Kurve eines zähen Metalls](img/physik/spannung-dehnung.svg)

Senkrecht zur Fläche: **Normalspannung**. In der Fläche: **Schubspannung**.

**Hooke:** Bei kleiner Belastung ist die Verformung proportional zur Spannung. Darüber verformt sich der Körper bleibend (plastisch), bis er reißt.

| Verformung | Gesetz | Konstante |
|---|---|---|
| Dehnung | $\frac{\Delta l}l=\frac\sigma E$ | Elastizitätsmodul $E$ |
| Kompression | $\frac{\Delta V}V=-\frac pK$ | Kompressionsmodul $K$ |
| Scherung | $\gamma=\frac\tau G$ | Schubmodul $G$ |

$E$: Stahl $2\cdot10^{11}$ Pa, Blei $1{,}8\cdot10^{10}$ Pa.

**Querkontraktion:** Was länger wird, wird dünner: $\frac{\Delta d}d=-\mu\frac{\Delta l}l$ mit der Poisson-Zahl $0<\mu<\frac12$. Für isotrope Stoffe genügen zwei Konstanten: $K=\frac E{3(1-2\mu)}$, $\ G=\frac E{2(1+\mu)}$.

## Biegung und Torsion

- Einseitig eingespannter Stab, Kraft am Ende: $\delta=\frac{Fl^3}{3EJ_F}$. Doppelte Länge, achtfache Durchbiegung. In der Mitte liegt die spannungsfreie neutrale Faser.
- Verdrillter Stab: $\varphi=\frac{2l}{\pi Gr^4}M$. Der Radius geht mit der vierten Potenz ein.

> [!beispiel] Behinderte Wärmedehnung
> Stahlstab, 10 m, 100 cm², eingespannt, +30 K. Ohne Einspannung würde er 3 mm länger. Nötig sind $\sigma=E\alpha\Delta T=60$ MPa, also $F=6\cdot10^5$ N. Er knickt vorher aus.

# Ruhende Flüssigkeiten und Gase

## Druck

$$p=\frac FA$$

![Hydraulische Presse](img/physik/hydraulik.svg)

Druck wirkt in alle Richtungen gleich, er ist ein Skalar. Hydraulik: gleicher Druck, verschiedene Flächen: $F_2=\frac{A_2}{A_1}F_1$. Gewonnen wird Kraft, nicht Energie, der kleine Kolben muss weiter.

## Schweredruck

$$p=p_0+\varrho gh$$

Nur die Tiefe zählt, nicht die Form des Gefäßes (hydrostatisches Paradoxon). 10 m Wasser entsprechen rund 1 bar.

In Gasen nimmt die Dichte mit der Höhe ab. Bei konstanter Temperatur gilt die barometrische Höhenformel:

$$p=p_0\,e^{-\frac{\varrho_0gz}{p_0}},\qquad\frac{p_0}{\varrho_0g}\approx8\,\text{km}$$

Alle 5,5 km halbiert sich der Luftdruck.

## Auftrieb

![Auftrieb entsteht durch den Druckunterschied](img/physik/auftrieb.svg)

> [!merke] Archimedes
> Die Auftriebskraft ist so groß wie das Gewicht der verdrängten Flüssigkeit: $F_A=\varrho_FVg$.

Sie entsteht, weil der Druck unten größer ist als oben. Schwimmen, Schweben, Sinken: Vergleich der mittleren Dichten.

> [!beispiel] Eisberg
> $\varrho_\text{Eis}V=\varrho_\text{Wasser}V_\text{unter}$: mit 917 und 1025 kg/m³ liegen $89\,\%$ unter Wasser. Dieselbe Überlegung erklärt die Isostasie in der Geologie.

**Stabil schwimmen:** Das Metazentrum muss über dem Schwerpunkt liegen, dann richtet das Kräftepaar aus Gewicht und Auftrieb das Schiff wieder auf.

**Oberflächenspannung:** $\sigma=\frac{dW}{dA}$, Energie pro neu geschaffener Fläche. Darum sind Tropfen rund.

# Strömungen

## Ideale Flüssigkeit

Annahme: keine Reibung, nicht zusammendrückbar.

**Kontinuität:** Was hineinfließt, fließt heraus: $A_1v_1=A_2v_2$. Enge Stelle heißt schnell.

Bernoulli ist der Energiesatz pro Volumen:

$$\boxed{p+\varrho gz+\tfrac\varrho2v^2=\text{const}}$$

> [!merke] Schnell heißt niedriger Druck
> In der Engstelle steigt $v$, also muss der statische Druck $p$ sinken. Das hebt Dächer im Sturm ab.

$\frac\varrho2v^2$ heißt Staudruck. Das Prandtl-Rohr misst Gesamtdruck minus statischen Druck und damit die Geschwindigkeit, so auch im Flugzeug.

![Ausfluss aus einem Behälter](img/physik/ausfluss.svg)

> [!beispiel] Loch im Tank (Torricelli)
> Oben und am Loch herrscht Luftdruck: $v=\sqrt{2gh}$. So schnell, als wäre das Wasser die Höhe $h$ frei gefallen.

## Reale Flüssigkeit

Zwischen Schichten verschiedener Geschwindigkeit wirkt innere Reibung: $F_R=\eta A\frac{dv}{dh}$. $\eta$ ist die **Viskosität**. Sie sinkt bei Flüssigkeiten mit steigender Temperatur, bei Gasen steigt sie.

| Gesetz | Formel | gilt für |
|---|---|---|
| Hagen-Poiseuille | $\dot V=\frac{\pi r^4\Delta p}{8\eta l}$ | laminare Rohrströmung |
| Stokes | $F=6\pi\eta rv$ | kleine langsame Kugel |
| Luftwiderstand | $F=c_w\frac\varrho2v^2A$ | turbulente Umströmung |

Im Rohr geht der Radius mit der vierten Potenz ein: doppelter Radius, 16-facher Durchfluss.

Beim Luftwiderstand wächst die nötige Leistung mit $v^3$: doppeltes Tempo, achtfache Leistung.

> [!beispiel] Schlamm setzt sich ab
> Endgeschwindigkeit aus Gewicht = Auftrieb + Stokes: $v=\frac{2(\varrho_K-\varrho_F)gr^2}{9\eta}$. Für $r=0{,}1$ µm und 2,5 g/cm³ in Wasser sind das etwa 0,1 mm pro Stunde. Ton bleibt darum lange in Schwebe.

## Laminar oder turbulent

$$Re=\frac{\varrho vl}\eta$$

![Laminare und turbulente Rohrströmung](img/physik/rohrstroemung.svg)

Verhältnis von Trägheit zu Zähigkeit. Im Rohr kippt die Strömung bei $Re\approx2300$ ins Turbulente. Strömungen mit gleicher Reynolds-Zahl sind ähnlich, deshalb darf man im Windkanal mit Modellen messen.

# Beschleunigte Bezugssysteme

## Inertialsysteme

Systeme, die sich mit konstanter Geschwindigkeit gegeneinander bewegen, sind mechanisch nicht zu unterscheiden. Im ruhig fahrenden Zug fällt ein Stein senkrecht, vom Bahnsteig aus gesehen auf einer Parabel. Beide haben recht, beide brauchen nur die Schwerkraft.

## Trägheitskraft

In einem beschleunigten System stimmt $F=ma$ nur, wenn man eine Zusatzkraft einführt:

$$\vec F_T=-m\vec a_\text{System}$$

Sie hat keine Gegenkraft und existiert nur für mitbewegte Beobachter. Bremst der Bus, wirst du nach vorn „gezogen“. Von außen gesehen fährst du einfach weiter.

## Drehende Systeme

| Kraft | Formel | wirkt |
|---|---|---|
| Zentrifugalkraft | $m\omega^2r$ | nach außen |
| Corioliskraft | $2m\,\vec v\times\vec\omega$ | nur auf Bewegtes, quer zu $\vec v$ |

![Coriolis-Ablenkung um ein Tief](img/physik/coriolis.svg)

> [!achtung] Radialkraft oder Zentrifugalkraft
> Von außen betrachtet gibt es nur die Radialkraft nach innen. Die Zentrifugalkraft kommt nur im mitdrehenden System vor. Nie beide in dieselbe Skizze.

Auf der Erde lenkt die Corioliskraft auf der Nordhalbkugel nach rechts ab. Luft, die in ein Tief strömt, umkreist es deshalb gegen den Uhrzeigersinn. Das Foucaultsche Pendel dreht seine Schwingungsebene in $\frac{1\,\text d}{\sin\varphi}$, in Dresden in 1,28 Tagen, und beweist so die Erddrehung.

# Temperatur und Ausdehnung

## Was Temperatur ist

Ein Maß für die mittlere Energie der ungeordneten Teilchenbewegung. Körper in Kontakt nehmen nach genügend langer Zeit dieselbe Temperatur an. Metall fühlt sich trotzdem kälter an als Styropor, weil es die Wärme der Hand schneller ableitet.

$$T=\vartheta+273{,}15\,\text K$$

**Absoluter Nullpunkt:** Trägt man das Volumen von Gasen gegen die Temperatur auf, treffen sich alle Geraden bei $-273{,}15$ °C.

> [!achtung] In Gasgesetzen immer Kelvin
> Nur bei Temperaturdifferenzen ist es egal.

## Ausdehnung

$$\Delta l=\alpha\,l_0\,\Delta T,\qquad\Delta V=\gamma\,V_0\,\Delta T,\qquad\gamma\approx3\alpha\ \text{(isotrope Festkörper)}$$

| Stoff | $\alpha$ in $10^{-6}\,\text K^{-1}$ |
|---|---|
| Aluminium | 23 |
| Kupfer | 14 |
| Eisen | 12 |
| Jenaer Geräteglas | 3,3 |
| Invar | 2 |
| Quarzglas | 0,4 |

Beim idealen Gas ist $\gamma=\frac1{273{,}15\,\text K}$ für alle Gase gleich.

- Bimetall krümmt sich zur Seite mit dem kleineren $\alpha$.
- Stahl und Beton haben fast gleiches $\alpha$, nur deshalb hält Stahlbeton.
- Dickes Glas springt bei heißem Wasser, weil sich nur die Innenseite ausdehnt.

**Anomalie des Wassers:** größte Dichte bei 4 °C. Seen frieren von oben zu, unten bleibt es bei 4 °C.

# Wärme und Phasenübergänge

## Wärmemenge

$$Q=mc\,\Delta T$$

Temperatur ist ein Zustand, Wärme ist übertragene Energie. Eine Tasse mit 90 °C enthält weniger Energie als eine Badewanne mit 30 °C.

| Stoff | $c$ in $\frac{\text{kJ}}{\text{kg K}}$ |
|---|---|
| Wasser | 4,19 |
| Magnesium | 1,00 |
| Eisen | 0,46 |
| Kupfer | 0,38 |
| Blei | 0,13 |

Wasser speichert ungewöhnlich viel, deshalb ist das Klima am Meer mild.

**Dulong-Petit:** Pro **Mol** haben schwere feste Elemente alle fast denselben Wert, $3R=24{,}9\,\frac{\text J}{\text{mol K}}$. Jedes Atom schwingt in drei Richtungen, mit kinetischer und potentieller Energie.

## Mischen

Im isolierten Gefäß gilt: abgegebene = aufgenommene Wärme.

$$(m_1c_W+C_K)(T_M-T_1)=m_2c_2(T_2-T_M)$$

$C_K$ ist die Wärmekapazität des Kalorimeters selbst.

> [!beispiel] Kupfer in Wasser
> 100 g Kupfer mit 90 °C in 100 g Wasser mit 20 °C, Gefäß vernachlässigt: $T_M=\frac{0{,}1\cdot4{,}19\cdot20+0{,}1\cdot0{,}383\cdot90}{0{,}1\cdot4{,}19+0{,}1\cdot0{,}383}=25{,}9$ °C. Mit Wasser statt Kupfer wären es 55 °C.

## Phasenübergänge

$$Q=m\,q$$

![Heizkurve von Wasser](img/physik/heizkurve.svg)

Während des Übergangs bleibt $T$ konstant, die Energie löst die Bindungen. Für Wasser: Schmelzen 332, Verdampfen 2253 $\frac{\text{kJ}}{\text{kg}}$. Darum kühlt Schwitzen so gut.

> [!merke] In Etappen rechnen
> Eis erwärmen, schmelzen, Wasser erwärmen, verdampfen. Jede Etappe einzeln, dann addieren.

# Wärmeübertragung

## Drei Wege

| Weg | braucht Materie? | Wärmestrom |
|---|---|---|
| Leitung | ja, ruhend | $\dot Q=\lambda A\frac{\Delta T}l$ |
| Konvektion | ja, strömend | $\dot Q=\dot m\,c\,\Delta T$ |
| Strahlung | nein | $\dot Q\sim A(T_1^4-T_2^4)$ |

Von selbst fließt Wärme immer von warm nach kalt. Im Weltraum bleibt nur die Strahlung.

| Stoff | $\lambda$ in $\frac{\text W}{\text{K m}}$ |
|---|---|
| Kupfer | 399 |
| Eisen | 81 |
| Beton | 2,1 |
| Glas | 0,7–1,4 |
| Wasser | 0,6 |
| Holz, quer | 0,11–0,20 |
| Luft, Styropor | 0,025–0,04 |

Dämmung beruht fast immer auf ruhender Luft: Daunen, Schaumstoff, Doppelfenster.

## Durch eine Wand

An jeder Grenzfläche kommt ein Übergangswiderstand dazu: $\dot Q=\alpha A\Delta T$. Alle Widerstände addieren sich wie in einer Reihenschaltung:

$$\dot Q=kA\,\Delta T,\qquad\frac1k=\sum_i\frac{l_i}{\lambda_i}+\sum_j\frac1{\alpha_j}$$

![Temperaturverlauf durch eine gedämmte Wand](img/physik/wand.svg)

Im stationären Zustand fließt durch jede Schicht derselbe Wärmestrom. Der größte Temperatursprung liegt über der Schicht, die am besten dämmt.

> [!beispiel] Kesselstein
> Ohne: $k_0=40\,\frac{\text W}{\text{K m}^2}$. Mit 1 mm Kesselstein ($\lambda=0{,}02$): $\frac1k=\frac1{40}+\frac{0{,}001}{0{,}02}=0{,}075$, also $k=13$. Ein Millimeter kostet zwei Drittel der Wirkung.

# Ideales Gas

## Zustandsgleichung

Modell: Teilchen ohne Eigenvolumen, ohne Anziehung. Gut für normale Gase bei geringem Druck.

$$\boxed{pV=nRT=mR'T},\qquad R=8{,}314\,\tfrac{\text J}{\text{mol K}},\quad R'=\frac RM$$

Bei fester Gasmenge: $\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}$. Bei 0 °C und 1,013 bar nimmt 1 mol 22,4 L ein.

> [!beispiel] Dichte von Luft bei 0 °C
> $\varrho=\frac{pM}{RT}=\frac{101325\cdot0{,}029}{8{,}314\cdot273{,}15}=1{,}29\,\frac{\text{kg}}{\text m^3}$.

## Zustandsänderungen

![Zustandsänderungen im p-V-Diagramm](img/physik/pv.svg)

| Vorgang | konstant | Gesetz | vom Gas verrichtete Arbeit |
|---|---|---|---|
| isobar | $p$ | $\frac VT$ | $p(V_2-V_1)$ |
| isochor | $V$ | $\frac pT$ | $0$ |
| isotherm | $T$ | $pV$ | $nRT\ln\frac{V_2}{V_1}$ |
| adiabatisch | keine Wärme | $pV^\kappa$ | $\frac{p_1V_1-p_2V_2}{\kappa-1}$ |

$\kappa=\frac{c_p}{c_V}$, für Luft 1,4. Die Adiabate verläuft steiler als die Isotherme, weil sich das Gas beim Ausdehnen zusätzlich abkühlt.

> [!merke] Arbeit ist Fläche
> $W=\int p\,dV$ ist die Fläche unter der Kurve. Bei einem Kreisprozess ist es die umschlossene Fläche: im Uhrzeigersinn gibt die Maschine Arbeit ab, dagegen nimmt sie Arbeit auf.

> [!achtung] Vorzeichen
> Es gibt zwei Konventionen: Entweder zählt die Arbeit positiv, die das Gas abgibt ($W=+\int p\,dV$, wie in der Tabelle), oder die zugeführte Arbeit ($W=-\int p\,dV$, passend zu $\Delta U=Q+W$). Zu Beginn festlegen.

# Hauptsätze und Wärmekraftmaschinen

## Erster Hauptsatz

$$\Delta U=Q+W$$

Die innere Energie ändert sich nur durch zugeführte Wärme und zugeführte Arbeit. Energie entsteht nicht aus dem Nichts, es gibt kein Perpetuum mobile erster Art. Beim idealen Gas hängt $U$ nur von der Temperatur ab: $\Delta U=mc_V\Delta T$.

| Vorgang | Folge |
|---|---|
| isochor | $\Delta U=Q$ |
| isotherm | $\Delta U=0$, also $Q=-W$ |
| adiabatisch | $\Delta U=W$, Komprimieren erwärmt |

**Warum $c_p>c_V$?** Bei konstantem Druck dehnt sich das Gas aus und verrichtet Arbeit, dafür braucht es zusätzliche Wärme: $c_p-c_V=R'$.

## Zweiter Hauptsatz

$$dS=\frac{\delta Q_\text{rev}}T,\qquad\Delta S\ge0\ \text{ im abgeschlossenen System}$$

Wärme fließt nie von selbst von kalt nach warm, und keine Maschine wandelt Wärme vollständig in Arbeit um. Der erste Hauptsatz sagt, was möglich ist, der zweite, in welche Richtung es läuft.

## Carnot

Zwei Isothermen, zwei Adiabaten. Keine Maschine zwischen denselben Temperaturen ist besser:

![Carnot-Prozess](img/physik/carnot.svg)

$$\eta=\frac{T_h-T_t}{T_h}=1-\frac{T_t}{T_h}$$

> [!beispiel] Kraftwerk
> 550 °C und 25 °C: $\eta=1-\frac{298}{823}=64\,\%$ als Obergrenze. Mit 25 °C statt 298 K gerechnet käme Unsinn heraus.

Rückwärts betrieben wird daraus eine Wärmepumpe, $\varepsilon_W=\frac{T_h}{T_h-T_t}$, oder ein Kühlschrank, $\varepsilon_K=\frac{T_t}{T_h-T_t}$. Je kleiner der Temperaturunterschied, desto effizienter. Darum passt die Wärmepumpe zur Fußbodenheizung.

# Elektrisches Feld

## Ladung und Feld

Gleiche Ladungen stoßen sich ab, ungleiche ziehen sich an:

$$F=\frac1{4\pi\varepsilon_0\varepsilon_r}\frac{Q_1Q_2}{r^2},\qquad\varepsilon_0=8{,}85\cdot10^{-12}\,\tfrac{\text{As}}{\text{Vm}}$$

![Feldlinien zweier Ladungen und im Kondensator](img/physik/elektrisches-feld.svg)

Gleiche Form wie die Gravitation, aber $10^{39}$-mal stärker zwischen Proton und Elektron. Das Feld beschreibt, was eine Ladung an einem Ort spüren würde: $\vec F=Q\vec E$. Feldlinien laufen von plus nach minus.

## Spannung

$$U=\Delta\varphi=\frac WQ,\qquad E=\frac Ud\ \text{(Plattenkondensator)}$$

Spannung ist Energie pro Ladung. Eine Ladung gewinnt $QU$ an Energie. Ein **Elektronenvolt** ist die Energie eines Elektrons nach 1 V: $1{,}6\cdot10^{-19}$ J.

> [!beispiel] Elektron nach 100 V
> $\frac12m_ev^2=eU$: $\ v=\sqrt{\frac{2\cdot1{,}6\cdot10^{-19}\cdot100}{9{,}11\cdot10^{-31}}}=5{,}9\cdot10^6\,\frac{\text m}{\text s}$, zwei Prozent der Lichtgeschwindigkeit.

## Kondensator

$$C=\frac QU,\qquad C=\varepsilon_0\varepsilon_r\frac Ad,\qquad E_\text{el}=\tfrac12CU^2$$

| Schaltung | Gesamtkapazität |
|---|---|
| parallel | $C=C_1+C_2$ |
| in Reihe | $\frac1C=\frac1{C_1}+\frac1{C_2}$ |

Umgekehrt wie bei Widerständen. Ein Dielektrikum zwischen den Platten erhöht $C$ um $\varepsilon_r$, weil sich seine Moleküle ausrichten und das Feld schwächen.

**Gauß:** Der gesamte Fluss durch eine geschlossene Fläche entspricht der eingeschlossenen Ladung, $\oint\vec D\cdot d\vec A=Q$. Im Inneren eines Leiters ist das Feld null (Faradayscher Käfig).

# Gleichstrom

## Grundgrößen

$$I=\frac{dQ}{dt},\qquad U=RI,\qquad R=\varrho\frac lA,\qquad P=UI=RI^2=\frac{U^2}R$$

Bild vom Wasserkreislauf: Spannung ist der Druckunterschied, Strom die Wassermenge pro Zeit, Widerstand die Engstelle. Technische Stromrichtung von plus nach minus, Elektronen fließen andersherum.

## Schaltungen

> [!merke] Kirchhoff
> Knoten: Zufließende = abfließende Ströme, denn Ladung geht nicht verloren.
> Masche: Alle Spannungen im geschlossenen Umlauf ergeben null, denn Energie geht nicht verloren.

![Reihe und Parallelschaltung durchgerechnet](img/physik/schaltung.svg)

| | in Reihe | parallel |
|---|---|---|
| gleich ist | der Strom | die Spannung |
| Widerstand | $R=R_1+R_2$ | $\frac1R=\frac1{R_1}+\frac1{R_2}$ |
| Aufteilung | $U_i\sim R_i$ | $I_i\sim\frac1{R_i}$ |

Parallel ist der Gesamtwiderstand immer kleiner als der kleinste Einzelwiderstand.

> [!beispiel] Gemischte Schaltung
> 4 Ω in Reihe mit der Parallelschaltung aus 6 Ω und 3 Ω, an 12 V.
>
> Parallel: $\frac{6\cdot3}{6+3}=2$ Ω, gesamt 6 Ω, $I=2$ A. An der Parallelschaltung liegen $2\cdot2=4$ V: durch 6 Ω fließen 0,67 A, durch 3 Ω 1,33 A. Probe: Summe 2 A.

**Messen:** Amperemeter in Reihe (kleiner Innenwiderstand), Voltmeter parallel (großer).

**Reale Quelle:** $U=U_0-R_iI$, unter Last sinkt die Spannung.

**Temperatur:** Bei Metallen steigt $R$, bei Halbleitern sinkt er. Warum, steht beim [Bändermodell](#/chemie/mo-theorie-und-baendermodell).

# Magnetfeld

## Woher es kommt

Jeder Strom erzeugt ein Magnetfeld. Dauermagnete auch, durch ausgerichtete Elektronen. Feldlinien sind immer geschlossen, es gibt keine einzelnen Pole. Rechte Hand: Daumen in Stromrichtung, die Finger zeigen das Feld.

![Magnetfeld von Draht und Spule](img/physik/magnetfeld.svg)

| Anordnung | Feld |
|---|---|
| gerader Draht | $H=\frac I{2\pi r}$ |
| lange Spule | $H=\frac{NI}l$ |

$$\vec B=\mu_0\mu_r\vec H,\qquad\mu_0=1{,}26\cdot10^{-6}\,\tfrac{\text{Vs}}{\text{Am}}$$

$\mu_r$ des Materials: diamagnetisch knapp unter 1, paramagnetisch knapp über 1, ferromagnetisch (Fe, Co, Ni) Hunderte bis Tausende. Ein Eisenkern verstärkt die Spule entsprechend. Oberhalb der Curie-Temperatur geht Ferromagnetismus verloren. Beim Abkühlen darunter friert Gestein das Erdfeld ein, so entstehen die [Magnetstreifen](#/geologie/plattentektonik) am Ozeanboden.

## Lorentzkraft

$$\vec F=Q\,\vec v\times\vec B,\qquad\vec F=I\,\vec l\times\vec B$$

![Ladung auf der Kreisbahn im Magnetfeld](img/physik/lorentz.svg)

Sie steht senkrecht auf der Geschwindigkeit, verrichtet also keine Arbeit. Sie ändert nur die Richtung. Folge ist eine Kreisbahn:

$$QvB=\frac{mv^2}r\ \Rightarrow\ r=\frac{mv}{QB}$$

Darauf beruhen Massenspektrometer, Elektromotoren und der Schutz der Erde vor dem Sonnenwind.

# Induktion und Wechselstrom

## Induktion

$$U_i=-N\frac{d\Phi}{dt},\qquad\Phi=BA\cos\alpha$$

![Drehende Spule im Magnetfeld](img/physik/induktion.svg)

Eine Spannung entsteht, sobald sich der magnetische Fluss ändert: durch anderes Feld, andere Fläche oder Drehung.

> [!merke] Lenzsche Regel
> Der Induktionsstrom wirkt seiner Ursache entgegen. Daher das Minus. Sonst würde sich der Vorgang selbst verstärken und Energie aus dem Nichts erzeugen.

Generator: Spule im Magnetfeld drehen, $U=NBA\omega\sin\omega t$. Wirbelstrombremse und Induktionsherd nutzen dieselbe Physik.

**Selbstinduktion:** Eine Spule wehrt sich gegen Stromänderung, $U=-L\frac{dI}{dt}$, mit $L=\mu_0\mu_r\frac{N^2A}l$ und Energie $\frac12LI^2$.

**Transformator:** $\frac{U_1}{U_2}=\frac{N_1}{N_2}$. Nur mit Wechselstrom. Hohe Spannung bedeutet kleinen Strom und damit wenig Verlust $RI^2$ in der Fernleitung.

## Wechselstrom

Effektivwert: der Gleichstrom mit derselben Heizwirkung, $U_\text{eff}=\frac{U_m}{\sqrt2}$. 230 V an der Steckdose heißen 325 V Spitze.

![Phasenlage von Strom und Spannung](img/physik/wechselstrom.svg)

| Bauteil | Widerstand | Phase |
|---|---|---|
| ohmsch | $R$ | gleich |
| Spule | $\omega L$ | Strom kommt 90° zu spät |
| Kondensator | $\frac1{\omega C}$ | Strom eilt 90° voraus |

$$Z=\sqrt{R^2+\left(\omega L-\tfrac1{\omega C}\right)^2},\qquad P=U_\text{eff}I_\text{eff}\cos\varphi$$

Spule sperrt hohe Frequenzen, Kondensator sperrt Gleichstrom. Bei $\omega_0=\frac1{\sqrt{LC}}$ heben sich beide auf: **Resonanz**, so stimmt man ein Radio ab. Nur die Wirkleistung mit $\cos\varphi$ wird verbraucht, Blindleistung pendelt hin und her.

## Maxwell in Worten

1. Ladungen sind Quellen des elektrischen Feldes.
2. Magnetfelder haben keine Quellen.
3. Ein veränderliches Magnetfeld erzeugt ein elektrisches Wirbelfeld.
4. Ströme und veränderliche elektrische Felder erzeugen Magnetfelder.

Aus 3 und 4 folgt: Die Felder erzeugen sich gegenseitig und laufen davon, mit $c=\frac1{\sqrt{\varepsilon_0\mu_0}}=3\cdot10^8\,\frac{\text m}{\text s}$. Licht ist eine elektromagnetische Welle.

# Optik

## Reflexion und Brechung

Einfallswinkel = Reflexionswinkel, immer zum Lot gemessen.

$$n=\frac{c_\text{Vakuum}}{c_\text{Medium}},\qquad n_1\sin\alpha=n_2\sin\beta$$

![Von Wasser in Luft: Brechung bis Totalreflexion](img/physik/brechung.svg)

Ins dichtere Medium: zum Lot hin. Totalreflexion beim Übergang ins dünnere ab $\sin\alpha_T=\frac{n_2}{n_1}$, Wasser zu Luft ab 49°. Darauf beruhen Glasfasern. Weil $n$ von der Wellenlänge abhängt (Dispersion), zerlegt ein Prisma Weiß in Farben.

## Linsen

![Bildkonstruktion an der Sammellinse](img/physik/linse.svg)

$$\frac1f=\frac1g+\frac1b,\qquad\frac BG=\frac bg,\qquad D=\frac1f\ \text{(Dioptrie)}$$

| Gegenstand | Bild bei der Sammellinse |
|---|---|
| $g>2f$ | reell, umgekehrt, verkleinert (Kamera, Auge) |
| $f<g<2f$ | reell, umgekehrt, vergrößert (Projektor) |
| $g<f$ | virtuell, aufrecht, vergrößert (Lupe) |

Mit Vorzeichen schreibt man $\frac BG=-\frac bg$, das Minus steht für das umgekehrte Bild.

## Beugung

Licht ist eine Welle und interferiert. Gitter und Doppelspalt mit Abstand $D$, helle Streifen bei

$$\sin\alpha=m\frac\lambda D$$

![Interferenz am Doppelspalt](img/physik/doppelspalt.svg)

Beim Einfachspalt der Breite $d$ gibt $\sin\alpha=m\frac\lambda d$ die dunklen Stellen. Kleiner Spalt heißt breites Muster. Dasselbe Prinzip mit Röntgenlicht verrät Kristallstrukturen.

**Polarisation:** $I=I_0\cos^2\theta$ (Malus). Unter dem Brewster-Winkel $\tan\alpha_P=\frac{n_2}{n_1}$ ist reflektiertes Licht vollständig polarisiert, darum helfen Polfilter gegen Spiegelungen.

# Atomphysik

## Licht als Teilchen

$$E=hf=\frac{hc}\lambda,\qquad h=6{,}63\cdot10^{-34}\,\text{Js}$$

![Photoeffekt: Energie gegen Frequenz](img/physik/photoeffekt.svg)

**Photoeffekt:** Licht löst Elektronen aus Metall: $hf=W_A+\frac12mv^2$. Unterhalb einer Grenzfrequenz passiert nichts, egal wie hell. Mehr Helligkeit bringt mehr Elektronen, nicht schnellere. Das versteht man nur mit Photonen (Einstein, 1905).

> [!beispiel] Reicht grünes Licht für Zink?
> $\lambda=550$ nm: $E=\frac{1240\,\text{eV nm}}{550\,\text{nm}}=2{,}3$ eV. Zink braucht 4,3 eV, also nein. Nötig ist UV unter 290 nm.

## Teilchen als Welle

**De Broglie:** $\lambda=\frac hp$. Elektronen beugen sich an Kristallen, deshalb löst ein Elektronenmikroskop feiner auf als eines mit Licht. Ein geworfener Ball hat $10^{-34}$ m, bei ihm merkt man nichts davon.

## Bohr

$$E_n=-13{,}6\,\text{eV}\cdot\frac{Z^2}{n^2},\qquad r_n=0{,}053\,\text{nm}\cdot\frac{n^2}Z,\qquad\Delta E=hf$$

Energie ist negativ, weil das Elektron gebunden ist. Null heißt: gerade frei. Für Wasserstoff sind 13,6 eV also die Ionisierungsenergie. Beim Sprung nach unten entsteht genau ein Photon, daher Linienspektren.

Mehr zu Spektren, Orbitalen und Quantenzahlen: [Atommodell und Spektren](#/chemie/atommodell-und-spektren).

# Kernphysik

## Aufbau

Massenzahl $A$ = Protonen $Z$ + Neutronen. Radius $r=r_0\sqrt[3]A$ mit $r_0\approx1{,}2$ fm, rund 10 000- bis 100 000-mal kleiner als das Atom. Die starke Kernkraft hält Protonen trotz Abstoßung zusammen, wirkt aber nur auf kürzeste Entfernung. Darum brauchen schwere Kerne mehr Neutronen.

## Bindungsenergie

Ein Kern wiegt weniger als seine Teile. Der Massendefekt steckt in der Bindung: $E=\Delta m\,c^2$, $\ 1\,u\mathrel{\widehat=}931{,}5$ MeV.

![Bindungsenergie je Nukleon](img/physik/bindungsenergie.svg)

Pro Nukleon ist sie bei Eisen und Nickel am größten, rund 8,8 MeV. Energie gewinnt man also auf zwei Wegen:

- Fusion leichter Kerne (Sonne: vier H zu He, 26,7 MeV)
- Spaltung schwerer Kerne (Uran-235, rund 200 MeV)

Sterne fusionieren deshalb nur bis Eisen, schwerere Elemente entstehen in Supernovae und bei Kollisionen von Neutronensternen.

## Zerfall

| Art | was kommt heraus | $Z$ | $A$ | Abschirmung |
|---|---|---|---|---|
| α | Heliumkern | −2 | −4 | Papier |
| β⁻ | Elektron | +1 | 0 | Aluminium |
| γ | Photon | 0 | 0 | Blei schwächt ab |

$$N=N_0e^{-\lambda t},\qquad t_{1/2}=\frac{\ln2}\lambda,\qquad A=\lambda N\ \text{(Becquerel)}$$

![Exponentieller Zerfall](img/physik/zerfall.svg)

Der einzelne Zerfall ist reiner Zufall, viele Kerne folgen exakt der Exponentialkurve. Nach zehn Halbwertszeiten ist noch ein Tausendstel übrig.

> [!beispiel] Altersbestimmung
> Aus dem Restanteil: $t=\frac{t_{1/2}}{\ln2}\ln\frac{N_0}N$. $\ce{^{14}C}$ (5730 a) reicht bis rund 50 000 Jahre. Für Gesteine nimmt man $\ce{^{238}U}$ (4,5 Mrd. a), so datiert man Meteorite auf 4,57 Mrd. Jahre.
