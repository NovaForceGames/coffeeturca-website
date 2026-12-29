"""Read-only phone QA on exact checked-out CoffeeTurca assets; no order requests."""
import argparse, functools, json, os, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

def host(folder):
    class Quiet(SimpleHTTPRequestHandler):
        def log_message(self,*args): pass
        def do_POST(self): self.send_error(405,"No order or payment requests in QA")
    server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(folder)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    return server, "http://127.0.0.1:%d/"%server.server_port

ap=argparse.ArgumentParser()
ap.add_argument("--base",required=True); ap.add_argument("--candidate",required=True); ap.add_argument("--out",default="coffee-mobile-previews")
args=ap.parse_args()
out=Path(args.out);out.mkdir(parents=True,exist_ok=True)
old,base=host(Path(args.base).resolve()); new,candidate=host(Path(args.candidate).resolve())

def dims(page,sel):
    return page.locator(sel).first.evaluate("(e)=>{let r=e.getBoundingClientRect(),s=getComputedStyle(e);return {x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom,display:s.display,fs:s.fontSize,sh:e.scrollHeight,sw:e.scrollWidth,cw:e.clientWidth}}")
def check_view(page,width,sel):
    box=dims(page,sel)
    assert box["x"]>=-1 and box["x"]+box["w"]<=width+1,(sel,width,box)
    return box
def docwidth(page,width):
    size=page.evaluate("({doc:document.documentElement.scrollWidth,body:document.body.scrollWidth,inner:innerWidth})")
    assert size["doc"]<=width+1 and size["body"]<=width+1,size

def browser_page(browser,w,h,url):
    context=browser.new_context(viewport={"width":w,"height":h},device_scale_factor=1,reduced_motion="reduce",color_scheme="light",service_workers="block",is_mobile=w<621,has_touch=w<621)
    # Every request except local static assets is blocked; checkout cannot reach either website.
    page=context.new_page()
    page.route("**/*",lambda r:r.continue_() if r.request.method=="GET" and r.request.url.startswith(url) else r.abort())
    errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url,wait_until="domcontentloaded")
    page.locator("#grid .card").first.wait_for(timeout=20000)
    page.wait_for_function("document.querySelectorAll('#grid .card').length===105")
    page.locator("#grid img").first.wait_for()
    page.wait_for_function("document.querySelector('#grid img').complete && document.querySelector('#grid img').naturalWidth>0")
    return context,page,errors

def desktop_signature(page):
    return {s:{k:round(v,1) if isinstance(v,float) else v for k,v in dims(page,s).items() if k in ("x","y","w","h","fs","display")} for s in ["header.top","#shop .shop-intro","#shop .toolbar","#grid","#grid .card","#grid .card-photo","#grid .card-top","#grid .card-actions"]}

results=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True,args=["--no-sandbox"])
    for width,height in [(320,700),(390,844),(430,932),(1280,900)]:
        before,oldpage,berr=browser_page(browser,width,height,base)
        after,page,err=browser_page(browser,width,height,candidate)
        # Badge-only follow-up: keep all 105 approved prices; reference remains hidden.
        prices=page.evaluate("PRODUCTS.filter(p=>p.id>=1&&p.id<=105).map(p=>({id:p.id,price:p.price,list:p.listPrice,verified:p.listPriceVerified,etsy:p.etsy,amazon:p.amazon}))")
        previous=oldpage.evaluate("PRODUCTS.filter(p=>p.id>=1&&p.id<=105).map(p=>({id:p.id,price:p.price,etsy:p.etsy,amazon:p.amazon}))")
        assert len(prices)==len(previous)==105
        for cur,prior in zip(prices,previous):
            assert cur['id']==prior['id'] and round(cur['price']*100)==round(prior['price']*100)
            assert round(cur['list']*100)==round(cur['price']*100)+100 and cur['verified'] is False
            assert cur['etsy']==prior['etsy'] and cur['amazon']==prior['amazon']
        assert next(p for p in prices if p['id']==17)['price']==19.95
        assert page.locator("#grid .verified-price-comparison").count()==0
        badge_active=page.evaluate("Date.now()<Date.parse('2027-01-12T05:00:00Z')")
        assert page.locator("#grid .new-price-badge").count()==(105 if badge_active else 0)
        assert not badge_active or page.locator("#grid .new-price-badge").first.inner_text()=="NEW PRICE"
        assert page.evaluate("PRODUCTS.filter(p=>p.id>105).map(p=>[p.id,p.price])")==oldpage.evaluate("PRODUCTS.filter(p=>p.id>105).map(p=>[p.id,p.price])")
        nav="nav.mnav" if width<621 else "nav.main"
        assert page.locator(nav+" a").count()==8
        old_head=dims(oldpage,"header.top"); new_head=check_view(page,width,"header.top")
        old_card=dims(oldpage,"#grid .card"); new_card=check_view(page,width,"#grid .card")
        docwidth(page,width)
        if width==1280:
            assert desktop_signature(oldpage)==desktop_signature(page),(desktop_signature(oldpage),desktop_signature(page))
            assert page.locator("#shop .grid").evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")==3
        else:
            assert new_head["h"]<=145, new_head
            # All eight menu links are visible without a swipe, each with a full 44px touch target.
            assert page.locator(nav).evaluate('e=>e.scrollWidth===e.clientWidth')
            nav_links=page.locator(nav+' a').all()
            menu_boxes=[a.bounding_box() for a in nav_links]
            assert len(menu_boxes)==8 and all(b and b['width']>=44 and b['height']>=44 and b['x']>=0 and b['x']+b['width']<=width and b['y']+b['height']<=new_head['bottom'] for b in menu_boxes),menu_boxes
            assert len(set(round(b['y']) for b in menu_boxes))==2,menu_boxes
            # Mobile menu type is more readable without expanding the header.
            typography=page.locator(nav+" a").evaluate_all("""links=>links.map(a=>{
              const s=getComputedStyle(a);return {text:a.textContent.trim(),size:parseFloat(s.fontSize),weight:parseInt(s.fontWeight,10),color:s.color,ink:getComputedStyle(document.documentElement).getPropertyValue('--ink'),width:a.clientWidth,scrollWidth:a.scrollWidth,height:a.clientHeight,scrollHeight:a.scrollHeight,lines:(()=>{const r=document.createRange();r.selectNodeContents(a);return r.getClientRects().length})()};
            })""")
            assert all(x["size"]>=(12.4 if x["text"] in ("Grind Guide","Brew Guide") else 13) and x["weight"]>=800 and x["color"]=="rgb(42, 18, 16)" and x["scrollWidth"]<=x["width"]+1 and x["scrollHeight"]<=x["height"]+1 for x in typography), typography
            if width>=390: assert all(x['lines']==1 for x in typography), typography

            assert page.locator("#toolbarToggle").get_attribute("aria-expanded")=="false"
            assert dims(page,"#toolbarToggle")["h"]>=44
            assert dims(page,nav+" a")["h"]>=44
            assert dims(page,"#grid .card .btn-add")["h"]>=44
            assert dims(page,"#grid .card .card-grind-sel")["h"]>=44
            assert dims(page,"#grid .card .card-grind-sel")["fs"]=="16px"
            assert page.locator("#grid .card .roast-emblem").first.is_visible()
            # The roast art is centered in the available right lane, not on a control.
            overlap_failures=page.locator("#grid .card:has(.has-roast)").evaluate_all("""cards=>cards.flatMap(c=>{
              const r=c.querySelector('.roast-emblem').getBoundingClientRect(),t=c.querySelector('.card-top').getBoundingClientRect();
              const controls=[...c.querySelectorAll('.card-price > span,.card-grind-sel,.card-desc,.card-actions button')].map(e=>[e.className,e.getBoundingClientRect()]);
              const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
              const bad=controls.filter(([n,b])=>overlap(r,b)).map(([n])=>n);
              return r.width>60 && Math.abs((r.top+r.bottom)/2-(t.bottom-8))<=2 && !bad.length?[]:[{name:c.querySelector('h3').textContent,bad,roast:r.toJSON(),top:t.toJSON()}];
            })""")
            assert not overlap_failures,(width,overlap_failures[:3])

            # The filter bar must remain immediately below the sticky header while browsing.
            page.evaluate("window.scrollTo(0,document.querySelector('#grid').offsetTop+450)")
            page.wait_for_timeout(200)
            head=check_view(page,width,"header.top")
            toolbar=check_view(page,width,"#toolbar")
            assert abs(toolbar["y"]-head["bottom"])<=4,(width,head,toolbar)
            page.evaluate("window.scrollTo(0,0)")
        oldpage.screenshot(path=str(out/("base-%s.png"%width)),animations="disabled")
        page.screenshot(path=str(out/("phone-%s.png"%width)),animations="disabled")
        if page.locator("#toolbarToggle").get_attribute("aria-expanded")=="false":
            page.locator("#toolbarToggle").click()
        assert page.locator("#searchInput").is_visible()
        check_view(page,width,"#searchInput")
        page.locator("#searchInput").fill("Hazelnut Cream")
        page.wait_for_function("document.querySelectorAll('#grid .card').length>0 && document.querySelectorAll('#grid .card').length<105")
        assert "Hazelnut" in page.locator("#grid .card").first.inner_text()
        page.locator("#searchInput").fill("")
        page.wait_for_function("document.querySelectorAll('#grid .card').length===105")
        if width<621: page.locator("#toolbarToggle").click()
        page.locator(nav+" a",has_text="Shop").click()
        page.locator(".qmenu.open").wait_for()
        check_view(page,width,".qmenu.open")
        assert page.locator(".qmenu.open .qm-row").count()>100
        if width==390: page.screenshot(path=str(out/"phone-390-quick-list.png"),animations="disabled")
        page.keyboard.press("Escape")
        assert not page.locator(".qmenu").is_visible()
        page.locator("#grid .card [data-detail]").first.click()
        page.locator("#modal.open").wait_for()
        check_view(page,width,"#modal.open")
        assert page.locator("#modalAdd").count()==1
        assert page.locator("#modal .grind-pills [data-grind]").count()==4
        page.locator("#modal [data-grind]").last.click()
        assert page.locator("#modal [data-grind].on").count()==1
        if width==390: page.screenshot(path=str(out/"phone-390-product.png"),animations="disabled")
        page.locator("#closeModal").click()
        page.locator(nav+" a",has_text="Gift Card").click()
        page.locator("#modal.open").wait_for()
        check_view(page,width,"#modal.open")
        assert page.locator("#modal [data-amount]").count()==5
        page.locator("#modal [data-amount='100']").click()
        assert "$100" in page.locator("#modalWebPrice").inner_text()
        assert "No shipping charge" in page.locator("#modal .modal-summary").inner_text()
        assert page.locator(".gift-card-hero").is_visible()
        if width==390: page.screenshot(path=str(out/"phone-390-gift.png"),animations="disabled")
        page.locator("#closeModal").click()
        page.locator(nav+" a",has_text="Samples").click()
        assert page.locator("#sampleCoffee option").count()==105
        check_view(page,width,"#samples .sample-card")
        assert "$5.00" in page.locator("#samples .sample-price").inner_text()
        if width==390: page.screenshot(path=str(out/"phone-390-samples.png"),animations="disabled")
        if width<621:
            for label,target in [("Grind Guide","#grind"),("Brew Guide","#brew"),("FAQ","#faq")]:
                page.locator(nav+" a",has_text=label).click()
                page.wait_for_timeout(250)
                assert page.evaluate("location.hash")==target,(label,target)
                assert page.locator(target).is_visible()
        page.locator("#coffee-motion").scroll_into_view_if_needed()
        assert page.locator("#coffee-motion video").count()==2
        for v in page.locator("#coffee-motion video").all():
            assert v.is_visible()
            box=v.bounding_box()
            assert box and box["x"]>=-1 and box["x"]+box["width"]<=width+1
        if width==390: page.screenshot(path=str(out/"phone-390-videos.png"),animations="disabled")
        # A separate regression: the actual cezve hero, not the editorial clips.
        hero=page.locator("#coffee-ritual .hero-stage")
        hero.scroll_into_view_if_needed()
        assert hero.locator(".hero-kedo video").count()==2
        assert hero.locator(".slim-cup img").count()==1
        row=hero.bounding_box()
        left,photo,right=[hero.locator(selector).first.bounding_box() for selector in (".hero-kedo:first-child",".slim-cup",".hero-kedo:last-child")]
        assert row and left and photo and right,(width,row,left,photo,right)
        assert row['x']>=-1 and row['x']+row['width']<=width+1,(width,row)
        assert min(left['width'],photo['width'],right['width'])>50,(width,left,photo,right)
        frames=[hero.locator(selector).first.bounding_box() for selector in (".hero-kedo:first-child .kedo-card",".slim-cup",".hero-kedo:last-child .kedo-card")]
        assert max(f['width'] for f in frames)-min(f['width'] for f in frames)<=1,(width,frames)
        assert max(f['height'] for f in frames)-min(f['height'] for f in frames)<=1,(width,frames)
        assert max(f['y'] for f in frames)-min(f['y'] for f in frames)<=1,(width,frames)
        assert hero.locator(".slim-cup img").evaluate("i=>getComputedStyle(i).objectFit")== "contain"
        assert all(abs(f['width']/f['height']-4/5)<0.02 for f in frames),(width,frames)
        assert left['x']+left['width']<=photo['x']+1 and photo['x']+photo['width']<=right['x']+1,(width,left,photo,right)
        assert abs(left['width']-right['width'])<=1,(width,left,right)
        for video,stem in zip(hero.locator(".hero-kedo video").all(),("cezve","demleme")):
            assert video.is_visible()
            assert video.get_attribute("poster")=="media/"+stem+".jpg"
            assert video.get_attribute("playsinline") is not None and video.get_attribute("muted") is not None
            video.locator("source").first.wait_for(state="attached")
            assert video.locator("source").first.get_attribute("src")=="media/"+stem+".mp4"
            assert video.evaluate("v=>v.muted && v.playsInline")
            # Reduced-motion mode must not autoplay, but manual playback must decode a real clip.
            video.evaluate("v=>v.play()")
            assert video.evaluate("v=>v.readyState>=2 && v.videoWidth>0 && !v.error && !v.paused")
            video.evaluate("v=>v.pause()")
        hero.screenshot(path=str(out/("hero-%s.png"%width)),animations="disabled")
        assert not err,(width,err)
        docwidth(page,width)
        results.append({"width":width,"cards":105,"oldHeader":old_head["h"],"newHeader":new_head["h"],"oldCard":old_card["h"],"newCard":new_card["h"],"desktopUnchanged":width==1280,"search":True,"quickList":True,"mobileNavLinks":8 if width<621 else None,"grinds":4,"giftValues":5,"sampleOptions":105,"videos":2,"noPageErrors":True})
        print(json.dumps(results[-1],sort_keys=True))
        before.close();after.close()
    browser.close()
old.shutdown();new.shutdown()
(out/"results.json").write_text(json.dumps(results,indent=2))
