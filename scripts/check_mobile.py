"""Browser smoke test for the published static build (no real data or submissions)."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
import shutil
import re

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "mobile-checks"
OUT.mkdir(exist_ok=True)
ROUTES = {"": "Instalaciones eléctricas profesionales en Madrid", "servicios": "Servicios", "proyectos": "Proyectos", "sobre-ed": "Sobre ED", "contacto": "Contacto", "aviso-legal": "Aviso legal", "politica-privacidad": "Política de privacidad"}
SIZES = [(320, 568), (375, 667), (390, 844), (768, 1024), (1024, 768), (1440, 900)]


def no_overflow(page, label):
    result = page.evaluate("""() => ({
        viewport: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
    })""")
    assert result["scroll"] <= result["viewport"] + 1, f"{label}: {result}"
    print(f"PASS {label}: {result}", flush=True)


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


with TemporaryDirectory() as tmp:
    (Path(tmp) / "preview").symlink_to(ROOT / "dist-pages", target_is_directory=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=tmp))
    Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/preview/#/"
    with sync_playwright() as pw:
        chrome = shutil.which("google-chrome") or shutil.which("chromium")
        browser = pw.chromium.launch(executable_path=chrome, args=["--no-sandbox"])
        for width, height in SIZES:
            context = browser.new_context(
                viewport={"width": width, "height": height},
                device_scale_factor=1,
                has_touch=width < 1024,
                reduced_motion="reduce",
            )
            page = context.new_page()
            page.set_default_timeout(10000)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            for route, title in ROUTES.items():
                page.goto(url + route)
                expect(page.locator("main h1")).to_have_text(title)
                page.evaluate("document.fonts.ready")
                expect(page.locator("header img")).to_be_visible()
                page.wait_for_function("() => { const i = document.querySelector(\"header img\"); return i?.complete && i.naturalWidth > 0; }")
                no_overflow(page, f"{width}px /{route}")
                if width in (320, 390, 1440) and route in ("", "servicios", "contacto"):
                    page.screenshot(path=str(OUT / f'{width}-{route or "inicio"}.png'), full_page=True)

            if width < 1024:
                page.goto(url)
                menu = page.get_by_role("button", name="Abrir menú")
                expect(menu).to_be_visible()
                menu.click()
                nav = page.get_by_role("navigation", name="Navegación móvil")
                expect(nav).to_be_visible()
                no_overflow(page, f"{width}px menu")
                if width == 390:
                    page.screenshot(path=str(OUT / "390-menu.png"))
                nav.get_by_role("link", name="Servicios", exact=True).click()
                expect(page.locator("main h1")).to_have_text("Servicios")
                expect(nav).not_to_be_visible()
            else:
                page.goto(url + "servicios")
            service = page.locator("main details").first
            service.locator("summary").click()
            expect(service).to_have_attribute("open", "")
            no_overflow(page, f"{width}px service details")
            page.goto(url + "proyectos")
            filters = page.get_by_role("navigation", name="Categorías de proyectos")
            if filters.get_by_role("link").count() > 1:
                filters.get_by_role("link").nth(1).click()
                expect(filters.get_by_role("link").nth(1)).to_have_attribute("aria-current", re.compile("^(true|page)$"))
            no_overflow(page, f"{width}px project filter")

            page.goto(url)
            page.locator("main").get_by_role("link", name="Solicitar presupuesto").first.click()
            expect(page.locator("main h1")).to_have_text("Contacto")
            form = page.locator("#presupuesto")
            expect(form.get_by_role("heading", name="Solicitar presupuesto")).to_be_in_viewport()
            selector = form.get_by_role("combobox", name="Servicio")
            client = form.get_by_role("combobox", name="Tipo de cliente")
            client_before = client.bounding_box()
            service_before = selector.bounding_box()
            assert client_before and service_before
            if width >= 640:
                assert service_before["width"] > client_before["width"], f"{width}px: service should get more width"
            client.click()
            page.get_by_role("option", name="Constructora", exact=True).click()
            expect(client).to_contain_text("Constructora")
            assert abs(client.bounding_box()["width"] - client_before["width"]) <= 1
            if width >= 640:
                assert client.evaluate("(el) => el.querySelector('span').scrollHeight <= 22"), "Constructora should fit in one line"
            before = selector.bounding_box()
            selector.click()
            long_option = page.get_by_role("option").filter(has_text="Boletines eléctricos")
            expect(long_option).to_be_visible()
            box = page.get_by_role("listbox").bounding_box()
            assert box and box["x"] >= -1 and box["x"] + box["width"] <= width + 1, f"{width}px dropdown: {box}"
            if width == 390:
                page.screenshot(path=str(OUT / "390-services-dropdown.png"))
            long_option.click()
            expect(selector).to_contain_text("Boletines eléctricos")
            after = selector.bounding_box()
            form_box = form.bounding_box()
            assert before and after and form_box
            assert abs(before["width"] - after["width"]) <= 1, f"{width}px selector width changed: {before} -> {after}"
            assert after["x"] >= form_box["x"] - 1 and after["x"] + after["width"] <= form_box["x"] + form_box["width"] + 1, f"{width}px selector outside form"
            no_overflow(page, f"{width}px long selected service")
            selector.click()
            page.get_by_role("option", name="Otro", exact=True).click()
            expect(selector).to_contain_text("Otro")
            description = form.get_by_role("textbox", name="Descripción del trabajo")
            description.fill("Prueba automática sin envío de datos.")
            expect(description).to_have_value("Prueba automática sin envío de datos.")
            expect(form.get_by_role("button", name="Enviar solicitud")).to_be_disabled()
            no_overflow(page, f"{width}px quote form")
            if width == 390:
                page.screenshot(path=str(OUT / "390-quote-other.png"))
            assert not errors, f"{width}px browser errors: {errors}"
            context.close()
        browser.close()
    server.shutdown()
print("All responsive browser checks passed.", flush=True)
