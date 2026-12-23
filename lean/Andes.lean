/-
  Andes.lean — Las igualdades contadas del Sur y del Ecuador
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas. Quinta pieza del sello
  (con Tecpatl, Tonalamatl, RegladelAnio y CuentaLarga .lean).

  Qué certifica: las igualdades ENTERAS que las Tesis 2 (Sur) y 3
  (Ecuador) usan — lo contado: ceques, huacas, cuerdas de quipu,
  vueltas de la rueda de 254, y el puente de la atadura que es el
  mismo número en los dos hemisferios.

  Qué NO certifica (y la tesis tampoco lo pide): todo lo que lleva
  medición — el mes sideral de ~27.32 noches, la lunación de ~29.53
  (el «espejo del 260 en el sur» descansa en ella), los pasos del
  cenit, los ceros del nodo. Y los resultados NULOS de los quipus
  (37,111 cuerdas sin exceso de 13/20/260/328/365) son estadística
  empírica [C]: honestidad de la obra, no teorema.

  Sin `sorry` y sin `native_decide`.
-/

set_option maxRecDepth 1000000

namespace Andes

/- ════════════════════════════════════════════════════════════════
   1. CUSCO: los ceques y las huacas (Zuidema [R], registro 227)
   ════════════════════════════════════════════════════════════════ -/

/-- 41 ceques a ocho huacas en promedio son las 328: la igualdad que
    reporta Zuidema (cada ceque real trae de 3 a 15; el promedio es
    el dato contado). -/
theorem ceques_y_huacas : 41 * 8 = 328 := by decide

/-- «328 es la cuenta lunar sideral de 12 × 27⅓ noches»: la fracción
    exacta detrás es 82/3, y la igualdad entera es 3 × 328 = 12 × 82.
    (Que la Luna REAL mida ~27.32 es medición; esto es el esqueleto.) -/
theorem la_cuenta_de_las_328_noches : 3 * 328 = 12 * 82 := by decide

/-- El complemento del año: 365 − 328 = 37, los días que el sistema
    de huacas deja fuera — la igualdad que la tesis sostiene [C]. -/
theorem el_complemento_37 : 365 - 328 = 37 := by decide

/- ════════════════════════════════════════════════════════════════
   2. EL QUIPU CALENDÁRICO DE CHACHAPOYAS (UR006, Urton [R])
   ════════════════════════════════════════════════════════════════ -/

/-- Las 730 cuerdas colgantes que reporta Urton (2001) son dos años
    exactos de 365. (La obra contó 729 en la foto y lo dice [C]: la
    discrepancia de 1 es dato del cotejo, no de la aritmética.) -/
theorem quipu_dos_anios : 730 = 2 * 365 := by decide

/- ════════════════════════════════════════════════════════════════
   3. LA RUEDA DE 254 VUELTAS (la cuenta de la Luna contra las
      estrellas, Tesis 2)
   ════════════════════════════════════════════════════════════════ -/

/-- La identidad de conteo que sostiene la rueda: en 19 años, las
    vueltas contra las estrellas son las lunaciones MÁS los años
    (la Luna rebasa al Sol una vez por año): 254 = 235 + 19, y las
    235 lunaciones del ciclo son 19 × 12 + 7, los siete meses
    sobrantes. Esto es combinatoria pura; que el cielo cierre con
    19 minutos de resto es la parte medida. -/
theorem rueda_de_254 : 254 = 235 + 19 ∧ 235 = 19 * 12 + 7 := by decide

/-- El contador de la rueda es exacto: cada 254 vueltas regresa. -/
theorem contador_254 (n : Int) : (n + 254) % 254 = n % 254 := by omega

/- ════════════════════════════════════════════════════════════════
   4. EL PUENTE: la atadura es el mismo número en los dos hemisferios
   ════════════════════════════════════════════════════════════════ -/

/-- 18 980 días: 52 años de 365, 73 vueltas de 260, 32.5 de 584
    (2 ataduras = 65 Venus exactos). El número que la Tesis 2 y la
    Tesis 3 comparten con el norte, demostrado una vez para todos. -/
theorem atadura_puente :
    18980 = 52 * 365 ∧ 18980 = 73 * 260 ∧ 2 * 18980 = 65 * 584 := by decide

/-- Y la objeción de Prem, en su forma aritmética exacta: con un día
    más cada cuatro años, 52 años ya no son 73 vueltas justas —
    52 × 365 + 13 = 18 993 ≠ 18 980, trece días de más. La tesis la
    registra de frente; aquí queda demostrado que la objeción está
    bien contada. -/
theorem objecion_de_prem : 52 * 365 + 13 = 18993 ∧ 18993 - 18980 = 13 := by decide

/- ════════════════════════════════════════════════════════════════
   EL DIENTE CAZADOR DEL SUR (añadido 23 dic 2026)
   La rueda lunar del sur corre sobre el mismo principio que el telar
   del norte: una pareja coprima. Lo demostrado es la aritmética; que
   lo eligieran a propósito es [P], como siempre.
   ════════════════════════════════════════════════════════════════ -/

/-- Los siete meses de ajuste contra los diecinueve años: no comparten
    divisor, y los saltos de 7 caen en las 19 posiciones del ciclo sin
    repetirse — el mismo principio del 13 contra el 20, aplicado a la
    Luna. -/
theorem siete_contra_diecinueve :
    Nat.gcd 7 19 = 1 ∧
    (∀ i < 19, ∀ j < 19, 7 * i % 19 = 7 * j % 19 → i = j) := by decide

/-- El primo del sur: 127, gemelo del 73 de la atadura del norte.
    La rueda de 254 es su doble exacto. -/
theorem ciento_veintisiete_primo :
    (∀ k < 127, 2 ≤ k → 127 % k ≠ 0) ∧ 254 = 2 * 127 := by decide

/-- Las dos ruedas de América frente a frente: la del Sol (260) y la
    de la Luna (254) sólo comparten el 2; juntas no cierran hasta
    33 020 días — unos noventa años, una vida entera. -/
theorem norte_y_sur :
    Nat.gcd 260 254 = 2 ∧ Nat.lcm 260 254 = 33020 := by decide

/- ════════════════════════════════════════════════════════════════
   LAS REGLAS COMPARTIDAS (añadido 23 dic 2026, segunda tanda)
   ════════════════════════════════════════════════════════════════ -/

/-- El paso del año en la rueda del sur: 37 y 328 son coprimos, así
    que el paso anual no regresa al origen antes de las 328 vueltas —
    visita todas las huacas. Donde el norte eligió el atajo de 4
    portadores (5 divide a 20), el sur teje completo. -/
theorem paso_anual_del_sur :
    Nat.gcd 37 328 = 1 ∧ (∀ k < 328, 0 < k → 37 * k % 328 ≠ 0) := by
  decide

/-- La atadura del sur: 328 y 365 son coprimos, y su nudo cierra en
    119 720 días — 328 años exactos, 365 vueltas de la rueda. La
    rueda se anuda en tantos años como noches tiene. -/
theorem atadura_del_sur :
    Nat.gcd 328 365 = 1 ∧ Nat.lcm 328 365 = 119720 ∧
    119720 = 328 * 365 := by decide

/-- Las columnas primas del sur: el 41 de los ceques (328 = 8 × 41)
    es primo, como el 127 de la rueda doble — y el 73 lo comparten
    los dos mundos, porque vive dentro del año del Sol (365 = 5 × 73). -/
theorem cuarenta_y_uno_primo :
    (∀ k < 41, 2 ≤ k → 41 % k ≠ 0) ∧ 328 = 8 * 41 ∧ 365 = 5 * 73 := by
  decide

/- ════════════════════════════════════════════════════════════════
   LOS ATAJOS DEL SUR (añadido 23 dic 2026, tercera tanda)
   Dónde el sur usó el atajo y dónde no — el espejo de la decisión
   del norte. Los suyus desiguales (9+9+9+14) esperan su ficha [R]
   antes de tocar este archivo.
   ════════════════════════════════════════════════════════════════ -/

/-- El espejo de la Luna vive en el primo: la mitad de 254 es 127, y
    saltar +127 mueve siempre y regresa siempre — involución a media
    rueda, como el +130 del norte. -/
theorem espejo_de_la_luna :
    127 + 127 = 254 ∧
    (∀ n : Int, (n + 127 + 127) % 254 = n % 254) ∧
    (∀ n : Int, (n + 127) % 254 ≠ n % 254) := by
  refine ⟨by decide, ?_, ?_⟩ <;> intro n <;> omega

/-- Los cuartos, decisión opuesta: las dos ruedas parten en 4 (260 =
    4 × 65; 328 = 4 × 82), pero las 41 líneas de ceques no pueden
    partirse parejas — 41 deja 1 al dividirse entre 4. El norte
    construyó divisible; el sur convivió con la asimetría de su primo. -/
theorem los_cuartos_opuestos :
    260 = 4 * 65 ∧ 328 = 4 * 82 ∧ 41 % 4 = 1 := by decide

/-- El 47, columna prima de los meses (235 = 5 × 47), y el 5 como
    único diente compartido entre la cuenta de los meses, la rueda
    del norte y el año del Sol. -/
theorem el_cinco_compartido :
    235 = 5 * 47 ∧ (∀ k < 47, 2 ≤ k → 47 % k ≠ 0) ∧
    Nat.gcd 235 260 = 5 ∧ Nat.gcd 235 365 = 5 := by decide

/- ════════════════════════════════════════════════════════════════
   LA ARITMÉTICA DE LA LUNA TRECE (añadido 23 dic 2026, cuarta tanda)
   La aritmética es eterna y sin era; que el sur la usara así es
   lectura [P] que los desfases acotados entre cronistas apoyan
   (registro de la reforma andina). Es también el cómputo de la
   Pascua: la máquina estaba en el breviario de los cronistas.
   ════════════════════════════════════════════════════════════════ -/

/-- El residuo lunar del año: doce lunas son 354 días (seis de 30 y
    seis de 29) y el año solar deja 11 de sobra — el gemelo lunar
    del 5 que el norte deja sobre su rueda de 20. -/
theorem residuo_lunar :
    354 = 6 * 30 + 6 * 29 ∧ 365 - 354 = 11 := by decide

/-- El trago de los onces: diecinueve años acumulan 209 días de
    sobra, y siete lunas de treinta se los beben con un solo día de
    holgura (el salto de la luna del cómputo). Los 7 saltos del
    ciclo de 19 SON los onces acumulados. -/
theorem salto_de_la_luna :
    19 * 11 + 1 = 210 ∧ 7 * 30 = 210 := by decide

/-- La epacta recorre completo: 11 y 30 no comparten divisor, así
    que la edad de la luna al empezar el año visita los treinta
    asientos antes de repetirse — el tercer diente cazador del sur
    (con 7/19 y 37/328). -/
theorem epacta_completa :
    Nat.gcd 11 30 = 1 ∧ (∀ k < 30, 0 < k → 11 * k % 30 ≠ 0) := by
  decide

/- ════════════════════════════════════════════════════════════════
   EL TELAR DEL SUR Y LA UNIÓN (añadido 23 dic 2026, quinta tanda)
   ════════════════════════════════════════════════════════════════ -/

/-- El telar del sur teje completo: 8 noches y 41 ceques no comparten
    divisor, así que la rueda de 328 no se repite antes de tiempo —
    cada noche conoce cada ceque exactamente una vez, como cada
    número conoce cada signo en el telar del norte. -/
theorem telar_del_sur :
    Nat.gcd 8 41 = 1 ∧ Nat.lcm 8 41 = 328 ∧
    (∀ k < 328, 0 < k → ¬(k % 8 = 0 ∧ k % 41 = 0)) := by decide

/-- El espejo del sur vive a media rueda: 164 + 164 = 328; saltar
    +164 mueve siempre y regresa siempre — el tercer espejo de
    América (130 en el 260, 127 en el 254, 164 en el 328). -/
theorem espejo_del_sur :
    164 + 164 = 328 ∧
    (∀ n : Int, (n + 164 + 164) % 328 = n % 328) ∧
    (∀ n : Int, (n + 164) % 328 ≠ n % 328) := by
  refine ⟨by decide, ?_, ?_⟩ <;> intro n <;> omega

/-- La unión: el mismo Sol deja tres sobras — 5 sobre la rueda de 20
    del norte, 11 sobre las doce lunas, 37 sobre las noches del sur —
    y cada rueda la trata a su manera: la del norte comparte divisor
    (el atajo de los portadores), las dos del sur son coprimas
    (tejido completo). Un Sol, tres telares. -/
theorem las_tres_sobras :
    365 % 20 = 5 ∧ 365 - 354 = 11 ∧ 365 - 328 = 37 ∧
    Nat.gcd 5 20 = 5 ∧ Nat.gcd 11 30 = 1 ∧ Nat.gcd 37 328 = 1 := by
  decide

end Andes

/- Axiomas: vacío o los tres estándar; nunca sorryAx ni código
   compilado. Se listan los 11 teoremas. -/
#print axioms Andes.ceques_y_huacas
#print axioms Andes.la_cuenta_de_las_328_noches
#print axioms Andes.el_complemento_37
#print axioms Andes.quipu_dos_anios
#print axioms Andes.rueda_de_254
#print axioms Andes.contador_254
#print axioms Andes.atadura_puente
#print axioms Andes.objecion_de_prem
#print axioms Andes.siete_contra_diecinueve
#print axioms Andes.ciento_veintisiete_primo
#print axioms Andes.norte_y_sur
#print axioms Andes.paso_anual_del_sur
#print axioms Andes.atadura_del_sur
#print axioms Andes.cuarenta_y_uno_primo
#print axioms Andes.espejo_de_la_luna
#print axioms Andes.los_cuartos_opuestos
#print axioms Andes.el_cinco_compartido
#print axioms Andes.residuo_lunar
#print axioms Andes.salto_de_la_luna
#print axioms Andes.epacta_completa
#print axioms Andes.telar_del_sur
#print axioms Andes.espejo_del_sur
#print axioms Andes.las_tres_sobras
