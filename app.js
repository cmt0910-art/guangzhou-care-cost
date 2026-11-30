const $=s=>document.querySelector(s);
const dentalFees="https://www.gzlwkq.com/InfoDisclosure/ArticleShow.aspx?AID=3676";
const fees={
  "Tooth extraction":["¥100 simple / ¥240 impacted · per tooth",dentalFees],
  "Bone grafting":["¥1,827–3,364 · service per site; material extra",dentalFees],
  "Implant-site soft-tissue graft":["¥1,037 · service per site",dentalFees],
  "Immediate implant placement surcharge":["¥486 · per tooth",dentalFees],
  "Temporary implant crown":["¥892 · service per tooth",dentalFees],
  "Crown or post":["Crown ¥1,500–6,500 / post from ¥800",dentalFees],
  "Retreatment or difficult canals":["From ¥128 / canal; difficult canal add ¥72–138",dentalFees],
  "Replacement of existing veneers":["Removal service ¥163 / restoration, plus new veneer",dentalFees],
  "Root canal treatment":["¥500–1,500 · basic planning estimate",dentalFees],
  "Post or core":["From ¥800 / canal · service only",dentalFees],
  "Complex impaction or additional surgery":["Complex impaction add ¥240 / tooth",dentalFees],
  "Sedation":["Local anaesthesia ¥29–104 / visit; deeper sedation quoted separately",dentalFees],
  "Polyp removal (~¥2,000 per polyp in cited guide)":["About ¥2,000 / polyp incl. pathology", "https://www.gzhe.org.cn/uploadfiles/2023/06/20230625100057057.pdf"],
  "Gum or bite treatment":["Case-specific · ask after examination",null],
  "Biopsy or pathology":["Depends on samples taken · ask hospital",null],
  "Tests added after consultation":["Per test · request written item list",null],
  "Treatment for any findings":["New treatment plan required",null],
  "Employer-specific tests":["Per test · ask employer and hospital",null],
  "CT angiography or other advanced imaging":["Separate imaging estimate required",null],
  "Treatment or medications":["New treatment plan required",null],
  "Additional tests advised by a clinician":["Per test · request item list",null],
  "Follow-up treatment":["New treatment plan required",null]
};
const travelWords=/^(Travel|English report|Translation)/;
const supportFees=[
  ["Hotel", "¥300–800 / room-night · planning band", "https://about.travel/china/guangzhou/hotels/"],
  ["Medical interpreter", "From ¥200 / hour or ¥800 / day", "https://www.translationchina.com/blog/foreign-patient-hospital-guangzhou-interpreter.html"],
  ["Local metro", "From ¥2 / ride", "https://www.gz.gov.cn/attachment/7/7792/7792262/10198954.pdf"],
  ["Flights", "Depends on departure city and travel dates", null]
];
function feeRow(label,price,link){return `<li class="fee-row"><span>${escapeHtml(label)}</span><span>${link?`<a href="${link}" target="_blank" rel="noopener noreferrer" title="Price source">${escapeHtml(price)} ↗</a>`:escapeHtml(price)}</span></li>`}

const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function matchNeed(value){const q=value.trim().toLowerCase();return q?needs.find(n=>n.aliases.some(a=>q.includes(a)))||null:null}
function run(value){$('#query').value=value;const n=matchNeed(value),box=$('#estimate');box.hidden=false;$('#suggestion').hidden=true;box.innerHTML=n?`<div class="estimate-card"><div class="estimate-head"><div><p class="section-kicker">YOUR COST GUIDE</p><h2>${escapeHtml(n.label)}</h2><p>${escapeHtml(n.description)}</p></div><span class="estimate-badge ${n.price?'verified':'pending'}">${n.price?(n.basis?.includes('Modelled')?'◌ Modelled estimate':n.basis?.includes('Market')?'◌ Market estimate':'✓ Published price basis'):'▤ Itemized guide'}</span></div><div class="result-grid"><div class="result-main"><div class="total-panel"><span>${n.price?(n.basis?.includes('Modelled')?'Planning estimate':n.basis?.includes('Market')?'Indicative market range':'Published reference'):'Full price needs confirmation'}</span><strong>${escapeHtml(n.price||'No reliable total yet')}</strong><small>${escapeHtml(n.basis||'Known bill components are below')}</small></div><h3>What is in the bill</h3><div class="line-items">${n.rows.map(r=>`<div class="line-item"><div><strong>${escapeHtml(r[0])}</strong><span>${escapeHtml(r[1])}</span></div><b>${escapeHtml(r[2]||'Confirm')}</b></div>`).join('')}</div></div><aside class="result-aside"><h3>May cost extra</h3><ul>${n.extras.filter(x=>!travelWords.test(x)).map(x=>feeRow(x,...(fees[x]||["Price varies · ask hospital",null]))).join('')}</ul><h3 class="support-heading">Travel & support</h3><ul>${supportFees.map(x=>feeRow(...x)).join('')}</ul><p>Medical extras and travel are separate from the headline treatment estimate. Multiply nightly and daily rates by your actual stay.</p></aside></div><div class="estimate-foot"><p>${escapeHtml(n.note)}</p><div class="estimate-actions">${n.source?`<a href="${n.source}" target="_blank" rel="noopener noreferrer">View price source ↗</a>`:''}${n.extraSource?`<a href="${n.extraSource}" target="_blank" rel="noopener noreferrer">Second example ↗</a>`:''}<button id="copy-enquiry">▤ Copy enquiry</button></div></div></div>`:`<div class="estimate-card no-match"><p class="section-kicker">LET'S BE PRECISE</p><h2>We don't have a reliable estimate for that yet.</h2><p>Try a specific treatment from the suggestions above. We show a number only when a published basis supports it.</p></div>`;
if(n)$('#copy-enquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(`I am considering ${n.label} in Guangzhou. Please confirm the hospital, full itemized price, possible extras, appointment availability, number of visits and English support.`);$('#copy-enquiry').textContent='✓ Copied'}catch{$('#copy-enquiry').textContent='Copy unavailable'}});
setTimeout(()=>box.scrollIntoView({behavior:'smooth',block:'center'}),40)}
$('#search-form').addEventListener('submit',e=>{e.preventDefault();run($('#query').value)});
$('#query').addEventListener('input',e=>{const m=matchNeed(e.target.value);$('#suggestion').hidden=!m;if(m)$('#suggestion').textContent=`Search “${m.label}”`;$('#suggestion').onclick=()=>run(m.label)});
$('#popular').innerHTML=['Dental','Checkups'].map(g=>`<div class="popular-row"><span>${g}</span><div>${needs.filter(n=>n.group===g).map(n=>`<button type="button" data-need="${n.id}">${escapeHtml(n.label)}</button>`).join('')}</div></div>`).join('');
$('#popular').addEventListener('click',e=>{const id=e.target.closest('[data-need]')?.dataset.need;if(id)run(needs.find(n=>n.id===id).label)});
$('#hospital-grid').innerHTML=hospitals.map(h=>`<a class="hospital-card" href="${h.url}" target="_blank" rel="noopener noreferrer"><span class="hospital-icon ${h.tone}">${h.initials}</span><span class="hospital-type">${h.type}</span><h3>${escapeHtml(h.name)}</h3><p>${escapeHtml(h.detail)}</p><span class="hospital-link">Official information ↗</span></a>`).join('');
