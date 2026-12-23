/-
  RegladelAnio.lean — La regla del año (R520-N) y su solidez aritmética
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas. Tercer archivo del sello
  (con Tecpatl.lean y Tonalamatl.lean).

  LA REGLA (lectura del autor, [P] ◇, dicha como tal en la obra):
  años de 365 días; un bisiesto (+1) en cada año Técpatl (uno de cada
  cuatro); y al cerrar cada media rueda de 520 años, el año 1 Tochtli
  que la cierra quita «de jalón» los 4 días juntos: mide 361 y tiene
  un solo nemontemi.

  Qué certifica este archivo: que la regla IMPLICA exactamente lo que
  la obra dice que implica — el año medio de 365 + 63/260, el año
  corto de 361, la ventana de Atlcahualo (21–26 de febrero de 250 a
  2100, y 21–25 desde 1583), el ancla del asiento de 1521 y el
  asiento del 21 de febrero de 2027. También: que las variantes de la
  misma tasa (2 cada 260, 8 cada 1040) dan el mismo año medio, y que
  «1 cada 1040» NO lo da (la trampa).

  Qué NO certifica: que el Sol obedezca. El año trópico (≈365.242189)
  es medición, no teorema; la cercanía de la regla al cielo es la
  parte empírica, documentada en la obra.

  Modelo del tiempo: años numerados como los cristianos; bisiesto si
  año % 4 = 0 (Técpatl: 1508, …, 1520, 2024); jalón si año % 520 = 466
  (Tochtli: 466, 986, 1506, 2026). Fechas en JDN; conversión
  gregoriana formalizada abajo. Sin `sorry` y sin `native_decide`.
-/

set_option maxRecDepth 1000000

namespace RegladelAnio

/-- El largo del año que EMPIEZA en el asiento del año `y`. -/
def largoAnio (y : Nat) : Nat :=
  365 + (if y % 4 == 0 then 1 else 0) - (if y % 520 == 466 then 4 else 0)

/-- El asiento (JDN) del año `y`, contado desde el asiento del año 250
    (JDN 1 812 425, derivado del ancla de 1521; ver `ancla_1521`). -/
def asientoDe (y : Nat) : Nat :=
  1812425 + ((List.range (y - 250)).map (fun i => largoAnio (250 + i))).sum

/-- Mes y día gregorianos de un JDN (fórmula astronómica estándar). -/
def gregMesDia (J : Nat) : Nat × Nat :=
  let a := J + 32044
  let b := (4 * a + 3) / 146097
  let c := a - 146097 * b / 4
  let d := (4 * c + 3) / 1461
  let e := c - 1461 * d / 4
  let m := (5 * e + 2) / 153
  (m + 3 - 12 * (m / 10), e - (153 * m + 2) / 5 + 1)

/- ════════════════════════════════════════════════════════════════
   1. EL ANCLA Y LAS FECHAS DICHAS
   ════════════════════════════════════════════════════════════════ -/

/-- El fold de 1 271 años (250 → 1521) cae exacto en el ancla de la
    obra: el asiento del año 3 Calli, 12 de febrero de 1521 juliano,
    JDN 2 276 646. -/
theorem ancla_1521 : asientoDe 1521 = 2276646 := by decide

/-- Y 506 años después, el asiento de 2 Ácatl cae en JDN 2 461 458:
    el 21 de febrero de 2027, exactamente la fecha que dan la tesis,
    el Almanaque y la app (5 Cuauhtli, lugar 135). -/
theorem asiento_2027 : asientoDe 2027 = 2461458 := by decide
theorem asiento_2027_es_21_feb : gregMesDia 2461458 = (2, 21) := by decide

/- ════════════════════════════════════════════════════════════════
   2. EL AÑO CORTO Y LA RUEDA
   ════════════════════════════════════════════════════════════════ -/

/-- El año que cierra la media rueda mide exactamente 361 días
    (su nemontemi único): el actual 1 Tochtli (2026–2027)… -/
theorem anio_corto_2026 : largoAnio 2026 = 361 := by decide
/-- …y el de 1506, igual. -/
theorem anio_corto_1506 : largoAnio 1506 = 361 := by decide
/-- Un año Técpatl ordinario mide 366 (su bisiesto). -/
theorem anio_tecpatl : largoAnio 2024 = 366 := by decide

/-- La regla es periódica: cada 520 años se repite exactamente. -/
theorem regla_periodica (y : Nat) : largoAnio (y + 520) = largoAnio y := by
  unfold largoAnio
  have h4 : (y + 520) % 4 = y % 4 := by omega
  have h5 : (y + 520) % 520 = y % 520 := by omega
  rw [h4, h5]

/-- Una media rueda completa suma exactamente 189 926 días
    (520 × 365 + 130 bisiestos − 4 de jalón), empiece donde empiece
    (aquí desde 250, 466 y 1507; con `regla_periodica`, toda rueda). -/
theorem rueda_suma_desde_250 :
    ((List.range 520).map (fun i => largoAnio (250 + i))).sum = 189926 := by decide
theorem rueda_suma_desde_466 :
    ((List.range 520).map (fun i => largoAnio (466 + i))).sum = 189926 := by decide
theorem rueda_suma_desde_1507 :
    ((List.range 520).map (fun i => largoAnio (1507 + i))).sum = 189926 := by decide

/- ════════════════════════════════════════════════════════════════
   3. EL AÑO DEL SOL: 365 + 63/260, como identidad exacta
   ════════════════════════════════════════════════════════════════ -/

/-- 189 926 días entre 520 años son EXACTAMENTE 365 + 63/260 días por
    año — el año del Sol de la obra — como identidad de enteros:
    189 926 × 260 = (365 × 260 + 63) × 520. -/
theorem anio_del_sol :
    189926 * 260 = (365 * 260 + 63) * 520 ∧ 365 * 260 + 63 = 94963 := by decide

/- ════════════════════════════════════════════════════════════════
   4. LA FAMILIA (misma tasa, otro ciclo) Y LA TRAMPA
   ════════════════════════════════════════════════════════════════ -/

/-- Variante 2 cada 260 (jalón de 2 en los años ≡ 206 mod 260). -/
def largo260 (y : Nat) : Nat :=
  365 + (if y % 4 == 0 then 1 else 0) - (if y % 260 == 206 then 2 else 0)
/-- Variante 8 cada 1040 (jalón de 8 en los años ≡ 466 mod 1040). -/
def largo1040 (y : Nat) : Nat :=
  365 + (if y % 4 == 0 then 1 else 0) - (if y % 1040 == 466 then 8 else 0)

/-- Las tres variantes de la misma tasa dan el mismo año medio:
    94 963 × 2 = 189 926 y 189 926 × 2 = 379 852. -/
theorem familia_mismo_anio_medio :
    ((List.range 260).map (fun i => largo260 (250 + i))).sum = 94963 ∧
    ((List.range 1040).map (fun i => largo1040 (250 + i))).sum = 379852 ∧
    94963 * 2 = 189926 ∧ 189926 * 2 = 379852 := by decide

/-- La trampa: quitar sólo 1 cada 1040 da 379 859 días por ciclo, y
    379 859/1040 ≠ 94 963/260 — NO es el mismo año medio: esa variante
    deriva contra el Sol (unos 12 días en 1 850 años). -/
theorem trampa_1_cada_1040 : 379859 * 260 ≠ 94963 * 1040 := by decide

/- ════════════════════════════════════════════════════════════════
   5. LA VENTANA DE ATLCAHUALO: 1 851 años verificados uno por uno
   ════════════════════════════════════════════════════════════════ -/

/-- ¿El asiento J cae entre el 21 y el 26 de febrero gregoriano? -/
def enVentana (J : Nat) : Bool :=
  let md := gregMesDia J
  md.1 == 2 && 21 ≤ md.2 && md.2 ≤ 26

/-- Recorre los asientos de 250 a 2100 y comprueba la ventana en cada
    uno; `desde1583` aprieta a 21–25 a partir de 1583. -/
def ventana (a0 j0 n : Nat) (lo hi : Nat) : Bool :=
  ((List.range n).foldl
    (fun (ac : Nat × Bool) i =>
      let md := gregMesDia ac.1
      (ac.1 + largoAnio (a0 + i),
       ac.2 && md.1 == 2 && lo ≤ md.2 && md.2 ≤ hi))
    (j0, true)).2

/-- De 250 a 2100, Atlcahualo empieza SIEMPRE entre el 21 y el 26 de
    febrero: los 1 851 asientos, verificados uno por uno. -/
theorem ventana_250_a_2100 : ventana 250 1812425 1851 21 26 = true := by decide

/-- Y desde 1583 (calendario gregoriano en vigor), entre el 21 y el
    25: los 518 asientos de 1583 a 2100. El asiento de 1583 (JDN
    2 299 291) sale del ancla con el mismo fold (`asientoDe`). -/
theorem asiento_1583 : asientoDe 1583 = 2299291 := by decide
theorem ventana_desde_1583 : ventana 1583 2299291 518 21 25 = true := by decide

end RegladelAnio

/- Axiomas: vacío o los tres estándar; nunca sorryAx ni código
   compilado. Se listan los 16 teoremas. -/
#print axioms RegladelAnio.ancla_1521
#print axioms RegladelAnio.asiento_2027
#print axioms RegladelAnio.asiento_2027_es_21_feb
#print axioms RegladelAnio.anio_corto_2026
#print axioms RegladelAnio.anio_corto_1506
#print axioms RegladelAnio.anio_tecpatl
#print axioms RegladelAnio.regla_periodica
#print axioms RegladelAnio.rueda_suma_desde_250
#print axioms RegladelAnio.rueda_suma_desde_466
#print axioms RegladelAnio.rueda_suma_desde_1507
#print axioms RegladelAnio.anio_del_sol
#print axioms RegladelAnio.familia_mismo_anio_medio
#print axioms RegladelAnio.trampa_1_cada_1040
#print axioms RegladelAnio.ventana_250_a_2100
#print axioms RegladelAnio.asiento_1583
#print axioms RegladelAnio.ventana_desde_1583
