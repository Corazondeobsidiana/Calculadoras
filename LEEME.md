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
