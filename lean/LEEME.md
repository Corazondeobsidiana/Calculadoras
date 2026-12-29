# Cómo leer este sello

**Qué es esto.** Las cuentas de esta obra —la ecuación de 1 Técpatl, el tonalámatl, la regla del año, la cuenta larga, la Piedra del Sol, el reloj de veinte horas, las ruedas del sur y la deuda de los calendarios con el Sol y la Luna, y la auditoría de los sellos entre sí (qué opciones son posibles, qué confirma un sello de otro, y cuál es la única salida), y la piedra clave: todo lo del calendario es proyección de una sola cuenta— se escribieron también en el lenguaje de un programa llamado Lean, un revisor de demostraciones matemáticas: no acepta ninguna afirmación sin que cada paso esté justificado, y si un solo paso falla, no da el visto bueno. Lean es software libre, usado por matemáticos para verificar demostraciones; cualquiera puede descargarlo. El sello de esta obra reúne 166 afirmaciones aritméticas que Lean aceptó completas, en doce archivos.

**Qué certifica y qué no.** El sello certifica únicamente la aritmética: que las cuentas cierran, que los engranes engranan, que los números dicen lo que la obra dice que dicen. No certifica historia. Que un pueblo haya usado esa cuenta, en qué fecha ancló su calendario o qué significaba un signo, eso se sostiene con fuentes y se marca aparte. El sello es el cimiento aritmético; la historia va por encima, con sus propias pruebas.

**No necesitas instalar nada.** Cada pieza del sello viene con dos acompañantes: un archivo `salida_lean` (lo que el revisor imprimió al aceptar las demostraciones) y un archivo `.sha256` (la huella digital del archivo, para comprobar que nadie lo alteró). La NOTA de cada pieza dice qué certifica, qué no y en qué fecha se selló (las NOTAs van por tanda: una sola cubre RegladelAnio y CuentaLarga, y otra las tres de la auditoría de los sellos). La compilación de las doce piezas, una por una, está en `compilado_en_la_Mac_24dic2026.txt`. Con eso basta para saber qué se verificó y cuándo.

**Si quieres comprobarlo tú mismo.** Abajo están los pasos, uno por uno, en «Cómo usar las pruebas de Lean, paso a paso»: comprobar las huellas, instalar Lean 4.22.0, correr las doce piezas, leer la respuesta, hacer que falle a propósito y preguntarle por una fecha tuya. No hay paso oculto.

**Qué es una «discrepancia».** Para cotejar los miles de fechas y cuentas de la obra usamos también un buscador automático, un programa nuestro que lee los textos y compara cada cifra contra la cuenta de la obra. Cuando algo no le cuadra, lo marca: eso es una discrepancia. Cada marca se revisa después a mano, una por una. Casi siempre el error resulta ser del buscador —leyó un nombre de año como si fuera un día, o tomó la fecha de al lado— y así se deja dicho. Cuando el error es de verdad del texto, se corrige y se deja una nota con fecha; los registros ya sellados nunca se reescriben: las correcciones se anotan junto a ellos, a la vista.

**Las marcas que verás.** Son las mismas tres de toda la obra. ◆ lo que se sabe: lo que está en una fuente —un códice, una piedra, un estudio— con su página. ✦ lo que se calcula: una cuenta que cualquiera puede repetir y comprobar; el sello de Lean es de esta clase. ◇ lo que pensamos: las lecturas, nombres y propuestas del autor — y ahí van también las coincidencias, que acompañan pero no prueban nada. (En la tesis, estas tres marcas aparecen como [R], [C] y [P].)

## Cómo usar las pruebas de Lean, paso a paso

En la terminal se escribe lo que va en los recuadros, renglón por renglón. Todo se probó el 25 de diciembre de 2026 en una Mac, instalando Lean desde cero en una carpeta limpia. Lo de Windows y Linux sigue las instrucciones oficiales de Lean, pero no se probó aquí.

### 1. Qué hay en esta carpeta

| Archivo | Teoremas | Sin axiomas | Qué demuestra | Dónde se usa | Su nota (`NOTA_sello_…`) |
|---|---|---|---|---|---|
| `Tecpatl.lean` | 16 | 4 | La ecuación, las tres anclas y el ciclo de 260 | Obra §1 | `formal_Lean` |
| `Tonalamatl.lean` | 22 | 4 | Las 20 trecenas, los rumbos y el espejo | Obra §1 y §43 | `tonalamatl_Lean` |
| `RegladelAnio.lean` | 16 | 15 | Lo que se sigue de la regla del año | Obra §1 y §115 | `regla_y_cuenta_larga` |
| `CuentaLarga.lean` | 16 | 9 | La Cuenta Larga, los katunes y la atadura | Obra §1 | `regla_y_cuenta_larga` |
| `Andes.lean` | 23 | 12 | Las igualdades del sur (328, 37, 254) | Obra §1 y §91; Tesis 2 y 3 | `Andes` |
| `Piedra.lean` | 12 | 6 | Los cinco Soles en la rueda y sus saltos | Obra §1 y §73 | `Piedra` |
| `Reloj.lean` | 10 | 7 | El reloj de 20 horas | Obra §1 y §38 | `Reloj` |
| `TelaresDelCielo.lean` | 9 | 7 | La deuda con el Sol y con la Luna | Obra §1 | `TelaresDelCielo` |
| `VentanaDelMaiz.lean` | 13 | 12 | En qué año se cumple cada día de deuda | Obra §1 | `auditoria_de_sellos` |
| `ConcordiaDeLosSellos.lean` | 15 | 13 | Que los sellos concuerdan entre sí | Obra §1 | `auditoria_de_sellos` |
| `LaUnicaSalida.lean` | 9 | 3 | Que no hay otra solución | Obra §1 | `auditoria_de_sellos` |
| `PiedraClave.lean` | 5 | 1 | Que todo sale de una sola cuenta | Obra §1 | `PiedraClave` |
| **Total** | **166** | **93** | | | |

Los cuatro primeros son el núcleo (70 teoremas); los otros ocho, 96. Cada archivo se comprueba solo: no llama a los demás ni a ninguna biblioteca. No los juntes en uno, porque hay nombres repetidos.

Junto a cada `Pieza.lean` van `Pieza.lean.sha256` (su huella) y `salida_lean_Pieza.txt` (lo que Lean contestó).

### 2. Trabaja en una copia

Abre una terminal en esta carpeta (`1_Tecpatl_v39/07_Registro_de_predicciones/codigo/lean`) y escribe:

```bash
mkdir -p ~/prueba_sello
cp *.lean *.sha256 salida_lean_*.txt ~/prueba_sello/
cd ~/prueba_sello
```

Así puedes cambiar lo que quieras sin tocar los originales, que están sellados.

### 3. Comprueba las huellas

```bash
shasum -a 256 -c *.sha256
```

Deben salir doce renglones que terminan en `OK`. Si uno dice `FAILED`, ese archivo no es el que se selló: baja otra vez el paquete de Zenodo. En Linux también sirve `sha256sum -c *.sha256`. En Windows, `Get-FileHash Tecpatl.lean` muestra la huella, y se compara a ojo con la del `.sha256` (da igual mayúsculas o minúsculas).

### 4. Instala Lean (una sola vez)

Mac y Linux:

```bash
curl https://elan.lean-lang.org/elan-init.sh -sSf | sh -s -- -y --default-toolchain leanprover/lean4:v4.22.0
source $HOME/.elan/env
lean --version
```

Windows (PowerShell):

```powershell
curl.exe -O --location https://elan.lean-lang.org/elan-init.ps1
powershell -ExecutionPolicy Bypass -f elan-init.ps1
elan default leanprover/lean4:v4.22.0
lean --version
```

La última orden baja Lean la primera vez (ocupa cerca de 1.7 GB) y debe decir `Lean (version 4.22.0, …)`. Si ya tenías Lean en otra versión, no la quites: escribe `lean +leanprover/lean4:v4.22.0` donde aquí dice `lean`. Para desinstalarlo todo: `elan self uninstall`.

### 5. Comprueba una pieza

```bash
lean --tstack=512000 Tecpatl.lean
```

Tarda uno o dos segundos (`RegladelAnio.lean`, unos tres). La opción `--tstack=512000` le da más espacio de trabajo a Lean; sin ella, `RegladelAnio.lean` se detuvo en la Mac con `Stack overflow detected`. Las otras once pasaron también sin ella.

### 6. Comprueba las doce y compáralas con lo guardado

```bash
for f in *.lean; do
  n="${f%.lean}"
  if lean --tstack=512000 "$f" > "mia_$n.txt" 2>&1 && cmp -s "mia_$n.txt" "salida_lean_$n.txt"
  then echo "bien   $n: $(grep -c "'" "mia_$n.txt") teoremas"
  else echo "REVISA $n"
  fi
done
```

Deben salir doce renglones con `bien` y las cantidades de la tabla. En Windows: `Get-ChildItem *.lean | ForEach-Object { lean --tstack=512000 $_.Name; "$($_.Name): $LASTEXITCODE" }`; cada pieza debe terminar en `0`.

### 7. Cómo se lee la respuesta

Lean no dice «correcto»: si todo está bien, no se queja. Lo que sí imprime es un renglón por teorema, porque cada archivo le pide al final en qué se apoya (`#print axioms`):

| Lo que dice | Qué quiere decir |
|---|---|
| `does not depend on any axioms` | Se demostró sin apoyarse en ningún axioma (93 de los 166) |
| `depends on axioms: [propext, Classical.choice, Quot.sound]`, o parte de ellos | Usa los principios generales que Lean trae de fábrica y que usan las matemáticas de siempre (73). No son supuestos de esta obra |
| `sorryAx` | **Mal:** la demostración está incompleta. Aquí no sale nunca |
| `Lean.ofReduceBool` | Se confió en un cálculo sin revisarlo paso por paso. Aquí no sale nunca |
| `error:` | **Mal:** Lean rechazó algo. Dice en qué renglón |

### 8. Busca un teorema y léelo

```bash
grep -n "^theorem" *.lean
grep -n -B 3 -A 4 "theorem ancla_1521" Tecpatl.lean
```

La primera orden da la lista de los 166, con su archivo y su renglón. La segunda enseña uno con su explicación en español, que va justo encima. Hay seis nombres que aparecen en más de un archivo (`ancla_1521`, `el_cinco_compartido`, `nueve_no_cierra`, `portador_numero`, `portador_signo` y `rangos`): al citar, di siempre el archivo.

Para leerlos: `theorem` es la afirmación; `:=` separa la afirmación de su demostración; `∧` es «y»; `∀`, «para todo»; `∃`, «existe»; `≠`, «distinto de»; `%`, «lo que sobra al dividir entre»; `decide` manda hacer la cuenta completa, y `omega` resuelve sumas y restas de enteros para cualquier día.

### 9. Haz que falle

Es la mejor manera de ver que Lean sí revisa. En la copia, cambia el lugar del 13 de agosto de 1521 de 105 a 106:

```bash
sed 's/lugar (D 2276828) = 105/lugar (D 2276828) = 106/' Tecpatl.lean > falla.lean
lean --tstack=512000 falla.lean | head -4
```

Lean contesta `error: tactic 'decide' proved that the proposition … is false`: no sólo no lo acepta, demuestra que es falso. Más abajo, `ancla_1521` sale con `sorryAx`.

### 10. Pregúntale por una fecha tuya

Lean cuenta los días con el número de día juliano (JDN), el que usan los astrónomos; el del 20 de diciembre de 2026 es 2461395. Las calculadoras de `04_Calculadoras` dan el de cualquier fecha.

```bash
cp Tecpatl.lean mi_dia.lean
cat >> mi_dia.lean <<'FIN'

#eval Tecpatl.numero (Tecpatl.D 2461395)
#eval Tecpatl.signo  (Tecpatl.D 2461395)
#eval Tecpatl.lugar  (Tecpatl.D 2461395)
#eval Tecpatl.senor  (Tecpatl.D 2461395)
example : Tecpatl.lugar (Tecpatl.D 2461395) = 72 := by decide
FIN
lean --tstack=512000 mi_dia.lean | grep -v axioms
```

Contesta `7`, `11`, `72` y `9`: 7 Malinalli, lugar 72, noveno señor. Los signos van del 0 al 19: 0 Cipactli, 1 Ehécatl, 2 Calli, 3 Cuetzpalin, 4 Cóatl, 5 Miquiztli, 6 Mázatl, 7 Tochtli, 8 Atl, 9 Itzcuintli, 10 Ozomatli, 11 Malinalli, 12 Ácatl, 13 Océlotl, 14 Cuauhtli, 15 Cozcacuauhtli, 16 Ollin, 17 Técpatl, 18 Quiáhuitl, 19 Xóchitl. `#eval` sólo calcula; `example … := by decide` lo demuestra: si cambias el 72 por otro número, Lean lo rechaza.

### 11. Si algo sale mal

| Lo que ves | Qué pasa y qué hacer |
|---|---|
| `command not found: lean` | La terminal no sabe dónde está. Escribe `source $HOME/.elan/env`, o cierra la terminal y ábrela otra vez |
| `Stack overflow detected` | Faltó `--tstack=512000` |
| `no such file or directory` | El nombre está mal escrito o la terminal está en otra carpeta. `ls` enseña lo que hay |
| `error:` en un archivo sin cambios | Mira la versión con `lean --version` y las huellas (paso 3) |
| Los axiomas no salen iguales | Usas otra versión de Lean. Con la 4.37.1 las doce piezas también pasan sin errores, pero once traen distinta la lista de axiomas de algún teorema; siguen siendo sólo los tres de fábrica. Para que salga igual, la 4.22.0 |

### 12. Qué no demuestran

- **Que la correlación sea la histórica.** La ecuación entra como definición. Lean demuestra qué se sigue de ella, no que los antiguos la usaran; eso va con fuentes y con los registros sellados.
- **El paso de la fecha cristiana al JDN.** Que el 13 de agosto de 1521 juliano sea el JDN 2276828 entra ya calculado. Lean sólo convierte JDN en mes y día gregorianos en `RegladelAnio.lean`.
- **El asiento de 1521 como prueba aparte.** En `RegladelAnio.lean` la cuenta arranca en el año 250 desde un día que se sacó hacia atrás del propio asiento de 1521. Que vuelva a él demuestra que la regla es coherente; no es evidencia nueva.
- **Los periodos del cielo.** El año de 365.24219 días, el mes de 27.32166 y los 584 de Venus son medidas que entran como dato. Con otros decimales cambian resultados como el año 8 497.
- **Los nombres y los significados.** Para Lean los signos son números del 0 al 19. Los nombres, y lo que quiere decir cada cuenta, están en los comentarios, y Lean no los lee.

### 13. Comentarios que se quedaron viejos

Los `.lean` están sellados y no se editan. Lo demostrado vale; estos comentarios, que Lean no revisa, ya no:

- `ConcordiaDeLosSellos.lean`, `parches_netos`: dice «la correlación moderna queda en 584284». La de hoy es **584283** (`constante_era_actual`, en `Tecpatl.lean`); 584284 es la suma de los cuatro ajustes, y el último entra hasta el JDN 4326484, en el año 7133.
- `Andes.lean`, al final: dice «Se listan los 11 teoremas»; son 23.
- `TelaresDelCielo.lean`, al principio: habla de la v38.1 y de «124 teoremas en ocho archivos». Entró en la v39, y hoy son 166 en doce.
- `VentanaDelMaiz.lean`, `ConcordiaDeLosSellos.lean`, `LaUnicaSalida.lean` y `PiedraClave.lean`: dicen «cola de la v39». Ya están dentro.
- `VentanaDelMaiz.lean` nombra `NOTA_dia_doble_la_deuda_del_maiz.md`, que no viene en el paquete.

### 14. Cómo citar un teorema

Archivo, teorema, versión y huella: *Muñoz Ortiz, Hugo. 2026. 1 Técpatl · La ecuación unificada de Anáhuac (v39). Zenodo. 10.5281/zenodo.25603803. `Tecpatl.lean`, teorema `ancla_1521` (Lean 4.22.0; SHA-256 8e026a61…).* Lo que se cita es la cuenta ✦, no la historia.

### 15. La pieza que va aparte

`FirmasDelEspejo.lean` (7 teoremas) no es de estas doce ni cuenta en los 166: va en `Registro_pruebas_y_predicciones_v39.zip`, en el mismo registro de Zenodo. Se comprueba igual.

---

# How to read this seal

**What this is.** The arithmetic of this work — the 1 Técpatl equation, the tonalámatl, the year-bearer rule, the Long Count, the Sun Stone, the twenty-hour clock, the southern wheels and the calendars’ debt to the Sun and the Moon, and the seals auditing one another (which options are possible, what one seal confirms of another, and which is the only way out), and the keystone: everything on the calendar side is a projection of a single count — was also written in the language of a program called Lean, a proof checker: it accepts no claim unless every step is justified, and if a single step fails, it gives no approval. Lean is free software, used by mathematicians to verify proofs; anyone can download it. The seal of this work gathers 166 arithmetic statements that Lean accepted in full, in twelve files.

**What it certifies and what it does not.** The seal certifies arithmetic only: that the counts close, that the gears mesh, that the numbers say what the work says they say. It does not certify history. Whether a people used a given count, on what date they anchored their calendar, or what a sign meant — that rests on sources and is marked separately. The seal is the arithmetic foundation; history stands on top of it, with proofs of its own.

**You need not install anything.** Each piece of the seal comes with two companions: a `salida_lean` file (what the checker printed when it accepted the proofs) and a `.sha256` file (the file’s digital fingerprint, to confirm nothing was altered). Each piece’s NOTA says what it certifies, what it does not, and the date it was sealed (the NOTAs go by batch: one covers RegladelAnio and CuentaLarga, another the three pieces of the seals’ audit). The compilation of the twelve pieces, one by one, is in `compilado_en_la_Mac_24dic2026.txt`. That is enough to know what was verified, and when.

**If you want to check it yourself.** The steps are below, one by one, in «How to use the Lean proofs, step by step»: check the fingerprints, install Lean 4.22.0, run the twelve pieces, read the answer, make it fail on purpose and ask about a date of your own. There is no hidden step.

**What a “discrepancy” is.** To collate the thousands of dates and counts in this work we also use an automatic searcher — a program of ours that reads the texts and compares every figure against the work’s own count. When something does not add up for it, it flags it: that is a discrepancy. Every flag is then checked by hand, one by one. Almost always the error turns out to be the searcher’s — it read a year name as if it were a day, or took the date next door — and that is stated. When the error truly belongs to the text, it is corrected and a dated note is left; sealed records are never rewritten: corrections are noted beside them, in plain view.

**The marks you will see.** They are the same three used throughout this work. ◆ what is known: what stands in a source — a codex, a stone, a study — with its page. ✦ what is calculated: a count anyone can repeat and check; the Lean seal is of this kind. ◇ what we think: the author’s readings, names and proposals — and there too the coincidences, which accompany but prove nothing. (In the thesis these three marks appear as [R], [C] and [P].)

## How to use the Lean proofs, step by step

Type what is in the boxes into a terminal, line by line. Everything was tested on December 25, 2026 on a Mac, installing Lean from scratch in a clean folder. The Windows and Linux steps follow Lean’s official instructions, but were not tested here.

### 1. What is in this folder

| File | Theorems | With no axioms | What it proves | Where it is used | Its note (`NOTA_sello_…`) |
|---|---|---|---|---|---|
| `Tecpatl.lean` | 16 | 4 | The equation, the three anchors and the 260 cycle | Master work §1 | `formal_Lean` |
| `Tonalamatl.lean` | 22 | 4 | The 20 trecenas, the directions and the mirror | Master work §1 and §43 | `tonalamatl_Lean` |
| `RegladelAnio.lean` | 16 | 15 | What follows from the year rule | Master work §1 and §115 | `regla_y_cuenta_larga` |
| `CuentaLarga.lean` | 16 | 9 | The Long Count, the katuns and the 52-year binding | Master work §1 | `regla_y_cuenta_larga` |
| `Andes.lean` | 23 | 12 | The equalities of the South (328, 37, 254) | Master work §1 and §91; Theses 2 and 3 | `Andes` |
| `Piedra.lean` | 12 | 6 | The five Suns on the wheel and their hops | Master work §1 and §73 | `Piedra` |
| `Reloj.lean` | 10 | 7 | The 20-hour clock | Master work §1 and §38 | `Reloj` |
| `TelaresDelCielo.lean` | 9 | 7 | The debt to the Sun and to the Moon | Master work §1 | `TelaresDelCielo` |
| `VentanaDelMaiz.lean` | 13 | 12 | In which year each day of debt falls due | Master work §1 | `auditoria_de_sellos` |
| `ConcordiaDeLosSellos.lean` | 15 | 13 | That the seals agree with one another | Master work §1 | `auditoria_de_sellos` |
| `LaUnicaSalida.lean` | 9 | 3 | That there is no other solution | Master work §1 | `auditoria_de_sellos` |
| `PiedraClave.lean` | 5 | 1 | That everything comes from a single count | Master work §1 | `PiedraClave` |
| **Total** | **166** | **93** | | | |

The first four are the core (70 theorems); the other eight hold 96. Each file is checked on its own: it calls neither the others nor any library. Do not join them into one, because some names repeat.

Next to each `Piece.lean` are `Piece.lean.sha256` (its fingerprint) and `salida_lean_Piece.txt` (what Lean answered). The comments inside the files are in Spanish.

### 2. Work on a copy

Open a terminal in this folder (`1_Tecpatl_v39/07_Registro_de_predicciones/codigo/lean`) and type:

```bash
mkdir -p ~/prueba_sello
cp *.lean *.sha256 salida_lean_*.txt ~/prueba_sello/
cd ~/prueba_sello
```

That way you can change anything without touching the originals, which are sealed.

### 3. Check the fingerprints

```bash
shasum -a 256 -c *.sha256
```

You should get twelve lines ending in `OK`. If one says `FAILED`, that file is not the one that was sealed: download the package from Zenodo again. On Linux `sha256sum -c *.sha256` works too. On Windows, `Get-FileHash Tecpatl.lean` shows the fingerprint, to be compared by eye with the one in the `.sha256` (upper or lower case does not matter).

### 4. Install Lean (only once)

Mac and Linux:

```bash
curl https://elan.lean-lang.org/elan-init.sh -sSf | sh -s -- -y --default-toolchain leanprover/lean4:v4.22.0
source $HOME/.elan/env
lean --version
```

Windows (PowerShell):

```powershell
curl.exe -O --location https://elan.lean-lang.org/elan-init.ps1
powershell -ExecutionPolicy Bypass -f elan-init.ps1
elan default leanprover/lean4:v4.22.0
lean --version
```

The last command downloads Lean the first time (it takes up about 1.7 GB) and should say `Lean (version 4.22.0, …)`. If you already had another version of Lean, keep it: type `lean +leanprover/lean4:v4.22.0` wherever this guide says `lean`. To uninstall everything: `elan self uninstall`.

### 5. Check one piece

```bash
lean --tstack=512000 Tecpatl.lean
```

It takes one or two seconds (`RegladelAnio.lean`, about three). The option `--tstack=512000` gives Lean more working room; without it, `RegladelAnio.lean` stopped on the Mac with `Stack overflow detected`. The other eleven passed without it too.

### 6. Check all twelve and compare them with what was saved

```bash
for f in *.lean; do
  n="${f%.lean}"
  if lean --tstack=512000 "$f" > "mia_$n.txt" 2>&1 && cmp -s "mia_$n.txt" "salida_lean_$n.txt"
  then echo "good   $n: $(grep -c "'" "mia_$n.txt") theorems"
  else echo "CHECK  $n"
  fi
done
```

You should get twelve lines saying `good`, with the numbers in the table. On Windows: `Get-ChildItem *.lean | ForEach-Object { lean --tstack=512000 $_.Name; "$($_.Name): $LASTEXITCODE" }`; each piece should end in `0`.

### 7. How to read the answer

Lean does not say «correct»: if all is well, it does not complain. What it does print is one line per theorem, because at the end each file asks what it rests on (`#print axioms`):

| What it says | What it means |
|---|---|
| `does not depend on any axioms` | Proved without resting on any axiom (93 of the 166) |
| `depends on axioms: [propext, Classical.choice, Quot.sound]`, or some of them | It uses the general principles built into Lean, the ones ordinary mathematics uses (73). They are not assumptions of this work |
| `sorryAx` | **Bad:** the proof is incomplete. It never appears here |
| `Lean.ofReduceBool` | A calculation was trusted without checking it step by step. It never appears here |
| `error:` | **Bad:** Lean rejected something. It says on which line |

### 8. Find a theorem and read it

```bash
grep -n "^theorem" *.lean
grep -n -B 3 -A 4 "theorem ancla_1521" Tecpatl.lean
```

The first command lists all 166, with file and line. The second shows one with its explanation, in Spanish, just above it. Six names appear in more than one file (`ancla_1521`, `el_cinco_compartido`, `nueve_no_cierra`, `portador_numero`, `portador_signo` and `rangos`): when citing, always name the file.

To read them: `theorem` is the statement; `:=` separates the statement from its proof; `∧` is «and»; `∀`, «for all»; `∃`, «there exists»; `≠`, «different from»; `%`, «the remainder when divided by»; `decide` has the whole calculation done, and `omega` solves additions and subtractions of integers for any day.

### 9. Make it fail

This is the best way to see that Lean really checks. In the copy, change the place of August 13, 1521 from 105 to 106:

```bash
sed 's/lugar (D 2276828) = 105/lugar (D 2276828) = 106/' Tecpatl.lean > falla.lean
lean --tstack=512000 falla.lean | head -4
```

Lean answers `error: tactic 'decide' proved that the proposition … is false`: it does not just refuse it, it proves it false. Further down, `ancla_1521` comes out with `sorryAx`.

### 10. Ask about a date of your own

Lean counts days with the Julian Day Number (JDN) used by astronomers; that of December 20, 2026 is 2461395. The calculators in `04_Calculadoras` give it for any date.

```bash
cp Tecpatl.lean mi_dia.lean
cat >> mi_dia.lean <<'FIN'

#eval Tecpatl.numero (Tecpatl.D 2461395)
#eval Tecpatl.signo  (Tecpatl.D 2461395)
#eval Tecpatl.lugar  (Tecpatl.D 2461395)
#eval Tecpatl.senor  (Tecpatl.D 2461395)
example : Tecpatl.lugar (Tecpatl.D 2461395) = 72 := by decide
FIN
lean --tstack=512000 mi_dia.lean | grep -v axioms
```

It answers `7`, `11`, `72` and `9`: 7 Malinalli, place 72, ninth lord. The signs run from 0 to 19: 0 Cipactli, 1 Ehécatl, 2 Calli, 3 Cuetzpalin, 4 Cóatl, 5 Miquiztli, 6 Mázatl, 7 Tochtli, 8 Atl, 9 Itzcuintli, 10 Ozomatli, 11 Malinalli, 12 Ácatl, 13 Océlotl, 14 Cuauhtli, 15 Cozcacuauhtli, 16 Ollin, 17 Técpatl, 18 Quiáhuitl, 19 Xóchitl. `#eval` only calculates; `example … := by decide` proves it: change the 72 to another number and Lean rejects it.

### 11. If something goes wrong

| What you see | What is happening and what to do |
|---|---|
| `command not found: lean` | The terminal does not know where it is. Type `source $HOME/.elan/env`, or close the terminal and open it again |
| `Stack overflow detected` | `--tstack=512000` was missing |
| `no such file or directory` | The name is misspelt or the terminal is in another folder. `ls` shows what is there |
| `error:` in an unchanged file | Check the version with `lean --version`, and the fingerprints (step 3) |
| The axioms do not match | You are using another version of Lean. With 4.37.1 the twelve pieces also pass without errors, but in eleven of them the list of axioms of some theorem differs; they are still only the three built-in ones. For an identical answer, use 4.22.0 |

### 12. What they do not prove

- **That the correlation is the historical one.** The equation goes in as a definition. Lean proves what follows from it, not that the ancients used it; that rests on sources and on the sealed records.
- **The step from the Christian date to the JDN.** That August 13, 1521 Julian is JDN 2276828 goes in already calculated. Lean only turns a JDN into a Gregorian month and day in `RegladelAnio.lean`.
- **The 1521 year seat as separate evidence.** In `RegladelAnio.lean` the count starts in the year 250 from a day obtained by working back from the 1521 seat itself. That it returns there proves the rule is coherent; it is not new evidence.
- **The periods of the sky.** The year of 365.24219 days, the month of 27.32166 and the 584 of Venus are measurements that go in as data. With other decimals, results such as the year 8 497 change.
- **Names and meanings.** For Lean the signs are numbers from 0 to 19. The names, and what each count means, are in the comments, and Lean does not read them.

### 13. Comments that are out of date

The `.lean` files are sealed and are not edited. What is proved stands; these comments, which Lean does not check, no longer do:

- `ConcordiaDeLosSellos.lean`, `parches_netos`: it says the modern correlation «queda en 584284» (is 584284). Today’s is **584283** (`constante_era_actual`, in `Tecpatl.lean`); 584284 is the sum of the four adjustments, and the last one only comes in at JDN 4326484, in the year 7133.
- `Andes.lean`, at the end: it says 11 theorems are listed; there are 23.
- `TelaresDelCielo.lean`, at the beginning: it speaks of v38.1 and of 124 theorems in eight files. It came in with v39, and today there are 166 in twelve.
- `VentanaDelMaiz.lean`, `ConcordiaDeLosSellos.lean`, `LaUnicaSalida.lean` and `PiedraClave.lean`: they say «cola de la v39» (waiting for v39). They are already in.
- `VentanaDelMaiz.lean` names `NOTA_dia_doble_la_deuda_del_maiz.md`, which is not in the package.

### 14. How to cite a theorem

File, theorem, version and fingerprint: *Muñoz Ortiz, Hugo. 2026. 1 Técpatl · The Unified Equation of Anáhuac (v39). Zenodo. 10.5281/zenodo.25603803. `Tecpatl.lean`, theorem `ancla_1521` (Lean 4.22.0; SHA-256 8e026a61…).* What is cited is the calculation ✦, not the history.

### 15. The piece that goes separately

`FirmasDelEspejo.lean` (7 theorems) is not one of these twelve and does not count in the 166: it is in `Registro_pruebas_y_predicciones_v39.zip`, in the same Zenodo record. It is checked in the same way.
