/* NyttSyn prototype – demo catalogue (prices in NOK). Image slots: assets/media/pNN-a.jpg / -b.jpg */
window.NS = window.NS || {};
const M = 'assets/media/';
const C = 'assets/clinic/';
NS.media = M; NS.clinic = C;

NS.colors = {
  'Black':'#16181a','Tortoise':'#7a4a26','Crystal':'#e9ecef','Gold':'#c9a463','Silver':'#c7c9cc',
  'Havana':'#5b3a24','Olive':'#6f7452','Honey':'#c78a3d','Rose':'#e3b7a8','Grey':'#8a8f94','Brown':'#6b4b36','Green':'#3f5e48'
};

NS.products = [
  {id:'lysefjord', name:'Lysefjord', vendor:'NyttSyn Studio', type:'optical', shape:'Round', material:'Acetate', colors:['Black','Silver'], price:2490, badge:'new', feat:['Handmade acetate','Rx ready'], size:'49-21-145', weight:'24 g', face:['Square','Heart'], rating:4.9, reviews:38},
  {id:'byhaug', name:'Byhaug', vendor:'Atelier Nord', type:'optical', shape:'Rectangle', material:'Acetate', colors:['Grey','Black'], price:1990, feat:['Slim acetate','Progressive ready'], size:'48-21-145', weight:'18 g', face:['Square','Oval'], rating:4.8, reviews:17},
  {id:'eiganes', name:'Eiganes', vendor:'Atelier Nord', type:'optical', shape:'Square', material:'Acetate', colors:['Black','Grey'], price:2190, badge:'new', feat:['Clear acetate','Rx ready'], size:'50-20-145', weight:'22 g', face:['Square','Heart'], rating:4.8, reviews:19},
  {id:'kjerag', name:'Kjerag', vendor:'Atelier Nord', type:'optical', shape:'Round', material:'Titanium', colors:['Black','Gold'], price:3490, feat:['Titanium','12 grams'], size:'47-22-140', weight:'12 g', face:['Square','Oval'], rating:5.0, reviews:21},
  {id:'hillevag', name:'Hillevåg', vendor:'NyttSyn Studio', type:'optical', shape:'Round', material:'Titanium', colors:['Black','Gold'], price:2990, feat:['Thin titanium','Hypoallergenic'], size:'51-19-140', weight:'10 g', face:['Square','Heart','Oval'], rating:4.9, reviews:23},
  {id:'storhaug', name:'Storhaug', vendor:'Atelier Nord', type:'optical', shape:'Round', material:'Metal', colors:['Black','Silver'], price:2290, feat:['Thin metal','Flexible'], size:'50-20-145', weight:'13 g', face:['Round','Square'], rating:4.9, reviews:26},
  {id:'vagen', name:'Vågen', vendor:'NyttSyn Studio', type:'optical', shape:'Square', material:'Acetate', colors:['Black','Grey'], price:2190, feat:['Italian acetate','Rx ready'], size:'52-19-145', weight:'25 g', face:['Round','Oval'], rating:4.6, reviews:44},
  {id:'tungenes', name:'Tungenes', vendor:'Atelier Nord', type:'sun', shape:'Round', material:'Acetate', colors:['Havana','Black'], price:2390, feat:['UV400','Polarised'], size:'54-18-145', weight:'27 g', face:['Round','Oval'], rating:4.7, reviews:12},
  {id:'madla', name:'Madla', vendor:'NyttSyn Studio', type:'sun', shape:'Square', material:'Acetate', colors:['Green','Black'], price:1990, feat:['UV400','G-15 lenses'], size:'54-19-145', weight:'30 g', face:['Round','Oval'], rating:4.6, reviews:41},
  {id:'preikestolen', name:'Preikestolen', vendor:'NyttSyn Studio', type:'sun', shape:'Square', material:'Acetate', colors:['Tortoise','Havana','Black'], price:2790, compare:3290, badge:'sale', feat:['UV400','Polarised'], size:'52-20-145', weight:'31 g', face:['Round','Oval'], rating:4.8, reviews:52},
  {id:'sola', name:'Sola', vendor:'NyttSyn Studio', type:'sun', shape:'Round', material:'Metal', colors:['Gold','Rose'], price:2190, feat:['UV400','G-15 lenses'], size:'58-14-140', weight:'22 g', face:['Square','Heart','Oval'], rating:4.7, reviews:64},
  {id:'ulsnes', name:'Ulsnes', vendor:'Atelier Nord', type:'sun', shape:'Square', material:'Acetate', colors:['Honey','Tortoise'], price:2590, badge:'new', feat:['UV400','Gradient lenses'], size:'56-17-145', weight:'24 g', face:['Square','Oval'], rating:4.9, reviews:29},
  {id:'hafrsfjord', name:'Hafrsfjord', vendor:'NyttSyn Studio', type:'sun', shape:'Round', material:'Metal', colors:['Silver','Gold'], price:2390, compare:2790, badge:'sale', feat:['UV400','Gradient lenses'], size:'50-21-145', weight:'19 g', face:['Square','Oval'], rating:4.8, reviews:33},
  {id:'revtangen', name:'Revtangen', vendor:'Atelier Nord', type:'sun', shape:'Browline', material:'Acetate', colors:['Black','Tortoise'], price:2890, feat:['UV400','Gradient lenses'], size:'55-18-145', weight:'21 g', face:['Round','Oval','Heart'], rating:5.0, reviews:15}
];
/* eye care products (images: assets/media/care-NN.jpg) */
const CARE = [
  {id:'clear-spray', name:'Clear Lens Spray', desc:'Streak-free cleaning spray for all lens coatings. 30 ml.', price:149, feat:['All coatings','30 ml'], badge:'new'},
  {id:'micro-cloth', name:'Microfibre Cloth', desc:'Ultra-soft cloth that lifts smudges without scratching.', price:99, feat:['Washable','Scratch-free']},
  {id:'hard-case', name:'Signature Case', desc:'Slim hard case that protects your frames on the go.', price:299, feat:['Hard shell','Fits most frames']},
  {id:'hydra-drops', name:'Hydra Eye Drops', desc:'Preservative-free drops for tired, dry eyes. 10 ml.', price:189, feat:['Preservative-free','10 ml']},
  {id:'lens-solution', name:'Contact Lens Solution', desc:'All-in-one solution to clean, rinse and store soft lenses.', price:179, feat:['All-in-one','360 ml']},
  {id:'warm-mask', name:'Warm Eye Mask', desc:'Reusable warm compress that soothes dry eyes.', price:349, feat:['Reusable','Dry eye relief']}
];
CARE.forEach((c,i)=>NS.products.push(Object.assign({vendor:'NyttSyn Care', type:'care', colors:[], rating:4.8, reviews:12+i*7, img:[M+`care-${String(i+1).padStart(2,'0')}.jpg?v=1`]}, c)));
NS.products.forEach((p,i)=>{
  if (p.type === 'care') { p.img = [p.img[0], p.img[0]]; return; }
  const n=String(i+1).padStart(2,'0');
  p.img=[M+`p${n}-a.jpg?v=3`,M+`p${n}-b.jpg?v=3`];
  p.desc = p.type==='sun'
    ? `${p.material} sunglasses with UV400. Available with your prescription.`
    : `A ${p.shape.toLowerCase()} ${p.material.toLowerCase()} frame. Lenses fitted to your prescription, adjustments free in store.`;
});
NS.byId = id => NS.products.find(p=>p.id===id);

NS.lensOptions = {
  care:[{id:'plano', name:'Standard', desc:'', price:0}],
  optical:[
    {id:'frame', name:'Frame only', desc:'No lenses.', price:0},
    {id:'single', name:'Single vision', desc:'Distance or reading.', price:990},
    {id:'progressive', name:'Progressive', desc:'Sharp at every distance.', price:2990},
    {id:'office', name:'Screen & office', desc:'With blue light filter.', price:1690}
  ],
  sun:[
    {id:'plano', name:'Standard lenses', desc:'No prescription.', price:0},
    {id:'sunrx', name:'Prescription tint', desc:'Your prescription, tinted.', price:1490},
    {id:'polrx', name:'Prescription polarised', desc:'Cuts glare from water and snow.', price:2290}
  ]
};

NS.services = [
  {name:'Eye exam', img:C+'exam-phoropter.jpg'},
  {name:'Neuro-optometry', img:C+'exam-slitlamp.jpg'},
  {name:'Contact lenses', img:C+'scleral-lens.jpg'},
  {name:'Children & myopia', img:C+'myopia-glasses.jpg'},
  {name:'Dry eyes', img:C+'dry-eye.jpg'},
  {name:'Vision therapy', img:C+'reading-glasses.jpg'}
];

NS.booking = 'https://icoptical-webbooking.prooptics.no/?clinic=37';
NS.kr = n => n.toLocaleString('en-US') + ' kr';
