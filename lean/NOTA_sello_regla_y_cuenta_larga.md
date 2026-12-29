# Sello formal, tercera y cuarta pieza: la regla del año y la cuenta larga · 23 dic 2026

**Qué son.** `RegladelAnio.lean` (16 teoremas) y `CuentaLarga.lean` (16 teoremas) completan el sello formal de la obra: con `Tecpatl.lean` (16) y `Tonalamatl.lean` (20) suman **68 teoremas**, todos compilados en Lean 4.22.0, núcleo solo, cero errores, cero `sorry`, cero `native_decide`.

## RegladelAnio.lean — la solidez aritmética de la regla [P] ◇
La regla del año es lectura del autor y así queda dicha; lo que este archivo demuestra es que **implica exactamente lo que la obra dice que implica**:
- **El ancla:** el fold de 1 271 años (250 → 1521) cae exacto en el asiento del 12 de febrero de 1521 juliano (JDN 2 276 646), y 506 años después el asiento de 2 Ácatl cae en el **21 de febrero de 2027** (JDN 2 461 458) — la fecha de la tesis, el Almanaque y la app, demostrada.
- **El año corto:** los cierres de media rueda (1506, 2026) miden exactamente **361 días**; un Técpatl ordinario, 366.
- **El año del Sol:** una rueda de 520 años suma exactamente 189 926 días = **365 + 63/260 por año**, como identidad de enteros (189 926 × 260 = 94 963 × 520), no como promedio medido. La regla es periódica (teorema) y la suma se verifica desde tres arranques.
- **La ventana de Atlcahualo:** los **1 851 asientos de 250 a 2100, verificados uno por uno por el núcleo: todos caen entre el 21 y el 26 de febrero** gregoriano; y los 518 desde 1583, entre el 21 y el 25. Exactamente lo que declara la obra — y estos teoremas salen sin depender de ningún axioma.
- **La familia y la trampa:** 2 cada 260 y 8 cada 1040 dan el mismo año medio (teorema); quitar sólo 1 cada 1040 NO (teorema): esa variante deriva contra el Sol.
- **Qué no certifica:** que el Sol obedezca — el año trópico es medición; la cercanía de 365+63/260 al cielo es la parte empírica de la obra.

## CuentaLarga.lean — los katunes y los engranes
- **La cuenta larga no pierde días:** componer y descomponer (baktún-katún-tun-uinal-kin) es ida y vuelta exacta para todo entero, con sus rangos.
- **Por qué todo fin de katún es Ajaw:** 20 divide a 7 200 (teorema): el signo no puede cambiar. Y 7 200 deja 11 entre 13, coprimo: los **13 cierres llevan 13 números distintos** — la rueda de los katunes, que cierra exacta con el 260 (93 600 = 360 × 260).
- **Las dos campanas del 9** (la raíz aritmética del «fractal de ajustes» ◇): 360 % 9 = 0 — la G maya corre sin reinicio — y 260 % 9 = 8 — el centro de México necesita la casilla doble.
- **La atadura:** 18 980 = 52 × 365 = 73 × 260, y es el mínimo encuentro (mcm demostrado), con el **73 primo** (demostrado sin divisores) como bisagra; al cerrarla, el tonalpohualli regresa entero.
- **Las tablas del Dresde, su engrane entero:** Marte 780 = 3 × 260; Venus 2 920 = 5 × 584 = 8 × 365 y 37 960 = 65 × 584 = 2 ataduras = 146 × 260; eclipses 11 960 = 46 × 260 (la tabla escrita suma 11 958, a 2); la cuenta de 819 = 7 × 9 × 13 con 16 380 = 140 × 117 = 21 × 780. **Los periodos del cielo (584, 29.53…) son medición, no teorema**: aquí sólo el engrane.

## Cómo repetirlo
Lean 4.22.0 y, por los folds largos, pila amplia:
```
lean --tstack=512000 RegladelAnio.lean
lean --tstack=512000 CuentaLarga.lean
```
Exit 0 y los `#print axioms` como en `salida_lean_RegladelAnio.txt` y `salida_lean_CuentaLarga.txt` (vacíos o los tres axiomas estándar). Huellas en los `.sha256`.

## En el paquete
*(23 dic 2026: entraron junto a los otros dos en `07_Registro_de_predicciones/codigo/lean/`; no tocaron sellados ni conteos. Los textos de la app decían entonces «36 teoremas»; aquí se escribió «67», y la corrección de abajo lo deja en 68.)*

**Corrección fechada (23 dic, mañana; hallazgos de la revisión cruzada):** el comentario de `asiento_1583` decía JDN 2 299 288 donde el teorema demuestra 2 299 291; faltaba el `#print axioms` de `asiento_1583` (16 teoremas, 16 listados); y los comentarios finales decían «15». Corregido y recompilado; las demostraciones no cambiaron. RegladelAnio son **16** teoremas, no 15: el total del sello sin Andes es **68** y con Andes **76**.

**Nota fechada (24 dic 2026):** los totales de esta NOTA son los de su hora. Con Tonalamatl en 22, el núcleo suma 70; el sello vigente (v39), 166 teoremas en doce archivos (núcleo 70, fuera del núcleo 96; `compilado_en_la_Mac_24dic2026.txt`). Las dos piezas ya están en el paquete desde el 23 dic 2026.
