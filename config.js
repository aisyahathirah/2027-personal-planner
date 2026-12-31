const $=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const myt=(n=0)=>new Date(Date.now()+288e5+n*864e5).toISOString().slice(0,10);
const M='January February March April May June July August September October November December'.split(' ');
const PR='Subuh Zohor Asar Maghrib Isyak Tahajjud'.split(' ');
const SEC='Income,Fixed expenses,Variable expenses,Savings,Investments,Emergency fund,Personal spending';
const COL={Cream:'var(--beige)',Pink:'var(--pink)',Sage:'var(--sage)',Ivory:'var(--card)'};
const PAGES=[['daily','Daily Notes','📝','Daily to-do list','pink'],['vision','Vision 2027','🌷','Boards and goals','beige'],['deen','Deen & Ibadah','🌙','Prayers and Quran','sage'],['money','Money Matters','👛','Budget and accounts','beige'],['projects','My Projects','💻','Build and learn','pink'],['wellness','Glow & Wellness','🌿','Meals, skin, rest','sage'],['wishlist','Wishlist','🎀','Shop with intention','pink'],['career','Career Journey','💼','Applications and skills','beige'],['travel','Travel Diaries','✈️','Places and memories','sage'],['reflect','Monthly Reflections','📖','Look back gently','pink'],['links','Daily Apps','🔗','Open what you use every day','sage'],['library','Knowledge Library','','Read, watch, learn and reflect','beige']];
const PCAT='Web Development,Data Analysis,Design,Language Learning';
const VCAT='Career & Education,Financial Goals,Travel & Adventure,Health & Fitness,Personal Growth,Spiritual Growth,Lifestyle';
const STAT='To Do,In Progress,Completed',MO=M.map((m,i)=>`2027-${String(i+1).padStart(2,'0')}:${m} 2027`).join();
// field: name|Label|type|options
const F={
tasks:'title|Task;date|Date|d;cat|Category|s|Work,University,Personal,Health,Finance,Others;pri|Priority|s|High,Medium,Low;color|Note colour|s|Cream,Pink,Sage,Ivory;done|Completed|c',
boards:'title|Board name;cat|Category|s|'+VCAT+';desc|Description|a',
pins:'title|Caption;img|Upload image|i;url|Image or page link|u;text|Text or quote|a',
goals:'title|Goal;desc|Description|a;date|Target date|d;miles|Milestones|a;status|Progress|s|Not started,In progress,Achieved',
lines:'title|Item;month|Month|s|'+MO+';sec|Section|s|'+SEC+';amt|Planned (RM)|n',
accounts:'title|Account or platform name;start|Starting balance (RM)|n',
tx:'title|Description;date|Date|d;dir|Type|s|Out,In;sec|Category|s|'+SEC+';amt|Amount (RM)|n;acc|Payment account|r|accounts',
projects:'title|Project title;cat|Category|s|'+PCAT+';desc|Description|a;obj|Objectives|a;start|Start date|d;end|Target date|d;tech|Technologies and tools;skills|Skills to develop;status|Status|s|Planning,Active,Paused,Completed;repo|GitHub repository URL|u;notes|Notes|a',
ptasks:'title|Task;status|Column|s|'+STAT,miles:'title|Milestone;date|Date|d;done|Reached|c',
meals:'title|Food;date|Date|d;meal|Meal|s|Breakfast,Lunch,Dinner,Snack',
foods:'title|Food;list|List|s|Eat more often,Reduce or avoid',grocery:'title|Grocery item;done|Bought|c',
steps:'title|Step;group|Routine|s|Morning skincare,Night skincare,Self-care',
products:'title|Product;notes|Notes|a',
wish:'title|Product name;img|Picture|i;url|Product link|u;price|Price (RM)|n;month|Target month|s|'+MO+';pri|Priority|s|High,Medium,Low;done|Purchased|c;paid|Actual price (RM)|n',
jobs:'title|Company and role;date|Date applied|d;status|Status|s|Saved,Applied,Interview,Offer,Rejected;url|Job link|u;notes|Notes|a',
skills:'title|Skill or certificate;status|Status|s|To learn,Learning,Achieved;notes|Notes|a',
countries:'title|Country name;flag|Flag emoji;img|Destination picture|i;cities|Cities to visit;from|Start date|d;to|End date|d;status|Status|s|Dreaming,Planning,Booked,Visited;flight|Flights (RM)|n;stay|Accommodation (RM)|n;food|Food (RM)|n;move|Transport (RM)|n;act|Activities (RM)|n;shop|Shopping (RM)|n;sos|Emergency (RM)|n;target|Savings target (RM)|n;saved|Current savings (RM)|n;monthly|Monthly contribution (RM)|n',
trips:'title|Destination;date|Date|d;time|Time|tm;acts|Activities|a;cost|Estimated cost (RM)|n;addr|Address;notes|Notes|a',
journal:'title|Memory;date|Date|d;img|Picture|i;notes|Travel notes|a;spent|Actual expense (RM)|n',
moments:'title|Caption, memory or achievement;img|Picture|i;notes|Story or quote|a',
checks:'title|Goal for next month;done|Done|c',links:'title|App name;url|Web address (starting https://)|u'};
const KC='Politics & Government,Religion & Spirituality,History & Civilisation,Economics & Finance,Science & Technology,Society & Culture,Geography & World Affairs,Psychology & Human Behaviour,Environment & Nature,General Knowledge,Other / Miscellaneous';
Object.assign(F,{kw:'title|Title;img|Thumbnail or poster|i;type|Type|s|Movie,Documentary,YouTube Video,Podcast,Interview,Lecture,Series,Other;by|Creator or channel;url|Original link|u;date|Date watched or listened|d;cat|Category|s|'+KC+';tags|Tags (comma separated);rating|Rating|s|-,1,2,3,4,5;status|Status|s|Want to Watch,Currently Watching,Completed',
kr:'title|Title;by|Author or publication;img|Cover|i;url|Source link|u;ref|Other reference;type|Type|s|Book,Article,News,Research Paper,Journal,Other;date|Date read|d;cat|Category|s|'+KC+';tags|Tags (comma separated);status|Status|s|To Read,Reading,Completed;page|Current page|n;pages|Total pages|n',
kt:'title|Topic title;cat|Category|s|'+KC+';img|Cover image|i;desc|Short description|a;refs|Sources and references|a;tags|Tags (comma separated)',
kn:'title|Note title;tags|Tags (comma separated)',
kq:'title|Short title;desc|What did you learn?|a;cat|Category|s|'+KC+';url|Source link|u;date|Date saved|d;tags|Tags (comma separated)'});
const fields=k=>F[k].split(';').map(x=>{let[n,l,t='t',o]=x.split('|');return{n,l,t,o}});
