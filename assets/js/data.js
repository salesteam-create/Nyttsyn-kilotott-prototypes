/* NyttSyn prototype – demo catalogue (prices in NOK). Image slots: assets/media/pNN-a.jpg / -b.jpg */
window.NS = window.NS || {};
const M = 'assets/media/';
const C = 'assets/clinic/';
NS.media = M; NS.clinic = C;

NS.colors = {
  'Sort':'#16181a','Skilpadde':'#7a4a26','Krystall':'#e9ecef','Gull':'#c9a463','Sølv':'#c7c9cc',
  'Havana':'#5b3a24','Oliven':'#6f7452','Honning':'#c78a3d','Rosé':'#e3b7a8','Grå':'#8a8f94','Brun':'#6b4b36','Grønn':'#3f5e48'
};

/* type: optical | sun   ·   rx: can be fitted with prescription lenses */
NS.products = [
  {id:'lysefjord', name:'Lysefjord', vendor:'NyttSyn Studio', type:'optical', shape:'Rund', material:'Acetat', colors:['Havana','Skilpadde','Honning'], price:2490, badge:'new', feat:['Håndlaget acetat','Femløps hengsler','Passer styrkeglass'], size:'49-21-145', weight:'24 g', face:['Kantet','Hjerteformet'], rating:4.9, reviews:38},
  {id:'byhaug', name:'Byhaug', vendor:'Atelier Nord', type:'optical', shape:'Rund', material:'Acetat', colors:['Sort','Grå'], price:1990, feat:['Slank acetat','Lett og fleksibel','Passer progressive'], size:'48-21-145', weight:'18 g', face:['Kantet','Oval'], rating:4.8, reviews:17},
  {id:'eiganes', name:'Eiganes', vendor:'Atelier Nord', type:'optical', shape:'Geometrisk', material:'Acetat', colors:['Krystall','Grå','Sort'], price:2190, badge:'new', feat:['Transparent acetat','Geometrisk form','Passer styrkeglass'], size:'50-20-145', weight:'22 g', face:['Kantet','Hjerteformet'], rating:4.8, reviews:19},
  {id:'kjerag', name:'Kjerag', vendor:'Atelier Nord', type:'optical', shape:'Rund', material:'Titan', colors:['Sort','Gull'], price:3490, feat:['Titan og acetat','Kun 12 gram','Justerbare nesepads'], size:'47-22-140', weight:'12 g', face:['Kantet','Oval'], rating:5.0, reviews:21},
  {id:'hillevag', name:'Hillevåg', vendor:'NyttSyn Studio', type:'optical', shape:'Geometrisk', material:'Titan', colors:['Rosé','Gull'], price:2990, feat:['Tynn titanramme','Hypoallergen','Passer progressive'], size:'51-19-140', weight:'10 g', face:['Kantet','Hjerteformet','Oval'], rating:4.9, reviews:23},
  {id:'storhaug', name:'Storhaug', vendor:'Atelier Nord', type:'optical', shape:'Oval', material:'Metall', colors:['Sort','Sølv'], price:2290, feat:['Tynn metallramme','Diskret','Fleksibel'], size:'50-20-145', weight:'13 g', face:['Rund','Kantet'], rating:4.9, reviews:26},
  {id:'vagen', name:'Vågen', vendor:'NyttSyn Studio', type:'optical', shape:'Kvadratisk', material:'Acetat', colors:['Sort','Grå'], price:2190, feat:['Italiensk acetat','Gradient-farge','Passer styrkeglass'], size:'52-19-145', weight:'25 g', face:['Rund','Oval'], rating:4.6, reviews:44},
  {id:'tungenes', name:'Tungenes', vendor:'Atelier Nord', type:'optical', shape:'Rektangulær', material:'Acetat', colors:['Sort','Havana'], price:2390, feat:['Mønstrede stenger','Robust','Passer progressive'], size:'54-18-145', weight:'27 g', face:['Rund','Oval'], rating:4.7, reviews:12},
  {id:'madla', name:'Madla', vendor:'NyttSyn Studio', type:'sun', shape:'Kvadratisk', material:'Acetat', colors:['Sort','Grønn'], price:1990, feat:['UV400','Grønne G-15 glass','Kan fås med styrke'], size:'54-19-145', weight:'30 g', face:['Rund','Oval'], rating:4.6, reviews:41},
  {id:'preikestolen', name:'Preikestolen', vendor:'NyttSyn Studio', type:'sun', shape:'Kvadratisk', material:'Acetat', colors:['Skilpadde','Havana','Sort'], price:2790, compare:3290, badge:'sale', feat:['UV400','Polariserte glass','Kan fås med styrke'], size:'52-20-145', weight:'31 g', face:['Rund','Oval'], rating:4.8, reviews:52},
  {id:'sola', name:'Sola', vendor:'NyttSyn Studio', type:'sun', shape:'Pilot', material:'Metall', colors:['Rosé','Gull','Sølv'], price:2190, feat:['UV400','Tonede glass','Lett metall'], size:'58-14-140', weight:'22 g', face:['Kantet','Hjerteformet','Oval'], rating:4.7, reviews:64},
  {id:'ulsnes', name:'Ulsnes', vendor:'Atelier Nord', type:'sun', shape:'Oversized', material:'Metall', colors:['Rosé','Sort'], price:2590, badge:'new', feat:['UV400','Gradient-glass','Butterfly-form'], size:'56-17-145', weight:'24 g', face:['Kantet','Oval'], rating:4.9, reviews:29},
  {id:'hafrsfjord', name:'Hafrsfjord', vendor:'NyttSyn Studio', type:'sun', shape:'Rund', material:'Metall', colors:['Gull','Honning'], price:2390, compare:2790, badge:'sale', feat:['UV400','Gradient-glass','Rustfritt stål'], size:'50-21-145', weight:'19 g', face:['Kantet','Oval'], rating:4.8, reviews:33},
  {id:'revtangen', name:'Revtangen', vendor:'Atelier Nord', type:'sun', shape:'Kvadratisk', material:'Metall', colors:['Gull','Rosé'], price:2890, feat:['UV400','Fersken-tonede glass','Oversized'], size:'55-18-145', weight:'21 g', face:['Rund','Oval','Hjerteformet'], rating:5.0, reviews:15}
];
NS.products.forEach((p,i)=>{
  const n=String(i+1).padStart(2,'0');
  p.img=[M+`p${n}-a.jpg`,M+`p${n}-b.jpg`];
  p.rx=true;
  p.desc = p.type==='sun'
    ? `${p.name} er en solbrille i ${p.material.toLowerCase()} med full UV400-beskyttelse. Kan leveres med dine egne styrkeglass, tilpasset av våre optikere i Stavanger.`
    : `${p.name} er en ${p.shape.toLowerCase()} innfatning i ${p.material.toLowerCase()}, laget for å brukes hele dagen. Vi tilpasser glassene etter din synsundersøkelse, og justerer innfatningen gratis i butikken.`;
});
NS.byId = id => NS.products.find(p=>p.id===id);

NS.lensOptions = {
  optical:[
    {id:'frame', name:'Kun innfatning', desc:'Uten glass. Ta med egne glass, eller sett inn senere.', price:0},
    {id:'single', name:'Enkeltstyrke', desc:'For avstand eller lesing. Tynne, antirefleks-behandlede glass.', price:990},
    {id:'progressive', name:'Progressive glass', desc:'Se skarpt på alle avstander. Individuelt tilpasset.', price:2990},
    {id:'office', name:'Data- og kontorglass', desc:'Avlaster øynene ved skjermarbeid. Med blålysfilter.', price:1690}
  ],
  sun:[
    {id:'plano', name:'Standard solglass', desc:'Uten styrke. UV400 og fabrikkens originale glass.', price:0},
    {id:'sunrx', name:'Solglass med styrke', desc:'Dine styrkeglass, tonet etter ønske. UV400.', price:1490},
    {id:'polrx', name:'Polariserte glass med styrke', desc:'Fjerner gjenskinn fra vann, vei og snø.', price:2290}
  ]
};

NS.services = [
  {name:'Synsundersøkelse', desc:'Grundig undersøkelse av syn og øyehelse. Vi tar oss god tid.', img:C+'exam-phoropter.jpg', price:'fra 890 kr', href:'#klinikk'},
  {name:'Nevrooptometri', desc:'For hodepine, lesevansker og plager etter hjernerystelse.', img:C+'exam-slitlamp.jpg', price:'2 000 kr', href:'#klinikk'},
  {name:'Kontaktlinser', desc:'Tilpasning av myke, sklerale og nattlinser.', img:C+'scleral-lens.jpg', price:'fra 690 kr', href:'#klinikk'},
  {name:'Barn og myopikontroll', desc:'Bremser utviklingen av nærsynthet hos barn.', img:C+'myopia-glasses.jpg', price:'fra 890 kr', href:'#klinikk'},
  {name:'Tørre øyne', desc:'Helhetlig utredning og behandling av tørre øyne.', img:C+'dry-eye.jpg', price:'fra 990 kr', href:'#klinikk'},
  {name:'Synsterapi', desc:'Trening som lærer øynene og hjernen å samarbeide.', img:C+'reading-glasses.jpg', price:'Etter plan', href:'#klinikk'}
];

NS.booking = 'https://icoptical-webbooking.prooptics.no/?clinic=37';
NS.kr = n => n.toLocaleString('nb-NO').replace(/ /g,' ') + ' kr';
