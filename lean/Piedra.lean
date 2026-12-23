/-
  Piedra.lean — La Piedra del Sol: el hueco de los Soles y el inventario
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas. Sexta pieza del sello.

  Historia de esta pieza (23 dic 2026): al preparar su teorema se halló
  que la Obra decía «52, 56, 43, 52 y 56 nombres, que suman los 260»,
  y esos enteros suman 259. La sesión de la tesis rastreó la causa: no
  era un dígito corrido, eran REDONDEOS de tercios — los saltos exactos
  son 52, 56⅓, 43⅓, 52 y 56⅓, que suman 260 justos — y corrigió la
  frase con nota fechada (CAMBIOS §51). Este archivo deja la versión
  exacta demostrada, para que no pueda volver a desajustarse.

  Qué certifica: los lugares de los cinco Soles en la rueda (instancias
  del teorema chino del residuo ya demostrado en Tecpatl.lean), las
  distancias del recorrido retrógrado del hueco (520 = dos vueltas),
  los saltos exactos en tercios (×3: suman 780 = 3 × 260), por qué los
  redondeos daban 259, y la aritmética del inventario contado de la
  Piedra. Qué NO certifica: las lecturas de qué anillo es qué ciclo
  ([P] ◇ de la obra), las mediciones sobre la foto ([C] empírico) y
  los periodos de eclipse medidos (173.31…). Sin `sorry` y sin
  `native_decide`.
-/

namespace Piedra

/-- Las definiciones de la ecuación (las de Tecpatl.lean). -/
def numero (d : Int) : Int := (d + 3) % 13 + 1
def signo (d : Int) : Int := (d + 19) % 20
def lugar (d : Int) : Int := (d + 159) % 260 + 1

/- ════════════════════════════════════════════════════════════════
   1. LOS CINCO SOLES EN LA RUEDA (instancias del chino del residuo)
   Signos: Ollin 16, Ehécatl 1, Quiáhuitl 18, Atl 8, Océlotl 13.
   ════════════════════════════════════════════════════════════════ -/

theorem sol_4_ollin (d : Int) (h : lugar d = 17) :
    numero d = 4 ∧ signo d = 16 := by unfold numero signo lugar at *; omega
theorem sol_4_atl (d : Int) (h : lugar d = 69) :
    numero d = 4 ∧ signo d = 8 := by unfold numero signo lugar at *; omega
theorem sol_4_ehecatl (d : Int) (h : lugar d = 82) :
    numero d = 4 ∧ signo d = 1 := by unfold numero signo lugar at *; omega
theorem sol_4_ocelotl (d : Int) (h : lugar d = 134) :
    numero d = 4 ∧ signo d = 13 := by unfold numero signo lugar at *; omega
theorem sol_4_quiahuitl (d : Int) (h : lugar d = 199) :
    numero d = 4 ∧ signo d = 18 := by unfold numero signo lugar at *; omega

/- ════════════════════════════════════════════════════════════════
   2. EL RECORRIDO DEL HUECO (retrógrado, en el orden de la Piedra:
      Océlotl 134 → Ehécatl 82 → Quiáhuitl 199 → Atl 69 → Ollin 17 →
      Océlotl 134)
   ════════════════════════════════════════════════════════════════ -/

/-- Las distancias retrógradas de un Sol al siguiente: 52, 143, 130,
    52 y 143, que suman 520 — DOS vueltas completas de la rueda. -/
theorem recorrido_dos_vueltas :
    (134 - 82) + (82 + 260 - 199) + (199 - 69) + (69 - 17) + (17 + 260 - 134) = 520
    ∧ 520 = 2 * 260 := by decide

/-- Las tres franjas de eclipse están a 260/3 de rueda una de otra:
    en tercios de nombre, 260/3 son 260 tercios × … — exacto:
    3 franjas × 260 tercios = 780 tercios = la rueda entera. En tres
    de los cinco saltos el hueco que llega es el de OTRA franja, así
    que a esos saltos se les resta un tramo de franja (86⅔ = 260/3):
    143 − 86⅔ = 56⅓ y 130 − 86⅔ = 43⅓. En tercios (×3), exacto: -/
theorem saltos_exactos_en_tercios :
    3 * 143 - 260 = 169 ∧ 3 * 130 - 260 = 130 ∧
    156 + 169 + 130 + 156 + 169 = 780 ∧ 780 = 3 * 260 := by decide

/-- Por qué los redondeos daban 259: 169 y 130 tercios no son enteros
    (169 = 3×56+1, 130 = 3×43+1, y 156 = 3×52 sí lo es). Al escribir
    «56» y «43» se pierde ⅓ tres veces — exactamente el 1 que le
    faltaba a la suma publicada: 52+56+43+52+56 = 259 = 260 − 1. -/
theorem el_tercio_perdido :
    169 = 3 * 56 + 1 ∧ 130 = 3 * 43 + 1 ∧ 156 = 3 * 52 ∧
    52 + 56 + 43 + 52 + 56 = 259 ∧ 259 + 1 = 260 := by decide

/- ════════════════════════════════════════════════════════════════
   3. EL INVENTARIO CONTADO DE LA PIEDRA ([C] de la obra: 20 signos,
      4+1 Soles, 8 rayos, 8 almenas, 40 quincunces, 2 serpientes)
   ════════════════════════════════════════════════════════════════ -/

/-- La aritmética del inventario: 5 Soles son 4 + 1; 8 rayos y
    8 almenas son 4 + 4 (cuatro por lado); los 40 quincunces son
    20 por lado; y 20 signos × 13 números es la rueda entera. -/
theorem inventario :
    (5 : Nat) = 4 + 1 ∧ (8 : Nat) = 4 + 4 ∧ (40 : Nat) = 2 * 20 ∧
    20 * 13 = 260 := by decide

/- ════════════════════════════════════════════════════════════════
   4. EL ANILLO DEL 4: POR QUÉ LOS CINCO SOLES COMPARTEN NÚMERO
   (añadido 23 dic 2026; es también la justificación aritmética del
   diseño del juego de la app: los «ecos de los Soles» de cada carril
   son sus casillas de número 4, idénticas en todo carril)
   ════════════════════════════════════════════════════════════════ -/

/-- Dos días con el mismo número viven en el mismo anillo: su
    distancia en la rueda es siempre múltiplo de 13. -/
theorem mismo_numero_mismo_anillo (d e : Int) (h : numero d = numero e) :
    (e - d) % 13 = 0 := by
  unfold numero at h; omega

/-- El anillo del 4 tiene exactamente 20 lugares — uno por trecena,
    repartidos parejos cada 13 casillas (lugares p con (p−1)%13 = 3). -/
theorem anillo_del_cuatro :
    ((List.range 260).filter (fun i => i % 13 == 3)).length = 20 := by
  decide

/-- Los brincos entre los cinco Soles son todos múltiplos de 13:
    al compartir el número 4, los cinco viven sobre el mismo anillo
    y sólo el signo los distingue. -/
theorem brincos_de_los_soles_multiplos_de_trece :
    69 - 17 = 4 * 13 ∧ 82 - 69 = 13 ∧ 134 - 82 = 4 * 13 ∧
    199 - 134 = 5 * 13 ∧ 17 + 260 - 199 = 6 * 13 := by decide

end Piedra

/- Axiomas: vacío o los tres estándar; nunca sorryAx ni código
   compilado. Se listan los 12 teoremas. -/
#print axioms Piedra.sol_4_ollin
#print axioms Piedra.sol_4_atl
#print axioms Piedra.sol_4_ehecatl
#print axioms Piedra.sol_4_ocelotl
#print axioms Piedra.sol_4_quiahuitl
#print axioms Piedra.recorrido_dos_vueltas
#print axioms Piedra.saltos_exactos_en_tercios
#print axioms Piedra.el_tercio_perdido
#print axioms Piedra.inventario
#print axioms Piedra.mismo_numero_mismo_anillo
#print axioms Piedra.anillo_del_cuatro
#print axioms Piedra.brincos_de_los_soles_multiplos_de_trece
