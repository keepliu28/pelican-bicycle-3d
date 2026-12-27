import os
import subprocess
import time
import urllib.request
from playwright.sync_api import sync_playwright

OUT_DIR = "/Volumes/work/antigravity/出海/pelican-bicycle-3d/qa-shots"
os.makedirs(OUT_DIR, exist_ok=True)

server = subprocess.Popen(
    ["npx", "vite", "preview", "--host", "127.0.0.1", "--port", "5191"],
    cwd="/Volumes/work/antigravity/出海/pelican-bicycle-3d",
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
)

try:
    # 等待服务器就绪
    for _ in range(40):
        try:
            urllib.request.urlopen("http://127.0.0.1:5191", timeout=0.5)
            break
        except Exception:
            time.sleep(0.25)

    console_errors = []
    with sync_playwright() as p:
        # 使用系统 Chrome 启用真实 GPU/Metal WebGL 渲染
        browser = p.chromium.launch(
            executable_path="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            headless=True,
            args=[
                "--use-gl=angle",
                "--use-angle=metal",
                "--enable-webgl",
                "--ignore-gpu-blocklist",
                "--no-sandbox",
            ],
        )
        page = browser.new_page(viewport={"width": 1280, "height": 800}, device_scale_factor=1)
        page.on("pageerror", lambda err: console_errors.append(f"PAGEERROR: {err}"))
        page.on(
            "console",
            lambda msg: console_errors.append(f"CONSOLE[{msg.type}]: {msg.text}")
            if msg.type == "error"
            else None,
        )

        page.goto("http://127.0.0.1:5191", wait_until="networkidle")
        page.wait_for_function("() => Boolean(window.__PELICAN_STUDIO__)", timeout=20000)
        page.wait_for_timeout(800)

        # 暂停在木栈道黄金段以便精准多角度检查
        page.evaluate("() => { window.__PELICAN_STUDIO__.setPaused(true); window.__PELICAN_STUDIO__.setDistance(2.4); }")
        page.wait_for_timeout(250)

        shots = [
            ("01-follow-golden.png", "() => { window.__PELICAN_STUDIO__.setUiHidden(false); window.__PELICAN_STUDIO__.setMood('golden'); window.__PELICAN_STUDIO__.setCamera('follow'); }"),
            ("02-overview-golden.png", "() => { window.__PELICAN_STUDIO__.setUiHidden(true); window.__PELICAN_STUDIO__.setMood('golden'); window.__PELICAN_STUDIO__.setCamera('overview'); }"),
            ("03-portrait-golden.png", "() => { window.__PELICAN_STUDIO__.setUiHidden(true); window.__PELICAN_STUDIO__.setMood('golden'); window.__PELICAN_STUDIO__.setCamera('portrait'); }"),
            ("04-drivetrain-golden.png", "() => { window.__PELICAN_STUDIO__.setUiHidden(true); window.__PELICAN_STUDIO__.setMood('golden'); window.__PELICAN_STUDIO__.setCamera('drivetrain'); }"),
            ("05-twilight-follow.png", "() => { window.__PELICAN_STUDIO__.setUiHidden(true); window.__PELICAN_STUDIO__.setMood('twilight'); window.__PELICAN_STUDIO__.setCamera('follow'); }"),
            ("06-morning-overview.png", "() => { window.__PELICAN_STUDIO__.setUiHidden(true); window.__PELICAN_STUDIO__.setMood('morning'); window.__PELICAN_STUDIO__.setCamera('overview'); }"),
            ("07-boardwalk-bell.png", "() => { window.__PELICAN_STUDIO__.setUiHidden(true); window.__PELICAN_STUDIO__.setMood('golden'); window.__PELICAN_STUDIO__.setDistance(1.6); window.__PELICAN_STUDIO__.triggerBell(); window.__PELICAN_STUDIO__.stepFrames(18); window.__PELICAN_STUDIO__.setCamera('follow'); }"),
        ]

        for filename, js in shots:
            page.evaluate(js)
            page.wait_for_timeout(220)
            out_path = os.path.join(OUT_DIR, filename)
            page.screenshot(path=out_path)
            print(f"CAPTURED: {out_path}")

        browser.close()

    if console_errors:
        print("ERRORS FOUND:")
        for e in console_errors:
            print(" ", e)
    else:
        print("ZERO CONSOLE/WEBGL ERRORS")
finally:
    server.terminate()
    try:
        server.wait(timeout=3)
    except Exception:
        server.kill()
