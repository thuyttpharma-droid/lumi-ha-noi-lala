/* Lalalay Residences – Tòa Lala1: dữ liệu căn, đơn giá, chính sách và tiến độ thanh toán (dự kiến) */
(function(){
const UNITS={ // căn: [loại, số PN, diện tích thông thủy m², hướng ban công, hướng cửa chính, khung trên mặt bằng tổng (x1,y1,x2,y2 trên 2000x1125)]
 '01':['2PN',2,68.97,'Tây Nam','Đông Bắc',[541,648,708,835]],'02':['3PN',3,96.76,'Tây Nam (căn góc, thêm mặt thoáng Tây Bắc)','Đông Bắc',[333,648,541,835]],
 '03':['2PN',2,79.76,'Tây Bắc','Đông Nam',[385,425,541,642]],'04':['2PN',2,68.89,'Đông Bắc','Tây Nam',[541,425,708,612]],
 '05':['2PN',2,68.89,'Đông Bắc','Tây Nam',[708,425,875,612]],'06':['1PN',1,43.8,'Đông Bắc','Tây Nam',[875,425,977,612]],
 '07':['Studio',0,36.37,'Đông Bắc','Tây Nam',[977,425,1052,612]],'08':['2PN',2,68.97,'Đông Bắc','Tây Nam',[1052,425,1218,612]],
 '09':['2PN',2,68.97,'Đông Bắc','Tây Nam',[1218,425,1386,612]],'10':['3PN',3,99.45,'Đông Bắc (căn góc, thêm mặt thoáng Đông Nam)','Tây Nam',[1386,425,1600,612]],
 '11':['3PN',3,99.8,'Tây Nam (căn góc, thêm mặt thoáng Đông Nam)','Đông Bắc',[1130,648,1420,835]],'12':['2PN',2,70.0,'Tây Nam','Đông Bắc',[977,648,1130,835]],
 '13':['1PN',1,43.69,'Tây Nam','Đông Bắc',[875,648,977,835]],'14':['2PN',2,68.96,'Tây Nam','Đông Bắc',[708,648,875,835]]};
// đơn giá all-in (triệu/m² thông thủy, gồm VAT & KPBT): [min tầng thấp nhất, max tầng cao nhất]
const G=(o,ids)=>ids.forEach(i=>DG[i]=o),DG={};
const T=(v,td,s)=>({TV:v,TC:td,TS:s}), K=(sg,s)=>({LS:sg,LE:s});
const THUONG={},LKEY={};
[[['10','11'],T([70.5,75.9],[64.7,69.7],[60.1,64.8]),K([61.6,67.0],[60.1,65.3])],
 [['13'],T([70.0,73.6],[64.3,67.5],[59.8,62.8]),K([61.6,64.9],[60.1,63.3])],
 [['07'],T([69.5,73.9],[63.8,67.8],[59.3,63.1]),K([60.7,63.3],[59.2,61.8])],
 [['02'],T([69.4,73.0],[63.6,67.0],[59.2,62.3]),K([61.1,64.4],[59.6,62.8])],
 [['01','12','14'],T([68.4,74.6],[62.7,68.4],[58.3,63.7]),K([60.1,65.9],[58.6,64.2])],
 [['03'],T([68.4,71.4],[62.7,65.5],[58.3,60.9]),K([59.6,62.2],[58.1,60.7])],
 [['06'],T([66.9,71.4],[61.4,65.5],[57.1,60.9]),K([58.3,61.0],[56.9,59.5])],
 [['04','05','08','09'],T([64.4,70.0],[59.1,64.3],[54.9,59.8]),K([55.9,59.8],[54.5,58.3])]
].forEach(([ids,t,k])=>ids.forEach(i=>{THUONG[i]=t;LKEY[i]=k;}));
const QUY={LK:{ten:'Quỹ Lalakey',tang:[3,7],dg:LKEY,pa:['LE','LS'],ck:'Chiết khấu thanh toán sớm 2,5% (đã gồm trong đơn giá PA sớm)'},
          TH:{ten:'Quỹ thường',tang:[8,20],dg:THUONG,pa:['TS','TC','TV'],ck:'Chiết khấu thanh toán sớm 7% · Hỗ trợ lãi suất 70% trong 24 tháng (PA vay)'}};
const D='dep';
const PA={
 TV:{ten:'Vay 70% – hỗ trợ lãi suất 24 tháng',ngan:'Vay 70%',quy:'TH',ghi:'Khách thanh toán 30%, ngân hàng giải ngân 70% (45% tháng 10/2027, 25% khi bàn giao). Hỗ trợ lãi suất 70% trong 24 tháng.',
  lich:[['Đặt cọc & ký HĐDV','01/2027',D],['Thanh toán','02/2027',5],['Thanh toán','03/2027',5],['Ký HĐMB','09/2027',5],['Thanh toán','10/2027',5],['Ngân hàng giải ngân','10/2027',45,'NH'],['Thanh toán','03/2029',5],['Ngân hàng giải ngân – Bàn giao','Quý 1/2029',25,'NH'],['Nhận sổ đỏ','Khi có sổ',5]]},
 TC:{ten:'Thanh toán theo tiến độ chuẩn',ngan:'Tiến độ chuẩn',quy:'TH',ghi:'16 đợt: năm 2027 lũy kế 30%, năm 2028 lũy kế 30%, năm 2029 lũy kế 40% (gồm 25% khi bàn giao).',
  lich:[['Đặt cọc & ký HĐDV','Ngày T (dự kiến 05/01/2027)',D],['Thanh toán','T+30 ngày',5],['Thanh toán','T+60 ngày',5],['Ký HĐMB','09/2027',5],['Thanh toán','10/2027',5],['Thanh toán','11/2027',5],['Thanh toán','12/2027',5],
   ['Thanh toán','02/2028',5],['Thanh toán','04/2028',5],['Thanh toán','06/2028',5],['Thanh toán','08/2028',5],['Thanh toán','10/2028',5],['Thanh toán','12/2028',5],['Thanh toán','02/2029',5],['Thanh toán','03/2029',5],['Bàn giao','Quý 1/2029',25],['Nhận sổ đỏ','10/2029',5]]},
 TS:{ten:'Thanh toán sớm (chiết khấu 7%)',ngan:'TT sớm',quy:'TH',ghi:'Thanh toán 95% đến tháng 10/2027, 5% còn lại khi nhận sổ.',
  lich:[['Đặt cọc & ký HĐDV','01/2027',D],['Thanh toán','02/2027',5],['Thanh toán','03/2027',5],['Ký HĐMB','09/2027',5],['Thanh toán','10/2027',80],['Nhận sổ đỏ','Khi có sổ',5]]},
 LS:{ten:'Tiến độ siêu giãn (đến 2032)',ngan:'Siêu giãn',quy:'LK',ghi:'Đến bàn giao lũy kế 55%. Sau bàn giao 2%/đợt trong khoảng 40 tháng. Lũy kế theo năm: 2027 26% · 2028 18% · 2029 17% · 2030 12% · 2031 12% · 2032 15%.',
  lich:(()=>{const a=[['Đặt cọc & ký HĐDV','01/2027',D],['Thanh toán','02/2027',5],['Thanh toán','03/2027',5],['Ký HĐTM','09/2027',5],['Thanh toán','10/2027',5]];
   ['11/2027','12/2027','02/2028','04/2028','06/2028','08/2028','10/2028','12/2028','01/2029','02/2029'].forEach(m=>a.push(['Thanh toán',m,3]));
   a.push(['Bàn giao','Quý 1/2029',5]);
   ['07/2029','09/2029','11/2029','01/2030','03/2030','05/2030','07/2030','09/2030','11/2030','01/2031','03/2031','05/2031','07/2031','09/2031','11/2031','01/2032','03/2032','05/2032','07/2032','09/2032'].forEach(m=>a.push(['Thanh toán',m,2]));
   a.push(['Nhận sổ đỏ','11/2032',5]);return a;})()},
 LE:{ten:'Thanh toán sớm (chiết khấu 2,5%)',ngan:'TT sớm',quy:'LK',ghi:'Thanh toán 50% đến tháng 10/2027, 45% khi bàn giao, 5% khi nhận sổ.',
  lich:[['Đặt cọc & ký HĐDV','01/2027',D],['Thanh toán','02/2027',5],['Thanh toán','03/2027',5],['Ký HĐTM','09/2027',5],['Thanh toán','10/2027',35],['Bàn giao','Quý 1/2029',45],['Nhận sổ đỏ','Quý 3/2029',5]]}
};
const CK={booking:{ten:'Chiết khấu booking sớm (giới hạn 100 căn đầu tiên)',pt:-1.5},baolanh:{ten:'Chiết khấu không nhận bảo lãnh ngân hàng',pt:-1.8},
 som7:{ten:'Chiết khấu thanh toán sớm (quỹ thường)',pt:-7},som25:{ten:'Chiết khấu thanh toán sớm (quỹ Lalakey)',pt:-2.5},htls:{ten:'Phương án vay: hỗ trợ lãi suất 70% trong 24 tháng',pt:9}};
const PACK={TV:['booking','baolanh','htls'],TC:['booking','baolanh'],TS:['booking','baolanh','som7'],LS:['booking'],LE:['booking','baolanh','som25']};
const COC=50e6;
function quyOf(f){return f<=7?'LK':'TH'}
function unit(f,c){const u=UNITS[c];return {ma:'L1-'+String(f).padStart(2,'0')+'.'+c,tang:f,can:c,loai:u[0],pn:u[1],dt:u[2],huong:u[3],cua:u[4],quy:quyOf(f)}}
function donGia(f,c,pa){const q=QUY[quyOf(f)],r=q.dg[c][pa],[a,b]=q.tang;return r[0]+(r[1]-r[0])*(f-a)/(b-a)}
function tinh(f,c,pa,opt){opt=opt||{booking:true,baolanh:true};const u=unit(f,c),dg=donGia(f,c,pa),gia=Math.round(dg*u.dt*1e6/1e3)*1e3;
 const ks=PACK[pa],fac=ks.reduce((m,k)=>m*(1+CK[k].pt/100),1),goc=Math.round(gia/fac/1e3)*1e3;
 const cks=[];let run=goc;ks.forEach((k,i)=>{let a=Math.round(run*CK[k].pt/100/1e3)*1e3;if(i===ks.length-1)a=gia-run;cks.push({ten:CK[k].ten,pt:CK[k].pt,tru:a});run+=a});
 const tk=-cks.filter(c=>c.tru<0).reduce((x,c)=>x+c.tru,0);
 const dot=[];let lk=0,first=true;
 for(const [ten,tg,p,nguon] of PA[pa].lich){
  if(p===D){dot.push({ten,tg,pt:null,tien:COC,lk:0});continue}
  let tien=Math.round(gia*p/100/1e3)*1e3;lk+=p;
  let note='';if(first&&!nguon){tien-=COC;note='(đã trừ 50 triệu tiền cọc)';first=false}
  dot.push({ten,tg,pt:p,tien,lk,nguon:nguon||'KH',note});}
 const sum=dot.reduce((s,d)=>s+d.tien,0);if(dot.length){const l=dot[dot.length-1];l.tien+=gia-sum;}
 return {...u,pa,paTen:PA[pa].ten,dg:+dg.toFixed(2),dgGoc:goc/u.dt/1e6,goc,cks,tk,gia,dgNet:gia/u.dt/1e6,dot};}
const fmt=n=>Math.round(n).toLocaleString('vi-VN');
const ty=n=>(n/1e9).toLocaleString('vi-VN',{minimumFractionDigits:2,maximumFractionDigits:2})+' tỷ';
const ty3=n=>(n/1e9).toLocaleString('vi-VN',{minimumFractionDigits:3,maximumFractionDigits:3})+' tỷ';
function all(){const r=[];for(let f=3;f<=20;f++)for(const c of CANS)r.push(unit(f,c));return r}
function phieuHTML(t,o){o=o||{};const q=QUY[t.quy],V=t.pa==='TV',C=!!o.compact,dt=String(t.dt).replace('.',',');
 const isNH=d=>d.nguon==='NH';
 const kh=t.dot.filter(d=>!isNH(d)).reduce((s,d)=>s+d.tien,0),nh=t.gia-kh;
 const rows=t.dot.map((d,i)=>{const n=isNH(d);const cell=V?`<td class="r ckh">${n?'':fmt(d.tien)}</td><td class="r cnh">${n?fmt(d.tien):''}</td>`:`<td class="r">${fmt(d.tien)}</td>`;
  return `<tr class="${n?'nh':''}"><td class="i">${i}</td><td class="dn">${n?'🏦 ':''}${d.ten}<small class="tg">${d.tg}</small>${!C&&d.note?'<small class="nt">'+d.note+'</small>':''}</td><td class="tgc">${d.tg}</td><td class="r">${d.pt==null?'—':d.pt+'%'}</td>${cell}<td class="r lk">${d.pt==null?'':d.lk+'%'}</td></tr>`}).join('');
 const foot=V?`<tfoot><tr><td class="i"></td><td class="tgc"></td><td colspan="2"><b>Tổng cộng</b></td><td class="r ckh"><b>${fmt(kh)}</b></td><td class="r cnh"><b>${fmt(nh)}</b></td><td class="lk"></td></tr></tfoot>`:`<tfoot><tr><td class="i"></td><td class="tgc"></td><td colspan="2"><b>Tổng cộng</b></td><td class="r"><b>${fmt(t.gia)}</b></td><td class="lk"></td></tr></tfoot>`;
 const head=V?'<th class="r ckh">Khách đóng</th><th class="r cnh">NH giải ngân</th>':'<th class="r">Số tiền (đ)</th>';
 const cks=t.cks.map(c=>`<tr class="${c.pt<0?'ph-ck':'ph-cong'}"><td>${c.pt<0?'−':'+'} ${c.ten} (${String(Math.abs(c.pt)).replace('.',',')}%)</td><td class="r">${c.pt<0?'−':'+'}${fmt(Math.abs(c.tru))}</td></tr>`).join('');
 const pk=Math.round(kh/t.gia*100),pn=100-pk;
 const vay=V?`<div class="ph-vay"><div class="vk"><span>👤 Khách hàng tự đóng</span><b>${fmt(kh)} đ</b><small>${pk}% giá căn · ≈ ${ty3(kh)} · chia ${t.dot.filter(d=>!isNH(d)).length} đợt</small></div><div class="vn"><span>🏦 Ngân hàng giải ngân</span><b>${fmt(nh)} đ</b><small>${pn}% giá căn · ≈ ${ty3(nh)} · ${t.dot.filter(isNH).map(d=>d.pt+'% '+d.tg).join(' + ')}</small></div><div class="vbar"><i style="width:${pk}%">${pk}%</i><em style="width:${pn}%">${pn}%</em></div><p>Hỗ trợ lãi suất 70% khoản vay trong 24 tháng – khách chưa phải trả lãi khoản vay trong thời gian này.</p></div>`:'';
 const tvDate=new Date().toLocaleDateString('vi-VN');
 const info=C?`<p class="ph-c1"><b>Tầng ${t.tang} · Căn ${t.can}</b> · ${t.loai} · ${dt} m² · BC ${t.huong}<br><span>${q.ten} · PA: <b>${t.paTen}</b></span></p>`:`<table class="ph-info"><tr><td>Căn hộ</td><td><b>Tầng ${t.tang} · Căn số ${t.can}</b> (${t.ma})</td><td>Quỹ căn</td><td><b>${q.ten}</b> (tầng ${q.tang[0]}–${q.tang[1]})</td></tr>
 <tr><td>Loại căn</td><td>${t.loai} · ${dt} m² thông thủy</td><td>Phương án</td><td><b>${t.paTen}</b></td></tr>
 <tr><td>Ban công</td><td>${t.huong}</td><td>Cửa chính</td><td>${t.cua}</td></tr></table>`;
 const gia=C?`<div class="ph-c2"><div><span>Giá sau chiết khấu (gồm VAT & KPBT)</span><b>${fmt(t.gia)} đ</b><small>≈ ${ty3(t.gia)} · ${t.dg.toLocaleString('vi-VN')} tr/m²</small></div><div class="ck"><span>Đã trừ chiết khấu</span><b>${fmt(t.tk)} đ</b></div></div>`:`<table class="ph-gia"><tr><td>Giá bán trước chiết khấu (đơn giá ${t.dgGoc.toLocaleString('vi-VN',{maximumFractionDigits:1})} tr/m² × ${dt} m², gồm VAT & KPBT)</td><td class="r">${fmt(t.goc)}</td></tr>${cks}
 <tr class="tong"><td>GIÁ SAU CHIẾT KHẤU (tạm tính)</td><td class="r">${fmt(t.gia)} đ<br><small>≈ ${ty3(t.gia)} · ${t.dg.toLocaleString('vi-VN')} tr/m²</small></td></tr></table>
 <p class="ph-n uu">🎁 Tổng chiết khấu khách được hưởng: <b>${fmt(t.tk)} đ</b>${V?' · Phương án vay được hỗ trợ lãi suất 70% trong 24 tháng (giá cộng 9%).':''} · Miễn phí dịch vụ & phí sử dụng tiện ích 2 năm.</p>`;
 return `<div class="phieu${V?' v':''}${C?' c':''}">
 <div class="ph-h"><div><b>PHIẾU TÍNH GIÁ TẠM TÍNH</b><br><span>Lalalay Residences · Tòa Lala1${C?'':' · Bắc An Khánh, Hà Nội'}</span></div><div class="r"><span>Ngày lập: ${tvDate}</span><br><span>${C?'Hà Biên Thùy · 0988.037.799':'Tư vấn: Hà Biên Thùy · 0988.037.799'}</span></div></div>
 ${info}${gia}${vay}
 <table class="ph-lich"><thead><tr><th class="i">#</th><th>Đợt</th><th class="tgc">Thời gian</th><th class="r">Tỷ lệ</th>${head}<th class="r lk">Lũy kế</th></tr></thead><tbody>${rows}</tbody>${foot}</table>
 ${C?'':`<p class="ph-n">${PA[t.pa].ghi}</p>`}
 <p class="ph-n small">${C?'Giá và lịch thanh toán tạm tính để tham khảo, áp dụng chính thức theo công bố và hợp đồng của Chủ đầu tư.':'Giá và chính sách là dự kiến, tạm tính để khách hàng tham khảo, chưa phải báo giá chính thức của Chủ đầu tư. Giá theo tầng được tính tăng dần từ tầng thấp nhất (giá thấp nhất) đến tầng cao nhất của quỹ căn. Số tiền làm tròn đến nghìn đồng; giá chính thức, lịch thanh toán và chiết khấu áp dụng theo công bố và hợp đồng của Chủ đầu tư.'}</p></div>`}
const PHIEU_CSS=`.phieu{font-size:13px;color:#2b1a12;background:#fff;border:1px solid #e3d3c4;border-radius:12px;padding:18px}.phieu table{width:100%;border-collapse:collapse;margin:10px 0}.phieu td,.phieu th{padding:6px 8px;border-bottom:1px solid #f0e4d8;text-align:left;vertical-align:top}.phieu th{background:#f6ece2;font-size:12px}.phieu .r{text-align:right}.ph-h{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:2px solid #b5482f;padding-bottom:10px}.ph-h b{font-size:17px;color:#b5482f;letter-spacing:.04em}.ph-h span{font-size:12px;color:#7a5a48}.ph-info td:nth-child(odd){color:#7a5a48;width:13%}.ph-gia .tong td{font-weight:700;font-size:15px;color:#b5482f;border-top:2px solid #b5482f}.ph-lich tr.nh td{color:#2f5f8a}.ph-lich small,.ph-gia small{color:#7a5a48;font-weight:400}.ph-n{margin:8px 0;line-height:1.5}.ph-gia tr.ph-ck td{color:#1d7a4a}.ph-gia tr.ph-cong td{color:#2f5f8a}.ph-n.uu{background:#eef7f0;border:1px solid #cfe7d6;border-radius:10px;padding:8px 12px;color:#1d5a37}.ph-n.small{font-size:11.5px;color:#7a5a48}@media(max-width:600px){.phieu{padding:12px;font-size:12px}.ph-info td{display:block;width:auto!important;border:0;padding:2px 4px}}
@media print{body *{visibility:hidden}.phieu,.phieu *{visibility:visible}.phieu{position:absolute;left:0;top:0;width:100%;border:0}}
.ph-lich tfoot td{border-top:2px solid #b5482f;border-bottom:0;background:#fbf5ef}.ph-lich td.i,.ph-lich th.i{width:18px;color:#a08877}
.phieu.v .ph-lich th.ckh{background:#fbe3d6;color:#8a3a1f}.phieu.v .ph-lich th.cnh{background:#dceaf6;color:#1f4f7a}.phieu.v .ph-lich td.ckh{color:#8a3a1f;font-weight:600}.phieu.v .ph-lich td.cnh{color:#1f4f7a;font-weight:700}.phieu.v .ph-lich tr.nh td{background:#eef5fb}
.ph-vay{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.ph-vay>div{border-radius:12px;padding:10px 12px;line-height:1.3}.ph-vay span{display:block;font-size:12px;font-weight:600}.ph-vay b{display:block;font-size:19px;margin:2px 0}.ph-vay small{font-size:11px;opacity:.85}
.ph-vay .vk{background:#fbe3d6;color:#8a3a1f;border:1px solid #f0c3ab}.ph-vay .vn{background:#dceaf6;color:#1f4f7a;border:1px solid #b9d3ea}.ph-vay .vbar{grid-column:1/-1;display:flex;height:20px;border-radius:10px;overflow:hidden;font:700 11px/20px sans-serif;color:#fff;text-align:center;padding:0!important}.ph-vay .vbar i{background:#c4623f;font-style:normal}.ph-vay .vbar em{background:#2f6fa5;font-style:normal}.ph-vay p{grid-column:1/-1;margin:0;font-size:11.5px;color:#1d5a37;background:#eef7f0;border-radius:8px;padding:6px 10px}
.ph-c1{margin:8px 0 6px;line-height:1.45}.ph-c1 span{color:#7a5a48;font-size:12px}.ph-c2{display:flex;gap:8px;margin:6px 0}.ph-c2>div{flex:1 1 auto;background:#fbf1e8;border:1px solid #efd9c6;border-radius:12px;padding:8px 12px;line-height:1.3}.ph-c2 span{display:block;font-size:11.5px;color:#7a5a48}.ph-c2 b{display:block;font-size:19px;color:#b5482f}.ph-c2 small{font-size:11px;color:#7a5a48}.ph-c2 .ck{flex:0 0 auto;background:#eef7f0;border-color:#cfe7d6}.ph-c2 .ck b{color:#1d7a4a;font-size:15px}
.phieu.c{font-size:12px;padding:12px 12px 8px}.phieu.c .ph-h b{font-size:15px}.phieu.c table{margin:6px 0}.phieu.c td,.phieu.c th{padding:4px 5px}.phieu.c .ph-lich .lk{display:none}.phieu.c .ph-vay b{font-size:17px}.phieu.c .ph-n.small{margin:4px 0 0;font-size:10.5px}
@media(max-width:600px){.ph-vay b{font-size:16px}.phieu.v .ph-lich td.ckh,.phieu.v .ph-lich td.cnh{font-size:11.5px}.ph-lich td.i,.ph-lich th.i,.ph-lich .lk{display:none}}
.ph-lich small.tg{display:none}.ph-lich small.nt{display:block}.phieu .r{white-space:nowrap}.ph-c2 b,.ph-vay b{white-space:nowrap}
.phieu.c .ph-lich .tgc{display:none}.phieu.c .ph-lich small.tg{display:block;font-size:10.5px;color:#9a7a66;font-weight:400}.phieu.c .ph-lich td.dn{line-height:1.25}.phieu.c .ph-lich .i{display:none}.phieu.c .ph-h{flex-wrap:nowrap}.phieu.c .ph-h .r{text-align:right;font-size:11px}.phieu.c .ph-h span{font-size:11px}
.phieu.c .ph-c2 .ck{display:flex;flex-direction:column;justify-content:center}
.phieu.c .ph-c2{flex-wrap:nowrap!important}.phieu.c .ph-c2>div{flex:1 1 auto!important}.phieu.c .ph-c2 .ck{flex:0 0 auto!important}.phieu.c .ph-h b{font-size:14px}
@media(max-width:600px){.ph-lich .tgc{display:none}.ph-lich small.tg{display:block;font-size:10.5px;color:#9a7a66;font-weight:400}.phieu .ph-lich td,.phieu .ph-lich th{padding:5px 4px}.ph-lich td.dn{line-height:1.25}.ph-c2{flex-wrap:wrap}.ph-c2>div{flex:1 1 100%}.ph-vay{gap:6px}.ph-vay>div{padding:8px 9px}.ph-vay b{font-size:15px}.phieu.c .ph-vay b{font-size:15px}}`;

// ===== Hình ảnh căn hộ: layout, vị trí trên mặt bằng tầng, vị trí & hướng view trên phối cảnh tổng thể =====
const T15={1:['Thác nước Thư Thái','01r'],2:['Quảng trường Rong Chơi','02r'],3:['Khu nghỉ chân','03a'],4:['Đường dạo massage chân','04r'],5:['Khu vui chơi trẻ em','05'],6:['Màn nước Sắc Màu','06'],7:['Đường dạo bộ Thảnh Thơi','07r'],8:['Biểu tượng Miền hoa đỏ','08b'],9:['Biểu tượng Miền khởi sinh','08b']};
const A15={1:[[1337,256]],2:[[1355,300]],3:[[1501,481],[1460,505],[1417,542],[1444,602],[1494,672]],4:[[1589,443]],5:[[1550,504]],6:[[1485,559]],7:[[1615,678]],8:[[1559,678]],9:[[1609,787]]};
// mặt bằng tầng (2000x1125) -> ảnh phối cảnh tổng thể (2000x1414)
const AE=(x,y)=>[1660+(x-385)/1215*262+(y-425)/410*-110,452+(x-385)/1215*283+(y-425)/410*88];
const NV={NE:[.73,-.68],SW:[-.73,.68],NW:[-.68,-.73],SE:[.68,.73]};
function viewOf(c){const u=UNITS[c],h=u[3];const d=[];
 if(/^Đông Bắc/.test(h))d.push('NE');if(/^Tây Nam/.test(h))d.push('SW');if(/^Tây Bắc/.test(h))d.push('NW');
 if(/thoáng Tây Bắc/.test(h))d.push('NW');if(/thoáng Đông Nam/.test(h))d.push('SE');return d}
const VT={NE:'Đường lớn và mảng xanh phía Đông Bắc, thoáng, không bị che chắn',SW:'Sân vườn nội khu giữa Lala1 và Lala2',NW:'Vườn cảnh quan và đầu sân nội khu phía Tây Bắc',SE:'Trục đường phía Đông Nam, thoáng góc'};
function canAnh(t,o){o=o||{};const c=t.can,u=UNITS[c],[x1,y1,x2,y2]=u[5],dirs=viewOf(c);
 const P=[AE(x1,y1),AE(x2,y1),AE(x2,y2),AE(x1,y2)],C=AE((x1+x2)/2,(y1+y2)/2);
 // điểm bắt đầu mũi tên: mép căn phía hướng view
 const edge=d=>{const n=NV[d];let best=P[0],bv=-1e9;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],v=(m[0]-C[0])*n[0]+(m[1]-C[1])*n[1];if(v>bv){bv=v;best=m}}return best};
 // tiện ích nằm trong hướng view
 const seen=[];for(const k in A15)for(const p of A15[k]){const v=[p[0]-C[0],p[1]-C[1]],L=Math.hypot(v[0],v[1]);if(L>330)continue;for(const d of dirs){const n=NV[d];if((v[0]*n[0]+v[1]*n[1])/L>0.5){seen.push([+k,L]);break}}}
 seen.sort((a,b)=>a[1]-b[1]);const am=[...new Set(seen.map(s=>s[0]))];
 const ph=[];const used=new Set();for(const k of am){const f=T15[k][1];if(used.has(f))continue;used.add(f);ph.push(k);if(ph.length>=(o.compact?2:3))break}
 // khung ảnh phối cảnh tổng thể
 const vb=o.compact?[1330,345,660,470]:[1330,300,660,560];
 const k=vb[2]/600,ar=dirs.map(d=>{const e=edge(d),n=NV[d],L=d==='NE'?150:120,ex=[e[0]+n[0]*L,e[1]+n[1]*L];return `<line x1="${e[0]}" y1="${e[1]}" x2="${ex[0]}" y2="${ex[1]}" stroke="#ffcf4a" stroke-width="${5*k}" marker-end="url(#ah${c})"/>`}).join('');
 const poly=P.map(p=>p.join(',')).join(' ');
 const aer=`<svg viewBox="${vb.join(' ')}" class="ca-ae" role="img" aria-label="Vị trí căn ${c} trên phối cảnh tổng thể"><defs><marker id="ah${c}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffcf4a"/></marker><mask id="mk${c}"><rect x="0" y="0" width="2000" height="1414" fill="#fff"/><polygon points="${poly}" fill="#000"/></mask></defs><image href="img/chuoi-15-tien-ich-goc.jpg" width="2000" height="1414"/><rect x="0" y="0" width="2000" height="1414" fill="rgba(12,8,4,.45)" mask="url(#mk${c})"/><polygon points="${poly}" fill="rgba(255,159,26,.55)" stroke="#fff" stroke-width="${3*k}"/>${ar}<g font-family="sans-serif" font-weight="700"><rect x="${C[0]-58*k}" y="${C[1]-62*k}" width="${116*k}" height="${30*k}" rx="${8*k}" fill="#b5482f"/><text x="${C[0]}" y="${C[1]-41*k}" font-size="${17*k}" fill="#fff" text-anchor="middle">Căn ${c}${t.tang?' · T'+t.tang:''}</text></g></svg>`;
 const mb=`<svg viewBox="300 300 1360 590" class="ca-mb" role="img" aria-label="Vị trí căn ${c} trên mặt bằng tầng"><image href="mb/mat-bang-lala1.jpg" width="2000" height="1125"/><rect x="300" y="300" width="1360" height="590" fill="rgba(40,20,10,.18)"/><rect x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}" rx="6" fill="rgba(255,159,26,.5)" stroke="#b5482f" stroke-width="7"/><text x="${(x1+x2)/2}" y="${y1<500?y1-14:y2+40}" font-family="sans-serif" font-weight="700" font-size="34" fill="#b5482f" text-anchor="middle">Căn ${c}</text></svg>`;
 const vtxt=dirs.map(d=>VT[d]).join(' · ');
 if(!ph.length&&dirs.includes('NE'))ph.push(0);const amHTML=ph.map(k=>k===0?`<figure><img src="img/pc-anh-phoi-canh-4.jpg" alt="Phối cảnh dự án"><figcaption>Phối cảnh dự án nhìn từ phía đường lớn</figcaption></figure>`:'').join('')+ph.filter(k=>k).map(k=>`<figure><img src="img/ti15p/${T15[k][1]}.jpg" alt="${T15[k][0]}"><figcaption>${k}. ${T15[k][0]}</figcaption></figure>`).join('');
 const amNames=am.slice(0,5).map(k=>k+'. '+T15[k][0]).join(', ');
 if(o.strip){const fig=(h,cap,cls)=>`<figure class="${cls||''}">${h}<figcaption>${cap}</figcaption></figure>`;
  const sl=[fig(aer,`<b>Vị trí căn ${c} & hướng view</b> · mũi tên vàng là hướng ban công ${u[3]}`,'w'),
   fig(mb,`<b>Vị trí căn trên mặt bằng tầng</b> · tầng 3–20 cùng vị trí`),
   fig(`<div class="vtx"><b>🪟 Căn ${c} nhìn ra</b><p>${vtxt}.</p>${amNames?`<p>Nhìn xuống: ${amNames}.</p>`:''}<p>Tầng càng cao, tầm nhìn càng xa và thoáng.</p></div>`,'<b>View căn hộ</b> · vị trí tương đối','t'),
   ...ph.map(k=>k===0?fig('<img src="img/pc-anh-phoi-canh-4.jpg" alt="Phối cảnh dự án" loading="lazy">','<b>Phối cảnh dự án</b> nhìn từ phía đường lớn'):fig(`<img src="img/ti15p/${T15[k][1]}.jpg" alt="${T15[k][0]}" loading="lazy">`,`<b>Tiện ích trong view:</b> ${k}. ${T15[k][0]}`))];
  return `<div class="cax"><div class="cax-h"><b>Vị trí · view · tiện ích căn ${c}</b><span>Vuốt ngang ›</span></div><div class="cax-s">${sl.join('')}</div></div>`}
 return `<div class="ca${o.compact?' c':''}"><div class="ca-t">Hình ảnh căn ${c} · Tầng ${t.tang} · ${u[0]} ${String(u[2]).replace('.',',')} m²</div>
 <div class="ca-g"><figure class="ca-l"><img src="mb/can-${c}.jpg" alt="Layout căn ${c}"><figcaption>Layout căn ${c}</figcaption></figure>
 <figure>${mb}<figcaption>Vị trí căn trên mặt bằng tầng ${t.tang}</figcaption></figure>
 <figure class="ca-w">${aer}<figcaption>Vị trí căn & hướng view (mũi tên vàng) · Ban công ${u[3]}</figcaption></figure></div>
 <p class="ca-v"><b>🪟 View:</b> ${vtxt}${amNames?'. Nhìn xuống: '+amNames:''}. Tầng càng cao, tầm nhìn càng xa và thoáng.</p>
 ${amHTML?`<div class="ca-am">${amHTML}</div>`:''}
 <p class="ca-n">Vị trí và hướng view mang tính tương đối, xác định theo mặt bằng và phối cảnh của Chủ đầu tư. Một số ảnh tiện ích là ảnh minh họa.</p></div>`}
const CA_CSS=`.ca{background:#fff;border:1px solid #e3d3c4;border-radius:12px;padding:14px;margin-top:12px;color:#2b1a12;font-size:13px}.ca-t{font-weight:700;color:#b5482f;font-size:15px;margin-bottom:8px}
.ca-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}.ca figure{margin:0;background:#faf4ee;border:1px solid #efe2d6;border-radius:10px;overflow:hidden}.ca figcaption{font-size:11.5px;color:#6b4c3a;padding:5px 8px;line-height:1.3}
.ca-l img{width:100%;aspect-ratio:896/700;object-fit:contain;background:#fff;display:block}.ca-mb{display:block;width:100%;height:auto;aspect-ratio:1360/590;background:#efe6dc}
.ca-w{grid-column:1/-1}.ca-ae{display:block;width:100%;height:auto;aspect-ratio:660/560}
.ca-v{margin:10px 0 8px;line-height:1.5}.ca-am{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.ca-am img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}.ca-n{font-size:11px;color:#8a6d5b;margin:8px 0 0}
.ca.c{padding:10px;font-size:12px;margin:0}.ca.c .ca-g{grid-template-columns:1fr 1fr}.ca.c .ca-am{grid-template-columns:1fr 1fr}.ca.c figcaption{font-size:10.5px;padding:3px 6px}.ca.c .ca-v{margin:6px 0;font-size:11.5px;line-height:1.4}.ca.c .ca-n{font-size:10px;margin-top:5px}.ca.c .ca-t{font-size:14px;margin-bottom:6px}.ca.c .ca-ae{aspect-ratio:660/470}
@media(min-width:700px){.ca:not(.c) .ca-g{grid-template-columns:1fr 1fr 1.25fr}.ca:not(.c) .ca-w{grid-column:auto}}
.cax{grid-column:1/-1;min-width:0}.cax-h{display:flex;justify-content:space-between;align-items:baseline;margin:2px 2px 8px}.cax-h b{color:#b5482f;font-size:15px}.cax-h span{font-size:12px;color:#8a6d5b}
.cax-s{display:flex;align-items:flex-start;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px;-webkit-overflow-scrolling:touch}.cax-s::-webkit-scrollbar{height:6px}.cax-s::-webkit-scrollbar-thumb{background:#e3cdb9;border-radius:3px}
.cax figure{flex:0 0 78%;max-width:420px;scroll-snap-align:start;margin:0;background:#faf4ee;border:1px solid #efe2d6;border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.cax figure.w{flex-basis:88%;max-width:520px}.cax figure>img,.cax figure>svg{display:block;width:100%;height:220px;max-height:none!important;object-fit:cover;margin:0!important;border-radius:0!important;background:#efe6dc}.cax figure.w>svg{height:260px}
.cax figcaption{font-size:12px;color:#6b4c3a;padding:7px 10px;line-height:1.35}.cax figcaption b{color:#2b1a12}
.cax .vtx{height:220px;padding:16px;background:linear-gradient(135deg,#2b1a12,#5a3020);color:#fff;font-size:13.5px;line-height:1.5;overflow:auto}.cax .vtx b{display:block;font-size:16px;color:#ffcf4a;margin-bottom:6px}.cax .vtx p{margin:0 0 6px}
@media(min-width:861px){.cax figure{flex-basis:300px}.cax figure.w{flex-basis:380px}}`;
const CANS=Object.keys(UNITS).sort();window.LALA={canAnh,CA_CSS,UNITS,CANS,QUY,PA,CK,COC,unit,donGia,tinh,all,fmt,ty,ty3,phieuHTML,PHIEU_CSS,quyOf};
})();
