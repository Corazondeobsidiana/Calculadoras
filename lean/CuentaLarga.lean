/-
  CuentaLarga.lean — La cuenta larga, los katunes y las ataduras
  Hugo Muñoz Ortiz (ORCID 0009-0005-7502-0414) · verificación formal
  Lean 4.22.0, sin dependencias externas. Cuarto archivo del sello
  (con Tecpatl.lean, Tonalamatl.lean y RegladelAnio.lean).

  Qué certifica: la aritmética de la cuenta larga maya (kin, uinal,
  tun, katún, baktún) y sus engranes con el tonalpohualli — por qué
  todo fin de katún cae en el mismo signo (Ajau), por qué la rueda de
  los 13 katunes cierra exacta con el 260, las dos campanas del 9
  (360 cierra parejo, 260 no), la atadura de 52 años con el 73 primo
  como bisagra, y las identidades enteras de las tablas del Dresde.

  Qué NO certifica: los periodos astronómicos (584 días de Venus,
  29.53 de la Luna, el año trópico) son MEDICIÓN, no teorema; aquí
  sólo se demuestran las identidades enteras que las tablas usan.
  La correlación histórica sigue siendo de los sellos pred_*/res_*.

  Sin `sorry` y sin `native_decide`.
-/

namespace CuentaLarga

/-- Los cinco órdenes: 1 uinal = 20 kin; 1 tun = 18 uinal = 360;
    1 katún = 20 tun = 7 200; 1 baktún = 20 katunes = 144 000. -/
def dias (b k t u i : Int) : Int := 144000*b + 7200*k + 360*t + 20*u + i

/-- Descomponer días en cuenta larga, orden por orden. -/
def baktun (d : Int) : Int := d / 144000
def katun  (d : Int) : Int := d % 144000 / 7200
def tun    (d : Int) : Int := d % 7200 / 360
def uinal  (d : Int) : Int := d % 360 / 20
def kin    (d : Int) : Int := d % 20

/-- El tonalpohualli (las definiciones de Tecpatl.lean). -/
def numero (d : Int) : Int := (d + 3) % 13 + 1
def signo (d : Int) : Int := (d + 19) % 20
def lugar (d : Int) : Int := (d + 159) % 260 + 1

/- ════════════════════════════════════════════════════════════════
   1. LA CUENTA LARGA NO PIERDE DÍAS
   ════════════════════════════════════════════════════════════════ -/

/-- Componer y descomponer es ida y vuelta exacta: la cuenta larga
    nombra cada día una sola vez. Vale para todo entero. -/
theorem ida_y_vuelta (d : Int) :
    dias (baktun d) (katun d) (tun d) (uinal d) (kin d) = d := by
  unfold dias baktun katun tun uinal kin
  omega

/-- Y la descomposición cae siempre en sus rangos: katún 0–19,
    uinal 0–17, kin 0–19. -/
theorem rangos (d : Int) :
    (0 ≤ katun d ∧ katun d < 20) ∧ (0 ≤ tun d ∧ tun d < 20) ∧
    (0 ≤ uinal d ∧ uinal d < 18) ∧ (0 ≤ kin d ∧ kin d < 20) := by
  unfold katun tun uinal kin
  omega

/- ════════════════════════════════════════════════════════════════
   2. LOS KATUNES Y EL TONALPOHUALLI
   ════════════════════════════════════════════════════════════════ -/

/-- 7 200 es múltiplo de 20: por eso TODO fin de katún cae en el
    mismo signo (Ajau en la cuenta maya), sin excepción posible. -/
theorem katun_mismo_signo (d : Int) : signo (d + 7200) = signo d := by
  unfold signo; omega

/-- Pero 7 200 deja residuo 11 entre 13: cada katún corre el número
    11 lugares… -/
theorem katun_numero : (7200 : Nat) % 13 = 11 ∧ (7200 : Nat) % 20 = 0 := by decide

/-- …y como 11 y 13 son coprimos, los 13 cierres de katún llevan 13
    números DISTINTOS antes de repetir: la rueda de los katunes. -/
theorem trece_numeros_distintos :
    ∀ a < 13, ∀ b < 13, (11 * a) % 13 = (11 * b) % 13 → a = b := by decide

/-- La rueda de 13 katunes (93 600 días, unos 256 años) cierra EXACTA
    con el tonalpohualli: 93 600 = 360 × 260. Al dar la vuelta, el
    mismo día de la cuenta regresa al mismo lugar de los 260. -/
theorem rueda_de_katunes :
    13 * 7200 = 93600 ∧ 93600 = 360 * 260 := by decide

theorem rueda_cierra (d : Int) :
    numero (d + 93600) = numero d ∧ signo (d + 93600) = signo d ∧
    lugar (d + 93600) = lugar d := by
  unfold numero signo lugar; omega

/- ════════════════════════════════════════════════════════════════
   3. LAS DOS CAMPANAS DEL 9 (el «fractal de ajustes» ◇ de la obra)
   ════════════════════════════════════════════════════════════════ -/

/-- El tun maya cierra parejo con los 9 señores (360 = 40 × 9): la
    serie G maya puede correr sin reinicio. El tonalpohualli no
    (260 deja 8): el centro de México necesita la casilla doble.
    Mismo sobrante, dos soluciones — eso que la obra lee como
    «fractal de ajustes» ◇ tiene esta raíz aritmética. -/
theorem dos_campanas : (360 : Nat) % 9 = 0 ∧ (260 : Nat) % 9 = 8 := by decide

/-- La G maya es periódica con el tun… -/
theorem g_maya_cierra_con_tun (d : Int) : (d + 360) % 9 = d % 9 := by omega

/- ════════════════════════════════════════════════════════════════
   4. LA ATADURA: 52 AÑOS, Y EL 73 COMO BISAGRA
   ════════════════════════════════════════════════════════════════ -/

/-- El siglo mesoamericano: 18 980 días = 52 años de 365 = 73 ruedas
    de 260. Es el mínimo encuentro, porque mcm(365, 260) = 18 980. -/
theorem atadura : 18980 = 52 * 365 ∧ 18980 = 73 * 260 ∧
    Nat.lcm 365 260 = 18980 := by decide

/-- El 73 no tiene divisores: es primo. (365 = 5 × 73 y 260 = 4 × 65;
    el único factor común de 365 y 260 es 5, y el 73 primo es lo que
    obliga a esperar las 73 ruedas completas.) -/
theorem setenta_y_tres_primo : ∀ k < 73, 2 ≤ k → (73 : Nat) % k ≠ 0 := by decide

/-- Al cerrar la atadura, el tonalpohualli regresa entero: mismo
    número, mismo signo, mismo lugar. -/
theorem atadura_cierra (d : Int) :
    numero (d + 18980) = numero d ∧ signo (d + 18980) = signo d ∧
    lugar (d + 18980) = lugar d := by
  unfold numero signo lugar; omega

/- ════════════════════════════════════════════════════════════════
   5. LAS TABLAS DEL DRESDE: las identidades enteras
   (los periodos del cielo son medición; esto es sólo el engrane)
   ════════════════════════════════════════════════════════════════ -/

/-- Marte: la tabla usa 780 = 3 × 260 (el sinódico medido es ~779.94). -/
theorem marte : 780 = 3 * 260 := by decide

/-- Venus: 5 × 584 = 8 × 365 = 2 920, y la tabla entera,
    65 × 584 = 37 960 = 2 ataduras = 146 × 260 = 104 años. -/
theorem venus : 5 * 584 = 2920 ∧ 8 * 365 = 2920 ∧ 65 * 584 = 37960 ∧
    37960 = 2 * 18980 ∧ 37960 = 146 * 260 ∧ 37960 = 104 * 365 := by decide

/-- Eclipses: la tabla escrita suma 11 958 días; la rueda que la
    acompaña es 11 960 = 46 × 260 (y 11 960 − 11 958 = 2). -/
theorem eclipses : 11960 = 46 * 260 ∧ 11960 - 11958 = 2 := by decide

/-- La cuenta de 819 días: 819 = 7 × 9 × 13, el módulo trenzado; y
    20 × 819 = 16 380 = 140 × 117 = 21 × 780, con 117 = 9 × 13. -/
theorem ochocientos_diecinueve : 819 = 7 * 9 * 13 ∧ 117 = 9 * 13 ∧
    20 * 819 = 16380 ∧ 16380 = 140 * 117 ∧ 16380 = 21 * 780 := by decide

end CuentaLarga

/- Axiomas: vacío o los tres estándar; nunca sorryAx ni código
   compilado. Se listan los 16 teoremas. -/
#print axioms CuentaLarga.ida_y_vuelta
#print axioms CuentaLarga.rangos
#print axioms CuentaLarga.katun_mismo_signo
#print axioms CuentaLarga.katun_numero
#print axioms CuentaLarga.trece_numeros_distintos
#print axioms CuentaLarga.rueda_de_katunes
#print axioms CuentaLarga.rueda_cierra
#print axioms CuentaLarga.dos_campanas
#print axioms CuentaLarga.g_maya_cierra_con_tun
#print axioms CuentaLarga.atadura
#print axioms CuentaLarga.setenta_y_tres_primo
#print axioms CuentaLarga.atadura_cierra
#print axioms CuentaLarga.marte
#print axioms CuentaLarga.venus
#print axioms CuentaLarga.eclipses
#print axioms CuentaLarga.ochocientos_diecinueve
