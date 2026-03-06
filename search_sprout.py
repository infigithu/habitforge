import re
path = r"h:\\habitforge\\node_modules\\react-icons\\fi\\index.mjs"
with open(path, 'r', encoding='utf-8') as f:
    for i, line in enumerate(f,1):
        if 'Spr' in line:
            print(i, line.strip())
