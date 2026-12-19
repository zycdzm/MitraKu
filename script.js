const $=s=>document.querySelector(s),rp=n=>"Rp"+Math.round(n).toLocaleString("id-ID"),nf=n=>Math.round(n).toLocaleString("id-ID");

/* ===== Data menu & peran ===== */
const M={
 beranda:["Beranda","Ringkasan ekosistem MITRANAK","Closed-loop MITRANAK"],
 produksi:["Dashboard Produksi","Agregasi Pasokan & Animal Welfare (One Health)"],
 grading:["Grading & Penerimaan","Standardisasi Mutu & Keamanan Pangan"],
 harga:["Transparansi Harga","Tata Kelola Adil & Integritas Niaga Nene Mallomo"],
 dompet:["Dompet Anggota","Stabilitas Arus Kas Peternak"],
 pakan:["Pakan Kolektif","Efisiensi Hulu & Pengendalian HPP"],
 limbah:["Limbah & Pupuk Organik","Valorisasi Limbah Ekonomi Sirkular"],
 b2b:["Portal B2B/B2G","Akses Pasar Institusional Terjamin"],
 tudang:["Tudang Sipulung Digital","Tata Kelola Koperasi Berbasis Kearifan Lokal"],
 batch:["Lacak Batch","Ketelusuran dari kandang hingga mitra"]};
const NAV={peternak:["beranda","produksi","grading","harga","dompet","pakan","limbah","tudang","batch"],admin:Object.keys(M),mitra:["beranda","harga","b2b","tudang","batch"].filter(x=>x!="tudang")};
const ROLE={peternak:"Peternak / Anggota",admin:"Admin Hub / Koperasi",mitra:"Mitra Institusional"};
const RD={peternak:"Lihat setoran, saldo, dan pakan",admin:"Grading, alokasi batch, pengelolaan",mitra:"Pesan telur dan lacak pengiriman"};
const DEMO={peternak:"Haji Baso",admin:"Admin Hub Sidrap",mitra:"SPPG Makassar"};
const NL={beranda:"Beranda",produksi:"Produksi",grading:"Grading",harga:"Harga",dompet:"Dompet",pakan:"Pakan",limbah:"Pupuk",b2b:"Pesanan B2B",tudang:"Tudang",batch:"Lacak"};
const IC={beranda:"🏠",produksi:"📈",grading:"🥚",harga:"💰",dompet:"👛",pakan:"🌽",limbah:"♻️",b2b:"🚚",tudang:"🤝",batch:"🔎"};

/* ===== State ===== */
const S={user:null,otp:null,pend:null,err:"",step:0,page:"beranda",toast:"",modal:null,
 prod:[6420,6510,6380,6600,6690,6550,6720],days:["Sen","Sel","Rab","Kam","Jum","Sab","Min"],
 kdg:[["Kandang Daeng Sijaya","2.400",2310,"Sehat",.4],["Kandang Pammase","1.800",1720,"Pantau",1.1],["Kandang Lappa Ase","3.100",2690,"Sehat",.3]],
 grades:[["B-2612-018","Besar",2400,31,"1,3%"],["B-2612-017","Sedang",2200,52,"2,4%"],["B-2612-016","Jumbo",1800,18,"1,0%"]],
 dep:[],
 votes:{a:[34,12],b:[21,25,6]},voted:{},msgs:[["Haji Baso","Kuota Januari 12.000 butir/hari masih aman untuk SPPG Makassar."],["Ibu Hasna","Setuju, tapi mohon jadwal angkut diajukan jam 04.00."]]};
S.role="peternak";S.hp="0812-3456-7890";
const base=Date.now();
S.dep=[["B-2612-018",148,0],["B-2612-017",70,0],["B-2612-014",20,0]].map((d,i)=>({id:d[0],kg:d[1],ago:[2,30,68][i],paid:i==2}));

/* ===== Helper ===== */
const jam=(ms)=>{if(ms<=0)return"00:00:00";let s=Math.floor(ms/1e3);return[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(x=>String(x).padStart(2,"0")).join(":")};
function bars(v,l,u){const mx=Math.max(...v)*1.15,av=v.reduce((a,b)=>a+b,0)/v.length,ay=120-av/mx*100;return`<svg viewBox="0 0 320 150" width="100%" role="img" aria-label="Grafik batang ${u}"><line x1="6" x2="314" y1="${ay}" y2="${ay}" stroke="#b45309" stroke-width="1" stroke-dasharray="4 3"/>${v.map((x,i)=>{const hh=x/mx*100,last=i==v.length-1;return`<rect x="${i*45+12}" y="${120-hh}" width="30" height="${hh}" rx="5" fill="${last?"var(--gd)":"#86b795"}"/><text x="${i*45+27}" y="136" font-size="10" text-anchor="middle" fill="var(--mu)">${l[i]}</text><text x="${i*45+27}" y="${114-hh}" font-size="9" text-anchor="middle" fill="var(--tx)">${nf(x)}</text>`}).join("")}</svg>`}
const bdg=k=>`<span class="chip">♻ ${M[k][k=="beranda"?2:1]}</span>`;
const kpi=(a,b,c)=>`<div class="card"><div class="mu">${a}</div><div class="big">${b}</div><div class="mu">${c||""}</div></div>`;

/* ===== Halaman ===== */
const V={
beranda(){const t=S.prod[6],b=S.dep[0],mi=S.user.role=="mitra",tgl=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const hero=mi?`<div class="hero"><div class="mu2">${tgl}</div><div class="hb">${nf(t*.9)} butir</div><div>stok tersedia hari ini setelah grading · harga acuan Rp30.000/kg</div></div>`:`<div class="hero"><div class="mu2">${tgl}</div><div class="hb" data-dl="${base+(72-b.ago)*36e5}"></div><div>menuju pencairan ${b.id} · ${rp(b.kg*25e3)} (batas 3×24 jam)</div></div>`;
const k3=mi?kpi("Pesanan aktif","2","dalam proses"):kpi("Saldo menunggu cair",rp(S.dep.filter(d=>!d.paid).reduce((a,d)=>a+d.kg*25e3,0)),"otomatis ≤ 3×24 jam");
return hero+`<div class="grid">${kpi("Telur masuk hari ini",nf(t)+" butir","≈ "+nf(t*.062)+" kg")}${kpi("Farmer’s share","83,3%","Rp25.000 dari Rp30.000/kg")}${k3}${kpi("Susut rata-rata","1,6%","batas maks. 2%")}${kpi("Hemat pakan kolektif","10,4%","target 8–12%")}${kpi("Pupuk organik","112 ton","target 150 ton/tahun")}</div>
<div class="card"><h3>Produksi 7 hari terakhir (butir)</h3><div class="mu">garis putus-putus = rata-rata</div>${bars(S.prod,S.days,"produksi")}</div>`},
produksi(){return`<div class="card"><h3>Produksi telur harian (butir)</h3>${bars(S.prod,S.days,"produksi")}</div>
<div class="card" style="margin-top:12px"><h3>Kandang & One Health</h3><div class="tw"><table><tr><th>Kandang</th><th>Populasi</th><th>Telur hari ini</th><th>Bobot</th><th>Pakan</th><th>Kesehatan</th><th>Mortalitas</th></tr>${S.kdg.map(k=>`<tr><td>${k[0]}</td><td>${k[1]}</td><td>${nf(k[2])}</td><td>${nf(k[2]*.062)} kg</td><td>${nf(+k[1].replace(".","")*.115)} kg</td><td><span class="chip ${k[3]=="Sehat"?"":"w"}">${k[3]}</span></td><td>${k[4]}%</td></tr>`).join("")}</table></div></div>
<div class="card s" style="margin-top:12px"><h3>Catat produksi hari ini</h3><div class="row"><div><label>Kandang</label><select id="pk">${S.kdg.map((k,i)=>`<option value="${i}">${k[0]}</option>`).join("")}</select></div><div><label>Jumlah butir</label><input id="pb" type="number" value="2300"></div><div><button class="btn" onclick="addProd()">Simpan catatan</button></div></div></div>
<div class="card" style="margin-top:12px"><h3>Proyeksi pasokan besok</h3><div class="big">${nf(S.prod[6]*1.01)} butir</div><div class="mu">berdasarkan tren 7 hari dan status kesehatan kandang</div></div>`},
grading(){return`<div class="card s"><h3>Catat hasil penerimaan di hub</h3><div class="row"><div><label>Total butir diterima</label><input id="gt" type="number" value="2000"></div><div><label>Retak/pecah</label><input id="gr" type="number" value="22"></div><div><label>Kerabang kotor</label><input id="gk" type="number" value="8"></div><div><label>Tidak segar (afkir)</label><input id="ga" type="number" value="4"></div><div><label>Kelas bobot</label><select id="gc"><option>Jumbo</option><option selected>Besar</option><option>Sedang</option><option>Kecil</option></select></div><div><button class="btn" onclick="addGrade()">Hitung & simpan</button></div></div><div id="gres" class="mu" style="margin-top:8px">Susut = (retak + kotor tak bersih + afkir) ÷ total. Batas SNI 3926:2023 internal: maks. 2%.</div></div>
<div class="card" style="margin-top:12px"><h3>Log penerimaan (tampil real-time di akun peternak)</h3><div class="tw"><table><tr><th>Batch</th><th>Kelas</th><th>Butir</th><th>Rusak</th><th>Susut</th><th>Status</th></tr>${S.grades.map(g=>`<tr><td>${g[0]}</td><td>${g[1]}</td><td>${nf(g[2])}</td><td>${g[3]}</td><td>${g[4]}</td><td><span class="chip ${parseFloat(g[4])>2?"w":""}">${parseFloat(g[4].replace(",","."))>2?"Melebihi batas":"Lulus"}</span></td></tr>`).join("")}</table></div></div><p class="mu">Kelas bobot pada prototipe ini bersifat ilustrasi dan perlu disesuaikan dengan teks resmi SNI.</p>`},
harga(){const r=[["Harga beli peternak",25e3],["Transportasi Sidrap–Makassar",2200],["Grading & penyusutan",1e3],["Operasional hub",900],["Cadangan koperasi",900]];return`<div class="grid">${kpi("Harga acuan institusional","Rp30.000/kg","diperbarui hari ini 06.00")}${kpi("Harga beli di peternak","Rp25.000/kg","")}${kpi("Farmer’s share","83,3%","25.000 ÷ 30.000")}</div><div class="card"><h3>Rincian alokasi per kg</h3>${r.map(x=>`<div style="margin:10px 0"><div style="display:flex;justify-content:space-between"><span>${x[0]}</span><b>${rp(x[1])} · ${(x[1]/300).toFixed(1).replace(".",",")}%</b></div><div class="bar"><i style="width:${x[1]/300}%"></i></div></div>`).join("")}<p class="mu">Seluruh potongan ditampilkan terbuka, tanpa potongan sepihak (prinsip Nene Mallomo: jujur dan adil dalam berniaga).</p></div>
<div class="card s" style="margin-top:12px"><label>Simulasi setoran (kg)</label><input id="hs" type="number" value="100" oninput="$('#hr').textContent=rp(this.value*25e3)"><div class="mu" style="margin-top:6px">Pendapatan Anda: <b id="hr" style="color:var(--g)">${rp(25e5)}</b></div></div>`},
dompet(){const t=S.dep.filter(d=>!d.paid).reduce((a,d)=>a+d.kg*25e3,0);return`<div class="grid">${kpi("Saldo piutang koperasi",rp(t),"siap dicairkan otomatis")}${kpi("Total dicairkan bulan ini",rp(4.85e6),"")}</div><div class="card"><h3>Riwayat setoran telur</h3><div class="tw"><table><tr><th>Batch</th><th>Berat</th><th>Nilai</th><th>Verifikasi</th><th>Pencairan (maks. 3×24 jam)</th></tr>${S.dep.map(d=>`<tr><td>${d.id}</td><td>${d.kg} kg</td><td>${rp(d.kg*25e3)}</td><td><span class="chip">Terverifikasi</span></td><td>${d.paid?'<span class="ok">Sudah cair</span>':`<b data-dl="${base+(72-d.ago)*36e5}"></b>`}</td></tr>`).join("")}</table></div></div>`},
pakan(){return`<div class="card s"><h3>Kalkulator pesanan kolektif</h3><div class="row"><div><label>Jagung pipilan (kg)</label><input id="pj" type="number" value="4000" oninput="calcP()"></div><div><label>Konsentrat (kg)</label><input id="pc" type="number" value="1500" oninput="calcP()"></div></div><div id="pr" style="margin-top:12px"></div></div><div class="card" style="margin-top:12px"><h3>Harga per kg</h3><div class="tw"><table><tr><th>Bahan</th><th>Eceran</th><th>Grosir kolektif</th></tr><tr><td>Jagung pipilan</td><td>Rp6.200</td><td>Rp5.600</td></tr><tr><td>Konsentrat</td><td>Rp11.500</td><td>Rp10.200</td></tr></table></div><p class="mu">Pemesanan ditutup tiap Kamis 17.00 dan dikirim Sabtu.</p></div>`},
limbah(){return`<div class="grid">${kpi("Kohe terkumpul bulan ini","9,4 ton","dari 3 kandang")}${kpi("Pupuk organik terjual","112 ton","target 150 ton/tahun")}</div><div class="card"><h3>Jadwal penjemputan kohe</h3><div class="tw"><table><tr><th>Kandang</th><th>Jadwal</th><th>Perkiraan volume</th><th>Status</th></tr><tr><td>Daeng Sijaya</td><td>Sel, 22 Des</td><td>1,2 ton</td><td><span class="chip">Terjadwal</span></td></tr><tr><td>Pammase</td><td>Rab, 23 Des</td><td>0,9 ton</td><td><span class="chip">Terjadwal</span></td></tr><tr><td>Lappa Ase</td><td>Kam, 24 Des</td><td>1,5 ton</td><td><span class="chip w">Menunggu</span></td></tr></table></div></div>
<div class="card s" style="margin-top:12px"><h3>Simulasi nilai tambah 150 ton/tahun</h3><div class="row"><div><label>Harga jual (Rp/ton)</label><input id="lh" type="number" value="1200000" oninput="calcL()"></div><div><label>Porsi peternak (%)</label><input id="lp" type="number" value="60" oninput="calcL()"></div></div><div id="lr" style="margin-top:10px"></div></div>`},
b2b(){const st=[["SPPG MBG Makassar",5200,"Berjalan"],["Horeka Losari",1800,"Dijadwalkan"]];return`<div class="grid">${kpi("Stok harian tersedia",nf(S.prod[6]*.9)+" butir","setelah grading")}${kpi("Rute","Sidrap → Makassar","±180 km")}</div><div class="card s"><h3>Pesan telur</h3><div class="row"><div><label>Mitra</label><select><option>SPPG program MBG</option><option>Horeka</option><option>Ritel modern</option></select></div><div><label>Jumlah (butir)</label><input id="bq" type="number" value="3000"></div><div><button class="btn" onclick="toast('Pesanan dikirim. Batch dialokasikan oleh Admin Hub.')">Kirim pesanan</button></div></div></div>
<div class="card" style="margin-top:12px"><h3>Pengiriman aktif</h3>${st.map((s,i)=>`<div style="margin:10px 0"><div style="display:flex;justify-content:space-between"><span>${s[0]} · ${nf(s[1])} butir</span><span class="chip">${s[2]}</span></div><div class="bar"><i style="width:${i?5:62}%"></i></div><div class="mu">${i?"Menunggu muat di hub Sidrap":"112 km dari 180 km · tiba ±11.30 WITA"}</div></div>`).join("")}</div>
<div class="card" style="margin-top:12px"><h3>Dokumen legalitas</h3>${["NIB (Nomor Induk Berusaha)","NPWP Koperasi","Sertifikat NKV (Permentan No. 11 Tahun 2020)"].map(d=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--ln)"><span>${d}</span><button class="btn o" onclick="S.modal='${d}';R()">Pratinjau</button></div>`).join("")}</div>`},
tudang(){const P=[["a","Kuota pasokan SPPG Januari naik menjadi 12.000 butir/hari?",["Setuju","Tidak setuju"]],["b","Penilaian layanan koperasi bulan ini",["Baik","Cukup","Perlu perbaikan"]]];return P.map(p=>{const v=S.votes[p[0]],t=v.reduce((a,b)=>a+b,0);return`<div class="card" style="margin-bottom:12px"><h3>${p[1]}</h3>${p[2].map((o,i)=>`<div style="margin:8px 0"><div style="display:flex;justify-content:space-between"><span>${o}</span><span class="mu">${v[i]} suara · ${Math.round(v[i]/t*100)}%</span></div><div class="bar"><i style="width:${v[i]/t*100}%"></i></div></div>`).join("")}${S.voted[p[0]]?'<span class="ok">Suara Anda tercatat</span>':p[2].map((o,i)=>`<button class="btn o" style="margin:4px 6px 0 0" onclick="vote('${p[0]}',${i})">Pilih ${o}</button>`).join("")}</div>`}).join("")+`<div class="card s"><h3>Rebba Sipatokkong · komitmen solidaritas</h3><div class="big">87%</div><div class="bar"><i style="width:87%"></i></div><div class="mu">anggota memenuhi kuota setor 30 hari terakhir</div></div><div class="card" style="margin-top:12px"><h3>Ruang musyawarah</h3>${S.msgs.map(m=>`<p><b>${m[0]}:</b> ${m[1]}</p>`).join("")}<div class="row"><input id="tm" placeholder="Tulis pendapat Anda"><button class="btn" onclick="addMsg()">Kirim</button></div></div>`},
batch(){const id=S.q||"B-2612-018";return`<div class="card s"><div class="row"><div><label>Nomor batch</label><input id="bi" value="${id}"></div><div><button class="btn" onclick="S.q=$('#bi').value;R()">Lacak</button></div></div></div><div class="card" style="margin-top:12px"><h3>Jejak ${id}</h3><div class="tl"><div class="d"><b>Kandang Daeng Sijaya, Sidrap</b><div class="mu">Dipanen 21 Des, 04.30 · 2.400 butir · ayam sehat</div></div><div class="d"><b>Penerimaan hub Sidrap</b><div class="mu">Grading Besar · susut 1,3% · lulus</div></div><div class="d"><b>Angkutan Sidrap → Makassar</b><div class="mu">Berangkat 05.40 · 112 km dari 180 km</div></div><div><b>Diterima SPPG Makassar</b><div class="mu">Perkiraan tiba 11.30 WITA</div></div></div></div>`}};

/* ===== Kalkulator & aksi ===== */
function calcP(){const j=+$("#pj").value,c=+$("#pc").value,e=j*6200+c*11500,g=j*5600+c*10200;$("#pr").innerHTML=`<div>Harga eceran: ${rp(e)}</div><div>Harga kolektif: <b>${rp(g)}</b></div><div class="big">Hemat ${rp(e-g)} (${((e-g)/e*100).toFixed(1).replace(".",",")}%)</div>`}
function calcL(){const r=150*$("#lh").value,p=+$("#lp").value,a=r*p/100;$("#lr").innerHTML=`<div>Total nilai: <b>${rp(r)}</b></div><div>Untuk peternak (${p}%): <b>${rp(a)}</b></div><div>Untuk koperasi (${100-p}%): ${rp(r-a)}</div>`}
function addProd(){const i=+$("#pk").value,b=+$("#pb").value;S.kdg[i][2]=b;S.prod[6]=S.kdg.reduce((a,k)=>a+k[2],0);toast("Catatan produksi tersimpan.")}
function addGrade(){const t=+$("#gt").value,x=+$("#gr").value+ +$("#gk").value+ +$("#ga").value,p=x/t*100;S.grades.unshift(["B-2612-0"+(19+S.grades.length-3),$("#gc").value,t,x,p.toFixed(1).replace(".",",")+"%"]);toast(p>2?"Susut "+p.toFixed(1)+"% melebihi batas 2%.":"Susut "+p.toFixed(1)+"%, lulus.")}
function vote(k,i){S.votes[k][i]++;S.voted[k]=1;R()}
function addMsg(){const v=$("#tm").value.trim();if(v){S.msgs.push([S.user.name,v]);R()}}
function toast(m){S.toast=m;R();setTimeout(()=>{S.toast="";R()},3000)}

/* ===== Login ===== */
function login(){
 const logo=`<div class="lg">🥚 MitraKu</div><div class="mu" style="margin:6px 0 14px">Koperasi digital MITRANAK · Sidrap–Makassar</div>`,er=S.err?`<p class="err">${S.err}</p>`:"";
 if(S.step==0)return`<div class="login card">${logo}${Object.keys(ROLE).map(k=>`<div class="rc ${S.role==k?"on":""}" role="button" tabindex="0" onclick="S.role='${k}';R()" onkeydown="if(event.key=='Enter')this.click()"><b>${ROLE[k]}</b><div class="mu">${RD[k]}</div></div>`).join("")}<label for="hp">Nomor HP</label><input id="hp" inputmode="tel" value="${S.hp}" placeholder="0812-3456-7890">${er}<div style="margin-top:14px"><button class="btn" style="width:100%" onclick="sendOtp()">Kirim kode OTP</button></div></div>`;
 return`<div class="login card">${logo}<label for="lo">Kode OTP (demo: <b>${S.otp}</b>)</label><input id="lo" inputmode="numeric" maxlength="6" autocomplete="one-time-code">${er}<div style="margin-top:14px"><button class="btn" style="width:100%" onclick="verifyOtp()">Masuk</button></div></div>`}
function sendOtp(){const hp=$("#hp").value.trim();S.hp=hp;if(hp.replace(/\D/g,"").length<9){S.err="Nomor HP belum lengkap.";R();return}S.otp=String(Math.floor(1e5+Math.random()*9e5));S.err="";S.step=1;R()}
function verifyOtp(){if($("#lo").value.trim()===S.otp){S.user={name:DEMO[S.role],role:S.role};S.step=0;S.err="";S.page="beranda";R()}else{S.err="Kode OTP salah.";R()}}

/* ===== Render utama ===== */
function R(){const a=$("#root");if(!S.user){a.innerHTML=login();return}
 const ks=NAV[S.user.role],p=ks.includes(S.page)?S.page:"beranda";
 a.innerHTML=`<div class="app"><nav aria-label="Menu utama"><div class="logo">🥚 MitraKu</div><div class="sub">${ROLE[S.user.role]}</div>${ks.map(k=>`<a href="#${k}" class="${k==p?"on":""}"><span class="ic">${IC[k]}</span>${NL[k]}</a>`).join("")}<a href="#" onclick="S.user=null;S.step=0;R();return false" style="color:var(--rd)"><span class="ic">⛔</span>Keluar</a></nav><main><div class="top"><div><h1>${M[p][0]}</h1><div class="mu">Halo, ${S.user.name} · ${M[p][1]}</div></div>${bdg(p)}</div>${V[p]()}${S.toast?`<div class="card" style="position:fixed;bottom:20px;right:20px;background:var(--g);color:var(--on)" role="status">${S.toast}</div>`:""}</main></div>${S.modal?`<div class="modal"><div class="card"><h3>${S.modal}</h3><p class="mu">Pratinjau dokumen contoh untuk prototipe. Berkas asli akan tampil di sini setelah diunggah oleh Admin Hub.</p><button class="btn" onclick="S.modal=null;R()">Tutup</button></div></div>`:""}`;
 tick()}

/* ===== Timer hitung mundur pencairan ===== */
function tick(){document.querySelectorAll("[data-dl]").forEach(e=>{e.textContent=jam(+e.dataset.dl-Date.now())})}
setInterval(tick,1000);

/* ===== Routing menu lewat hash ===== */
window.addEventListener("hashchange",()=>{S.page=location.hash.slice(1)||"beranda";R()});
S.page=location.hash.slice(1)||"beranda";
R();
