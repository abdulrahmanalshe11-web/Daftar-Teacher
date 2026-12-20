from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as engine:
    browser=engine.chromium.launch(executable_path=os.getenv('CHROME') or None)
    for width in [390,1280]:
        page=browser.new_page(viewport=dict(width=width,height=860))
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(Path('index.html').resolve().as_uri())
        for n in range(10):
            page.evaluate('n=>go(n)',n)
        assert not errors,errors
        assert page.evaluate('makeDrafts()')==7
        assert page.evaluate('makeDrafts()')==0
        page.evaluate('save(true)')
        page.reload()
        assert page.evaluate('day.rows.every(r=>!!r.note)')
        page.evaluate('go(9)')
        page.fill('#total','10')
        for count,expected in [('', 'راجع'),('-1','راجع'),('2.5','راجع'),('11','راجع'),('5','إعادة شرح'),('6','تدريب ثنائي'),('8','إثراء'),('10','إثراء')]:
            page.fill('#passed',count)
            page.get_by_text('اقترح نشاطًا',exact=True).click()
            assert expected in page.inner_text('#advice')
        assert not errors,errors
        page.close()
        print(width,'OK')
    browser.close()
