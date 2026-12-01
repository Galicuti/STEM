from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    errors=[]; page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content((ROOT/'EcoSort_AI_Demo.html').read_text(),wait_until='load'); page.wait_for_function("document.querySelector('#material-count').textContent.trim()==='19'")
    def go(route):
        page.locator(f'.sidebar a[href="#{route}"]').click(); page.locator(f'#{route}').wait_for(state='visible')
    assert page.locator('.sidebar nav a').count()==6
    assert page.locator('.waste-row').count()==5
    assert page.locator('.waste-wheel-svg path').count()==5
    page.locator('.waste-overview').screenshot(path='/tmp/eco-wheel.png')
    go('scan'); page.select_option('#scan-sample','bottle'); page.select_option('#scan-condition','clean'); page.select_option('#scan-accept','yes'); page.check('#scan-confirm'); page.click('#scan-impact'); page.wait_for_selector('#decomp',state='visible'); assert page.input_value('#decomp-item')=='bottle'; assert 'Chai nhựa' in page.inner_text('#impact-profile')
    page.click('#impact-solution'); page.wait_for_selector('#solutions',state='visible'); assert 'Nhóm 1' in page.inner_text('#solution-context'); page.select_option('#compost-moisture','wet'); assert 'Quá ẩm' in page.inner_text('#compost-result')
    go('scan'); page.select_option('#scan-item','battery'); assert 'chuyên biệt' in page.inner_text('#scan-result'); page.check('#scan-confirm'); page.click('#scan-solution'); assert 'chuyên biệt' in page.inner_text('#solution-context')
    go('game'); page.locator('[data-waste="peel"]').click(); page.locator('[data-bin="other"]').click(); assert '1 lần' in page.inner_text('#game-mistakes'); page.locator('[data-bin="food"]').click(); assert page.inner_text('#game-score')=='10 / 80'; page.locator('[data-waste="bottle"]').drag_to(page.locator('[data-bin="recycle"]')); assert page.inner_text('#game-score')=='20 / 80'; page.click('#game-reset'); assert page.inner_text('#game-score')=='0 / 80'
    go('decomp'); page.select_option('#decomp-item','peel'); page.select_option('#decomp-env','landfill'); assert 'methane' in page.inner_text('#decomp-result'); page.fill('#methane','2'); assert '56 kg' in page.inner_text('#methane-result')
    go('scan'); page.select_option('#material-select','composite'); assert page.locator('#material-controls button').count()==5; page.locator('#extra-ailab summary').first.click(); page.click('#test-demo'); assert '89%' in page.inner_text('#test-metrics')
    go('sources'); assert page.locator('#source-list .library-item').count()==10
    go('home'); page.set_viewport_size({'width':390,'height':844}); assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'); page.locator('.waste-overview').screenshot(path='/tmp/eco-wheel-mobile.png')
    assert not errors,errors
    print('PASS: 4 modules, 5 categories, linked context, drag/drop and click, existing simulations, source library, mobile width; no page errors.')
    browser.close()
