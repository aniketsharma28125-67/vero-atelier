from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, os, wave, json, subprocess
from pathlib import Path

ROOT=Path(__file__).parent
W,H,FPS=540,960,12
lines=[
"In this town, the party doesn't end when the music stops.",
"It ends when the glowing timer above your head hits zero.",
"So everybody parties like they're immortal.",
"They dance through breakfast, birthdays, even funerals.",
"Every song makes the clocks above their heads tick faster.",
"One kid, Milo, refuses to dance.",
"They call him boring. He calls it survival.",
"Then the mayor throws the biggest party in town.",
"Ten thousand people. One speaker. One minute left.",
"Milo spots the plug—but the crowd blocks his way.",
"He climbs the stage as the final song starts.",
"The mayor grabs him. You'll ruin the party!",
"Milo checks his own clock: three seconds.",
"He yanks the cable.","Silence.","Every timer freezes.",
"The crowd stares… then one person starts clapping.",
"For the first time, the town celebrates being alive."
]
with wave.open(str(ROOT/'voiceover.wav'),'rb') as wf: duration=wf.getnframes()/wf.getframerate()
# trim pacing to fit ~52 seconds, preserving crisp intelligibility
if duration>53:
    speed=min(1.28,duration/52)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(ROOT/'voiceover.wav'),'-filter:a',f'atempo={speed:.3f}',str(ROOT/'voiceover_fast.wav')],check=True)
    os.replace(ROOT/'voiceover_fast.wav',ROOT/'voiceover.wav')
    with wave.open(str(ROOT/'voiceover.wav'),'rb') as wf: duration=wf.getnframes()/wf.getframerate()
# line-time estimates weighted by words, plus slightly longer dramatic holds
weights=[len(s.split()) for s in lines]
pauses=[.45,.25,.18,.12,.2,.14,.18,.16,.18,.14,.12,.12,.2,.12,.75,.45,.5,.9]
usable=duration-sum(pauses)
weights=[w/sum(weights)*usable for w in weights]
starts=[]; t=0
for i,(d,p) in enumerate(zip(weights,pauses)):
    starts.append((t,t+d,lines[i])); t+=d+p
# ensure total runs to speech end
total=max(duration,t)
fontpath='C:/Windows/Fonts/arialbd.ttf'
font=ImageFont.truetype(fontpath,34); small=ImageFont.truetype(fontpath,24); timerfont=ImageFont.truetype(fontpath,42); titlefont=ImageFont.truetype(fontpath,48)

def rr(d,box,r,fill,outline=None,width=1): d.rounded_rectangle(box,radius=r,fill=fill,outline=outline,width=width)
def wrap(text,f,maxw):
    out=[]; cur=''
    for word in text.split():
        test=(cur+' '+word).strip()
        if f.getlength(test)>maxw and cur: out.append(cur); cur=word
        else: cur=test
    if cur: out.append(cur)
    return out

def frame(t,idx):
    phase=idx
    im=Image.new('RGB',(W,H)); px=im.load()
    # atmospheric dusk gradient; warmer payoff at end
    warm=max(0,min(1,(t/duration-.78)/.22))
    for y in range(H):
        a=y/H
        base=(int(18+22*a+35*warm),int(18+8*a+12*warm),int(51-12*a+4*warm))
        for x in range(W): px[x,y]=base
    d=ImageDraw.Draw(im,'RGBA')
    # moon / stage spotlights
    d.ellipse((394,82,466,154),fill=(255,230,170,210))
    d.polygon([(70,0),(200,590),(-90,590)],fill=(255,55,220,13))
    d.polygon([(474,0),(340,590),(630,590)],fill=(20,230,255,15))
    # square buildings and windows
    for x,bw,bh,col in [(0,120,300,(42,51,93)),(115,112,370,(58,45,99)),(418,122,320,(51,50,94))]:
        y=520-bh; d.rectangle((x,y,x+bw,570),fill=col)
        for wx in range(x+15,x+bw-8, thirty:=30):
            for wy in range(y+24,510,45): d.rounded_rectangle((wx,wy,wx+13,wy+20),3,fill=(255,199,85,150))
    # festoon lights
    for k in range(8):
        x=22+k*72; yy=int(90+30*math.sin(k*.75+t*.7)); d.line((x,0,x,yy),fill=(110,131,180,190),width=2)
        col=[(255,64,164,255),(77,235,255,255),(255,209,76,255)][k%3]
        d.ellipse((x-7,yy-7,x+7,yy+7),fill=col)
    # stage
    d.rectangle((40,575,500,702),fill=(30,27,60)); d.rectangle((40,570,500,588),fill=(255,66,175));
    for i in range(10): d.rectangle((55+i*46,590,61+i*46,691),fill=(80,210,255,120))
    # giant speaker, cable
    rr(d,(401,411,508,574),12,(20,24,38),outline=(73,82,118),width=3)
    for cy,r in [(462,36),(535,26)]:
        d.ellipse((437-r,cy-r,437+r,cy+r),fill=(6,10,20),outline=(105,118,155),width=4)
        d.ellipse((427,cy-10,447,cy+10),fill=(255,52,190))
    cable_y=568+int(2*math.sin(t*9)); d.line([(457,574),(460,604),(425,620),(424,661)],fill=(255,224,83),width=5)
    d.rectangle((415,655,435,674),fill=(255,224,83))
    # crowd of blocky dancers
    for j in range(13):
        x=15+j*41; y=710+int(17*math.sin(t*5+j*1.4)); color=[(46,211,205),(255,88,157),(255,191,67),(143,105,255)][j%4]
        d.rectangle((x-9,y-42,x+10,y-18),fill=(231,180,140)); d.rectangle((x-14,y-17,x+15,y+26),fill=color)
        sway=int(10*math.sin(t*6+j)); d.line((x-10,y-9,x-22+sway,y+7),fill=color,width=6); d.line((x+10,y-9,x+22-sway,y-24),fill=color,width=6)
        if idx%2==0 or idx<120:
            val=max(0,60-int(t*1.1)+j%9)
            rr(d,(x-19,y-95,x+20,y-55),8,(17,15,40,235),outline=(36,245,233),width=2)
            d.text((x,y-76),str(val),font=small,fill=(112,255,237),anchor='mm')
    # Milo hero, moves center stage as crisis approaches
    progress=max(0,min(1,(t/duration-.36)/.39)); mx=int(95+220*progress); my=521
    bob=0 if t>duration*.73 else int(4*math.sin(t*7))
    # legs, hoodie torso, head, hair and expressive eyes
    d.line((mx-8,my+79+bob,mx-13,my+145),fill=(24,38,67),width=15); d.line((mx+9,my+79+bob,mx+17,my+145),fill=(24,38,67),width=15)
    d.line((mx-17,my+144,mx-2,my+144),fill=(255,193,74),width=8); d.line((mx+10,my+144,mx+26,my+144),fill=(255,193,74),width=8)
    rr(d,(mx-31,my+8+bob,mx+31,my+88+bob),10,(30,209,191),outline=(113,255,235),width=2)
    d.line((mx-30,my+20,mx-55,my+45+int(9*math.sin(t*5))),fill=(30,209,191),width=9)
    d.line((mx+30,my+20,mx+50,my+5+int(9*math.sin(t*5))),fill=(30,209,191),width=9)
    rr(d,(mx-26,my-48+bob,mx+26,my+9+bob),9,(241,185,145))
    d.polygon([(mx-28,my-37+bob),(mx-19,my-63+bob),(mx+24,my-58+bob),(mx+28,my-35+bob),(mx+4,my-43+bob),(mx-13,my-34+bob)],fill=(43,28,45))
    d.ellipse((mx-14,my-22+bob,mx-8,my-16+bob),fill=(25,25,35)); d.ellipse((mx+8,my-22+bob,mx+14,my-16+bob),fill=(25,25,35))
    # Mayor in gold at stage right
    ax=380; ay=506
    rr(d,(ax-26,ay-45,ax+26,ay+11),8,(228,168,118)); d.polygon([(ax-25,ay-40),(ax-12,ay-62),(ax+23,ay-53),(ax+24,ay-34)],fill=(74,35,36))
    rr(d,(ax-32,ay+9,ax+32,ay+93),8,(255,196,50)); d.line((ax,ay+16,ax-4,ay+75),fill=(140,49,112),width=8)
    d.line((ax-29,ay+26,ax-45,ay+52),fill=(255,196,50),width=9); d.line((ax+29,ay+26,ax+49,ay+12),fill=(255,196,50),width=9)
    d.ellipse((ax-12,ay-22,ax-6,ay-16),fill=(20,15,20)); d.ellipse((ax+8,ay-22,ax+14,ay-16),fill=(20,15,20))
    # Hero timer is dominant story device, ticks down then freezes
    remaining=max(0,3-int(max(0,t-duration*.72)*1.8)) if t>duration*.68 else max(8,60-int(t*1.2))
    if t>duration*.81: remaining=0
    pulse=1+0.05*math.sin(t*9)
    tw=int(104*pulse); tx=mx-tw//2; ty=315
    rr(d,(tx,ty,tx+tw,ty+72),18,(12,16,40,245),outline=(255,64,180),width=4)
    d.text((mx,ty+34),f"00:{remaining:02d}",font=timerfont,fill=(255,91,183),anchor='mm',stroke_width=1,stroke_fill=(20,10,35))
    d.text((mx,ty-16),'MILO',font=small,fill=(206,255,247),anchor='ms')
    # cinematic beat flash at plug pull and blackout hold
    if duration*.80<t<duration*.825:
        d.rectangle((0,0,W,H),fill=(255,255,255,100))
        d.text((W//2,250),'UNPLUGGED',font=small,fill=(255,235,128),anchor='mm')
    if duration*.825<t<duration*.86:
        d.rectangle((0,0,W,H),fill=(3,4,12,205))
        d.text((W//2,420),'…',font=titlefont,fill=(255,255,255),anchor='mm')
    # Headline card during opening seconds
    if t<2.8:
        d.rounded_rectangle((28,66,512,180),20,fill=(7,8,26,205),outline=(255,69,177,190),width=2)
        d.text((W//2,100),'THE LAST SONG',font=titlefont,fill=(255,255,255),anchor='mm',stroke_width=2,stroke_fill=(61,19,75))
        d.text((W//2,149),'IN PARTY TOWN',font=small,fill=(95,255,235),anchor='mm')
    # Captions: high contrast, bounded, active phrase tracked to narration timing
    active=next((s for s in starts if s[0]<=t<s[1]),starts[-1])
    phrase=wrap(active[2].upper(),font,460)
    boxh=28+len(phrase)*43
    rr(d,(22,825-boxh,518,843),15,(5,7,19,232),outline=(50,245,221,210),width=2)
    for n,wordline in enumerate(phrase):
        d.text((W//2,825-boxh+18+n*43),wordline,font=font,fill=(255,235,104),anchor='ma',stroke_width=2,stroke_fill=(17,13,28))
    return im

frames=int(math.ceil(total*FPS))
video=ROOT/'short_visual.mp4'
proc=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(video)],stdin=subprocess.PIPE)
for i in range(frames):
    im=frame(i/FPS,i); proc.stdin.write(im.tobytes())
proc.stdin.close()
if proc.wait()!=0: raise RuntimeError('ffmpeg video encode failed')
final=ROOT/'last-song-party-town.mp4'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(video),'-i',str(ROOT/'voiceover.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(final)],check=True)
print(json.dumps({'output':str(final),'voice_seconds':round(duration,2),'video_seconds':round(total,2),'frames':frames,'size_bytes':final.stat().st_size},indent=2))
