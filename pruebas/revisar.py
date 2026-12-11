"""Revisión automática de Tonalli (11 dic 2026).
Abre la app como la abre un teléfono, pasa por todas las pestañas y comprueba:
  1. que ninguna pestaña tenga errores;
  2. que la cuenta dé los nombres que ya sabemos (anclas de la obra y de la cuenta viva);
  3. que la app y sus páginas abran.
Se corre sola en GitHub (.github/workflows/revisar.yml) cada vez que se sube algo y una vez al mes.
Para correrla en tu computadora:  python3 -m http.server 8765  y en otra terminal  python3 pruebas/revisar.py
"""
import asyncio, sys, os
from playwright.async_api import async_playwright

URL = os.environ.get("TONALLI_URL", "http://localhost:8765/")
# [fecha gregoriana, número, índice del signo (0 = Cipactli … 19 = Xóchitl), por qué]
ANCLAS = [
    ((1521, 8, 13), 1, 4, "1 Cóatl: la caída de Tenochtitlan, 13 de agosto de 1521 (juliano); correlación de Caso"),
    ((2026, 12, 11), 11, 2, "11 Calli: el día en que se armó esta revisión"),
    ((2026, 6, 22), 8, 10, "8 B'atz' (8 Ozomatli): año nuevo de la cuenta en Guatemala, calendario de la ALMG"),
    ((2027, 3, 9), 8, 10, "8 B'atz' (8 Ozomatli), 260 días después"),
]
fallas = []

def falla(t):
    fallas.append(t)
    print("✗", t)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, has_touch=True)
        pg = await ctx.new_page()
        errores = []
        pg.on("pageerror", lambda e: errores.append(str(e)[:300]))
        await pg.goto(URL + "?app=1&sinbienvenida=1")
        await pg.wait_for_timeout(5000)
        # 1 · todas las pestañas
        tabs = await pg.evaluate("TABS.map(t=>t[0]).filter(k=>k!=='|')")
        for t in tabs:
            n0 = len(errores)
            await pg.evaluate(f"ir('{t}')")
            await pg.wait_for_timeout(900)
            largo = await pg.evaluate(f"(()=>{{const s=document.getElementById('t-{t}');return s&&!s.hidden?s.innerText.length:-1}})()")
            if largo < 20:
                falla(f"la pestaña «{t}» no se ve (largo {largo})")
            if len(errores) > n0:
                falla(f"la pestaña «{t}» dio error: {errores[n0]}")
            else:
                print("✓ pestaña", t)
        # 2 · los nombres de los días
        for (y, m, d), n, s, por in ANCLAS:
            r = await pg.evaluate(f"(()=>{{const o=dia(jdn({y},{m},{d}));return [o.n,o.s]}})()")
            if r != [n, s]:
                falla(f"{d}/{m}/{y} debía ser {n} · signo {s} ({por}) y salió {r}")
            else:
                print("✓", f"{d}/{m}/{y}", por)
        fuego = await pg.evaluate("(()=>{const J=nocheFuego(2027);const f=fromJ(J);return [f.y,f.m,f.d]})()")
        if fuego[0] != 2027 or fuego[1] != 11:
            falla(f"la noche del Fuego Nuevo de 2027 salió {fuego}")
        else:
            print("✓ Fuego Nuevo 2027:", fuego)
        if errores:
            falla(f"{len(errores)} errores en la página; el primero: {errores[0]}")
        # 3 · las páginas de la app abren
        for pag in ["privacidad.html", "terminos.html", "manifest.json", "sw.js", "La_Piedra_del_Sol.html", "cuenta.ics"]:
            r = await pg.request.get(URL + pag)
            if r.status != 200:
                falla(f"{pag} no abre ({r.status})")
            else:
                print("✓ abre", pag)
        await b.close()
    if fallas:
        print(f"\n{len(fallas)} cosa(s) por revisar.")
        sys.exit(1)
    print("\nTodo en orden.")

asyncio.run(main())
