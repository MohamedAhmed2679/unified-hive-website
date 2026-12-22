import fs from 'fs';
const R='/home/claude/unified-hive-website/src/content/seo/';
const {campaignPosts}=await import(R+'campaignPosts.js');const B=await import(R+'blogPosts.js');
const sc=JSON.parse(fs.readFileSync('screens.json'));
sc.forEach(s=>{s.re=new RegExp(s.ctx,'i');s.sp=s.spots.map(x=>[new RegExp(x[0],'i'),...x.slice(1)])});
const P=[
['pauto',/^Power Automate|^My flows|^\+ →|^Add an action|^Flow →|^HTTP action|^Save → Purchase|^Switch|^Parse JSON|^Client Onboarding|^Solution ‘|^Add existing/],
['lists',/^Microsoft Lists|^Equipment|^Add column|^Warranty ends|^Filter → (Approval|Warranty)|^Your (list|request)|^Settings → Library|^More library|^Versioning/],
['none',/Exchange Management|Exchange SE|Google|DNS|Outlook|Windows (Settings|PowerShell)|Registry|Copilot Dashboard|^Planner|Microsoft Forms|Command Prompt|Azure portal|Management Shell| sheet|DEMO-PC|Plan-fit|Savings|Microsoft Learn|^Test laptop|^On the device|My Sign-Ins|^Security info|^Migrat|^Copy to migr|^Local agents|Remote Help (app|toolbar)|^Diagnostic|^Library →|^Word|SharePoint (→|lab)|^Hybrid|^System Properties|^Setup Completed|^Device or app|^Exclusion|^Microsoft Teams|^‘Post|^Second post|^API perm|^Certificates|^Form →|^Delay|^After the|^Device prep|^AI-agent/],
['teams',/Teams admin|^Voice → |^Users → Manage users/],
['ppac',/Power Platform admin|^Language, URL|^Repeat with ‘Ops|^Pre-built|^Custom connectors/],
['exchange',/Exchange admin|^Select the migration type|^Set a migration endpoint|^Add user mailboxes|^Endpoint ‘Gmail|^Schedule → Save|^Prerequisites for Google/],
['m365',/365 admin|^Billing|^Users → Active|^Settings → (Org|Microsoft 365)|^Reports → Usage|^Pay-as-you-go|^Microsoft 365 Backup/],
['entra',/Entra admin|^Entra ID|^ID Governance|^ID Protection|Privileged Identity|^Entitlement|Conditional Access|^New group|^Global Administrator|^Role settings|^Groups → New/i],
['intune',/Intune|^Endpoint security|^Devices( →|$)|^Update ring|^Tenant administration|^User experience settings|^Quality updates|^Manage quality|^Apps →/i],
['purview',/Purview|^Data Loss Prevention|^Information Protection|^Sensitivity labels|^Auto-labeling/i],['defender',/Defender portal|^Secure Score/i],['sharepoint',/SharePoint admin/i]];
const portal=t=>P.find(p=>p[1].test(t))?.[0];
const BAD=[[/Managed apps/,/^Windows$/],[/^Select the migration type/,/^Next/],[/Call queues|Shared calling|Calling policies|Caller ID/,/^Add/],[/Compliance settings → Mark/,/^Compliance settings/],[/^Reports → Windows updates/,/^Windows updates/],[/New solution|New Form|registration/,/^Create/],[/search ‘LIC/,/^Microsoft 365 Business Premium/]];
const WRAP=new Set(['m365','exchange','teams','ppac','pauto','lists','defender']);
const out={},log=[],miss=[];let tot=0,hit=0,rowsT=0,rowsH=0;
const posts=[...campaignPosts,...Object.values(B).filter(Array.isArray).flat()];
const seen=new Set();
for(const p of posts){ if(seen.has(p.slug))continue;seen.add(p.slug);
 const ols=[];const w=o=>{if(Array.isArray(o))o.forEach(w);else if(o&&typeof o=='object'){if(o.ol)ols.push(o.ol);Object.entries(o).forEach(([k,v])=>k!='ol'&&w(v))}};w(p);
 for(const ol of ols){let cur=null;
  for(const s of ol){if(typeof s!='string')continue;const m=s.match(/^(.*?)\. Go to (.+?)\.(?:\s+(.*))?$/);if(!m)continue;tot++;
   const path=m[2];const rows=path.split(' → ').map(x=>x.trim()).filter(Boolean);
   let last=null,continueRow=false;const r=[];let dead=false;
   const f=portal(rows[0])||portal(path);if(f)cur=f;
   rows.forEach((x,i)=>{
     const own=portal(x);if(own&&i>0&&/admin center|portal/i.test(x)){cur=own;last=null}
     let sw=null;if(cur=='intune'&&/^All groups$|^New group$/.test(x)){cur='entra';last=null;sw='Shown in Entra. Intune opens the same list and form.'}
     const prev=rows[i-1]||'';
     // a second trail in the same step ("...; Devices")
     let t=x;
     let c=null;
     const nx={'intune|Apps':'intune-apps','entra|Authentication methods':'entra-auth-methods','teams|Auto attendants':'teams-auto-attendants'}[cur+'|'+prev];if(nx)last=sc.find(z=>z.id==nx);
     if(cur&&cur!='none'&&!BAD.some(b=>b[0].test(path)&&b[1].test(x))){const L=sc.filter(z=>z.portal==cur&&z.re.test(path));
       const from=last?[last,...L.filter(z=>sc.indexOf(z)>sc.indexOf(last)),...L.filter(z=>z.id=='entra-new-policy'),...(WRAP.has(cur)?L:[])].flat():L;
       if(/Content contains/.test(path))continueRow=true;else continueRow=false;
       for(const z of from){const q=z.sp.find(y=>y[0].test(t));if(q&&!(continueRow&&/^Sensitivity labels/.test(t))&&!(t=='Users'&&z.id=='entra-conditional-access'&&/Conditional Access/.test(path))){c=[z.id,q[1],q[2],q[3]];last=/^New policy$/.test(t)?sc.find(a=>a.id=='entra-new-policy'):z;break}}}
     if(c&&sw)c.push(sw);r.push(c)});
   const TOP={entra:[149,18,200],intune:[152,18,205],purview:[108,22,130],defender:[320,22,145],sharepoint:[336,22,175],m365:[346,22,195],exchange:[332,22,165],teams:[354,22,210],ppac:[360,22,205],pauto:[311,22,125],lists:[292,22,85]};
   const f1=r.findIndex(Boolean);if(f1>0&&/admin center|portal$|^Power Automate$|^Intune$/i.test(rows[0])&&r[f1]){const P1=sc.find(z=>z.id==r[f1][0]).portal;r[0]=[r[f1][0],...TOP[P1]]}
   const NOTE={'Advanced features':'Now shown as Optional features','Label policies':'Now shown as Label publishing policies','System':'Now under Setup & configuration','Vulnerability management':'Now under Exposure management','Calling policies':'Now under Settings & policies','Caller ID policies':'Now under Settings & policies','Shared calling policies':'Now under Settings & policies','New list':'The button now says Create new','Blank list':'Choose List under Create from blank','Manage quality updates':'The button now says Manage updates','Role settings':'Open Settings, then choose the role','Data policy':'Now shown as Data policies'};
   r.forEach((c,i)=>{if(c&&c.length==4&&NOTE[rows[i]]&&!(rows[i]=='Label policies'&&c[0]!='purview-label-policies'))c.push(NOTE[rows[i]])});
   {const k=r.filter(Boolean).length;if(!(k*3>=rows.length||k>=2))r.fill(null)}
   rowsT+=rows.length;const n=r.filter(Boolean).length;
   if(n){hit++;rowsH+=n;out[path]=r;log.push(`${p.slug.slice(0,20)} | `+rows.map((x,i)=>r[i]?`${x} [${r[i][0]}]`:`${x} [-]`).join(' → '))}
   else miss.push(`${p.slug.slice(0,20)} | ${path}`)
  }}}
fs.writeFileSync('miss.txt',miss.join('\n'));fs.writeFileSync('log.txt',log.join('\n'));fs.writeFileSync('map.json',JSON.stringify(out));
console.log({tot,hit,rowsT,rowsH});

const alts=Object.fromEntries(sc.filter(z=>JSON.stringify(out).includes(z.id+'"')).map(z=>[z.id,z.alt]));
fs.writeFileSync(R+'portalShots.js',`// Generated by tools/blog/portal/map.mjs. Click path -> one screen per item: [picture, x, y, width, note] in a 1280x800 picture, or null.\nexport const SHOT_ALT = ${JSON.stringify(alts)};\nexport const PATH_SHOTS = {\n${Object.entries(out).map(([k,v])=>`${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n')}\n};\n`);
console.log(Object.keys(alts).length,'pictures used; unused:',sc.map(z=>z.id).filter(i=>!alts[i]));
