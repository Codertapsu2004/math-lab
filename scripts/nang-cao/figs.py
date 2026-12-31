"""Sinh các tệp TikZ nc-*.tex cho phần Dạng nâng cao. Dùng: python3 figs.py <thư mục tikz>"""
import sys, math, os
import numpy as np
out=sys.argv[1]
T={}
def fig(name,body,opt='scale=1'):
    import re; m=re.search(r'(?<![a-z])scale=([\d.]+)',opt); k=float(m.group(1)) if m else 1
    body=body.replace('(1.4pt)',f'({1.5/k:.2f}pt)'); T[name]='\\begin{tikzpicture}['+opt+']\n'+body.strip()+'\n\\end{tikzpicture}\n'
V=lambda *a:np.array(a,float)
def P(p): return '('+','.join(f'{c:.3f}'.rstrip('0').rstrip('.') if abs(c)>5e-4 else '0' for c in p)+')'
def dot(p,l,pos,r='1.4pt'): return f'\\fill {P(p)} circle ({r}) node[{pos}]{{${l}$}};\n'
def seg(*ps,o='thick'): return f'\\draw[{o}] '+'--'.join(P(p) for p in ps)+';\n'
def foot(p,a,b): u=b-a; return a+u*((p-a)@u)/(u@u)
def inter(a,b,c,d):
    M=np.array([b-a,c-d]).T; t=np.linalg.solve(M,c-a); return a+(b-a)*t[0]
def right(o,a,b,s=.22):
    u=(a-o)/np.linalg.norm(a-o)*s; v=(b-o)/np.linalg.norm(b-o)*s
    return f'\\draw {P(o+u)}--{P(o+u+v)}--{P(o+v)};\n'
def arc(o,a,b,r=.45,o2='',n=1):
    t1=math.degrees(math.atan2(*(a-o)[::-1])); t2=math.degrees(math.atan2(*(b-o)[::-1]))
    d=(t2-t1+180)%360-180; s=''
    for i in range(n): s+=f'\\draw[{o2}] {P(o)}++({t1:.2f}:{r+i*.07:.2f}) arc ({t1:.2f}:{t1+d:.2f}:{r+i*.07:.2f});\n'
    return s
G='green!45!black'; BL='blue!70!black'; OR='orange!90!black'
# 1. cổng và hai xe
fig('nc-cong-xe',r'''
\fill[gray!12] (-4.8,0) rectangle (4.8,-.18);
\draw[thick] (-4.8,0)--(4.8,0);
\draw[very thick] plot[domain=-4:4,samples=80] (\x,{6-0.375*\x*\x});
\foreach \s in {-1,1}{\filldraw[fill=blue!15,thick] ({\s*0.2},0.25) rectangle ({\s*2.4},3.54);
\filldraw[fill=gray!60] ({\s*0.65},0.25) circle (.25) ({\s*1.95},0.25) circle (.25);}
\filldraw[fill=orange!50] (-0.2,0) rectangle (0.2,0.12);
\draw[<->] (0,0.12)--(0,6) node[pos=0.79,right]{6 m};
\draw[<->] (0.2,-0.5)--(2.4,-0.5) node[midway,below]{2,2 m};
\draw[<->] (-2.4,-0.5)--(-0.2,-0.5) node[midway,below]{2,2 m};
\draw[->] (0,-1.35)--(0,-0.3) node[pos=0,below]{0,4 m};
\draw[<->] (-4,-2.15)--(4,-2.15) node[midway,below]{8 m};
\draw[dashed] (-4,0)--(-4,-2.25) (4,0)--(4,-2.25);
''','scale=0.72')
# 2. cầu treo
fig('nc-cau-treo',r'''
\fill[gray!15] (-34,-0.9) rectangle (34,0);
\draw[thick] (-34,0)--(34,0);
\foreach \x in {-25,-20,...,25}{\draw[blue!70!black] (\x,0)--(\x,{2+\x*\x/60});}
\draw[very thick] plot[domain=-30:30,samples=80] (\x,{2+\x*\x/60});
\draw[line width=2.4pt] (-30,0)--(-30,18) (30,0)--(30,18);
\draw[<->] (-32.4,0)--(-32.4,17) node[midway,left]{17 m};
\draw[<->] (10,-2)--(15,-2) node[midway,below]{5 m};
\draw[dashed] (10,0)--(10,-2.3) (15,0)--(15,-2.3);
\draw[<->] (-30,-5.6)--(30,-5.6) node[midway,below]{60 m};
\draw[dashed] (-30,0)--(-30,-6) (30,0)--(30,-6);
\draw[->] (-2.6,6.4)--(-0.3,1.2) node[pos=0,above]{2 m};
''','x=0.125cm,y=0.17cm')
# 3. nhà và bờ hồ
fig('nc-bo-ho',r'''
\fill[cyan!22] (-2.3,-0.55)--(-2.3,4.4)--plot[domain=-2.1:2.1,samples=80] (\x,{\x*\x})--(2.3,4.4)--(2.3,-0.55)--cycle;
\draw[->] (-2.6,0)--(2.8,0) node[below]{$x$};
\draw[->] (0,-0.7)--(0,4.9) node[left]{$y$};
\draw[very thick,blue!70!black] plot[domain=-2.1:2.1,samples=80] (\x,{\x*\x});
\draw[thick,orange!90!black] (0,3)--(1.25,1.5625);
\filldraw[fill=red!25] (-0.16,3)--(-0.16,3.2)--(0,3.36)--(0.16,3.2)--(0.16,3)--cycle;
\fill (0,3) circle (1.4pt) node[below left]{$A$};
\fill (1.25,1.5625) circle (1.4pt) node[below right]{$M$};
\node[below left] at (0,0) {$O$};
\node[blue!70!black] at (1.75,0.6) {hồ};
\node[right] at (2.05,4.2) {$y=x^2$};
''','scale=1.05')
# 4. đón đầu
A,B=V(0,0),V(10,0); C=B+6*V(math.cos(math.radians(60)),math.sin(math.radians(60)))
fig('nc-don-dau',seg(A,B)+f'\\draw[thick,{BL},->] {P(B)}--{P(B+(C-B)*.93)} node[midway,right]{{15 km/h}};\n'+f'\\draw[thick,dashed,{OR},->] {P(A)}--{P(A+(C-A)*.965)} node[midway,above left]{{35 km/h}};\n'
 +arc(B,A,C,1.1)+'\\node at (9.2,1.6) {$120^\\circ$};\n'+'\\node[below] at (5,0) {10 km};\n'+dot(A,'A','left')+dot(B,'B','below')+dot(C,'C','above'),'scale=0.42')
# 5. phân giác vuông góc trung tuyến
B,C=V(0,0),V(180**.5,0); x=24/(2*180**.5); A=V(x,(52-x*x)**.5); D=B+(C-B)/3; M=(A+C)/2; H=inter(A,D,B,M)
fig('nc-phan-giac-tt',seg(A,B,C,A)+seg(A,D,o='thick,'+BL)+seg(B,M,o='thick,'+OR)+right(H,A,M,.5)+arc(A,B,D,1.2)+arc(A,D,C,1.35)
 +dot(A,'A','above')+dot(B,'B','left')+dot(C,'C','right')+dot(D,'D','below')+dot(M,'M','above right')+dot(H,'H','above left'),'scale=0.42')
# 6. giao điểm vectơ
A,B,C=V(0,0),V(3,0),V(1.1,3.6); M=(B+C)/2; N=A+(C-A)*2/3; Q=V(6,0)
fig('nc-vecto-giao',seg(A,B,C,A)+seg(N,Q,o='thick,'+OR)+seg(B,Q,o='thick,dashed')+dot(A,'A','left')+dot(B,'B','below')+dot(C,'C','above')+dot(M,'M','above right')+dot(N,'N','left')+dot(Q,'P','right'),'scale=0.95')
# 7. chứng minh vuông góc
A,B,C,H=V(0,3.9),V(-2.4,0),V(2.4,0),V(0,0); D=foot(H,A,C); M=(H+D)/2
fig('nc-vecto-vuong',seg(A,B,C,A)+seg(A,H,o='')+seg(H,D,o='')+seg(A,M,o='thick,'+OR)+seg(B,D,o='thick,'+BL)+right(H,A,C)+right(D,A,H)
 +dot(A,'A','above')+dot(B,'B','left')+dot(C,'C','right')+dot(H,'H','below')+dot(D,'D','right')+dot(M,'M','below right'),'scale=1')
# 8. hai phân giác Oxy (lời giải)
A,B,C,A1,A2=V(5,1),V(9,9),V(-1,4),V(1,5),V(5,7)
fig('nc-phan-giac-oxy',r'''\draw[->,gray] (-2.6,0)--(10.6,0) node[below,black]{$x$};
\draw[->,gray] (0,-1)--(0,10) node[left,black]{$y$};
\node[below right] at (0,0) {$O$};
'''+seg(V(-.8,-.8),V(9.9,9.9),o='thick,'+BL)+seg(V(-2.4,4),V(10.3,4),o='thick,'+BL)+seg(A,B,C,A)+seg(A,A1,o='dashed')+seg(A,A2,o='dashed')
 +f'\\node[{BL},above left] at (9.7,9.7) {{$d_1$}};\n\\node[{BL},below] at (9.8,4) {{$d_2$}};\n'
 +dot(A,'A','below')+dot(B,'B','right')+dot(C,'C','above left')+dot(A1,'A_1','above')+dot(A2,'A_2','above left'),'scale=0.5')
# 9. hình vuông
A,B,C,D=V(0,3.6),V(3.6,3.6),V(3.6,0),V(0,0); M=(A+B)/2; N=(B+C)/2; H=inter(C,M,D,N)
base=seg(A,B,C,D,A)+seg(M+(M-C)*.12,C+(C-M)*.1,o='thick,'+OR)+dot(A,'A','above left')+dot(B,'B','above right')+dot(C,'C','right')+dot(D,'D','below left')+dot(M,'M','above right')
fig('nc-hinh-vuong',base)
fig('nc-hinh-vuong-giai',base+seg(D,N,o='thick,'+BL)+right(H,D,C)+dot(N,'N','right')+dot(H,'H','above right')+arc(C,M,B,.6)+arc(D,C,N,.6))
# 10, 11. trực tâm
def tri(ta,tb,tc,R=2.6):
    pt=lambda t:R*V(math.cos(math.radians(t)),math.sin(math.radians(t)))
    A,B,C=pt(ta),pt(tb),pt(tc); O=V(0,0); E=foot(B,A,C); F=foot(C,A,B); H=inter(B,E,C,F); return A,B,C,O,E,F,H
A,B,C,O,E,F,H=tri(112,208,332)
base='\\draw[gray] (0,0) circle (2.6);\n'+seg(A,B,C,A)+seg(B,E,o='')+seg(C,F,o='')+right(E,B,C,.2)+right(F,C,A,.2)+seg(E,F,o='very thick,'+OR)+seg(O,A,o='very thick,'+BL)
lab=dot(A,'A','above left')+dot(B,'B','below left')+dot(C,'C','below right')+dot(O,'O','below')+dot(E,'E','above right')+dot(F,'F','left')
fig('nc-oa-ef',base+lab)
t=V(-A[1],A[0])/2.6; X=A+t*2.3
fig('nc-oa-ef-giai',base+seg(A-t*1.3,X,o='thick,'+G)+f'\\node[{G},left] at {P(X)} {{$x$}};\n'+arc(A,X,B,.55,G,2)+arc(F,A,E,.4,G,2)+arc(C,A,B,.6,G,2)+lab)
A,B,C,O,E,F,H=tri(122,210,330); M=(B+C)/2; W=(A+H)/2; K=-A; Q=foot(A,O,W)*2-A
base='\\draw[gray] (0,0) circle (2.6);\n'+f'\\draw[gray,dashed] {P(W)} circle ({np.linalg.norm(A-W):.3f});\n'+seg(A,B,C,A)+seg(B,E,o='')+seg(C,F,o='')
lab=dot(A,'A','above')+dot(B,'B','below left')+dot(C,'C','below right')+dot(E,'E','above right')+dot(F,'F','below left')+dot(Q,'P','left')+dot(M,'M','below left')
fig('nc-phm',base+seg(Q,M,o='thick,'+OR)+lab+dot(H,'H','above=2pt'))
fig('nc-phm-giai',base+seg(Q,K,o='thick,'+OR)+seg(A,K,o='thick,'+BL)+seg(B,K,C,o='thick,dashed,'+BL)+seg(A,Q,o='thick')+right(Q,A,K,.2)+lab+dot(H,'H','above=2pt')+dot(O,'O','above right')+dot(K,'K','below right'))
# 12. đu quay
fig('nc-du-quay',r'''
\draw[thick] (-30,0)--(34,0);
\foreach \x in {-29,-26,...,33}\draw[gray] (\x,0)--(\x-1.4,-1.6);
\draw[thick] (0,22)--(-10,0) (0,22)--(10,0);
\draw[very thick,blue!70!black] (0,22) circle (20);
\foreach \a in {30,90,...,330}{\draw[gray] (0,22)--++(\a:20); \filldraw[fill=orange!40] (0,22)++(\a:20) circle (1.3);}
\filldraw[fill=red!45] (0,2) circle (1.5);
\draw[->] (12,-5)--(1.4,1) node[pos=0,right]{$t=0$};
\draw[dashed] (-28,32)--(34,32);
\draw[<->] (31,0)--(31,32) node[pos=0.55,right]{32 m};
\draw[dashed] (0,22)--(-28,22);
\draw[<->] (-26,0)--(-26,22) node[midway,left]{22 m};
\fill (0,22) circle (.6);
\draw[->,thick] (0,22)++(-28:24) arc (-28:8:24);
''','scale=0.092')
# --- hình không gian: x về phía người xem, y sang phải, z lên
S3='x={(-0.5cm,-0.42cm)},y={(1cm,0cm)},z={(0cm,1cm)}'
def fig3(name,body,sc=1): fig(name,body,S3+f',scale={sc}')
# 13. tỉ số trong chóp: A sau trái
A,B,C,D=V(0,0,0),V(3,0,0),V(3,3.6,0),V(0,3.6,0); O=(A+C)/2; S=V(1.2,1.5,3.9)
M=S+(B-S)*2/3; N=(S+D)/2; Q=S+(C-S)*.4; I=O+(S-O)*0
# I = MN giao SO
t=np.linalg.lstsq(np.array([N-M,S-O]).T,S-M,rcond=None)[0]; I=M+(N-M)*t[0]
sec=f'\\fill[orange!25,opacity=.8] {P(A)}--{P(M)}--{P(Q)}--{P(N)}--cycle;\n'
base=seg(S,B,C,D,S)+seg(S,C)+seg(S,A,B,o='dashed')+seg(A,D,o='dashed')
lab=dot(A,'A','below=1pt')+dot(B,'B','left')+dot(C,'C','below right')+dot(D,'D','right')+dot(S,'S','above')+dot(M,'M','left')+dot(N,'N','above right')+dot(Q,'P','right')
edge=seg(M,Q,N,o='thick,'+OR)+seg(M,A,N,o='dashed,'+OR)
fig3('nc-ti-so-chop',sec+base+edge+lab)
fig3('nc-ti-so-chop-giai',sec+base+edge+seg(A,C,o='dashed')+seg(B,D,o='dashed')+seg(S,O,o='dashed,'+BL)+seg(M,N,o='dashed,'+BL)+seg(A,Q,o='dashed,'+BL)+lab+dot(O,'O','below')+dot(I,'I','below right'))
# 14. lục giác
a=3.2; A,B,C,D=V(0,0,0),V(a,0,0),V(a,a,0),V(0,a,0); up=V(0,0,a); A1,B1,C1,D1=A+up,B+up,C+up,D+up
def box(A,B,C,D,A1,B1,C1,D1): return seg(B,C,D)+seg(B1,B)+seg(C1,C)+seg(D1,D)+seg(A1,B1,C1,D1,A1)+seg(B,A,D,o='dashed')+seg(A,A1,o='dashed')
def boxl(A,B,C,D,A1,B1,C1,D1): return dot(A,'A','above right')+dot(B,'B','left')+dot(C,'C','below')+dot(D,'D','right')+dot(A1,"A'",'above')+dot(B1,"B'",'left')+dot(C1,"C'",'below right')+dot(D1,"D'",'right')
M,N,Q3=(A+B)/2,(B+C)/2,(C+C1)/2; Qq,Rr,Tt=(C1+D1)/2,(A1+D1)/2,(A+A1)/2
b=box(A,B,C,D,A1,B1,C1,D1); l=boxl(A,B,C,D,A1,B1,C1,D1)
ml=dot(M,'M','above left')+dot(N,'N','below')+dot(Q3,'P','right')
fig3('nc-luc-giac',b+seg(N,Q3,o='thick,'+OR)+seg(M,N,o='thick,dashed,'+OR)+l+ml)
E=C1+(C1-B1)/2
fig3('nc-luc-giac-giai',f'\\fill[orange!30,opacity=.8] '+'--'.join(P(p) for p in (M,N,Q3,Qq,Rr,Tt))+'--cycle;\n'+b+seg(N,Q3,Qq,Rr,o='very thick,'+OR)+seg(Rr,Tt,M,N,o='very thick,dashed,'+OR)+seg(Q3,E,Qq,o='dashed,'+BL)+seg(C1,E,o='dashed,'+BL)+l+ml+dot(Qq,'Q','above left')+dot(Rr,'R','above')+dot(Tt,'T','left')+dot(E,'E','right'))
# 15. khoảng cách chéo nhau: A trái, C phải, B trước
A,B,C=V(0,0,0),V(2.6,2.4,0),V(0,4.4,0); S=V(0,0,3.4); M=(B+C)/2; N=(A+B)/2
base=seg(S,A,B,C,S)+seg(S,B)+seg(A,C,o='dashed')
lab=dot(S,'S','above')+dot(A,'A','left')+dot(B,'B','below')+dot(C,'C','right')+dot(M,'M','below right')
fig3('nc-kc-cheo',base+seg(S,M,o='thick,'+OR)+seg(A,C,o='very thick,dashed,'+BL)+lab,1.1)
# K: chân từ A lên MN trong tam giác vuông cân tại B thật -> tọa độ afin: K = N + (N-M)/2
K=N+(N-M)/2; r=(1/2)/(1/2+4) # AH: SH/SK = SA²/SK² với SA=2, AK²=1/2
Hh=S+(K-S)*(4/4.5)
fig3('nc-kc-cheo-giai',f'\\fill[orange!22,opacity=.8] {P(S)}--{P(M)}--{P(N)}--cycle;\n'+base+seg(S,M,o='thick,'+OR)+seg(S,N,o='thick,'+OR)+seg(M,N,o='thick,dashed,'+OR)+seg(N,K,A,o='thick,'+BL)+seg(S,K,o='thick,'+BL)+seg(A,Hh,o='thick,'+G)
 +seg(A,C,o='very thick,dashed,'+BL)+lab.replace('node[left]{$A$}','node[above left]{$A$}')+dot(N,'N','below=2pt')+dot(K,'K','below left')+dot(Hh,'H','below left'),1.1)
# 16. nhị diện
a=3; A,B,C,D,S=V(0,0,0),V(a,0,0),V(a,a,0),V(0,a,0),V(0,0,a)
base=seg(S,B,C,D,S)+seg(S,C,o='very thick,'+BL)+seg(S,A,o='dashed')+seg(B,A,D,o='dashed')
lab=dot(S,'S','above')+dot(A,'A','above left')+dot(B,'B','left')+dot(C,'C','below right')+dot(D,'D','right')
fig3('nc-nhi-dien',base+lab,1.05)
H=S+(C-S)*(2/3)
fig3('nc-nhi-dien-giai',f'\\fill[orange!30,opacity=.7] {P(B)}--{P(H)}--{P(D)}--cycle;\n'+base+seg(B,H,D,o='thick,'+OR)+seg(B,D,o='thick,dashed,'+OR)+lab+dot(H,'H','above=2pt'),1.05)
# 17. lăng trụ
A,B,C=V(0,0,0),V(2.2,1.7,0),V(0,3.8,0); up=V(0,.0,3.6); M=B+up/2; N=C+up*2/3
fig3('nc-lang-tru',f'\\fill[orange!30,opacity=.75] {P(B)}--{P(M)}--{P(N)}--{P(C)}--cycle;\n\\fill[orange!18,opacity=.7] {P(A)}--{P(M)}--{P(B)}--cycle;\n'
 +seg(A,B,C)+seg(A,A+up)+seg(B,B+up)+seg(C,C+up)+seg(A+up,B+up,C+up,A+up)+seg(A,C,o='dashed')+seg(A,M,N,o='thick,'+OR)+seg(A,N,o='thick,dashed,'+OR)
 +dot(A,'A','left')+dot(B,'B','below')+dot(C,'C','right')+dot(A+up,"A'",'left')+dot(B+up,"B'",'below right')+dot(C+up,"C'",'right')+dot(M,'M','right')+dot(N,'N','right'))
# 18. tứ diện trong hộp (x=2,y=3,z=4 -> vẽ x theo chiều sâu)
x,y,z=2.4,3.3,3.9; o=V(0,0,0); X,Y,Z=V(x,0,0),V(0,y,0),V(0,0,z)
A_,B_,C_,D_=X+Z,Y+Z,X+Y,o  # bốn đỉnh không kề
fig3('nc-tu-dien-hop',box(o,X,X+Y,Y,Z,X+Z,X+Y+Z,Y+Z).replace('thick','gray').replace('dashed','dashed,gray')
 +f'\\fill[orange!25,opacity=.6] {P(A_)}--{P(B_)}--{P(C_)}--cycle;\n'+seg(A_,B_,C_,A_,o='very thick,'+OR)+seg(A_,D_,o='very thick,dashed,'+OR)+seg(B_,D_,o='very thick,dashed,'+OR)+seg(C_,D_,o='very thick,dashed,'+OR)
 +dot(A_,'A','left')+dot(B_,'B','above right')+dot(C_,'C','below right')+dot(D_,'D','above left')
 +f'\\node[left] at {P((X+o)/2)} {{$x$}};\n\\node[below] at {P(X+Y/2)} {{$y$}};\n\\node[right] at {P(Y+Z/2)} {{$z$}};\n')
# 19. đồ thị f' và đường thẳng
fig('nc-do-thi-fphay',r'''
\draw[->] (-3,0)--(3.2,0) node[below]{$x$};
\draw[->] (0,-3)--(0,3.4) node[left]{$y$};
\draw[dashed] (-2,0)--(-2,-2)--(0,-2) (2,0)--(2,2)--(0,2);
\draw[very thick,blue!70!black] plot[domain=-2.32:2.32,samples=100] (\x,{0.5*\x*\x*\x-\x});
\draw[thick,orange!90!black] (-2.7,-2.7)--(2.9,2.9);
\fill (-2,-2) circle (1.5pt) (2,2) circle (1.5pt) (0,0) circle (1.5pt);
\node[above] at (-2,0) {$-2$}; \node[below] at (2,0) {$2$};
\node[right] at (0,-2) {$-2$}; \node[left] at (0,2) {$2$};
\node at (0.2,-0.62) {$O$};
\node[blue!70!black,left] at (-0.75,0.85) {$y=f'(x)$};
\node[orange!90!black,right] at (2.65,2.45) {$y=x$};
''','scale=0.95')
# 20. hộp tọa độ: AB=2 theo x, AD=4 theo y, AA'=4 theo z
A,B,C,D=V(0,0,0),V(2,0,0),V(2,4,0),V(0,4,0); up=V(0,0,4); M=C+up/2
b=box(A,B,C,D,A+up,B+up,C+up,D+up); l=boxl(A,B,C,D,A+up,B+up,C+up,D+up)
sh=f'\\fill[orange!30,opacity=.75] {P(B)}--{P(D)}--{P(M)}--cycle;\n'
fig3('nc-hop-toa-do',sh+b+seg(B,M,D,o='thick,'+OR)+seg(B,D,o='thick,dashed,'+OR)+l+dot(M,'M','right'),.85)
ax=lambda o,p,k,lb,pos:f'\\draw[->,thick,{BL}] {P(p)}--{P(o+(p-o)*k)} node[{pos}]{{${lb}$}};\n'
fig3('nc-hop-toa-do-giai',sh+b+seg(B,M,D,o='thick,'+OR)+seg(B,D,o='thick,dashed,'+OR)+ax(A,B,1.75,'x','left')+ax(A,D,1.3,'y','below')+ax(A,A+up,1.25,'z','left')+l.replace(P(D)+' circle (1.4pt) node[right]',P(D)+' circle (1.4pt) node[above right]').replace('node[above]{$A\'$}','node[above right]{$A\'$}').replace('node[left]{$B$}','node[above left]{$B$}')+dot(M,'M','right'),.85)
# 21. chóp, mặt bên vuông góc đáy: AB theo x (A sau, B trước), C theo y
A,B,C,S,H=V(-1.5,0,0),V(1.5,0,0),V(0,2.9,0),V(0,0,2.9),V(0,0,0)
base=seg(S,B,o='thick')+seg(S,C,o='thick')+seg(B,C,o='very thick,'+BL)+seg(S,A,o='very thick,dashed,'+OR)+seg(A,B,o='dashed')+seg(A,C,o='dashed')
lab=dot(S,'S','above right')+dot(A,'A','above left')+dot(B,'B','below left')+dot(C,'C','below right')
fig3('nc-chop-toa-do',base+lab,1.15)
fig3('nc-chop-toa-do-giai',base+seg(S,H,o='dashed')+seg(H,C,o='dashed')+ax(H,B,1.6,'x','left').replace(P(H)+'--',P(H)+'--')+ax(H,C,1.3,'y','below')+ax(H,S,1.25,'z','left')+lab.replace('node[below left]{$B$}','node[above left]{$B$}')+dot(H,'H','left'),1.15)
# 22. tô màu
fig('nc-to-mau',r'''
\draw[thick] (0,0) circle (2.3);
\draw[thick] (0,0) circle (0.95);
\foreach \a in {45,135,225,315}\draw[thick] (\a:0.95)--(\a:2.3);
\node at (0,0) {giữa}; \node at (0,1.62) {1}; \node at (1.62,0) {2}; \node at (0,-1.62) {3}; \node at (-1.62,0) {4};
''')
# 23. sơ đồ cây livestream
fig('nc-cay-livestream',r'''
\tikzset{n/.style={draw,rounded corners=3pt,inner sep=4pt,fill=white}}
\node[n] (O) at (0,0) {Người xem};
\node[n] (G) at (3.4,1.5) {$G$: bấm giỏ}; \node[n] (N) at (3.4,-1.5) {$\overline G$: không bấm};
\node[n,fill=orange!25] (GC) at (7.2,2.2) {$C$: chốt}; \node[n] (GK) at (7.2,0.8) {$\overline C$};
\node[n,fill=orange!25] (NC) at (7.2,-0.8) {$C$: chốt}; \node[n] (NK) at (7.2,-2.2) {$\overline C$};
\draw (O)--(G) node[midway,above left]{$0{,}4$}; \draw (O)--(N) node[midway,below left]{$0{,}6$};
\draw (G.east)--(GC.west) node[midway,above]{$0{,}75$}; \draw (G.east)--(GK.west) node[midway,below]{$0{,}25$};
\draw (N.east)--(NC.west) node[midway,above]{$0{,}15$}; \draw (N.east)--(NK.west) node[midway,below]{$0{,}85$};
\node[right=3pt of GC,orange!90!black] {$0{,}3$}; \node[right=3pt of NC,orange!90!black] {$0{,}09$};
''','scale=0.9')
for n,b in T.items(): open(os.path.join(out,n+'.tex'),'w').write(b)
print(len(T),'hình')
