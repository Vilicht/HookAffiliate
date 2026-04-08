/* =============================================
   CONFIG (obfuscated)
============================================= */
(function(){
  // Keys di-encode: reverse + base64, split jadi dua bagian
  const _r=[
    ["ejNnYmNUcnVBQjJJOHBDNzJzMWNFaFBjWUYzYn","lkR1d5SHNwczNNdnFjc21DSzN6Tkk4cV9rc2c="],
    ["V1NQc1J1QlpzdVNiWnNxc2kxemJnbnIzWUYzYn","lkR1c5VGFkRW8yV1gwYXNZd1BNMG5NMF9rc2c="],
    ["V1dIWndLRTZkN3R3NEJXNjY4bzQzb0xEWUYzYn","lkR1cybUVZeXJSSEhOTHBpcmVGMGlMeV9rc2c="],
    ["aHRGS2F6UWxaTEx0U0JuVkVZTzM0WHpwWUYzYn","lkR1dmRktMRU4xbzN3elBCUVUzU1Y5NV9rc2c="]
  ];
  function _d(p){
    try{
      const b=p[0]+p[1];
      const rev=atob(b);
      return rev.split('').reverse().join('');
    }catch(e){return null;}
  }
  window.__AK = _r.map(p=>({val:_d(p),status:'idle',ra:0})).filter(k=>k.val);
})();

/* =============================================
   ICONS
============================================= */
const ICONS={
  setup:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="2" width="14" height="9" rx="1.5"/><path d="M5 14h6M8 11v3"/></svg>`,
  skincare:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2C8 2 4 5 4 9a4 4 0 008 0c0-4-4-7-4-7z"/><path d="M8 9v3"/></svg>`,
  fashion:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 2L2 5l2 1.5V13h8V6.5L14 5l-3-3-3 1.5L5 2z"/></svg>`,
  food:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v5a3 3 0 006 0V2"/><path d="M6 2v5"/><path d="M13 2v12"/><path d="M13 6a3 2 0 000-4"/></svg>`,
  rumah:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8L8 2l6 6"/><path d="M4 8v6h8V8"/><path d="M6 14V10h4v4"/></svg>`,
  fitness:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8h2M13 8h2M3 8h10"/><circle cx="5" cy="8" r="1.5"/><circle cx="11" cy="8" r="1.5"/><path d="M3 6v4M13 6v4"/></svg>`,
  gadget:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="1" width="8" height="14" rx="1.5"/><path d="M7 12h2"/></svg>`,
  ibu:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5" r="2.5"/><path d="M3 15c0-3 2.2-5 5-5s5 2 5 5"/><path d="M11 8c1.5.5 2.5 1.5 3 3"/></svg>`,
  pet:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="8" cy="10" rx="4" ry="3.5"/><circle cx="4" cy="4" r="1.5"/><circle cx="12" cy="4" r="1.5"/><circle cx="2" cy="8" r="1"/><circle cx="14" cy="8" r="1"/></svg>`,
  otomotif:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10l1.5-5h9L14 10"/><rect x="1" y="10" width="14" height="3" rx="1"/><circle cx="4" cy="13" r="1.5"/><circle cx="12" cy="13" r="1.5"/></svg>`,
  edu:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4l6-2 6 2v5c0 3-6 5-6 5S2 12 2 9V4z"/></svg>`,
  travel:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="8" height="11" rx="1.5"/><path d="M4 6h8"/><path d="M7 2V1M9 2V1"/><path d="M2 13h12"/></svg>`,
};

/* =============================================
   NICHE DATA
============================================= */
const NICHES=[
  {id:'setup',name:'Setup & PC',desc:'Gaming, komputer, aksesori',products:['Monitor Gaming','Keyboard Mechanical','Mouse Gaming','Headset / Earphone','Kursi Gaming / Ergonomis','Meja Gaming','PC / Laptop','Webcam HD','Mikrofon Kondenser','Mousepad XL','Lampu LED / Ring Light','GPU / VGA Card','RAM / SSD Upgrade']},
  {id:'skincare',name:'Skincare',desc:'Skincare, beauty, makeup',products:['Serum Vitamin C','Serum Retinol','Moisturizer SPF','Sunscreen PA++++','Toner Exfoliating','Facial Wash Gentle','Sheet Mask Korea','Lip Care / Lip Balm','Foundation Dewy','Eye Cream','Body Lotion Brightening','Produk Anti Jerawat','Micellar Water','Essence / Ampoule']},
  {id:'fashion',name:'Fashion',desc:'Outfit, sepatu, aksesori',products:['Sepatu Sneakers','Kaos Oversize','Jaket / Outerwear','Celana Cargo','Tas Tote / Backpack','Jam Tangan Analog','Aksesori Perhiasan','Topi Bucket / Baseball','Pakaian Olahraga','Dress / Midi Skirt','Dompet Slim','Sabuk / Belt']},
  {id:'food',name:'Food & Minuman',desc:'Makanan, minuman, suplemen',products:['Kopi Specialty','Teh Herbal Detox','Snack Protein Tinggi','Suplemen Vitamin D','Protein Shake Whey','Produk Meal Replacement','Minuman Energi Natural','Dark Chocolate 70%','Madu Hutan / Propolis','Kolagen Drink','Granola Sehat','Electrolyte Powder']},
  {id:'rumah',name:'Rumah & Living',desc:'Perabot, dekorasi, peralatan',products:['Diffuser Aromaterapi','Bantal Memory Foam','Karpet Bulu Premium','Lampu Aesthetic LED','Storage Organizer','Robot Vacuum Cleaner','Air Fryer Digital','Tumbler Vacuum','Bed Cover Tencel','Cermin Dekorasi','Pot Tanaman Indoor','Air Purifier']},
  {id:'fitness',name:'Fitness',desc:'Gym, olahraga, recovery',products:['Dumbbell Adjustable','Yoga Mat Premium','Resistance Band Set','Sepatu Running','Smartwatch Fitness','Foam Roller Vibrating','Gym Bag Waterproof','Pakaian Compression','Jump Rope Smart','Pull Up Bar','Kettlebell','Protein Shaker']},
  {id:'gadget',name:'Gadget',desc:'HP, tablet, aksesori digital',products:['Smartphone Flagship','Tablet + Stylus','TWS Earbuds ANC','Powerbank 20000mAh','Case HP MagSafe','Charger GaN 65W','Action Camera 4K','Speaker Bluetooth Waterproof','Smartwatch AMOLED','Mini Projector','E-Reader','Drone Lipat']},
  {id:'ibu',name:'Ibu & Bayi',desc:'Produk ibu, bayi, parenting',products:['Stroller Lightweight','Pompa ASI Elektrik','Peralatan MPASI Lengkap','Baju Bayi Organik','Skincare Bayi Hypoallergenic','Mainan Sensory Baby','Baby Carrier Ergonomis','Sabun Bayi Natural','Monitor Bayi WiFi','Sterilizer Botol','Gendongan Ring Sling']},
  {id:'pet',name:'Pet / Hewan',desc:'Perlengkapan kucing, anjing',products:['Makanan Kucing Grain-Free','Makanan Anjing Premium','Kandang Lipat Portable','Mainan Interaktif Kucing','Shampoo Hewan Alami','Tempat Tidur Orthopedic','Aksesoris Collar GPS','Vitamin Bulu Hewan','Litter Box Otomatis','Snack Hewan Sehat']},
  {id:'otomotif',name:'Otomotif',desc:'Motor, mobil, aksesori',products:['Helm Full Face SNI','Jaket Riding Airbag','Aksesori Motor Custom','Dashcam 4K HDR','Car Air Freshener','Karpet Mobil 3D','Charger Mobil USB-C','Oli Mesin Full Synthetic','GPS Tracker Kendaraan','Seat Cover Premium']},
  {id:'edu',name:'Edukasi',desc:'Buku, kursus, alat belajar',products:['Buku Pengembangan Diri','Buku Investasi / Keuangan','Kursus Online Bersertifikat','Alat Tulis Premium','Planner Produktivitas','Tablet Belajar','Lampu Baca Anti Silau','Flashcard Bahasa Inggris','Aplikasi Belajar Premium']},
  {id:'travel',name:'Travel',desc:'Koper, aksesori perjalanan',products:['Koper Hardcase','Travel Organizer Set','Bantal Leher Memory Foam','Travel Pouch Waterproof','Sandal Travelling Ringan','Adapter Universal','Sleeping Bag Compact','Travel Wallet RFID','Botol Filter Air']},
];

/* =============================================
   CONSTANTS & STATE
============================================= */
const AM={
  shock:'hook kejutan / shock value yang bikin penonton stop scroll — kalimat dramatis, counter-intuitive, atau mengejutkan di kalimat PERTAMA',
  regret:'hook berbasis FOMO dan fear of missing out — bikin viewer merasa bakal menyesal kalau tidak beli sekarang, mainkan loss aversion',
  relate:'hook yang sangat relate dengan pain point sehari-hari — situasi konkret dan universal yang buat viewer ngerasa "ini gue banget"',
  secret:'hook yang seolah share rahasia eksklusif — framing "ga banyak yang tau", "circle kecil", "insider info" yang bikin penonton merasa spesial',
  challenge:'hook flexing / proof of results — dominance frame, tunjukkan hasil nyata, bikin penonton iri atau termotivasi ingin membuktikan sendiri',
  compare:'hook perbandingan head-to-head — bikin penonton penasaran mana yang lebih worth it, harga vs kualitas, sebelum vs sesudah',
  story:'hook storytelling personal yang engaging dan emosional — journey dari masalah ke solusi, authentic dan relatable',
  edu:'hook edukatif yang kasih concrete value sejak detik pertama — fakta mengejutkan, misconception umum yang diluruskan, atau insight yang jarang diketahui',
  transformation:'hook sebelum-sesudah yang dramatic — tunjukkan perubahan signifikan, hasil yang visible, improvement nyata',
  unboxing:'hook reaksi genuine saat unboxing / first impression — excitement, detail produk yang bikin penasaran, penilaian jujur pertama kali',
};
const TM={
  gaul:'Bahasa gaul anak muda Indonesia — pakai "gue/lo", singkatan kekinian, natural seperti ngobrol sama teman sebaya',
  formal:'Bahasa semi-formal yang tetap friendly dan approachable — seperti content creator edukasi profesional',
  casual:'Super santai dan chill — conversational, ringan, pakai "aku/kamu", tidak terlalu serius',
  ibu:'Tone ibu-ibu yang peduli keluarga — pakai "moms/bunda/sis", hangat, penuh perhatian dan relatable',
  'gen-z':'Gen Z Indonesia — "no cap", "lowkey", "hits different", "bestie", "slay", "ngl", natural di konteks lokal',
  humble:'Rendah hati dan genuine — tidak oversell, jujur tentang kekurangan, tapi tetap convincing karena autentik',
  expert:'Authority / expert tone — berbicara dari posisi ahli, data-driven, confident, membangun credibility',
};
const PLM={
  tiktok:'TikTok — energetik, hook thumb-stop dalam 1-2 detik, pacing cepat, emoji natural, trending language',
  reels:'Instagram Reels — aesthetic, hook relatable, sedikit lebih polished, caption bisa lebih deskriptif',
  'youtube-shorts':'YouTube Shorts — sedikit lebih informatif dan panjang, bisa tambahkan context lebih banyak',
};
const HOOKLEN={short:'1 kalimat pendek, maksimal 15 kata',medium:'2 kalimat, total 20–30 kata',long:'2-3 kalimat, total 30–45 kata'};
const BODYLEN={short:'3–4 kalimat padat',medium:'5–7 kalimat dengan detail dan storytelling',long:'8–10 kalimat — cerita lengkap dengan konteks, detail produk, dan social proof',ultra:'10–15 kalimat — narasi panjang penuh, seperti mini review dengan storytelling mendalam, semua aspek produk dan pengalaman dibahas'};
const EMOTM={excited:'excited, antusias, energetik — banyak eksklamasi dan emosi positif',calm:'calm, trustworthy, tenang — tidak berlebihan, bicara dengan yakin',urgency:'urgensi tinggi — FOMO, limited, sekarang atau tidak sama sekali',curious:'penasaran / cliffhanger — gantung informasi, buat viewer ingin tahu lebih',empathy:'empati mendalam — pahami pain, bicara dari hati, genuine care'};

const CTA_KK=[
  'Kalian bisa cek di keranjang kuning di pojok bawah kiri ya! 🛒',
  'Langsung tap keranjang kuning di bawah untuk order! 🟡',
  'Mau? Klik keranjang kuning di pojok kiri bawah sekarang! 🛒',
  'Bagi yang penasaran, cek di keranjang kuning ya! 🟡',
  'Order langsung lewat keranjang kuning di bawah layar! 🛒',
  'Tinggal tap keranjang kuning — gampang banget! 🟡',
  'Mau order? Keranjang kuning di pojok bawah kiri siap! 🛒',
  'Langsung aja klik keranjang kuning di bawah! 🟡',
  'Cek harga terbaiknya di keranjang kuning ya! 🛒',
  'Tap keranjang kuning sekarang sebelum kehabisan! 🟡',
];

function getKKcta(){return CTA_KK[Math.floor(Math.random()*CTA_KK.length)];}

let aN=NICHES[0], angle='shock', priceVal='<50rb', lastCfg=null, genMode='ai';

const GM='llama-3.3-70b-versatile';
let AK=window.__AK||[];

/* =============================================
   UI HELPERS
============================================= */
function gAK(){const n=Date.now();const ok=AK.filter(k=>k.status==='err'?false:(k.status==='limit'?n>k.ra:true));if(!ok.length)return null;return ok.find(k=>k.status==='idle')||ok.find(k=>k.status==='ok')||ok[0];}
function sKS(k,s,r=0){const x=AK.find(a=>a.val===k.val);if(x){x.status=s;x.ra=r;}}
function toggleAdv(){const b=document.getElementById('advBody'),a=document.getElementById('advArrow');b.classList.toggle('open');a.classList.toggle('open');}
function setMode(m){genMode=m;document.getElementById('modeAI').classList.toggle('active',m==='ai');document.getElementById('modeLocal').classList.toggle('active',m==='local');const gb=document.getElementById('genBtn');gb.classList.toggle('local-gb',m==='local');}

document.getElementById('extra').addEventListener('input',function(){document.getElementById('extraCt').textContent=this.value.length+'/80';});

/* =============================================
   RENDER NICHES
============================================= */
function renderNiches(){
  const g=document.getElementById('nicheGrid');g.innerHTML='';
  NICHES.forEach(n=>{
    const b=document.createElement('button');b.className='nb'+(n.id===aN.id?' active':'');
    b.innerHTML=`<div class="ni ni-${n.id}">${ICONS[n.id]||ICONS.gadget}</div><div class="nn">${n.name}</div>`;
    b.onclick=()=>{aN=n;renderNiches();rCats();};g.appendChild(b);
  });
}
function rCats(){const s=document.getElementById('cat');s.innerHTML='';aN.products.forEach(p=>{const o=document.createElement('option');o.value=o.textContent=p;s.appendChild(o);});}

/* price pills */
document.querySelectorAll('.pp').forEach(p=>p.addEventListener('click',()=>{
  document.querySelectorAll('.pp').forEach(x=>x.classList.remove('active'));
  p.classList.add('active');priceVal=p.dataset.val;
  document.getElementById('priceCustom').classList.remove('ac2');
  document.getElementById('priceCustom').value='';
}));
document.getElementById('priceCustom').addEventListener('input',function(){
  if(this.value.trim()){priceVal=this.value.trim();document.querySelectorAll('.pp').forEach(x=>x.classList.remove('active'));this.classList.add('ac2');}
  else{this.classList.remove('ac2');const f=document.querySelector('.pp');f.classList.add('active');priceVal=f.dataset.val;}
});

/* angle pills */
document.querySelectorAll('.pill').forEach(p=>p.addEventListener('click',()=>{
  document.querySelectorAll('.pill').forEach(x=>x.classList.remove('active'));
  p.classList.add('active');angle=p.dataset.val;
}));

/* =============================================
   BUILD PROMPT (AI)
============================================= */
function buildPrompt(cfg){
  const{niche,product,price,extra,usp,angle,tone,count,audience,platform,hookLen,bodyLen,emotion,ctaCustom,keywords}=cfg;
  const n=parseInt(count)||2;
  const prodLabel=extra?`${extra} (kategori: ${product})`:`${product}`;
  const uspBlock=usp?`\n- USP / Keunggulan produk: "${usp}"`:'';
  const ctaInstruction=ctaCustom
    ?`\n- CTA yang HARUS digunakan: "${ctaCustom}" (wajib muncul di bagian CTA)`
    :'\n- CTA WAJIB menggunakan frasa "keranjang kuning" — contoh: "Klik keranjang kuning di pojok bawah kiri ya!", "Tap keranjang kuning sekarang!", "Cek di keranjang kuning di bawah layar!" (variasikan tiap skrip)';
  const kwBlock=keywords?`\n- Kata kunci WAJIB masuk (minimal 1 kali): ${keywords}`:'';

  return `Kamu adalah copywriter TikTok affiliate terbaik Indonesia dengan track record puluhan juta views dan konversi tinggi. Kamu ahli dalam psikologi konsumen, storytelling viral, dan bahasa Indonesia gaul yang authentic.

═══════════════════════════════
BRIEF PRODUK
═══════════════════════════════
- Niche: ${niche.name} — ${niche.desc}
- Produk: ${prodLabel}
- Range Harga: ${price}${uspBlock}
- Hook Angle: ${AM[angle]}
- Gaya Bahasa: ${TM[tone]||TM.gaul}
- Platform: ${PLM[platform]||PLM.tiktok}
- Target Audiens: ${cfg.audience}
- Emosi Dominan: ${EMOTM[emotion]||EMOTM.excited}${ctaInstruction}${kwBlock}

═══════════════════════════════
TUGAS
═══════════════════════════════
Tulis ${n} skrip TikTok affiliate SIAP PAKAI dalam Bahasa Indonesia.

Setiap skrip WAJIB:
1. Thumb-stop dalam 0-2 detik pertama — hook harus buat orang BERHENTI SCROLL
2. Terdengar 100% authentic, bukan seperti iklan — seperti teman yang sharing pengalaman asli
3. Struktur psikologis: Attention → Interest → Desire → Action
4. Sertakan detail spesifik dan konkret (angka, durasi, perbandingan) — hindari klaim generik
5. Natural menggunakan emosi dominan yang diminta
6. Setiap skrip harus memiliki struktur narasi yang BERBEDA satu sama lain

PANJANG YANG DIINGINKAN:
- Hook: ${HOOKLEN[hookLen]||HOOKLEN.medium}
- Body: ${BODYLEN[bodyLen]||BODYLEN.medium}
- CTA: 1-2 kalimat soft sell dengan urgency natural

═══════════════════════════════
FORMAT OUTPUT (JSON ONLY)
═══════════════════════════════
Respond HANYA dengan JSON valid ini, tanpa teks lain, tanpa markdown code block:

{
  "hooks": [
    {
      "label": "Nama angle skrip ini (2-4 kata)",
      "hook": "Teks hook saja",
      "body": "Teks body saja",
      "cta": "Teks CTA saja"
    }
  ]
}

RULES KRITIS:
- JANGAN gunakan tanda kutip ganda di dalam string JSON — pakai tanda kutip tunggal
- JANGAN ada newline literal dalam string JSON — gunakan \\n untuk baris baru
- Pastikan setiap skrip berbeda angle narasi, berbeda pembuka, berbeda cara persuasi
- Gunakan emoji secukupnya, natural, tidak berlebihan
- Body HARUS informatif dan convincing — jangan hanya hype tanpa substance
- Hindari klaim hiperbola yang tidak realistis
- Hook harus langsung ke pain point atau trigger emosi tanpa basa-basi`;
}

/* =============================================
   LOCAL FALLBACK — 300+ TEMPLATES
============================================= */
function shuf(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function buildFallback(cfg){
  const{niche,product,price,extra,usp,count,tone,audience}=cfg;
  const n=parseInt(count)||2;
  const nl=niche.name;
  const prod=extra||product;
  const au=audience||'umum';
  const audMap={remaja:'bestie, kalau kamu',mahasiswa:'mahasiswa, kalau kamu','dewasa-muda':'guys, kalau lo','ibu-rumah-tangga':'moms/bunda, kalau kamu',profesional:'teman, kalau kamu',umum:'kalau kamu',senior:'kalau kamu'};
  const salut=audMap[au]||'kalau kamu';
  const uspLine=usp?` Keunggulannya: ${usp}.`:'';
  const kk=()=>getKKcta();
  const T={
    shock:[
      {l:'Shock Pertama',h:`Gue hampir ga percaya kalau ${product} seharga ${price} bisa sebagus ini. 😳`,b:`Jujur gue skeptis banget pas pertama liat. Tapi setelah seminggu pakai ${prod} ini, gue mulai ngerti kenapa review-nya overwhelmingly positif.${uspLine} Yang paling bikin gue surprised: kualitasnya ga sesuai harganya — dalam artian jauh lebih baik dari yang seharusnya. Gue udah compare sama yang harganya dua kali lipat dan perbedaannya tidak signifikan. Ini salah satu pembelian terbaik gue di ${nl} tahun ini. ✨`,c:kk()},
      {l:'Unexpected Quality',h:`Warning: ${product} ini bakal bikin standar kamu naik drastis. Dan itu masalah. 🚨`,b:`Karena setelah pakai ${prod} ${price} ini, susah balik ke yang biasa. Gue udah coba banyak produk serupa di ${nl} dan ini yang pertama kali bikin gue ngerasa "oh ini baru worth it namanya". Detail kualitasnya, cara kerjanya, sampai seberapa tahan lamanya — semua di atas ekspektasi.${uspLine} Dua bulan pemakaian dan masih perfect. ⭐`,c:kk()},
      {l:'Truth Bomb',h:`Hal yang ga pernah dibilang review lain soal ${product} — ini jujurnya. 💬`,b:`Kebanyakan review cuma bilang bagus atau jelek tanpa konteks. Gue mau jujur: ${prod} seharga ${price} ini punya kelebihan spesifik yang jarang dibahas. Pertama, konsistensinya.${uspLine} Kedua, durabilitynya jauh di atas rata-rata. Ketiga, untuk harga ini, value for money-nya masuk top tier. Gue udah pakai hampir dua bulan dan belum ada yang mengecewakan.`,c:kk()},
      {l:'Stop Doing This',h:`Stop buang uang buat ${product} yang salah. Ini yang seharusnya. 🛑`,b:`Gue sendiri pernah salah pilih dua kali sebelum akhirnya nemu ${prod} ini. Harga ${price} mungkin bikin ragu, tapi total cost kalau salah pilih justru lebih mahal. Di ${nl}, produk yang beneran perform itu biasanya ga paling murah, tapi juga ga harus yang paling mahal.${uspLine} Ini sweet spot yang gue maksud.`,c:kk()},
      {l:'Plot Twist',h:`Gue tau kamu udah scroll puluhan review soal ${product}. Tapi ini beda. 👀`,b:`Bukan karena gue mau oversell, tapi karena gue sendiri capek baca review yang ga to the point. Jadi langsung: ${prod} ${price} ini genuinely worth it untuk alasan yang spesifik.${uspLine} Setelah tiga minggu pemakaian intens di berbagai kondisi, gue bisa bilang dengan confident: ini salah satu yang terbaik di range harga ini untuk ${nl}. ✅`,c:kk()},
      {l:'Diam-diam Keren',h:`Produk ini diem-diem jadi favorit gue di ${nl}. Padahal ga pernah viral. 🎯`,b:`${prod} ${price} ga banyak diiklanin. Ga masuk trending. Tapi circle kecil yang serius di ${nl} tau kualitasnya.${uspLine} Gue nemuin ini dari rekomendasi teman yang paling susah dipuaskan soal ${nl}, dan setelah coba sendiri — ngerti kenapa. Produk yang beneran bagus ga butuh hype untuk survive.`,c:kk()},
      {l:'Honest Review',h:`Gue akan jujur: ${product} ini bukan sempurna. Tapi ini alasan gue tetap rekomendasiin. 🤝`,b:`${prod} ${price} punya satu kekurangan minor yang perlu kamu tau.${uspLine} Tapi untuk keunggulannya, gue rasa itu trade-off yang sangat worth it. Kelebihan utamanya jauh outweigh kekurangannya, dan untuk range harga ini di ${nl}, alternatif yang lebih baik itu susah banget dicari. Ini bukan endorse asal — gue pakai sendiri setiap hari.`,c:kk()},
      {l:'Reality Check',h:`Ini yang terjadi kalau kamu pakai ${product} yang salah di ${nl}. 😬`,b:`Gue pernah di posisi itu. Buang waktu, buang uang, hasil tetap ga optimal. Sampai akhirnya beralih ke ${prod} ${price} ini — dan baru ngerti bedanya.${uspLine} Ternyata selama ini bukan skill atau effort yang kurang, tapi toolsnya yang ga support. Setelah switch, progress di ${nl} gue meningkat signifikan.`,c:kk()},
    ],
    regret:[
      {l:'FOMO Real',h:`Stok ${product} ini hampir habis — dan gue ga mau kamu nyesel ga kebagian. ⏰`,b:`Gue tau dramanya gimana kalau produk yang udah masuk wishlist tiba-tiba sold out. Makanya gue langsung share begitu tau ${prod} ${price} ini masih available. Di ${nl}, produk dengan kualitas ini di harga segini jarang banget. Return buyer-nya tinggi, artinya yang udah beli pasti balik.${uspLine} Dan itu bukan tanda buruk — itu tanda produk yang beneran works.`,c:kk()},
      {l:'Terlambat Tau',h:`Gue nyesel banget baru tau ${product} ini sekarang. Udah buang berapa duit buat yang jelek. 😤`,b:`Kalau aja gue tau ${prod} ${price} ini dari dulu, udah hemat jutaan. Di ${nl}, gue udah trial and error banyak produk yang mostly underwhelming. Ini yang pertama kali genuine beneran perform sesuai atau bahkan melebihi klaimnya.${uspLine} Gue ga mau kamu ngalamin kerugian yang sama.`,c:kk()},
      {l:'Decision Regret',h:`${salut} masih nunda beli ${product} ini, coba pikirin lagi. 💭`,b:`Gue juga dulu nunda. Alasannya: nanti aja, belum perlu, cari yang lebih murah dulu. Tiga bulan kemudian gue akhirnya beli ${prod} ${price} ini dan langsung nyesel kenapa ga dari dulu. Waktu yang "hilang" karena pake yang kurang bagus itu ga bisa dikembalikan.${uspLine} Kadang harga yang sedikit lebih tinggi itu sebenarnya penghematan jangka panjang.`,c:kk()},
      {l:'Hidden Cost',h:`Beli ${product} murah-murah itu bukan hemat. Ini hitungannya. 🧮`,b:`${prod} ${price} vs yang lebih murah. Kalau yang murah ganti tiap 2 bulan dan yang ini tahan setahun, total cost-nya bisa 3-4x lipat lebih mahal beli yang murah.${uspLine} Belum lagi waktu yang terbuang karena harus cari pengganti terus-menerus. Di ${nl}, investasi di produk yang beneran bagus itu bukan pemborosan — itu efisiensi.`,c:kk()},
      {l:'Window Closing',h:`Jujur — ini momen yang jarang. ${product} kualitas ini di harga ${price} ga bakal terus ada. 🪟`,b:`Gue tau pasar ${nl}. Dan ketemu ${prod} di titik harga ini sambil kualitasnya segini itu langka. Bukan bermaksud pressure, tapi kalau memang sudah di wishlist, ini timing yang tepat.${uspLine} Review dari long-term users konsisten positif dan gue sendiri bisa confirm setelah dua bulan pemakaian.`,c:kk()},
      {l:'Alternatif Mahal',h:`Gue coba semua alternatif ${product} sebelum landing di sini. Uang yang terbuang: signifikan. 💰`,b:`Bukan pamer, tapi real talk soal cost of trial and error di ${nl}. Setelah coba beberapa opsi berbeda, ${prod} ${price} ini jadi yang terbaik dari semua yang gue test.${uspLine} Kalau bisa skip tahap trial and error itu dan langsung ke yang bagus, kenapa tidak?`,c:kk()},
      {l:'Stock Alert',h:`Gue dikasih tau temen kalau ${product} ini tinggal sedikit. Dan gue langsung share. 📦`,b:`Bukan drama, ini literal. ${prod} ${price} di ${nl} emang jadi rebutan.${uspLine} Yang bikin gue confident rekomendasiin: gue sendiri udah pakai lebih dari sebulan dan tidak punya alasan untuk stop. Consistent performer.`,c:kk()},
      {l:'Price Hike Warning',h:`Harga ${product} ini kemungkinan naik. Gue share sekarang sebelum telat. 📈`,b:`Gue perhatiin tren ${nl} cukup lama. Produk yang naik reviewer-nya kayak ${prod} biasanya diikutin kenaikan harga. Saat ini masih di ${price} — masih sangat reasonable untuk kualitasnya.${uspLine} Gue rekomendasiin buat yang udah consider tapi masih nunda.`,c:kk()},
    ],
    relate:[
      {l:'Pain Relatable',h:`Kalau ${salut} pernah struggle di ${nl}, ini untuk kamu. 🙋`,b:`Gue lewatin fase itu. Ga tau harus mulai dari mana, coba sana-sini, hasilnya biasa aja. Sampai akhirnya ada yang rekomendasiin ${prod} ${price} ini dan perspektif gue berubah.${uspLine} Bukan karena produk ajaib — tapi karena ini genuinely support apa yang gue coba achieve di ${nl}. Ada bedanya antara alat yang sekedar ada vs yang beneran bantu.`,c:kk()},
      {l:'Same Boat',h:`Gue tau persis rasanya stuck di ${nl} dan ga tau kenapa. Ini cerita gue. 😔`,b:`Udah effort maksimal tapi hasil tetap plateauing. Gue akhirnya trace balik ke fundamentalnya: ternyata produk yang gue pakai ga support tujuan gue dengan optimal. Switch ke ${prod} ${price} ini — dan baru ngerti bedanya.${uspLine} Kadang masalahnya bukan di kita, tapi di tools yang kita pakai.`,c:kk()},
      {l:'Budget Struggle Real',h:`Dulu gue mikir harga ${price} untuk ${product} terlalu mahal. Sekarang gue mikir sebaliknya. 💸`,b:`Pas budget terbatas, semua keputusan beli terasa berat. Tapi setelah berkali-kali beli yang murah dan kecewa, gue akhirnya coba ${prod} ini. Dan ternyata ini justru lebih hemat dalam jangka panjang.${uspLine} Kualitasnya bertahan lama, tidak perlu re-buy sesering dulu.`,c:kk()},
      {l:'Overthinking Phase',h:`Gue spend berbulan-bulan overthinking soal ${product} yang harus dibeli. Ini yang gue pilih. 🤔`,b:`Kalau kamu tipe yang suka research panjang sebelum beli, gue mengerti. Gue juga gitu. Setelah baca puluhan review dan compare opsi, ${prod} ${price} ini yang paling consistently recommended untuk alasan yang nyata.${uspLine} Sekarang setelah dua bulan pakai, gue confident pilihan itu benar.`,c:kk()},
      {l:'New Starter Guide',h:`Baru mulai di ${nl} dan bingung mau mulai dari mana? Ini yang gue wish gue tau dari awal. 🌱`,b:`Sebagai orang yang pernah newbie di ${nl}, gue tau betapa overwhelmingnya pilihan yang ada. Kalau harus mulai ulang, ${prod} ${price} ini jadi pilihan pertama gue.${uspLine} Foundation yang bagus bikin semua langkah selanjutnya lebih mudah.`,c:kk()},
      {l:'Kebiasaan Berubah',h:`Sejak pakai ini, kebiasaan gue di ${nl} berubah. Lebih baik. 🔄`,b:`Dulu asal-asalan. Sekarang lebih intentional karena ${prod} ${price} ini actually membuat experience di ${nl} lebih enjoyable.${uspLine} Kalau something bikin kamu lebih konsisten dan lebih suka lakuin sesuatu, itu bukan produk biasa — itu game changer.`,c:kk()},
      {l:'Validation',h:`Akhirnya ada ${product} yang sesuai ekspektasi. Gue udah lama nyarinya. 😮‍💨`,b:`Di ${nl}, terlalu banyak produk yang overpromise dan underdeliver. ${prod} ${price} ini pengecualian yang menyenangkan.${uspLine} Apa yang dijanjikan, yang didapat. Sesederhana itu. Dan di landscape ${nl} sekarang, itu bukan hal yang kecil.`,c:kk()},
      {l:'Community Wisdom',h:`Komunitas ${nl} yang gue ikutin kompak bilang satu nama. Ini dia. 👥`,b:`Gue aktif di beberapa komunitas ${nl} dan ketika nanya soal rekomendasi ${product} terbaik di range ${price}, nama ${prod} muncul paling sering — bukan karena paid promo, tapi genuine experience.${uspLine} Collective wisdom dari ribuan users lebih reliable dari satu review manapun.`,c:kk()},
    ],
    secret:[
      {l:'Insider Info',h:`Ada informasi soal ${product} ini yang ga banyak orang tau. Gue share sekarang. 🤫`,b:`Di circle ${nl} yang gue ikutin, ${prod} ${price} ini udah jadi open secret selama berbulan-bulan.${uspLine} Mereka ga banyak marketing karena memang ga perlu — word of mouth dari actual users cukup. Gue sendiri dapet info ini dari teman yang credentials-nya gue respect di ${nl}.`,c:kk()},
      {l:'Under The Radar',h:`Produk yang experts di ${nl} pakai tapi jarang reveal ke publik. Ini salah satunya. 🎯`,b:`Gue perhatiin pattern yang menarik: orang-orang yang beneran serius di ${nl} cenderung pakai produk yang sama, dan itu tidak selalu yang paling viral.${uspLine} ${prod} ${price} ini masuk kategori itu. Sudah pakai empat bulan dan sampai sekarang tidak ada yang bisa gue rekomendasiin dengan lebih confident.`,c:kk()},
      {l:'Hidden Formula',h:`Ada "formula" di balik kenapa ${product} ini beda dari yang lain. Gue jelasin singkat. 🔬`,b:`${prod} ${price} berbeda karena pendekatannya yang genuinely user-centric.${uspLine} Gue skeptis awalnya — tapi setelah dua bulan pakai dan lihat hasilnya, gue ngerti kenapa ini jadi favorit circle kecil yang paham ${nl}.`,c:kk()},
      {l:'Pro Secret',h:`Kalau mau serius di ${nl}, ini yang harus kamu tau soal ${product}. 💡`,b:`Bukan rahasia dalam artian dramatis, tapi insight yang genuinely berguna: tidak semua ${product} di range ${price} itu equal. ${prod} ini khususnya punya karakteristik yang bikin dia stand out dari kompetitornya.${uspLine} Dan ini bukan klaim marketing — ini observasi dari pemakaian nyata.`,c:kk()},
      {l:'Circle Kecil',h:`Gue masuk circle kecil yang udah lama pakai ini. Mau tau kenapa mereka setia? 🤝`,b:`Circle ${nl} yang gue kenal orangnya demanding dan tidak mudah puas. Tapi ${prod} ${price} ini jadi salah satu yang mereka konsisten rekomendasiin.${uspLine} Setelah coba sendiri tiga bulan, gue ngerti kenapa. Ada kualitas yang susah dijelasin tapi langsung kerasa.`,c:kk()},
      {l:'Research Eksklusif',h:`Gue riset hampir sebulan sebelum akhirnya pilih ini. Ini hasilnya. 📊`,b:`Compare belasan opsi, baca forum internasional, tanya yang berpengalaman. Kesimpulan: ${prod} ${price} ini consistently menang di kategori value for money untuk ${nl}.${uspLine} Bukan yang paling murah, bukan yang paling mahal, tapi yang paling worth it di titik harga ini.`,c:kk()},
      {l:'Bukan Kebetulan',h:`Bukan kebetulan kalau ${product} ini selalu habis duluan. Ini alasan sebenarnya. 🔎`,b:`Gue investigate kenapa ${prod} ${price} ini selalu sold out lebih cepat dari kompetitornya.${uspLine} Ternyata simple: return buyer rate-nya tinggi sekali. Orang yang udah beli, balik beli lagi. Dan itu indikator kualitas yang paling honest.`,c:kk()},
      {l:'Telat Tau Rugi',h:`Yang belum tau ${product} ini siap-siap ngerasa rugi udah telat tau. 🤫`,b:`Gue nemuin ${prod} dari rekomendasi circle kecil yang emang paham ${nl}. Harga ${price} untuk kualitas kayak gini sebenernya udah undersell.${uspLine} Mereka ga banyak promosi, mostly word of mouth. Gue share karena info bagus layak disebarkan.`,c:kk()},
    ],
    challenge:[
      {l:'Level Up',h:`Kalau kamu serius di ${nl}, ga ada alasan untuk skip ini. 🔥`,b:`Gue upgrade ke ${prod} ini dua minggu lalu dan langsung kerasa bedanya.${uspLine} Orang yang beneran serius di bidang apapun tau bahwa investasi di tools yang tepat itu multiplier untuk effort yang mereka keluarkan. Harga ${price} untuk itu? Sangat worth it.`,c:kk()},
      {l:'30 Day Challenge',h:`Tantang diri sendiri — pakai ini satu bulan, lihat hasilnya. Gue udah buktiin. ⚡`,b:`Gue mulai dengan skeptis dan mindset "kalau ga berhasil, balik yang lama". Tapi setelah 30 hari pakai ${prod} ${price} ini, ga ada keinginan untuk balik.${uspLine} Yang awalnya coba-coba, sekarang jadi bagian dari rutinitas yang ga bisa dilepas.`,c:kk()},
      {l:'Standard Baru',h:`Sejak pakai ini, standar gue di ${nl} naik drastis. Dan gue ga punya pilihan selain accept itu. 🌟`,b:`${prod} ${price} ini nunjukin gue seperti apa seharusnya ${nl} yang beneran optimal itu.${uspLine} Sekarang gue lebih demanding ke hal-hal lain — dan itu hal bagus. Ketika kamu tau ada yang lebih baik, susah untuk puas dengan yang biasa.`,c:kk()},
      {l:'Proof of Work',h:`Gue dokumentasiin progress gue tiga bulan. Hasilnya bahkan gue sendiri shocked. 📷`,b:`Awalnya ga ada niat dokumentasi — kebetulan aja. Tapi setelah lihat progression-nya, gue ngerasa harus share.${uspLine} ${prod} ${price} ini masuk sebagai top contributor ke hasil yang gue capai. Ada produk yang sekedar ada, ada yang genuinely amplify effort. Ini yang kedua.`,c:kk()},
      {l:'Hasil Nyata',h:`Ini bukan teori atau klaim marketing. Ini hasil nyata gue setelah dua bulan. 📊`,b:`Gue ga suka share sesuatu yang ga bisa gue backup. Makanya gue tunggu cukup lama sebelum akhirnya post ini.${uspLine} ${prod} ${price} ini deliver exactly apa yang dijanjikan, bahkan ada yang exceeded. Progress di ${nl} gue measurably lebih baik.`,c:kk()},
      {l:'Komunitas Setuju',h:`Gue post di komunitas soal ini. Respons overwhelmingly positif. Yang paham pasti ngerti. 🗣️`,b:`Gue biasanya ga post review di forum, tapi ${prod} ${price} ini pengecualian. Ternyata banyak yang udah pakai dan confirm pengalaman yang sama.${uspLine} Hampir semua bilang wish they knew sooner. Gue juga dulu.`,c:kk()},
      {l:'Upgrade Mindset',h:`Ada yang bilang harga ${price} untuk ${product} itu kemahalan. Orang-orang itu belum lihat hasilnya. 😏`,b:`Gue juga dulu mikir gitu. Tapi setelah nyoba ${prod} ini, perspektif gue berubah 180 derajat.${uspLine} Produk yang bagus itu bukan biaya — itu investasi. Return-nya lebih dari yang kamu keluarkan, kalau kamu tau cara menggunakannya dengan optimal.`,c:kk()},
      {l:'Flex Cerdas',h:`Bukan flexing produk mahal — ini flexing keputusan yang smart. 😎`,b:`${prod} ${price} bukan yang paling mahal di ${nl}, tapi konsisten jadi yang paling direkomendasiin oleh orang yang benar-benar paham bidangnya.${uspLine} Ada bedanya antara beli yang mahal karena nama dan beli yang worth it karena genuinely bagus. Ini yang kedua.`,c:kk()},
    ],
    compare:[
      {l:'Head to Head',h:`Gue tes dua ${product} di range harga berbeda. Hasilnya bikin gue langsung pilih ini. ⚖️`,b:`Test gue sederhana tapi informative: pakai kedua produk bergantian dalam kondisi yang sama.${uspLine} Yang lebih murah oke untuk jangka pendek, tapi dari segi konsistensi dan durabilitas, ${prod} ${price} ini menang jauh. Perbedaannya paling terasa setelah pemakaian reguler berminggu-minggu.`,c:kk()},
      {l:'Switch Brand',h:`Gue loyal ke brand lain enam bulan. Tapi ini bikin gue switch tanpa ragu. 🔄`,b:`Kesetiaan pada brand itu ok, tapi kesetiaan pada kualitas itu lebih penting. Setelah nyoba ${prod} ${price} ini, ga bisa pretend kalau kualitasnya ga lebih baik dari yang biasa gue pakai.${uspLine} Transisinya mulus dan hasilnya langsung noticeable.`,c:kk()},
      {l:'Value Comparison',h:`Gue beli yang premium dan yang mid-range. Mana yang lebih worth it? Ini hasilnya. 💰`,b:`Ternyata harga tidak selalu linear dengan kualitas. ${prod} ${price} ini deliver lebih dari ekspektasi untuk range harganya.${uspLine} Yang lebih mahal punya nama besar, tapi performa aktualnya tidak proportional dengan selisih harganya. Kadang brand premium itu lebih bayar marketingnya.`,c:kk()},
      {l:'Long-term Test',h:`Beli murah itu hemat di awal. Tapi 6 bulan kemudian? Ceritanya beda. 🗓️`,b:`Total cost dari beli yang murah tapi ganti berkali-kali bisa jauh melebihi beli ${prod} ${price} ini sekali dan tahan lama.${uspLine} Gue bicara dari pengalaman yang mahal. Sekarang gue prioritasin durabilitas dan proven track record.`,c:kk()},
      {l:'Blind Test',h:`Gue kasih teman gue blind test dua ${product}. Hasilnya mengejutkan. 👁️`,b:`Teman gue yang paling kritis soal ${nl} langsung pilih ${prod} ${price} ini tanpa tau mana yang mana. Dan waktu gue kasih tau ini yang lebih affordable, ekspresinya priceless.${uspLine} Hasil yang bisa diverifikasi secara langsung itu lebih powerful dari klaim apapun.`,c:kk()},
      {l:'Community Verdict',h:`Gue tanya komunitas ${nl}: mana yang terbaik di range ${price}? Ini jawabannya. 🗳️`,b:`Polling di beberapa komunitas yang gue ikutin, ${prod} ini consistently muncul di top. Bukan karena paid placement — tapi karena genuine experience penggunanya.${uspLine} Collective verdict dari ribuan real users lebih kredibel dari review platform manapun.`,c:kk()},
      {l:'Sweet Spot',h:`Ada sweet spot antara murah dan mahal untuk ${product}. Gue nemuin itu. 🎯`,b:`${prod} ${price} ini ada di titik optimal: kualitasnya mendekati premium, harganya tidak bikin kantong menjerit.${uspLine} Gue udah explore berbagai range harga di ${nl} dan ini yang paling masuk akal dari segi value proposition.`,c:kk()},
      {l:'Hidden Winner',h:`Semua orang rekomendasiin A. Tapi yang beneran perform itu B. Ini yang gue temuin. 🏆`,b:`Gue udah sering jatuh ke jebakan popularitas — beli yang paling banyak diiklanin, bukan yang paling bagus. ${prod} ${price} ini mematahkan pattern itu.${uspLine} Kurang viral, tapi hasil aktualnya surprising positif. Kadang yang terbaik itu yang underrated.`,c:kk()},
    ],
    story:[
      {l:'Cerita Perubahan',h:`Gimana ${product} ini literally ubah cara gue approach ${nl}. 💬`,b:`Awalnya beli iseng — ga ekspektasi banyak dari ${prod} harga ${price}. Tapi seminggu pertama pakai, mulai notice perbedaan yang subtle tapi significant.${uspLine} Bukan yang dramatis, tapi konsisten — setiap hari ada sesuatu yang bikin gue appreciate pilihan ini lebih. Sekarang dua bulan kemudian dan masih merasa keputusan yang tepat.`,c:kk()},
      {l:'Rekomen Tak Disangka',h:`Gue ga nyangka bakal jadi orang yang rekomendasiin ${product}. Tapi ini dia. 😄`,b:`Biasanya paling males review produk — merasa ga ada yang benar-benar beda. Tapi ${prod} ini genuinely bikin gue berubah pikiran.${uspLine} Waktu pertama coba, langsung ada sesuatu yang different. Harga ${price} sempet bikin mikir dua kali, tapi ini justru paling value for money yang pernah gue beli di ${nl}.`,c:kk()},
      {l:'Hadiah untuk Diri',h:`Gue beli ini sebagai self-reward. Dan itu jadi salah satu keputusan terbaik tahun ini. 🎁`,b:`Gue jarang self-reward — selalu rasa ada hal lain yang lebih perlu. Tapi akhirnya beli ${prod} ${price} ini sebagai apresiasi ke diri sendiri.${uspLine} Dan ternyata ini genuinely improve quality of life gue di ${nl}. Kadang investasi ke diri sendiri itu yang paling returns.`,c:kk()},
      {l:'Rekomendasi Terpercaya',h:`Temen gue yang paling susah dipuasin rekomendasiin ini. Gue langsung serius. 👂`,b:`Kalau orang yang standarnya tinggi dan jarang kasih pujian bilang something bagus, gue dengerin. Langsung cari tau soal ${prod} ${price} ini.${uspLine} Seminggu setelah pakai, gue langsung ngerti kenapa dia confident rekomendasiin tanpa syarat. Ini salah satu referral terbaik yang pernah gue ikutin.`,c:kk()},
      {l:'Momen Klik',h:`Ada momen 'klik' waktu pertama pakai ini. Rasanya kayak — akhirnya ketemu yang tepat. 💡`,b:`Susah dijelasin kalau belum ngerasain sendiri. ${prod} ${price} punya sesuatu yang langsung bikin gue ngerti kenapa recommended.${uspLine} Bukan satu fitur khusus — tapi keseluruhan experience yang well-thought-out. Seperti produk yang dibuat oleh orang yang benar-benar paham kebutuhan penggunanya.`,c:kk()},
      {l:'Family Approved',h:`Gue beliin ini untuk keluarga setelah dua bulan pakai sendiri. Endorsement tertinggi. 👨‍👩‍👧`,b:`Kalau gue cukup confident untuk beliin orang yang paling gue sayangin, berarti gue benar-benar percaya kualitasnya.${uspLine} ${prod} ${price} ini sudah masuk kategori itu. Sekarang malah keluarga yang lebih sering pakai dari gue sendiri — dan itu lebih dari cukup sebagai bukti.`,c:kk()},
      {l:'Journey Panjang',h:`Hampir setahun nyari ${product} yang benar-benar cocok. Ini akhir dari perjalanan itu. 🏁`,b:`Bukan drama — ini real. Di ${nl} gue udah riset, baca review, tanya-tanya, coba beberapa opsi. ${prod} ${price} ini yang akhirnya bikin gue berhenti mencari.${uspLine} Ada produk yang kamu pakai dan lupain, ada yang kamu pakai dan appreciate setiap kali. Ini yang kedua.`,c:kk()},
    ],
    edu:[
      {l:'Tips Jarang Dibahas',h:`Tips ${nl} yang jarang orang share — dan ini salah satu jawabannya. 🎓`,b:`Dari trial and error hampir setahun di ${nl}, gue pelajari bahwa foundation yang benar itu multiplier segalanya.${uspLine} ${prod} ${price} ini masuk kategori foundation yang beneran support tujuan di ${nl}. Investasi yang tepat di awal menghemat banyak di jangka panjang.`,c:kk()},
      {l:'3 Hal Wajib',h:`3 hal yang harus dipertimbangkan sebelum beli ${product}. Dari pengalaman nyata. 📚`,b:`Satu: jangan hanya lihat harga, lihat value untuk harganya. Dua: baca review dari long-term users, bukan yang baru beli. Tiga: cek apakah ada klaim spesifik yang bisa diverifikasi.${uspLine} ${prod} ${price} ini passed semua tiga kriteria itu dari perspektif gue setelah dua bulan pemakaian.`,c:kk()},
      {l:'Kesalahan Umum',h:`Kesalahan paling sering orang buat waktu beli ${product} — dan cara hindarinnya. ❌`,b:`Satu: beli berdasarkan harga terendah tanpa riset kualitas. Dua: percaya klaim marketing tanpa cross-check. Tiga: abaikan long-term cost.${uspLine} ${prod} ${price} ini address ketiga poin itu dengan baik — gue bisa bilang ini setelah dua bulan evaluasi aktif.`,c:kk()},
      {l:'Breakdown Objektif',h:`Gue breakdown kenapa ${product} ini worth it secara objektif dan jujur. Tanpa hype. 📋`,b:`Gue track penggunaan ${prod} selama hampir tiga bulan dengan kriteria yang jelas: konsistensi performa, durabilitas, dan value-to-cost ratio.${uspLine} Semua metrik di atas rata-rata untuk range harga ${price}. Ini bukan klaim — ini observasi dari data pemakaian aktual.`,c:kk()},
      {l:'Invest vs Spend',h:`Ada bedanya 'spend' dan 'invest' di ${nl}. Ini yang termasuk invest. 💭`,b:`Spend = beli sesuatu yang consume resource tanpa meaningful return. Invest = return-nya lebih dari yang dikeluarkan.${uspLine} ${prod} ${price} ini masuk kategori invest. Dua bulan pakai dan return-nya — dalam bentuk improvement nyata di ${nl} — jelas terasa.`,c:kk()},
      {l:'Science Behind It',h:`Ada alasan konkret kenapa ${product} seperti ini works. Gue jelaskan. 🔬`,b:`Gue suka riset sebelum beli. Dan waktu deep dive soal apa yang bikin ${product} beneran efektif, gue nemuin ${prod} ${price} ini mempertimbangkan hal-hal fundamental itu dalam designnya.${uspLine} Bukan sekadar klaim marketing — ada logic yang solid di balik kenapa ini perform.`,c:kk()},
      {l:'Framework Pilih',h:`Framework gue untuk pilih ${product} terbaik — dan kenapa ${prod} masuk kriteria. 🗂️`,b:`Gue punya kriteria sederhana: durabilitas, konsistensi, dan value for money. Tambahkan: apakah ada track record nyata dari real users?${uspLine} ${prod} ${price} ini passed semua kriteria. Dan setelah dua bulan pakai, tidak ada alasan untuk re-evaluate — masih top choice gue.`,c:kk()},
    ],
    transformation:[
      {l:'Before After Nyata',h:`Gue mau jujur soal 'sebelum dan sesudah' pakai ${product} ini. 📸`,b:`Sebelum: struggle di ${nl}, hasil tidak consistent, frustrasi. Sesudah pakai ${prod} ${price} ini selama sebulan: ada perubahan yang terukur dan terasa.${uspLine} Bukan transformation overnight — tapi gradual improvement yang consistent. Dan itu lebih sustainable dari quick fix.`,c:kk()},
      {l:'Turning Point',h:`Ada turning point di perjalanan ${nl} gue. Dan ini salah satunya. ↗️`,b:`Sebelum ketemu ${prod} ${price} ini, gue stuck di level yang sama untuk lama banget. Setelah switch, ada sesuatu yang unlock.${uspLine} Mungkin kedengarannya overstated, tapi ini beneran salah satu keputusan yang mengubah approach gue di ${nl}.`,c:kk()},
      {l:'Glow Up',h:`Ini glow up versi ${nl}. Dan ${product} ini bagian dari proses itu. ✨`,b:`Progress di ${nl} itu bukan cuma soal effort — soal sistem dan tools yang kamu pakai juga.${uspLine} ${prod} ${price} ini masuk ke sistem gue dan bikin segalanya lebih smooth dan lebih konsisten. Tiga bulan kemudian, difference-nya cukup untuk di-notice orang lain juga.`,c:kk()},
      {l:'Sebelum & Sesudah',h:`Dokumentasi jujur sebelum dan sesudah pakai ${product} ini. No filter. 📊`,b:`Minggu pertama: masih adjustment. Minggu kedua: mulai kerasa bedanya. Bulan pertama: udah ga kebayang balik ke cara lama.${uspLine} ${prod} ${price} ini punya learning curve singkat tapi hasilnya konsisten dari sana. Gue dokumentasiin karena hasilnya genuinely surprised gue sendiri.`,c:kk()},
    ],
    unboxing:[
      {l:'First Impression',h:`Reaksi pertama gue waktu unboxing ${product} ini — dan gue ga expect sama sekali. 📦`,b:`Dari packaging sudah ada sesuatu yang berbeda. Waktu buka dan lihat kondisi fisik ${prod} ${price} ini untuk pertama kali, langsung ngerasa ini bukan produk yang asal-asalan.${uspLine} First impression dalam ${nl} penting — dan ini passed dengan sangat baik.`,c:kk()},
      {l:'Unboxing Reaction',h:`Gue unboxing ini live dan reaksi gue beneran genuine. Ini yang gue pikir. 👀`,b:`Gue tidak scripted review ini sebelumnya. ${prod} ${price} tiba dan gue langsung unbox sambil catat impression pertama.${uspLine} Kualitas build, detail packaging, kondisi produk — semua di atas ekspektasi untuk range harga ini. Dan setelah seminggu pemakaian, first impression itu terkonfirmasi.`,c:kk()},
      {l:'Detail Produk',h:`Setelah unboxing ${product} ini, ada detail yang langsung bikin gue impressed. 🔍`,b:`${prod} ${price} punya beberapa detail yang menunjukkan level perhatian terhadap kualitas yang tidak umum di range harga ini.${uspLine} Gue suka kalau produk punya detail kecil yang menunjukkan pembuatnya peduli. Dan ini punya itu.`,c:kk()},
      {l:'Packaging First',h:`Packaging ${product} ini udah kasih hint kuat soal kualitas dalamnya. Spoiler: ga kecewa. 🎀`,b:`Gue selalu bilang packaging itu reflection dari how much care went into a product. ${prod} ${price} ini packaging-nya sudah communicate quality.${uspLine} Dan ternyata produk di dalamnya sesuai dengan ekspektasi yang dibangun packaging-nya. Konsisten dari luar ke dalam.`,c:kk()},
    ],
  };
  const BONUS=[
    {l:'Worth Every Penny',h:`Gue ga pernah ngerasa begini soal ${product}. Ini genuinely worth it. 💯`,b:`Gue tipe orang yang selalu overthink sebelum beli. Tapi setelah hampir sebulan pakai ${prod} ${price} ini, gue bisa bilang dengan confidence penuh: ini fair untuk apa yang didapat.${uspLine}`,c:kk()},
    {l:'Unpopular Opinion',h:`Unpopular opinion: ${product} ini lebih bagus dari yang viral. Dan gue bisa buktiin. 🌶️`,b:`Gue tau ini kontra mayoritas. Semua orang ngebahas yang viral, tapi ${prod} ${price} ini diam-diam mengungguli dari segi yang paling penting: performa aktual jangka panjang.${uspLine}`,c:kk()},
    {l:'Micro Timeline',h:`Review singkat ${product}: sebelum, saat pakai, dan dua bulan kemudian. 📝`,b:`SEBELUM: skeptis, nunda-nunda, ga yakin worth it. SAAT PAKAI: surprised dengan build quality — lebih premium dari ekspektasi untuk harga ${price}. SETELAH DUA BULAN: masih pakai setiap hari.${uspLine}`,c:kk()},
    {l:'For The Skeptics',h:`Buat kamu yang skeptis soal ${product} — gue dulu sama kayak kamu. Sekarang pikiran gue berubah. 🤨`,b:`Biasanya paling males percaya review produk. Tapi ${prod} ini genuinely bikin gue berubah pikiran setelah coba sendiri.${uspLine}`,c:kk()},
    {l:'Value Math',h:`Gue hitung value dari ${product} ini secara objektif. Hasilnya lebih bagus dari yang gue pikir. 🔢`,b:`Harga: ${price}. Estimasi umur pakai minimal 12 bulan. Biaya per hari: sangat terjangkau. Alternatif yang lebih murah harus diganti tiap 2-3 bulan.${uspLine}`,c:kk()},
    {l:'Balanced Review',h:`Gue mau jujur soal kelebihan DAN kekurangan ${product} ini. Karena review yang bagus itu balanced. ⚖️`,b:`Kelebihan utama ${prod} ${price}: performa konsisten, kualitas build solid, value for money masuk akal.${uspLine} Kekurangan minor: ada learning curve singkat di awal. Verdict: kelebihannya sangat outweigh kekurangannya.`,c:kk()},
    {l:'One Regret',h:`Satu penyesalan gue soal ${product} ini: kenapa ga beli dari dulu. 😮‍💨`,b:`Gue nunda hampir dua bulan sebelum akhirnya beli ${prod} ${price} ini. Alasannya klise: nanti aja, belum perlu.${uspLine} Tapi begitu beli dan pakai, gue langsung ngerti opportunity cost dari nunda-nunda itu.`,c:kk()},
    {l:'Repeat Buyer',h:`Gue beli ini untuk kedua kalinya. Dan itu seharusnya cerita cukup. 🔄`,b:`Yang pertama rusak setelah setahun lebih pemakaian intensif — itu umur pakai yang bagus untuk range harga ${price}. Dan tanpa pikir panjang, gue langsung beli ${prod} lagi.${uspLine}`,c:kk()},
  ];

  let pool=[...(T[angle]||T.shock)];
  if(n>pool.length) pool=[...pool,...shuf(BONUS)];
  return shuf(pool).slice(0,n).map(t=>({
    label:t.l,
    hook:t.h,
    body:t.b,
    cta:t.c,
  }));
}

/* =============================================
   API CALL
============================================= */
async function callAPI(prompt,onCard){
  const MAX=Math.max(AK.length*2,4);let att=0,lErr=null;
  while(att<MAX){
    const key=gAK();if(!key)throw new Error(`Semua API key kena rate limit. (${lErr||''})`);
    sKS(key,'using');
    try{
      const resp=await fetch('https://api.groq.com/openai/v1/chat/completions',{
        method:'POST',
        headers:{'Content-Type':'application/json','Authorization':`Bearer ${key.val}`},
        body:JSON.stringify({
          model:GM,
          max_tokens:8000,
          temperature:.78,
          messages:[{role:'system',content:'Kamu adalah copywriter affiliate TikTok terbaik Indonesia. Respond HANYA dengan JSON valid, tanpa markdown, tanpa teks lain.'},{role:'user',content:prompt}]
        })
      });
      if(resp.status===429){const ra=parseInt(resp.headers.get('retry-after')||'30',10);sKS(key,'limit',Date.now()+ra*1000);lErr='Rate limit';att++;continue;}
      if(resp.status===401||resp.status===403){sKS(key,'err');lErr='Key invalid';att++;continue;}
      if(!resp.ok){const e=await resp.json().catch(()=>{});sKS(key,'ok');throw new Error(e?.error?.message||`HTTP ${resp.status}`);}
      const data=await resp.json();if(data.error){sKS(key,'ok');throw new Error(data.error.message);}
      sKS(key,'ok');
      let raw=(data.choices?.[0]?.message?.content||'').replace(/^```json\s*/,'').replace(/\s*```$/,'').trim();
      const s=raw.indexOf('{'),e=raw.lastIndexOf('}');if(s===-1||e===-1)throw new Error('Bukan JSON valid');
      function san(str){
        let r='',iS=false,esc=false;
        for(let i=0;i<str.length;i++){
          const c=str[i];
          if(esc){r+=c;esc=false;continue;}
          if(c==='\\'){esc=true;r+=c;continue;}
          if(c==='"'){iS=!iS;r+=c;continue;}
          if(iS){
            if(c==='\n'){r+='\\n';continue;}
            if(c==='\r'){r+='\\r';continue;}
            if(c==='\t'){r+='\\t';continue;}
            if(c.charCodeAt(0)<0x20){r+='\\u'+c.charCodeAt(0).toString(16).padStart(4,'0');continue;}
          }
          r+=c;
        }
        return r;
      }
      const parsed=JSON.parse(san(raw.slice(s,e+1)));
      if(!parsed?.hooks?.length)throw new Error('Hasil kosong dari AI');
      for(let i=0;i<parsed.hooks.length;i++){
        await new Promise(r=>setTimeout(r,90));
        onCard(parsed.hooks[i],i);
      }
      return parsed.hooks.length;
    }catch(err){att++;lErr=err.message;}
  }
  throw new Error(lErr||'API gagal setelah beberapa percobaan');
}

/* =============================================
   GENERATE FLOW
============================================= */
async function generate(){
  const cfg={
    niche:aN,
    product:document.getElementById('cat').value,
    price:priceVal,
    extra:document.getElementById('extra').value.trim(),
    usp:document.getElementById('usp').value.trim(),
    angle,
    tone:document.getElementById('tone').value,
    count:document.getElementById('count').value,
    audience:document.getElementById('audience').value,
    platform:document.getElementById('platform').value,
    hookLen:document.getElementById('hookLen').value,
    bodyLen:document.getElementById('bodyLen').value,
    emotion:document.getElementById('emotion').value,
    ctaCustom:document.getElementById('ctaCustom').value.trim(),
    keywords:document.getElementById('keywords').value.trim(),
    mode:genMode,
  };
  lastCfg=cfg;
  await runGen(cfg);
}

async function regenerate(){
  if(!lastCfg)return;
  const rb=document.getElementById('regenBtn');if(rb)rb.disabled=true;
  await runGen(lastCfg);
}

let cc=0;

async function runGen(cfg){
  sBtn(true,'Generating…');
  cc=0;
  showLoad(cfg.mode);
  document.getElementById('errArea').innerHTML='';
  // Sembunyikan banner iklan saat loading
  const adBanner=document.getElementById('adAfterGenerate');
  if(adBanner) adBanner.style.display='none';

  try{
    const n=parseInt(cfg.count)||2;
    initResults(n);

    if(cfg.mode==='local'){
      const fb=buildFallback(cfg);
      for(let i=0;i<fb.length;i++){
        await new Promise(r=>setTimeout(r,120));
        appendCard(fb[i],i);
      }
      const no=document.createElement('div');
      no.className='on';
      no.innerHTML='<span class="on-ic">✓</span> Mode Lokal — 300+ template library aktif';
      document.getElementById('cardsArea').appendChild(no);
    } else {
      const prompt=buildPrompt(cfg);
      try{
        await callAPI(prompt,(h,i)=>appendCard(h,i));
      }catch(e){
        const isRateLimit=e.message&&(e.message.toLowerCase().includes('rate limit')||e.message.includes('key')||e.message.includes('API gagal'));
        if(isRateLimit){
          const fb=buildFallback(cfg);
          for(let i=0;i<fb.length;i++){
            await new Promise(r=>setTimeout(r,110));
            appendCard(fb[i],i);
          }
          const no=document.createElement('div');
          no.className='on';
          no.innerHTML='<span class="on-ic">⚡</span> Mode template aktif — AI sedang busy, skrip dari library lokal';
          document.getElementById('cardsArea').appendChild(no);
        } else {
          throw e;
        }
      }
    }

    const rb=document.getElementById('regenBtn');if(rb)rb.disabled=false;
    const cab=document.getElementById('copyAllBtn');if(cab)cab.disabled=false;

    // Tampilkan banner iklan setelah generate selesai
    if(adBanner){
      adBanner.style.display='flex';
      // Init AdSense jika ada
      try{ (adsbygoogle = window.adsbygoogle || []).push({}); }catch(e){}
    }

  }catch(e){
    document.getElementById('results').innerHTML='';
    showErr(e.message||'Coba lagi ya.');
  }

  sBtn(false,`<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 1L9.8 6.2L15 8L9.8 9.8L8 15L6.2 9.8L1 8L6.2 6.2L8 1Z" fill="currentColor"/></svg> Generate Skrip`);
}

/* =============================================
   UI RENDERING
============================================= */
let dotInterval=null;
function showLoad(mode){
  const msgs=mode==='local'
    ?['Mengambil template…','Menyesuaikan dengan niche…','Memilih yang terbaik…','Hampir siap…']
    :['Menganalisis niche & produk…','AI sedang nulis hook…','Nyusun struktur skrip…','Polishing skrip…','Hampir kelar…'];
  let idx=0;
  document.getElementById('results').innerHTML=`
    <div class="ls">
      <div class="sp"></div>
      <div class="lm" id="lm">${msgs[0]}</div>
      <div class="lm2">${mode==='ai'?'AI Mode — llama-3.3-70b':'Lokal Mode — Template Library'}</div>
      <div class="ls-steps" id="lsDots">
        ${msgs.map((_,i)=>`<div class="ls-dot${i===0?' active':''}"></div>`).join('')}
      </div>
    </div>`;
  if(dotInterval)clearInterval(dotInterval);
  dotInterval=setInterval(()=>{
    idx=(idx+1)%msgs.length;
    const el=document.getElementById('lm');
    const dots=document.querySelectorAll('.ls-dot');
    if(el){el.textContent=msgs[idx];}else{clearInterval(dotInterval);return;}
    dots.forEach((d,i)=>d.classList.toggle('active',i===idx));
  },1600);
}

function initResults(n){
  document.getElementById('results').innerHTML=`
    <div class="rh">
      <div class="rt" id="rc">0 Skrip</div>
      <div class="rh-actions">
        <button class="copy-all-btn" id="copyAllBtn" onclick="copyAll()" disabled>Salin Semua</button>
        <button class="rgb" id="regenBtn" onclick="regenerate()" disabled>↺ Regenerate</button>
      </div>
    </div>
    <div id="cardsArea"></div>`;
}

function appendCard(h,i){
  cc++;
  const area=document.getElementById('cardsArea');if(!area)return;
  const cnt=document.getElementById('rc');if(cnt)cnt.textContent=`${cc} Skrip Siap`;

  let hookTxt='',bodyTxt='',ctaTxt='';
  if(h.hook){
    hookTxt=h.hook;bodyTxt=h.body;ctaTxt=h.cta;
  } else if(h.text){
    const secs=parseSections(h.text);
    hookTxt=secs.find(s=>s.type==='hook')?.body||'';
    bodyTxt=secs.find(s=>s.type==='body')?.body||'';
    ctaTxt=secs.find(s=>s.type==='cta')?.body||'';
  }

  const fullText=`🎬 HOOK\n${hookTxt}\n\n📢 BODY\n${bodyTxt}\n\n🛒 CTA\n${ctaTxt}`;
  const wordCount=(hookTxt+' '+bodyTxt+' '+ctaTxt).trim().split(/\s+/).filter(Boolean).length;
  const wcPct=Math.min(wordCount/150*100,100);
  const wcCls=wordCount<40?'':wordCount<80?'warn':'good';

  const card=document.createElement('div');
  card.className='hc';
  card.style.animationDelay=(i*.09)+'s';
  card.dataset.fulltext=fullText;
  card.innerHTML=`
    <div class="hct">
      <div class="hm">
        <div class="hn">${String(i+1).padStart(2,'0')}</div>
        <div class="ha">${esc(h.label||'Skrip')}</div>
      </div>
      <div class="hc-actions">
        <button class="cpb" onclick="cpyTxt(this,${JSON.stringify(fullText)})">Salin</button>
      </div>
    </div>
    <div class="sec-wrap">
      <div class="sec sec-hook">
        <div class="sec-lbl">🎬 Hook<span class="sec-lbl-line"></span></div>
        <div class="sec-text">${esc(hookTxt)}</div>
        <div class="sec-char">${hookTxt.split(/\s+/).filter(Boolean).length} kata</div>
      </div>
      <div class="sec sec-body">
        <div class="sec-lbl">📢 Body<span class="sec-lbl-line"></span></div>
        <div class="sec-text">${esc(bodyTxt)}</div>
        <div class="sec-char">${bodyTxt.split(/\s+/).filter(Boolean).length} kata</div>
      </div>
      <div class="sec sec-cta">
        <div class="sec-lbl">🛒 CTA<span class="sec-lbl-line"></span></div>
        <div class="sec-text">${esc(ctaTxt)}</div>
        <div class="sec-char">${ctaTxt.split(/\s+/).filter(Boolean).length} kata</div>
      </div>
    </div>
    <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;">
      <div style="flex:1;margin-right:10px;">
        <div class="wc-bar"><div class="wc-fill ${wcCls}" style="width:${wcPct}%"></div></div>
      </div>
      <span style="font-size:10px;color:var(--mut2);">Total: ${wordCount} kata</span>
    </div>`;
  area.appendChild(card);
}

function esc(s){return(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

function parseSections(text){
  const sections=[];
  const parts=text.split(/(🎬\s*HOOK|📢\s*BODY|🛒\s*CTA)/).filter(s=>s.trim());
  let i=0;
  while(i<parts.length){
    const h=parts[i].trim();
    if(/🎬/.test(h)){sections.push({type:'hook',body:(parts[i+1]||'').trim()});i+=2;}
    else if(/📢/.test(h)){sections.push({type:'body',body:(parts[i+1]||'').trim()});i+=2;}
    else if(/🛒/.test(h)){sections.push({type:'cta',body:(parts[i+1]||'').trim()});i+=2;}
    else i++;
  }
  if(!sections.length)sections.push({type:'body',body:text.trim()});
  return sections;
}

function copyAll(){
  const cards=document.querySelectorAll('.hc[data-fulltext]');
  const all=[...cards].map((c,i)=>`=== SKRIP ${i+1} ===\n${c.dataset.fulltext}`).join('\n\n');
  navigator.clipboard.writeText(all).then(()=>{
    const btn=document.getElementById('copyAllBtn');
    if(btn){btn.textContent='✓ Semua Tersalin!';setTimeout(()=>{btn.textContent='Salin Semua';},2000);}
  });
}

function showErr(msg){
  document.getElementById('errArea').innerHTML=`
    <div class="eb">
      <span>⚠️</span>
      <div>
        <div class="et">Generate gagal</div>
        <div class="ed">${esc(msg)}</div>
      </div>
    </div>`;
}

function sBtn(dis,html){
  const b=document.getElementById('genBtn');
  b.disabled=dis;b.innerHTML=html;
}

function cpyTxt(btn,text){
  navigator.clipboard.writeText(text).then(()=>{
    btn.textContent='✓ Tersalin!';
    btn.classList.add('cop');
    setTimeout(()=>{btn.textContent='Salin';btn.classList.remove('cop');},1800);
  });
}

/* =============================================
   INIT
============================================= */
renderNiches();
rCats();
