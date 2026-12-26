# writes the hotel tile map, data/hotel.txt, from room rectangles, so the plan can be changed in one place
W,H=38,50;m=[[',']*W for _ in range(H)]
rooms=[('Lobby',3,12,14,11),('Bar',3,3,9,8),('Kitchen',13,3,7,8),('Ballroom',21,3,14,15),('Service hall',18,19,17,4),
('Room 201',3,29,10,8),('Room 202',14,29,7,10),('Suite',22,29,13,10),('Landing',3,38,10,9),('Corridor',14,40,21,4)]
for _,x,y,w,h in rooms:
    for j in range(y-1,y+h+1):
        for i in range(x-1,x+w+1):m[j][i]='#'
for j in range(12,18):
    for i in range(18,20):m[j][i]='#'
for _,x,y,w,h in rooms:
    for j in range(y,y+h):
        for i in range(x,x+w):m[j][i]='.'
def put(c,x,y,w=1,h=1,on='#'):
    for j in range(y,y+h):
        for i in range(x,x+w):assert m[j][i] in on,(c,i,j,m[j][i]);m[j][i]=c
for c,x,y,w,h in[('a',6,11,2,1),('b',12,6,1,2),('c',20,6,1,2),('d',30,18,2,1),('e',17,20,1,2),('f',6,37,2,1),('g',13,33,1,2),('h',21,33,1,2),('i',17,39,2,1),('j',28,39,2,1),('k',13,41,1,2)]:put(c,x,y,w,h)
for x,y in[(5,2),(2,6),(16,2),(25,2),(35,6),(35,11),(2,15),(6,23),(14,23),(23,23),(8,28),(2,33),(17,28),(26,28),(35,33),(2,42),(6,47),(19,44),(27,44)]:put('W',x,y)
for c,x,y in[('3',8,2),('4',14,2),('Q',18,2),('H',22,2),('5',30,2),('1',2,19),('2',9,23),('R',11,23),('F',28,23),('X',35,15),('X',35,36),('A',35,22),('U',4,28),('D',19,28),('6',30,28),('G',32,28)]:put(c,x,y)
for x,y,w,h in[(4,4,2,4),(15,6,3,2),(25,7,6,5),(8,16,4,2),(8,31,3,2),(16,31,3,1),(16,32,2,1),(26,32,4,1),(27,33,2,1)]:put('o',x,y,w,h,'.')
for x,y in[(13,12),(32,19),(9,45),(32,42)]:put('s',x,y,3,2,'.')
put('P',5,20,on='.')
import os;open(os.path.dirname(os.path.abspath(__file__))+'/../data/hotel.txt','w').write('\n'.join(''.join(r) for r in m))
