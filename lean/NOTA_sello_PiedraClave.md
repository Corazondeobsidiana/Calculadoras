# NOTA DE SELLO · PiedraClave.lean — COLA DE LA v39 (no toca el 115)
24 de diciembre de 2026. Encargo de Hugo: reducir los teoremas a una sola
fórmula. El sello declara la arquitectura: del lado del calendario TODO es
proyección de un solo entero D = J − C(J) (C sellada en Tecpatl.lean);
las fichas del cielo no se deducen, se miden; las deudas nacen del matrimonio.
5 teoremas, Lean 4.22.0, cero sorry, cero native_decide:
- piedra_clave_coherencia — un D, una sola lectura (número, signo, lugar).
- piedra_clave_determinacion — una lectura, un solo D en la rueda.
- piedra_clave_existencia — toda lectura posible ocurre (testigo 40n+221s).
  (Comentario del testigo corregido 24 dic: 40 ≡ 1 mod 13, no «40·20».)
- ancla_1521 — la cuerda da 1 Cóatl, lugar 105 (sin axiomas).
- telar_del_senor — lcm(260,9)=2340; la casilla doble (definición del autor)
  es la costura de los señores.
Comprobar: `lean --tstack=512000 PiedraClave.lean` → cero errores; axiomas
como arriba (sólo los tres estándar).

## La piedra clave como herramienta de barridos (encargo de Hugo)
La estructura sellada se vuelve una PRUEBA DE COHERENCIA portátil:
1. La prueba de coherencia exige un SEGUNDO dato amarrado al primero: una
   fecha doble, un lugar declarado, o la distancia en días a otra fecha del
   mismo corpus. [Corregido el 24 dic 2026 tras caza de la sesión v39: un
   par suelto de número+signo —una vasija aislada— siempre sale coherente,
   porque el teorema de existencia dice que todas las lecturas ocurren; lo
   auditable es el AMARRE entre dos datos, como en Yaxchilán, donde cada
   lectura venía atada a su cuenta larga.]
2. Con amarre, el azar queda cuantificado de fábrica, y depende del amarre:
   - lugar declarado en el 260, o cuenta larga: el segundo dato cuadra al
     azar 1 vez de 260;
   - fecha doble (rueda de 260 y año de 365): 1 vez de 5, porque las dos
     ruedas comparten un 5 (mcd(260, 365) = 5: de las 94 900 parejas posibles
     sólo ocurren 18 980);
   - sólo el número: 1 de 13; sólo el signo: 1 de 20.
   [Ajustado el 24 dic 2026 (sesión de la tesis, con el «Entra» de Hugo):
   antes decía «1 vez de 260 (o 1 de 13, 1 de 20, según qué amarre)» y no
   distinguía la fecha doble, que cuadra al azar 1 vez de 5. El .lean no
   cambia.]
3. Para tradiciones DESCONOCIDAS: buscar los módulos que hagan de un corpus
   de números proyecciones de una sola cuenta (el oficio del descifrador
   generalizado — y el motor del juego de los contadores).

*Nota del 24 dic 2026: entra en la v39. Hugo, el 24 de diciembre: «Entra». Con ella el sello de la v39 queda en doce archivos y 166 teoremas: 70 del núcleo y 96 fuera; 93 sin ningún axioma. Compilada en la Mac con Lean 4.22.0 (`--tstack=512000`), exit 0; la salida es igual a la recibida (`compilado_en_la_Mac_24dic2026.txt`). «Cola de la v39» y «no toca el 115» en el encabezado son de cuando se forjó; el .lean está sellado y no se edita. El sello de 115 es el de la v38 publicada; no cambia. Lo que demuestra se calcula (✦); la casilla doble del señor es definición del autor.*
