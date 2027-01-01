"""Bộ luyện 15 câu trả lời ngắn của từng dạng nâng cao, nguồn ở luyen/<slug>.txt.
  python3 luyen.py check [slug…]        tính lại mọi đáp số bằng đoạn ~chk của từng câu và soát hình thức
  python3 luyen.py tikz <thư mục tikz>  ghi các hình lt-<slug>-<số>.tex
  python3 luyen.py data <thư mục data>  ghi luyen/<slug>.ts và mục lục
`~sfig` là hình đi kèm lời giải, cùng cách viết với `~fig`.
Mỗi câu: `@ tên | mức (1 vận dụng, 2 vận dụng cao, 3 mức HSG)`, các dòng đề; `~fig tuỳ chọn` rồi mã TikZ; `~ans 12,5 | đơn vị`;
`~sol` lời giải (`$$ ` công thức đứng riêng, `? ` cách nghĩ); `~chk` đoạn Python đặt biến r bằng đáp số tính độc lập."""
import sys, os, re, json, glob, signal, math, itertools, fractions, functools, collections, random
from multiprocessing import Pool
HERE=os.path.dirname(os.path.abspath(__file__)); DIR=os.path.join(HERE,'luyen')
MAC=r'''\usetikzlibrary{decorations.pathreplacing}
\colorlet{xanh}{blue!70!black}\colorlet{cam}{orange!90!black}\colorlet{la}{green!45!black}\colorlet{do}{red!75!black}\colorlet{nen}{blue!9}\colorlet{vang}{yellow!35}\colorlet{xam}{gray!22}
\newcommand{\luoi}[2]{\draw[thick] (0,0) grid (#1,#2);}
\newcommand{\oso}[3]{\node at ({#1-0.5},{#2-0.5}) {#3};}
\newcommand{\too}[3]{\fill[#3] ({#1-1},{#2-1}) rectangle (#1,#2);}
\newcommand{\truc}[4]{\draw[->] (#1,0)--(#2,0) node[below]{$x$};\draw[->] (0,#3)--(0,#4) node[left]{$y$};\node[below left] at (0,0) {$O$};}
\newcommand{\diem}[3]{\node[circle,fill,inner sep=1.05pt,label={[inner sep=2pt]#2:{#3}}] at #1 {};}
\newcommand{\kt}[4]{\draw[<->,thin] #1--#2 node[midway,#4]{#3};}
\newcommand{\gv}[3]{\draw[thin] ($(#2)!2.2mm!(#1)$)--($($(#2)!2.2mm!(#1)$)+($(#2)!2.2mm!(#3)$)-(#2)$)--($(#2)!2.2mm!(#3)$);}
'''
def parse(path):
    slug=os.path.basename(path)[:-4]; intro=''; qs=[]; q=None; sec=None
    for ln,raw in enumerate(open(path,encoding='utf8'),1):
        s=raw.rstrip('\n'); t=s.strip()
        def bad(m): raise SystemExit(f'{slug}.txt:{ln}: {m}: {t[:80]}')
        if t.startswith('intro: ') and q is None: intro=t[7:]; continue
        if s.startswith('@ '):
            p=[x.strip() for x in s[2:].rsplit('|',1)]
            if len(p)!=2 or p[1] not in '123': bad('tiêu đề câu')
            q=dict(t=p[0],lv=int(p[1]),q=[],fig=None,opt='',sfig=None,sopt='',ans=None,unit='',sol=[],chk=[]); qs.append(q); sec='q'; continue
        if q is None:
            if t: bad('dòng lạ')
            continue
        if s.startswith('~fig'): q['fig']=[]; q['opt']=s[4:].strip(); sec='fig'; continue
        if s.startswith('~sfig'): q['sfig']=[]; q['sopt']=s[5:].strip(); sec='sfig'; continue
        if s.startswith('~ans'):
            p=[x.strip() for x in s[4:].split('|')]; q['ans']=p[0]; q['unit']=p[1] if len(p)>1 else ''; sec=None; continue
        if s.startswith('~sol'): sec='sol'; continue
        if s.startswith('~chk'): sec='chk'; continue
        if s.startswith('~'): bad('mục lạ')
        if sec=='chk': q['chk'].append(s); continue
        if not t: continue
        if sec=='q': q['q'].append(t)
        elif sec in('fig','sfig'): q[sec].append(s)
        elif sec=='sol': q['sol'].append(('m',t[3:].strip()) if t.startswith('$$ ') else ('w',t[2:]) if t.startswith('? ') else ('p',t))
        else: bad('dòng ngoài mục')
    return dict(slug=slug,intro=intro,qs=qs)
def files(only=()):
    return [f for f in sorted(glob.glob(DIR+'/*.txt')) if not only or os.path.basename(f)[:-4] in only]
val=lambda a: float(a.replace(',','.').replace('−','-'))
def env():
    import numpy as np, sympy as sp
    from scipy import optimize as opt, integrate
    e=dict(np=np,sp=sp,opt=opt,quad=lambda f,a,b:integrate.quad(f,a,b,limit=200)[0],F=fractions.Fraction,C=math.comb,fac=math.factorial,A=math.perm,
      product=itertools.product,perm=itertools.permutations,comb=itertools.combinations,cwr=itertools.combinations_with_replacement,
      Counter=collections.Counter,lru=functools.lru_cache,random=random,gcd=math.gcd,isqrt=math.isqrt,reduce=functools.reduce,math=math)
    for k in 'sqrt pi sin cos tan atan atan2 acos asin log exp floor ceil log10 log2 radians degrees hypot prod'.split(): e[k]=getattr(math,k)
    V=lambda *a: np.array(a,float)
    def gmin(f,a,b,n=4001):
        xs=np.linspace(a,b,n); ys=[f(x) for x in xs]; i=int(np.argmin(ys))
        return opt.minimize_scalar(f,bounds=(xs[max(i-1,0)],xs[min(i+1,n-1)]),method='bounded',options=dict(xatol=1e-12)).fun if 0<i<n-1 else ys[i]
    def nm(f,x0s,sign=1):
        return min((opt.minimize(lambda x:sign*f(x),x0,method='Nelder-Mead',options=dict(xatol=1e-10,fatol=1e-12,maxiter=20000,maxfev=40000)).fun for x0 in x0s))*sign
    e.update(V=V,gmin=gmin,gmax=lambda f,a,b,n=4001:-gmin(lambda x:-f(x),a,b,n),dot=lambda a,b:float(np.dot(a,b)),cross=np.cross,nrm=lambda a:float(np.linalg.norm(a)),
      root=lambda f,a,b:opt.brentq(f,a,b,xtol=1e-13),isprime=sp.isprime,nm=nm)
    return e
class Het(Exception): pass
def _al(*a): raise Het()
def run(job):
    slug,i,q=job; er=[]; at=f'{slug} {i+1:02d} {q["t"]}'
    txt=' '.join(q['q'])
    a=q['ans']
    if not a: return [at+': thiếu đáp số']
    if len(a)>4 or not re.fullmatch(r'-?\d+(,\d+)?',a): er.append(at+f': đáp số {a} không đúng kiểu 4 kí tự')
    if len(txt)<90: er.append(at+': đề quá ngắn')
    if len(q['sol'])<2: er.append(at+': lời giải quá ngắn')
    truoc=[q['sol'][j][1] for j in range(len(q['sol'])-1) if q['sol'][j+1][0]=='m']
    for s in q['q']+[x for k,x in q['sol'] if k!='m']:
        if s.count('$')%2: er.append(at+': lẻ dấu $: '+s[:60])
        for j,p in enumerate(s.split('$')):
            if j%2==0 and re.search(r'\\[a-z]|[_^]\{|\d\.\d',p): er.append(at+': lạ ngoài $: '+p[:60])
            if j%2 and re.search(r'\d\.\d',p): er.append(at+': dấu chấm thập phân: '+p[:60])
        if not re.search(r'[.?!:;,…)]$|\$$',s) and s not in truoc: er.append(at+': thiếu dấu cuối câu: '+s[-50:])
    for ft in ('\n'.join(q['fig'] or []),'\n'.join(q['sfig'] or [])):
        if ft.count('{')!=ft.count('}'): er.append(at+': lệch ngoặc hình')
    if not [l for l in q['chk'] if l.strip()]: return er+[at+': chưa có ~chk']
    signal.signal(signal.SIGALRM,_al); signal.alarm(40)
    try:
        g=env(); exec('\n'.join(q['chk']),g); r=float(g['r'])
        d=len(a.split(',')[1]) if ',' in a else 0; v=val(a)
        if abs(r-v)>0.5*10**-d+1e-9: er.append(at+f': SAI, máy tính {r}, ghi {a}')
        elif abs(r-v)>1e-6 and not re.search('làm tròn',txt): er.append(at+f': chưa yêu cầu làm tròn, máy {r}, ghi {a}')
        elif abs(r-v)<1e-6 and 'làm tròn' in txt: er.append(at+f': đề bảo làm tròn nhưng kết quả đúng bằng {a}')
        elif abs(r-v)>1e-6:
            w={0:'hàng đơn vị',1:'hàng phần mười',2:'hàng phần trăm',3:'hàng phần nghìn'}[d]
            if w not in txt: er.append(at+f': đáp số {d} chữ số thập phân nhưng đề không ghi "{w}"')
            if abs(abs(r-v)-0.5*10**-d)<2e-3*10**-d: er.append(at+f': sát ngưỡng làm tròn {r}')
    except Het: er.append(at+': chk quá 40 giây')
    except Exception as x: er.append(at+f': chk lỗi {type(x).__name__}: {x}')
    finally: signal.alarm(0)
    return er
def check(only):
    S=[parse(f) for f in files(only)]; er=[]
    for s in S:
        if len(s['qs'])!=15: er.append(f'{s["slug"]}: có {len(s["qs"])} câu')
        if not s['intro']: er.append(s['slug']+': thiếu intro')
        ts=[q['t'] for q in s['qs']]; er+= [f'{s["slug"]}: trùng tên {t}' for t in set(ts) if ts.count(t)>1]
    jobs=[(s['slug'],i,q) for s in S for i,q in enumerate(s['qs'])]
    with Pool(4) as p:
        for e in p.imap(run,jobs,chunksize=2): er+=e
    print('\n'.join(er)); n=sum(len(s['qs']) for s in S)
    print(f'{len(S)} bộ, {n} câu, {sum((q["fig"] is not None)+(q["sfig"] is not None) for s in S for q in s["qs"])} hình, {len(er)} lỗi')
    for s in S: print(s['slug'],''.join(str(q['lv']) for q in s['qs']),'hình',sum(q['fig'] is not None for q in s['qs']),'+',sum(q['sfig'] is not None for q in s['qs']),end='; ')
    print(); return len(er)
name=lambda s,i:f'lt-{s}-{i+1:02d}'
def tikz(out,only=()):
    n=0
    for f in files(only):
        s=parse(f)
        for i,q in enumerate(s['qs']):
            for k,o,d in (('fig','opt',''),('sfig','sopt','-g')):
                if q[k] is None: continue
                n+=1
                tex=MAC+'\\begin{tikzpicture}['+q[o]+']\n'+'\n'.join(q[k])+'\n\\end{tikzpicture}\n'
                p=os.path.join(out,name(s['slug'],i)+d+'.tex')
                if not os.path.exists(p) or open(p,encoding='utf8').read()!=tex: open(p,'w',encoding='utf8').write(tex)
    print(n,'hình')
def data(out):
    J=lambda o:json.dumps(o,ensure_ascii=False); d=os.path.join(out,'luyen'); os.makedirs(d,exist_ok=True); idx={}
    for f in files():
        s=parse(f); qs=[]
        for i,q in enumerate(s['qs']):
            o=dict(t=q['t'],lv=q['lv'],q=q['q'],ans=q['ans'],sol=[list(x) for x in q['sol']])
            if q['unit']: o['unit']=q['unit']
            if q['fig'] is not None: o['fig']=name(s['slug'],i)
            if q['sfig'] is not None: o['sfig']=name(s['slug'],i)+'-g'
            qs.append(o)
        idx[s['slug']]=len(qs)
        open(os.path.join(d,s['slug']+'.ts'),'w',encoding='utf8').write("/** Do scripts/nang-cao/luyen.py dựng từ luyen/"+s['slug']+".txt, sửa nội dung ở đó. */\nimport type { Bo } from '.';\nconst bo: Bo = {\n intro: "+J(s['intro'])+",\n qs: [\n"+''.join(J(x)+',\n' for x in qs)+"]};\nexport default bo;\n")
    print(len(idx),'bộ',sum(idx.values()),'câu')
if __name__=='__main__':
    c=sys.argv[1]
    if c=='check': sys.exit(1 if check(sys.argv[2:]) else 0)
    if c=='tikz': tikz(sys.argv[2],sys.argv[3:])
    if c=='data': data(sys.argv[2])
