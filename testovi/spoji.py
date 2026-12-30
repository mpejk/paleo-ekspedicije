import sys
from PIL import Image
S='/tmp/paleo/shots/'
out,h,*n=sys.argv[1:];h=int(h);a=[Image.open(S+x+'.png').convert('RGB') for x in n];a=[i.resize((int(i.width*h/i.height),h)) for i in a]
W=sum(i.width for i in a);o=Image.new('RGB',(W,h));x=0
for i in a:o.paste(i,(x,0));x+=i.width
o.save(S+out+'.png');print(o.size)
