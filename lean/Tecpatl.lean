/-
  Tecpatl.lean — La ecuación unificada de Anáhuac, formalizada en Lean 4
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas (sólo el núcleo de Lean).

  Cotejado el 23 dic 2026 contra la entrega tesis v38
  (1_Tecpatl_v38.zip, sha256 5c008db3…1773): las constantes 584285,
  568442, 2240622, 2276643 y 4326484, y las fórmulas de número, signo,
  lugar y señor son las mismas de la Obra maestra §1 y de la
  calculadora oficial (Cuenta_de_Anahuac_completa.html, E1 y E2).

  Qué certifica este archivo: la ARITMÉTICA de la ecuación — sus
  definiciones son coherentes, las tres anclas se evalúan a lo declarado,
  el ciclo de 260 es consecuencia del teorema chino del residuo (13 y 20
  coprimos), los portadores de año son exactamente 4 signos, y el reinicio
  de los señores de la noche en el día 260.

  Qué NO certifica: la correlación histórica (que la constante 584283 para
  la era colonial sea la correcta). Eso es evidencia empírica, no teorema;
  lo respaldan los registros sellados pred_*/res_* del proyecto.

  Cada teorema se demuestra con `decide` (reducción en el núcleo de Lean,
  sin confiar en código compilado) u `omega` (aritmética lineal entera,
  certificada por el núcleo). No hay `sorry` ni `native_decide`.
-/

namespace Tecpatl

/-- Indicador: 1 si la condición se cumple, 0 si no. -/
def ind (b : Bool) : Int := if b then 1 else 0

/-- La constante de correlación por eras:
    C(J) = 584285 + [J≥568442] − 4·[J≥2240622] + [J≥2276643] + [J≥4326484] -/
def C (J : Int) : Int :=
  584285 + ind (J ≥ 568442) - 4 * ind (J ≥ 2240622)
         + ind (J ≥ 2276643) + ind (J ≥ 4326484)

/-- Días transcurridos de la cuenta: D = J − C(J). -/
def D (J : Int) : Int := J - C J

/-- Número del día (1 a 13). -/
def numero (d : Int) : Int := (d + 3) % 13 + 1

/-- Signo del día (índice 0 a 19: 0 Cipactli … 4 Cóatl … 10 Ozomatli,
    11 Malinalli, 12 Ácatl … 19 Xóchitl). -/
def signo (d : Int) : Int := (d + 19) % 20

/-- Lugar en el tonalpohualli (1 a 260). -/
def lugar (d : Int) : Int := (d + 159) % 260 + 1

/-- Señor de la noche (1.º a 9.º), calculado del lugar:
    L = ((p−1) mod 9) + 1. Que dependa del LUGAR y no del día corrido
    es exactamente la regla del reinicio. -/
def senor (d : Int) : Int := (lugar d - 1) % 9 + 1

/- ════════════════════════════════════════════════════════════════
   1. LAS TRES ANCLAS — evaluación exacta, verificada por el núcleo
   ════════════════════════════════════════════════════════════════ -/

/-- Ancla viva: 20 de diciembre de 2026 (gregoriano), JDN 2461395
    = 7 Malinalli, lugar 72, 9.º señor (Tláloc). -/
theorem ancla_2026 :
    numero (D 2461395) = 7 ∧ signo (D 2461395) = 11 ∧
    lugar (D 2461395) = 72 ∧ senor (D 2461395) = 9 := by decide

/-- Ancla colonial: 13 de agosto de 1521 (juliano), JDN 2276828, caída
    de Tenochtitlan = 1 Cóatl, lugar 105, 6.º señor (Chalchiuhtlicue). -/
theorem ancla_1521 :
    numero (D 2276828) = 1 ∧ signo (D 2276828) = 4 ∧
    lugar (D 2276828) = 105 ∧ senor (D 2276828) = 6 := by decide

/-- Ancla moderna: 1 de enero de 1994 (gregoriano), JDN 2449354
    = 4 Ozomatli, lugar 251, 8.º señor (Tepeyóllotl). -/
theorem ancla_1994 :
    numero (D 2449354) = 4 ∧ signo (D 2449354) = 10 ∧
    lugar (D 2449354) = 251 ∧ senor (D 2449354) = 8 := by decide

/-- En la era colonial y moderna (2276643 ≤ J < 4326484, del día doble
    de 1521 en adelante) la constante vale exactamente 584283, como
    declara la tesis. -/
theorem constante_era_actual (J : Int)
    (h₁ : J ≥ 2276643) (h₂ : J < 4326484) : C J = 584283 := by
  unfold C ind
  simp only [ge_iff_le, decide_eq_true_eq]
  omega

/- ════════════════════════════════════════════════════════════════
   2. EL CICLO DE 260 — teorema chino del residuo con 13 y 20
   ════════════════════════════════════════════════════════════════ -/

/-- 13 y 20 no comparten divisores. -/
theorem trece_veinte_coprimos : Nat.gcd 13 20 = 1 := by decide

/-- Su mínimo común múltiplo es 260: la medida del tonalpohualli. -/
theorem mcm_260 : Nat.lcm 13 20 = 260 := by decide

/-- Periodicidad: a los 260 días, número, signo, lugar y señor
    regresan exactamente. Vale para TODO día d, sin excepción. -/
theorem periodicidad_260 (d : Int) :
    numero (d + 260) = numero d ∧ signo (d + 260) = signo d ∧
    lugar (d + 260) = lugar d ∧ senor (d + 260) = senor d := by
  unfold numero signo senor lugar
  omega

/-- Nada menor regresa: el lugar no se repite antes de 260 días.
    (Teorema chino del residuo: como 13 y 20 son coprimos, el par
    número–signo sólo coincide cuando coinciden ambos ciclos.) -/
theorem nada_antes_de_260 (d k : Int) (h₁ : 0 < k) (h₂ : k < 260) :
    lugar (d + k) ≠ lugar d := by
  unfold lugar
  omega

/-- El lugar determina el par (número, signo) y viceversa: dos días
    tienen el mismo lugar exactamente cuando comparten número Y signo.
    Esta equivalencia ES el teorema chino del residuo para 13×20. -/
theorem lugar_equivale_a_numero_y_signo (d₁ d₂ : Int) :
    lugar d₁ = lugar d₂ ↔ (numero d₁ = numero d₂ ∧ signo d₁ = signo d₂) := by
  unfold lugar numero signo
  omega

/- ════════════════════════════════════════════════════════════════
   3. PORTADORES DE AÑO — por qué sólo 4 signos cargan años
   ════════════════════════════════════════════════════════════════ -/

/-- Un año de 365 días corre el signo exactamente 5 lugares
    (365 mod 20 = 5). -/
theorem portador_signo (d : Int) :
    signo (d + 365) = (signo d + 5) % 20 := by
  unfold signo
  omega

/-- Y sube el número exactamente en 1 (365 mod 13 = 1). -/
theorem portador_numero (d : Int) :
    numero (d + 365) = numero d % 13 + 1 := by
  unfold numero
  omega

/-- A los 4 años de 365, el signo regresa (4·365 = 1460 y
    1460 mod 20 = 0): por eso los portadores son exactamente
    CUATRO signos, separados de 5 en 5 (Ácatl, Técpatl, Calli, Tochtli). -/
theorem cuatro_portadores (d : Int) :
    signo (d + 1460) = signo d := by
  unfold signo
  omega

/- ════════════════════════════════════════════════════════════════
   4. SEÑORES DE LA NOCHE — el reinicio del día 260
   ════════════════════════════════════════════════════════════════ -/

/-- El día 260 del tonalpohualli lleva al 8.º señor (Tepeyóllotl)… -/
theorem senor_dia_260 (d : Int) (h : lugar d = 260) : senor d = 8 := by
  unfold senor
  omega

/-- …y el día 1 siguiente lleva al 1.º (Xiuhtecuhtli): la cuenta de 9
    REINICIA con el tonalpohualli en vez de seguir corrida. 260 no es
    múltiplo de 9 (260 = 9·28 + 8): sin reinicio, el día 1 caería en
    el 9.º; con la definición por lugar, cae en el 1.º. -/
theorem senor_reinicia (d : Int) (h : lugar d = 1) : senor d = 1 := by
  unfold senor
  omega

/-- 260 mod 9 = 8: la razón aritmética de que el ciclo de 9 no cierre
    parejo y haga falta la regla del reinicio. -/
theorem nueve_no_cierra : (260 : Nat) % 9 = 8 := by decide

/- ════════════════════════════════════════════════════════════════
   5. COTA GLOBAL — los valores siempre caen en su rango
   ════════════════════════════════════════════════════════════════ -/

theorem rangos (d : Int) :
    (1 ≤ numero d ∧ numero d ≤ 13) ∧
    (0 ≤ signo d ∧ signo d ≤ 19) ∧
    (1 ≤ lugar d ∧ lugar d ≤ 260) ∧
    (1 ≤ senor d ∧ senor d ≤ 9) := by
  unfold numero signo lugar senor
  omega

end Tecpatl

/- Axiomas usados por cada teorema: debe salir vacío («does not depend
   on any axioms») o, a lo más, los tres axiomas estándar de Lean
   (propext, Classical.choice, Quot.sound). Nunca `sorryAx` (demostración
   incompleta) ni `Lean.ofReduceBool` (confianza en código compilado).
   Se listan los 16 teoremas. -/
#print axioms Tecpatl.ancla_2026
#print axioms Tecpatl.ancla_1521
#print axioms Tecpatl.ancla_1994
#print axioms Tecpatl.constante_era_actual
#print axioms Tecpatl.trece_veinte_coprimos
#print axioms Tecpatl.mcm_260
#print axioms Tecpatl.periodicidad_260
#print axioms Tecpatl.nada_antes_de_260
#print axioms Tecpatl.lugar_equivale_a_numero_y_signo
#print axioms Tecpatl.portador_signo
#print axioms Tecpatl.portador_numero
#print axioms Tecpatl.cuatro_portadores
#print axioms Tecpatl.senor_dia_260
#print axioms Tecpatl.senor_reinicia
#print axioms Tecpatl.nueve_no_cierra
#print axioms Tecpatl.rangos
