/-
  Reloj.lean — El reloj de 20 horas: su esqueleto aritmético
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas. Séptima pieza del sello.

  El reloj de 20 horas (Obra, §38) es una REGLA DE LA OBRA: definición
  del autor [P], no dato de fuente — igual que la regla del año. Lo que
  este archivo certifica son sus consecuencias aritméticas: que la
  regla, una vez puesta, engrana exacta con el día, con el bisiesto y
  con los portadores. Qué NO certifica: las horas desiguales del día
  solar en Teotihuacan, las lecturas de hora de fechas concretas (16:42
  = hora 19 depende del sol), la medida 4.85 horas del año trópico y
  los latidos del corazón — todo eso es cielo y cuerpo, empírico, y
  sigue con sus marcas en la obra. Sin `sorry` y sin `native_decide`.
-/

namespace Reloj

/-- El signo de la ecuación (Tecpatl.lean). -/
def signo (d : Int) : Int := (d + 19) % 20

/-- El cuarto (rumbo) de una hora 1–20: cuatro cuartos de cinco horas
    (ocaso, medianoche, alba, mediodía). Definición de la obra. -/
def cuarto (h : Nat) : Nat := (h - 1) / 5

/- ════════════════════════════════════════════════════════════════
   1. LA HORA PAREJA ENGRANA EXACTA CON EL DÍA
   ════════════════════════════════════════════════════════════════ -/

/-- 20 horas de 72 minutos son exactamente el día de 24 × 60: la hora
    pareja no deja residuo. -/
theorem hora_pareja : 20 * 72 = 1440 ∧ 24 * 60 = 1440 := by decide

/-- Los cuatro cuartos: 20 = 4 × 5, y cada cuarto de 5 horas son
    360 minutos — exactamente 6 horas nuestras. -/
theorem cuatro_cuartos : 20 = 4 * 5 ∧ 5 * 72 = 360 ∧ 6 * 60 = 360 := by
  decide

/-- Cada uno de los cuatro cuartos contiene exactamente cinco de las
    veinte horas (horas 1–20; el cuarto de la hora h es (h−1)/5). -/
theorem cada_cuarto_cinco_horas :
    (((List.range 20).map (fun h => cuarto (h + 1))).count 0 = 5) ∧
    (((List.range 20).map (fun h => cuarto (h + 1))).count 1 = 5) ∧
    (((List.range 20).map (fun h => cuarto (h + 1))).count 2 = 5) ∧
    (((List.range 20).map (fun h => cuarto (h + 1))).count 3 = 5) := by
  decide

/- ════════════════════════════════════════════════════════════════
   2. EL BISIESTO ES UN CUARTO DEL RELOJ: EL MISMO 4 EN DOS ESCALAS
   (que los antiguos vieran juntas las dos escalas sigue siendo
   propuesta [P]; aquí sólo se demuestra la aritmética)
   ════════════════════════════════════════════════════════════════ -/

/-- Un cuarto de día es exactamente un cuarto del reloj: 1440/4 = 360
    minutos = 5 horas del reloj, y cuatro años de un cuarto completan
    un día entero (4 × 5 = 20). -/
theorem bisiesto_un_cuarto :
    1440 / 4 = 360 ∧ 5 * 72 = 360 ∧ 4 * 5 = 20 := by decide

/-- El año deja 5 en la escala de los días igual que el bisiesto deja
    5 en la de las horas: 365 = 18 × 20 + 5, y el 5 parte al 20 en
    exactamente 4 — por eso hay cuatro portadores y cuatro años por
    día de ajuste. -/
theorem mismo_cuatro :
    365 % 20 = 5 ∧ 365 = 18 * 20 + 5 ∧ 20 / 5 = 4 ∧ 20 % 5 = 0 := by
  decide

/-- Un año de 365 días adelanta el signo exactamente 5 lugares en la
    rueda de 20, cualquiera que sea el día. -/
theorem anio_avanza_cinco_signos (d : Int) :
    signo (d + 365) = (signo d + 5) % 20 := by
  unfold signo; omega

/-- El paso de 5 en la rueda de 20 regresa al origen en 4 pasos y no
    antes: por eso los portadores del año son exactamente cuatro. -/
theorem portadores_son_cuatro (s : Int) :
    (s + 5 * 4) % 20 = s % 20 ∧
    (s + 5) % 20 ≠ s % 20 ∧
    (s + 10) % 20 ≠ s % 20 ∧
    (s + 15) % 20 ≠ s % 20 := by
  omega

/- ════════════════════════════════════════════════════════════════
   3. EL FRACTAL DEL RELOJ: PARTIR EN 20 CUATRO VECES
   (en centésimas de segundo todo es entero y exacto)
   ════════════════════════════════════════════════════════════════ -/

/-- El día entero es 20⁴ × 54 centésimas de segundo: partir en 20
    cuatro veces cae exacto, sin residuo, hasta 0.54 s. -/
theorem fractal_del_dia :
    8640000 = 20 * 20 * 20 * 20 * 54 ∧ 24 * 60 * 60 * 100 = 8640000 := by
  decide

/-- Los cuatro escalones del fractal, cada uno 20 veces el siguiente:
    la hora (72 min = 432 000 centésimas), el paso de 3.6 min
    (21 600), el de 10.8 s (1 080) y el de 0.54 s (54). -/
theorem escalones_del_fractal :
    432000 = 20 * 21600 ∧ 21600 = 20 * 1080 ∧ 1080 = 20 * 54 ∧
    8640000 = 20 * 432000 := by decide

/-- La hora de un instante del día (en centésimas, 0 ≤ c < 8 640 000)
    cae siempre entre 1 y 20, y su cuarto entre 0 y 3. -/
theorem hora_en_rango (c : Nat) (h : c < 8640000) :
    1 ≤ c / 432000 + 1 ∧ c / 432000 + 1 ≤ 20 ∧
    cuarto (c / 432000 + 1) ≤ 3 := by
  unfold cuarto; omega

end Reloj

/- Axiomas: vacío o los tres estándar; nunca sorryAx ni código
   compilado. Se listan los 10 teoremas. -/
#print axioms Reloj.hora_pareja
#print axioms Reloj.cuatro_cuartos
#print axioms Reloj.cada_cuarto_cinco_horas
#print axioms Reloj.bisiesto_un_cuarto
#print axioms Reloj.mismo_cuatro
#print axioms Reloj.anio_avanza_cinco_signos
#print axioms Reloj.portadores_son_cuatro
#print axioms Reloj.escalones_del_fractal
#print axioms Reloj.fractal_del_dia
#print axioms Reloj.hora_en_rango
