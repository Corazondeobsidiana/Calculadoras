/-
  Tonalamatl.lean — El esqueleto del tonalámatl, formalizado en Lean 4
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas (sólo el núcleo de Lean).
  Acompaña a Tecpatl.lean (la ecuación); las definiciones base son las
  mismas, repetidas aquí para que el archivo compile solo.

  Qué certifica: la ARITMÉTICA del telar — que la posición en la trecena
  es el número del día, que cada signo abre exactamente una de las 20
  trecenas, el reparto exacto de los rumbos (65 días cada uno), que el
  espejo es involución, manda cada rumbo a su opuesto y vive a media
  rueda (130 días), y que la trecena 20 abre en 1 Tochtli y cierra en
  13 Xóchitl, como la lámina 20 del Tonalámatl de Aubin.

  Qué NO certifica: las aves, los patronos y las venturas (eso es
  registro de las fuentes ◆ o lectura del autor ◇, no aritmética), ni
  la correlación histórica (los sellos pred_*/res_* del proyecto).

  Rumbo y espejo se formalizan como los define la obra (y la app):
  rumbo = signo mod 4 (0 oriente Tlapcopa, 1 norte Mictlampa,
  2 poniente Cihuatlampa, 3 sur Huitztlampa); espejo = signo + 10
  mod 20. Sin `sorry` y sin `native_decide`.
-/

namespace Tonalamatl

/-- Las definiciones de la ecuación (las mismas de Tecpatl.lean). -/
def ind (b : Bool) : Int := if b then 1 else 0

def C (J : Int) : Int :=
  584285 + ind (J ≥ 568442) - 4 * ind (J ≥ 2240622)
         + ind (J ≥ 2276643) + ind (J ≥ 4326484)

def D (J : Int) : Int := J - C J

def numero (d : Int) : Int := (d + 3) % 13 + 1

def signo (d : Int) : Int := (d + 19) % 20

def lugar (d : Int) : Int := (d + 159) % 260 + 1

def senor (d : Int) : Int := (lugar d - 1) % 9 + 1

/- Las definiciones propias del tonalámatl. -/

/-- La trecena a la que pertenece el día (1 a 20). -/
def trecena (d : Int) : Int := (lugar d - 1) / 13 + 1

/-- La posición dentro de la trecena (1 a 13). -/
def posTrecena (d : Int) : Int := (lugar d - 1) % 13 + 1

/-- El rumbo del signo: 0 oriente, 1 norte, 2 poniente, 3 sur. -/
def rumbo (s : Int) : Int := s % 4

/-- El espejo del signo: el que está enfrente, a 10 lugares. -/
def espejo (s : Int) : Int := (s + 10) % 20

/- ════════════════════════════════════════════════════════════════
   1. EL TELAR: trecenas y láminas
   ════════════════════════════════════════════════════════════════ -/

/-- 20 trecenas de 13 días son la rueda entera. -/
theorem veinte_trecenas : (20 : Nat) * 13 = 260 := by decide

/-- La posición en la trecena ES el número del día: por eso toda
    trecena abre con 1 y cierra con 13. (Vale porque 13 divide a 260.) -/
theorem posicion_es_numero (d : Int) : posTrecena d = numero d := by
  unfold posTrecena numero lugar
  omega

/-- El signo se lee directo del lugar: signo = (lugar − 1) mod 20.
    (Vale porque 20 divide a 260.) -/
theorem signo_del_lugar (d : Int) : signo d = (lugar d - 1) % 20 := by
  unfold signo lugar
  omega

/-- El día que abre una trecena siempre lleva el número 1. -/
theorem trecena_abre_con_uno (d : Int) (h : (lugar d - 1) % 13 = 0) :
    numero d = 1 := by
  have := posicion_es_numero d
  unfold posTrecena at this
  omega

/-- Dos trecenas distintas abren con signos distintos: como 13 y 20 no
    comparten divisores, los 20 abridores no se repiten… -/
theorem abridores_distintos (t₁ t₂ : Int)
    (h₁ : 0 ≤ t₁ ∧ t₁ < 20) (h₂ : 0 ≤ t₂ ∧ t₂ < 20)
    (h : (13 * t₁) % 20 = (13 * t₂) % 20) : t₁ = t₂ := by
  omega

/-- …y entonces cada uno de los 20 signos abre exactamente una trecena:
    la estructura de las 20 láminas del tonalámatl. -/
theorem cada_signo_abre_una : ∀ s < 20, ∃ t < 20, (13 * t) % 20 = s := by
  decide

/-- La trecena y la posición rearman el lugar: el telar no pierde hilos. -/
theorem telar_sin_huecos (d : Int) :
    lugar d = 13 * (trecena d - 1) + posTrecena d := by
  unfold trecena posTrecena lugar
  omega

/-- Rangos: trecena 1–20, posición 1–13. -/
theorem rangos_telar (d : Int) :
    (1 ≤ trecena d ∧ trecena d ≤ 20) ∧
    (1 ≤ posTrecena d ∧ posTrecena d ≤ 13) := by
  unfold trecena posTrecena lugar
  omega

/- ════════════════════════════════════════════════════════════════
   2. LOS RUMBOS: el reparto exacto
   ════════════════════════════════════════════════════════════════ -/

/-- Los rumbos giran un paso por día: oriente, norte, poniente, sur. -/
theorem rumbo_avanza (d : Int) :
    rumbo (signo (d + 1)) = (rumbo (signo d) + 1) % 4 := by
  unfold rumbo signo
  omega

/-- Cada signo ocupa exactamente 13 de los 260 lugares de la rueda.
    (Contado sobre los residuos del lugar, que por `signo_del_lugar`
    son el signo.) -/
theorem cada_signo_trece_lugares :
    ∀ s < 20, ((List.range 260).filter (fun p => p % 20 == s)).length = 13 := by
  decide

/-- Cada rumbo recibe exactamente 65 días de los 260: 5 signos por
    rumbo, 13 lugares por signo. -/
theorem rumbos_65 :
    ∀ r < 4, ((List.range 260).filter (fun p => (p % 20) % 4 == r)).length = 65 := by
  decide

/- ════════════════════════════════════════════════════════════════
   3. EL ESPEJO: involución, opuesto y media rueda
   ════════════════════════════════════════════════════════════════ -/

/-- El espejo del espejo es el mismo signo. -/
theorem espejo_involucion (s : Int) (h : 0 ≤ s ∧ s < 20) :
    espejo (espejo s) = s := by
  unfold espejo
  omega

/-- Ningún signo es su propio espejo (vale para todo entero). -/
theorem espejo_distinto (s : Int) :
    espejo s ≠ s := by
  unfold espejo
  omega

/-- El espejo manda cada rumbo a su opuesto: oriente ↔ poniente,
    norte ↔ sur. -/
theorem espejo_rumbo_opuesto (s : Int) :
    rumbo (espejo s) = (rumbo s + 2) % 4 := by
  unfold rumbo espejo
  omega

/-- El espejo vive a media rueda: a los 130 días el número regresa
    igual y el signo llega exactamente a su espejo.
    (130 = 10 × 13: múltiplo de 13, y 130 mod 20 = 10.) -/
theorem espejo_a_media_rueda (d : Int) :
    numero (d + 130) = numero d ∧ signo (d + 130) = espejo (signo d) := by
  unfold numero signo espejo
  omega

/-- Y el lugar salta justo media rueda, hacia adelante o regresando. -/
theorem media_rueda_en_lugar (d : Int) :
    lugar (d + 130) = lugar d + 130 ∨ lugar (d + 130) = lugar d - 130 := by
  unfold lugar
  omega

/- ════════════════════════════════════════════════════════════════
   4. LA LÁMINA 20: lo que dibuja el Tonalámatl de Aubin
   ════════════════════════════════════════════════════════════════ -/

/-- La trecena 20 abre en el lugar 248 con 1 Tochtli (signo 7):
    la trecena de la lámina 20 de Aubin. -/
theorem lamina_20_abre_1_tochtli (d : Int) (h : lugar d = 248) :
    numero d = 1 ∧ signo d = 7 ∧ trecena d = 20 := by
  unfold numero signo trecena lugar at *
  omega

/-- Y la rueda cierra en 13 Xóchitl (número 13, signo 19), el día 260 —
    el de la casilla doble. -/
theorem dia_260_es_13_xochitl (d : Int) (h : lugar d = 260) :
    numero d = 13 ∧ signo d = 19 := by
  unfold numero signo lugar at *
  omega

/-- El día 260 lleva al 8.º señor y el día 1 al 1.º (el reinicio ya
    demostrado en Tecpatl.lean; aquí se repite por completitud). -/
theorem casilla_doble (d : Int) :
    (lugar d = 260 → senor d = 8) ∧ (lugar d = 1 → senor d = 1) := by
  unfold senor
  omega

/-- 260 mod 9 = 8: por eso la cuenta de 9 no cierra pareja y la lámina
    20 necesita la casilla doble. -/
theorem nueve_no_cierra : (260 : Nat) % 9 = 8 := by decide


/- ════════════════════════════════════════════════════════════════
   EL CONTRASTE DE LOS DOS TELARES (añadido 23 dic 2026)
   China engrana 10 troncos con 12 ramas; Anáhuac, 13 números con 20
   signos. Lo demostrado es el contraste aritmético; la comparación
   cultural es [C] de la obra y la intención de los antiguos, [P].
   ════════════════════════════════════════════════════════════════ -/

/-- El engrane chino teje a medias: 10 y 12 comparten divisor, así
    que su ciclo cierra en 60 — la mitad del producto 120 — y 60 es
    el primer cierre; además tronco y rama llevan siempre la misma
    paridad, así que la mitad de las parejas no existe nunca. -/
theorem engrane_chino_a_medias :
    Nat.lcm 10 12 = 60 ∧ 10 * 12 = 120 ∧
    (∀ k < 60, 0 < k → ¬(k % 10 = 0 ∧ k % 12 = 0)) ∧
    (∀ n : Int, (n % 10 + n % 12) % 2 = 0) := by
  refine ⟨by decide, by decide, by decide, ?_⟩
  intro n; omega

/-- Los dos telares frente a frente: en el de 13 y 20 el cierre ES el
    producto (coprimos: el tejido es completo, como demuestran
    telar_sin_huecos y cada_signo_abre_una); en el de 10 y 12 el
    cierre es menor que el producto (el tejido queda a medias). -/
theorem telares_frente_a_frente :
    Nat.lcm 13 20 = 260 ∧ 13 * 20 = 260 ∧ Nat.lcm 10 12 ≠ 10 * 12 := by
  decide

end Tonalamatl

/- Axiomas usados: debe salir vacío («does not depend on any axioms»)
   o, a lo más, los tres axiomas estándar de Lean (propext,
   Classical.choice, Quot.sound). Nunca `sorryAx` ni código compilado.
   Se listan los 22 teoremas. -/
#print axioms Tonalamatl.veinte_trecenas
#print axioms Tonalamatl.posicion_es_numero
#print axioms Tonalamatl.signo_del_lugar
#print axioms Tonalamatl.trecena_abre_con_uno
#print axioms Tonalamatl.abridores_distintos
#print axioms Tonalamatl.cada_signo_abre_una
#print axioms Tonalamatl.telar_sin_huecos
#print axioms Tonalamatl.rangos_telar
#print axioms Tonalamatl.rumbo_avanza
#print axioms Tonalamatl.cada_signo_trece_lugares
#print axioms Tonalamatl.rumbos_65
#print axioms Tonalamatl.espejo_involucion
#print axioms Tonalamatl.espejo_distinto
#print axioms Tonalamatl.espejo_rumbo_opuesto
#print axioms Tonalamatl.espejo_a_media_rueda
#print axioms Tonalamatl.media_rueda_en_lugar
#print axioms Tonalamatl.engrane_chino_a_medias
#print axioms Tonalamatl.telares_frente_a_frente
#print axioms Tonalamatl.lamina_20_abre_1_tochtli
#print axioms Tonalamatl.dia_260_es_13_xochitl
#print axioms Tonalamatl.casilla_doble
#print axioms Tonalamatl.nueve_no_cierra
