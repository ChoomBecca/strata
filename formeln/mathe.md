# Formelblatt

## Komplexe Zahlen
Formen :: $z=x+iy=r(\cos\varphi+i\sin\varphi)=re^{i\varphi}$
Betrag :: $|z|=r=\sqrt{x^2+y^2}=\sqrt{z\bar z}$
Winkel :: $\tan\varphi=\frac yx$, Quadrant beachten
Konjugiert :: $\bar z=x-iy$
Division :: $\frac{z_1}{z_2}=\frac{z_1\bar z_2}{|z_2|^2}$
Produkt :: $r_1r_2\,e^{i(\varphi_1+\varphi_2)}$
Potenz :: $z^n=r^ne^{in\varphi}$
Wurzeln :: $z_k=\sqrt[n]r\,e^{i\frac{\varphi+2k\pi}n},\ k=0,\dots,n-1$
pq-Formel :: $z=-\frac p2\pm\sqrt{\frac{p^2}4-q}$
Kreis um $z_0$ :: $|z-z_0|=r$
Mittelsenkrechte :: $|z-z_1|=|z-z_2|$

## Funktionen, Grenzwerte und Stetigkeit
Additionstheoreme :: $\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$
 :: $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$
Pythagoras :: $\sin^2x+\cos^2x=1$
Doppelter Winkel :: $\sin2x=2\sin x\cos x,\ \cos2x=\cos^2x-\sin^2x$
Logarithmus :: $\ln(ab)=\ln a+\ln b,\ \ln a^b=b\ln a$
Standardgrenzwerte :: $\lim\limits_{x\to0}\frac{\sin x}x=1,\ \lim\limits_{x\to0}\frac{e^x-1}x=1$
Stetig in $x_0$ :: $\lim\limits_{x\to x_0}f(x)=f(x_0)$

## Differentialrechnung
Definition :: $f'(x_0)=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}h$
Produkt :: $(uv)'=u'v+uv'$
Quotient :: $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$
Kette :: $f(g(x))'=f'(g(x))\,g'(x)$
Umkehrfunktion :: $(f^{-1})'(y)=\frac1{f'(f^{-1}(y))}$
Tangente :: $y=f(x_0)+f'(x_0)(x-x_0)$
Potenz, Exponent :: $(x^n)'=nx^{n-1},\ (a^x)'=a^x\ln a$
Logarithmus :: $(\ln x)'=\frac1x$
Winkelfunktionen :: $(\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\frac1{\cos^2x}$
Arcus :: $(\arcsin x)'=\frac1{\sqrt{1-x^2}},\ (\arctan x)'=\frac1{1+x^2}$

## L’Hospital und Hyperbelfunktionen
L’Hospital :: $\lim\frac fg=\lim\frac{f'}{g'}$ nur bei $\frac00$ oder $\frac\infty\infty$
Hyperbel :: $\sinh x=\frac{e^x-e^{-x}}2,\ \cosh x=\frac{e^x+e^{-x}}2$
Zusammenhang :: $\cosh^2x-\sinh^2x=1$
Ableitungen :: $(\sinh x)'=\cosh x,\ (\cosh x)'=\sinh x$

## Mittelwertsatz und Kurvendiskussion
Mittelwertsatz :: $f'(x_0)=\frac{f(b)-f(a)}{b-a}$
Minimum, Maximum :: $f'=0$ und $f''>0$ bzw. $f''<0$
Wendepunkt :: $f''=0$ mit Vorzeichenwechsel
Schiefe Asymptote :: $m=\lim\frac{f(x)}x,\ b=\lim(f(x)-mx)$

## Integral und Hauptsatz
Hauptsatz :: $\int_a^bf\,dx=F(b)-F(a)$
Potenz :: $\int x^n\,dx=\frac{x^{n+1}}{n+1},\ n\ne-1$
Kehrwert :: $\int\frac{dx}x=\ln|x|$
Arcus :: $\int\frac{dx}{1+x^2}=\arctan x,\ \int\frac{dx}{\sqrt{1-x^2}}=\arcsin x$
Linear innen :: $\int f(ax+b)\,dx=\frac1aF(ax+b)$
Logarithmisch :: $\int\frac{f'}f\,dx=\ln|f|$

## Substitution und partielle Integration
Substitution :: $\int f(g(x))\,g'(x)\,dx=\int f(u)\,du$, Grenzen mitnehmen
Partiell :: $\int u'v\,dx=uv-\int uv'\,dx$

## Partialbrüche
Einfache Nullstelle :: $\frac A{x-a}$
$k$-fache Nullstelle :: $\frac{A_1}{x-a}+\dots+\frac{A_k}{(x-a)^k}$
Ohne reelle Nullstelle :: $\frac{Bx+C}{x^2+px+q}$
Vorher :: Polynomdivision, falls Zählergrad $\ge$ Nennergrad

## Uneigentliche Integrale, Flächen, Volumen
Konvergenz :: $\int_1^\infty\frac{dx}{x^\alpha}$ für $\alpha>1$, $\int_0^1\frac{dx}{x^\alpha}$ für $\alpha<1$
Fläche :: $A=\int_a^b(y_\text{oben}-y_\text{unten})\,dx$
Rotation um $x$ :: $V=\pi\int_a^bf(x)^2\,dx$

## Folgen
Eulersche Zahl :: $\left(1+\frac xn\right)^n\to e^x$
Wurzeln :: $\sqrt[n]n\to1,\ \sqrt[n]a\to1\ (a>0)$
Wachstum :: $\ln n\ll n^a\ll q^n\ll n!\quad(a>0,\,q>1)$
Monoton und beschränkt :: konvergent

## Reihen
Geometrisch :: $\sum_{k=0}^\infty q^k=\frac1{1-q},\ |q|<1$
$p$-Reihe :: $\sum\frac1{k^p}$ konvergiert genau für $p>1$
Notwendig :: $a_k\to0$, reicht allein nicht
Quotient :: $\lim\left|\frac{a_{k+1}}{a_k}\right|<1$ konvergent, $>1$ divergent, $=1$ offen
Wurzel :: $\lim\sqrt[k]{|a_k|}$, gleiche Deutung
Leibniz :: alternierend, $|a_k|$ monoton gegen 0: konvergent

## Taylor-Polynome und Taylor-Reihen
Polynom :: $T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$
Restglied :: $R_n=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$
Exponential :: $e^x=\sum\frac{x^k}{k!}$
Sinus :: $\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots$
Kosinus :: $\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$
Logarithmus :: $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots,\ -1<x\le1$

## Vektoren
Betrag :: $|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}$
Skalarprodukt :: $\vec a\cdot\vec b=\sum a_ib_i=|\vec a||\vec b|\cos\varphi$
Kreuzprodukt, Betrag :: $|\vec a\times\vec b|=|\vec a||\vec b|\sin\varphi$
Ebene :: $\vec n\cdot(\vec x-\vec p)=0,\ \vec n=\vec u\times\vec v$
Abstand Punkt–Ebene :: $\frac{|\vec n\cdot(\vec q-\vec p)|}{|\vec n|}$

## Matrizen und Gleichungssysteme
Produkt :: $(AB)_{ik}=\sum_ja_{ij}b_{jk}$
Determinante 2×2 :: $ad-bc$
Inverse des Produkts :: $(AB)^{-1}=B^{-1}A^{-1}$
Eigenwerte :: $\det(A-\lambda E)=0$

## Differentialgleichungen
Trennung der Variablen :: $\int\frac{dy}{h(y)}=\int g(x)\,dx$
$y'=ky$ :: $y=y_0e^{kx}$
Linear, 1. Ordnung :: $y_h=Ce^{-A},\ C'=b\,e^A,\ A'=a$
$y''+py'+qy=0$ :: $\lambda^2+p\lambda+q=0$
