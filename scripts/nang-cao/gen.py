"""Dựng dữ liệu Dạng nâng cao từ các tệp .txt. Dùng: python3 gen.py <thư mục src/data>"""
import sys, json, os
from dsl import load
out=sys.argv[1]
# Thứ tự hiện trong từng lớp: nền trước, HSG thuần sau.
THU_TU={10:['quy-hoach','to-hop','parabol-thuc-te','parabol-tham-so','phuong-trinh-vo-ti','he-phuong-trinh','bat-dang-thuc','he-thuc-luong','vecto','oxy','nhi-thuc','so-hoc','dirichlet','hinh-phang','duong-di','bu-tru','dem-hai-cach','hoan-vi','tro-choi','lat-gach','quy-trinh'],
 11:['mo-hinh-luong-giac','cap-so','mu-logarit-tham-so','gioi-han-lien-tuc','xac-suat-doc-lap','thiet-dien','khoang-cach-goc','the-tich','luong-giac-tham-so','day-truy-hoi','gioi-han-day','phuong-trinh-ham','truy-hoi-dem','trang-thai','xac-suat-hinh-hoc'],
 12:['ham-hop','toi-uu','oxyz','cuc-tri-oxyz','toa-do-hoa','tich-phan','xac-suat','dem-cau-hinh','cuc-tri-tham-so','ham-dac-trung','bat-dang-thuc-dao-ham','ki-vong']}
A={a['slug']:a for a in load()}
assert sorted(A)==sorted(sum(THU_TU.values(),[])), set(A)^set(sum(THU_TU.values(),[]))
J=lambda o:json.dumps(o,ensure_ascii=False)
def clean(d): return {k:v for k,v in d.items() if v not in (None,'',[])}
idx=[]
for g,ds in THU_TU.items():
    rows=[]
    for n,s in enumerate(ds,1):
        a=A[s]; assert a['g']==g,s
        idx.append(clean(dict(slug=s,g=g,n=n,t=a['t'],short=a['short'],goal=a['goal'],brief=a['brief'],ex=len(a['ex']),out=bool(a['out']) or None,tin=bool(a['tin']) or None)))
        ex=[]
        for e in a['ex']:
            d=dict(t=e['t'],goal=e['goal'],src=e['src'],href=e['href'],q=e['q'],fig=e['fig'],solFig=e['solFig'],hints=e['hints'],
                tf=[[t,b] for t,b in e['tf']],ask=e['ask'],steps=[dict(h=x['h'],b=[[k,v] for k,v in x['b']]) for x in e['steps']],end=e['end'],look=e['look'])
            if e['ans']:
                d.update(ans=e['ans'][0] if e['ans'][0]%1 else int(e['ans'][0]),tol=e['ans'][1],unit=e['ans'][2])
            ex.append(clean(d))
        rows.append(clean(dict(slug=s,out=a['out'],seen=a['seen'],tin=a['tin'],lead=a['lead'],lessons=a['lessons'],formulas=[dict(k=k,tex=t) for k,t in a['f']],
            know=a['know'],sign=a['sign'],think=a['think'],steps=a['step'],traps=a['trap'],ex=ex)))
    head=f"/** Dạng nâng cao lớp {g}: {len(ds)} dạng. Tệp này do scripts/nang-cao/gen.py dựng từ các tệp .txt cùng thư mục, sửa nội dung ở đó. */\nimport type {{ AdvBody }} from './advanced';\nexport const ADV{g}: AdvBody[] = [\n"
    open(os.path.join(out,f'advanced{g}.ts'),'w').write(head+''.join(J(r)+',\n' for r in rows)+'];\n')
open(os.path.join(out,'advancedIndex.ts'),'w').write("/** Mục lục các dạng nâng cao, do scripts/nang-cao/gen.py dựng. */\nimport type { AdvMeta } from './advanced';\nexport const ADV: AdvMeta[] = [\n"+''.join(J(r)+',\n' for r in idx)+'];\n')
print({g:len(d) for g,d in THU_TU.items()},'dạng,',sum(len(a['ex']) for a in A.values()),'bài mẫu')
for g in THU_TU: print(g,'dh',sum('dh' in A[s]['goal'] for s in THU_TU[g]),'hsg',sum('hsg' in A[s]['goal'] for s in THU_TU[g]))
