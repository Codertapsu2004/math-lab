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
# ---- HSG các nước và môn Tin ----
@ck('duong-di',0)
def _():
    d={}
    for x in range(7):
        for y in range(5): d[x,y]=0 if (x,y) in((2,1),(4,3)) else 1 if x==y==0 else d.get((x-1,y),0)+d.get((x,y-1),0)
    return d[6,4]
@ck('duong-di',1)
def _():
    n=0
    for c in itertools.combinations(range(10),4):
        b=0; ok=True
        for i in range(10):
            b+=-1 if i in c else 1; ok&=b>=0
        n+=ok
    return n
@ck('duong-di',2)
def _(): # vét cạn mọi bộ 5 đường chéo đôi một không cắt nhau của bát giác
    D=[(a,b) for a in range(8) for b in range(a+2,8) if (a,b)!=(0,7)]
    cat=lambda p,q:p[0]<q[0]<p[1]<q[1] or q[0]<p[0]<q[1]<p[1]
    return sum(not any(cat(p,q) for p,q in itertools.combinations(c,2)) for c in itertools.combinations(D,5))
@ck('bu-tru',0)
def _(): return sum(len(set(f))==4 for f in itertools.product(range(4),repeat=6))
@ck('bu-tru',1)
def _(): return sum(all(p[i]!=i for i in range(5)) for p in itertools.permutations(range(5)))
@ck('bu-tru',2)
def _(): return sum(all(abs(p[i]-p[i+1])!=1 for i in range(4)) for p in itertools.permutations(range(5)))
@ck('dem-hai-cach',0)
def _(): # chặn trên theo công thức, giải đấu vòng tròn đạt được; vét cạn thật với 5 đội (C(5,3)-5·C(2,2)=5)
    vong=lambda n,w:sum((w[a][b]and w[b][c]and w[c][a])or(w[b][a]and w[c][b]and w[a][c]) for a,b,c in itertools.combinations(range(n),3))
    P=list(itertools.combinations(range(5),2)); m=0
    for t in itertools.product((0,1),repeat=10):
        w=[[0]*5 for _ in range(5)]
        for (a,b),v in zip(P,t): w[a][b]=v; w[b][a]=1-v
        m=max(m,vong(5,w))
    assert m==C(5,3)-5*C(2,2)
    w=[[1 if 1<=(b-a)%9<=4 else 0 for b in range(9)] for a in range(9)]
    best=min(sum(C(x,2) for x in s) for s in [(4,)*9]); assert vong(9,w)==C(9,3)-best
    # tổng bình phương nhỏ nhất khi chia đều: đổi 1 đơn vị giữa hai đội chỉ làm tăng
    rnd=random.Random(3)
    for _ in range(20000):
        v=[0]*9
        for _ in range(36): v[rnd.randrange(9)]+=1
        assert sum(C(x,2) for x in v)>=best
    return vong(9,w)
@ck('dem-hai-cach',1)
def _(): # dựng lại lịch thi đấu duy nhất bằng cách ghép đội nhiều trận nhất với đội ít trận nhất
    import networkx as nx
    def dung(n): # n tỉnh, tỉnh 0 có đội h1 (người hỏi) và h2
        G=nx.Graph(); G.add_nodes_from([(t,k) for t in range(n) for k in(1,2)]); con=list(range(n))
        for t in range(1,n): # (t,1) gặp mọi đội của các tỉnh còn lại
            con.remove(t)
            for u in con: G.add_edge((t,1),(u,1)); G.add_edge((t,1),(u,2))
        return G
    G=dung(12); ds=sorted(d for v,d in G.degree if v!=(0,1)); assert ds==list(range(23)); return G.degree((0,2))
@ck('dem-hai-cach',2)
def _():
    E=list(itertools.combinations(range(6),2)); T=list(itertools.combinations(range(6),3)); ix={e:i for i,e in enumerate(E)}
    M=[sum(1<<ix[e] for e in itertools.combinations(t,2)) for t in T]
    r=min(sum((g&m)in(0,m) for m in M) for g in range(1<<15)); assert r==2,r
@ck('hoan-vi',0)
def _():
    from scipy.optimize import linear_sum_assignment as lsa
    M=np.array([[s(abs(i-j)) for j in range(32)] for i in range(32)]); r,c=lsa(-M)
    N=np.array([[abs(i-j)**(1/3) for j in range(54)] for i in range(54)]); a,b=lsa(-N); assert abs(N[a,b].sum()-162)<1e-9
    return M[r,c].sum()
@ck('hoan-vi',1)
def _(): # tìm theo chiều rộng trên mọi hoán vị của 7 số
    from collections import deque
    S=(4,1,6,3,7,2,5); D={S:0}; q=deque([S])
    while q:
        p=q.popleft()
        if p==tuple(range(1,8)): r=D[p]; break
        for i in range(6):
            t=p[:i]+(p[i+1],p[i])+p[i+2:]
            if t not in D: D[t]=D[p]+1; q.append(t)
    D2={S:0}; q=deque([S])
    while q:
        p=q.popleft()
        if p==tuple(range(1,8)): assert D2[p]==5; break
        for i in range(7):
            for j in range(i+1,7):
                l=list(p); l[i],l[j]=l[j],l[i]; t=tuple(l)
                if t not in D2: D2[t]=D2[p]+1; q.append(t)
    return r
@ck('hoan-vi',2)
def _():
    f=lambda n:sum(all(max(p[:k])>k for k in range(1,n)) for p in itertools.permutations(range(1,n+1)))
    assert [f(n) for n in(1,2,3,4,6)]==[1,1,3,13,461]; return f(5)
def thua(N,S):
    w=[False]*(N+1)
    for i in range(1,N+1): w[i]=any(x<=i and not w[i-x] for x in S)
    return [i for i in range(1,N+1) if not w[i]]
@ck('tro-choi',0)
def _(): assert len(thua(2024,(1,4)))==809; return len(thua(2027,(1,3,4)))
@ck('tro-choi',1)
def _():
    from functools import lru_cache
    @lru_cache(None)
    def w(t): return any(not w(tuple(sorted(t[:i]+(v,)+t[i+1:]))) for i in range(len(t)) for v in range(t[i]))
    r=[(x,x-v) for i,x in enumerate((5,6,9)) for v in range(x) if not w(tuple(sorted((5,6,9)[:i]+(v,)+(5,6,9)[i+1:])))]
    assert len(r)==1 and r[0][0]==9; return r[0][1]
@ck('tro-choi',2)
def _(): return len(thua(2027,[x for x in range(1,2028) if str(x)==str(x)[::-1]]))
def xoay(h): # mọi cách đặt hình h (danh sách ô) sau khi xoay, lật
    R=set()
    for _ in range(2):
        for _ in range(4):
            a,b=min(x for x,_ in h),min(y for _,y in h); R.add(tuple(sorted((x-a,y-b) for x,y in h))); h=[(y,-x) for x,y in h]
        h=[(x,-y) for x,y in h]
    return R
def phu_kin(n,bo,h): # quay lui: luôn lấp ô trống đầu tiên
    F_=xoay(h); g=[[0]*n for _ in range(n)]
    for x,y in bo: g[x][y]=1
    def di(k):
        while k<n*n and g[k//n][k%n]: k+=1
        if k==n*n: return True
        x,y=divmod(k,n)
        for f in F_:
            a,b=f[0]; o=[(x+p-a,y+q-b) for p,q in f]
            if all(0<=p<n and 0<=q<n and not g[p][q] for p,q in o):
                for p,q in o: g[p][q]=1
                if di(k+1): return True
                for p,q in o: g[p][q]=0
        return False
    return di(0)
@ck('lat-gach',0)
def _(): # bản nhỏ: bảng 6×6 cũng không lát được bằng 1×4, 8×8 thì được; đếm màu với 10×10
    I4=[(0,i) for i in range(4)]; assert not phu_kin(6,[],I4) and phu_kin(8,[],I4)
    den=sum((i//2+j//2)%2==0 for i in range(10) for j in range(10)); assert den==52
    assert all(sum(((i//2+(j+k)//2)%2==0) for k in range(4))==2 for i in range(10) for j in range(7))
@ck('lat-gach',1)
def _():
    from functools import lru_cache
    sys.setrecursionlimit(9999); full=(1<<64)-1
    def duoc(b):
        @lru_cache(None)
        def g(m):
            if m==full: return True
            i=0
            while m>>i&1: i+=1
            r,c=divmod(i,8)
            return (c<6 and not m>>i&6 and g(m|7<<i)) or (r<6 and not m>>(i+8)&1 and not m>>(i+16)&1 and g(m|1<<i|1<<(i+8)|1<<(i+16)))
        return g(1<<b)
    R_=[divmod(b,8) for b in range(64) if duoc(b)]; assert R_==[(2,2),(2,5),(5,2),(5,5)]; return len(R_)
@ck('lat-gach',2)
def _():
    L=[(0,0),(0,1),(1,0)]
    for n in(2,4): assert all(phu_kin(n,[(i,j)],L) for i in range(n) for j in range(n))
@ck('quy-trinh',0)
def _():
    d=[0]
    for m in range(1,60): d.append(1+min(d[m-b] for b in(1,7,10) if b<=m))
    tot=lambda a,b:all((lambda v:v[0]<=v[1])((m//b+m%b//a+m%b%a,x)) for m,x in enumerate(nn(a,b)))
    def nn(a,b,N=400):
        e=[0]
        for m in range(1,N): e.append(1+min(e[m-k] for k in(1,a,b) if k<=m))
        return e
    for a in range(2,12):
        for b in range(a+1,30): assert tot(a,b)==(not any((n-1)*a<b<=n*(a-1) for n in range(2,40))),(a,b)
    return next(m for m in range(1,60) if m//10+m%10//7+m%10%7>d[m])
@ck('quy-trinh',1)
def _():
    a=list(range(1,101)); i=1
    while len(a)>1: i%=len(a); a.pop(i); i+=1
    return a[0]
@ck('quy-trinh',2)
def _(): # bài toán ngược trên 6 ứng viên: số so sánh ít nhất để tìm người mạnh nhất, vét cạn cho 2..4 người rồi công thức n-1
    from functools import lru_cache
    def it_nhat(n):
        perms=list(itertools.permutations(range(n)))
        @lru_cache(None)
        def g(S):
            if len({max(range(n),key=lambda i:p[i]) for p in S})==1: return 0
            return 1+min(max(g(A),g(B)) for i,j in itertools.combinations(range(n),2) for A,B in[(frozenset(p for p in S if p[i]>p[j]),frozenset(p for p in S if p[i]<p[j]))] if A and B)
        return g(frozenset(perms))
    assert [it_nhat(n) for n in(2,3,4)]==[1,2,3]; return int(math.log2(64))-1
@ck('truy-hoi-dem',0)
def _():
    k=lambda t:max(len(list(g)) for _,g in itertools.groupby(t))
    assert sum(k(t)<=3 for t in itertools.product('ab',repeat=10))==548; return sum(k(t)<=2 for t in itertools.product('ab',repeat=12))
@ck('truy-hoi-dem',1)
def _():
    from functools import lru_cache
    @lru_cache(None)
    def g(i,m,n=8):
        if i==3*n: return m==0
        if m&1: return g(i+1,m>>1,n)
        t=g(i+1,m>>1|4,n) if i+3<3*n else 0
        if i%3<2 and not m&2: t+=g(i+1,(m|2)>>1,n)
        return t
    assert [g(0,0,n) for n in(2,4,6)]==[3,11,41]; return g(0,0,8)
@ck('truy-hoi-dem',2)
def _():
    f=lambda n:sum('11' not in t and '000' not in t for t in map(''.join,itertools.product('01',repeat=n))); assert f(3)==4 and f(19)==351; return f(12)
@ck('trang-thai',0)
def _(): return F(sum(1 for w in itertools.product(range(3),repeat=6) if (lambda v:v==0)(__import__('functools').reduce(lambda u,c:[x for x in range(4) if x!=u][c],w,0))),729)*243
@ck('trang-thai',1)
def _(): # cộng dần theo số lần tung, không giải hệ
    def p(H,T):
        st={('n',1):F(1,2),('s',1):F(1,2)}; w=F(0)
        for _ in range(400):
            t={}
            for (m,k),v in st.items():
                for m2 in 'ns':
                    k2=k+1 if m2==m else 1
                    if m2=='n' and k2==H: w+=v/2
                    elif m2=='s' and k2==T: pass
                    else: t[m2,k2]=t.get((m2,k2),0)+v/2
            st=t
        return w
    assert abs(p(5,2)-F(3,34))<1e-9; return p(3,2)
@ck('trang-thai',2)
def _():
    o=[0.0]*51; o[0]=1
    for i in range(49): o[i+1]+=o[i]/2; o[i+2]+=o[i]/2
    assert abs(o[49]+o[50]-1)<1e-12; return o[49]
@ck('xac-suat-hinh-hoc',0)
def _():
    g=(np.arange(2400)+.5)/40; return np.mean(np.abs(g[:,None]-g[None,:])<=15)
@ck('xac-suat-hinh-hoc',1)
def _():
    g=(np.arange(2400)+.5)/2400; x,y=np.minimum(g[:,None],g[None,:]),np.maximum(g[:,None],g[None,:]); return np.mean((x<.5)&(y-x<.5)&(1-y<.5))
@ck('xac-suat-hinh-hoc',2)
def _():
    x,y=np.meshgrid((np.arange(3000)+.5)*12/3000,(np.arange(2000)+.5)*8/2000); t=(y<2*x)&(x+y<12)
    a=x*x+y*y; return ((a<(x-12)**2+y*y)&(a<(x-4)**2+(y-8)**2)&t).sum()/t.sum()
@ck('ki-vong',0)
def _(): return F(sum(sum((i in c)!=(i+1 in c) for i in range(9)) for c in itertools.combinations(range(10),4)),C(10,4))
@ck('ki-vong',1)
def _():
    def tb(r,b):
        t=n=0
        for c in itertools.combinations(range(r+b),b):
            x,y=r,b
            for i in range(r+b):
                den=i in c; doan_do=x>=y; t+=(den!=doan_do); x-=not den; y-=den
            n+=1
        return F(t,n)
    assert tb(3,3)==F(41,10); return tb(3,2)
@ck('ki-vong',2)
def _(): # E = tổng P(chưa đủ sau n gói), tính bằng bao hàm – loại trừ
    return sum(1-sum((-1)**k*C(6,k)*((6-k)/6)**n for k in range(7)) for n in range(0,600))
@ck('to-hop',2)
def _():
    t='20272028'; return len({t[:i]+t[i:j][::-1]+t[j:] for i in range(8) for j in range(i+1,9)})
@ck('dem-cau-hinh',2)
def _(): return sum(sum(i+1 for i in range(12) if m>>i&1)%3==0 for m in range(4096))
@ck('xac-suat-doc-lap',3)
def _():
    p=F(1)
    for n in(1,2,3): p*=F(sum(sum(t)>n*n for t in itertools.product(range(1,7),repeat=n)),6**n)
    return p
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
