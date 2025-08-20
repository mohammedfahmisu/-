
const LS="acc_v3";
function defaults(){return { lang:'ar', theme:'dark',
  settings:{biz:'مؤسستي',currency:'SAR',vat:0, invoicePrefix:'INV-', prPrefix:'PUR-', retPrefix:'RET-', gmailClientId:'', gmailEmail:'', driveEnabled:false},
  counters:{customers:1,suppliers:1,products:1,users:1,sales:1001,purchases:2001,returns:3001,payments:4001},
  users:[{id:1,username:'admin',password:'admin123',role:'admin',name:'Administrator'}],
  customers:[], suppliers:[], products:[], sales:[], purchases:[], returns:[], payments:[]
};}
function load(){try{return JSON.parse(localStorage.getItem(LS))||defaults();}catch(e){return defaults();}}
function save(s){localStorage.setItem(LS, JSON.stringify(s));}
function by(id){return document.getElementById(id)}
function esc(s){return (s??'').toString().replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function money(n){ const s=load(); n=Number(n||0); return n.toLocaleString((s.lang==='ar'?'ar-EG':'en-US'),{minimumFractionDigits:2,maximumFractionDigits:2})+' '+(s.settings.currency||'SAR'); }
function fillSelect(id,list,placeholder){ const el=by(id); if(!el) return; el.innerHTML = `<option value="">${placeholder||'اختر'}</option>` + (list||[]).map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join(''); }
function base64File(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file);});}
function handleImgInput(input, imgEl){ const f=input.files[0]; if(!f) return; base64File(f).then(b64=>{ imgEl.src=b64; imgEl.dataset.img=b64; }); }
function applyLang(){ const s=load(); const l=s.lang||'ar'; document.documentElement.dir = (l==='ar'?'rtl':'ltr'); document.body.classList.toggle('ltr', l==='en'); const btn=by('langbtn'); if(btn) btn.textContent=(l==='ar'?'EN':'عربي');}
function setLang(l){ const s=load(); s.lang=l; save(s); location.reload(); }
function applyTheme(){ const s=load(); const t=s.theme||'dark'; document.documentElement.setAttribute('data-theme', t==='light'?'light':'dark'); const btn=by('themebtn'); if(btn) btn.textContent = (t==='light'?'داكن':'فاتح'); }
function setTheme(t){ const s=load(); s.theme=t; save(s); applyTheme(); }
function currentUser(){ try{return JSON.parse(sessionStorage.getItem('user')||'null');}catch(e){return null;} }
function login(e){ if(e) e.preventDefault(); const u=by('username').value.trim(), p=by('password').value; const s=load(); const ok=s.users.find(x=>x.username===u && x.password===p); if(ok){ sessionStorage.setItem('user', JSON.stringify(ok)); location.href='home.html'; } else alert('بيانات الدخول غير صحيحة'); }
function logout(){ sessionStorage.removeItem('user'); location.href='index.html'; }
function topbarInit(){ const u=currentUser(); const area=by('userArea'); if(area && u){ area.innerHTML=`<span class="badge">${esc(u.username)} (${esc(u.role)})</span> <button class="langbtn" onclick="logout()">تسجيل الخروج</button>`; } }

/* Data */
function addCustomer(e){ e.preventDefault(); const s=load(); const id=Number(by('c_id').value||0); const name=by('c_name').value.trim(); if(!name) return;
  const obj={ id:id||s.counters.customers++, name, phone:by('c_phone').value, email:by('c_email').value, address:by('c_address').value, tax:by('c_tax').value, note:by('c_note').value, img:by('c_img').dataset.img||'' };
  if(id){ const i=s.customers.findIndex(x=>x.id===id); if(i>-1) s.customers[i]=obj; } else s.customers.push(obj); save(s); renderCustomers(); e.target.reset(); by('c_id').value=''; by('c_img').src=''; by('c_img').dataset.img=''; }
function editCustomer(id){ const s=load(); const c=s.customers.find(x=>x.id===id); if(!c) return; ['id','name','phone','email','address','tax','note'].forEach(k=> by('c_'+k).value = c[k]||''); if(by('c_img')){ by('c_img').src=c.img||''; by('c_img').dataset.img=c.img||''; } }
function delCustomer(id){ const s=load(); s.customers=s.customers.filter(x=>x.id!==id); save(s); renderCustomers(); }
function renderCustomers(){ const s=load(); const tb=by('customersBody'); if(!tb) return; tb.innerHTML = s.customers.map(c=>`<tr><td>${c.id}</td><td><div style="display:flex;gap:8px;align-items:center"><img class="thumb" src="${c.img||''}" onerror="this.style.display='none'"/><div>${esc(c.name)}</div></div></td><td>${esc(c.phone||'')}</td><td>${esc(c.email||'')}</td><td><a class="badge" href="statement.html?type=customer&id=${c.id}">كشف</a></td><td class="action"><button class="badge" onclick="editCustomer(${c.id})">تعديل</button><button class="badge" onclick="delCustomer(${c.id})">حذف</button></td></tr>`).join(''); }

function addSupplier(e){ e.preventDefault(); const s=load(); const id=Number(by('s_id').value||0); const obj={ id:id||s.counters.suppliers++, name:by('s_name').value, phone:by('s_phone').value, email:by('s_email').value, img:by('s_img').dataset.img||'' };
  if(id){ const i=s.suppliers.findIndex(x=>x.id===id); if(i>-1) s.suppliers[i]=obj; } else s.suppliers.push(obj); save(s); renderSuppliers(); e.target.reset(); by('s_id').value=''; by('s_img').src=''; by('s_img').dataset.img=''; }
function editSupplier(id){ const s=load(); const c=s.suppliers.find(x=>x.id===id); if(!c) return; ['id','name','phone','email'].forEach(k=> by('s_'+k).value = c[k]||''); if(by('s_img')){ by('s_img').src=c.img||''; by('s_img').dataset.img=c.img||''; } }
function delSupplier(id){ const s=load(); s.suppliers=s.suppliers.filter(x=>x.id!==id); save(s); renderSuppliers(); }
function renderSuppliers(){ const s=load(); const tb=by('suppliersBody'); if(!tb) return; tb.innerHTML = s.suppliers.map(c=>`<tr><td>${c.id}</td><td><div style="display:flex;gap:8px;align-items:center"><img class="thumb" src="${c.img||''}" onerror="this.style.display='none'"/><div>${esc(c.name)}</div></div></td><td>${esc(c.phone||'')}</td><td>${esc(c.email||'')}</td><td><a class="badge" href="statement.html?type=supplier&id=${c.id}">كشف</a></td><td class="action"><button class="badge" onclick="editSupplier(${c.id})">تعديل</button><button class="badge" onclick="delSupplier(${c.id})">حذف</button></td></tr>`).join(''); }

function addProduct(e){ e.preventDefault(); const s=load(); const id=Number(by('p_id').value||0);
  const obj={ id:id||s.counters.products++, name:by('p_name').value, sku:by('p_sku').value, barcode:by('p_barcode').value, qty:Number(by('p_qty').value||0), cost:Number(by('p_cost').value||0), price:Number(by('p_price').value||0), img:by('p_img').dataset.img||'' };
  if(id){ const i=s.products.findIndex(x=>x.id===id); if(i>-1) s.products[i]=obj; } else s.products.push(obj); save(s); renderProducts(); e.target.reset(); by('p_id').value=''; by('p_img').src=''; by('p_img').dataset.img=''; }
function editProduct(id){ const s=load(); const p=s.products.find(x=>x.id===id); if(!p) return; ['id','name','sku','barcode','qty','cost','price'].forEach(k=> by('p_'+k).value = p[k]||''); if(by('p_img')){ by('p_img').src=p.img||''; by('p_img').dataset.img=p.img||''; } }
function delProduct(id){ const s=load(); s.products=s.products.filter(x=>x.id!==id); save(s); renderProducts(); }
function renderProducts(){ const s=load(); const tb=by('productsBody'); if(!tb) return; tb.innerHTML = s.products.map(p=>`<tr><td>${p.id}</td><td><div style="display:flex;gap:8px;align-items:center"><img class="thumb" src="${p.img||''}" onerror="this.style.display='none'"/><div>${esc(p.name)}</div></div></td><td>${esc(p.sku||'')}</td><td>${esc(p.barcode||'')}</td><td>${p.qty||0}</td><td>${money(p.cost)}</td><td>${money(p.price)}</td><td class="action"><button class="badge" onclick="editProduct(${p.id})">تعديل</button><button class="badge" onclick="delProduct(${p.id})">حذف</button></td></tr>`).join(''); }

/* Invoices */
function addItemRow(containerId){ const s=load(); const cont=by(containerId); const row=document.createElement('div'); row.className='row item-row';
  row.innerHTML = `<div class="col"><label>الصنف</label><select class="input prodSel">${['<option value="">اختر</option>'].concat(s.products.map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>')).join('')}</select></div>
  <div class="col"><label>الكمية</label><input type="number" class="input qtySel" value="1"></div>
  <div class="col"><label>السعر</label><input type="number" class="input priceSel" value="0" step="0.01"></div>
  <div class="col"><label>خصم %</label><input type="number" class="input discSel" value="0"></div>
  <div class="col"><label>ضريبة %</label><input type="number" class="input vatSel" value="0"></div>`;
  cont.appendChild(row);
}
function computeInvoiceFromDOM(){ const items=[...document.querySelectorAll('.item-row')].map(r=>({productId:Number(r.querySelector('.prodSel').value||0), qty:Number(r.querySelector('.qtySel').value||0), price:Number(r.querySelector('.priceSel').value||0), disc:Number(r.querySelector('.discSel').value||0), vat:Number(r.querySelector('.vatSel').value||0)})).filter(x=>x.productId && x.qty>0);
  const rows=items.map(x=>{ const line=x.qty*x.price; const afterDisc=line*(1-x.disc/100); const vatAmt=afterDisc*(x.vat/100); const tot=afterDisc+vatAmt; return {...x, total:tot, vatAmount:vatAmt, line:line}; });
  const sub=rows.reduce((a,b)=>a+b.line,0); const tot=rows.reduce((a,b)=>a+b.total,0); return {items:rows, sub, total:tot};
}
function submitInvoice(kind){ const s=load(); const isSales=(kind==='sales'); const isPurchase=(kind==='purchases'); const partySel=by(isSales?'sale_customer':'purchase_supplier'); if(!partySel || !partySel.value){ alert('اختر الطرف أولًا'); return; }
  const comp=computeInvoiceFromDOM(); if(comp.items.length===0){ alert('أضف بنود'); return; }
  const inv={ id: isSales? s.counters.sales++ : s.counters.purchases++, kind: isSales?'sales':'purchase', date: by('date').value||'2025-08-20', partyId:Number(partySel.value), items: comp.items, subTotal:comp.sub, total:comp.total, paid:Number(by('paid').value||0) };
  inv.items.forEach(it=>{ const p=s.products.find(pp=>pp.id===it.productId); if(!p) return; const q=it.qty; if(isSales) p.qty=(p.qty||0)-q; if(isPurchase) p.qty=(p.qty||0)+q; });
  if(isSales) s.sales.push(inv); else s.purchases.push(inv); save(s); location.href=`invoice_view.html?type=${isSales?'sales':'purchases'}&id=${inv.id}`;
}

/* Payments */
function refreshPaymentPartyOptions(){ const s=load(); const kind=by('pay_kind')?.value||'in'; if(!by('pay_party')) return;
  if(kind==='in'){ fillSelect('pay_party', s.customers, 'اختر'); } else { fillSelect('pay_party', s.suppliers, 'اختر'); }
  const invSel=by('pay_invoice'); if(invSel) invSel.innerHTML = `<option value="">اختر فاتورة</option>`;
}
function refreshPaymentInvoices(){ const s=load(); const kind=by('pay_kind').value; const pid=Number(by('pay_party').value||0); const el=by('pay_invoice'); if(!pid){ el.innerHTML=`<option value="">اختر فاتورة</option>`; return; }
  const invs=(kind==='in'? s.sales.filter(i=>i.partyId===pid) : s.purchases.filter(i=>i.partyId===pid)); const remaining=i=>Math.max((i.total||0)-(i.paid||0),0);
  el.innerHTML = `<option value="">اختر فاتورة</option>` + invs.filter(i=>remaining(i)>0).map(i=>`<option value="${i.id}">فاتورة #${i.id} — ${remaining(i).toFixed(2)}</option>`).join('');
}
function addPayment(e){ e.preventDefault(); const s=load(); const kind=by('pay_kind').value; const pid=Number(by('pay_party').value||0); const amount=Number(by('pay_amount').value||0); const invId=Number(by('pay_invoice').value||0);
  if(!kind || !pid || !amount) return;
  const rec={ id:s.counters.payments++, type:(kind==='in'?'in':'out'), partyType:(kind==='in'?'customer':'supplier'), partyId:pid, date:by('pay_date').value||'2025-08-20', amount, note:by('pay_note').value||'' };
  s.payments.push(rec);
  if(invId){ const list=(kind==='in'? s.sales : s.purchases); const inv=list.find(x=>x.id===invId && x.partyId===pid); if(inv){ inv.paid = Number(inv.paid||0) + amount; } }
  save(s); renderPayments(); e.target.reset(); refreshPaymentPartyOptions(); }
function renderPayments(){ const s=load(); const tb=by('paymentsBody'); if(!tb) return; tb.innerHTML = s.payments.map(p=>`<tr><td>${p.id}</td><td>${p.date}</td><td>${p.type==='in'?'واردة':'صادرة'}</td><td>${esc((p.partyType==='customer'? (s.customers.find(x=>x.id===p.partyId)||{}):(s.suppliers.find(x=>x.id===p.partyId)||{})).name||'')}</td><td>${money(p.amount)}</td><td>${esc(p.note||'')}</td></tr>`).join(''); }

/* Statement */
function calcBalance(type,id){ const s=load(); let bal=0; if(type==='customer'){ s.sales.filter(i=>i.partyId===id).forEach(i=> bal += (i.total - (i.paid||0))); s.payments.filter(p=>p.partyType==='customer'&&p.partyId===id&&p.type==='in').forEach(p=> bal -= Number(p.amount||0)); } else { s.purchases.filter(i=>i.partyId===id).forEach(i=> bal += (i.total - (i.paid||0))); s.payments.filter(p=>p.partyType==='supplier'&&p.partyId===id&&p.type==='out').forEach(p=> bal -= Number(p.amount||0)); } return bal; }
function renderStatementInit(){ const s=load(); const params=new URLSearchParams(location.search); const type=params.get('type')||by('as_type')?.value||''; const pid=Number(params.get('id')||0);
  if(by('as_type')){ by('as_type').value = type||''; }
  if(type==='customer') fillSelect('as_party', s.customers, 'اختر'); else if(type==='supplier') fillSelect('as_party', s.suppliers, 'اختر');
  if(pid && by('as_party')){ by('as_party').value = pid; renderStatement(); }
}
function exportStatementCSV(){ const s=load(); const type=by('as_type').value; const pid=Number(by('as_party').value||0); if(!type||!pid) return;
  const party=(type==='customer'? s.customers.find(c=>c.id===pid): s.suppliers.find(c=>c.id===pid));
  const invs=(type==='customer'? s.sales.filter(i=>i.partyId===pid): s.purchases.filter(i=>i.partyId===pid));
  const pays=s.payments.filter(p=>p.partyType===type && p.partyId===pid);
  const invRows=invs.map(i=>({kind:'invoice', id:i.id, date:i.date, total:i.total, paid:i.paid||0, remain:Math.max((i.total||0)-(i.paid||0),0)}));
  const payRows=pays.map(p=>({kind:'payment', id:p.id, date:p.date, amount:p.amount, note:p.note||''}));
  const csv = 'type,id,date,total,paid,remain,amount,note\n' + invRows.map(r=>`${r.kind},${r.id},${r.date},${r.total},${r.paid},${r.remain},,`).join('\n') + (payRows.length?('\n'+payRows.map(r=>`${r.kind},${r.id},${r.date},,,,${r.amount},"${(r.note||'').replace(/"/g,'""')}"`).join('\n')):'');
  const blob=new Blob([csv],{type:'text/csv'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`statement_${(party?.name||'party')}.csv`; a.click();
}
function renderStatement(){ const s=load(); const type=by('as_type').value; const pid=Number(by('as_party').value||0); if(!type||!pid){ by('as_area').innerHTML='<div class="card small">اختر</div>'; return; }
  const party=(type==='customer'? s.customers.find(c=>c.id===pid): s.suppliers.find(c=>c.id===pid));
  let html=`<div class="card"><h3>كشف حساب: ${esc(party.name)}</h3><div class="small">الرصيد: <b>${money(calcBalance(type,pid))}</b></div><hr>`;
  const invs=(type==='customer'? s.sales.filter(i=>i.partyId===pid): s.purchases.filter(i=>i.partyId===pid));
  html+=`<h4>الفواتير</h4><table class="table"><thead><tr><th>#</th><th>التاريخ</th><th>الإجمالي</th><th>مدفوع</th><th>المتبقي</th></tr></thead><tbody>`;
  if(invs.length===0) html+=`<tr><td colspan="5">-</td></tr>`;
  else html+=invs.map(i=>`<tr><td>${i.id}</td><td>${i.date}</td><td>${money(i.total)}</td><td>${money(i.paid||0)}</td><td>${money(Math.max((i.total||0)-(i.paid||0),0))}</td></tr>`).join('');
  html+='</tbody></table>';
  const pays=s.payments.filter(p=>p.partyType===type && p.partyId===pid);
  html+=`<h4>الدفعات</h4><table class="table"><thead><tr><th>#</th><th>التاريخ</th><th>المبلغ</th><th>ملاحظة</th></tr></thead><tbody>`;
  if(pays.length===0) html+=`<tr><td colspan="4">-</td></tr>`;
  else html+=pays.map(p=>`<tr><td>${p.id}</td><td>${p.date}</td><td>${money(p.amount)}</td><td>${esc(p.note||'')}</td></tr>`).join('');
  html+='</tbody></table><div style="margin-top:8px"><button class="btn" onclick="window.print()">طباعة</button> <button class="btn secondary" onclick="exportStatementCSV()">تصدير</button> <button class="btn secondary" onclick="sendStatementGmail()">إرسال عبر Gmail</button></div></div>';
  by('as_area').innerHTML=html;
}

/* Invoice View */
function renderInvoiceView(){ const s=load(); const params=new URLSearchParams(location.search); const type=params.get('type')||'sales'; const id=Number(params.get('id')||0);
  const inv = (type==='sales'? s.sales.find(x=>x.id===id) : s.purchases.find(x=>x.id===id));
  const party = (type==='sales'? s.customers.find(c=>c.id===inv?.partyId): s.suppliers.find(c=>c.id===inv?.partyId));
  if(!inv){ by('invArea').innerHTML='<div class="card">غير موجود</div>'; return; }
  let title = (type==='sales'?'فاتورة بيع':'فاتورة شراء') + ' #' + inv.id;
  let html=`<div class="card print-area"><h2>${esc(s.settings.biz)} - ${title}</h2><div class="small">التاريخ: ${inv.date} | ${(type==='sales')?'العميل':'المورد'}: ${esc(party?.name||'')}</div><hr><table class="table"><thead><tr><th>#</th><th>الصنف</th><th>الكمية</th><th>السعر</th><th>خصم%</th><th>ضريبة%</th><th>الإجمالي</th></tr></thead><tbody>`;
  inv.items.forEach((it,i)=>{ const prod=s.products.find(p=>p.id===it.productId)||{}; html+=`<tr><td>${i+1}</td><td>${esc(prod.name||'')}</td><td>${it.qty}</td><td>${money(it.price)}</td><td>${it.disc||0}%</td><td>${it.vat||0}%</td><td>${money(it.total)}</td></tr>`; });
  html+=`</tbody></table><div style="margin-top:8px">الإجمالي: <b>${money(inv.total)}</b> — مدفوع: <b>${money(inv.paid||0)}</b></div><div style="margin-top:8px"><button class="btn" onclick="window.print()">طباعة</button></div></div>`;
  by('invArea').innerHTML=html;
}

/* Gmail OAuth (implicit) + Send */
let googleAccessToken='';
async function connectGmail(){ const s=load(); if(!s.settings.gmailClientId){ alert('ضع Gmail Client ID في الإعدادات ثم أعد المحاولة'); return; }
  const scope = 'https://www.googleapis.com/auth/gmail.send'+(s.settings.driveEnabled?' https://www.googleapis.com/auth/drive.file':'');
  const redirect = location.origin + location.pathname; // same page
  const url = 'https://accounts.google.com/o/oauth2/v2/auth?response_type=token&client_id='+encodeURIComponent(s.settings.gmailClientId)+'&redirect_uri='+encodeURIComponent(redirect)+'&scope='+encodeURIComponent(scope)+'&include_granted_scopes=true';
  const w=window.open(url,'oauth','width=500,height=600'); const poll=setInterval(()=>{ try{ if(!w || w.closed){ clearInterval(poll); return; } const hash=w.location.hash; if(hash && hash.includes('access_token')){ const params=new URLSearchParams(hash.slice(1)); googleAccessToken=params.get('access_token'); w.close(); clearInterval(poll); alert('تم الاتصال بـ Gmail'); } }catch(e){} },500);
}
async function gmailSendRaw(to, subject, body, attachmentName=null, attachmentDataUrl=null){
  if(!googleAccessToken){ alert('اتصل بـ Gmail أولًا'); return; }
  function b64url(b){ return b.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
  let mime = `To: ${to}\r\nSubject: ${subject}\r\nContent-Type: multipart/mixed; boundary="mix"\r\n\r\n--mix\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n${body}\r\n`;
  if(attachmentDataUrl){ const [meta,data]=attachmentDataUrl.split(','); const ctype=(meta.split(':')[1]||'application/octet-stream').split(';')[0]; const raw=atob(data.split(';base64,')[1]||data); const enc=btoa(raw);
    mime += `\r\n--mix\r\nContent-Type: ${ctype}; name="${attachmentName}"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename="${attachmentName}"\r\n\r\n${enc}\r\n`; }
  mime += '\r\n--mix--';
  const raw = b64url(btoa(unescape(encodeURIComponent(mime))));
  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',{ method:'POST', headers:{'Authorization':'Bearer '+googleAccessToken,'Content-Type':'application/json'}, body: JSON.stringify({raw}) });
  if(!res.ok){ const t=await res.text(); alert('خطأ Gmail: '+t); } else { alert('تم إرسال البريد'); }
}
async function sendBackupGmail(){ const data=localStorage.getItem(LS)||'{}'; const dataUrl='data:application/json;base64,'+btoa(data); const s=load(); const to=s.settings.gmailEmail||prompt('أدخل البريد المرسل إليه'); if(!to) return; await gmailSendRaw(to, `[${s.settings.biz}] Backup`, `<b>Backup attached</b>`, 'backup.json', dataUrl); }
async function sendStatementGmail(){ const s=load(); const type=by('as_type')?.value; const pid=Number(by('as_party')?.value||0); if(!type||!pid) return;
  const party=(type==='customer'? s.customers.find(c=>c.id===pid): s.suppliers.find(c=>c.id===pid));
  const invs=(type==='customer'? s.sales.filter(i=>i.partyId===pid): s.purchases.filter(i=>i.partyId===pid));
  const pays=s.payments.filter(p=>p.partyType===type && p.partyId===pid);
  const invRows=invs.map(i=>({kind:'invoice', id:i.id, date:i.date, total:i.total, paid:i.paid||0, remain:Math.max((i.total||0)-(i.paid||0),0)}));
  const payRows=pays.map(p=>({kind:'payment', id:p.id, date:p.date, amount:p.amount, note:p.note||''}));
  const csv = 'type,id,date,total,paid,remain,amount,note\n' + invRows.map(r=>`${r.kind},${r.id},${r.date},${r.total},${r.paid},${r.remain},,`).join('\n') + (payRows.length?('\n'+payRows.map(r=>`${r.kind},${r.id},${r.date},,,,${r.amount},"${(r.note||'').replace(/"/g,'""')}"`).join('\n')):'');
  const dataUrl='data:text/csv;base64,'+btoa(unescape(encodeURIComponent(csv)));
  const to=s.settings.gmailEmail||prompt('أدخل البريد المرسل إليه'); if(!to) return; await gmailSendRaw(to, `[${s.settings.biz}] Statement - ${party?.name||''}`, `<b>Statement attached</b>`, `statement_${party?.name||'party'}.csv`, dataUrl);
}

/* Boot */
document.addEventListener('DOMContentLoaded',()=>{
  applyLang(); applyTheme(); topbarInit();
  const s=load(); const p=document.body.dataset.page||'';
  const lbtn=document.querySelector('#langbtn'); if(lbtn){ lbtn.onclick=()=> setLang(s.lang==='ar'?'en':'ar'); }
  const tbtn=document.querySelector('#themebtn'); if(tbtn){ tbtn.onclick=()=> setTheme((s.theme||'dark')==='dark'?'light':'dark'); }
  if(p==='customers'){ renderCustomers(); }
  if(p==='suppliers'){ renderSuppliers(); }
  if(p==='products'){ renderProducts(); }
  if(p==='sales'){ fillSelect('sale_customer', s.customers, 'اختر'); }
  if(p==='purchases'){ fillSelect('purchase_supplier', s.suppliers, 'اختر'); }
  if(p==='payments'){ refreshPaymentPartyOptions(); renderPayments(); if(by('pay_kind')) by('pay_kind').onchange=refreshPaymentPartyOptions; if(by('pay_party')) by('pay_party').onchange=refreshPaymentInvoices; }
  if(p==='statement'){ renderStatementInit(); }
  if(p==='invoice_view'){ renderInvoiceView(); }
  if(p==='settings'){ 
    if(by('biz')) by('biz').value=s.settings.biz; if(by('currency')) by('currency').value=s.settings.currency; if(by('vatS')) by('vatS').value=s.settings.vat;
    if(by('invPrefix')) by('invPrefix').value=s.settings.invoicePrefix; if(by('prPrefix')) by('prPrefix').value=s.settings.prPrefix; if(by('retPrefix')) by('retPrefix').value=s.settings.retPrefix;
    if(by('gmailClientId')) by('gmailClientId').value=s.settings.gmailClientId; if(by('gmailEmail')) by('gmailEmail').value=s.settings.gmailEmail; if(by('driveEnabled')) by('driveEnabled').checked=!!s.settings.driveEnabled;
  }
});
function saveSettings(){ const s=load(); s.settings.biz=by('biz').value||s.settings.biz; s.settings.currency=by('currency').value||s.settings.currency; s.settings.vat=Number(by('vatS').value||0);
  s.settings.invoicePrefix=by('invPrefix').value||s.settings.invoicePrefix; s.settings.prPrefix=by('prPrefix').value||s.settings.prPrefix; s.settings.retPrefix=by('retPrefix').value||s.settings.retPrefix;
  s.settings.gmailClientId=by('gmailClientId').value||''; s.settings.gmailEmail=by('gmailEmail').value||''; s.settings.driveEnabled=by('driveEnabled').checked;
  save(s); alert('تم الحفظ'); }
function downloadBackup(){ const data=localStorage.getItem(LS); const a=document.createElement('a'); a.href='data:application/json;base64,'+btoa(data); a.download='backup.json'; a.click(); }
function restoreBackup(e){ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ localStorage.setItem(LS, r.result); alert('تم الاسترجاع'); location.reload(); }; r.readAsText(f); }
