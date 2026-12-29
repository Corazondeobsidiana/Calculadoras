/-
  TelaresDelCielo.lean — La deuda de los calendarios con el cielo
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas. Entra al sello en la v38.1
  (Hugo, 23 dic 2026: «No hay v39. Va a ser v38.1»): con ella el sello
  suma 124 teoremas en ocho archivos. Los 115 de la v38 publicada no cambian.

  Qué certifica: aritmética ENTERA sobre dos fichas declaradas.
  Ficha 1 (año trópico): 365.24219 días = 36 524 219 / 100 000.
  Ficha 2 (mes sideral): 27.32166 días = 2 732 166 / 100 000.
  Las fichas son constantes medidas (astronomía moderna); el sello
  certifica las cuentas SOBRE ellas, no el cielo, y con otros
  decimales cambian los dientes pero no la estructura.

  Qué NO certifica: que cuenta alguna haya corrido sin cortes, que
  el día doble de 1521 haya sido esta corrección (lectura ◇ del
  autor, «la deuda del maíz»), ni ninguna afirmación histórica.

  Sin `sorry` y sin `native_decide`.
-/

set_option maxRecDepth 1000000

namespace TelaresDelCielo

/- ════════════════════════════════════════════════════════════════
   1. EL TELAR DEL SOL (norte): el año de la obra contra el año
      trópico. Año de la obra: 365 + 63/260 = 94 963/260 días.
   ════════════════════════════════════════════════════════════════ -/

/-- En la escala común de 1/26 000 000 de día, las dos ruedas son
    enteras y difieren en 3 060 partes; reducido por 20, la deuda es
    153 partes sobre 1 300 000 por año. -/
theorem telar_del_sol_dientes :
    94963 * 100000 = 36524219 * 260 + 3060 ∧
    3060 = 20 * 153 ∧ 26000000 = 20 * 1300000 := by
  decide

/-- 153 = 9 × 17 y 1 300 000 = 2⁵ × 5⁵ × 13: ningún primo compartido. -/
theorem ciento_cincuenta_y_tres :
    153 = 9 * 17 ∧ 1300000 = 2^5 * 5^5 * 13 := by
  decide

/-- La deuda del norte es coprima con su rueda: mcd 1 y mcm el
    producto. Como el 13 con el 20 y el 11 con el 30, teje completo:
    el primer cierre es el último (1 300 000 años). -/
theorem deuda_coprima :
    Nat.gcd 153 1300000 = 1 ∧
    Nat.lcm 153 1300000 = 153 * 1300000 := by
  decide

/-- El primer año en que la deuda completa un día entero es el 8 497:
    153 × 8 496 < 1 300 000 ≤ 153 × 8 497. -/
theorem deuda_de_un_dia :
    153 * 8496 < 1300000 ∧ 1300000 ≤ 153 * 8497 := by
  decide

/- ════════════════════════════════════════════════════════════════
   2. EL TELAR DE LA LUNA (sur): la rueda de 328 contra doce meses
      siderales (ficha 27.32166).
   ════════════════════════════════════════════════════════════════ -/

/-- En la escala de 1/100 000 de día, la rueda de 328 noches mide
    32 800 000 y doce meses siderales 32 785 992: difieren en 14 008;
    reducido por 8, la deuda es 1 751 partes sobre 12 500 por rueda. -/
theorem telar_de_la_luna_dientes :
    328 * 100000 = 12 * 2732166 + 14008 ∧
    14008 = 8 * 1751 ∧ 100000 = 8 * 12500 := by
  decide

/-- 1 751 = 17 × 103 y 12 500 = 2² × 5⁵: ningún primo compartido. -/
theorem mil_setecientos_cincuenta_y_uno :
    1751 = 17 * 103 ∧ 12500 = 2^2 * 5^5 := by
  decide

/-- La deuda del sur también es coprima con su rueda: mcd 1 y mcm el
    producto. El tercer telar que teje completo. -/
theorem luna_coprima :
    Nat.gcd 1751 12500 = 1 ∧
    Nat.lcm 1751 12500 = 1751 * 12500 := by
  decide

/-- La primera rueda en que la deuda del sur completa un día entero
    es la octava: 1 751 × 7 < 12 500 ≤ 1 751 × 8. -/
theorem deuda_de_la_luna :
    1751 * 7 < 12500 ∧ 12500 ≤ 1751 * 8 := by
  decide

/- ════════════════════════════════════════════════════════════════
   3. EL CONTRASTE: por qué el norte pudo ser aritmética y el sur
      tuvo que ser observatorio.
   ════════════════════════════════════════════════════════════════ -/

/-- La deuda del sur corre más de mil veces más aprisa que la del
    norte: 1 751/12 500 > 1000 × (153/1 300 000), en cruz. El norte
    puede correr a ciegas milenios; el sur debe mirar el cielo cada
    año — sus propios números dictan el método. -/
theorem mil_veces_mas_aprisa :
    1000 * (153 * 12500) < 1751 * 1300000 := by
  decide

end TelaresDelCielo

#print axioms TelaresDelCielo.telar_del_sol_dientes
#print axioms TelaresDelCielo.ciento_cincuenta_y_tres
#print axioms TelaresDelCielo.deuda_coprima
#print axioms TelaresDelCielo.deuda_de_un_dia
#print axioms TelaresDelCielo.telar_de_la_luna_dientes
#print axioms TelaresDelCielo.mil_setecientos_cincuenta_y_uno
#print axioms TelaresDelCielo.luna_coprima
#print axioms TelaresDelCielo.deuda_de_la_luna
#print axioms TelaresDelCielo.mil_veces_mas_aprisa
