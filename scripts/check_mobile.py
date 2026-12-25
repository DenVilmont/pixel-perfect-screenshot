"""Browser smoke test for the published static build (no real data or submissions)."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
import shutil
import re
import os
from urllib.parse import urlparse, unquote

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "mobile-checks"
OUT.mkdir(exist_ok=True)
ROUTES = {"": "Instalaciones eléctricas profesionales en Madrid", "servicios": "Servicios", "proyectos": "Proyectos", "sobre-ed": "Sobre ED", "contacto": "Contacto", "aviso-legal": "Aviso legal", "politica-privacidad": "Política de privacidad"}
SIZES = [(320, 568), (375, 667), (390, 844), (768, 1024), (1024, 768), (1440, 900)]
AXE_PATH = os.environ.get("ED_AXE_PATH")


def no_overflow(page, label):
    result = page.evaluate("""() => ({
        viewport: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
    })""")
    assert result["scroll"] <= result["viewport"] + 1, f"{label}: {result}"
    print(f"PASS {label}: {result}", flush=True)


def audit_page(page, width, route):
    expect(page.locator('meta[name="robots"]')).to_have_attribute("content", "noindex, nofollow")
    expect(page.locator("html")).to_have_attribute("lang", "es")
    origin = urlparse(page.url).netloc
    for href in page.locator("a[href]").evaluate_all("(links) => links.map(a => a.href)"):
        parsed = urlparse(href)
        if parsed.netloc == origin and parsed.fragment.startswith("/"):
            target = unquote(parsed.fragment).split("?", 1)[0].split("#", 1)[0].lstrip("/")
            assert target in ROUTES, f"Broken internal target: {href}"
    for img in page.locator("img").all():
        img.scroll_into_view_if_needed()
        assert img.evaluate("i => i.decode().then(() => i.naturalWidth > 0)"), f"Image load failed: {img.get_attribute('src')}"
        assert img.get_attribute("alt") is not None, f"Image has no alt: {img.get_attribute('src')}"
    page.evaluate("window.scrollTo(0, 0)")
    if AXE_PATH:
        if not page.evaluate("Boolean(window.axe)"):
            page.add_script_tag(path=AXE_PATH)
        violations = page.evaluate("""async () => {
            const result = await axe.run(document, {runOnly: {type:"tag", values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}});
            return result.violations.map(v => ({id:v.id, nodes:v.nodes.map(n => ({target:n.target, summary:n.failureSummary}))}));
        }""")
        assert not violations, f"{width}px /{route} accessibility: {violations}"
    print(f"PASS {width}px /{route}: links, loaded images, noindex" + (", axe WCAG A/AA" if AXE_PATH else ""), flush=True)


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
                if width in (390, 1440):
                    audit_page(page, width, route)
                if width in (320, 390, 1440) and route in ("", "servicios", "contacto"):
                    page.screenshot(path=str(OUT / f'{width}-{route or "inicio"}.png'), full_page=True)

            page.goto(url)
            skip = page.get_by_role("link", name="Saltar al contenido")
            skip.focus()
            skip.press("Enter")
            expect(page.locator("main")).to_be_focused()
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
            page.get_by_role("button", name=re.compile("^Ver fotografías de ")).first.click()
            gallery = page.get_by_role("dialog")
            expect(gallery).to_be_visible()
            expect(gallery.get_by_text("1 / 5", exact=True)).to_be_visible()
            expect(gallery.locator("img")).to_be_visible()
            assert gallery.locator("img").evaluate("i => i.decode().then(() => i.naturalWidth > 0)")
            gallery.get_by_role("button", name="Siguiente foto").click()
            expect(gallery.get_by_text("2 / 5", exact=True)).to_be_visible()
            assert gallery.locator("img").evaluate("i => i.decode().then(() => i.naturalWidth > 0)")
            no_overflow(page, f"{width}px project gallery")
            page.keyboard.press("Escape")
            expect(gallery).not_to_be_visible()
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
