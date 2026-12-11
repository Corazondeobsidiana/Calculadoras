# Subir al repositorio Calculadoras (11 de diciembre de 2026, v34 final)

Copiar todo lo de esta carpeta a la raíz del repo, reemplazando lo que ya está (con `libros/` y `glifos/venus.webp`).
No hay que borrar nada. Si se quiere, se pueden borrar los Excel viejos `Cuenta_de_Anahuac_cuaderno_v31.xlsx`,
`_v32.xlsx` y `_v33.xlsx`: ya nada los liga.

**`index.html` (Tonalli 12.2; antes 12.1)**

* **Ruedas y Cancha, con el diseño de la app.** Tarjetas con la franja de color de la pestaña, Nunito y Literata,
  de día y de noche, en la app y en el sitio. El engrane de 20 va en azul y cada signo lleva el aro de su rumbo;
  el de 13, en naranja; las ruedas grandes, en gris claro; el día, en dorado; el día del bisiesto pinta de rojo su
  diente en la rueda de 365. Las ruedas de los katunes van en naranja y morado; la tarjeta de la Piedra del Sol, en
  su oro. En la cancha, el visor, los controles, «Cómo se lee esta cancha» y los cálculos van en tarjetas. Es sólo
  estilo: el mecanismo, sus cuentas y los colores con significado (rumbos, veintenas, nemontemi) no cambian.
* **Páginas de los libros (v33).** 16 de las 18 veintenas, los nemontemi y todos los katunes ligaban una página
  antes (eran las de la v32). Ahora: *In tlilli in tlapalli* 96, 100, 104, 108, 113, 117, 121, 124, 128, 132, 136,
  140, 144, 148, 153, 157, 160, 164 y nemontemi 167; *U k’aajlai k’atunob* 227, 262, 276, 289, 300, 311, 321, 331,
  340, 349, 359, 367, 376 (y 440 donde el katún no tiene capítulo). Las 101 ligas se comprobaron contra el texto de
  cada página.
* **Versiones y DOI.** La descripción, el pie, «La obra completa» y la cita decían v33: ahora v34
  (10.5281/zenodo.25074777), con la v33 como versión anterior. Los libros siguen con 10.5281/zenodo.25073809, que es el de
  su v33. En la app, la regla que quita las ligas a Zenodo de los libros buscaba el DOI de la v31: ya busca éste.
* **Tabla de anclas.** La noche del Fuego Nuevo de 1507 ahora dice «al cerrar el lugar 5 de Quecholli», como los
  libros: esa medianoche cierra el lugar 5 y empieza 3 Cozcacuauhtli, lugar 6.
* **Textos del mecanismo.** Hablaban de «marcos dorados» que ya no se dibujan: el día se lee en dorado, y el del
  bisiesto pinta de rojo su diente.

**Lo demás**

* `paginas_libros.json`: rehecho desde los libros v33 finales (101 páginas). Agrega las que faltaban (*El lugar* 178,
  *In tlilli* 100 y 144) y devuelve renglones que se habían perdido, como «En el resto del mundo.».
* `cuenta.ics`: rehecho con la regla de la v34. El año 1 Tochtli empieza el 25 de febrero de 2026 y cierra media rueda
  con un solo nemontemi, el 20 de febrero de 2027; el 2 Ácatl empieza el 21 de febrero de 2027; hay bisiesto también
  en 2029 (el nemontemi 3 bis cae el 18 de febrero de 2029). Con las páginas v33 de *In tlilli* y el DOI de los libros.
  El cielo, los 260 nombres y el Fuego Nuevo no cambian.
* `libros/`: los 8 PDF finales de los libros v33.
* `Cuenta_de_Anahuac_cuaderno_v34.html` y `.xlsx`: decían «paquete v31»; el Excel traía en sus propiedades la v32.
* `La_Piedra_del_Sol.html`: la de la v34 (en el repo estaba la que citaba la v32).
* `Cuenta_de_Anahuac_cuaderno_v29.html` … `_v33.html`: llevan al cuaderno v34.
* `libros.js`: con las páginas corregidas. `nuevas.js`: el DOI de los libros al día. `terminos.html`: el que venía en la entrega.
* `sw.js`: sube a `cuenta-v114`, para que los teléfonos bajen lo nuevo. `README.md`: cita la v34.
* `capturas/`: las de las ruedas (teléfono y pantalla ancha) y la de la cancha, con el diseño nuevo.

**Probado (11 de diciembre).** La cuenta de la app coincide con `codigo/bisiesto_520.py` (R520-N) en 135 583 días
y en los 5 501 años de −3200 a 2300, y lo mismo `Cuenta_de_Anahuac_completa.html` y el cuaderno en página. Las 101
ligas a páginas de los libros caen en la página que dicen. Las 25 pestañas abren sin errores en la app y en el sitio,
de día y de noche. `cuenta.ics` se lee completo (2 887 eventos) y cada día de 2020 a 2100 cae en su veintena.
Ruedas y Cancha se revisaron en teléfono y en pantalla ancha, de día y de noche, también en un día de bisiesto.

---

# Subir al repositorio Calculadoras (10 de diciembre de 2026, segunda entrega)

Cuatro archivos (los de la carpeta `subir_a_GitHub`), a la raíz del repo, reemplazando los que están: `La_Piedra_del_Sol.html`, `index.html`, `sw.js` y este `LEEME.md`.

**Piedra.** «Ver» (dibujo de la tesis, piedra real o esquema) y «Cómo» (entera o separada por capas) son ahora dos controles aparte: las capas salen de lo que estás viendo, y mover un deslizador ya no regresa al esquema. Con el dibujo o la foto, cada capa es su anillo recortado de la imagen, con los cortes en los límites de sección del dibujo (rostro 116.5, Ollin 236, días 300, quincunces 349, rayos 442, serpientes 527 unidades). La ficha de cada capa dice qué hay [R], cómo se lee (por dónde empezar y qué contar), qué dicen sus números [C] y qué significa [P], con botones para pasar a la capa de afuera o de adentro; sin capa elegida, explica cómo leer la piedra, las marcas y qué tan firme es. El texto sale del apartado «La Piedra del Sol: lectura y explicación» de la v32; no hay datos nuevos.

**Ruedas (y todo el sitio): falta la carpeta `glifos/` en el repo.** El sitio pone los glifos de los códices donde antes iban los emoji y los busca en `glifos/00.webp` … `glifos/19.webp`, pero esa carpeta nunca se subió a GitHub: por eso en las ruedas, en las tarjetas de las correcciones y en «Hoy» salían imágenes rotas. Ahora, si no los encuentra, la página vuelve a los emoji. Para ver los glifos hay que subir la carpeta `glifos/` (20 archivos) de la entrega del 8 de diciembre.

**Lo firme y lo abierto.** La calculadora de la piedra suma el bloque «Lo firme y lo abierto»: los conteos, la aritmética, los anillos y las pruebas, también las que no salieron, separados de las lecturas [P], que no cuentan como prueba. La tarjeta de la piedra en «La obra» empieza ahora por lo firme y corrige una frase: decía que las pruebas 254 a 258 «se escribieron antes de contar», pero la 254 no es ciega y la 258 es exploratoria. El crédito del dibujo avisa que el interior del 1 Técpatl es provisional.

`sw.js` sube a `cuenta-v30`.

Lo que no va al repo (tesis, generador de la calculadora y lista para subir) está en la carpeta `no_subir_siguiente_version/` del zip.

---

# Subir al repositorio Calculadoras (9 de diciembre de 2026, con los DOI de la v32)

**Ya está hecho el cambio de DOI** (abajo se deja la tabla como registro): `index.html` y las seis calculadoras
(`Cuenta_de_Anahuac_completa`, `Cuenta_del_Sur`, `Cuenta_del_Ecuador`, `Las_tres_ecuaciones`, `Firmas_y_canchas`,
`La_cuenta_en_tambor`) y `La_Piedra_del_Sol.html` dicen ya v32, con el DOI de la tesis `10.5281/zenodo.25029753`
(y el de la v31 en la lista de versiones anteriores) y el de los libros `10.5281/zenodo.25029756`. `sw.js` sube a
`cuenta-v28`. El cuaderno pasa a `Cuenta_de_Anahuac_cuaderno_v32.html` y `.xlsx` (van aquí, sacados del paquete de
Zenodo v32); `_v29`, `_v30` y `_v31.html` quedan como redirecciones al v32 (la vieja `_v31.xlsx` puede quedarse o borrarse).
Los libros de `libros/` son exactamente los PDF de `Libros_Corazon_de_Obsidiana_v31.zip` (comprobado por huella). Probado: las 9 páginas cargan sin errores en el teléfono.

Copiar estos archivos a la raíz del repo, reemplazando los que ya están.

| Archivo | Qué trae |
|---|---|
| `La_Piedra_del_Sol.html` | la calculadora de la piedra con la vista nueva «Dibujo» |
| `piedra_dibujo.webp` | archivo nuevo: el dibujo de línea (2112 px, fondo transparente fuera del disco) |
| `piedra_relieve.webp` | sin cambios desde la entrega anterior; va por si hiciera falta |
| `index.html` | con los DOI de la v32 (tesis) y v31 (libros) |
| las seis calculadoras | sólo el pie: DOI de la v32 |
| `sw.js` | caché `cuenta-v28`, que obliga a los teléfonos a bajar lo nuevo; lista los dos `.webp` |
| `libros/` | los 8 PDF de los libros de lectura |

**Los PDF de `libros/` son los de la versión fundida**, no los de la entrega del 9 por separado:
llevan el dibujo de la piedra al final del anexo y, además, el DOI nuevo de los libros
(10.5281/zenodo.24975581) y la «Guía de la cuenta» ampliada con la regla del asiento, que la
entrega del 9 no tenía. Los nombres son los que ya están en el repo: reemplazar.

Nada más del repo cambia: `capturas/`, `fuentes/`, los iconos, `manifest.json`, `privacidad.html`,
`cuenta.ics` y el README se quedan igual, y las dos páginas de redirección del cuaderno también.

Crédito del dibujo (ya va en la página): línea propia de la obra, a escala de la piedra
(1 unidad = 3.42 mm; disco de 3.60 m), marcada y ajustada por secciones sobre la foto frontal del
original (INAH / Canon 2014, Wikimedia Commons, CC BY-SA 4.0), con el grosor de los surcos medido
en la foto; referencias con licencia: Vargas, Georgiev, Dreamstime. Se comparte bajo CC BY-SA 4.0,
como el render en relieve.

## Lo que cambia con la v32 y la v31 (9 de diciembre, noche)

Los PDF de `libros/` son ya los de la **v31 de los libros** (DOI `10.5281/zenodo.25029756`), que siguen a la
**v32 de la tesis** (DOI `10.5281/zenodo.25029753`). Con eso, en las fuentes del sitio hay que mover los DOI
una vez más —en `build_sitio.py`, `app.js`, `nuevas.js`, el `index.html` que salga de ahí y los pies de
`Cuenta_de_Anahuac_completa.html`, `Cuenta_del_Sur.html`, `Cuenta_del_Ecuador.html`, `Las_tres_ecuaciones.html`,
`Firmas_y_canchas.html` y `La_cuenta_en_tambor.html`—:

| | antes (v31 / v30) | ahora (v32 / v31) |
|---|---|---|
| tesis, esta versión | `10.5281/zenodo.24975592` | `10.5281/zenodo.25029753` |
| libros | `10.5281/zenodo.24975581` | `10.5281/zenodo.25029756` |
| etiqueta | «v31», «edición v31» | «v32», «edición v32» |

El DOI general (`10.5281/zenodo.24484100`) no cambia. El cuaderno pasa a llamarse `Cuenta_de_Anahuac_cuaderno_v32`
(los dos archivos van en el paquete de Zenodo, en `04_Calculadoras/`); en el sitio, el `_v31.html` queda como
redirección, igual que el `_v30` y el `_v29`, y `sw.js` sube de versión.


## Revisión automática (11 de diciembre de 2026)
Cada vez que se sube algo al repositorio, y el día 1 de cada mes, GitHub abre la app sola y la revisa
(`pruebas/revisar.py`, que corre `.github/workflows/revisar.yml`):
- que las 17 pestañas abran sin errores;
- que la cuenta dé los nombres conocidos: 13 de agosto de 1521 (juliano) = 1 Cóatl, 8 B'atz' el 22 de junio de 2026 y el 9 de marzo de 2027, 11 Calli el 11 de diciembre de 2026, y la noche del Fuego Nuevo en noviembre de 2027;
- que abran la privacidad, los términos, el manifiesto, el calendario, los DOI de Zenodo y el `assetlinks.json` de la app de Play.
Si algo falla, GitHub manda un correo. El resultado se ve en la pestaña «Actions» del repositorio.
