# Sello formal: la ecuación en Lean 4 · 23 dic 2026
**Qué es.** `Tecpatl.lean` escribe la ecuación C(J), el número, el signo, el lugar y el señor de la noche en Lean 4 (verificador formal de demostraciones, núcleo de confianza mínimo) y hace que la máquina DEMUESTRE 16 teoremas. Compila con cero errores y cero `sorry` en Lean 4.22.0 (commit ba2cbbf0).

**Los teoremas.**
- Las tres anclas: 13 ago 1521 juliano (JDN 2276828) = 1 Cóatl, lugar 105, 6.º señor; 1 ene 1994 (2449354) = 4 Ozomatli, 251, 8.º; 20 dic 2026 (2461395) = 7 Malinalli, 72, 9.º. Demostradas por el núcleo **sin depender de ningún axioma** (`#print axioms` las da limpias).
- La constante vale exactamente 584 283 en toda la era 2276643 ≤ J < 4326484.
- gcd(13,20)=1 y mcm(13,20)=260; periodicidad exacta a los 260 días para número, signo, lugar y señor; **nada se repite antes** (el lugar difiere para todo 0<k<260); el lugar equivale al par número–signo (el teorema chino del residuo para 13×20).
- Portadores: +365 corre el signo 5 lugares y el número 1; a los 4 años el signo regresa — por eso son exactamente cuatro.
- Señores: el día 260 lleva el 8.º y el día 1 el 1.º (el reinicio); 260 mod 9 = 8.
- Rangos: número 1–13, signo 0–19, lugar 1–260, señor 1–9, para todo día.

**Qué certifica y qué no.** Certifica la aritmética: la ecuación es coherente y esas consecuencias son teoremas, verificados por el núcleo de Lean (los demás usan sólo propext, Classical.choice y Quot.sound, los tres axiomas estándar). NO certifica la correlación histórica (que 584 283 sea la constante correcta para la era colonial): eso es evidencia empírica y lo respaldan los registros sellados pred_*/res_* del proyecto.

**Cotejo.** Hecho el 23 dic 2026 contra `1_Tecpatl_v38.zip` (5c008db3…): constantes y fórmulas idénticas a la Obra §1 y a `Cuenta_de_Anahuac_completa.html` (E1/E2); el señor por lugar, como la app (`g=mod(p−1,9)+1`).

**Corrección fechada (23 dic 2026, hallazgo de la sesión de la tesis).** Tres cosas del paquete anterior (huella 993fb7b3…): el comentario del teorema de la era decía «2240622 ≤ J» donde el teorema usa 2276643 (y en el tramo 2240622–2276642 la constante es 584282, no 584283); el comentario final prometía «sólo [propext]» cuando los teoremas generales usan los tres axiomas estándar; y la nota contaba 14 teoremas agrupando en pares los del mcd/mcm y los del portador — son 16. Corregido en esta versión; la demostración no cambió. Ahora los `#print axioms` listan los 16, y cuatro salen sin ningún axioma (las tres anclas y 260 mod 9 = 8).

**Cómo repetirlo.** Instalar Lean 4.22.0 (elan) y correr `lean Tecpatl.lean`: debe salir sin errores y con los `#print axioms` del final iguales a `salida_lean_Tecpatl.txt`. Huella: `Tecpatl.lean.sha256`.

*(23 dic 2026: entró al paquete como nota fechada, con sus archivos en `07_Registro_de_predicciones/codigo/lean/`; no tocó sellados ni conteos.)*

**Nota fechada (24 dic 2026):** La orden con que se compiló el sello es `lean --tstack=512000 <archivo>.lean` (`compilado_en_la_Mac_23dic2026.txt`). La pieza ya está en el paquete desde el 23 dic 2026; el sello vigente (v39) tiene 166 teoremas en doce archivos (núcleo 70, fuera del núcleo 96; `compilado_en_la_Mac_24dic2026.txt`).
