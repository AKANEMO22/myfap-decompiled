with open(r'C:\Users\hachimi\Downloads\myfap_decompiled\app-redesign\dist\index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
# Extract the script tag and its content
script_match = re.search(r'(<script\b[^>]*>.*?</script>)', c, re.DOTALL)
if script_match:
    script_full = script_match.group(1)
    # Remove from original position
    c_no_script = c[:script_match.start()] + c[script_match.end():]
    # Change script tag to standard <script>
    script_standard = re.sub(r'<script\b[^>]*>', '<script>', script_full)
    # Insert right before </body>
    c_final = c_no_script.replace('</body>', script_standard + '\n</body>')
else:
    c_final = c

out_path = r'C:\Users\hachimi\Downloads\myfap_decompiled\app-redesign\dist\index_inline.html'
with open(out_path, 'w', encoding='utf-8') as f:
    f.write(c_final)

from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda msg: print('CONSOLE:', msg.type, msg.text) if msg.type == 'error' else None)
    page.goto('file:///' + out_path.replace('\\', '/'))
    page.wait_for_timeout(1000)
    root_html = page.inner_html('#root')
    print('Errors:', errors)
    print('Root HTML length:', len(root_html))
    browser.close()
