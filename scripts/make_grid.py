import json, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
d=json.load(open('docs/map/map-data.json'))
C={'none':'#d0e8e1','thin':'#fbefc5','weak':'#f6cf99','evidence':'#e99c88','discourse':'#9a9a9a'}
rows=list(d['rows']); risks=list(d['risks']); cell={c['id']:c for c in d['cells']}
top={r['cell'] for r in d['ranking'] if r['rank'] and r['rank']<=10}
fig=plt.figure(figsize=(13,9.2),dpi=150); ax=fig.add_axes([0.2,0.17,0.78,0.67]); ax.set_xlim(0,8); ax.set_ylim(8,0); ax.axis('off')
for j,r in enumerate(risks):
    nm=d['risks'][r]['name'].replace('Security and manipulation','Security and\nmanipulation').replace('Loss of oversight','Loss of\noversight').replace('Decision quality','Decision\nquality')
    ax.text(j+0.5,-0.08,f"{r}\n{nm}",ha='center',va='bottom',fontsize=9)
for i,ro in enumerate(rows):
    nm=d['rows'][ro]['name'].replace('Decentralized AI networks and agents','Decentralized AI networks\nand agents')
    ax.text(-0.05,i+0.5,f"{ro}  {nm}",ha='right',va='center',fontsize=9.5)
    for j,r in enumerate(risks):
        c=cell[ro+r]; ax.add_patch(Rectangle((j+0.02,i+0.02),0.96,0.96,color=C[c['gap']]))
        if ro+r in top: ax.add_patch(Rectangle((j+0.05,i+0.05),0.9,0.9,fill=False,lw=2.5,ec='#1a1a1a'))
        ax.text(j+0.5,i+0.4,str(c['n']),ha='center',va='center',fontsize=14,fontweight='bold',color='#222')
        ax.text(j+0.5,i+0.7,f"{c['n_emp']} tested" if c['n'] else 'none',ha='center',va='center',fontsize=8,color='#333')
        if c.get('flag'): ax.text(j+0.92,i+0.12,'!',ha='right',va='top',fontsize=11,fontweight='bold',color='#8b1a1a')
ax.plot([0,8],[6,6],color='#222',lw=1.2)
fig.text(0.2,0.955,f"AI and DAO governance: evidence gap map ({len(d['sources'])} sources, December 2026; coding corrections 7 Dec)",fontsize=13)
fig.text(0.13,0.115,'Large number = sources discussing this use and risk. "Tested" = how many of those are empirical studies.  ! = other fields offer relevant evidence but no good DAO study exists.\nRows A1–A6: AI used in DAO governance. Rows B1–B2: DAOs and decentralized networks governing AI.',fontsize=8)
L=[('none','No gap: 3+ sources and a Medium-rated study'),('thin','Thin: 1–2 sources'),('weak','Weak: all empirical studies rated Low'),('evidence','Evidence gap: talked about, never tested'),('discourse','Discourse gap: no sources found'),('top','Top 10 priority gap')]
for k,(g,t) in enumerate(L):
    x=0.17+(k//2)*0.29; y=0.06-(k%2)*0.025
    kw=dict(fill=False,lw=2,ec='#1a1a1a') if g=='top' else dict(color=C[g])
    fig.patches.append(Rectangle((x,y),0.018,0.014,transform=fig.transFigure,**kw)); fig.text(x+0.025,y,t,fontsize=9)
fig.savefig('docs/assets/img/egm-grid.png')
