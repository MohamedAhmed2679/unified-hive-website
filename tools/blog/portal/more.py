W='#fff'
def cl(*b): return (*b,0,W)
def tb(x0,y0,x1,y1,n): return (x0,y0,x1,y1,n,W)
NX=('^Next$',345,771,70)
BILL=[('^Users$',57,132,60),('^Copilot$',62,168,70)]
MORE={
# Microsoft 365 admin
'm365-licenses':('m365','i9ejyu','Licenses in the Microsoft 365 admin center',[cl(290,314,1226,346),cl(955,366,1004,386)],BILL+[('^Billing$',59,381),('^Your [pP]roducts$',81,408,95),('^Licenses$',65,436,70),('^(select (a|the) product|product|Microsoft 365 (Business Premium|Copilot))$',471,502,350),('^Show all$',65,758,75)]),
'm365-license-detail':('m365','2uhm6a','Assigning licenses for one product',[cl(82,82,460,232),cl(296,52,402,72),cl(945,432,1000,452),tb(86,522,1226,800,6)],[('^Assign licenses$',158,438,115),('^Errors & issues$',205,289,100),('^tick the users$',235,545,300)]),
'm365-products':('m365','dyxqrz','Your products in the Microsoft 365 admin center',[cl(640,278,880,346),cl(955,384,1004,402)],[('^Billing$',59,495),('^Your [pP]roducts$',81,527,95),('^Add more products$',384,393,120),('^(subscription (details|rows)|Microsoft 365 Business Basic)$',482,536,290)]),
'm365-users':('m365','uhvpro','Active users in the Microsoft 365 admin center',[cl(288,146,1228,182),tb(290,362,1266,786,8)],[('^Users$',57,132,60),('^Active users$',75,165,85),('^Add a user$',343,227,95),('^(select the user|Ava Patel|Rowan Hale|Main Line|lab user|common-area account|account$)',446,388,290)]),
'm365-settings':('m365','x9dvrc','Org settings in the Microsoft 365 admin center',[],[('^Settings$',64,523,70),('^Domains$',67,555,70),('^Org settings$',77,612,85),('^Microsoft 365 Backup$',102,641,135),('^Services$',315,73,65),('^Reports$',373,420,65),('^Pay-as-you-go services$',416,253,145)]),
'm365-domains':('m365','dpo2te','Domains in the Microsoft 365 admin center',[tb(290,260,1226,554,7)],[('^Add domain$',357,175,90),('^\\[domain\\]$',430,281,260)]),
'm365-reports':('m365','z0q930','Reports and Health in the Microsoft 365 admin center menu',[(735,436,872,466,0,'#fff'),(1120,622,1222,646,0,'#fff'),cl(300,176,560,290)],[('^Setup$',58,204,65),('^Reports$',64,239,65),('^Usage$',60,300,60),('^Health$',60,361,60),('^Message center$',85,450,105)]),
'm365-usage':('m365','635a5h','Usage reports in the Microsoft 365 admin center',[cl(362,385,1060,568),cl(362,656,1222,800)],[('^Microsoft 365 apps$',208,368,110),('^Active users',399,348,85),('90 days$',1174,284,100)]),
'm365-backup':('m365','ioz3j1','Microsoft 365 Backup in the admin center',[(302,554,745,576)],[('^Microsoft 365 Backup$',102,641,135),('^Settings$',64,523,70),('^Set up policy$',895,680,145)]),
# Exchange
'exchange-migration':('exchange','gt4nfq','Migration batches in the Exchange admin center',[cl(985,244,1036,264)],[('^Migration$',69,352,75),('^Add migration batch$',366,254,145),('^\\[batch\\]$',316,315,60),('^Synced$',556,315,60)]),
'exchange-contacts':('exchange','bk6pxl','Contacts in the Exchange admin center',[cl(920,244,972,264),tb(292,336,1226,452,3)],[('^Recipients$',70,132,80),('^Mailboxes$',70,165,75),('^Contacts$',66,250,70),('^Mail flow$',67,282,70),('^Message trace$',82,312,95),('^Remote domains$',89,369,105),('^Add a mail user$',490,254,115)]),
'exchange-remote-domains':('exchange','gkj8lq','Remote domains in the Exchange admin center',[],[('^Default',366,295,70)]),
'exchange-batch-name':('exchange','emjc52','Naming a new migration batch',[],[('^(unique name|‘Pilot batch 1’)$',800,254,225),('^Migration to Exchange Online$',800,326,225),('^Prerequisites',480,193,85),('^(Set a migration endpoint|Endpoint ‘Gmail pilot’)$',501,247,125),('^(Add user mailboxes|Import CSV)$',475,300,75),('^Move configuration$',485,353,95),('^Schedule( batch migration)?$',472,407,70),NX and ('^Next$',833,773,72)]),
'exchange-batch-type':('exchange','tbdw7p','Choosing the migration type',[],[('^Select the migration type$',800,291,225),('^Google Workspace \\(Gmail\\) migration$',799,418,215)]),
# Teams
'teams-resource-accounts':('teams','zutegy','Resource accounts in the Teams admin center',[tb(273,301,1238,387,2)],[('^Users$',58,280,60),('^Teams devices$',83,365,100),('^Voice$',58,493,60),('^Phone numbers$',88,532,105),('^Auto attendants$',88,675,105),('^Call queues$',76,710,80),('^Resource accounts$',96,781,120),('^Add',303,237,60),('^(Assign/unassign|assign the main number|auto attendant resource account)',492,237,205)]),
'teams-add-resource':('teams','m3y49j','Adding a resource account',[(274,302,940,386)],[('^Resource account type',1111,314,270),('^Save$',1002,763,88)]),
'teams-auto-attendants':('teams','cmt0e5','Auto attendants in the Teams admin center',[],[('^Add$',303,421,60)]),
'teams-attendant-setup':('teams','wg40uc','Starting a new auto attendant',[],[('^Advanced setup$',356,500,110)]),
'teams-phone-numbers':('teams','5yz93i','Phone numbers in the Teams admin center',[(270,228,985,366),cl(672,478,802,496),tb(273,550,1232,790,6)],[('^Numbers$',314,413,85),('^Port$',360,487,55),('^Order history$',528,413,90),('^number$',400,570,250),('^Edit$',417,487,50)]),
'teams-users-devices':('teams','wgeu2c','Users and Teams devices in the Teams admin center menu',[(236,254,564,302,0,'#fafafa')],[('^Users$',58,280,60),('^Manage users$',82,319,95),('^Teams devices$',83,400,100),('^Phones$',64,582,65)]),
'teams-policies':('teams','s640ud','Settings and policies in the Teams admin center',[],[('^Locations$',70,398,75),('^Emergency addresses$',103,437,135),('^Calling policies$',354,213,60),('^Caller ID policies$',359,364,65),('^Shared calling policies$',375,515,95),('^Global \\(Org-wide',371,99,205)]),
# Power Platform
'ppac-environments':('ppac','cznu2y','Environments in the Power Platform admin center',[cl(300,188,390,206),tb(294,246,1250,354,3)],[('^Manage$',30,166,50),('^Environments$',137,117,90),('^New$',323,62,60),('^Inventory$',125,181,75),('^Usage$',116,213,60),('^Monitor$',30,315,50),('^Actions$',30,116,50),('^‘Ops Prod',429,264,250)]),
'ppac-new-environment':('ppac','jab7u6','Creating an environment',[(294,188,975,356),cl(1005,374,1240,393),(1012,476,1250,518)],[('^Name ‘',1129,383,258),('Type: ',1129,103,258),('^Save$',1027,769,75)]),
'ppac-data-policies':('ppac','reto3q','Data policies in the Power Platform admin center',[tb(292,232,1252,308,2)],[('^Security$',30,215,50),('^Data and privacy$',146,181,105),('^Data policy$',332,120,90),('^\\+ New Policy$',406,62,95)]),
'ppac-new-policy':('ppac','bcg170','Creating a data policy',[],[('^Policy name',668,177,268),('^Pre-built connectors$',364,189,120),('^Custom connectors$',364,246,120),('^Scope: ',328,303,55),('^Review$',330,360,60),('^Next$',648,769,72)]),
# Power Automate
'flow-list':('pauto','gyt2cu','My flows in Power Automate',[cl(590,346,880,512)],[('^My flows$',71,241,65),('^New flow$',285,63,95),('^Solutions$',71,323,70)]),
'flow-solutions':('pauto','n53xiw','Solutions in Power Automate',[tb(232,242,1252,622,9)],[('^(New solution)$',284,63,90),('^(Solution )?‘Onboarding|^Client Onboarding$',360,263,250)]),
'flow-create':('pauto','sikjsq','Choosing the kind of flow',[],[('^(Automated cloud flow|Automated)$',316,232,130)]),
'flow-trigger':('pauto','0rbh5v','Choosing the trigger for a flow',[],[('When a new respon',845,384,290),('^When an item is created',840,430,290),('^Create$',901,629,75)]),
'flow-designer':('pauto','dk7k7j','The flow designer',[],[('^\\+$',640,178,36),('^Save$',1053,61,60)]),
'flow-actions':('pauto','ypxr1s','Adding an action to a flow',[],[('^Add an action$',45,100,100),('^Control$',125,427,238),('^HTTP( action)?$',373,470,238),('^Microsoft Forms$',377,718,245),('^Microsoft Teams$',122,761,245),('^Parse JSON$|^Switch$',373,427,238)]),
'flow-approval':('pauto','tsxlnd','The approval actions in Power Automate',[],[('^Standard approvals$',84,230,140),('^Start and wait for an approval$',401,303,248)]),
# Lists and SharePoint
'lists-home':('lists','zb0dtl','Microsoft Lists home',[(150,490,280,645)],[('^Microsoft Lists$',191,85,110),('^New list$',191,85,110)]),
'lists-create':('lists','wfo5a3','Starting a list from blank',[(96,450,1170,750)],[('^Blank list$',194,299,120)]),
'lists-equipment':('lists','rhesut','The equipment register in our demo site',[],[('^(Equipment|Your list)$',146,227,90),('^Add column$',1168,270,100),('^Warranty ends$',1050,270,105),('^Filter$',664,226,34),('^View menu$',829,226,135),('^Integrate$',819,156,112)]),
'lists-add-column':('lists','5mu18s','Choosing a column type',[],[('^Date and time$',1160,395,160),('^Choice$',1141,359,110)]),
'lists-column-menu':('lists','30e4ou','The column menu',[],[('^Column settings$',1082,434,172)]),
'lists-integrate':('lists','divuho','The Integrate menu',[],[('^Approvals$',795,259,160)]),
'lists-requests':('lists','14ugcm','The purchase requests list in our demo site',[],[('^Your request$',255,314,205),('^Filter$',788,226,34),('^View menu$',1008,226,125)]),
'library-files':('lists','1w6m9s','The policy library and its settings menu',[tb(574,298,688,634,8)],[('^Settings$',1067,21,42),('^Library settings$',1051,216,95),('^Add column$',867,269,105)]),
'library-pane':('lists','ciesa2','The library settings pane',[(574,298,686,634)],[('^More library settings$',1058,227,125)]),
'library-settings':('lists','lp0sdt','All library settings',[],[('^Versioning settings$',256,342,100)]),
'library-versioning':('lists','5lcisl','Versioning settings for the policy library',[],[('^Require content approval',705,231,50),('^Create major and minor',796,348,230),('^Only users who can approve',855,782,350)]),
}
EXTRA_ENTRA={
'entra-users':('entra','wkp7ym','Users in the Microsoft Entra admin center',[cl(425,68,565,96),cl(494,218,580,234),tb(494,288,1264,786,12)],[('^Users$',52,237),('^New user$',554,133,95)]),
'entra-groups':('entra','70nvol','Groups in the Microsoft Entra admin center',[cl(555,68,695,96),cl(502,244,600,260),tb(502,314,1250,766,11)],[('^Groups$',57,273),('^All groups$',315,182,75),('^New group$',559,133,95)]),
'entra-access-packages':('entra','hqm7vd','Access packages in the Microsoft Entra admin center',[],[('^Entitlement management$',334,311,170),('^Access packages?$',331,340,100),('^New access package$',583,134,130)]),
'entra-control-configurations':('entra','cl81uo','Control configurations for entitlement management',[cl(560,203,622,218),cl(560,372,622,387)],[('^Control configurations$',346,425,130),('^Lifecycle of external users$',637,190,165),('^View settings$',595,289,80)]),
'entra-pim-roles':('entra','41uqp1','Microsoft Entra roles in Privileged Identity Management',[],[('^Roles$',302,397,50),('^Access reviews$',326,482,95),('^Alerts$',303,453,50),('^(Role settings|Setting)$',309,539,60),('^Resource audit$',327,603,95)]),
}
EXTRA_INTUNE={
'intune-update-rings':('intune','dndmcr','Update rings in the Microsoft Intune admin center',[cl(1180,226,1240,243),tb(454,374,1250,408,1)],[('^Update rings( tab)?$',568,147,92),('^Create profile$',508,234,115),('^Pause$',855,234,65),('^(the )?ring$|^UH-Ring',585,391,240)]),
'intune-quality-updates':('intune','p72urm','Quality updates in the Microsoft Intune admin center',[],[('^Quality updates$',789,147,108),('^Create( profile)?$',499,484,80),('^Manage quality updates$',855,484,120)]),
'intune-ring-basics':('intune','necard','The first page of a new update ring',[],[('^Basics',665,188,440)]),
'intune-ring-settings':('intune','rc99ag','Update ring settings',[],[('^Update ring settings$',384,152,145),('^Quality update deferral',666,292,440),('^Feature update deferral',666,328,440),('^User experience settings$',293,511,165),('^Automatic update behavior$',666,542,440),('^Active hours',666,577,440),('^Scope tags',517,152,75),('^Assignments',629,152,90),('^Review \\+ create$',755,152,105),NX]),
'intune-ring-deadline':('intune','lb5u0b','Deadline settings in an update ring',[],[('^Use deadline settings$',477,550,62),('^Deadline for quality',666,621,440),('^Grace period',666,656,440),('^Auto reboot',477,691,62),NX]),
'intune-epm':('intune','us9so5','Endpoint Privilege Management in the Microsoft Intune admin center',[tb(454,317,1264,376,2)],[('^Overview tab$',488,147,65),('^Reports( tab)?$',560,147,60),('^Policies$',626,147,60),('^Elevation requests$',846,147,115),('^Create Policy$',489,190,75)]),
'intune-tenant':('intune','tz2n9k','Tenant administration in the Microsoft Intune admin center',[cl(478,204,602,272),cl(796,204,1084,272)],[('^Tenant administration$',90,388),('^Tenant status$',274,166,85),('^Remote Help$',272,223,85),('^Roles$',253,365,50),('^Audit logs$',265,466,70),('^Intune add-ons$',278,551,95),('^Tenant details tab$',499,152,90),('^MDM authority$',682,220,95)]),
}
EXTRA_PURVIEW={
'purview-audit':('purview','t01ek6','Audit search in Microsoft Purview',[],[('^Audit$',123,107,60),('^Search$',362,511,75),('^Activities',772,254,280)]),
'purview-dlp-home':('purview','rq86r3','Data loss prevention in Microsoft Purview',[(320,134,1214,410,0,W),(286,420,1250,662,0,W),(286,720,1250,800,0,W)],[('^Data Loss Prevention$',141,111,110),('^Alerts$',118,296,60),('^Explorers$',128,367,75)]),
}
EXTRA_DEFENDER={
'defender-settings':('defender','cz1s42','Endpoint settings in the Microsoft Defender portal',[],[('^System$',173,665,150),('^Endpoints$',493,139,215),('^General$',428,263,65),('^Advanced features$',467,343,120),('^Device groups$',459,617,100),('^Onboarding$',845,347,328)]),
'defender-menu':('defender','w4rhrt','Devices in the Microsoft Defender portal',[cl(384,372,1078,416),tb(386,600,1264,746,3)],[('^Exposure management$',175,211,145),('^Secure Score',146,385,90),('^(Endpoints|Vulnerability management)$',184,335,165),('^Incidents & alerts$',160,484,115),('^Incidents$',149,509,70),('^Alerts',140,534,55),('^Actions & submissions$',174,584,145),('^Action center$',161,609,95),('^Assets$',129,684,60),('^Devices$',133,709,65),('^Recommendations$',163,310,120),('^Filter$',828,537,90)]),
'defender-assets':('defender','v2eku0','AI agents under Assets in the Microsoft Defender portal',[cl(322,198,597,271),cl(384,372,1078,416),tb(386,600,1264,746,3)],[('^Assets$',129,361,60),('^AI agents$',137,485,70)]),
}
