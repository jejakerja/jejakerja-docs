import asyncio
from playwright.async_api import async_playwright
ids=["color-palette","status-badges","ui-dashboard","ui-extension-popup","ui-onboarding","ui-lamaran-detail","ui-perlu-dicek","ui-layar-kunci","ui-backfill","ui-pengaturan","ui-landing-bawah","color-palette-dark","ui-dashboard-dark","ui-extension-popup-dark-en","ui-mobile"]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={"width":1600,"height":1000},device_scale_factor=2)
        await pg.goto(__import__("pathlib").Path("kit-v1.1.html").resolve().as_uri()); await pg.wait_for_timeout(800)
        await pg.evaluate("document.fonts.ready")
        for i in ids:
            await pg.locator("#"+i).screenshot(path=f"../png/{i}.png")
        await b.close()
asyncio.run(main())
