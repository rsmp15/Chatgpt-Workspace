from pathlib import Path
from playwright.sync_api import sync_playwright
import json, tempfile
dir=Path(__file__).parent
v8=dir.parent.parent/'projects'/'Kite-The-City-That-Forgot-Tomorrow-Episode08'/'v8_master'
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(viewport={'width':1100,'height':850},accept_downloads=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto((dir/'shot-review.html').as_uri())
    assert page.locator('#shot').is_disabled()
    page.locator('#videoFile').set_input_files(v8/'Episode08-V8-COMPACT.mp4')
    page.wait_for_function('Number.isFinite(document.querySelector("video").duration)')
    page.locator('#shotsFile').set_input_files(v8/'shots.json')
    page.wait_for_function('!document.querySelector("#shot").disabled')
    assert page.locator('#shot option').count()==60
    page.locator('#next').click()
    assert page.locator('#shot').input_value()=='1'
    page.locator('#middle').click()
    page.wait_for_function('document.querySelector("video").currentTime>0')
    for key in ['limbs','travel','camera','cut']:page.locator('#'+key).check()
    assert '1 / 60' in page.locator('#status').inner_text()
    page.locator('#prev').click()
    assert not page.locator('#limbs').is_checked()
    page.locator('#next').click()
    assert page.locator('#limbs').is_checked()
    with tempfile.TemporaryDirectory() as td:
        with page.expect_download() as dl:page.locator('#export').click()
        out=Path(td)/'synthetic-receipt.json';dl.value.save_as(out)
        data=json.loads(out.read_text())
        assert data['reviewed']==1 and data['complete'] is False
    page.set_viewport_size({'width':375,'height':780})
    assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
    assert not errors,errors
    browser.close()
print('PASS: actual V8 MP4 and 60-shot timeline load, navigation, review state, partial receipt, narrow layout; no console errors. Synthetic review only.')
