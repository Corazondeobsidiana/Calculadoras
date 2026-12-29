/-
  PiedraClave.lean — La piedra clave: todo es proyección de una sola cuenta
  COLA DE LA v39 · no toca el sello de 115 · 24 de diciembre de 2026

  Encargo de Hugo: ¿se reducen todos los teoremas a una sola fórmula?
  Respuesta sellada: sí — del lado del calendario, TODO es proyección de un
  solo entero D, y D viene de una sola función, C(J), la ecuación de la obra
  (sellada en Tecpatl.lean). Esta pieza sella la estructura de proyección:
  coherencia (un D, una lectura), determinación (una lectura, un D en la
  rueda) y existencia (toda lectura posible ocurre). Lo que NO cabe en la
  fórmula son las fichas del cielo (365.24219, la luna, Venus): se miden, no
  se deducen — y de casar fórmula con fichas nacen las deudas ya selladas.
  Todo ✦ (se calcula).
-/

-- Las proyecciones de la obra (D = J − C(J), con C sellada en Tecpatl):
def numeroDe (d : Nat) : Nat := (d + 3) % 13 + 1
def signoDe  (d : Nat) : Nat := (d + 19) % 20
def lugarDe  (d : Nat) : Nat := (d + 159) % 260 + 1
-- El señor cuelga del lugar (la casilla doble del 260 es definición del autor):
def senorDe  (d : Nat) : Nat := (lugarDe d - 1) % 9 + 1

-- ════════ PIEDRA CLAVE 1 · Coherencia: un D, una sola lectura ════════
-- Dos días con el mismo residuo en la rueda tienen la MISMA lectura entera.
theorem piedra_clave_coherencia (d₁ d₂ : Nat) (h : d₁ % 260 = d₂ % 260) :
    numeroDe d₁ = numeroDe d₂ ∧ signoDe d₁ = signoDe d₂ ∧ lugarDe d₁ = lugarDe d₂ := by
  unfold numeroDe signoDe lugarDe
  omega

-- ════════ PIEDRA CLAVE 2 · Determinación: una lectura, un solo D ════════
-- Número y signo juntos fuerzan el residuo: no hay dos días distintos de la
-- rueda con la misma lectura (el dia_unico de LaUnicaSalida, ahora sobre
-- las proyecciones mismas).
theorem piedra_clave_determinacion (d₁ d₂ : Nat)
    (hn : numeroDe d₁ = numeroDe d₂) (hs : signoDe d₁ = signoDe d₂) :
    d₁ % 260 = d₂ % 260 := by
  simp only [numeroDe, signoDe] at hn hs
  omega

-- ════════ PIEDRA CLAVE 3 · Existencia: toda lectura posible ocurre ════════
-- Testigo explícito: 40 ≡ 1 (mod 13) y 40 ≡ 0 (mod 20); 221 = 13·17 ≡ 1
-- (mod 20) y ≡ 0 (mod 13). [Comentario corregido el 24 dic 2026 tras caza
-- de la sesión v39: antes decía «40·20 ≡ 1 (mod 13)», que da 7. La prueba
-- no cambia; la huella sí.]
theorem piedra_clave_existencia (n s : Nat) :
    ((40 * n + 221 * s) % 260) % 13 = n % 13 ∧
    ((40 * n + 221 * s) % 260) % 20 = s % 20 := by
  omega

-- ════════ El ancla de la cuerda ════════
-- Con la ecuación de Tecpatl: 13 ago 1521 (J 2276828) da D = 1692545.
-- La proyección entrega la lectura sellada de la obra: 1 Cóatl, lugar 105.
theorem ancla_1521 :
    numeroDe 1692545 = 1 ∧ signoDe 1692545 = 4 ∧ lugarDe 1692545 = 105 := by decide

-- ════════ El telar del señor ════════
-- 9 y 260 son coprimos: sin la casilla doble, los señores tardarían 2,340
-- días en cerrar con la rueda. La casilla doble (definición del autor) los
-- cierra en 260: es la costura de los señores.
theorem telar_del_senor : Nat.lcm 260 9 = 2340 ∧ 2340 = 9 * 260 := by decide

#print axioms piedra_clave_coherencia
#print axioms piedra_clave_determinacion
#print axioms piedra_clave_existencia
#print axioms ancla_1521
#print axioms telar_del_senor
