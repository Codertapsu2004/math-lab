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
# ---- HSG các nước và môn Tin ----
o6=lambda c,x,y,a=1,b=1:f'\\fill[{c}] ({x},{y}) rectangle ({x+a},{y+b});\n'
# lưới đường, hai nút đang sửa
fig('nc-luoi-duong',r'\draw[gray!70] (0,0) grid (6,4);'+'\n'+rf'\draw[very thick,{BL}] (0,0)--(1,0)--(1,2)--(3,2)--(3,3)--(3,4)--(6,4);'+'\n'
 +''.join(f'\\fill[white] ({x},{y}) circle (.2); \\draw[{OR},very thick] ({x-.13},{y-.13})--({x+.13},{y+.13}) ({x-.13},{y+.13})--({x+.13},{y-.13}); \\node[below right,{OR}] at ({x+.06},{y-.04}) {{${l}$}};\n' for x,y,l in((2,1,'P'),(4,3,'Q')))
 +dot(V(0,0),'A','below left')+dot(V(6,4),'B','above right'),'scale=0.85')
# phép đối xứng qua y=-1
w=[1,-1,1,1,-1,-1,-1,1,1,1]; h=[0]
for a in w: h.append(h[-1]+a)
k=h.index(-1); h2=[-2-v for v in h[:k+1]]
fig('nc-phan-xa',r'\draw[gray!35] (0,-4) grid (10,3);'+'\n\\draw[->] (0,0)--(10.7,0); \\draw[->] (0,-4.3)--(0,3.5);\n'+rf'\draw[very thick,{OR},dashed] (-.3,-1)--(10.6,-1) node[right]{{$y=-1$}};'+'\n'
 +f'\\draw[very thick,{BL}] '+'--'.join(f'({i},{v})' for i,v in enumerate(h))+';\n'+f'\\draw[very thick,{G},densely dashed] '+'--'.join(f'({i},{v})' for i,v in enumerate(h2))+';\n'
 +f'\\fill (0,0) circle (.09) node[left]{{$0$}}; \\fill[{G}] (0,-2) circle (.09) node[left]{{$-2$}}; \\fill (10,{h[-1]}) circle (.09) node[right]{{$2$}}; \\fill[{OR}] ({k},-1) circle (.11);\n','scale=0.55')
# bát giác và tam giác chứa cạnh 1-8
p=[V(2.3*math.cos(math.radians(-112.5-45*i)),2.3*math.sin(math.radians(-112.5-45*i))) for i in range(8)]
fig('nc-bat-giac','\\fill[blue!10] '+'--'.join(P(p[i]) for i in(0,7,4))+'--cycle;\n'+seg(*p,p[0])+seg(p[0],p[4],o='very thick,'+BL)+seg(p[7],p[4],o='very thick,'+BL)
 +seg(p[0],p[2],o='dashed')+seg(p[2],p[4],o='dashed')+seg(p[4],p[6],o='dashed')+seg(p[0],p[7],o='very thick,'+OR)
 +''.join(f'\\fill {P(q)} circle (1.5pt); \\node at {P(q*1.14)} {{{i+1}}};\n' for i,q in enumerate(p)),'scale=1')
# sáu người: hai nhóm ba
q=[V(0,0),V(1.5,1.1),V(0,2.2)]; r=[V(5.2,0),V(3.7,1.1),V(5.2,2.2)]
fig('nc-sau-nguoi',''.join(seg(a,b,o='gray,dashed') for a in q for b in r)+''.join(seg(t[i],t[j],o='very thick,'+c) for t,c in((q,BL),(r,BL)) for i,j in((0,1),(1,2),(0,2)))
 +''.join(f'\\filldraw[fill=white,thick] {P(a)} circle (.17);\n' for a in q+r)
 +f'\\draw[very thick,{BL}] (.6,-.8)--(1.3,-.8) node[right,black]{{quen}}; \\draw[gray,dashed] (3,-.8)--(3.7,-.8) node[right,black]{{không quen}};\n','scale=0.95')
# nghịch thế là chỗ cắt: đổi chỗ dần từng cặp cạnh nhau, mỗi lần đổi là một chỗ cắt
t=[4,1,6,3,7,2,5]; lop=[list(t)]; cat=[]
while lop[-1]!=sorted(t):
    u=list(lop[-1]); i=0
    while i<6:
        if u[i]>u[i+1]: u[i],u[i+1]=u[i+1],u[i]; cat.append((i+.5,len(lop)-.5)); i+=2
        else: i+=1
    lop.append(u)
assert len(cat)==9
fig('nc-nghich-the',''.join(f'\\draw[thick,{BL}] '+'--'.join(f'({l.index(v)},{-.62*k})' for k,l in enumerate(lop))+';\n' for v in range(1,8))
 +''.join(f'\\fill[{OR}] ({x},{-.62*y:.3f}) circle (.085);\n' for x,y in cat)
 +''.join(f'\\node[above] at ({i},.02) {{{v}}}; \\node[below] at ({i},{-.62*(len(lop)-1)-.02:.2f}) {{{i+1}}};\n' for i,v in enumerate(t)),'scale=0.9')
# tô theo khối 2×2
fig('nc-khoi-2x2',''.join(o6('gray!45',2*a,2*b,2,2) for a in range(5) for b in range(5) if (a+b)%2==0)+'\\draw[gray!70] (0,0) grid (10,10);\n\\draw[thick] (0,0) rectangle (10,10);\n'
 +f'\\draw[very thick,{OR},fill=orange!35,fill opacity=.55,rounded corners=1.5pt] (1.1,7.1) rectangle (4.9,7.9) (6.1,2.1) rectangle (6.9,5.9);\n','scale=0.42')
# 21 thanh 1×3, bỏ ô (3,3)
H=[(1,1),(1,2),(3,4),(3,5)]; W=[]
for r_ in(1,2): W.append((r_,1,0))
for c_ in(4,5): W.append((1,c_,1))
for r_ in(4,5): W.append((r_,3,0))
for c_ in(1,2): W.append((3,c_,1))
for r_ in range(1,6): W.append((r_,6,0))
for c_ in range(1,9): W.append((6,c_,1))
MA=['cyan!28','orange!30','green!25','violet!20']
b3='\\draw[gray!50] (0,0) grid (8,8);\n'
for n_,(a,b,v) in enumerate(W):
    x,y=b-1,8-a; x2,y1=(x+1,y-2) if v else (x+3,y)
    b3+=f'\\filldraw[fill={MA[(n_ if n_<8 else n_+(n_-8)//5)%4]},thick,rounded corners=1.5pt] ({x+.06},{y1+.06}) rectangle ({x2-.06},{y+.94});\n'
b3+=f'\\fill[gray!75] (2.03,5.03) rectangle (2.97,5.97);\n\\draw[thick] (0,0) rectangle (8,8);\n'
b3+=''.join(f'\\node[above,font=\\scriptsize] at ({i+.5},8) {{{i+1}}}; \\node[left,font=\\scriptsize] at (0,{7.5-i}) {{{i+1}}};\n' for i in range(8))
fig('nc-thanh-3',b3,'scale=0.52')
# gạch chữ L trên 8×8, ô bị bỏ ở (1,6)
def chuL(x,y,n,bx,by,muc,ra):
    if n==1: return
    m=n//2; cx,cy=x+m,y+m; o=[]
    con=[]
    for dx in(0,1):
        for dy in(0,1):
            a,b=x+dx*m,y+dy*m
            if a<=bx<a+m and b<=by<b+m: con.append((a,b,bx,by))
            else: u,v=cx-1+dx,cy-1+dy; o.append((u,v)); con.append((a,b,u,v))
    ra.append((muc,o))
    for a,b,u,v in con: chuL(a,b,m,u,v,muc+1,ra)
ra=[]; chuL(0,0,8,1,5,0,ra)
def vien(o):
    S=set(o); e=[]
    for x,y in o:
        for (a,b,c,d,nx,ny) in((x,y,x+1,y,x,y-1),(x+1,y,x+1,y+1,x+1,y),(x+1,y+1,x,y+1,x,y+1),(x,y+1,x,y,x-1,y)):
            if (nx,ny) not in S: e.append((a,b,c,d))
    return e
fig('nc-chu-l',''.join(''.join(o6(['orange!55','cyan!30','green!12'][m],x,y) for x,y in o) for m,o in ra)+'\\fill[gray!75] (1,5) rectangle (2,6);\n'
 +'\\draw[thick] '+' '.join(f'({a},{b})--({c},{d})' for m,o in ra for a,b,c,d in vien(o))+';\n'+f'\\draw[very thick,{BL},dashed] (4,-.25)--(4,8.25) (-.25,4)--(8.25,4);\n\\draw[very thick] (0,0) rectangle (8,8);\n','scale=0.5')
# các khối đầu của hành lang 3 hàng
def gach(x,y,c,r,a,b): return f'\\filldraw[fill=orange!22,thick,rounded corners=1.5pt] ({x+c+.05},{y+r+.05}) rectangle ({x+c+a-.05},{y+r+b-.05});\n'
K2=[[(0,0,2,1),(0,1,2,1),(0,2,2,1)],[(0,2,2,1),(0,0,1,2),(1,0,1,2)],[(0,0,2,1),(0,1,1,2),(1,1,1,2)]]
K4=[[(0,1,1,2),(0,0,2,1),(2,0,2,1),(1,1,2,1),(1,2,2,1),(3,1,1,2)],[(0,0,1,2),(0,2,2,1),(2,2,2,1),(1,0,2,1),(1,1,2,1),(3,0,1,2)]]
b='';x=0
for k_ in K2: b+=''.join(gach(x,4.6,*u) for u in k_); x+=3.2
x=0
for k_ in K4: b+=''.join(gach(x,0,*u) for u in k_); x+=5.4
fig('nc-khoi-3',b+'\\node[right] at (-.1,8.15) {Khối dài 2: 3 cách};\n\\node[right] at (-.1,3.55) {Khối dài 4 không có vạch cắt: 2 cách};\n','scale=0.52')
# tứ diện và con kiến
A_,B_,C_,D_=V(1.9,3.1),V(0,.55),V(2.5,-.5),V(4.2,.9)
fig('nc-kien',seg(B_,D_,o='thick,dashed')+seg(A_,B_)+seg(A_,C_)+seg(A_,D_)+seg(B_,C_,D_)
 +''.join(f'\\draw[->,very thick,{OR}] {P(A_+(X-A_)*.1+n)}--{P(A_+(X-A_)*.42+n)} node[midway,{pos},font=\\footnotesize]{{$\\frac13$}};\n' for X,n,pos in((B_,V(-.13,.1),'above left'),(C_,V(.12,.02),'right'),(D_,V(.12,.13),'above right')))
 +dot(A_,'A','above')+dot(B_,'B','left')+dot(C_,'C','below')+dot(D_,'D','right'),'scale=1')
# sơ đồ trạng thái của bài tung đồng xu
nut=lambda x,y,t_,c='white':f'\\node[draw,thick,rounded corners=3pt,fill={c},minimum height=7mm,inner xsep=2.2mm] (n{t_[0]}) at ({x},{y}) {{{t_[1]}}};\n'
fig('nc-so-do-xu',nut(0,0,('b','Bắt đầu'))+nut(2.5,1.25,('x','1 ngửa'))+nut(5,1.25,('xx','2 ngửa'))+nut(7.4,1.25,('t','Thắng'),'green!22')+nut(3.75,-1.5,('y','1 sấp'))+nut(7.4,-1.5,('th','Thua'),'red!18')
 +f'\\begin{{scope}}[->,thick]\n\\draw[{BL}] (nb)--(nx); \\draw[{BL}] (nx)--(nxx); \\draw[{BL}] (nxx)--(nt);\n\\draw[{OR}] (nb) to[bend right=14] (ny); \\draw[{OR}] (nx) to[bend right=14] (ny); \\draw[{OR}] (nxx) to[bend left=14] (ny); \\draw[{OR}] (ny)--(nth);\n\\draw[{BL}] (ny) to[bend right=14] (nx);\n\\end{{scope}}\n'
 +f'\\draw[->,thick,{BL}] (-.6,-2.7)--(.2,-2.7) node[right,black]{{ra ngửa}}; \\draw[->,thick,{OR}] (2.3,-2.7)--(3.1,-2.7) node[right,black]{{ra sấp}}; \\node[right] at (4.9,-2.7) {{(mỗi mũi tên $\\frac12$)}};\n','scale=0.84')
# hẹn gặp nhau
fig('nc-hen-gap','\\fill[green!22] (0,0)--(1,0)--(4,3)--(4,4)--(3,4)--(0,1)--cycle;\n\\draw[->] (-.2,0)--(4.7,0) node[below]{$x$}; \\draw[->] (0,-.2)--(0,4.7) node[left]{$y$};\n\\draw[thick] (0,0) rectangle (4,4);\n'
 +f'\\draw[thick,{G}] (1,0)--(4,3) (0,1)--(3,4);\n\\draw[dashed] (0,0)--(4,4);\n\\node[below] at (1,0) {{15}}; \\node[below] at (4,0) {{60}}; \\node[left] at (0,1) {{15}}; \\node[left] at (0,4) {{60}}; \\node[below left] at (0,0) {{$O$}};\n\\node at (.98,3.5) {{không gặp}}; \\node at (3.05,.5) {{không gặp}}; \\node[fill=green!22,inner sep=1.5pt] at (2,2) {{gặp}};\n','scale=0.95')
# bẻ que
fig('nc-be-que','\\fill[green!25] (0,2)--(2,2)--(2,4)--cycle; \\fill[green!25] (2,0)--(2,2)--(4,2)--cycle;\n\\draw[->] (-.2,0)--(4.7,0) node[below]{$x$}; \\draw[->] (0,-.2)--(0,4.7) node[left]{$y$};\n\\draw[thick] (0,0) rectangle (4,4);\n\\draw[dashed] (0,0)--(4,4);\n'
 +f'\\draw[thick,{G}] (0,2)--(2,2)--(2,4)--cycle (2,0)--(2,2)--(4,2)--cycle;\n\\node[below] at (2,0) {{$\\frac12$}}; \\node[below] at (4,0) {{1}}; \\node[left] at (0,2) {{$\\frac12$}}; \\node[left] at (0,4) {{1}}; \\node[below left] at (0,0) {{$O$}};\n\\node[font=\\footnotesize] at (1.38,2.6) {{$\\frac18$}}; \\node[font=\\footnotesize] at (2.6,1.38) {{$\\frac18$}};\n','scale=0.95')
# miền gần A nhất
k_=.45; Z=lambda x,y:V(x*k_,y*k_)
fig('nc-vung-gan',f'\\fill[green!25] {P(Z(0,0))}--{P(Z(6,0))}--{P(Z(6,2))}--{P(Z(2,4))}--cycle;\n'+seg(Z(0,0),Z(12,0),Z(4,8),Z(0,0))+seg(Z(6,0),Z(6,2),o='thick,'+G)+seg(Z(2,4),Z(6,2),o='thick,'+G)+seg(Z(8,4),Z(6,2),o='thick,dashed')
 +right(Z(6,0),Z(0,0),Z(6,2),.16)+right(Z(2,4),Z(0,0),Z(6,2),.16)+dot(Z(0,0),'A(0;0)','below')+dot(Z(12,0),'B(12;0)','below')+dot(Z(4,8),'C(4;8)','above')+dot(Z(6,0),'N','below')+dot(Z(2,4),'P','left')+dot(Z(6,2),'O','below right'),'scale=1')
for n,b in T.items(): open(os.path.join(out,n+'.tex'),'w').write(b)
print(len(T),'hình')
