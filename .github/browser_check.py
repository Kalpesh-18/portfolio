import sys
from threading import Thread
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect

with ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = getattr(pw, sys.argv[1]).launch()
    for width, height in [(320,568), (390,844), (768,1024), (844,390), (1360,800)]:
        page = browser.new_page(viewport=dict(width=width,height=height), reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        page.locator('.cta[data-view=overview]').click()
        page.locator('#panel [data-view=experience]').click()
        for i, title in enumerate(['Operations AI','Telemetry Health','Asset Assessment']):
            story = page.locator('.career details').nth(i)
            if story.get_attribute('open') is None:
                story.locator('summary').click()
            assert page.locator('#panel').evaluate('p=>p.scrollWidth<=p.clientWidth+1')
            story.locator('button').click()
            expect(page.locator('#title')).to_have_text(title)
            page.locator('#briefBack').click()
            expect(story.locator('button')).to_be_visible()
            page.wait_for_timeout(650)
        page.locator('#briefBack').click()
        expect(page.locator('.brief')).to_be_visible()
        page.wait_for_timeout(650)
        page.locator('#panel [data-view=work]').click()
        page.locator('#results button').filter(has_text="StatGo").click()
        expect(page.locator('.statNumbers')).to_contain_text('31h 16m')
        page.get_by_label('Filter by day').select_option('2')
        page.get_by_label('Filter by domain').select_option('1')
        page.get_by_role('button', name='Reset filters').click()
        expect(page.locator('.statNumbers')).to_contain_text('78')
        with page.expect_download() as file:
            page.get_by_role('button', name='Export CSV').click()
        assert len(file.value.path().read_text().splitlines()) == 79
        assert not errors, errors
        page.close()
    browser.close()
    server.shutdown()
