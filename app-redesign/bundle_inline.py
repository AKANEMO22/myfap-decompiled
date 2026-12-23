import os

dist_dir = r'C:\Users\hachimi\Downloads\myfap_decompiled\app-redesign\dist'

# Read CSS
css_files = [f for f in os.listdir(os.path.join(dist_dir, 'assets')) if f.endswith('.css')]
css_content = ''
for cf in css_files:
    with open(os.path.join(dist_dir, 'assets', cf), 'r', encoding='utf-8') as f:
        css_content += f.read() + '\n'

# Read JS
js_files = [f for f in os.listdir(os.path.join(dist_dir, 'assets')) if f.startswith('index-') and f.endswith('.js') and 'legacy' not in f]
js_content = ''
if js_files:
    with open(os.path.join(dist_dir, 'assets', js_files[0]), 'r', encoding='utf-8') as f:
        js_content = f.read()

inline_html = '<!doctype html>\n<html lang="vi">\n<head>\n'
inline_html += '<meta charset="UTF-8" />\n'
inline_html += '<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />\n'
inline_html += '<title>myFAP - FPT University</title>\n'
inline_html += '<style>\n' + css_content + '\n</style>\n'
inline_html += '</head>\n<body>\n'
inline_html += '<div id="root"></div>\n'
inline_html += '<script type="text/javascript">\n' + js_content + '\n</script>\n'
inline_html += '</body>\n</html>'

out_path = os.path.join(dist_dir, 'index_inline.html')
with open(out_path, 'w', encoding='utf-8') as f:
    f.write(inline_html)

print('Generated index_inline.html successfully! Size:', os.path.getsize(out_path))
