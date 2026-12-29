# NOTA del sello · TelaresDelCielo.lean · 23 dic 2026, noche
**Entra al sello en la v39.** Se armó el 23 dic 2026 con el nombre v38.1 (Hugo: «No hay v39. Va a ser v38.1»); la v38.1 no se publicó y entró, con este sello, en la v39 (24 dic 2026).
Con ella el sello suma 124 teoremas en ocho archivos; los 115 de la v38 publicada
no cambian y no se modifica nada sellado. *(Esta nota decía antes «Destino: cola de
la v39»; se cambió el 23 dic 2026, noche, junto con el encabezado del `.lean`, que por
eso tiene otra huella. Los teoremas son los mismos y se añadieron los nueve
`#print axioms`; salida idéntica.)*

## Conteo
9 teoremas, compilados con Lean 4.22.0 (`lean --tstack=512000 TelaresDelCielo.lean`,
exit 0), cero `sorry`, cero `native_decide`. Censo de axiomas en
`salida_lean_TelaresDelCielo.txt`: 7 sin ningún axioma, 2 sólo con `propext`
(deuda_coprima, luna_coprima — igual que los teoremas de mcd/mcm ya sellados).

- **El telar del Sol (norte), 4:** telar_del_sol_dientes, ciento_cincuenta_y_tres,
  deuda_coprima, deuda_de_un_dia — el año de la obra (365 + 63/260) contra el año
  trópico (ficha 365.24219): deuda de 153 partes sobre 1 300 000 por año, coprima
  (teje completo), un día entero al año 8 497.
- **El telar de la Luna (sur), 4:** telar_de_la_luna_dientes,
  mil_setecientos_cincuenta_y_uno, luna_coprima, deuda_de_la_luna — la rueda de 328
  contra doce meses siderales (ficha 27.32166): deuda de 1 751 sobre 12 500 por
  rueda, coprima, un día entero a la rueda 8.
- **El contraste, 1:** mil_veces_mas_aprisa — la deuda del sur corre >1 000 veces
  más aprisa: el norte puede ser aritmética a ciegas; el sur tiene que mirar el
  cielo cada año.

## Qué certifica y qué no
Certifica aritmética entera SOBRE dos fichas declaradas (año trópico 365.24219;
mes sideral 27.32166 — constantes medidas, astronomía moderna). Con otros
decimales cambian los dientes, no la estructura. NO certifica el cielo, ni que
cuenta alguna corriera sin cortes, ni que el día doble de 1521 fuera esta
corrección (eso es lectura ◇ del autor, «la deuda del maíz», que no entra en esta obra; corregido el 23 dic 2026, noche: aquí se
nombraba una nota que no viene en el paquete).

## Fichas
- Año trópico medio, 365.24219 días, y mes sideral, 27.32166 días: constantes de la
  astronomía moderna. Meeus, Jean. 1998. *Astronomical Algorithms*, 2.ª ed.
  Richmond: Willmann-Bell (sin página: libro no consultado). La obra ya usa 365.242 190 (§20, «El nodo, leído en tres cielos»).

*Nota del 24 dic 2026: la v38.1 no se publicó. Hugo, el 24 de diciembre: «Todo actualizado. Eso sí valdría una versión 39». Esta pieza entra en la v39 (`CAMBIOS_v39.md`). El encabezado de `TelaresDelCielo.lean` sigue diciendo v38.1 porque el archivo está sellado (`TelaresDelCielo.lean.sha256`) y no se edita.*
