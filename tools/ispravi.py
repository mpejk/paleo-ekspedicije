"""Zamjene u tekstovima: python3 ispravi.py zamjene.json   ({"datoteka":[["staro","novo"],…]}); svaka se mora naći točno jednom."""
import json,sys
Z=json.load(open(sys.argv[1]));lose=0
for p,L in Z.items():
    s=open(p).read()
    for a,b in L:
        n=s.count(a)
        if n!=1:lose+=1;i=s.find(a[:22]);print('NIJE',p,n,'|',a[:80],'| blizu:',s[max(0,i-60):i+220] if i>=0 else '-');continue
        s=s.replace(a,b)
    open(p,'w').write(s)
print('neuspjelih:',lose)
