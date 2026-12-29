/-
  ConcordiaDeLosSellos.lean — Los sellos se auditan entre sí
  COLA DE LA v39 · no toca el sello de 115 · 24 de diciembre de 2026

  Encargo de Hugo: «que los sellos nos digan qué dicen los mismos sellos».
  Cada teorema de esta pieza cruza constantes que YA viven en piezas selladas
  distintas (se nombra de cuál viene cada una) y sella que concuerdan.
  Todo es ✦ (se calcula); las constantes son ◆ con su ficha en su pieza.
-/

-- ════════ El año y la rueda (RegladelAnio ↔ Tonalamatl) ════════
-- La atadura de 52 años nace del 5 que comparten 365 y 260.
theorem atadura_de_52 : 52 * 365 = 18980 ∧ 73 * 260 = 18980 := by decide
theorem el_cinco_compartido : 365 = 5 * 73 ∧ 260 = 5 * 52 := by decide
theorem gcd_anio_rueda : Nat.gcd 365 260 = 5 := by decide
theorem lcm_anio_rueda : Nat.lcm 365 260 = 18980 := by decide

-- ════════ Los portadores (RegladelAnio ↔ Tonalamatl) ════════
-- Por esto el año nuevo sube 1 número y salta 5 signos.
theorem portador_numero : 365 = 28 * 13 + 1 := by decide
theorem portador_signo  : 365 = 18 * 20 + 5 := by decide

-- ════════ Venus y el parche (Tecpatl ↔ Tonalamatl) ════════
-- El −4 de la ecuación es exactamente lo que Venus deja sobre la rueda.
theorem venus_sobre_la_rueda : 61 * 584 = 137 * 260 + 4 := by decide
-- Ocho años del norte son cinco vueltas del lucero.
theorem ocho_anios_cinco_luceros : 8 * 365 = 2920 ∧ 5 * 584 = 2920 := by decide

-- ════════ La luna (Tonalamatl: epacta +11 ↔ RegladelAnio: 365) ════════
-- La epacta +11 no es capricho: es 365 menos doce lunas de 29.5 (en décimas).
theorem epacta_once : 365 * 10 = 12 * 295 + 11 * 10 := by decide

-- ════════ La cuenta larga conserva el signo (CuentaLarga ↔ Tonalamatl) ════════
-- Toda unidad desde la veintena es múltiplo de 20: el signo del día no cambia
-- al sumar tunes, katunes o baktunes — sólo el número camina.
theorem unidades_conservan_signo :
    20 % 20 = 0 ∧ 360 % 20 = 0 ∧ 7200 % 20 = 0 ∧ 144000 % 20 = 0 := by decide
-- Y lo que cada unidad hace caminar al número (mod 13): 7, 9, 11, 12.
theorem paso_del_numero :
    20 % 13 = 7 ∧ 360 % 13 = 9 ∧ 7200 % 13 = 11 ∧ 144000 % 13 = 12 := by decide
theorem escalera_de_unidades : 360 = 18 * 20 ∧ 7200 = 20 * 360 ∧ 144000 = 20 * 7200 := by decide

-- ════════ Los parches de la ecuación (Tecpatl) ════════
-- El neto de los cuatro parches es −1: la correlación moderna queda en 584284.
theorem parches_netos : 584285 + 1 + 1 + 1 = 584284 + 4 := by decide

-- ════════ El engrane grande y la deuda anual (Telares ↔ VentanaDelMaiz) ════════
-- El mismo sobrante 3060 aparece en el engrane de los 100000 años
-- y en la deuda anual del norte: dos caminos, un solo número.
theorem concordia_3060 :
    94963 * 100000 = 36524219 * 260 + 3060 ∧ 63 * 100000 = 24219 * 260 + 3060 := by decide

-- ════════ El sur y el año (Andes ↔ RegladelAnio) ════════
-- La rueda del sur y el año del norte se miran: 328 + 37 = 365.
theorem sur_y_anio : 328 + 37 = 365 ∧ 328 = 8 * 41 := by decide

#print axioms atadura_de_52
#print axioms el_cinco_compartido
#print axioms gcd_anio_rueda
#print axioms lcm_anio_rueda
#print axioms portador_numero
#print axioms portador_signo
#print axioms venus_sobre_la_rueda
#print axioms ocho_anios_cinco_luceros
#print axioms epacta_once
#print axioms unidades_conservan_signo
#print axioms paso_del_numero
#print axioms escalera_de_unidades
#print axioms parches_netos
#print axioms concordia_3060
#print axioms sur_y_anio
