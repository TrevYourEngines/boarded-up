# Blueprints for Night shift's floors, on the game's own tile grid. Checked here, drawn by page.py.
# room: name, rects, corner cut, circle(cx,cy,r). doors: two-tile gaps. b: blocks (o shoot over, O solid)
def R(n,*rects,cut=0,circ=None):return dict(n=n,rects=rects,cut=cut,circ=circ)
P={}
P['Lobby']=dict(new=0,was=0,rooms=[R('Front hall',(4,3,9,4)),R('Lobby',(3,8,12,7),(5,15,7,3))],
 doors=[((5,7),(6,7)),((10,7),(11,7))],b=[('o',6,10,5,2)],wins=[(13,4),(2,12),(15,10),(8,18)],exit=(7,2),P=(8,16),loop=[0,1],shape='A small T',gain='Few zombies, so little room: every window is close.')
P['Laundry']=dict(new=0,was=1,rooms=[R('Folding',(3,3,11,5)),R('Dryers',(15,3,6,9)),R('Drying',(15,13,5,3)),R('Wash room',(3,9,6,14),(3,17,17,6)),R('Linen',(10,10,4,5))],
 doors=[((4,8),(5,8)),((14,5),(14,6)),((17,12),(18,12)),((17,16),(18,16)),((9,12),(9,13)),((14,13),(14,14))],b=[('o',6,5,4,1),('o',17,5,2,4),('o',5,13,2,3),('o',10,19,5,2)],wins=[(2,6),(21,6),(2,12),(2,20),(20,20),(12,23)],exit=(8,2),P=(6,20),loop=[0,1,2,3],shape='An L around a linen closet',gain='The closet is a tight shortcut through the middle of the loop.')
P['Boiler room']=dict(new=0,was=2,rooms=[R('Boiler hall',(7,3,9,20),(3,9,17,8)),R('Coal store',(17,3,5,5)),R('Ash pit',(3,18,3,5))],
 doors=[((16,5),(16,6)),((18,8),(19,8)),((4,17),(5,17)),((6,20),(6,21))],b=[('O',6,11,4,4),('O',13,11,4,4)],wins=[(6,5),(2,12),(20,13),(16,20),(11,23),(22,5)],exit=(10,2),P=(11,20),loop='hall',shape='A cross with two corner rooms',gain='You circle the boilers in the open, or cut a corner through the coal store or ash pit.')
P['Wine cellar']=dict(new=0,was=3,rooms=[R('Racks',(3,3,13,9)),R('Tasting room',(17,3,9,9),cut=2),R('Barrel vault',(3,13,23,5)),R('Smugglers\' passage',(5,19,16,2))],
 doors=[((16,7),(16,8)),((20,12),(21,12)),((4,12),(5,12)),((6,18),(7,18)),((18,18),(19,18))],b=[('O',6,4,2,6),('O',11,4,2,6),('o',20,6,3,2),('O',9,15,3,1),('O',15,15,3,1)],wins=[(2,8),(8,2),(2,15),(26,15),(26,7),(12,21)],exit=(20,2),P=(5,16),loop=[0,1,2],shape='Racks, a long vault and a hidden passage',gain='The passage behind the vault is two tiles wide: a great escape until something is in it.')
P['Tunnels']=dict(new=0,was=4,rooms=[R('North tunnel',(3,3,15,3)),R('West tunnel',(3,7,3,15)),R('Cistern',circ=(12,12,5.4)),R('East tunnel',(19,3,3,15)),R('South tunnel',(7,19,20,3)),R('Pump room',(23,10,4,8))],
 doors=[((3,6),(4,6)),((11,6),(12,6)),((18,4),(18,5)),((6,12),(6,13)),((18,12),(18,13)),((12,18),(13,18)),((6,19),(6,20)),((19,18),(20,18)),((22,12),(22,13)),((24,18),(25,18))],b=[('o',11,11,3,3)],wins=[(2,4),(2,14),(15,22),(22,6),(27,13),(27,20)],exit=(8,2),P=(10,20),loop=[0,3,4,1],shape='A round cistern in a web of tunnels',gain='Ten doorways, so there is always another way out, and another way in.')
P['Kitchen']=dict(new=1,rooms=[R('Hot line',(3,3,14,5)),R('Cold store',(18,3,6,5)),R('Prep',(9,9,15,6)),R('Dish pit',(3,9,5,12)),R('Loading dock',(9,16,10,5))],
 doors=[((4,8),(5,8)),((17,5),(17,6)),((20,8),(21,8)),((8,11),(8,12)),((15,15),(16,15)),((8,18),(8,19))],b=[('o',6,5,8,1),('o',12,11,3,2),('o',18,11,3,2),('O',12,18,3,1)],wins=[(2,5),(24,5),(2,15),(24,12),(19,18),(13,21)],exit=(9,2),P=(11,20),loop=[0,1,2,3],shape='Five rooms, stepped down the page',gain='Low counters let you shoot across a room before zombies can walk around them.')
P['Staff quarters']=dict(new=1,rooms=[R('Bunks',(3,3,5,4)),R('Lockers',(9,3,6,4)),R('Corridor',(3,8,12,3),(12,8,3,11),(12,16,14,3)),R('Mess hall',(16,5,10,10)),R('Washroom',(3,12,8,7))],
 doors=[((4,7),(5,7)),((8,4),(8,5)),((12,7),(13,7)),((15,11),(15,12)),((22,15),(23,15)),((4,11),(5,11)),((11,16),(11,17))],b=[('O',5,5,1,1),('o',19,8,4,1),('o',19,11,4,1),('O',5,15,3,1)],wins=[(2,5),(2,9),(2,15),(26,10),(20,4),(26,17),(18,19)],exit=(10,2),P=(13,17),loop=[2,3],shape='A crooked corridor with rooms off it',gain='The tightest floor. You see down one stretch of corridor at a time.')
P['Bowling alley']=dict(new=1,rooms=[R('Lanes',(3,4,11,19)),R('Service aisle',(15,4,4,8)),R('Shoe desk',(20,5,7,7)),R('Lounge',(15,13,12,8))],
 doors=[((14,6),(14,7)),((19,8),(19,9)),((16,12),(17,12)),((22,12),(23,12)),((14,18),(14,19),(14,20))],b=[('o',6,7,1,11),('o',10,7,1,11),('o',22,8,3,1),('o',19,13,2,1),('o',19,16,4,2)],wins=[(4,3),(8,3),(12,3),(6,23),(27,8),(27,17),(20,21)],exit=(15,3),P=(8,20),loop=[0,1,3],shape='Three lanes, an aisle beside them and a lounge',gain='The lanes run straight up a phone screen, and zombies come at you through the pins.')
P['Drained pool']=dict(new=1,rooms=[R('Pool hall',(3,3,18,19),cut=5),R('Sauna',(22,7,6,5)),R('Steam room',(22,13,6,5))],
 doors=[((21,9),(21,10)),((21,14),(21,15)),((24,12),(25,12))],b=[('o',8,9,8,7)],wins=[(2,10),(2,15),(28,9),(28,15),(8,22),(14,22)],exit=(10,2),P=(11,19),loop='pool',shape='An eight-sided hall with two hot rooms',gain='You can shoot across the empty pool but not walk over it. It is the best floor for running circles.')
P['Sunken ballroom']=dict(new=1,rooms=[R('Dance floor',circ=(13,11,8.7)),R('Backstage',(23,6,4,11)),R('Bar',(8,21,11,4))],
 doors=[((22,8),(22,9)),((22,13),(22,14)),((10,20),(11,20)),((15,20),(16,20))],b=[('o',12,10,3,3),('o',11,22,5,1),('o',8,6,2,2),('o',17,6,2,2),('o',8,15,2,2),('o',17,15,2,2)],wins=[(4,11),(27,11),(7,22),(19,22),(25,5),(25,17)],exit=(12,2),P=(13,17),loop='ring',shape='A round room with a bar and a backstage',gain='A ring around a fallen chandelier, with tables along the dance floor to put between you and the boss.')
# Cut-down floors for the first seven rounds, when there are few zombies. Small: Lobby, Laundry, Kitchen. Medium: the other four. The full ones above come later.
P['Laundry s']=dict(new=0,rooms=[R('Folding',(3,3,10,4)),R('Wash room',(3,8,5,5),(3,13,13,4)),R('Linen',(9,8,4,4))],
 doors=[((4,7),(5,7)),((9,7),(10,7)),((8,9),(8,10)),((10,12),(11,12))],b=[('o',3,3,4,1),('o',9,15,5,2)],wins=[(13,5),(2,10),(16,14),(6,17)],exit=(9,2),P=(5,14),loop=[0,1,2],shape='An L',gain='')
P['Kitchen s']=dict(new=0,rooms=[R('Hot line',(3,3,12,4)),R('Prep',(8,8,10,6)),R('Dish pit',(3,8,4,9))],
 doors=[((4,7),(5,7)),((12,7),(13,7)),((7,11),(7,12))],b=[('o',9,3,6,1),('o',11,10,3,2)],wins=[(15,5),(2,10),(18,11),(13,14),(5,17)],exit=(4,2),P=(5,14),loop=[0,1,2],shape='Three steps',gain='')
P['Staff quarters m']=dict(new=0,rooms=[R('Bunks',(3,3,5,4)),R('Lockers',(9,3,5,4)),R('Corridor',(3,8,11,3),(11,11,3,7)),R('Mess hall',(15,6,8,9)),R('Washroom',(3,12,7,6))],
 doors=[((4,7),(5,7)),((8,4),(8,5)),((11,7),(12,7)),((14,8),(14,9)),((14,12),(14,13)),((4,11),(5,11)),((10,15),(10,16))],b=[('O',5,4,1,1),('o',17,8,4,1),('o',17,11,4,1),('O',5,14,3,1)],wins=[(2,5),(2,9),(8,18),(23,10),(18,5)],exit=(10,2),P=(12,15),loop=[2,3],shape='A bent corridor',gain='')
P['Boiler room m']=dict(new=0,rooms=[R('Boiler hall',(7,3,8,17),(3,8,17,7)),R('Coal store',(16,3,4,4)),R('Ash pit',(3,16,3,4))],
 doors=[((15,4),(15,5)),((17,7),(18,7)),((4,15),(5,15)),((6,17),(6,18))],b=[('O',9,9,4,4)],wins=[(6,5),(2,11),(20,11),(10,20),(20,4)],exit=(9,2),P=(10,17),loop='hall',shape='A cross round one boiler',gain='')
P['Wine cellar m']=dict(new=0,rooms=[R('Racks',(3,3,11,8)),R('Tasting room',(15,3,7,8),cut=2),R('Barrel vault',(3,12,19,4)),R('Smugglers\' passage',(5,17,12,2))],
 doors=[((14,6),(14,7)),((18,11),(19,11)),((4,11),(5,11)),((6,16),(7,16)),((14,16),(15,16))],b=[('O',5,4,2,5),('O',10,4,2,5),('o',17,6,3,2),('O',8,13,3,1),('O',14,13,3,1)],wins=[(2,7),(7,2),(2,14),(22,14),(22,6),(10,19)],exit=(17,2),P=(5,14),loop=[0,1,2],shape='Racks and a vault',gain='')
P['Bowling alley m']=dict(new=0,rooms=[R('Lanes',(3,4,7,14)),R('Service aisle',(11,4,4,6)),R('Shoe desk',(16,4,6,6)),R('Lounge',(11,11,11,7))],
 doors=[((10,5),(10,6)),((15,6),(15,7)),((12,10),(13,10)),((18,10),(19,10)),((10,14),(10,15),(10,16))],b=[('o',6,7,1,8),('o',18,7,2,1),('o',15,13,4,2)],wins=[(4,3),(8,3),(4,18),(22,8),(22,14),(16,18)],exit=(11,3),P=(6,16),loop=[0,1,3],shape='Two lanes and a lounge',gain='')
# From the second night on, two more tables stand against the walls, so the way round the edge is shut and you weave through the middle.
P['Sunken ballroom late']=dict(P['Sunken ballroom'],b=P['Sunken ballroom']['b']+[('o',5,8,2,2),('o',20,10,2,2)])
# The woods, floors 11 to 15. Rooms are clearings, walls are fences with trees behind them. They start further in, so there is forest to see on every side.
P['Storm pipe']=dict(new=0,rooms=[R('Pipe mouth',(5,5,10,5)),R('Creek bed',(5,11,13,7))],
 doors=[((6,10),(7,10)),((12,10),(13,10))],b=[('O',10,13,2,2),('o',14,6,1,2)],wins=[(4,7),(15,8),(4,14),(18,13),(9,18)],exit=(9,4),P=(7,16),loop=[0,1],shape='',gain='')
P['Campsite']=dict(new=0,rooms=[R('Tents',(5,5,12,7)),R('Fire ring',(6,13,11,8)),R('Footpath',(18,6,4,14))],
 doors=[((17,8),(17,9)),((17,16),(17,17)),((8,12),(9,12)),((13,12),(14,12))],b=[('o',6,7,3,2),('o',12,7,3,2),('o',11,16,2,2),('o',8,19,3,1),('O',19,12,2,1)],wins=[(4,10),(5,17),(22,9),(22,17),(14,21),(15,4)],exit=(9,4),P=(14,19),loop=[0,1,2],shape='',gain='')
P['Ranger station']=dict(new=0,rooms=[R('Front yard',(5,5,17,3)),R('Cabin',(9,9,8,6)),R('West trail',(5,9,3,11)),R('Truck stop',(18,9,4,11)),R('Back yard',(9,16,8,4))],
 doors=[((5,8),(6,8)),((12,8),(13,8)),((19,8),(20,8)),((8,11),(8,12)),((17,10),(17,11)),((12,15),(13,15)),((8,17),(8,18)),((17,17),(17,18))],b=[('O',18,12,2,4),('o',10,10,1,1),('o',14,13,2,1),('o',10,18,3,1)],wins=[(4,6),(22,6),(4,14),(22,14),(15,20),(6,20)],exit=(9,4),P=(15,17),loop=[0,2,4,3],shape='',gain='')
P['Deer trail']=dict(new=0,rooms=[R('Meadow',(5,5,14,9)),R('Creek',(20,5,6,18)),R('Picnic ground',(5,15,14,8)),R('Lookout',(5,24,21,4))],
 doors=[((19,7),(19,8)),((7,14),(8,14)),((15,14),(16,14)),((19,17),(19,18)),((9,23),(10,23)),((22,23),(23,23))],b=[('O',8,8,2,2),('O',14,7,2,2),('O',22,10,2,2),('o',8,18,3,2),('o',13,18,3,2),('o',21,18,3,1),('o',13,25,4,1)],wins=[(4,8),(4,18),(4,25),(26,8),(26,15),(26,26),(18,28),(15,4)],exit=(8,4),P=(18,26),loop=[0,1,3,2],shape='',gain='')
P['The hollow']=dict(new=0,rooms=[R('Hollow',circ=(16,15,8.7)),R('Den',(26,10,4,10))],
 doors=[((25,12),(25,13)),((25,17),(25,18))],b=[('O',11,11,2,2),('O',19,17,2,2)],wins=[(7,13),(7,17),(13,24),(19,24),(30,12),(30,18)],exit=(15,6),P=(16,21),loop='ring',shape='',gain='')
WOODS=['Storm pipe','Campsite','Ranger station','Deer trail','The hollow']
# The train, floors 16 to 20. push: carriages are cleared in order, bottom to top. Each one but the last owns the gangway below it.
P['Last carriage']=dict(push=1,rooms=[R('Baggage car',(5,18,9,10)),R('Coach',(5,5,9,10),(8,15,3,2))],
 doors=[((8,17),(9,17),(10,17))],b=[('o',5,19,2,2),('o',12,22,2,2),('o',5,25,2,1),('o',5,6,2,2),('o',12,6,2,2),('o',5,11,2,2),('o',12,11,2,2)],wins=[(4,18),(4,23),(14,20),(14,26),(4,9),(4,14),(14,9),(14,14)],exit=(8,4),P=(9,25),loop=[],shape='',gain='')
P['Coach class']=dict(push=1,rooms=[R('Rear coach',(5,31,9,10)),R('Middle coach',(5,18,9,10),(8,28,3,2)),R('Front coach',(5,5,9,10),(8,15,3,2))],
 doors=[((8,30),(9,30),(10,30)),((8,17),(9,17),(10,17))],b=[('o',5,32,2,2),('o',12,32,2,2),('o',5,37,2,2),('o',12,37,2,2),('o',5,19,2,2),('o',12,19,2,2),('o',5,24,2,2),('o',12,24,2,2),('o',5,6,2,2),('o',12,6,2,2),('o',5,11,2,2),('o',12,11,2,2)],wins=[(4,35),(4,40),(14,35),(14,40),(4,22),(4,27),(14,22),(14,27),(4,9),(4,14),(14,9),(14,14)],exit=(8,4),P=(9,38),loop=[],shape='',gain='')
P['Dining car']=dict(push=1,rooms=[R('Bar',(5,31,9,10)),R('Dining room',(5,18,9,10),(8,28,3,2)),R('Galley',(5,5,9,10),(8,15,3,2))],
 doors=[((8,30),(9,30),(10,30)),((8,17),(9,17),(10,17))],b=[('o',5,33,2,5),('o',12,33,2,1),('o',12,37,2,1),('o',5,19,2,1),('o',12,19,2,1),('o',5,23,2,1),('o',12,23,2,1),('o',5,26,2,1),('o',5,7,2,2),('o',12,6,2,2),('o',12,11,2,2)],wins=[(4,31),(4,39),(14,35),(14,39),(4,21),(14,21),(4,25),(14,26),(4,5),(4,11),(14,9),(14,14)],exit=(8,4),P=(9,38),loop=[],shape='',gain='')
P['Sleeper']=dict(push=1,rooms=[R('Sleeper 1',(5,40,9,9)),R('Sleeper 2',(5,28,9,9),(8,37,3,2)),R('Sleeper 3',(5,16,9,9),(8,25,3,2)),R('First class',(5,5,9,8),(8,13,3,2))],
 doors=[((8,39),(9,39),(10,39)),((8,27),(9,27),(10,27)),((8,15),(9,15),(10,15))],b=[('O',5,42,3,1),('O',11,42,3,1),('O',5,46,3,1),('O',11,46,3,1),('O',5,30,3,1),('O',11,30,3,1),('O',5,34,3,1),('O',11,34,3,1),('O',5,18,3,1),('O',11,18,3,1),('O',5,22,3,1),('O',11,22,3,1),('O',5,7,3,1),('O',11,7,3,1),('O',5,11,3,1),('O',11,11,3,1)],wins=[(4,40),(4,44),(4,48),(14,40),(14,44),(14,48),(4,28),(4,32),(4,36),(14,28),(14,32),(14,36),(4,16),(4,20),(4,24),(14,16),(14,20),(14,24),(4,5),(14,5),(4,9),(14,9)],exit=(8,4),P=(9,46),loop=[],shape='',gain='')
P['The switchyard']=dict(push=1,rooms=[R('The switchyard',(5,5,14,15))],
 doors=[],b=[('O',9,13,2,2),('O',14,8,2,2),('o',9,7,1,1),('o',15,16,1,1)],wins=[(4,8),(19,8),(4,13),(19,13),(4,18),(19,18)],exit=(8,4),P=(9,17),loop=[],shape='',gain='')
TRAIN=['Last carriage','Coach class','Dining car','Sleeper','The switchyard']
# The tower, floors 21 to 25. Panes of glass are 'o' blocks here: you can shoot over them, and tower2.js takes them away when they break.
P['Front lobby']=dict(rooms=[R('Reception',(3,3,12,6)),R('Security desk',(3,10,12,6))],
 doors=[((4,9),(5,9)),((12,9),(13,9))],b=[('o',7,12,4,1),('o',3,5,2,1),('o',14,3,1,1),('o',7,6,5,1)],wins=[(2,7),(15,6),(2,13),(15,13),(9,16)],exit=(7,2),P=(9,14),loop=[0,1],shape='',gain='')
P['Open office']=dict(rooms=[R('Cubicles',(3,3,14,11)),R('Break room',(3,15,7,5)),R('Copy room',(11,15,6,5))],
 doors=[((4,14),(5,14)),((14,14),(15,14)),((10,17),(10,18))],b=[('o',4,6,3,1),('o',4,10,3,1),('o',13,6,3,1),('o',13,10,3,1),('o',4,18,3,1),('o',9,5,1,3),('o',9,9,1,3)],wins=[(2,5),(17,5),(2,12),(17,12),(2,17),(17,17),(8,20)],exit=(8,2),P=(13,17),loop=[0,1,2],shape='',gain='')
P['Glass offices']=dict(rooms=[R('West offices',(3,3,5,16)),R('Hall',(9,3,4,16)),R('East offices',(14,3,5,16))],
 doors=[((8,5),(8,6)),((8,15),(8,16)),((13,5),(13,6)),((13,15),(13,16)),((8,10),(8,11)),((13,10),(13,11))],b=[('o',3,4,2,1),('o',17,4,2,1),('o',3,17,3,1),('o',16,17,3,1),('o',10,18,1,1),('o',3,8,3,1),('o',3,13,3,1),('o',16,8,3,1),('o',16,13,3,1)],wins=[(2,6),(2,10),(2,15),(19,6),(19,10),(19,15),(11,19)],exit=(9,2),P=(10,16),loop=[0,1,2],shape='',gain='')
P['Server floor']=dict(rooms=[R('Server hall',(3,3,21,9)),R('Cooling plant',(3,13,9,8)),R('Control room',(13,13,11,8))],
 doors=[((4,12),(5,12)),((20,12),(21,12)),((12,16),(12,17))],b=[('O',5,5,2,4),('O',10,5,2,4),('O',15,5,2,4),('O',20,5,2,4),('o',15,18,4,1),('O',5,16,3,2),('o',15,15,5,1)],wins=[(2,4),(24,4),(2,10),(24,10),(2,18),(24,16),(9,21),(17,21)],exit=(8,2),P=(21,18),loop=[0,1,2],shape='',gain='')
P['The roof']=dict(rooms=[R('The roof',(4,4,17,16))],
 doors=[],b=[('O',7,8,3,2),('O',15,8,3,2),('O',7,15,3,2),('O',15,15,3,2),('o',11,11,3,1)],wins=[(3,6),(21,6),(3,17),(21,17),(3,12),(21,12)],exit=(11,3),P=(12,17),loop=[],shape='',gain='',push=1)
TOWER=['Front lobby','Open office','Glass offices','Server floor','The roof']
# The labs, floors 26 to 30, under the hotel. Every doorway is three tiles wide. Test tubes are 'O' blocks here: src/303-play-labs.js opens them.
P['Decontamination']=dict(rooms=[R('Airlock',(3,3,11,5)),R('Showers',(3,9,7,8)),R('Changing room',(11,9,6,8))],
 doors=[((4,8),(5,8),(6,8)),((11,8),(12,8),(13,8)),((10,12),(10,13),(10,14))],b=[('o',5,12,1,3),('O',13,12,2,1)],wins=[(2,5),(14,5),(2,14),(17,13),(6,17)],exit=(7,2),P=(8,15),loop=[0,1,2],shape='',gain='')
P['Tube hall']=dict(rooms=[R('Tube hall',(3,3,17,11)),R('Observation',(3,15,8,6)),R('Pump room',(12,15,8,6))],
 doors=[((5,14),(6,14),(7,14)),((15,14),(16,14),(17,14)),((11,17),(11,18),(11,19))],b=[('O',5,5,2,1),('O',10,6,2,1),('O',15,5,2,1),('O',5,10,2,1),('O',10,10,2,1),('O',15,10,2,1),('o',5,18,3,1),('O',15,18,2,2)],wins=[(2,4),(20,4),(2,12),(20,12),(2,18),(20,17),(8,21)],exit=(10,2),P=(9,19),loop=[0,1,2],shape='',gain='')
P['Cold storage']=dict(rooms=[R('Forty drawers',(3,3,9,12)),R('Records',(13,3,8,6)),R('Ward',(13,10,8,9)),R('Operating room',(3,16,9,6))],
 doors=[((12,5),(12,6),(12,7)),((15,9),(16,9),(17,9)),((12,11),(12,12),(12,13)),((6,15),(7,15),(8,15)),((12,16),(12,17),(12,18))],b=[('O',5,6,5,1),('O',5,10,5,1),('o',6,18,3,1),('o',16,13,2,3),('o',16,5,3,1)],wins=[(2,4),(21,5),(21,14),(2,12),(2,19),(9,22),(17,19)],exit=(6,2),P=(9,20),loop=[0,1,2,3],shape='',gain='')
P['Containment']=dict(rooms=[R('Ring corridor',(3,3,21,3),(3,6,3,14),(21,6,3,14),(3,20,21,3)),R('Cell block A',(7,7,13,5)),R('Cell block B',(7,13,13,6))],
 doors=[((9,6),(10,6),(11,6)),((15,6),(16,6),(17,6)),((20,8),(20,9),(20,10)),((6,8),(6,9),(6,10)),((6,15),(6,16),(6,17)),((20,15),(20,16),(20,17)),((12,19),(13,19),(14,19)),((12,12),(13,12),(14,12))],b=[('O',9,9,2,1),('O',16,9,2,1),('O',9,15,2,1),('O',16,15,2,1),('o',12,16,3,1)],wins=[(2,8),(24,8),(2,17),(24,17),(8,23),(18,23),(4,2),(22,2)],exit=(12,2),P=(13,21),loop=[0,1,2],shape='',gain='')
P['Test chamber']=dict(rooms=[R('Test chamber',circ=(13,12,8.7)),R('Broadcast room',(23,8,5,9))],
 doors=[((22,9),(22,10),(22,11)),((22,13),(22,14),(22,15))],b=[('O',8,8,2,2),('O',17,8,2,2),('O',8,15,2,2),('O',17,15,2,2),('o',12,12,2,1),('o',25,12,2,1)],wins=[(4,10),(4,14),(11,21),(15,21),(28,9),(28,15)],exit=(12,3),P=(13,18),loop='ring',shape='',gain='')
LABS=['Decontamination','Tube hall','Cold storage','Containment','Test chamber']
# Floors on trial, reached from Test floors in Settings. lanes: rooms with one way out, where only zombies walk. src/304-play-stand.js puts a barricade in every doorway.
P['Staff canteen']=dict(lanes=1,rooms=[R('Canteen',(8,14,15,10)),R('Back stairs',(14,4,3,9)),R('Loading bay',(3,20,4,3)),R('Service corridor',(24,9,3,13))],
 doors=[((14,13),(15,13),(16,13)),((7,20),(7,21),(7,22)),((23,19),(23,20),(23,21))],b=[('o',12,18,7,2),('O',11,16,1,1),('O',19,16,1,1)],wins=[(15,3),(2,21),(25,8)],exit=(9,13),P=(10,15),loop=[],shape='',gain='')
TRIAL=['Staff canteen']
ORDER=['Lobby','Laundry','Kitchen','Staff quarters','Boiler room','Wine cellar','Bowling alley','Drained pool','Tunnels','Sunken ballroom']
CUTS=['Laundry s','Kitchen s','Staff quarters m','Boiler room m','Wine cellar m','Bowling alley m','Sunken ballroom late']
def cells(r):
 s=set()
 for x,y,w,h in r['rects']:
  for j in range(h):
   for i in range(w):
    c=r['cut'];u=min(i,w-1-i)+min(j,h-1-j)
    if u>=c:s.add((x+i,y+j))
 if r['circ']:
  cx,cy,q=r['circ']
  for j in range(-12,13):
   for i in range(-12,13):
    if i*i+j*j<=q*q:s.add((cx+i,cy+j))
 return s
N4=((1,0),(-1,0),(0,1),(0,-1))
from collections import deque
def build(n):
 p=P[n];own={}
 for k,r in enumerate(p['rooms']):
  for c in cells(r):
   assert c not in own,(n,'overlap',c);own[c]=k
 for (x,y),k in own.items():
  for a,b in N4:assert own.get((x+a,y+b),k)==k,(n,'rooms touch',x,y)
 door=set();deg=[0]*len(p['rooms']);links=[]
 for d in p['doors']:
  s=set()
  for x,y in d:
   assert (x,y) not in own,(n,'door on floor',x,y);door.add((x,y));t={own[(x+a,y+b)] for a,b in N4 if (x+a,y+b) in own};assert len(t)==2,(n,'door joins',x,y,t);s|=t
  assert len(s)==2;links.append(sorted(s))
  for k in s:deg[k]+=1
 blk={}
 for c,x,y,w,h in p['b']:
  for j in range(h):
   for i in range(w):assert (x+i,y+j) in own,(n,'block',x+i,y+j);blk[(x+i,y+j)]=c
 walk=(set(own)|door)-set(blk)
 for x,y in p['wins']:
  assert (x,y) not in own and (x,y) not in door,(n,'win on floor',x,y);t=[(a,b) for a,b in N4 if (x+a,y+b) in own];assert len(t)==1,(n,'win',x,y,t);a,b=t[0];assert (x+a,y+b) in walk,(n,'win blocked',x,y)
  for k in(1,2):assert (x-a*k,y-b*k) not in own,(n,'win outside',x,y)
 x,y=p['exit']
 for i in range(3):assert (x+i,y) not in own and (x+i,y+1) in walk,(n,'exit',x+i)
 seen={p['P']};assert p['P'] in walk;q=deque(seen)
 while q:
  c=q.popleft()
  for a,b in N4:
   e=(c[0]+a,c[1]+b)
   if e in walk and e not in seen:seen.add(e);q.append(e)
 assert seen==walk,(n,'unreachable',walk-seen);assert p.get('push') or p.get('lanes') or min(deg)>1,(n,'one-door room',deg)
 # no single tile whose loss would cut the floor in two: every place can be left two ways
 cutv=0
 for c in walk:
  s=next(iter(walk-{c}));v={s};q=[s]
  while q:
   e=q.pop()
   for a,b in N4:
    f=(e[0]+a,e[1]+b)
    if f in walk and f!=c and f not in v:v.add(f);q.append(f)
  if len(v)!=len(walk)-1:cutv+=1
 xs=[c[0] for c in own];ys=[c[1] for c in own]
 # the narrowest you ever have to squeeze: tiles that have no 2x2 clear square
 tight=[c for c in walk if not any(all((c[0]+i+a,c[1]+j+b) in walk for i in(0,1) for j in(0,1)) for a in(0,-1) for b in(0,-1))]
 return dict(p,own=own,door=door,blk=blk,walk=walk,deg=deg,links=links,cut=cutv,area=len(own),w=max(xs)+1,h=max(ys)+1,fill=len(own)/((max(xs)-2)*(max(ys)-2)),tight=tight)
if __name__=='__main__':
 for n in ORDER+CUTS+WOODS+TRAIN+TOWER+LABS+TRIAL:
  try:
   q=build(n);print(f"{n:16} area {q['area']} box {q['w']-3}x{q['h']-3} fill {q['fill']:.2f} doors {q['deg']} cut {q['cut']} tight {len(q['tight'])}")
  except AssertionError as e:print('FAIL',e)
