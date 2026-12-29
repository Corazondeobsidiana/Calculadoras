# Sello formal, séptima pieza: el reloj de 20 horas · 23 dic 2026
`Reloj.lean`: 10 teoremas, Lean 4.22.0, núcleo solo, cero errores, cero `sorry`; 7 de los 10 sin ningún axioma. El sello completo queda en **98 teoremas** (Tecpatl 16 + Tonalamatl 20 + RegladelAnio 16 + CuentaLarga 16 + Andes 8 + Piedra 12 + Reloj 10).

**Qué certifica.** El reloj de 20 horas es regla de la obra ([P], definición del autor, como la regla del año); lo demostrado son sus consecuencias aritméticas: la hora pareja de 72 minutos engrana exacta con el día (20×72 = 1440); los cuatro cuartos de 5 horas, cada cuarto con exactamente cinco de las veinte horas y 360 minutos (6 horas nuestras); el bisiesto como un cuarto del reloj exacto (¼ de día = 5 horas; 4×5 = 20: cuatro años, un día); «el mismo 4 en dos escalas»: 365 deja 5 tanto en días (365 = 18×20+5) como en el ajuste de horas, el año adelanta el signo exactamente 5 lugares y el paso de 5 en la rueda de 20 regresa en 4 y no antes — por eso los portadores son cuatro; y el fractal: el día = 20⁴ × 54 centésimas de segundo, con los escalones 72 min → 3.6 min → 10.8 s → 0.54 s exactos, cada uno 20 veces el siguiente.

**Qué no certifica.** Las horas desiguales del día solar en Teotihuacan, la hora de fechas concretas (16:44 = hora 19 depende del sol), la medida de las ~4.85 horas del año trópico y los latidos — cielo y cuerpo, empírico, con sus marcas en la obra. Que los antiguos vieran juntas las dos escalas del 4 sigue siendo propuesta [P].

**Cómo repetirlo:** `lean --tstack=512000 Reloj.lean` → exit 0 y los `#print axioms` de `salida_lean_Reloj.txt`. Huella: `Reloj.lean.sha256`.

**Nota fechada (24 dic 2026):** el total de esta NOTA es el de su hora. El vigente (v39) es 166 teoremas en doce archivos (núcleo 70, fuera del núcleo 96; `compilado_en_la_Mac_24dic2026.txt`); `Reloj.lean` sigue con 10, 7 sin ningún axioma.
