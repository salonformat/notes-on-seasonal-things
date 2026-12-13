"""Render the journal's authored contours with a dry pencil brush (Pillow + NumPy)."""
from pathlib import Path
import math
import random

import numpy as np
from PIL import Image, ImageDraw, ImageColor, ImageFilter

SIZE = (740, 560)
PAPER = (248, 238, 215)
DESTINATION = Path(__file__).resolve().parents[1] / 'public' / 'pencil'


def curve(points, closed=True, detail=8):
    result = []
    count = len(points)
    for i in range(count if closed else count - 1):
        a, b, c, d = [
            points[index % count if closed else min(max(index, 0), count - 1)]
            for index in (i - 1, i, i + 1, i + 2)
        ]
        for j in range(detail):
            t = j / detail
            result.append(tuple(
                .5 * (2 * q + (-p + r) * t + (2*p - 5*q + 4*r - s) * t*t +
                      (-p + 3*q - 3*r + s) * t*t*t)
                for p, q, r, s in zip(a, b, c, d)
            ))
    return result + [points[0 if closed else -1]]


class Drawing:
    def __init__(self, seed):
        self.image = Image.new('RGBA', SIZE)
        self.rng = random.Random(seed)
        self.noise = np.random.default_rng(seed)

    def line(self, points, color='#594a3e', weight=1.6, opacity=.8, smooth=True):
        points = curve(points, False) if smooth else points
        brush = ImageDraw.Draw(self.image, 'RGBA')
        rgb = ImageColor.getrgb(color)
        for a, b in zip(points, points[1:]):
            length = math.dist(a, b)
            for i in range(max(1, int(length * 2.2))):
                t = i / max(1, int(length * 2.2))
                if self.rng.random() < .13:
                    continue
                x = a[0] + (b[0] - a[0]) * t + self.rng.gauss(0, weight * .43)
                y = a[1] + (b[1] - a[1]) * t + self.rng.gauss(0, weight * .43)
                radius = self.rng.uniform(.25, weight * .82)
                alpha = int(self.rng.uniform(.24, .93) * opacity * 255)
                brush.ellipse((x-radius, y-radius, x+radius, y+radius), fill=(*rgb, alpha))

    def patch(self, points, color, density=.81, angle=-.5, shade=None, edge=.5):
        outline = curve(points)
        mask = Image.new('L', SIZE)
        ImageDraw.Draw(mask).polygon(outline, fill=255)
        bbox = mask.getbbox()
        x0, y0, x1, y1 = bbox
        w, h = x1-x0, y1-y0
        mask = np.asarray(mask.crop(bbox).filter(ImageFilter.GaussianBlur(radius=1.45))) / 255
        y, x = np.indices((h, w))
        # Leave long sections of a form as bare paper, with one or two local colour notes.
        white = self.noise.random((h, w))
        cx = self.rng.uniform(.25, .65)
        cy = self.rng.uniform(.38, .68)
        x_axis = x / max(w, 1)
        y_axis = y / max(h, 1)
        skew = x_axis - cx + (y_axis - cy) * angle
        distance = (skew / .50) ** 2 + ((y_axis-cy) / .48) ** 2
        coarse = Image.fromarray(self.noise.integers(30, 250, (max(2,h//22), max(2,w//25)), dtype=np.uint8))
        uneven = np.asarray(coarse.resize((w,h), Image.Resampling.BICUBIC)) / 255
        deposit = np.clip((1.26-distance + (uneven-.56)*.95) * .68, 0, 1)
        pressure = np.clip(deposit * density * .74, 0, .66)
        pressure *= np.where(white > .14, 1, .32)
        rgb = np.array(ImageColor.getrgb(color))
        dark = np.array(ImageColor.getrgb(shade)) if shade else rgb * .86
        drift = np.clip((y / max(h,1))**1.8 * .58 + (uneven-.5)*.24, 0, 1)[...,None]
        colors = np.clip(rgb * (1-drift) + dark * drift, 0, 255)
        pixels = np.dstack((colors, 255 * mask * pressure)).astype('uint8')
        self.image.alpha_composite(Image.fromarray(pixels), (x0,y0))
        if edge < .1:
            return

        # A first loose contour and a few darker corrections. Gaps are kept open.
        stride = max(11, len(outline)//5)
        for index in range(self.rng.randint(0, 9), len(outline)-3, stride):
            length = min(len(outline)-index, self.rng.randint(10, max(14, stride+3)))
            fragment = outline[index:index+length]
            if len(fragment)<3:
                continue
            shift_x = self.rng.uniform(-2.8, 2.8)
            shift_y = self.rng.uniform(-2.8, 2.8)
            contour = [(px + shift_x + self.rng.uniform(-1.5, 1.5),
                        py + shift_y + self.rng.uniform(-1.5, 1.5)) for px,py in fragment]
            self.line(contour, '#493d37', self.rng.uniform(1.05, 2.1),
                      self.rng.uniform(.58, .92), False)
            if self.rng.random() < .32:
                offset = self.rng.choice((-4.2, 4.2))
                self.line([(px + offset, py - offset*.4) for px,py in contour[2:-2]],
                          '#5d4b3b', .85, .44, False)

        # Short, slanted marks collect where the coloured pencil last touched down.
        for _ in range(min(38, max(3, (w+h)//18))):
            px = self.rng.uniform(.24, .79) * w
            py = self.rng.uniform(.43, .83) * h
            length = self.rng.uniform(6, min(55, max(8, w*.28)))
            xx, yy = int(px), int(py)
            ex = max(0, min(w-1, int(px+length)))
            ey = max(0, min(h-1, int(py+length*angle)))
            if mask[yy, xx] > .8 and mask[ey, ex] > .8 and deposit[yy, xx] > .15:
                start = (x0+px, y0+py)
                self.line([start, (x0+ex, y0+ey)], shade or color,
                          self.rng.uniform(.65, 1.4), self.rng.uniform(.28, .58), False)

    def oval(self, x, y, w, h, color, density=.78, angle=0, edge=.45, shade=None):
        tilt = self.rng.uniform(-.11,.14)
        points = []
        for i in range(12):
            t = i * math.tau / 12
            a = math.cos(t) * w * self.rng.uniform(.43,.56)
            b = math.sin(t) * h * self.rng.uniform(.42,.56)
            points.append((x + a * math.cos(tilt) - b * math.sin(tilt),
                           y + a * math.sin(tilt) + b * math.cos(tilt)))
        self.patch(points, color, density, angle, shade, edge)

    def save(self, name):
        DESTINATION.mkdir(exist_ok=True, parents=True)
        box = self.image.getbbox()
        drawing = self.image.crop(box)
        drawing.thumbnail((642, 472), Image.Resampling.LANCZOS)
        plate = Image.new('RGBA', SIZE)
        plate.alpha_composite(drawing, ((SIZE[0]-drawing.width)//2, (SIZE[1]-drawing.height)//2))
        plate.save(DESTINATION/f'{name}.webp', lossless=True, method=5)


def dish_ground(drawing, color, rim, x=365, y=300, w=575, h=356):
    drawing.oval(x+11,y+39,w*.98,h*.73,'#9b795a', .32, .3, .04)
    drawing.oval(x,y,w,h,rim,.85,-.37,.54)
    drawing.oval(x-3,y-8,w*.89,h*.84,color,.75,-.53,.28)
    drawing.line([(x-w*.44,y-23),(x-w*.38,y-96),(x-w*.14,y-145),(x+w*.15,y-143)], '#756b60', 1.4, .45)
    drawing.line([(x-w*.3,y+129),(x-w*.05,y+160),(x+w*.27,y+117)], '#f6e8cd', 2, .75)


def lemon(d, x, y, k=1, sliced=False):
    if sliced:
        d.oval(x,y,165*k,149*k,'#ddb03b',.89,-.5,.63, '#b78632')
        d.oval(x-2*k,y-2*k,145*k,130*k,'#f3db8d',.94,.39,.2)
        for i in range(8):
            t=i*math.tau/8
            a=t+.12
            b=t+.62
            d.patch([(x+math.cos(a)*13*k,y+math.sin(a)*11*k),
                     (x+math.cos(a)*61*k,y+math.sin(a)*54*k),
                     (x+math.cos((a+b)/2)*67*k,y+math.sin((a+b)/2)*58*k),
                     (x+math.cos(b)*59*k,y+math.sin(b)*53*k)],
                    '#e8b94c' if i%2 else '#ecc967',.78,.53,'#d7a045',.08)
        return
    d.patch([(x-123*k,y-3*k),(x-106*k,y-51*k),(x-43*k,y-89*k),
             (x+25*k,y-86*k),(x+91*k,y-45*k),(x+108*k,y-31*k),
             (x+99*k,y-15*k),(x+87*k,y+43*k),(x+24*k,y+76*k),
             (x-42*k,y+71*k),(x-101*k,y+44*k)],
            '#f8c936',.94,-.54,'#d3922f',.48)
    d.patch([(x-91*k,y-36*k),(x-35*k,y-69*k),(x+27*k,y-57*k),(x+28*k,y-40*k),
             (x-26*k,y-20*k),(x-91*k,y-18*k)], '#ffe285',.78,.3,None,.07)


def tomato(d,x,y,k=1):
    d.patch([(x-80*k,y-13*k),(x-53*k,y-54*k),(x-17*k,y-59*k),
             (x+11*k,y-50*k),(x+48*k,y-59*k),(x+81*k,y-23*k),
             (x+78*k,y+17*k),(x+52*k,y+57*k),(x-1*k,y+68*k),
             (x-48*k,y+49*k),(x-79*k,y+24*k)],
            '#ef664e',.94,-.64,'#a63a37',.33)
    d.oval(x-37*k,y-17*k,51*k,26*k,'#ffa587',.76,-.44,.05)
    d.patch([(x-37*k,y-43*k),(x-9*k,y-43*k),(x+2*k,y-73*k),
             (x+13*k,y-74*k),(x+8*k,y-43*k),(x+35*k,y-50*k),
             (x+27*k,y-36*k),(x+40*k,y-24*k),(x+10*k,y-31*k),
             (x-10*k,y-13*k),(x-8*k,y-34*k)], '#65764a',.91,.2,'#445d39',.25)


def still_life():
    d=Drawing(11)
    d.oval(372,429,449,82,'#a88756',.36,-.4,.04)
    lemon(d,413,257,1.53)
    lemon(d,283,348,1.3,True)
    d.line([(427,163),(457,123),(511,129)],'#5d6845',3,.8)
    d.patch([(459,128),(488,97),(542,91),(529,113),(503,130)],
            '#7c8e52',.91,-.4,'#596a44',.38)
    d.save('lemon')
    d=Drawing(14)
    d.oval(358,420,436,79,'#96765d',.34,-.6,.03)
    tomato(d,420,253,1.42)
    tomato(d,280,350,1.37)
    d.save('tomato')
    d=Drawing(19)
    d.oval(372,454,380,67,'#a58961',.31,-.42,.03)
    d.patch([(260,147),(253,249),(283,317),(354,350),(435,326),(481,264),(475,161),(457,98),(287,110)],'#e8ddc4',.43,.2,None,.5)
    d.patch([(255,219),(297,226),(354,222),(418,213),(479,205),(477,271),(432,318),(353,330),(286,307)],'#954952',.86,-.6,'#652e3b',.47)
    d.line([(356,344),(354,391),(359,438),(311,455),(394,453),(420,449)],'#6e5f4e',2.2,.7)
    d.line([(273,155),(263,202),(268,242),(280,264)],'#fbefd7',3.3,.8)
    d.save('wine')


def brioche():
    d=Drawing(24)
    d.patch([(91,277),(170,159),(360,122),(568,157),(651,259),(611,383),
             (496,443),(281,464),(114,403)], '#a3bcc9',.71,-.36,'#809cab',.07)
    d.line([(114,371),(147,408),(249,438),(358,435)], '#69818c',1.8,.58)
    for x,y,k in [(439,210,.88),(289,325,1.04)]:
        def ps(seq): return [(x+px*k,y+py*k) for px,py in seq]
        d.patch(ps([(-123,-35),(-68,-81),(22,-80),(109,-47),(124,7),(68,53),(-44,61),(-108,36)]), '#9c5e3a',.95,-.56,'#75462e',.68)
        d.patch(ps([(-118,-41),(-62,-76),(18,-80),(104,-49),(110,-17),(53,18),(-45,29),(-104,8)]), '#da9c5d',.88,-.57,'#ac6436',.59)
        d.patch(ps([(-87,-29),(-67,-52),(-39,-44),(-15,-64),(24,-53),(45,-59),(78,-37),(80,-7),(49,2),(27,21),(-11,9),(-39,24),(-52,3),(-78,-4)]),'#f8eaca',.95,-.28,'#dec79c',.35)
        d.line(ps([(-53,-12),(-20,-20),(13,-7),(43,-21),(74,-18)]),'#ab6938',5,.87)
        lemon(d,x+11*k,y-31*k,.53*k,True)
    d.save('citron')


def steak():
    d=Drawing(31)
    d.patch([(73,235),(112,149),(249,120),(411,100),(567,113),(665,177),
             (667,284),(580,361),(411,417),(225,425),(109,400)],
            '#e9e4c9',.74,-.45,'#bec9ae',.28)
    for x,y in [(111,244),(103,278),(119,320),(133,356),(568,157),(602,178),(610,216),(621,250)]:
        d.oval(x,y,78,56,'#7e9b59',.86,-.53,.39)
        d.oval(x-3,y-3,63,45,'#d9dcb0',.9,-.28,.16)
        d.line([(x-10,y),(x,y-7),(x+11,y+2)],'#a5ab7c',1.8,.57)
    for i,(x,y) in enumerate([(212,258),(281,226),(352,201),(424,182),(263,337),(340,305),(420,286),(493,253),(442,351)]):
        k=d.rng.uniform(.88,1.04)
        d.patch([(x-79*k,y+35*k),(x-73*k,y+7*k),(x-39*k,y-20*k),
                 (x+18*k,y-43*k),(x+59*k,y-41*k),(x+69*k,y-23*k),
                 (x+49*k,y+1*k),(x+7*k,y+19*k),(x-40*k,y+42*k)],
                '#775043',.91,-.44,'#4e3830',.47)
        d.patch([(x-66*k,y+22*k),(x-52*k,y-1*k),(x-17*k,y-20*k),
                 (x+30*k,y-39*k),(x+55*k,y-34*k),(x+55*k,y-20*k),
                 (x+24*k,y+1*k),(x-11*k,y+13*k),(x-51*k,y+31*k)],
                '#ab635f' if i%3 else '#bd7474',.88,-.56,'#8e4d4d',.29)
        d.line([(x-51,y+12),(x-26,y+1),(x-13,y-7)],'#e5a89a',1.8,.56)
    for x,y in [(217,293),(307,196),(361,252),(455,226),(490,295),(384,343),(284,323)]:
        d.line([(x-20,y+18),(x,y),(x+11,y-22)],'#6e8a4c',2.5,.71)
        d.patch([(x-24,y-6),(x-20,y-12),(x-10,y-8),(x-9,y-20),(x,y-25),
                 (x+6,y-16),(x+15,y-19),(x+20,y-13),(x+13,y-5),(x,y+1)],'#67824e',.89,-.3,'#4e6840',.24)
    d.save('steak')


def brie():
    d=Drawing(39)
    d.patch([(89,290),(131,214),(240,182),(396,168),(531,201),(625,278),
             (614,335),(529,396),(385,427),(210,420),(109,374)],
             '#ebaba0',.72,-.45,'#d69c8d',.09)
    d.patch([(130,310),(133,260),(165,229),(228,190),(308,184),(345,169),
             (435,183),(472,209),(529,220),(569,268),(564,311),(523,355),
             (425,383),(340,379),(259,387),(178,358)],'#f2dc9e',.91,-.45,'#d4b572',.22)
    for points in [
        [(157,302),(188,263),(277,222),(404,215),(483,251)],
        [(172,324),(232,345),(347,357),(460,335),(517,302)],
        [(198,313),(271,289),(369,294),(449,275)] ]:
        d.line(points,'#f7eabd',4,.75)
    d.patch([(262,258),(292,218),(349,195),(417,206),(468,230),(458,271),
             (417,299),(325,313),(281,292)],'#aa7846',.71,-.47,'#856443',.18)
    for x,y,c in [(279,252,'#938853'),(322,221,'#77754a'),(360,248,'#827948'),(407,225,'#9d864d'),
                  (438,254,'#716343'),(396,285,'#918052'),(324,284,'#8f774b')]:
        d.oval(x,y,66,46,c,.92,-.42,.49,'#53463a')
        d.line([(x-21,y-7),(x-12,y-13),(x+7,y-14)],'#c4a172',2.8,.71)
    d.save('brie')


def quiche():
    d=Drawing(45)
    d.patch([(69,299),(87,206),(181,137),(328,126),(496,147),(608,214),
             (640,303),(554,394),(387,440),(265,440),(132,393)],
             '#ead49a',.63,-.4,'#d3b479',.08)
    d.patch([(100,319),(88,263),(118,197),(189,151),(261,123),(342,113),(428,118),
             (514,151),(577,213),(594,276),(561,328),(502,369),(413,393),(312,397),(221,380),(143,354)],
            '#ca8f51',.94,-.46,'#9d6841',.58)
    d.oval(341,245,459,255,'#e6b76c',.9,-.58,.43,'#c68b51')
    d.oval(331,230,398,208,'#e8c580',.81,-.48,.15,'#cb984f')
    for x,y in [(167,246),(229,182),(292,276),(355,191),(407,252),(498,200),(498,285),(374,317),(231,301)]:
        d.oval(x,y,d.rng.randint(48,72),d.rng.randint(25,41), '#81925e',.88,-.42,.42,'#5b7350')
        d.oval(x+1,y-3,39,20,'#c6c18a',.86,-.2,.19)
    for x,y in [(210,222),(279,163),(325,233),(425,179),(468,224),(451,300),(301,323)]:
        d.oval(x,y,49,32,'#bc6454',.9,-.57,.31,'#964843')
    for x,y in [(183,271),(257,240),(309,195),(370,260),(395,226),(469,260),(340,296),(248,314)]:
        d.oval(x,y,51,28,'#f0deb1',.83,-.4,.16,'#d6ae6e')
    d.line([(105,284),(117,326),(189,366),(286,390),(363,386)],'#e6af6b',3,.78)
    d.save('quiche')


def potato():
    d=Drawing(56)
    d.patch([(58,296),(83,229),(164,166),(284,149),(409,141),(547,172),
             (640,229),(659,288),(615,362),(529,416),(369,446),(200,421),
             (100,376)], '#517382',.91,-.6,'#354f5d',.34)
    d.line([(81,279),(104,229),(159,197),(219,174)], '#b5c5c6',1.8,.69)
    d.line([(365,439),(450,425),(529,399),(583,372)], '#9bacad',1.9,.61)
    d.oval(352,293,468,237,'#cecda0',.88,-.5,.27,'#a5a17a')
    for x,y in [(150,278),(200,232),(266,219),(222,291),(330,232),(377,212),(432,233),(493,260),
                (295,272),(391,287),(455,311),(507,322),(153,326),(218,349),(286,352),(365,352),(431,363),(325,311)]:
        w=d.rng.randint(27,52)
        d.patch([(x-w,y-3),(x-w*.49,y-29),(x+w*.32,y-34),(x+w*.86,y-10),
                 (x+w*.77,y+19),(x+w*.22,y+34),(x-w*.64,y+23)],
                '#eee1b1',.86,-.51,'#cabe8c',.26)
    for x,y in [(227,263),(299,319),(375,278),(452,299),(426,358)]:
        d.oval(x,y,31,23,'#b28292',.78,-.4,.25)
    for x,y in [(263,226),(304,210),(350,220),(402,221),(334,251),(379,251),(285,260)]:
        d.patch([(x-43,y+8),(x-38,y-8),(x-18,y-13),(x-3,y-23),(x+25,y-18),
                 (x+37,y-6),(x+31,y+4),(x+12,y+17),(x-19,y+13)],
                '#d4a857',.91,-.57,'#bf8c44',.48)
    for x,y in [(159,306),(231,325),(268,279),(307,355),(366,313),(424,250),(434,335),(485,314)]:
        d.line([(x-13,y+8),(x+3,y-2),(x+13,y-18)],'#688452',1.8,.79)
        d.line([(x,y),(x-6,y-10)],'#688452',1.1,.69)
    d.save('kartoffelsalat')


def boeuf():
    d=Drawing(61)
    dish_ground(d,'#ad9781','#d4c2a7',w=533,h=399)
    d.patch([(126,289),(132,225),(189,173),(259,144),(359,132),(441,143),
             (527,176),(578,220),(589,271),(557,339),(492,387),(399,417),(296,420),(201,390),(142,340)],
            '#795242',.94,-.51,'#4e3830',.57)
    for x,y in [(234,240),(331,204),(434,235),(515,243),(264,337),(361,304),(449,345),(321,379)]:
        d.patch([(x-47,y-6),(x-23,y-33),(x+22,y-29),(x+45,y-12),(x+30,y+22),(x-13,y+34),(x-45,y+16)],
                '#694536',.9,-.59,'#452f29',.43)
        d.line([(x-28,y-7),(x-16,y-17),(x+12,y-14)],'#a17455',2.4,.63)
    for x,y in [(190,290),(282,274),(393,186),(486,292),(399,378),(524,316)]:
        d.oval(x,y,57,38,'#d78b55',.93,-.42,.51,'#ab593f')
    for x,y in [(202,332),(310,240),(442,283),(468,194)]:
        d.patch([(x-30,y),(x-26,y-19),(x-7,y-27),(x+14,y-18),(x+26,y-4),
                 (x+9,y+6),(x+6,y+23),(x-8,y+20),(x-8,y+5)],'#c8ab84',.87,-.42,'#9f7d5e',.37)
    d.line([(217,171),(205,140),(220,107),(211,65)],'#d6c6b3',3,.58)
    d.line([(251,156),(248,132),(258,108),(249,83)],'#e7d6bc',2,.64)
    d.save('boeuf')


if __name__ == '__main__':
    for draw in (still_life,brioche,steak,brie,quiche,potato,boeuf):
        draw()
