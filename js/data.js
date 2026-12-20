// Intelligent Bite and Sting Emergency Assistance System for Rural India
// Demo data: species, animal groups, first aid, hospitals. Medical content must be verified by a doctor.

/* ============ DATA (demo; content must be verified by a doctor) ============ */
const SPECIES=[
 {id:'krait',name:'Common Krait',local:'Karait',venom:'neuro',colors:['black','white'],pattern:['bands'],size:'medium',thick:'thin',hood:false,sound:'none',habitat:['house','field'],time:'night',painless:true,look:'Glossy black with thin white bands, often in pairs.',note:'Enters homes at night. The bite is often painless, so people sleep through it.',lookalike:'wolf',art:{body:'#17181b',pat:'#f1f1ec',type:'bands',dash:'2 9'}},
 {id:'cobra',name:'Spectacled Cobra',local:'Nag',venom:'neuro',colors:['brown','black','yellow','tan'],pattern:['plain'],size:'large',thick:'medium',hood:true,sound:'hiss',habitat:['field','house','grass'],time:'both',look:'Raises a wide hood with a spectacle-shaped mark on the back.',note:'Active by day and at dusk. Lives in rat holes near fields and houses.',lookalike:'ratsnake',art:{body:'#7d5d33',pat:'#efe2c4',type:'plain',hood:true}},
 {id:'russell',name:"Russell's Viper",local:'Daboia',venom:'hemo',colors:['brown','tan','yellow'],pattern:['chain'],size:'medium',thick:'thick',hood:false,sound:'hiss',habitat:['field','grass'],time:'night',look:'Fat body with three rows of dark oval patches, like a chain.',note:'Hisses very loudly, like a pressure cooker. Common in paddy and grass fields.',lookalike:'sandboa',art:{body:'#b48d57',pat:'#4f2e12',type:'chain'}},
 {id:'sawscaled',name:'Saw-scaled Viper',local:'Phoorsa',venom:'hemo',colors:['brown','grey','tan'],pattern:['zigzag'],size:'small',thick:'medium',hood:false,sound:'rasp',habitat:['rocks','field'],time:'night',look:'Small, with a white zig-zag line along each side and an arrow mark on the head.',note:'Rubs its scales together to make a sizzling sound. Lives in dry, rocky land.',art:{body:'#9b8264',pat:'#f3ead9',type:'zigzag',arrow:true}},
 {id:'bkrait',name:'Banded Krait',local:'',venom:'neuro',colors:['yellow','black'],pattern:['bands'],size:'large',thick:'medium',hood:false,sound:'none',habitat:['field','water'],time:'night',painless:true,look:'Wide yellow and black bands of equal size.',note:'Mostly in eastern and north-eastern India. Slow by day, active at night.',art:{body:'#e9b92a',pat:'#17171a',type:'bands',dash:'7 7'}},
 {id:'ratsnake',name:'Indian Rat Snake',local:'Dhaman',venom:'none',colors:['brown','olive','yellow','black'],pattern:['plain','bands'],size:'large',thick:'medium',hood:false,sound:'none',habitat:['field','house','water'],time:'day',look:'Long and fast, with dark bands only near the tail.',note:'Harmless and eats rats. Often mistaken for a cobra, but it has no hood.',lookalike:'cobra',art:{body:'#6f6136',pat:'#2c2615',type:'tailbands'}},
 {id:'wolf',name:'Common Wolf Snake',local:'',venom:'none',colors:['brown','grey','white'],pattern:['bands'],size:'small',thick:'thin',hood:false,sound:'none',habitat:['house','rocks'],time:'night',look:'Brown with thin white bands, mostly on the front half.',note:'Harmless, but looks like a krait. Climbs walls inside houses at night.',lookalike:'krait',art:{body:'#4b3a2c',pat:'#e6dcc3',type:'bands',dash:'1.6 10'}},
 {id:'keelback',name:'Checkered Keelback',local:'',venom:'none',colors:['olive','yellow','black'],pattern:['checkered','spots'],size:'medium',thick:'medium',hood:false,sound:'none',habitat:['water','field'],time:'day',look:'Olive-yellow with black square spots like a chessboard.',note:'Lives near ponds, canals and wet paddy. Bites readily but has no venom.',art:{body:'#8f8a3c',pat:'#1d1c12',type:'checkered'}},
 {id:'sandboa',name:'Common Sand Boa',local:'Do-muha',venom:'none',colors:['brown','tan'],pattern:['chain'],size:'small',thick:'thick',hood:false,sound:'none',habitat:['field','grass'],time:'night',look:'Short and fat with a blunt tail and dark brown patches.',note:"Harmless and slow. Often confused with Russell's viper.",lookalike:'russell',art:{body:'#a78a63',pat:'#4e3420',type:'blotch'}},
 {id:'vine',name:'Green Vine Snake',local:'',venom:'mild',colors:['green'],pattern:['plain'],size:'medium',thick:'thin',hood:false,sound:'none',habitat:['trees','grass'],time:'day',look:'Bright green, very thin, with a long pointed snout.',note:'Lives in bushes and trees. Mild venom, not usually dangerous to life.',art:{body:'#3ea83a',pat:'#c9f0b8',type:'plain',pointed:true}},
 {id:'python',name:'Indian Rock Python',local:'Ajgar',venom:'none',colors:['brown','tan','yellow'],pattern:['chain'],size:'large',thick:'thick',hood:false,sound:'hiss',habitat:['field','water','rocks'],time:'night',look:'Very large and heavy, with big dark patches along the back.',note:'No venom, but large ones bite hard and squeeze. Keep children away.',art:{body:'#b39869',pat:'#563b20',type:'blotch'}},
 {id:'blind',name:'Brahminy Blind Snake',local:'',venom:'none',colors:['black','brown'],pattern:['plain'],size:'small',thick:'thin',hood:false,sound:'none',habitat:['house','field'],time:'night',look:'Tiny, shiny and worm-like, about as long as a pencil.',note:'Harmless. Often found in flower pots and damp soil.',art:{body:'#2b2420',pat:'#6d625a',type:'plain',tiny:true}},
];
const SPMAP=Object.fromEntries(SPECIES.map(s=>[s.id,s]));

const GROUPS={
 snake:{label:'Snake',icon:'🐍',profile:'snake'},
 scorpion:{label:'Scorpion',icon:'🦂',profile:'scorpion',look:'Curled tail with a sting at the tip, and two pincers.'},
 bee:{label:'Bee / wasp',icon:'🐝',profile:'bee',look:'Flying insect that stings, often in a swarm.'},
 dog:{label:'Dog',icon:'🐕',profile:'rabies',look:'Pet or stray dog bite or scratch.'},
 monkey:{label:'Monkey',icon:'🐒',profile:'rabies',look:'Monkey bite or scratch.'},
 cat:{label:'Cat',icon:'🐈',profile:'rabies',look:'Cat bite or scratch.'},
 wild:{label:'Jackal / fox',icon:'🦊',profile:'rabies',look:'Jackal, fox, mongoose or other wild animal bite.'},
 rat:{label:'Rat',icon:'🐀',profile:'rat',look:'Rat or mouse bite.'},
 centipede:{label:'Centipede',icon:'centipede',profile:'centipede',look:'Long body with many legs.'},
 caterpillar:{label:'Hairy caterpillar',icon:'🐛',profile:'caterpillar',look:'Hairy worm-like insect. The hairs cause burning and itching.'},
 ants:{label:'Ants',icon:'🐜',profile:'ants',look:'Red or fire ants biting in a group.'},
 unknown:{label:"Don't know",icon:'?',profile:'unknown',look:'You did not see what bit you.'}
};

const GROUP_WORDS={
 snake:['snake','snakes','saanp','sanp','serpent','cobra','krait','viper','python','nag'],
 scorpion:['scorpion','bichhu','bicchu','bichu','tail curled','curled tail','pincers'],
 bee:['bee','bees','wasp','wasps','hornet','hornets','madhumakhi','swarm','honeybee'],
 dog:['dog','dogs','kutta','puppy','stray dog'],
 monkey:['monkey','monkeys','bandar','langur'],
 cat:['cat','cats','billi','kitten'],
 wild:['jackal','fox','siyar','mongoose','bat'],
 rat:['rat','rats','mouse','chuha','rodent'],
 centipede:['centipede','kankhajura','many legs','lots of legs'],
 caterpillar:['caterpillar','caterpillars','hairy worm','sundi','hairy insect'],
 ants:['ant','ants','chinti','fire ants']
};
const LEX={
 colors:{black:['black','kala','kaala','blackish'],brown:['brown','bhura','brownish','mud coloured'],grey:['grey','gray','ash'],yellow:['yellow','peela','golden'],green:['green','hara'],olive:['olive','khaki'],white:['white','safed','cream'],red:['red','laal','orange','reddish'],tan:['tan','sandy','beige','light brown']},
 pattern:{bands:['band','bands','banded','ring','rings','ringed','line','lines','cross lines'],spots:['dot','dots','spot','spots','spotted','dotted'],chain:['chain','patch','patches','blotch','blotches','diamond','diamonds','circles'],zigzag:['zigzag','zig zag','zig-zag','wavy lines'],stripes:['stripe','stripes','striped','long lines'],checkered:['checked','checkered','chequered','checks','chessboard'],plain:['plain','no pattern','no marks','shiny','glossy','one colour','one color']},
 thick:{thin:['thin','slim','skinny','patla','slender','like a rope','like a string'],thick:['fat','thick','mota','stout','heavy','chubby']},
 size:{small:['small','tiny','short','chhota','baby','little'],large:['long','big','huge','large','bada','very long']},
 hoodYes:['hood','phan','spread its neck','raised its head','stood up'],
 hoodNo:['no hood','without hood'],
 sound:{hiss:['hiss','hissing','hissed','pressure cooker'],rasp:['rasp','rasping','sizzling','sizzle','rustling','frying sound','saw sound']},
 habitat:{house:['house','home','room','floor','bed','kitchen','inside','indoors','mat'],field:['field','farm','khet','paddy','crop','crops','sugarcane'],water:['water','pond','river','canal','stream'],rocks:['rock','rocks','stone','stones','wall','brick','bricks'],trees:['tree','trees','branch','bush','bushes','hedge'],grass:['grass','tall grass','haystack']},
 time:{night:['night','dark','sleeping','asleep','evening','midnight'],day:['day','morning','afternoon','daytime','noon']},
 painless:['painless','no pain',"didn't hurt",'did not hurt',"didn't feel",'did not feel'],
 symptoms:{'Swelling':['swelling','swollen','suj'],'Bleeding':['bleeding','blood'],'Drooping eyelids':['drooping','droopy','eyes closing','heavy eyes'],'Vomiting':['vomit','vomiting','ulti'],'Sweating':['sweating','sweat'],'Breathing difficulty':['breath','breathing','breathless'],'Burning pain':['burning','jal raha','burns'],'Itching':['itch','itching','itchy'],'Numbness':['numb','numbness']}
};

const AID={
 snake:{steps:[['🏃','Move away from the snake','Step back. Do not try to catch or kill it. Take a photo only from a safe distance.'],['🛏️','Lie still and stay calm','Movement spreads venom faster. Lie down and keep the person still.'],['💍','Remove tight things','Take off rings, bangles, anklets, watch and tight clothes near the bite before swelling starts.'],['🪵','Keep the limb still','Support the bitten arm or leg like a splint. Do not tie it tightly.'],['🏥','Go to hospital now','Carry the person. Do not let them walk. Note the time of the bite.']],
  donts:[['🔪','Cut the wound'],['👄','Suck out venom'],['🪢','Tie a tight rope or cloth'],['🧊','Apply ice, herbs or chemicals'],['🙏','Go to an ojha or faith healer'],['💊','Take aspirin or painkillers']],
  flags:['Drooping eyelids or double vision','Trouble swallowing or speaking','Bleeding from gums, nose or wound','Swelling spreading up the limb','Breathing difficulty','Red or dark urine']},
 scorpion:{steps:[['🧼','Wash the sting','Wash with soap and clean water.'],['💧','Cold wet cloth','Place a cold, wet cloth on the sting. Do not put ice directly on skin.'],['🛏️','Keep calm and still','Rest and keep the stung limb still.'],['🏥','Go to hospital','Go urgently for children, or if any warning sign appears.']],
  donts:[['🔪','Cut the sting'],['🧪','Apply chemicals or herbs'],['🍶','Give alcohol'],['🙏','Go to an ojha or faith healer']],
  flags:['Heavy sweating','Vomiting','Cold hands and feet','Chest pain or fast heartbeat','Breathing difficulty']},
 bee:{steps:[['🏃','Get away from the swarm','Cover your face and get indoors or inside a vehicle.'],['💳','Scrape the sting out','Scrape it out sideways with a card or fingernail.'],['🧼','Wash the area','Wash with soap and water.'],['💧','Cold wet cloth','Reduces pain and swelling.'],['💍','Remove rings','Take off rings and bangles before swelling starts.']],
  donts:[['🤏','Squeeze the sting with fingers'],['🌊','Jump into water to escape'],['💅','Scratch the stings'],['🙏','Wait if breathing is hard']],
  flags:['Swelling of face, lips or tongue','Breathing difficulty or wheezing','Dizziness or fainting','Many stings, or a child stung several times']},
 rabies:{steps:[['🚿','Wash for 15 minutes','Wash the wound with soap and running water for a full 15 minutes.'],['🧴','Apply antiseptic','Use an antiseptic such as povidone-iodine if you have it.'],['🩹','Cover loosely','Do not stitch or bandage tightly.'],['💉','Get rabies vaccine today','Even for small scratches or licks on broken skin.'],['📝','Note the animal','Pet or stray? Vaccinated or not? Tell the doctor.']],
  donts:[['🌶️','Apply chilli, turmeric or oil'],['🪨','Apply lime, mud or coffee'],['⏳','Wait to see what the animal does'],['📅','Skip any vaccine dose']],
  flags:['Wound turns red, hot or has pus','Fever','Tingling or pain near the healed bite']},
 rat:{steps:[['🚿','Wash for 15 minutes','Soap and running water.'],['🧴','Apply antiseptic','If available.'],['🏥','See a doctor','Rat bites can cause infection. Ask about a tetanus shot.']],
  donts:[['🌶️','Apply home remedies'],['🩹','Bandage tightly']],
  flags:['Fever','Rash','Joint pain','Pus from the wound']},
 centipede:{steps:[['🧼','Wash the bite','Soap and water.'],['💧','Cold wet cloth','For pain and swelling.'],['🛏️','Rest','Keep the limb still.'],['🏥','See a doctor if pain is severe','Or if the person is a child.']],
  donts:[['🔪','Cut the bite'],['🧪','Apply chemicals']],
  flags:['Severe spreading swelling','Vomiting','Breathing difficulty']},
 caterpillar:{steps:[['🩹','Lift hairs with tape','Press sticky tape on the skin and pull off to remove the hairs.'],['🧼','Wash with soap and water','Gently, without rubbing.'],['💧','Cold wet cloth','Eases burning and itching.']],
  donts:[['💅','Rub or scratch'],['👁️','Touch your eyes']],
  flags:['Hairs went into the eye','Breathing difficulty','Swelling of the face']},
 ants:{steps:[['🏃','Move away, brush them off','Brush ants off. Do not crush them on the skin.'],['🧼','Wash the area','Soap and water.'],['💧','Cold wet cloth','For burning pain.']],
  donts:[['📍','Burst the blisters'],['💅','Scratch']],
  flags:['Swelling of face, lips or tongue','Breathing difficulty','Dizziness']},
 unknown:{steps:[['🛏️','Keep still and calm','Movement can spread venom.'],['🧼','Wash the area','Soap and clean water.'],['💍','Remove tight things','Rings, bangles, anklets, tight clothes.'],['🏥','Go to hospital','We will route you to a hospital ready for snakebite and rabies.']],
  donts:[['🔪','Cut the wound'],['🪢','Tie it tightly'],['🙏','Go to an ojha or faith healer']],
  flags:['Drooping eyelids or double vision','Bleeding from gums or nose','Swelling spreading fast','Breathing difficulty','Vomiting or heavy sweating']}
};
const VENOM={
 neuro:{label:'Venomous: affects nerves and breathing',cls:'danger',reqs:['ASV','Ventilator'],extra:'This bite may not hurt at first. Go to hospital even if the person feels fine.'},
 hemo:{label:'Venomous: affects blood clotting',cls:'danger',reqs:['ASV','Lab'],extra:'Watch for bleeding from the gums, nose or wound.'},
 mild:{label:'Mild venom, rarely dangerous',cls:'warn',reqs:['Emergency'],extra:'Usually not dangerous, but get it checked. Lookalikes are common.'},
 none:{label:'Non-venomous (likely)',cls:'safe',reqs:['Emergency'],extra:'Likely harmless, but still get checked at a hospital. Lookalikes are common.'},
 unknown:{label:'Not sure: treated as venomous',cls:'danger',reqs:['ASV','Ventilator','Lab'],extra:'When in doubt we treat the bite as venomous and route you to a hospital that can handle any snakebite.'}
};
const PROFILE_REQS={scorpion:['Emergency','ICU'],bee:['Emergency'],rabies:['Rabies vaccine','RIG'],rat:['Emergency'],centipede:['Emergency'],caterpillar:['Emergency'],ants:['Emergency'],unknown:['ASV','Ventilator','Rabies vaccine']};
const HOSPITALS=[
 {id:'phc',name:'PHC, Village Sector 4',km:3.2,caps:{Emergency:1,ASV:4,'Rabies vaccine':1},doctor:'Dr. on duty (MO)'},
 {id:'chc',name:'Community Health Centre, Block Town',km:9.5,caps:{Emergency:1,ASV:12,Lab:1,'Rabies vaccine':1,RIG:1},doctor:'Dr. on duty (Casualty)'},
 {id:'dh',name:'District Hospital',km:18.4,caps:{Emergency:1,ASV:30,Ventilator:1,Lab:1,ICU:1,'Rabies vaccine':1,RIG:1},doctor:'Dr. on duty (Emergency)'},
 {id:'mch',name:'Medical College Hospital',km:31,caps:{Emergency:1,ASV:45,Ventilator:1,Lab:1,ICU:1,'Rabies vaccine':1,RIG:1},doctor:'Dr. on duty (Toxicology)'}
];
const CAPLIST=['Emergency','ASV','Ventilator','Lab','ICU','Rabies vaccine','RIG'];
const CAPNAME={ASV:'Antivenom (ASV)',RIG:'Rabies immunoglobulin',Lab:'Clotting test lab'};
