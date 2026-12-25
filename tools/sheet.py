# puts pictures side by side: python3 sheet.py out.png a.png b.png ...
import sys
from PIL import Image
im=[Image.open(f).convert('RGB') for f in sys.argv[2:]];o=Image.new('RGB',(sum(i.width for i in im),max(i.height for i in im)));x=0
for i in im:o.paste(i,(x,0));x+=i.width
o.save(sys.argv[1])
