/-
  VentanaDelMaiz.lean — La ventana del maíz y sus hermanas
  COLA DE LA v39 · no toca el sello de 115 · 24 de diciembre de 2026

  Idea (de Hugo, noche del 23 al 24 dic): usar los sellos para auditar los
  sellos. La regla del año del norte acumula deuda contra el año trópico;
  el día doble de 1521 se lee (◇) como el pago de esa deuda. Aquí se sella
  el MENÚ COMPLETO de opciones matemáticamente posibles: si 1521 pagó la
  deuda k-ésima (k = 1, 2, 3), ¿en qué año arrancó la cuenta?

  Marcas: las fichas del año trópico son ◆ (constantes conocidas con ficha);
  las ventanas son ✦ (se calculan: desigualdades de enteros que cualquiera
  puede verificar); que el maíz del Balsas viva en la ventana de k = 1 es ◇
  (lectura del autor, no prueba — ver NOTA_dia_doble_la_deuda_del_maiz.md).

  Ficha A (◆): año trópico = 365.24219 días (24219/100000 de día sobre 365).
  Ficha B (◆): año trópico = 365.2421897 días (valor más fino de la misma
  constante; muestra la sensibilidad de la ventana a la quinta decimal).

  La regla del año aporta 63 días por año sobre la rueda de 260 (definición
  de la obra). Deuda anual = 63/260 − fracción del año trópico.
-/

-- ════════ La deuda anual del norte, ficha A ════════
-- 63/260 − 24219/100000 = 3060/26000000 = 153/1300000 de día por año
theorem deuda_anual_ficha_A : 63 * 100000 = 24219 * 260 + 3060 := by decide
theorem deuda_en_minimos_A : 3060 = 20 * 153 := by decide

-- ════════ Las ventanas: k pagos, ficha A ════════
-- La deuda llega a k días enteros justo en el año de cada ventana.
-- k = 1: un día de deuda se cumple en el año 8497 de la cuenta.
theorem ventana_k1 : 153 * 8496 < 1 * 1300000 ∧ 1 * 1300000 ≤ 153 * 8497 := by decide
-- k = 2: dos días de deuda se cumplen en el año 16994.
theorem ventana_k2 : 153 * 16993 < 2 * 1300000 ∧ 2 * 1300000 ≤ 153 * 16994 := by decide
-- k = 3: tres días de deuda se cumplen en el año 25491.
theorem ventana_k3 : 153 * 25490 < 3 * 1300000 ∧ 3 * 1300000 ≤ 153 * 25491 := by decide

-- ════════ El ancla: si el día doble de 1521 pagó la deuda k-ésima ════════
-- (la lectura ◇ es k = 1: arranque ~6,976 años antes de nuestra era,
--  donde vive el maíz del Balsas; k = 2 y k = 3 quedan selladas por si
--  alguna fuente o fechamiento empuja hacia ellas)
theorem ancla_k1 : 8497 = 1521 + 6976 := by decide
theorem ancla_k2 : 16994 = 1521 + 15473 := by decide
theorem ancla_k3 : 25491 = 1521 + 23970 := by decide

-- ════════ La banda del ritmo: ficha B (sensibilidad) ════════
-- 63/260 − 2421897/10000000 = 306780/2600000000 = 15339/130000000
theorem deuda_anual_ficha_B : 63 * 10000000 = 2421897 * 260 + 306780 := by decide
theorem deuda_en_minimos_B : 306780 = 20 * 15339 := by decide
-- Con la ficha fina, el primer día de deuda se cumple en el año 8476.
theorem ventana_k1_fina : 15339 * 8475 < 130000000 ∧ 130000000 ≤ 15339 * 8476 := by decide
-- La banda: entre una ficha y otra, la ventana se mueve 21 años.
theorem banda_del_ritmo : 8497 = 8476 + 21 := by decide

-- ════════ Las cuentas que sólo cuentan no acumulan deuda ════════
-- La rueda de 260 vuelve exacta siempre: conteo puro, deuda cero.
-- (Por eso la deuda sólo nace donde una cuenta modela al cielo.)
theorem rueda_exacta (n : Nat) : (n + 260) % 260 = n % 260 := Nat.add_mod_right n 260

#print axioms deuda_anual_ficha_A
#print axioms deuda_en_minimos_A
#print axioms ventana_k1
#print axioms ventana_k2
#print axioms ventana_k3
#print axioms ancla_k1
#print axioms ancla_k2
#print axioms ancla_k3
#print axioms deuda_anual_ficha_B
#print axioms deuda_en_minimos_B
#print axioms ventana_k1_fina
#print axioms banda_del_ritmo
#print axioms rueda_exacta
