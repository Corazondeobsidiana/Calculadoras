# Sello formal del tonalámatl: Tonalamatl.lean · 23 dic 2026
**Qué es.** Segundo archivo del sello formal (acompaña a `Tecpatl.lean`). Formaliza el ESQUELETO del tonalámatl —el telar— y demuestra 22 teoremas en Lean 4.22.0, núcleo solo, sin dependencias. Compila con cero errores, cero `sorry`, cero `native_decide`. Rumbo y espejo van como los define la obra: rumbo = signo mod 4 (oriente, norte, poniente, sur), espejo = signo + 10 mod 20.

**Los 20 teoremas, por bloque.**
- **El telar (láminas y trecenas):** 20×13 = 260; la posición en la trecena ES el número del día (por eso toda trecena abre con 1 y cierra con 13); el signo se lee directo del lugar; dos trecenas nunca abren con el mismo signo y cada uno de los 20 signos abre exactamente una — la estructura de las 20 láminas, consecuencia de que 13 y 20 son coprimos; trecena y posición rearman el lugar sin huecos; rangos exactos.
- **Los rumbos:** giran un paso por día; cada signo ocupa exactamente 13 de los 260 lugares; cada rumbo recibe exactamente 65 días (5 signos × 13).
- **El espejo:** es involución (el espejo del espejo es el mismo signo); ningún signo es su propio espejo (vale para todo entero); manda cada rumbo a su opuesto (oriente ↔ poniente, norte ↔ sur); y vive a media rueda: a los 130 días el número regresa y el signo llega exactamente a su espejo, con el lugar saltando ±130.
- **La lámina 20 (Aubin):** la trecena 20 abre en el lugar 248 con 1 Tochtli; la rueda cierra en 13 Xóchitl (día 260); ese día lleva al 8.º señor y el día 1 reinicia en el 1.º (la casilla doble); 260 mod 9 = 8, la razón aritmética de la casilla.

**Qué certifica y qué no.** Certifica la aritmética del telar. NO certifica las aves, los patronos ni las venturas (registro de las fuentes ◆ o lectura del autor ◇), ni la correlación histórica (sellos pred_*/res_*). Cuatro teoremas salen sin ningún axioma; el resto usa sólo los tres estándar de Lean (ver `salida_lean_Tonalamatl.txt`).

**Cómo repetirlo.** Lean 4.22.0 y `lean Tonalamatl.lean`: exit 0 y los 20 `#print axioms` como en la salida. Huella: `Tonalamatl.lean.sha256`.

*(23 dic 2026: entró al paquete junto a Tecpatl.lean, en `07_Registro_de_predicciones/codigo/lean/`; no tocó sellados ni conteos.)*


**Añadido del 23 dic (pedido por Hugo): el contraste de los dos telares.** `engrane_chino_a_medias` (10 y 12 comparten divisor: el ciclo cierra en 60, la mitad del producto, 60 es el primer cierre, y tronco y rama llevan siempre la misma paridad — la mitad de las parejas no existe nunca) y `telares_frente_a_frente` (en 13 y 20 el cierre ES el producto: tejido completo; en 10 y 12 no). Lo demostrado es el contraste aritmético; la comparación cultural es [C] de la obra y la intención, [P]. Con esto el archivo queda en 22 teoremas y **el sello completo en 100** (Tecpatl 16 + Tonalamatl 22 + RegladelAnio 16 + CuentaLarga 16 + Andes 8 + Piedra 12 + Reloj 10). Los totales citados en notas de otras piezas son del corte de su fecha; el total vigente es el de `compilado_en_la_Mac_24dic2026.txt` (166 teoremas en doce archivos).

**Nota fechada (24 dic 2026):** con el añadido de los dos telares, el archivo tiene 22 teoremas y 22 `#print axioms` (cuatro sin ningún axioma); donde arriba dice «20», era la cuenta de antes. El sello vigente (v39) tiene 166 teoremas en doce archivos (núcleo 70, fuera del núcleo 96; `compilado_en_la_Mac_24dic2026.txt`). La orden con que se compiló el sello es `lean --tstack=512000 <archivo>.lean` (`compilado_en_la_Mac_23dic2026.txt`). La pieza ya está en el paquete desde el 23 dic 2026.
