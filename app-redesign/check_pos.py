with open(r'C:\Users\hachimi\Downloads\myfap_decompiled\app-redesign\dist\index.html', 'r', encoding='utf-8') as f:
    c = f.read()

head_idx = c.find('</head>')
script_idx = c.find('<script')
body_idx = c.find('<body>')
root_idx = c.find('id="root"')

print('head_idx:', head_idx)
print('script_idx:', script_idx)
print('body_idx:', body_idx)
print('root_idx:', root_idx)
