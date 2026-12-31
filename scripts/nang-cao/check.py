"""Tính lại độc lập mọi đáp số: vét cạn, số học hoặc sympy, không dùng lời giải trong bài."""
import math, itertools, random, sys
from fractions import Fraction as F
import numpy as np, sympy as sp
from scipy.optimize import minimize, minimize_scalar, brentq
from dsl import load
C=math.comb; s=math.sqrt; pi=math.pi
R={}
def ck(slug,i):
    def d(fn): R[(slug,i)]=fn; return fn
    return d
def gmin(f,box,n=60):
    rnd=random.Random(1); best=1e18
    for _ in range(n):
        x0=[rnd.uniform(*b) for b in box]
        r=minimize(f,x0,method='Nelder-Mead',options=dict(xatol=1e-11,fatol=1e-12,maxiter=8000,maxfev=8000))
        best=min(best,r.fun)
    return best
@ck('parabol-thuc-te',0)
def _(): # vòm y=6-6x²/16, xe chiếm x∈[0.2;2.4]
    return min(6-6*x*x/16 for x in np.linspace(.2,2.4,2001))-.3
@ck('parabol-thuc-te',1)
def _(): return 2*sum(2+15*(x/30)**2+.2 for x in range(-25,26,5))
@ck('parabol-thuc-te',2)
def _(): return 100*min(math.hypot(x,x*x-3) for x in np.linspace(-3,3,600001))
@ck('parabol-tham-so',0)
def _():
    m,x=sp.symbols('m x'); r=[]
    # x²-4x-m=0
    S,P=4,-m; e=P+(4*P+2*m*S+m**2) # x1x2+y1y2, y=2x+m
    for v in sp.solve(e,m):
        if 4+v>0:
            a,b=sp.solve(x**2-4*x-v,x)
            if (a,2*a+v)!=(0,0) and (b,2*b+v)!=(0,0): r.append(v)
    assert len(r)==1; return r[0]
@ck('parabol-tham-so',1)
def _():
    xs=np.linspace(0,2,4001); return sum(1 for m in range(-60,60) if (xs**2-2*m*xs+m+2).min()>=-1e-9)
@ck('parabol-tham-so',2)
def _():
    b=1e9
    for m in np.linspace(-20,20,400001):
        if (m+1)**2-m*m-2>=-1e-12: b=min(b,4*(m+1)**2-2*(m*m+2))
    return b
def roots(f,a,b,n=200000):
    xs=np.linspace(a,b,n+1); r=[]
    y=[f(x) for x in xs]
    for i in range(n):
        if y[i]==0: r.append(xs[i])
        elif y[i]*y[i+1]<0: r.append(brentq(f,xs[i],xs[i+1]))
    if y[-1]==0: r.append(xs[-1])
    out=[]
    for v in r:
        if not out or abs(v-out[-1])>1e-7: out.append(v)
    return out
@ck('phuong-trinh-vo-ti',0)
def _():
    r=roots(lambda x:s(max(x+1,0))+s(2*x+3)-x*x+4,-1,50); assert len(r)==1,r; return r[0]
@ck('phuong-trinh-vo-ti',1)
def _():
    r=roots(lambda x:x*x+5*x+4-(x+5)*s(x*x+4),-60,60,240000); print('   nghiệm',r); return math.prod(r)
@ck('phuong-trinh-vo-ti',2)
def _():
    f=lambda x:x*x-10*x+29-s(x-1)-s(9-x)
    xs=np.linspace(1,9,800001); v=[f(x) for x in xs]; i=int(np.argmin(v)); assert abs(v[i])<1e-9; return xs[i]
@ck('he-phuong-trinh',0)
def _():
    x,y=sp.symbols('x y',real=True); S=sp.solve([x**2-3*x-2*y,y**2-3*y-2*x],[x,y]); print('   ',S); return sum(a+b for a,b in S)
@ck('he-phuong-trinh',1)
def _():
    x,y=sp.symbols('x y',real=True); S=sp.solve([x**2-x*y-2*y**2+x+y,x**2+x*y+3*y**2-27],[x,y]); print('   ',S); return len(set(S))
@ck('bat-dang-thuc',0)
def _(): return gmin(lambda v:5*v[0]+3*v[1]+12/v[0]+16/v[1] if min(v)>0 and v[0]+v[1]>=6 else 1e6+abs(v[0])+abs(v[1]),[(.1,8)]*2)
@ck('bat-dang-thuc',1)
def _():
    def f(v):
        a,b=v; c=6-a-b
        if min(a,b,c)<=0: return 1e6
        return a/(4+b*b)+b/(4+c*c)+c/(4+a*a)
    m=gmin(f,[(.1,3)]*2); assert m>=.75-1e-9 and abs(f((2,2))-.75)<1e-12; return None
@ck('bat-dang-thuc',2)
def _():
    v=[]
    for t in np.linspace(0,2*pi,2000001):
        c,d=math.cos(t),math.sin(t); r2=3/(1+c*d); v.append(r2*(1-c*d))
    return max(v)+min(v)
@ck('he-thuc-luong',0)
def _():
    # c²(a+b-c)=a³+b³-c³  -> cos C=1/2 ; thử số
    best=[]
    for A in np.linspace(.01,3.1,1500):
        for Cc in (pi/3,):
            B=pi-A-Cc
            if B>0: best.append((abs(math.sin(A)*math.sin(B)-.75),A))
    m=min(best); assert abs(m[1]-pi/3)<.01
    a,b,c=sp.symbols('a b c'); assert sp.factor(sp.expand(a**3+b**3-c**3-c**2*(a+b-c)-(a+b)*(a*a-a*b+b*b-c*c)))==0
    return None
@ck('he-thuc-luong',1)
def _():
    # A(0,0), B(10,0), hướng thuyền tạo với tia BA góc 120
    vx,vy=-15*math.cos(math.radians(120)),15*math.sin(math.radians(120))
    return 60*brentq(lambda t:math.hypot(10+vx*t,vy*t)-35*t,1e-6,10)
@ck('he-thuc-luong',2)
def _():
    # A gốc, AD dọc Ox: B, M đối xứng qua AD do AD⊥BM
    # AB=AM=x, góc nửa=u ; C=2M ; BM=2x sin u=8 ; D trên BC, tung độ 0
    def D(u):
        x=4/math.sin(u); B=(x*math.cos(u),4); Cc=(2*x*math.cos(u),-8)
        t=4/12; return B[0]+t*(Cc[0]-B[0])-8
    u=brentq(D,.05,1.5); x=4/math.sin(u); return (x*math.cos(u))**2+144
@ck('vecto',0)
def _():
    A,B,Cc=sp.Point(0,0),sp.Point(5,0),sp.Point(1,7); M=(B+Cc)/2; N=A+(Cc-A)*sp.Rational(2,3)
    P=sp.Line(M,N).intersection(sp.Line(A,B))[0]; return P.x/5
@ck('vecto',1)
def _():
    A,B,Cc=(0,0),(6,0),(3,3*s(3)); d=lambda p,q:(p[0]-q[0])**2+(p[1]-q[1])**2
    return gmin(lambda v:d(v,A)+2*d(v,B)+3*d(v,Cc),[(-5,9)]*2,8)
@ck('vecto',2)
def _():
    a,h=sp.symbols('a h',positive=True); A=sp.Matrix([0,h]);B=sp.Matrix([-a,0]);Cc=sp.Matrix([a,0]);H=sp.Matrix([0,0])
    u=Cc-A; D=A+u*((H-A).dot(u)/u.dot(u)); M=(H+D)/2; assert sp.simplify((M-A).dot(D-B))==0; return None
@ck('oxy',0)
def _():
    # đối xứng A qua hai phân giác nằm trên BC
    BC=sp.Line(sp.Point(1,5),sp.Point(5,7)); B=BC.intersection(sp.Line(sp.Point(0,0),sp.Point(1,1)))[0]; Cc=BC.intersection(sp.Line(sp.Point(0,4),sp.Point(1,4)))[0]
    A=sp.Point(5,1); I=sp.Point(4,4)
    # kiểm tra: I là tâm nội tiếp thật (khoảng cách tới 3 cạnh bằng nhau, nằm trong tam giác)
    T=sp.Triangle(A,B,Cc); assert T.incenter==I, T.incenter
    print('   B,C',B,Cc); return B.x+Cc.x
@ck('oxy',1)
def _():
    dm=math.hypot(1,2); return max(.5*2*s(16-d*d)*d for d in np.linspace(0,dm,400001))
@ck('oxy',2)
def _():
    cx,bx,by=sp.symbols('cx bx by',real=True); D=(-1,-1); res=[]
    # C(cx,5-2cx); B = C + quay ±90 của (D-C)
    cy=5-2*cx
    for sg in (1,-1):
        dx,dy=D[0]-cx,D[1]-cy; B=(cx-sg*dy,cy+sg*dx); A=(B[0]+dx,B[1]+dy); M=((A[0]+B[0])/2,(A[1]+B[1])/2)
        for v in sp.solve(2*M[0]+M[1]-5,cx):
            if cy.subs(cx,v)<0: res.append((B[0].subs(cx,v),B[1].subs(cx,v)))
    print('   ',res); assert len(res)==1; return sum(res[0])
@ck('nhi-thuc',0)
def _():
    x=sp.symbols('x'); return sp.Poly((1+2*x-x**2)**6,x).coeff_monomial(x**4)
@ck('nhi-thuc',1)
def _():
    r=[n for n in range(1,60) if sum(F(C(n,k),k+1) for k in range(n+1))==F(1023,10)]; assert len(r)==1; return r[0]
@ck('so-hoc',0)
def _():
    r=[(x,y) for x in range(-300,301) for y in range(-300,301) if x*x+x*y-2*y*y-x+y==5]; print('   ',r); return len(r)
@ck('so-hoc',1)
def _():
    r=[n for n in range(0,100000) if math.isqrt(n*n+3*n+11)**2==n*n+3*n+11]; assert len(r)==1,r; return r[0]
@ck('so-hoc',2)
def _(): assert (pow(2,2026,13)+pow(3,2026,13))%13==0
@ck('dirichlet',0)
def _():
    # kiểm tra bản nhỏ: 1..2n lấy n+1 số luôn có cặp chia hết; 1014=1013+1
    for n in range(1,7):
        for c in itertools.combinations(range(1,2*n+1),n+1): assert any(b%a==0 for a,b in itertools.combinations(c,2))
@ck('dirichlet',1)
def _():
    L=[F(1,k) for k in range(1,2027)]; random.Random(3).shuffle(L)
    while len(L)>1: a=L.pop();b=L.pop(random.randrange(len(L))) if len(L)>1 else L.pop(); L.append(a+b+a*b)
    return L[0]
@ck('dirichlet',2)
def _(): assert sum(range(1,2027))%2==1
def _circ(P,Q,S): return sp.Circle(P,Q,S)
@ck('hinh-phang',0)
def _():
    for A,B,Cc in [((1,6),(0,0),(7,0)),((2,5),(-1,0),(6,1))]:
        A,B,Cc=map(sp.Point,(A,B,Cc)); T=sp.Triangle(A,B,Cc); O=T.circumcenter
        E=sp.Line(A,Cc).projection(B); Fp=sp.Line(A,B).projection(Cc); assert (A-O).dot(E-Fp)==0
@ck('hinh-phang',1)
def _():
    for A,B,Cc in [((2,6),(0,0),(7,0)),((1,5),(-1,0),(6,1))]:
        A,B,Cc=map(sp.Point,(A,B,Cc)); T=sp.Triangle(A,B,Cc); assert A.distance(B)<A.distance(Cc)
        E=sp.Line(A,Cc).projection(B); Fp=sp.Line(A,B).projection(Cc); H=T.orthocenter; M=(B+Cc)/2
        O=T.circumcenter; O2=sp.Triangle(A,E,Fp).circumcenter; P=sp.Line(O,O2).projection(A)*2-A
        assert sp.Point.is_collinear(P,H,M)
@ck('mo-hinh-luong-giac',0)
def _(): return roots(lambda t:22-20*math.cos(2*pi*t/12)-32,0,60)[4]
@ck('mo-hinh-luong-giac',1)
def _():
    h=lambda t:10+4*math.sin(pi*t/6-pi/3); ts=np.linspace(0,24,2400001); v=10+4*np.sin(pi*ts/6-pi/3)
    peaks=[t for t in np.arange(0,24.0001,.5) if abs(h(t)-14)<1e-9]; hrs=(v>=12-1e-12).mean()*24; print('   ',v.max(),h(0),peaks,hrs)
    return [abs(v.max()-14)<1e-9,abs(h(0)-10)<1e-9,len(peaks)==2 and peaks[1]-peaks[0]==12,abs(hrs-10)<1e-3]
@ck('luong-giac-tham-so',0)
def _():
    # sin x=1 (nghiệm kép), tìm bằng đại số theo u=sin x
    u=sp.symbols('u'); us=sp.solve(1-2*u**2+3*u-2,u); t=set()
    for U in us:
        a=sp.asin(U)
        for k in range(-2,6):
            for v in (a+2*k*sp.pi,sp.pi-a+2*k*sp.pi):
                if 0<v<4*sp.pi: t.add(sp.nsimplify(v))
    print('   ',t); return sum(t)/sp.pi
@ck('luong-giac-tham-so',1)
def _():
    # đếm nghiệm chính xác theo u=sin x: 2u²-(2m+1)u+m=0
    def cnt(m):
        S=set(); d=F(2*m+1)**2-8*m; # (2m-1)²
        r=abs(2*m-1)
        for U in {F(2*m+1+r)/4,F(2*m+1-r)/4}:
            if abs(U)>1: continue
            if U==0: S|={'0','pi','2pi'}
            elif abs(U)==1: S|={('v',U)}
            else: S|={('a',U),('b',U)}
        return len(S)
    r=[m for m in [F(k,840) for k in range(-3000,3001)] if cnt(m)==3]; print('   ',r); return len(r)
@ck('day-truy-hoi',0)
def _():
    u=2
    for n in range(1,6): u=3*u-2*n+1
    return u
@ck('day-truy-hoi',1)
def _():
    u=F(1)
    for n in range(7): u=u/(3*u+2)
    return 1/u
@ck('gioi-han-day',0)
def _():
    u=1
    for n in range(200): u=s(2*u+3)
    return u
@ck('gioi-han-day',1)
def _():
    u=.25; S=0
    for n in range(4000):
        S+=1/(u+1); u=u*u+u
        if u>1e100: break
    return S
@ck('phuong-trinh-ham',0)
def _():
    M=sp.Matrix([[2,1],[1,2]]); return M.solve(sp.Matrix([3**2+6,(-2)**2-4]))[0]
@ck('phuong-trinh-ham',1)
def _():
    x,y=sp.symbols('x y')
    for f in (lambda t:t,lambda t:-t): assert sp.expand(f(x*f(y)+x)-x*y-f(x))==0
@ck('gioi-han-lien-tuc',0)
def _():
    x=sp.symbols('x'); r=set()
    for f in (7+12*(x-2),7+12*(x-2)+5*(x-2)**2): r.add(sp.limit((sp.sqrt(f+2)-x-1)/(x**2-4),x,2))
    assert len(r)==1; return r.pop()
@ck('gioi-han-lien-tuc',1)
def _():
    x=sp.symbols('x'); assert sp.limit(sp.sqrt(4*x**2+16*x+3)-2*x+1,x,sp.oo)==5; return 18
@ck('gioi-han-lien-tuc',2)
def _():
    for m in np.linspace(-100,100,2001):
        r=np.roots([m*m+1,0,-2*m*m,m*m-4]); assert any(abs(z.imag)<1e-9 for z in r)
@ck('thiet-dien',0)
def _():
    S,A,B,D=[sp.Matrix(v) for v in ([1,1,5],[0,0,0],[4,0,0],[1,3,0])]; Cc=B+D-A
    M=S+(B-S)*sp.Rational(2,3); N=(S+D)/2; n=(M-A).cross(N-A); t=sp.symbols('t'); return sp.solve(n.dot(S+t*(Cc-S)-A),t)[0]
def polyarea(P):
    c=np.mean(P,axis=0); n=np.cross(P[1]-P[0],P[2]-P[0]); n=n/np.linalg.norm(n); e=(P[0]-c)/np.linalg.norm(P[0]-c); g=np.cross(n,e)
    q=sorted(((math.atan2((p-c)@g,(p-c)@e),(p-c)@e,(p-c)@g) for p in P)); q=[(a,b) for _,a,b in q]
    return abs(sum(q[i][0]*q[(i+1)%len(q)][1]-q[(i+1)%len(q)][0]*q[i][1] for i in range(len(q))))/2
@ck('thiet-dien',1)
def _():
    V=[np.array(v,float)*4 for v in itertools.product((0,1),repeat=3)]
    # A(0,0,0) B(4,0,0) C(4,4,0) C'(4,4,4)
    M,N,P=np.array([2,0,0.]),np.array([4,2,0.]),np.array([4,4,2.]); n=np.cross(N-M,P-M); pts=[]
    for p,q in itertools.combinations(V,2):
        if np.count_nonzero(p-q)==1:
            a,b=n@(p-M),n@(q-M)
            if a*b<=0 and a!=b:
                z=p+(q-p)*a/(a-b)
                if not any(np.allclose(z,w) for w in pts): pts.append(z)
    print('   số đỉnh thiết diện',len(pts)); return polyarea(pts)
def dline(p,u,q,v):
    p,u,q,v=map(lambda w:np.array(w,float),(p,u,q,v)); n=np.cross(u,v); return abs((q-p)@n)/np.linalg.norm(n)
@ck('khoang-cach-goc',0)
def _(): # B gốc, A(2,0,0), C(0,2,0), S(2,0,2), M(0,1,0)
    return dline((2,0,0),(-2,2,0),(2,0,2),(-2,1,-2))
@ck('khoang-cach-goc',1)
def _():
    S=np.array([0,0,1.]);B=np.array([1.,0,0]);Cc=np.array([1.,1,0]);D=np.array([0,1.,0]); u=(Cc-S)/np.linalg.norm(Cc-S)
    p=lambda X:(X-S)-((X-S)@u)*u; a,b=p(B),p(D); return math.degrees(math.acos(a@b/np.linalg.norm(a)/np.linalg.norm(b)))
def vol(a,b,c,d): return abs(np.linalg.det(np.array([np.subtract(b,a),np.subtract(c,a),np.subtract(d,a)],float)))/6
@ck('the-tich',0)
def _(): # đáy diện tích 6 (vuông 3x4), cao 6
    A,B,Cc=(0,0,0),(3,0,0),(0,4,0); M=(3,0,3); N=(0,4,4); return vol(A,B,M,N)+vol(A,B,N,Cc)
@ck('the-tich',1)
def _():
    AB2=CD2=13; AC2=BD2=20; AD2=BC2=25
    M=sp.Matrix([[0,1,1,1,1],[1,0,AB2,AC2,AD2],[1,AB2,0,BC2,BD2],[1,AC2,BC2,0,CD2],[1,AD2,BD2,CD2,0]]); return sp.sqrt(M.det()/288)
@ck('xac-suat-doc-lap',0)
def _():
    p=[F(1,2),F(1,4),F(1,4)]; t=0
    for w in itertools.product((0,1),repeat=3):
        if sum(w)>=2: t+=math.prod(p[i] if w[i] else 1-p[i] for i in range(3))
    return t
@ck('xac-suat-doc-lap',1)
def _():
    def f(a,b): return 1 if a==3 else 0 if b==3 else F(3,5)*f(a+1,b)+F(2,5)*f(a,b+1)
    return f(0,0)
@ck('xac-suat-doc-lap',2)
def _():
    c=0
    for t in itertools.combinations(range(24),3):
        g=sorted([t[1]-t[0],t[2]-t[1],24-t[2]+t[0]])
        if g[2]==12 and g[0]!=g[1]: c+=1
    return F(c,C(24,3))
@ck('mu-logarit-tham-so',0)
def _():
    n=0
    for m in range(-200,11):
        d=m*m-m-6
        if d>0 and m-s(d)>0: n+=1
    return n
@ck('mu-logarit-tham-so',1)
def _(): return min((t*t+9)/(2*t) for t in np.linspace(1,2,100001))
@ck('ham-hop',0)
def _():
    fp=lambda x:x*(x-1)**2*(x-3); g=lambda x:(2*x-2)*fp(x*x-2*x)
    xs=np.linspace(-5.0003,7.0007,1200001); v=np.array([g(x) for x in xs]); return int((np.sign(v[1:])*np.sign(v[:-1])<0).sum())
@ck('ham-hop',1)
def _():
    x=sp.symbols('x'); fp=x**3/2-x; g=sp.integrate(fp-x,x); d=sp.diff(g,x)
    assert sp.solve(fp-x,x)==[-2,0,2]
    G=lambda v:g.subs(x,v); xs=[sp.Rational(k,10) for k in range(-20,21)]
    return [fp.subs(x,2)==2, all(d.subs(x,sp.Rational(k,10))<0 for k in range(1,20)), sp.diff(d,x).subs(x,2)<0, max(xs,key=G)==0]
@ck('cuc-tri-tham-so',0)
def _():
    m,x=sp.symbols('m x'); r=[]
    for v in sp.solve(-8-(2*(sp.Rational(2,3)*m-2)+m/3+1),m):
        f=x**3-3*x**2+v*x+1; a,b=sp.solve(sp.diff(f,x),x); P=[sp.Point(t,sp.simplify(f.subs(x,t))) for t in(a,b)]
        assert a.is_real; assert sp.simplify(sp.Line(*P).equation().subs({sp.Symbol('x',real=True):2,sp.Symbol('y',real=True):-8}))==0; r.append(v)
    return r[0]
@ck('cuc-tri-tham-so',1)
def _():
    def A(m): f=lambda x:x**3-3*m*x*x+2*m**3; x=2*m; return abs(0*f(x)-x*f(0))/2
    return brentq(lambda m:A(m)-162,.1,50)
@ck('ham-dac-trung',0)
def _():
    # quét x, giải y từ phương trình gốc
    b=1e9
    f=lambda x,y:math.log2((2*x+y)/(x*y))-x*y+2*x+y
    def P(x):
        r=[y for y in roots(lambda y:f(x,y),1e-3,60,3000)]; return min((x+y for y in r),default=1e9)
    return min(P(x) for x in np.linspace(1.05,6,496))
@ck('ham-dac-trung',1)
def _():
    n=0
    for y in range(-60,13):
        for x in range(0,2027):
            if abs(math.log2(2*x+4)+x-y-2.0**y+1)<1e-9: n+=1
    return n
@ck('ham-dac-trung',2)
def _():
    r=roots(lambda x:2**(x*x-3*x)-2**(x-3)+x*x-4*x+3,-5,8,130000); print('   ',r); return sum(r)
@ck('cuc-tri-oxyz',0)
def _():
    A,B=(2,2,2),(4,0,1); return gmin(lambda v:math.dist((1-2*v[0]-2*v[1],v[0],v[1]),A)+math.dist((1-2*v[0]-2*v[1],v[0],v[1]),B),[(-4,4)]*2,20)
@ck('cuc-tri-oxyz',1)
def _():
    A,B=(1,0,2),(-2,3,-1); p=lambda v:(v[0],2*v[0]+2*v[1]+10,v[1]); return gmin(lambda v:math.dist(p(v),A)**2+2*math.dist(p(v),B)**2,[(-4,4)]*2,20)
@ck('toa-do-hoa',0)
def _():
    B,D,M,A1=map(lambda v:np.array(v,float),((2,0,0),(0,4,0),(2,4,2),(0,0,4))); n=np.cross(D-B,M-B); return abs((A1-B)@n)/np.linalg.norm(n)
@ck('toa-do-hoa',1)
def _():
    A,B,Cc,S=(-1,0,0),(1,0,0),(0,s(3),0),(0,0,s(3)); return dline(S,np.subtract(A,S),B,np.subtract(Cc,B))
@ck('dem-cau-hinh',0)
def _(): return sum(1 for c in itertools.product(range(4),repeat=5) if all(c[0]!=c[i] for i in range(1,5)) and all(c[i]!=c[i%4+1] for i in range(1,5)))
@ck('dem-cau-hinh',1)
def _(): return sum(1 for p in itertools.permutations(range(1,10)) if (p[0]+p[1]+p[2])%3==0 and (p[3]+p[4]+p[5])%3==0)
@ck('bat-dang-thuc-dao-ham',0)
def _(): return min(1/(x**3+(1-x)**3)+1/(x*(1-x)) for x in np.linspace(.001,.999,2000001))
@ck('bat-dang-thuc-dao-ham',1)
def _():
    m=0
    for a in np.linspace(0,3,301):
        for b in np.linspace(0,3-a,151):
            c=3-a-b; m=max(m,a/(a*a+3)+b/(b*b+3)+c/(c*c+3))
    assert m<=.75+1e-12 and m>.7499
@ck('xac-suat',0)
def _():
    g,c1,c0=F(2,5),F(3,4),F(3,20); t=g*c1+(1-g)*c0; return [1-g==F(3,5),c0==F(85,100),t==F(39,100),g*c1/t>F(4,5)]
@ck('xac-suat',1)
def _(): return .95*.1*.05/(.95*.1*.05+.05*.9*.8)
@ck('toi-uu',0)
def _(): return min(50*(8-x)+130*math.hypot(x,3) for x in np.linspace(0,8,800001))
@ck('toi-uu',1)
def _(): return 60*min((2-x)/10+math.hypot(x,.3)/2 for x in np.linspace(0,2,800001))
@ck('to-hop',0)
def _(): return sum(1 for p in itertools.product(range(5,11),repeat=4) if sum(p)==30)
@ck('to-hop',1)
def _(): return sum(1 for p in itertools.product(range(3),repeat=8) if all(a!=b for a,b in zip(p,p[1:])))
@ck('oxyz',0)
def _(): return roots(lambda t:math.dist((8*t,6*t,10),(100-6*t,8*t,9))-20,0,30)[0]
@ck('oxyz',1)
def _():
    # tiếp điểm thật: lấy t, dựng 3 tiếp điểm, kiểm tra D đồng phẳng
    def g(t):
        M=np.array([t,t,6.]); d=np.linalg.norm(M); u=M/d; c=u*9/d; return (np.array([2,0,1.])-c)@u
    t=brentq(g,.01,10); return s(2*t*t+36)
@ck('quy-hoach',0)
def _():
    from scipy.optimize import linprog
    return linprog([8,6],A_ub=[[-3,-1],[-1,-2],[-2,-2]],b_ub=[-9,-8,-10],bounds=[(0,12)]*2).fun
@ck('quy-hoach',1)
def _(): return max(3*x+4*y for x in range(60) for y in range(60) if 2*x+y<=40 and x+2*y<=50)
@ck('tich-phan',0)
def _():
    V=lambda h:sp.integrate(10*sp.pi*sp.Symbol('y'),(sp.Symbol('y'),0,h)); h=sp.Symbol('h'); return 2000/sp.diff(V(h),h).subs(h,10)
@ck('tich-phan',1)
def _():
    x=sp.symbols('x'); return sp.pi*sp.integrate((6-(x-10)**2/50)**2,(x,0,20))/1000
@ck('cap-so',0)
def _():
    S0=81*s(3)/4; S=S0; n=3; a=S0/9
    for _ in range(300): S+=n*a; n*=4; a/=9
    return S
@ck('cap-so',1)
def _():
    b=0
    for k in range(1,6): b=(b+10*k)*1.06
    return b
bad=0; done=0
for a in load():
    for i,e in enumerate(a['ex']):
        k=(a['slug'],i); fn=R.pop(k,None)
        if fn is None: print('CHƯA KIỂM',k,e['t']); bad+=1; continue
        try: v=fn()
        except AssertionError as x: print('SAI (assert)',k,x); bad+=1; continue
        if e['tf']: ok=[bool(t) for t in v]==[b for _,b in e['tf']]; show=v
        elif e['ans']: v=float(v); ok=abs(v-e['ans'][0])<=e['ans'][1]; show=f"{v:.6g} so với {e['ans'][0]}"
        else: ok=True; show='mệnh đề chứng minh, thử số đúng'
        done+=1; bad+=not ok
        print('đúng' if ok else 'SAI ',k,show)
print('thừa',list(R)); print(done,'bài,',bad,'lỗi')
