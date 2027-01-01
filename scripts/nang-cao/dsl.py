"""Đọc các tệp DSL (l10a…l12, cu, hsg10a…hsg12) thành danh sách dạng."""
import glob, os
HERE=os.path.dirname(os.path.abspath(__file__))
ORDER=['l10a','l10b','l10c','l11a','l11b','l12','cu','hsg10a','hsg10b','hsg11','hsg12']
def load():
    out=[]
    for name in ORDER:
        cur=ex=None
        for ln,raw in enumerate(open(f'{HERE}/{name}.txt',encoding='utf8'),1):
            s=raw.rstrip('\n').strip()
            if not s: continue
            def bad(m): raise SystemExit(f'{name}.txt:{ln}: {m}: {s[:80]}')
            if s.startswith('=== '):
                p=[x.strip() for x in s[4:].split('|')]
                if len(p)!=5: bad('tiêu đề')
                cur=dict(slug=p[0],g=int(p[1]),goal=p[2].split(','),t=p[3],short=p[4],out=None,tin=None,brief='',seen='',lead='',lessons=[],f=[],know=[],sign=[],think=[],step=[],trap=[],ex=[],file=name); out.append(cur); ex=None; continue
            if s.startswith('--- ex'):
                p=[x.strip() for x in s.split('|',2)]
                ex=dict(goal=p[1],t=p[2],q='',hints=[],steps=[],end='',look=[],tf=[],ans=None,fig=None,solFig=None,src=None,href=None,ask=None); cur['ex'].append(ex); continue
            k,sep,v=s.partition(': ')
            if ex is None:
                if k in('out','tin','brief','seen','lead'): cur[k]=v
                elif k=='lessons': cur['lessons']=[x.strip() for x in v.split(',')]
                elif k=='f':
                    a,b=v.split(' :: '); cur['f'].append((a.strip(),b.strip()))
                elif k in('know','sign','think','step','trap'): cur[k].append(v)
                else: bad('dòng lạ')
                continue
            if s.startswith('# '): ex['steps'].append(dict(h=s[2:],b=[])); continue
            if sep and k in('q','fig','solFig','src','href','ask','end'): ex[k]=v; continue
            if sep and k=='hint': ex['hints'].append(v); continue
            if sep and k=='look': ex['look'].append(v); continue
            if sep and k=='tf':
                a,b=v.split(' | ',1); ex['tf'].append((b.strip(),a.strip()=='Đ')); continue
            if sep and k=='ans':
                a=[x.strip() for x in v.split('|')]; ex['ans']=(float(a[0]),float(a[1]),a[2] if len(a)>2 else ''); continue
            if not ex['steps']: bad('chưa có bước')
            if s.startswith('$$ '): ex['steps'][-1]['b'].append(('m',s[3:].strip()))
            elif s.startswith('? '): ex['steps'][-1]['b'].append(('w',s[2:]))
            else: ex['steps'][-1]['b'].append(('p',s))
    return out
if __name__=='__main__':
    A=load(); print(len(A),'dạng',sum(len(a['ex']) for a in A),'ví dụ')
    for a in A:
        for e in a['ex']:
            if not e['end'] or not e['hints'] or not e['steps']: print('thiếu',a['slug'],e['t'])
            if e['ans'] is None and not e['tf'] and 'Chứng minh' not in e['q'] and 'Tìm tất cả' not in e['q']: print('không đáp số',a['slug'],e['t'])
