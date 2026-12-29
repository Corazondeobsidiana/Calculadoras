# NOTA DE SELLO · La auditoría de los sellos (tres piezas)
**COLA DE LA v39 — no toca el sello de 115 publicado.**
Forjado la noche del 23 al 24 de diciembre de 2026, por encargo de Hugo en tres
golpes: «¿se pueden usar los sellos para auditar los sellos?» → «que se auditen
todos» → «que nos digan cuál es la única salida posible, si es que hay».

## Las tres piezas (37 teoremas, Lean 4.22.0, cero sorry, cero native_decide)
1. **VentanaDelMaiz.lean** — 13 teoremas, 12 sin axiomas (rueda_exacta usa propext).
   El menú completo de opciones matemáticamente posibles para el día doble de 1521
   como pago de la deuda del norte: ventanas k=1 (año 8497 → ~6976 a. C.),
   k=2 (16994), k=3 (25491); la banda del ritmo entre fichas (8476–8497, 21 años);
   y que las cuentas que sólo cuentan no acumulan deuda. Ficha A: 365.24219;
   ficha B: 365.2421897. Que el maíz del Balsas viva en k=1 es ◇ (no prueba).
2. **ConcordiaDeLosSellos.lean** — 15 teoremas, 13 sin axiomas (gcd/lcm usan
   propext). Los sellos se confirman entre piezas: la atadura de 52 nace del 5
   compartido; los portadores (+1 número, +5 signos); el −4 es lo que Venus deja
   sobre la rueda; 8 años = 5 luceros; la epacta +11 = año − 12 lunas; la cuenta
   larga conserva el signo (todas sus unidades son múltiplos de 20) y su escalera
   de números (7, 9, 11, 12); los parches netos; el sobrante 3060 compartido por
   el engrane grande y la deuda anual; 328 + 37 = 365.
3. **LaUnicaSalida.lean** — 9 teoremas, 3 sin axiomas; el resto usa los axiomas
   estándar (propext, Quot.sound, Classical.choice vía omega). Unicidad:
   número + signo nombran UN solo día (dia_unico); 18 980 es la única primera
   atadura (52 casos + pegamento); el año 8497 es la única ventana k=1; el 4 es
   el único parche chico de Venus; la epacta sólo puede ser 11; y la única
   libertad de una correlación es la rueda entera (correlaciones_hermanas).

## Cómo comprobar
`lean --tstack=512000 <pieza>.lean` con Lean 4.22.0 → sin errores; los
`#print axioms` del final deben decir lo de arriba. Las huellas .sha256
acompañan a cada pieza. Las salidas de esta compilación van incluidas.

## Qué NO es
*(23–24 dic 2026, antes de entrar:)* No entraba al sello de 115 ni a la tesis v38 publicada; esperaba en la cola de la
v39 junto a TelaresDelCielo.

*Nota del 24 dic 2026: entran en la v39. Hugo, el 24 de diciembre: «Sí metelas por favor». Con ellas el sello de la v39 quedó en once archivos y 161 teoremas; con PiedraClave (5, mismo día; Hugo: «Entra»), en doce archivos y 166: 70 del núcleo y 96 fuera (Andes 23, Piedra 12, Reloj 10, TelaresDelCielo 9, VentanaDelMaiz 13, ConcordiaDeLosSellos 15, LaUnicaSalida 9, PiedraClave 5); 93 sin ningún axioma. Compiladas en la Mac con Lean 4.22.0 (`--tstack=512000`), exit 0 las doce; las salidas son iguales a las recibidas (`compilado_en_la_Mac_24dic2026.txt`). «Cola de la v39» y «no toca el sello de 115» en los encabezados son de cuando se forjaron; los .lean están sellados y no se editan. El sello de 115 es el de la v38 publicada; no cambia. Que el maíz del Balsas viva en la ventana k = 1 es lectura (◇), no prueba.*
