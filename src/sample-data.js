// Invented examples only. Never put real entries in this file.
const SAMPLE={tasks:[{title:'Water the plants',date:myt(),cat:'Personal',pri:'Low',color:'Sage'},{title:'Draft team update',date:myt(),cat:'Work',pri:'High',color:'Pink'}],
boards:[{title:'Calm home',cat:'Lifestyle',desc:'Ideas for a tidy, warm space'}],goals:[{title:'Read 12 books',date:'2027-12-31',status:'In progress'}],
lines:[{title:'Sample salary',month:'2027-01',sec:'Income',amt:'3000'},{title:'Groceries',month:'2027-01',sec:'Variable expenses',amt:'400'}],
accounts:[{title:'Sample account',start:'1000'}],tx:[{title:'Market shop',date:'2027-01-05',dir:'Out',sec:'Variable expenses',amt:'85'}],
projects:[{title:'Recipe finder',cat:'Web Development',status:'Active',desc:'A practice app'}],
wish:[{title:'Desk lamp',price:'90',month:'2027-01',pri:'Medium'}],jobs:[{title:'Junior Designer, Example Co',status:'Applied',date:'2027-01-08'}],
countries:[{title:'New Zealand',cities:'Wellington',from:'2027-09-10',to:'2027-09-17',status:'Dreaming',target:'6000',saved:'500'}],
links:[{title:'GitHub',url:'https://github.com'}],kq:[{title:'Why leaves change colour',desc:'Chlorophyll breaks down in autumn.',cat:'Environment & Nature',date:'2027-01-03'}]};
document.addEventListener('click',e=>{if(e.target.id!='sample')return;if(!db||ready.size<Object.keys(D).length)return say('Still loading.');
for(const[k,a]of Object.entries(SAMPLE))a.forEach((v,i)=>{const id='sample-'+k+i;if(!D[k][id])put(k,id,v)});say('Sample data loaded.')});
