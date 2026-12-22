import glob,json,sys
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-tool-results/e230c902-badf-5935-b2cf-11349177e128/'
# id: (portal, file tag, alt, masks, hotspots) ; mask=(x0,y0,x1,y1[,rows]) ; hotspot=(regex, cx, cy[, w])
EN=[('^(Microsoft )?Entra ID$',60,166),('^Users$',52,237),('^Groups$',57,273),('^Roles & admins',78,450),('^Conditional Access$',86,593),('^(Security → )?Authentication methods$',99,699,150),('^App registrations',82,415),('^Devices$',57,308)]
IN=[('^Devices$',54,189),('^Apps$',48,217),('^Endpoint security$',79,246),('^Reports$',54,303),('^Groups$',53,360),('^Tenant administration$',90,389)]
S={
'entra-conditional-access':('entra','8ppd8l','Conditional Access policies in the Microsoft Entra admin center',[(500,158,1264,218,0,'#fff'),(502,250,1160,406),(500,458,1264,784,6)],EN+[('^Policies$',308,182),('^New policy$',548,143)]),
'entra-new-policy':('entra','3kxc7j','A blank new Conditional Access policy',[],[('^Name\\b',391,242,220),('^(Assignments$|Users( or workload identities)?$)',385,332,210),('^Target resources',348,389,150),('^Conditions$',328,503,150),('^(Access controls|Grant$)',323,601,150),('^((?!tab;).)*Report-only((?!tab;).)*$',306,742,90),('Enable policy: On|^On$',373,742,50),('^Create$',302,771)]),
'entra-policy-users':('entra','cgx3ue','Choosing users in a new Conditional Access policy',[],[('^Users( or workload identities)?$',385,335,230),('^Include: All users',582,324,100),('^Include: Directory roles',618,348,170),('^Include',566,267),('^Exclude',628,267),('^All users$',582,324,100),('^Select users and groups',618,348,170)]),
'entra-policy-resources':('entra','ux64rt','Choosing target resources in a new Conditional Access policy',[],[('^All resources',662,383,250),('^Resources \\(formerly',662,223,220)]),
'entra-policy-conditions':('entra','t81fto','Conditions in a new Conditional Access policy',[],[('^User risk',585,398,150),('^Sign-in risk',585,490,150)]),
'entra-policy-grant':('entra','qu1wev','The Grant panel in a new Conditional Access policy',[],[('^Block access',1062,363,120),('^Grant access',1062,386,120),('^Require multifactor',1090,423,190),('^Require authentication strength',1090,467,190),('^Require device to be marked',1090,510,190),('^Select$',1053,771,90)]),
'entra-auth-methods':('entra','wjvds3','Authentication methods in the Microsoft Entra admin center',[(268,95,500,110,0,'#fff'),(500,162,1250,212,0,'#fff'),(500,300,900,338,0,'#fff'),(770,512,1245,800,0,'#fff')],[('^(Security → )?Authentication methods$',99,699,150),('^Policies$',304,196,85),('^Passkey',585,527,160)]),
'entra-governance':('entra','qblrzo','Access reviews in the Microsoft Entra admin center',[],[('^Access Reviews$',312,747,110),('^New access review$',578,134,130),('^Catalogs$',311,276),('^(Entitlement management)$',334,311,170),('^Access packages?$',331,341),('^Control configurations$',346,427)]),
'entra-new-review':('entra','r8qlin','Starting a new access review',[],[('^Review access to a resource type',298,436,60)]),
'entra-sign-ins':('entra','6v2gjy','Sign-in logs in the Microsoft Entra admin center',[],[('^Columns',743,134,80),('^Add filters',618,219,100)]),
'entra-new-group':('entra','oen8xc','A blank new group form',[],[('^(Group type|Security, )',586,206,640),('Group name|^Name$',586,268,640),('roles can be assigned',415,387,300),('^Membership type',586,480,640),('^(Owners|No owners selected)$',321,537,120),('^Members$',327,588,130),('^Create$',309,757,85)]),
'entra-pim':('entra','3xn9dp','Privileged Identity Management in the Microsoft Entra admin center',[],[('^Microsoft Entra roles$',342,369,130),('^My roles$',311,219),('^Approve requests$',334,276)]),
'intune-devices':('intune','mcb211','Devices in the Microsoft Intune admin center',[(503,234,650,254),(722,234,865,254),(940,234,1080,254),(503,324,650,344),(722,324,865,344),(440,404,1264,800)],IN+[('^All devices$',266,195),('^Monitor$',260,252),('^By platform$',268,279),('^Windows$',284,309),('^Device onboarding$',287,449,130),('^Enrollment$',288,479),('^Manage devices$',280,506),('^Compliance$',290,565),('^Scripts and remediations$',323,622,150)]),
'intune-compliance':('intune','way2bd','Compliance policies in the Microsoft Intune admin center',[(440,184,1264,345),(440,493,1264,672,4),(1150,355,1262,376,0,'#fff')],[('^Create policy$',507,365,100)]),
'intune-platform':('intune','6hd5t6','Choosing the platform for a compliance policy',[(440,184,757,345),(440,430,757,740)],[('(Platform: )?Windows 10 and later$',841,335,170)]),
'intune-profile-type':('intune','q64kov','Choosing the policy type for a compliance policy',[(440,184,757,345),(440,430,757,740)],[('^Software Compliance Policy',875,217,190),('^Windows 10/11 compliance',871,274,220),('^Create$',813,765)]),
'intune-policy-basics':('intune','jz03th','The first page of a new Windows compliance policy',[],[('^Basics',665,188,440),('^Next$',345,771,70)]),
'intune-policy-settings':('intune','hyv1pb','Compliance settings in a new Windows compliance policy',[],[('^Compliance settings$',384,152,140),('^Device Health$',295,227,110),('^(Device Properties)',305,260,130),('^System Security$',300,326,120),('^Microsoft Defender for Endpoint$',346,359,200)]),
'intune-device-health':('intune','x1bwt1','Device Health settings in a new Windows compliance policy',[],[('BitLocker',570,375,180),('Secure Boot',570,409,180)]),
'intune-system-security':('intune','keilep','System Security settings in a new Windows compliance policy',[],[('^Device Security$',299,247,110),('Firewall: Require',570,279,180),('Antimalware: Require',570,470,180)]),
'intune-noncompliance':('intune','1iif6d','Actions for noncompliance in a new Windows compliance policy',[],[('^Actions for noncompliance$',562,152,180),('^Mark device noncompliant',307,256,160),('^Schedule \\(days',450,226,130),('^Assignments$',825,152,90),('^Review \\+ create$',951,152,110),('^Next$',345,771,70)]),
'intune-enrollment':('intune','ghczco','Windows enrollment options in the Microsoft Intune admin center',[],[('^Windows( tab)?$',488,146,60),('^Automatic Enrollment$',572,316,140),('^Device platform restriction',586,460,165),('^Device limit restriction$',574,508,145),('^(Device association)$',520,715,130)]),
'intune-windows':('intune','2dhin0','Windows devices in the Microsoft Intune admin center',[(440,184,1264,570,8),(1190,136,1264,156)],[('^Manage updates$',282,705,110),('^Windows updates$',305,735,115),('^Enrollment$',288,252)]),
'intune-endpoint-security':('intune','zsbebh','Endpoint security in the Microsoft Intune admin center',[(440,364,1264,450,3)],[('^Endpoint security$',79,246),('^Security baselines$',305,252),('^Endpoint Privilege Management$',306,430,120),('^Endpoint detection and response$',320,472,140),('^Attack surface reduction$',298,543,110),('^Account protection$',309,579),('^Device compliance$',308,607),('^Microsoft Defender for Endpoint$',318,757,140)]),
'intune-asr':('intune','zsbebh','Attack surface reduction policies in the Microsoft Intune admin center',[(440,364,1264,450,3)],[('^Create policy$',511,271,100)]),
'intune-apps':('intune','i9ucu2','Apps in the Microsoft Intune admin center',[(440,404,1264,505)],[('^Apps$',48,217),('^Monitor$',260,223),('^Windows$',284,280),('^Android or iOS',281,366),('^(App protection policies|Protection)$',286,451,90),('^Discovered apps$',526,594,120)]),
'purview-labels':('purview','w1wvcu','Sensitivity labels in Microsoft Purview',[(324,136,1226,218,0,'#fff'),(324,234,1226,282,0,'#fff'),(324,338,1226,372,0,'#fff'),(1160,392,1226,414,0,'#fff'),(490,458,1226,700,0,'#fff'),(324,490,490,700,0,'#fff')],[('^Sensitivity labels$',148,261),('^\\+ Create( a label)?$',372,402,80),('^Label$',374,472,70),('^Publish labels?$',476,402,110)]),
'purview-label-policies':('purview','ekfcnn','Label policies in Microsoft Purview',[(1160,284,1210,304,0,'#fff'),(320,358,1220,392,1)],[('^Information Protection$',148,111,110),('^Sensitivity labels$',148,261),('^(Publishing policies|Policies)$',124,296),('^Label policies$',172,319,150),('^Auto-labeling policies$',163,347,130),('^Publish label$',382,294,105),('^Explorers$',128,488),('^Classifiers$',130,453)]),
'purview-dlp':('purview','zz26n4','Data loss prevention policies in Microsoft Purview',[(324,178,1226,602,0,'#fff'),(860,622,912,646,0,'#fff'),(324,694,1262,784,3,'#fff')],[('^Data Loss Prevention$',141,108,110),('^Policies$',134,189),('^\\+ Create policy$',382,633,110)]),
'purview-dlp-template':('purview','73ryed','Choosing a template for a data loss prevention policy',[],[('^Custom$',518,615,160),('^Custom policy$',765,463,110),('^Locations$',93,301),('^Policy settings$',106,354),('^Policy mode$',101,408),('^Next$',432,780,60)]),
'defender-secure-score':('defender','hukksb','Secure Score in the Microsoft Defender portal',[(380,655,800,800)],[('^Overview$',423,522),('^Your secure score$',433,642,120),('^Include$',733,644,75),('^Recommended actions$',549,522,160),('^History$',666,522),('^Metrics & trends$',765,522,125)]),
'defender-actions':('defender','b4fztu','Recommended actions in Secure Score',[(118,663,1198,800,3),(806,592,866,612,0,'#fff'),(112,440,410,500,0,'#fff')],[('^Filter$',1062,602,60),('^Status: To address$',763,643,60)]),
'defender-features':('defender','e9toik','Optional features for endpoints in the Microsoft Defender portal',[(414,286,500,308,0,'#fff'),(414,449,500,473,0,'#fff'),(414,602,500,626,0,'#fff'),(414,702,500,726,0,'#fff')],[('^General$',161,262,70),('^Advanced features$',201,342,130),('^Device groups$',191,615,110),('^Save preferences$',485,781,130)]),
'sharepoint-governance':('sharepoint','gzpiiq','Data access governance in the SharePoint admin center',[(249,452,390,488)],[('^Reports$',63,438),('^Data access governance$',108,470,150),('^Sharing links$',311,562,90),('^View reports$',328,678,108),('^Policies$',63,296),('^Migration Manager$',69,403,80)]),
'sharepoint-sites':('sharepoint','fm381y','Active sites in the SharePoint admin center',[(1056,140,1245,176),(270,146,640,186,0,'#fff'),(262,296,1228,785,10),(1228,296,1266,660,0)],[('^Sites$',55,132),('^Active sites$',73,165)]),
}
from more import *
def after(k,d):
    global S
    o={}
    for a,b in S.items():
        o[a]=b
        if a==k: o.update(d)
    S=o
after('entra-pim',EXTRA_ENTRA);after('intune-apps',EXTRA_INTUNE);after('purview-dlp-template',EXTRA_PURVIEW)
S={**{k:v for k,v in S.items() if v[0]!='defender'},'defender-settings':EXTRA_DEFENDER['defender-settings'],**{k:v for k,v in S.items() if v[0]=='defender'},'defender-menu':EXTRA_DEFENDER['defender-menu'],'defender-assets':EXTRA_DEFENDER['defender-assets'],**MORE}
def load(tag):
    f=glob.glob(D+f'*{tag}*');assert len(f)==1,(tag,f);im=Image.open(f[0]).convert('RGB');assert im.size==(1280,800),(tag,im.size);return im
def mask(im,m):
    d=ImageDraw.Draw(im);x0,y0,x1,y1=m[:4]
    bg=im.getpixel((min(x0+2,1279),y0+1)); 
    if len(m)>5: bg=m[5]
    d.rectangle((x0,y0,x1,y1),fill=bg)
    n=m[4] if len(m)>4 else 0
    if n:
        h=(y1-y0)/n
        for k in range(n):
            cy=y0+h*(k+.5)
            for a,b in((.02,.28),(.38,.55),(.68,.8)):
                d.rounded_rectangle((x0+(x1-x0)*a,cy-5,x0+(x1-x0)*b,cy+5),5,fill=(226,229,234))
def account(im,portal):
    d=ImageDraw.Draw(im);x={'entra':1080,'intune':1080,'m365':1000}.get(portal,1134)
    d.rectangle((x,0,1279,34 if portal in('entra','intune') else 41),fill=im.getpixel((x-2,3)))
if __name__=='__main__':
    import os;os.makedirs('out',exist_ok=True);os.makedirs('dbg',exist_ok=True)
    for k,(p,t,alt,ms,hs) in S.items():
        im=load(t)
        account(im,p)
        if p=='pauto': ImageDraw.Draw(im).rectangle((800,2,990,40),fill=im.getpixel((795,5)))
        for m in ms: mask(im,m)
        im.save(f'out/{k}.png')
        d=ImageDraw.Draw(im)
        for h in hs:
            w=h[3] if len(h)>3 else max(60,int(len(h[0].replace('^','').replace('$','').split('|')[0])*7+16))
            d.rectangle((h[1]-w/2,h[2]-14,h[1]+w/2,h[2]+14),outline=(255,0,0),width=2)
        im.save(f'dbg/{k}.png')
    ks=list(S)
    for i in range(0,len(ks),6):
        sh=Image.new('RGB',(1920,1800))
        for j,k in enumerate(ks[i:i+6]): sh.paste(Image.open(f'dbg/{k}.png').resize((960,600),1),(j%2*960,j//2*600))
        sh.save(f'dbg/_{i//6}.jpg',quality=88)

    CTX=json.load(open('ctx.json'))
    os.makedirs('/home/claude/unified-hive-website/public/portal',exist_ok=True)
    o=[]
    for k,(p,t,alt,ms,hs) in S.items():
        Image.open(f'out/{k}.png').save(f'/home/claude/unified-hive-website/public/portal/{k}.webp',quality=82,method=6)
        o.append(dict(id=k,portal=p,alt=alt,ctx=CTX.get(k,''),spots=[[h[0],h[1],h[2],h[3] if len(h)>3 else max(60,int(len(h[0].replace('^','').replace('$','').split('|')[0])*7+16))] for h in hs]))
    json.dump(o,open('screens.json','w'))
