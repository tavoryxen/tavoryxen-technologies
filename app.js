/* CSC Services Pro – TAVORYXEN TECHNOLOGIES */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const inr=n=>'₹'+(+n||0).toLocaleString('en-IN');
let toastTimer;const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=String(m);t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('on'),2600)};

/* ---------- Data ---------- */
const SITES=[
["Bihar RTPS (Service Online)","बिहार सरकारी सेवाओं के प्रमाणपत्र और आवेदन","https://serviceonline.bihar.gov.in/","Government"],
["EPFO Member Portal","PF खाता, UAN और क्लेम सेवाएँ","https://unifiedportal-mem.epfindia.gov.in/memberinterface/","Government"],
["Siya Print Hub","प्रिंट और दस्तावेज़ सेवाएँ","https://www.siyaprinthub.in/","CSC Tools"],
["Bihar ePDS – RC Search","राशन कार्ड नंबर से खोज","https://epds.bihar.gov.in/SearchByRCID.aspx","Government"],
["OFSS Bihar Student Login","इंटर/स्नातक एडमिशन पोर्टल","https://student.ofssbihar.net/OFSS_Online/studentlogin/StudentLogin.aspx","Education"],
["PAN – UTIITSL","PAN आवेदन, सुधार और स्टेटस","https://www.pan.utiitsl.com/","PAN"],
["Udyami Grievance","उद्यमी योजना शिकायत पोर्टल","https://udyamiuser.bihar.gov.in/public-grievance","Government"],
["Udyami Login","बिहार उद्यमी योजना लॉगिन","https://udyamiuser.bihar.gov.in/login","Government"],
["Sarkari Result (Third-party)","नौकरी और रिज़ल्ट सूचना – आधिकारिक सरकारी पोर्टल नहीं","https://sarkariresult.com.cm/","Third-party · Verify"],
["PAN Card Download (Third-party)","थर्ड-पार्टी लिंक – PAN के लिए आधिकारिक पोर्टल ही इस्तेमाल करें","https://www.pancarddownload.app/","Third-party · Verify"],
["CSC eGov – NSDL PAN","CSC के ज़रिये NSDL PAN सेवा","https://egovcsc.csccloud.in/nsdl/","PAN"],
["Voters Service Portal (ECI)","वोटर कार्ड आवेदन, सुधार और डाउनलोड","https://voters.eci.gov.in/","Government"],
["Ayushman Beneficiary (NHA)","आयुष्मान भारत लाभार्थी पोर्टल","https://beneficiary.nha.gov.in/","Health"],
["ABHA Health ID (External link)","ABHA सेवाओं के लिए लिंक खोलने से पहले डोमेन सत्यापित करें","https://abha.rqbeonline.co.in/ABHA/","Third-party · Verify"],
["Bihar Bhulagan","भू-लगान ऑनलाइन भुगतान और रसीद","https://www.bhulagan.bihar.gov.in/","Government"],
["BRBN Tracking","आवेदन ट्रैकिंग (बिहार)","https://brbn.bihar.gov.in/Home/Tracking","Government"],
["Bihar One","बिहार सरकार की सेवाएँ एक जगह","https://biharone.bihar.gov.in/hi/","Government"],
["e-Shram","श्रमिक पंजीकरण और कार्ड","https://eshram.gov.in/indexmain","Government"],
["Bihar Smart PDS","स्मार्ट PDS / राशन सेवा","https://br.smartpds.nic.in","Government"],
["MyAadhaar (UIDAI)","आधार अपडेट, डाउनलोड और अपॉइंटमेंट","https://myaadhaar.uidai.gov.in/","Aadhaar"],
["e-Aadhaar Download","आधार कार्ड डाउनलोड","https://eaadhaar.uidai.gov.in/","Aadhaar"],
["DigiLocker","डिजिटल दस्तावेज़ – आधार, PAN, मार्कशीट","https://www.digilocker.gov.in/","Government"],
["UMANG","सैकड़ों सरकारी सेवाएँ एक ऐप में","https://web.umang.gov.in/","Government"],
["PM Kisan","किसान सम्मान निधि स्टेटस और eKYC","https://pmkisan.gov.in/","Schemes"],
["PMJAY (Ayushman)","आयुष्मान भारत योजना जानकारी","https://pmjay.gov.in/","Health"],
["MyScheme","अपने लिए सरकारी योजना खोजें","https://www.myscheme.gov.in/","Schemes"],
["NREGA","मनरेगा जॉब कार्ड और भुगतान","https://nrega.nic.in/","Schemes"],
["Income Tax e-Filing","ITR फाइल, PAN-Aadhaar लिंक","https://www.incometax.gov.in/","PAN"],
["Parivahan (Sarathi)","ड्राइविंग लाइसेंस और वाहन सेवाएँ","https://parivahan.gov.in/","Transport"],
["IRCTC","ट्रेन टिकट बुकिंग","https://www.irctc.co.in/","Transport"],
["Passport Seva","पासपोर्ट आवेदन और स्टेटस","https://www.passportindia.gov.in/","Government"],
["National Scholarship Portal","स्कॉलरशिप आवेदन और स्टेटस","https://scholarships.gov.in/","Education"],
["BPSC Bihar","बिहार लोक सेवा आयोग","https://www.bpsc.bihar.gov.in/","Jobs"],
["BSSC Bihar","बिहार कर्मचारी चयन आयोग","https://www.bssc.bihar.gov.in/","Jobs"],
["National Career Service","नौकरी खोज और रजिस्ट्रेशन","https://www.ncs.gov.in/","Jobs"],
["CSC Digital Seva","CSC VLE का आधिकारिक पोर्टल","https://digitalseva.csc.gov.in/","CSC Tools"],
["India Services Portal","सभी सरकारी सेवाओं की डायरेक्टरी","https://services.india.gov.in/","Government"]];
/* ---------- Online PDF & Image websites ---------- */
const ONLINE_TOOLS=[
 ["PDF","Adobe Acrobat Online","PDF convert, edit, compress, sign","https://www.adobe.com/acrobat/online.html"],
 ["PDF","iLovePDF","Merge, split, compress, convert PDF","https://www.ilovepdf.com/"],
 ["PDF","Smallpdf","PDF edit, convert, compress, sign","https://smallpdf.com/"],
 ["PDF","PDF24 Tools","Merge, split, compress, image to PDF and more","https://tools.pdf24.org/en/"],
 ["PDF","Sejda PDF","Edit, merge, split, compress and convert","https://www.sejda.com/"],
 ["PDF","PDF Candy","PDF convert, edit, merge and compress","https://pdfcandy.com/"],
 ["PDF","PDF2Go","PDF convert, compress, edit and protect","https://www.pdf2go.com/"],
 ["PDF","Xodo PDF","PDF editor, converter and signing","https://xodo.com/"],
 ["PDF","Foxit PDF Online","PDF editor and document tools","https://www.foxit.com/pdf-editor/online/"],
 ["PDF","AvePDF","PDF convert, compress, organize and protect","https://avepdf.com/"],
 ["PDF","PDFescape","PDF editor and form filler","https://www.pdfescape.com/"],
 ["PDF","Soda PDF","PDF edit, convert and e-sign","https://www.sodapdf.com/"],
 ["PDF","Online2PDF","PDF convert, merge, compress and edit","https://online2pdf.com/"],
 ["PDF","DocHub","PDF edit, sign and share","https://www.dochub.com/"],
 ["PDF","Stirling PDF","Open-source PDF tools; verify hosting and privacy","https://stirlingpdf.com/"],
 ["Image","iLoveIMG","Compress, resize, crop and convert images","https://www.iloveimg.com/"],
 ["Image","Photopea","Browser-based photo editor with layers","https://www.photopea.com/"],
 ["Image","Pixlr","Online photo editing and design","https://pixlr.com/"],
 ["Image","Squoosh","Image compression and format conversion","https://squoosh.app/"],
 ["Image","TinyPNG","Compress PNG, JPG and WebP images","https://tinypng.com/"],
 ["Image","CloudConvert","Convert image and document formats","https://cloudconvert.com/"],
 ["Image","Convertio","Online image and file converter","https://convertio.co/"],
 ["Image","FreeConvert","Image convert and compress tools","https://www.freeconvert.com/"],
 ["Image","Canva","Image design, resize and editing","https://www.canva.com/"],
 ["Image","Online-Convert","Image format conversion tools","https://image.online-convert.com/"],
 ["Image","ResizePixel","Resize, crop and compress images","https://www.resizepixel.com/"],
 ["Image","EZGIF","GIF maker, crop, resize and optimize","https://ezgif.com/"],
 ["Image","remove.bg","Remove image backgrounds","https://www.remove.bg/"],
 ["Image","Photoroom","Product photo editing and background tools","https://www.photoroom.com/"],
 ["Image","Webimg","Browser-based image editor and converter","https://webimg.app/"]
];
const CATS=[["आधार सेवाएँ","अधिकृत आधार केंद्र, उपलब्ध सेवाएँ, अपॉइंटमेंट","https://uidai.gov.in/"],["PAN Card","PAN आवेदन, सुधार और स्टेटस","https://www.pan.utiitsl.com/"],["सरकारी योजनाएँ","PM Kisan, Ayushman, Pension","https://www.myscheme.gov.in/"],["बैंकिंग","अधिकृत बैंकिंग सेवाएँ","https://www.csc.gov.in/"],["बिल भुगतान","बिजली, पानी, मोबाइल, DTH","https://www.bharatbillpay.com/"],["यात्रा","ट्रेन, बस और फ्लाइट टिकट","https://www.irctc.co.in/"],["बीमा","अधिकृत बीमा सेवाएँ","https://www.csc.gov.in/"],["शिक्षा","परीक्षा फॉर्म, एडमिशन, स्कॉलरशिप","https://scholarships.gov.in/"]];
const STATUS=["New","Processing","Pending","Completed","Rejected"];
const DEF={apps:[],exp:[],prices:[{service:"Aadhaar Update",price:100,docs:"Aadhaar, Mobile, Address Proof"},{service:"PAN Application",price:150,docs:"Aadhaar, Photo, Signature"},{service:"Income Certificate",price:80,docs:"Aadhaar, Ration Card, Self Declaration"},{service:"Image to PDF",price:20,docs:"Photos"}],pin:"",pinHash:"",pinSalt:"",theme:"light",lang:"hi",seq:1};
let DB;
try{DB=Object.assign({},DEF,JSON.parse(localStorage.getItem('cscpro_demo_v1')||'{}'));}catch(e){DB={...DEF};console.warn('Stored CSC data was invalid; defaults loaded.',e)}
DB.apps=Array.isArray(DB.apps)?DB.apps:[];DB.exp=Array.isArray(DB.exp)?DB.exp:[];DB.prices=Array.isArray(DB.prices)?DB.prices:DEF.prices.slice();
DB.theme=DB.theme==='dark'?'dark':'light';DB.lang=DB.lang==='en'?'en':'hi';DB.seq=Math.max(1,Number(DB.seq)||1);
const save=()=>{try{localStorage.setItem('cscpro_demo_v1',JSON.stringify(DB));return true}catch(e){toast('Storage full या उपलब्ध नहीं है। Backup लें।');console.error(e);return false}};

/* ---------- Android-safe file saving ---------- */
function saveBlob(blob,fileName){
 if(!(blob instanceof Blob)){toast('डाउनलोड फाइल तैयार नहीं है');return}
 if(window.AndroidApp && typeof window.AndroidApp.saveFile==='function'){
  const reader=new FileReader();
  reader.onload=()=>{
   try{window.AndroidApp.saveFile(fileName||'CSC_Download',blob.type||'application/octet-stream',String(reader.result||''))}
   catch(e){toast('Android में फाइल सेव नहीं हो पाई')}
  };
  reader.onerror=()=>toast('फाइल पढ़ी नहीं जा सकी');
  reader.readAsDataURL(blob);
  return;
 }
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=fileName||'CSC_Download';document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}


/* ---------- i18n ---------- */
const TX={hi:{home:"होम",sites:"वेबसाइट्स",tools:"PDF व इमेज टूल",manage:"CSC मैनेजमेंट",help:"अपडेट व हेल्प",enterpin:"PIN डालें",
 t1:"Government & CSC Websites",t1d:"सरकारी और CSC पोर्टल",t2:"PDF & Image Tools",t2d:"फोटो से PDF, मर्ज, कंप्रेस और बहुत कुछ",t3:"CSC Center Management",t3d:"ग्राहक, आवेदन, हिसाब, रसीद",t4:"Important Updates & Help",t4d:"बैकअप, PIN, सेटिंग"},
 en:{home:"Home",sites:"Websites",tools:"PDF & Image Tools",manage:"CSC Management",help:"Updates & Help",enterpin:"Enter PIN",
 t1:"Government & CSC Websites",t1d:"Official and CSC portals",t2:"PDF & Image Tools",t2d:"Image to PDF, merge, compress and more",t3:"CSC Center Management",t3d:"Customers, applications, accounts, receipts",t4:"Important Updates & Help",t4d:"Backup, PIN, settings"}};
const T=k=>TX[DB.lang][k]||k;

/* ---------- Router ---------- */
let view='home',sub='dash',q='';
const NAV=['home','sites','tools','manage','help'];const NI={home:'🏠',sites:'🌐',tools:'🧰',manage:'🏪',help:'⚙️'};
function go(v,s){view=v;if(s)sub=s;render();scrollTo(0,0)}
function render(){
 document.documentElement.dataset.theme=DB.theme;
 $('#nav').innerHTML=NAV.map(n=>`<button class="${n==view?'on':''}" data-v="${n}"><i>${NI[n]}</i><span>${T(n)}</span></button>`).join('');
 $$('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.v));
 $$('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));
 ({home:vHome,sites:vSites,tools:vTools,online:vOnlineTools,manage:vManage,help:vHelp})[view]();
}
$('#logo').onclick=()=>go('home');
$('#themeb').onclick=()=>{DB.theme=DB.theme=='dark'?'light':'dark';save();render()};
$('#langb').onclick=()=>{DB.lang=DB.lang=='hi'?'en':'hi';save();render()};
$('#search').oninput=e=>{q=e.target.value.trim().toLowerCase();if(q){view='search';vSearch()}else go('home')};

/* ---------- Home / Sites ---------- */
const hue=s=>[...String(s)].reduce((a,c)=>a+c.charCodeAt(0),0)*7%360;
function vHome(){
 const h=new Date().getHours(),g=DB.lang=='hi'?(h<12?'सुप्रभात':h<17?'नमस्कार':'शुभ संध्या'):(h<12?'Good morning':h<17?'Good afternoon':'Good evening');
 const td=DB.apps.filter(a=>a.date==today()),inc=td.reduce((x,a)=>x+(+a.paid||0),0),pend=DB.apps.filter(a=>a.status=='Pending'||a.status=='Processing').length;
 $('#view').innerHTML=`<section class="heroban"><div><small>${g}, CSC Operator 👋</small><h1>आपका डिजिटल सेवा केंद्र,<br>एक ही स्क्रीन पर</h1><p>सरकारी पोर्टल, PDF टूल्स और पूरा हिसाब-किताब – सब कुछ एक जगह।</p><div class="qa"><button class="btn acc" data-go="manage" data-s="apps">+ नया आवेदन</button><button class="btn ghost" data-go="tools">PDF टूल्स खोलें</button></div></div>
 <div class="hstats"><div><b>${inr(inc)}</b><span>आज की कमाई</span></div><div><b>${td.length}</b><span>आज के काम</span></div><div><b>${pend}</b><span>पेंडिंग</span></div></div></section>
 <div class="hero">${[['sites','🌐','t1'],['tools','📄','t2'],['manage','🏪','t3'],['help','🔔','t4']].map(([v,i,t])=>`<button class="big" data-go="${v}"><i>${i}</i><b>${T(t)}</b><span>${T(t+'d')}</span></button>`).join('')}</div>
 <h3>Popular websites</h3><div class="grid">${SITES.slice(0,8).map(x=>siteCard(...x)).join('')}</div>
 <h3>Quick tools</h3><div class="grid">${TOOLS.slice(0,4).map(toolCard).join('')}</div>
 <h3>${DB.lang=='hi'?'सेवा श्रेणियाँ':'Service categories'}</h3><div class="grid">${CATS.map(c=>siteCard(c[0],c[1],c[2],'Category')).join('')}</div>`;
 $$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go,b.dataset.s));bindTools();
}

const siteCard=(n,d,u,t)=>{
 let dm='';
 try{dm=new URL(u).hostname}catch{}
 return `<div class="card site" style="--h:${hue(t)}">
 <div class="sh">
 <span class="chip"><em>${esc(n[0])}</em>
 <img src="https://www.google.com/s2/favicons?domain=${dm}&sz=64" alt="" onerror="this.remove()">
 </span>
 <span class="tag">${esc(t)}</span>
 </div>
 <b>${esc(n)}</b>
 <p>${esc(d)}</p>
 <button class="btn" type="button" onclick="openNativeSite('${encodeURIComponent(u)}')">Open Website ↗</button>
 </div>`;
};

window.openNativeSite=function(encodedUrl){
 let url;
 try{
   url=decodeURIComponent(encodedUrl);
 }catch(e){
   return;
 }

 if(window.AndroidApp &&
    typeof window.AndroidApp.openSite==='function'){
   window.AndroidApp.openSite(url);
 }else{
   window.open(url,'_blank');
 }
};

const onlineToolCard=x=>`<div class="card site"><div class="sh"><span class="chip">${x[0]=='PDF'?'📄':'🖼️'}</span><span class="tag">${x[0]}</span></div><b>${esc(x[1])}</b><p>${esc(x[2])}</p><button class="btn" type="button" onclick="openNativeSite('${encodeURIComponent(x[3])}')">Open Website ↗</button></div>`;
function vOnlineTools(){
 $('#view').innerHTML=`<div class="bar"><button class="btn alt sm" id="onlineBack">← PDF & Image Tools</button></div><h2>Online PDF & Image Tools</h2><p class="note">ये 30 बाहरी वेबसाइटें हैं। कुछ सेवाएँ मुफ्त सीमा, अकाउंट या भुगतान माँग सकती हैं। वेबसाइट पर फाइल अपलोड करने से पहले उसकी Privacy Policy और डोमेन जाँचें। आधार, PAN, बैंक, मेडिकल या ग्राहक के निजी दस्तावेज़ अनजान वेबसाइट पर अपलोड न करें।</p><h3>PDF Websites (15)</h3><div class="grid">${ONLINE_TOOLS.filter(x=>x[0]=='PDF').map(onlineToolCard).join('')}</div><h3>Image Websites (15)</h3><div class="grid">${ONLINE_TOOLS.filter(x=>x[0]=='Image').map(onlineToolCard).join('')}</div>`;
 $('#onlineBack').onclick=()=>go('tools');
}
function vSites(){
 const cats=[...new Set(SITES.map(s=>s[3]))];
 $('#view').innerHTML=`<h2>${T('t1')}</h2><p class="note">सुरक्षा सूचना: सभी बाहरी लिंक सरकारी नहीं हैं। जिन पर Third-party · Verify लिखा है, उनका डोमेन स्वयं जाँचें। किसी अनजान साइट पर OTP, PIN या पासवर्ड न दें।</p>`+cats.map(c=>`<h3>${c}</h3><div class="grid">${SITES.filter(s=>s[3]==c).map(s=>siteCard(s[0],s[1],s[2],s[3])).join('')}</div>`).join('');
}
function vSearch(){
 const s=SITES.filter(x=>(x[0]+x[1]+x[3]).toLowerCase().includes(q)),t=TOOLS.filter(x=>(x.n+x.d).toLowerCase().includes(q)),o=ONLINE_TOOLS.filter(x=>(x[0]+x[1]+x[2]).toLowerCase().includes(q));
 $('#view').innerHTML=`<h2>"${esc(q)}"</h2><h3>Websites (${s.length})</h3><div class="grid">${s.map(x=>siteCard(...x)).join('')}</div><h3>Online PDF & Image (${o.length})</h3><div class="grid">${o.map(onlineToolCard).join('')}</div><h3>Tools (${t.length})</h3><div class="grid">${t.map(toolCard).join('')}</div>`;
 bindTools();
}

/* ---------- PDF & Image tools ---------- */
const bytes=f=>f.arrayBuffer().then(b=>new Uint8Array(b));
const parsePages=(str,n)=>{const raw=String(str||'').trim();if(!raw)return[];const out=[];for(const part of raw.split(',')){const z=part.trim();if(!z)continue;const m=z.match(/^(\d+)(?:\s*-\s*(\d+))?$/);if(!m)throw Error('पेज नंबर सही लिखें, जैसे 1-3,5');const a=Number(m[1]),b=Number(m[2]||m[1]);if(a<1||b<a||b>n)throw Error(`पेज नंबर 1 से ${n} के बीच होना चाहिए`);for(let i=a;i<=b;i++)if(!out.includes(i-1))out.push(i-1)}return out};
const loadImg=f=>new Promise((res,rej)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=()=>{URL.revokeObjectURL(u);rej(Error('इमेज पढ़ी नहीं जा सकी'))};i.src=u});
const canvasBlob=(c,t='image/jpeg',q=.9)=>new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(Error('इमेज तैयार नहीं हो सकी')),t,q));
async function imgToJpegBytes(f,q=.92){const i=await loadImg(f),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');if(!x)throw Error('Canvas उपलब्ध नहीं है');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0);const blob=await canvasBlob(c,'image/jpeg',q);return{b:new Uint8Array(await blob.arrayBuffer()),w:c.width,h:c.height}}
async function pdfPages(file,scale,type,q){if(!window.pdfjsLib)throw Error('PDF.js लोड नहीं हुई – इंटरनेट कनेक्शन जाँचें');const pdf=await pdfjsLib.getDocument({data:await bytes(file)}).promise,out=[];for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i),v=p.getViewport({scale}),c=document.createElement('canvas');c.width=Math.ceil(v.width);c.height=Math.ceil(v.height);const ctx=c.getContext('2d');if(!ctx)throw Error('Canvas उपलब्ध नहीं है');await p.render({canvasContext:ctx,viewport:v}).promise;out.push(await canvasBlob(c,type,q))}return out}
if(window.pdfjsLib?.GlobalWorkerOptions)pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
const PDF=()=>{if(!window.PDFLib)throw Error('PDF library लोड नहीं हुई – इंटरनेट चेक करें');return PDFLib};
const pdfOut=async(d,name)=>[{name,blob:new Blob([await d.save()],{type:'application/pdf'})}];
const O={pages:['pages','Pages (e.g. 1-3,5) – खाली = सभी','text'],text:['text','Text (English)','text']};
const TOOLS=[
{id:'img2pdf',n:'Image to PDF / JPG / PNG / Multiple Photos',d:'एक या कई फोटो से एक PDF',acc:'image/*',multi:1,opts:[['size','Page size','sel',['A4','Original']]],
 async run(fs,o){const{PDFDocument}=PDF(),d=await PDFDocument.create();for(const f of fs){const j=await imgToJpegBytes(f),im=await d.embedJpg(j.b);if(o.size=='A4'){const W=595,H=842,s=Math.min(W/j.w,H/j.h),w=j.w*s,h=j.h*s,p=d.addPage([W,H]);p.drawImage(im,{x:(W-w)/2,y:(H-h)/2,width:w,height:h})}else d.addPage([j.w,j.h]).drawImage(im,{x:0,y:0,width:j.w,height:j.h})}return pdfOut(d,'images.pdf')}},
{id:'pdf2img',n:'PDF to Images',d:'PDF के हर पेज की फोटो',acc:'.pdf',opts:[['fmt','Format','sel',['jpg','png']]],
 async run(fs,o){const t=o.fmt=='png'?'image/png':'image/jpeg';return(await pdfPages(fs[0],2,t,.92)).map((b,i)=>({name:`page-${i+1}.${o.fmt}`,blob:b}))}},
{id:'merge',n:'PDF Merge',d:'कई PDF जोड़ें (चुनने के क्रम में)',acc:'.pdf',multi:1,opts:[],
 async run(fs){const{PDFDocument}=PDF(),d=await PDFDocument.create();for(const f of fs){const s=await PDFDocument.load(await bytes(f));(await d.copyPages(s,s.getPageIndices())).forEach(p=>d.addPage(p))}return pdfOut(d,'merged.pdf')}},
{id:'split',n:'PDF Split',d:'चुने पेज अलग PDF में; खाली = हर पेज अलग',acc:'.pdf',opts:[O.pages],
 async run(fs,o){const{PDFDocument}=PDF(),s=await PDFDocument.load(await bytes(fs[0])),n=s.getPageCount(),idx=parsePages(o.pages,n);
  if(idx.length){const d=await PDFDocument.create();(await d.copyPages(s,idx)).forEach(p=>d.addPage(p));return pdfOut(d,'split.pdf')}
  const out=[];for(let i=0;i<n;i++){const d=await PDFDocument.create();d.addPage((await d.copyPages(s,[i]))[0]);out.push(...await pdfOut(d,`page-${i+1}.pdf`))}return out}},
{id:'compress',n:'PDF Compress / Size Reduce',d:'पेज को JPEG बनाकर साइज़ घटाएँ (टेक्स्ट सिलेक्ट नहीं होगा)',acc:'.pdf',opts:[['q','Quality','sel',['Medium','Low (smallest)','High']]],
 async run(fs,o){if(!window.pdfjsLib)throw Error('PDF.js लोड नहीं हुई – इंटरनेट कनेक्शन जाँचें');const{PDFDocument}=PDF(),sc={Medium:1.3,'Low (smallest)':1,High:1.8}[o.q]||1.3,ql={Medium:.6,'Low (smallest)':.4,High:.8}[o.q]||.6,pdf=await pdfjsLib.getDocument({data:await bytes(fs[0])}).promise,d=await PDFDocument.create();for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i),base=page.getViewport({scale:1}),vp=page.getViewport({scale:sc}),c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);const ctx=c.getContext('2d');if(!ctx)throw Error('Canvas उपलब्ध नहीं है');await page.render({canvasContext:ctx,viewport:vp}).promise;const blob=await canvasBlob(c,'image/jpeg',ql),im=await d.embedJpg(new Uint8Array(await blob.arrayBuffer()));d.addPage([base.width,base.height]).drawImage(im,{x:0,y:0,width:base.width,height:base.height})}return pdfOut(d,'compressed.pdf')}},
{id:'rotate',n:'PDF Rotate',d:'पेज घुमाएँ',acc:'.pdf',opts:[['deg','Angle','sel',['90','180','270']],O.pages],
 async run(fs,o){const{PDFDocument,degrees}=PDF(),d=await PDFDocument.load(await bytes(fs[0])),n=d.getPageCount(),idx=String(o.pages||'').trim()?parsePages(o.pages,n):d.getPageIndices(),deg=Number(o.deg);if(![90,180,270].includes(deg))throw Error('90, 180 या 270 डिग्री चुनें');idx.forEach(i=>{const p=d.getPage(i);p.setRotation(degrees(((p.getRotation().angle+deg)%360+360)%360))});return pdfOut(d,'rotated.pdf')}},
{id:'delete',n:'PDF Page Delete',d:'चुने पेज हटाएँ',acc:'.pdf',opts:[['pages','Pages to delete (e.g. 2,4-5)','text']],
 async run(fs,o){const{PDFDocument}=PDF(),d=await PDFDocument.load(await bytes(fs[0])),idx=parsePages(o.pages,d.getPageCount());if(!idx.length)throw Error('हटाने के लिए पेज नंबर डालें');if(idx.length>=d.getPageCount())throw Error('PDF के सभी पेज हटाए नहीं जा सकते');idx.sort((a,b)=>b-a).forEach(i=>d.removePage(i));return pdfOut(d,'pages-deleted.pdf')}},
{id:'reorder',n:'PDF Reorder',d:'पेज का नया क्रम (जैसे 3,1,2)',acc:'.pdf',opts:[['pages','New order (e.g. 3,1,2)','text']],
 async run(fs,o){const{PDFDocument}=PDF(),s=await PDFDocument.load(await bytes(fs[0])),d=await PDFDocument.create(),n=s.getPageCount(),idx=String(o.pages||'').trim()?parsePages(o.pages,n):s.getPageIndices();if(!idx.length)throw Error('नया क्रम डालें, जैसे 3,1,2');(await d.copyPages(s,idx)).forEach(p=>d.addPage(p));return pdfOut(d,'reordered.pdf')}},
{id:'watermark',n:'PDF Watermark',d:'हर पेज पर तिरछा वाटरमार्क (English text)',acc:'.pdf',opts:[['text','Watermark text','text'],['op','Opacity (0.1-1)','text']],
 async run(fs,o){const{PDFDocument,StandardFonts,rgb,degrees}=PDF(),d=await PDFDocument.load(await bytes(fs[0])),f=await d.embedFont(StandardFonts.HelveticaBold),txt=String(o.text||'CSC').slice(0,80),op=Math.min(1,Math.max(.05,Number(o.op)||.25));d.getPages().forEach(p=>{const{width:w,height:h}=p.getSize(),sz=Math.max(10,Math.min(48,Math.min(w,h)/(Math.max(txt.length,6)/2.2)));p.drawText(txt,{x:w*.12,y:h*.3,size:sz,font:f,color:rgb(.5,.5,.5),opacity:op,rotate:degrees(45)})});return pdfOut(d,'watermarked.pdf')}},
{id:'addtext',n:'PDF Text Add',d:'PDF में टेक्स्ट जोड़ें (English)',acc:'.pdf',opts:[['text','Text','text'],['page','Page no.','text'],['x','X (from left)','text'],['y','Y (from bottom)','text'],['size','Font size','text']],
 async run(fs,o){const{PDFDocument,StandardFonts,rgb}=PDF(),d=await PDFDocument.load(await bytes(fs[0])),f=await d.embedFont(StandardFonts.Helvetica),n=d.getPageCount(),pn=Number(o.page)||1;if(pn<1||pn>n)throw Error(`पेज नंबर 1 से ${n} के बीच रखें`);const pg=d.getPage(pn-1),{width:w,height:h}=pg.getSize(),x=Number(o.x)||50,y=Number(o.y)||50,size=Number(o.size)||14,txt=String(o.text||'').slice(0,500);if(!txt.trim())throw Error('टेक्स्ट लिखें');if(x<0||y<0||x>=w||y>=h||size<1||size>100)throw Error('X, Y या Font size की वैल्यू सही नहीं है');pg.drawText(txt,{x,y,size,font:f,color:rgb(0,0,0),maxWidth:Math.max(1,w-x)});return pdfOut(d,'text-added.pdf')}},
{id:'sign',n:'PDF Signature',d:'1) PDF और 2) हस्ताक्षर की फोटो साथ चुनें',acc:'.pdf,image/*',multi:1,opts:[['page','Page no. (खाली = आखिरी)','text'],['pos','Position','sel',['Right bottom','Left bottom','Center bottom']],['w','Signature width','text']],
 async run(fs,o){const{PDFDocument}=PDF(),pf=fs.find(f=>/pdf/i.test(f.type+f.name)),im=fs.find(f=>f.type.startsWith('image/'));if(!pf||!im)throw Error('एक PDF और एक फोटो दोनों चुनें');
  const d=await PDFDocument.load(await bytes(pf)),j=await imgToJpegBytes(im),e=await d.embedJpg(j.b),pn=o.page?Number(o.page):d.getPageCount(),n=d.getPageCount();if(!Number.isInteger(pn)||pn<1||pn>n)throw Error(`पेज नंबर 1 से ${n} के बीच रखें`);const pg=d.getPage(pn-1),{width:W,height:H}=pg.getSize(),w=Math.min(Math.max(20,Number(o.w)||120),W-20),h=w*j.h/j.w,x=o.pos=='Left bottom'?20:o.pos=='Center bottom'?(W-w)/2:W-w-20;if(h>H-20)throw Error('Signature image बहुत लंबी है; width कम करें');pg.drawImage(e,{x,y:20,width:w,height:h});return pdfOut(d,'signed.pdf')}},
{id:'pgnum',n:'PDF Page Numbers',d:'हर पेज पर "1 / 10" जैसा नंबर',acc:'.pdf',opts:[['pos','Position','sel',['Center','Right']]],
 async run(fs,o){const{PDFDocument,StandardFonts,rgb}=PDF(),d=await PDFDocument.load(await bytes(fs[0])),f=await d.embedFont(StandardFonts.Helvetica),n=d.getPageCount();d.getPages().forEach((p,i)=>{const w=p.getSize().width,t=`${i+1} / ${n}`,tw=f.widthOfTextAtSize(t,10);p.drawText(t,{x:o.pos=='Right'?w-tw-30:(w-tw)/2,y:20,size:10,font:f,color:rgb(.2,.2,.2)})});return pdfOut(d,'numbered.pdf')}},
{id:'pass',n:'Passport Photo Sheet',d:'एक फोटो से A4 पर कई पासपोर्ट/स्टैम्प साइज़ फोटो',acc:'image/*',opts:[['s','Size','sel',['Passport 35x45 mm','Stamp 25x35 mm']],['n','Copies (e.g. 8)','text']],
 async run(fs,o){const{PDFDocument}=PDF(),[mw,mh]=o.s.includes('Stamp')?[25,35]:[35,45],k=2.835,w=mw*k,h=mh*k,n=+o.n||8,im0=await loadImg(fs[0]),t=mw/mh;let cw=im0.width,ch=cw/t;if(ch>im0.height){ch=im0.height;cw=ch*t}const c=document.createElement('canvas');c.width=cw;c.height=ch;c.getContext('2d').drawImage(im0,(im0.width-cw)/2,(im0.height-ch)/2,cw,ch,0,0,cw,ch);
  const d=await PDFDocument.create(),im=await d.embedJpg(new Uint8Array(await(await canvasBlob(c,'image/jpeg',.95)).arrayBuffer())),p=d.addPage([595,842]),cols=Math.floor((595-50)/(w+6));for(let i=0;i<n;i++){const y=842-28-h-Math.floor(i/cols)*(h+6);if(y<20)break;p.drawImage(im,{x:28+(i%cols)*(w+6),y,width:w,height:h})}return pdfOut(d,'photo-sheet.pdf')}},
{id:'scan',n:'Scan Filter (B/W Document)',d:'फोटो को साफ़ स्कैन जैसा बनाएँ',acc:'image/*',multi:1,opts:[['c','Contrast (1-3)','text']],
 async run(fs,o){const out=[],k=+o.c||1.6;for(const f of fs){const i=await loadImg(f),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const D=x.getImageData(0,0,c.width,c.height),p=D.data;for(let j=0;j<p.length;j+=4){let g=.3*p[j]+.59*p[j+1]+.11*p[j+2];g=Math.max(0,Math.min(255,(g-128)*k+128+20));p[j]=p[j+1]=p[j+2]=g}x.putImageData(D,0,0);out.push({name:'scan-'+f.name.replace(/\.\w+$/,'')+'.jpg',blob:await canvasBlob(c,'image/jpeg',.9)})}return out}},
{id:'photo',n:'Photo Resize',d:'चौड़ाई/ऊँचाई (px) और अधिकतम KB',acc:'image/*',opts:[['w','Width px','text'],['h','Height px','text'],['kb','Max size KB (optional)','text']],
 async run(fs,o){const i=await loadImg(fs[0]),c=document.createElement('canvas'),w=Number(o.w)||i.width,h=Number(o.h)||Math.round(w*i.height/i.width),kb=Number(o.kb)||0;if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>12000||h>12000)throw Error('Width और Height 1 से 12000 px के बीच रखें');if(kb<0||kb>20000)throw Error('Max KB की वैल्यू सही नहीं है');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);let q=.95,b=await canvasBlob(c,'image/jpeg',q);for(let tries=0;kb&&b.size>kb*1024&&q>.12&&tries<15;tries++){q=Math.max(.12,q-.06);b=await canvasBlob(c,'image/jpeg',q)}return[{name:'resized.jpg',blob:b}]}},
{id:'imgc',n:'Image Compress',d:'फोटो का साइज़ घटाएँ',acc:'image/*',multi:1,opts:[['q','Quality %','text'],['mw','Max width px','text']],
 async run(fs,o){const out=[];for(const f of fs){const i=await loadImg(f),s=Math.min(1,(+o.mw||1600)/i.width),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);out.push({name:'c-'+f.name.replace(/\.\w+$/,'')+'.jpg',blob:await canvasBlob(c,'image/jpeg',(+o.q||60)/100)})}return out}},
{id:'crop',n:'Image Crop',d:'बीच से तय अनुपात में क्रॉप',acc:'image/*',opts:[['r','Ratio','sel',['3.5:4.5 (Passport)','1:1','3:4','4:3','16:9']]],
 async run(fs,o){const i=await loadImg(fs[0]),[a,b]=o.r.split(' ')[0].split(':').map(Number),t=a/b;let w=i.width,h=w/t;if(h>i.height){h=i.height;w=h*t}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,(i.width-w)/2,(i.height-h)/2,w,h,0,0,w,h);return[{name:'cropped.jpg',blob:await canvasBlob(c,'image/jpeg',.95)}]}},
{id:'conv',n:'Image Format Convert',d:'JPG / PNG / WEBP में बदलें',acc:'image/*',multi:1,opts:[['f','To','sel',['jpg','png','webp']]],
 async run(fs,o){const t={jpg:'image/jpeg',png:'image/png',webp:'image/webp'}[o.f],out=[];for(const f of fs){const i=await loadImg(f),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');if(o.f=='jpg'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(i,0,0);out.push({name:f.name.replace(/\.\w+$/,'')+'.'+o.f,blob:await canvasBlob(c,t,.92)})}return out}}];
const TI={img2pdf:'🖼️',pdf2img:'📑',merge:'🔗',split:'✂️',compress:'🗜️',rotate:'🔄',delete:'🗑️',reorder:'↕️',watermark:'💧',addtext:'🔤',sign:'✍️',photo:'📐',imgc:'📉',crop:'🔲',conv:'🔁',pgnum:'🔢',pass:'🪪',scan:'📠'};
const toolCard=t=>`<div class="card site tool" data-tool="${t.id}" style="--h:${hue(t.id)}"><div class="sh"><span class="chip">${TI[t.id]||'🧩'}</span><span class="tag">${t.acc.includes('pdf')?'PDF':'Image'}</span></div><b>${t.n}</b><p>${t.d}</p><button class="btn alt">Open tool</button></div>`;
const bindTools=()=>$$('[data-tool]').forEach(c=>c.onclick=()=>openTool(c.dataset.tool));
function vTools(){$('#view').innerHTML=`<h2>${T('t2')}</h2><p class="note">आपकी चुनी हुई फाइलें ब्राउज़र में प्रोसेस होती हैं और सर्वर पर अपलोड नहीं की जातीं। PDF टूल्स की लाइब्रेरी लोड करने के लिए इंटरनेट आवश्यक है।</p><div class="bar"><button class="btn alt" id="openOnlineTools">🌐 Online PDF & Image Websites (30)</button></div><div class="grid">${TOOLS.map(toolCard).join('')}</div>`;$('#openOnlineTools').onclick=()=>go('online');bindTools()}
function openTool(id){
 const t=TOOLS.find(x=>x.id==id);
 $('#view').innerHTML=`<div class="bar"><button class="btn alt sm" id="back">← Tools</button></div><h2>${t.n}</h2><p class="note">${t.d}</p>
 <div class="card"><div class="drop"><input type="file" id="tf" accept="${t.id=='img2pdf'?'image/*':t.acc}" ${t.multi?'multiple':''}></div><p id="fileStatus" class="note">अभी कोई फाइल नहीं चुनी गई है।</p>
 ${t.opts.map(([k,l,ty,ch])=>`<label>${l}</label>${ty=='sel'?`<select data-o="${k}">${ch.map(c=>`<option>${c}</option>`).join('')}</select>`:`<input data-o="${k}">`}`).join('')}
 <p><button class="btn" id="run">Run</button></p><div id="res" class="out"></div></div>`;
 $('#back').onclick=vTools2;
 $('#tf').onchange=e=>{const fs=[...(e.target.files||[])];$('#fileStatus').textContent=fs.length?('Selected: '+fs.map(f=>f.name).join(', ')):'अभी कोई फाइल नहीं चुनी गई है।'};
 $('#run').onclick=async()=>{const fs=[...$('#tf').files];if(!fs.length)return toast('पहले फाइल चुनें');if(!t.multi&&fs.length>1)return toast('इस टूल के लिए एक ही फाइल चुनें');const o={};$$('[data-o]').forEach(e=>o[e.dataset.o]=e.value);const run=$('#run');run.disabled=true;run.textContent='Processing…';$('#res').innerHTML='<span class="note">Processing…</span>';
  try{const r=await t.run(fs,o);$('#res').innerHTML='';if(!Array.isArray(r)||!r.length)throw Error('कोई आउटपुट तैयार नहीं हुआ');r.forEach(x=>{const a=document.createElement('button');a.type='button';a.className='btn';a.textContent='⬇ '+x.name+' ('+Math.round(x.blob.size/1024)+' KB)';a.onclick=()=>saveBlob(x.blob,x.name);$('#res').append(a)})}
  catch(e){$('#res').innerHTML=`<span class="neg">Error: ${esc(e.message||'अज्ञात त्रुटि')}</span>`}finally{run.disabled=false;run.textContent='Run'}}
}
const vTools2=()=>go('tools');

/* ---------- CSC Management ---------- */
const MS=[['dash','Dashboard'],['cust','Customers'],['apps','Applications'],['acc','Income & Expense'],['price','Price List'],['rep','Reports']];
function vManage(){
 $('#view').innerHTML=`<div class="sub">${MS.map(([k,l])=>`<button data-s="${k}" class="${k==sub?'on':''}">${l}</button>`).join('')}</div><div id="mv"></div>`;
 $$('.sub button').forEach(b=>b.onclick=()=>{sub=b.dataset.s;vManage()});
 ({dash:mDash,cust:mCust,apps:mApps,acc:mAcc,price:mPrice,rep:mRep})[sub]();
}
const tbl=(h,r)=>`<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.join('')||`<tr><td colspan="${h.length}" class="note">अभी कोई रिकॉर्ड नहीं – ऊपर "Add" दबाएँ।</td></tr>`}</table></div>`;
const income=a=>+a.paid||0, profit=a=>(+a.paid||0)-(+a.cost||0);
function form(title,fields,vals,onSave){
 const d=$('#dlg');d.innerHTML=`<h2>${title}</h2>${fields.map(([k,l,ty,ch])=>`<label>${l}</label>${ty=='sel'?`<select data-f="${k}">${ch.map(c=>`<option ${vals[k]==c?'selected':''}>${esc(c)}</option>`).join('')}</select>`:ty=='area'?`<textarea data-f="${k}" rows="2">${esc(vals[k])}</textarea>`:`<input data-f="${k}" type="${ty||'text'}" ${ty=='number'?'min="0" step="0.01"':''} value="${esc(vals[k])}">`}`).join('')}
 <p><button class="btn" id="fs">Save</button> <button class="btn alt" id="fc">Cancel</button></p>`;
 d.showModal();$('#fc').onclick=()=>d.close();
 $('#fs').onclick=()=>{const o={};$$('[data-f]',d).forEach(e=>o[e.dataset.f]=e.value);onSave(o);d.close()};
}
function range(){const t=today(),m=t.slice(0,7);return{t,m}}
function mDash(){
 const{t,m}=range(),A=DB.apps,td=A.filter(a=>a.date==t),
 inc=td.reduce((s,a)=>s+income(a),0),due=A.reduce((s,a)=>s+Math.max(0,(+a.charge||0)-(+a.paid||0)),0),
 exp=DB.exp.filter(e=>e.date==t).reduce((s,e)=>s+(+e.amt||0),0);
 const st=[["आज की कुल कमाई",inr(inc)],["आज के ग्राहक",new Set(td.map(a=>a.mobile||a.name)).size],["आज के लेन-देन",td.length],["Pending",A.filter(a=>a.status=='Pending').length],["Completed",A.filter(a=>a.status=='Completed').length],["बकाया (ग्राहक से)",inr(due)],["आज का खर्च",inr(exp)],["आज का मुनाफा",inr(inc-td.reduce((s,a)=>s+(+a.cost||0),0)-exp)]];
 const bySvc={};A.filter(a=>String(a.date||'').startsWith(m)).forEach(a=>bySvc[a.service]=(bySvc[a.service]||0)+income(a));
 $('#mv').innerHTML=`<div class="stats">${st.map(s=>`<div class="stat"><small>${s[0]}</small><b>${s[1]}</b></div>`).join('')}</div><h3>सेवा के हिसाब से कमाई (इस माह)</h3>${tbl(['Service','Income'],Object.entries(bySvc).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${inr(v)}</td></tr>`))}`;
}
function mCust(){
 const c={};DB.apps.forEach(a=>{const k=a.mobile||a.name;(c[k]=c[k]||{name:a.name,mobile:a.mobile,n:0,paid:0,due:0,last:''}).n++;c[k].paid+=income(a);c[k].due+=Math.max(0,(+a.charge||0)-(+a.paid||0));if(a.date>c[k].last)c[k].last=a.date});
 $('#mv').innerHTML=`<div class="bar"><input id="cq" placeholder="नाम / मोबाइल खोजें" style="max-width:280px"></div><div id="ct"></div>`;
 const draw=()=>{const f=$('#cq').value.toLowerCase();$('#ct').innerHTML=tbl(['Name','Mobile','Services','Paid','Due','Last visit'],Object.values(c).filter(x=>(x.name+x.mobile).toLowerCase().includes(f)).map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.mobile)}</td><td>${x.n}</td><td>${inr(x.paid)}</td><td class="${x.due?'neg':''}">${inr(x.due)}</td><td>${x.last}</td></tr>`))};$('#cq').oninput=draw;draw();
}
const FIELDS=()=>[['name','Customer name'],['mobile','Mobile','tel'],['service','Service','sel',DB.prices.map(p=>p.service).concat('Other')],['date','Date','date'],['status','Status','sel',STATUS],['charge','Service charge ₹','number'],['paid','Paid ₹','number'],['cost','Operator/Govt cost ₹','number'],['operator','Operator name'],['docs','Documents checklist','area'],['note','Note','area']];
function mApps(){
 $('#mv').innerHTML=`<div class="bar"><button class="btn" id="add">+ New application</button><select id="sf" style="max-width:170px"><option value="">All status</option>${STATUS.map(s=>`<option>${s}</option>`).join('')}</select></div><div id="at"></div>`;
 $('#add').onclick=()=>editApp({date:today(),status:'New',service:DB.prices[0]?.service,charge:DB.prices[0]?.price,docs:DB.prices[0]?.docs});
 const draw=()=>{const f=$('#sf').value;$('#at').innerHTML=tbl(['No.','Customer','Service','Date','Status','Charge','Paid','Actions'],DB.apps.filter(a=>!f||a.status==f).slice().reverse().map(a=>`<tr><td>${a.no}</td><td>${esc(a.name)}<br><small class="note">${esc(a.mobile)}</small></td><td>${esc(a.service)}</td><td>${a.date}</td><td><span class="pill s-${a.status}">${a.status}</span></td><td>${inr(a.charge)}</td><td>${inr(a.paid)}</td><td><button class="btn sm" data-e="${a.id}">Edit</button> <button class="btn sm alt" data-r="${a.id}">Receipt</button> <button class="btn sm del" data-d="${a.id}">✕</button></td></tr>`));
  $$('[data-e]').forEach(b=>b.onclick=()=>editApp(DB.apps.find(a=>a.id==b.dataset.e)));
  $$('[data-r]').forEach(b=>b.onclick=()=>receipt(DB.apps.find(a=>a.id==b.dataset.r)));
  $$('[data-d]').forEach(b=>b.onclick=()=>{if(confirm('यह आवेदन हटाएँ?')){DB.apps=DB.apps.filter(a=>a.id!=b.dataset.d);save();mApps()}})};
 $('#sf').onchange=draw;draw();
}
function editApp(a){
 form(a.id?'Edit application':'New application',FIELDS(),a,o=>{if(!o.name.trim())return toast('ग्राहक का नाम डालें');if(o.mobile&&!/^[0-9+()\-\s]{8,16}$/.test(o.mobile))return toast('मोबाइल नंबर सही डालें');if(!o.service)return toast('Service चुनें');if(!o.date)return toast('Date चुनें');for(const k of ['charge','paid','cost'])if(!Number.isFinite(Number(o[k]))||Number(o[k])<0)return toast('रकम 0 या उससे अधिक रखें');if(Number(o.paid)>Number(o.charge))return toast('Paid रकम Charge से अधिक है');
  if(a.id)Object.assign(a,o);else DB.apps.push({...o,id:Date.now(),no:'CSC-'+String(DB.seq++).padStart(4,'0')});save();mApps()});
 const d=$('#dlg');$('[data-f=service]',d).onchange=e=>{const p=DB.prices.find(x=>x.service==e.target.value);if(p&&!a.id){$('[data-f=charge]',d).value=p.price;$('[data-f=docs]',d).value=p.docs}};
}
function mAcc(){
 const{m}=range(),ex=DB.exp.filter(e=>String(e.date||'').startsWith(m)),ap=DB.apps.filter(a=>String(a.date||'').startsWith(m)),inc=ap.reduce((s,a)=>s+income(a),0),cost=ap.reduce((s,a)=>s+(+a.cost||0),0),e=ex.reduce((s,x)=>s+(+x.amt||0),0);
 $('#mv').innerHTML=`<div class="stats"><div class="stat"><small>माह की कमाई</small><b>${inr(inc)}</b></div><div class="stat"><small>ऑपरेटर/सरकारी खर्च</small><b>${inr(cost)}</b></div><div class="stat"><small>अन्य खर्च</small><b>${inr(e)}</b></div><div class="stat"><small>कुल मुनाफा/नुकसान</small><b class="${inc-cost-e>=0?'pos':'neg'}">${inr(inc-cost-e)}</b></div></div>
 <div class="bar"><button class="btn" id="ax">+ Add expense</button></div>${tbl(['Date','Type','Amount','Note',''],DB.exp.slice().reverse().map(x=>`<tr><td>${x.date}</td><td>${esc(x.type)}</td><td>${inr(x.amt)}</td><td>${esc(x.note)}</td><td><button class="btn sm del" data-x="${x.id}">✕</button></td></tr>`))}`;
 $('#ax').onclick=()=>form('New expense',[['date','Date','date'],['type','Type','sel',['दुकान का किराया','बिजली बिल','इंटरनेट बिल','कर्मचारी वेतन','अन्य खर्च']],['amt','Amount ₹','number'],['note','Note']],{date:today()},o=>{if(!o.date||!Number.isFinite(Number(o.amt))||Number(o.amt)<=0)return toast('Date और सही Amount डालें');DB.exp.push({...o,amt:Number(o.amt),id:Date.now()});save();mAcc()});
 $$('[data-x]').forEach(b=>b.onclick=()=>{DB.exp=DB.exp.filter(x=>x.id!=b.dataset.x);save();mAcc()});
}
function mPrice(){
 $('#mv').innerHTML=`<div class="bar"><button class="btn" id="ap">+ Add service</button></div>${tbl(['Service','Charge','Documents',''],DB.prices.map((p,i)=>`<tr><td>${esc(p.service)}</td><td>${inr(p.price)}</td><td style="white-space:normal">${esc(p.docs)}</td><td><button class="btn sm del" data-p="${i}">✕</button></td></tr>`))}`;
 $('#ap').onclick=()=>form('New service',[['service','Service name'],['price','Charge ₹','number'],['docs','Document checklist','area']],{},o=>{if(!o.service?.trim()||!Number.isFinite(Number(o.price))||Number(o.price)<0)return toast('Service और सही Charge डालें');DB.prices.push({...o,price:Number(o.price)});save();mPrice()});
 $$('[data-p]').forEach(b=>b.onclick=()=>{DB.prices.splice(+b.dataset.p,1);save();mPrice()});
}
function mRep(){
 const{t,m}=range(),wd=new Date();wd.setDate(wd.getDate()-6);const wk=`${wd.getFullYear()}-${String(wd.getMonth()+1).padStart(2,'0')}-${String(wd.getDate()).padStart(2,'0')}`;
 const r=(l,f)=>{const ap=DB.apps.filter(f),inc=ap.reduce((s,a)=>s+income(a),0),pr=ap.reduce((s,a)=>s+profit(a),0);return`<tr><td>${l}</td><td>${ap.length}</td><td>${inr(inc)}</td><td>${inr(pr)}</td></tr>`};
 const ops={};DB.apps.forEach(a=>{const k=a.operator||'Owner';ops[k]=ops[k]||{n:0,i:0};ops[k].n++;ops[k].i+=income(a)});
 $('#mv').innerHTML=`<h3>Reports</h3>${tbl(['Period','Applications','Income','Profit (before other expenses)'],[r('Daily (आज)',a=>a.date==t),r('Weekly (7 दिन)',a=>a.date>=wk&&a.date<=t),r('Monthly',a=>a.date.startsWith(m))])}<h3>Operator-wise</h3>${tbl(['Operator','Works','Income'],Object.entries(ops).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.n}</td><td>${inr(v.i)}</td></tr>`))}<p><button class="btn alt" onclick="print()">Print report</button></p>`;
}
async function receipt(a){
 try{
  const{PDFDocument}=PDF(),c=document.createElement('canvas');c.width=900;c.height=1200;const x=c.getContext('2d');if(!x)throw Error('Receipt canvas उपलब्ध नहीं है');
  x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#0a1f44';x.fillRect(0,0,c.width,190);
  x.fillStyle='#ffffff';x.textAlign='left';x.font='bold 48px Hind, sans-serif';x.fillText('CSC Services Pro',60,78);x.font='28px Hind, sans-serif';x.fillText('TAVORYXEN TECHNOLOGIES',60,130);
  x.fillStyle='#17243a';x.font='bold 32px Hind, sans-serif';x.fillText('SERVICE RECEIPT',60,255);
  const rows=[['Receipt No',a.no],['Date',a.date],['Customer',a.name],['Mobile',a.mobile||'-'],['Service',a.service],['Status',a.status],['Service charge',inr(a.charge)],['Paid',inr(a.paid)],['Balance',inr(Math.max(0,(+a.charge||0)-(+a.paid||0)))]];
  let y=330;for(const[k,v]of rows){x.fillStyle='#62708a';x.font='26px Hind, sans-serif';x.fillText(k,60,y);x.fillStyle='#0c1a30';x.font='bold 27px Hind, sans-serif';const val=String(v??'-');x.fillText(val.length>34?val.slice(0,31)+'…':val,390,y);x.strokeStyle='#e3e9f2';x.beginPath();x.moveTo(60,y+22);x.lineTo(840,y+22);x.stroke();y+=82}
  x.fillStyle='#62708a';x.font='24px Hind, sans-serif';x.fillText('Thank you! Please keep this receipt.',60,1100);
  const img=await canvasBlob(c,'image/jpeg',.92),d=await PDFDocument.create(),im=await d.embedJpg(new Uint8Array(await img.arrayBuffer())),pg=d.addPage([450,600]);pg.drawImage(im,{x:0,y:0,width:450,height:600});
  const bl=new Blob([await d.save()],{type:'application/pdf'}),dl=$('#dlg');dl.innerHTML=`<h2>Receipt ${esc(a.no)}</h2><p><button class="btn" id="receiptSave" type="button">⬇ PDF Receipt</button> <a class="btn alt" target="_blank" rel="noopener" href="https://wa.me/${(a.mobile||'').replace(/\D/g,'').replace(/^(\d{10})$/,'91$1')}?text=${encodeURIComponent(`CSC Services Pro\nReceipt ${a.no}\n${a.service}\nCharge: ${a.charge||0}, Paid: ${a.paid||0}\nStatus: ${a.status}`)}">WhatsApp पर भेजें</a></p><p class="note">WhatsApp पर टेक्स्ट अपडेट खुलेगा; PDF अलग से डाउनलोड करके अटैच करें।</p><button class="btn alt" id="fc">Close</button>`;dl.showModal();$('#receiptSave').onclick=()=>saveBlob(bl,`${a.no}.pdf`);$('#fc').onclick=()=>dl.close()
 }catch(e){toast(e.message||'Receipt नहीं बन सकी')}
}

/* ---------- Help / Settings ---------- */
function vHelp(){
 $('#view').innerHTML=`<h2>${T('t4')}</h2><div class="grid">
 <div class="card"><b>Backup & Restore</b><p class="note">सारा डेटा इसी ब्राउज़र में सेव है। नियमित बैकअप लें।</p><button class="btn" id="bk">⬇ Backup</button> <label class="btn alt" style="display:inline-block;margin:0">Restore<input type="file" id="rs" accept=".json" hidden></label></div>
 <div class="card"><b>PIN Lock</b><p class="note">ऐप खुलते समय PIN माँगेगा (खाली छोड़ें = बंद)। यह ऐप लॉक है, डेटा एन्क्रिप्शन नहीं; डिवाइस लॉक भी चालू रखें।</p><input id="pn" type="password" inputmode="numeric" placeholder="New PIN" value="${esc(DB.pin)}"><p><button class="btn" id="ps">Save PIN</button></p></div>
 <div class="card"><b>Important Links</b><p class="note">UIDAI · PAN · IRCTC · MyScheme · e-Shram — होम पेज की श्रेणियों और Websites टैब में खुलते हैं।</p><button class="btn alt" data-go="sites">Websites खोलें</button></div>
 <div class="card"><b>About</b><p class="note">CSC Services Pro v1.0<br>TAVORYXEN TECHNOLOGIES<br>वेबसाइट की लिस्ट बदलने के लिए app.js में SITES खोलें।</p></div></div>`;
 $('#bk').onclick=()=>saveBlob(new Blob([JSON.stringify(DB,null,2)],{type:'application/json'}),`csc-backup-${today()}.json`);
 $('#rs').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>10*1024*1024)throw Error('Backup file 10 MB से बड़ी है');const data=JSON.parse(await f.text());if(!data||!Array.isArray(data.apps)||!Array.isArray(data.exp)||!Array.isArray(data.prices))throw Error('Backup format सही नहीं है');if(!confirm('Restore करने पर अभी का डेटा बदल जाएगा। पहले मौजूदा डेटा का Backup लें। जारी रखें?'))return;DB=Object.assign({},DEF,data);DB.apps=Array.isArray(data.apps)?data.apps:[];DB.exp=Array.isArray(data.exp)?data.exp:[];DB.prices=Array.isArray(data.prices)?data.prices:DEF.prices.slice();save();toast('Restore हो गया');render()}catch(err){toast(err.message||'गलत बैकअप फाइल')}finally{e.target.value=''}};
 $('#ps').onclick=async()=>{const pin=$('#pn').value.trim();if(pin&&(!/^\d{4,8}$/.test(pin)))return toast('PIN 4 से 8 अंकों का होना चाहिए');try{if(pin){const salt=crypto.getRandomValues(new Uint8Array(16));DB.pinSalt=[...salt].map(x=>x.toString(16).padStart(2,'0')).join('');DB.pinHash=await hashPin(pin,DB.pinSalt);DB.pin=''}else{DB.pin='';DB.pinHash='';DB.pinSalt=''}if(save())toast(pin?'PIN सुरक्षित किया गया':'PIN Lock बंद किया गया')}catch(err){toast('इस डिवाइस पर PIN सुरक्षा उपलब्ध नहीं है');console.error(err)}};
 $$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
}

/* ---------- PIN lock + start ---------- */
async function hashPin(pin,salt){if(!crypto?.subtle)throw Error('Secure crypto unavailable');const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']),bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:120000,hash:'SHA-256'},material,256);return [...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function startApp(){
 if(DB.pin&&!DB.pinHash){try{const salt=crypto.getRandomValues(new Uint8Array(16));DB.pinSalt=[...salt].map(x=>x.toString(16).padStart(2,'0')).join('');DB.pinHash=await hashPin(DB.pin,DB.pinSalt);DB.pin='';save()}catch(e){console.warn('PIN migration could not be completed',e)}}
 const locked=!!((DB.pinHash&&DB.pinSalt)||DB.pin);$('#lock').hidden=!locked;
 const unlock=async()=>{try{const value=$('#pinin').value;if(!value)return toast('PIN डालें');const ok=DB.pinHash&&DB.pinSalt?await hashPin(value,DB.pinSalt)===DB.pinHash:value===DB.pin;if(ok){$('#lock').hidden=true;$('#pinin').value=''}else{toast('गलत PIN');$('#pinin').value=''}}catch(e){toast('PIN जाँच नहीं हो सकी')}};$('#pinbtn').onclick=unlock;$('#pinin').onkeydown=e=>{if(e.key==='Enter')unlock()};render();
}
startApp();
