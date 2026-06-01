import re
import json
import glob

all_colors = {}

for f in sorted(glob.glob('/tmp/file_attachments/unnamed_file_*')):
    with open(f, 'r') as file:
        content = file.read()

        # simple extraction of tailwind config colors
        match = re.search(r'"colors":\s*({[^}]+})', content)
        if match:
            colors_str = match.group(1)
            # Make it valid JSON by ensuring quotes around keys
            colors_str = re.sub(r'(\w+):', r'"\1":', colors_str)
            colors_str = colors_str.replace('\'', '"')

            try:
                # Need to be careful with formatting, regex above might not be perfect
                # Alternative: let's just parse the whole javascript object using a simple script
                pass
            except:
                pass

print("Look at the files manually if python fails")
