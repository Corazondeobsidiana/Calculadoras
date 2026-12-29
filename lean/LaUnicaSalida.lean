/-
  LaUnicaSalida.lean — Que los sellos digan la única salida posible
  COLA DE LA v39 · no toca el sello de 115 · 24 de diciembre de 2026

  Encargo de Hugo: no sólo verificar consistencia — que los sellos digan
  CUÁL es la única salida posible, si es que hay. Cada teorema aquí es de
  unicidad: «todo lo que cumple las condiciones selladas ES este valor».
  Todo ✦ (se calcula). Constantes ◆ en sus piezas de origen.
-/

-- ════════ Número y signo nombran UN solo día (el corazón del sistema) ════════
-- Dos lugares de la rueda con el mismo número (mod 13) y el mismo signo
-- (mod 20) son el mismo lugar: la lectura de un día tiene una única salida.
theorem dia_unico (a b : Nat) (ha : a < 260) (hb : b < 260)
    (hn : a % 13 = b % 13) (hs : a % 20 = b % 20) : a = b := by omega

-- ════════ La atadura de 52 años es la única primera ════════
-- Ningún n menor que 18980 es común al año y a la rueda; 18980 sí lo es.
theorem atadura_existe : 18980 % 365 = 0 ∧ 18980 % 260 = 0 := by decide
-- Basta revisar los 52 múltiplos del año menores que la atadura:
theorem atadura_chica : ∀ k, k < 52 → 0 < k → (365 * k) % 260 ≠ 0 := by decide
-- Y todo candidato es uno de esos múltiplos (n % 365 = 0 lo fuerza):
theorem atadura_unica (n : Nat) (hlt : n < 18980) (hpos : 0 < n)
    (h365 : n % 365 = 0) (h260 : n % 260 = 0) : False := by
  have h1 : n / 365 < 52 := by omega
  have h2 : 0 < n / 365 := by omega
  have h3 : n = 365 * (n / 365) := by omega
  exact atadura_chica (n / 365) h1 h2 (h3 ▸ h260)

-- ════════ La ventana del maíz es única ════════
-- El año en que la deuda del norte cumple su primer día entero sólo puede
-- ser 8497 (con la ficha 365.24219): no hay otra salida.
theorem ventana_unica (y : Nat) :
    (153 * (y - 1) < 1300000 ∧ 1300000 ≤ 153 * y) ↔ y = 8497 := by omega

-- ════════ El −4 de Venus es el único parche chico ════════
-- La única resta menor que una rueda que cierra 61 vueltas de Venus
-- sobre la cuenta de 260 es exactamente 4.
theorem venus_unico_parche : ∀ r, r < 260 → ((35624 - r) % 260 = 0 ↔ r = 4) := by omega
theorem venus_resto : (61 * 584) % 260 = 4 := by decide

-- ════════ La epacta sólo puede ser 11 ════════
-- Lo que el año deja sobre doce lunas (en décimas de día) fuerza e = 11.
theorem epacta_unica (e : Nat) : (3650 = 12 * 295 + e * 10) ↔ e = 11 := by omega

-- ════════ La única libertad de una correlación es la rueda entera ════════
-- Dos correlaciones que dan el mismo día en TODA fecha difieren por fuerza
-- en ruedas completas de 260 — no existe otra salida.
theorem correlaciones_hermanas (c₁ c₂ : Nat) :
    (∀ D, (D + c₁) % 260 = (D + c₂) % 260) ↔ c₁ % 260 = c₂ % 260 := by
  constructor
  · intro h; have := h 0; omega
  · intro h D; omega

#print axioms dia_unico
#print axioms atadura_existe
#print axioms atadura_chica
#print axioms atadura_unica
#print axioms ventana_unica
#print axioms venus_unico_parche
#print axioms venus_resto
#print axioms epacta_unica
#print axioms correlaciones_hermanas
