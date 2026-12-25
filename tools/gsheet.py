# python3 gsheet.py prefix cols -> prefix_sheet.jpg
import sys;from PIL import Image
f=open(sys.argv[1]+'.list').read().split();n=int(sys.argv[2]);I=[Image.open(x).convert('RGB') for x in f];w,h=I[0].size
o=Image.new('RGB',(w*n,h*-(-len(I)//n)))
for i,m in enumerate(I):o.paste(m,(i%n*w,i//n*h))
o.save(sys.argv[1]+'_sheet.jpg',quality=88)
