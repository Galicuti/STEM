"""Browser smoke test. Run from project root: python tests/smoke.py.
Requires Python Playwright and Chromium. No network is needed except real AI.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1440, 'height': 1000}, accept_downloads=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    import sys
    sys.path.insert(0,str(ROOT))
    from build_demo import build
    page.set_content(build(),wait_until='load')
    page.wait_for_selector('#home .hero')
    assert page.locator('#material-count').inner_text() == '19'
    def go(route):
        page.locator(f'.sidebar a[href="#{route}"]').click()
        page.locator(f'#{route}').wait_for(state='visible')
    go('scan')
    page.select_option('#scan-sample', 'bottle')
    page.select_option('#scan-condition', 'clean')
    page.select_option('#scan-accept', 'yes')
    assert 'Nhóm 1' in page.locator('#scan-result').inner_text()
    page.check('#scan-confirm'); page.click('#scan-save')
    page.select_option('#scan-item', 'battery')
    assert 'chuyên biệt' in page.locator('#scan-result').inner_text()
    page.select_option('#scan-item', 'mixed')
    assert 'Không xác định thời gian chung' in page.locator('#scan-result').inner_text()
    go('materials');page.select_option('#material-select','composite')
    assert page.locator('#material-controls button').count()==5
    page.get_by_role('button',name='Nhôm',exact=True).click()
    go('decomp');page.select_option('#decomp-item','peel');page.select_option('#decomp-env','landfill')
    assert 'methane' in page.locator('#decomp-result').inner_text()
    page.click('#decomp-save')
    go('carbon');page.fill('#methane','2');assert '56 kg' in page.locator('#methane-result').inner_text()
    page.locator('details summary').click();page.fill('#ef-land','1');page.fill('#ef-alt','0.5');page.fill('#ef-source','Hệ số giả lập kiểm thử phần mềm')
    assert '2,5' in page.locator('#carbon-result').inner_text();page.click('#carbon-save')
    go('solutions');page.select_option('#compost-moisture','wet');assert 'Quá ẩm' in page.locator('#compost-result').inner_text();page.click('#compost-save')
    for step in ['Thu gom','Phân loại','Làm sạch','Nghiền','Tạo hạt','Sản phẩm mới']:
        page.locator('#factory-options').get_by_role('button',name=step,exact=True).click()
    page.click('#factory-check');assert 'Đúng trình tự' in page.locator('#factory-result').inner_text()
    go('ailab');page.click('#test-demo');assert '89%' in page.locator('#test-metrics').inner_text()
    page.click('#test-real');page.check('#test-independent');page.click('#test-add');assert '100%' in page.locator('#test-metrics').inner_text()
    go('school');page.click('#school-add');assert '80%' in page.locator('#school-metrics').inner_text()
    with page.expect_download() as dl: page.click('#school-csv')
    assert dl.value.suggested_filename.endswith('.csv')
    go('report');page.fill('#report-name','Nhóm kiểm thử');page.fill('#report-claim','Phân loại tại nguồn');page.fill('#report-evidence','Dữ liệu thử');page.fill('#report-reason','Giữ giấy sạch')
    assert '3/3' in page.locator('#cer-result').inner_text();assert 'Thực nghiệm phân hủy' in page.locator('#report-records').inner_text()
    with page.expect_download() as dl: page.click('#report-json')
    assert dl.value.suggested_filename.endswith('.json')
    go('sources');assert page.locator('#source-list .library-item').count()==10
    go('home');assert not errors,errors
    print('PASS: navigation, rules, materials, decomposition, carbon, compost, factory, AI matrix, survey, exports, report, sources; no JS runtime errors.')
    # Use temporary screenshot paths only for local visual QA.
    page.locator('#toast').evaluate('(e)=>e.classList.remove("show")')
    page.screenshot(path='/tmp/ecosort-home.png',full_page=True)
    page.set_viewport_size({'width':390,'height':844})
    page.screenshot(path='/tmp/ecosort-mobile.png',full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    print('PASS: mobile homepage has no horizontal overflow.')
    browser.close()
