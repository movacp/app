/* MOVA · Banco de preguntas por libro: Focus 1 (Starter, U3–U8) y Focus 2 (U4–U8).
   Completa lo que ya está en libros-bq-teens.js (Focus 1 U1–U2, Focus 2 U1–U3). Mismo formato que libros-quiz.js. */
window.MOVA_BQ = window.MOVA_BQ || {};
(function(B){
/* Si la unidad ya existe (libros-bq-teens2.js), se combinan: se suman los reactivos nuevos y se agregan las secciones que faltan (reading, listening, phonics). */
function put(b,o){B[b]=B[b]||{};for(var k in o){var u=B[b][k],n=o[k];if(!u){B[b][k]=n;continue;}
  ["g","vd","l","p"].forEach(function(s){var seen={};var key=function(x){return s==="vd"?String(x[1]).toLowerCase():JSON.stringify(x[0]);};(u[s]||[]).forEach(function(x){seen[key(x)]=1;});u[s]=(u[s]||[]).concat((n[s]||[]).filter(function(x){return !seen[key(x)];}));});
  if(!u.r)u.r=n.r;if(!u.rm)u.rm=n.rm;if(!u.w)u.w=n.w;else if(n.w){u.w.u=(u.w.u||[]).concat((n.w.u||[]).filter(function(x){return (u.w.u||[]).indexOf(x)<0;}));u.w.o=(u.w.o||[]).concat((n.w.o||[]).filter(function(x){return (u.w.o||[]).indexOf(x)<0;}));}}}

/* ───────── Focus 1 ───────── */
put("focus-1", {
 0: {
  rm: "<b>to be</b>: I <b>am</b>, you / we / they <b>are</b>, he / she / it <b>is</b>. · <b>this / that</b> (one), <b>these / those</b> (more). · <b>my, your, his, her, our, their</b> + noun; Ana<b>'s</b> phone. · <b>can / can't</b> + verb. · <b>There is</b> a sofa. <b>There are</b> two beds. · I<b>'ve got</b> / she<b>'s got</b> a brother.",
  g: [
   ["My cousins ___ from Canada.", "are", ["is", "am", "be"], "they → are."],
   ["___ are my keys on the table over there.", "Those", ["That", "This", "These"], "Plural and far → those."],
   ["This is ___ bag. It's Tom's.", "his", ["her", "he", "him"], "Tom → his."],
   ["My sister ___ got long hair.", "has", ["have", "is", "had"], "she → has got."],
   ["There ___ two windows in my bedroom.", "are", ["is", "be", "has"], "Plural → There are."],
   ["I ___ swim, but I can't dive.", "can", ["can't", "am", "do"], "Ability → can."],
   ["Please ___ your books on page 12.", "open", ["opens", "opening", "to open"], "Imperative = base verb."],
   ["These are my ___. They're very funny.", "children", ["childs", "childrens", "child"], "Irregular plural: child → children."]
  ],
  vd: [
   ["A person from Brazil.", "Brazilian"],
   ["Your mother's mother.", "grandmother"],
   ["Your father's brother.", "uncle"],
   ["The room where you cook.", "kitchen"],
   ["A soft seat for two or three people.", "sofa"],
   ["The month after August.", "September"],
   ["The season after summer.", "autumn"],
   ["Ten minutes after eight o'clock.", "ten past eight"],
   ["A piece of furniture where you keep clothes.", "wardrobe"],
   ["The number 90.", "ninety"]
  ],
  r: { t: "My New Room", x: [
    "Hi, I'm Kenji. I'm fifteen and I'm Japanese, but my family and I live in Canada now. I've got two sisters, Aiko and Mei. Aiko is twelve and Mei is eight.",
    "Our new house is big. There are four bedrooms and there's a garden. My bedroom is small, but I love it. There's a bed, a desk and a big wardrobe. There aren't any pictures on the walls yet.",
    "I can play the guitar, so my guitar is next to the window. My birthday is in October, in autumn. I want a new lamp for my desk!"],
   q: [
    ["Where does Kenji live now?", "in Canada", ["in Japan", "in Brazil", "in Spain"]],
    ["What isn't there in his room yet?", "pictures", ["a bed", "a desk", "a wardrobe"]],
    ["When is Kenji's birthday?", "in October", ["in August", "in spring", "in December"]]
   ] },
  l: [
   ["Girl: Where are you from? Boy: I'm from Mexico, but my dad is Italian.", "Where is the boy's dad from?", "Italy", ["Mexico", "Spain", "Canada"]],
   ["The lesson starts at quarter to nine on Mondays.", "What time does the lesson start?", "8:45", ["9:15", "9:45", "8:15"]],
   ["My phone number is 0-7-9-3-4-2-1-6.", "What are the last two numbers?", "1-6", ["6-1", "4-2", "1-9"]],
   ["Teacher: Don't use your phones, please. Close your books and listen.", "What must the students do?", "listen", ["use their phones", "open their books", "write"]]
  ],
  w: { u: ["There are two bedrooms in my flat.", "My brother has got a dog.", "Can you speak French?"],
   o: ["Describe your bedroom. Use there is / there are and prepositions.", "Introduce a member of your family: name, age, nationality and what he or she can do."] },
  p: [
   [["three", "thirteen", "thirty", "these"], 3, "th /θ/"],
   [["chair", "kitchen", "watch", "school"], 3, "ch /tʃ/"],
   [["sofa", "phone", "home", "clock"], 3, "o as in home"]
  ]
 },
 3: {
  rm: "Present Continuous (now, temporary): I<b>'m working</b>, she<b>'s studying</b>, they <b>aren't</b> sleeping. <b>Are</b> you <b>listening</b>? · Present Simple (routines, facts): He <b>works</b> in a hospital. · Time words: <b>now, at the moment, today</b> → continuous · <b>usually, every day, often</b> → simple.",
  g: [
   ["Shh! The baby ___.", "is sleeping", ["sleeps", "sleep", "sleeping"], "Now → Present Continuous."],
   ["My dad ___ in a bank.", "works", ["is working", "work", "working"], "A fact about his job → Present Simple."],
   ["What ___ you doing at the moment?", "are", ["do", "is", "does"], "Present Continuous question: are you doing."],
   ["She usually ___ to work by bus.", "goes", ["is going", "go", "going"], "usually → Present Simple."],
   ["This week I ___ at my uncle's café.", "am helping", ["help", "helps", "helping"], "Temporary situation → Present Continuous."],
   ["They ___ working today. It's Sunday.", "aren't", ["don't", "isn't", "not"], "Negative continuous: aren't working."],
   ["Nurses ___ care of sick people.", "take", ["are taking", "takes", "taking"], "General fact → Present Simple."],
   ["Look! The chef ___ a huge cake.", "is making", ["makes", "make", "made"], "Look! → happening now."]
  ],
  vd: [
   ["A person who flies planes.", "pilot"],
   ["A person who repairs cars.", "mechanic"],
   ["A person who designs buildings.", "architect"],
   ["A person who looks after people in hospital.", "nurse"],
   ["A person who cooks in a restaurant.", "chef"],
   ["A person who serves food in a restaurant.", "waiter"],
   ["Money you get for your work every month.", "salary"],
   ["To give lessons to students.", "teach"],
   ["Work that you do for a short time, e.g. in summer.", "part-time job"],
   ["To get knowledge or a new skill.", "learn"]
  ],
  r: { t: "A Summer Job", x: [
    "Lucas is sixteen. During the school year he studies and plays football, but this summer he's working at an animal shelter near his house.",
    "Every morning he feeds the dogs and cleans their cages. At the moment he's learning how to take care of sick animals with the vet, Dr. Ruiz. She teaches him a lot.",
    "Lucas doesn't get a big salary, but he loves the job. \"I'm thinking about becoming a vet,\" he says. \"I learn something new every day.\""],
   q: [
    ["Where is Lucas working this summer?", "at an animal shelter", ["at a football club", "at a hospital", "at school"]],
    ["What is he learning at the moment?", "to take care of sick animals", ["to play football", "to cook", "to drive"]],
    ["What job is Lucas thinking about?", "vet", ["teacher", "footballer", "nurse"]]
   ] },
  l: [
   ["Boy: What does your mum do? Girl: She's an architect. She designs schools.", "What does the mum design?", "schools", ["houses", "hospitals", "cars"]],
   ["Hi! I can't talk now. I'm driving to work. Call you later!", "What is the speaker doing?", "driving", ["working", "eating", "studying"]],
   ["My brother is a waiter. He works at night, from six to midnight.", "When does the brother work?", "at night", ["in the morning", "at lunchtime", "at weekends"]],
   ["This month I'm learning to cook Japanese food. I usually cook Mexican food.", "What is she learning this month?", "Japanese food", ["Mexican food", "Italian food", "cakes"]]
  ],
  w: { u: ["She is working from home today.", "My uncle repairs cars.", "What are you doing now?"],
   o: ["Describe the job of a family member: what he or she usually does and what he or she is doing this week.", "Write about your dream job and why you want it."] },
  p: [
   [["nurse", "work", "learn", "near"], 3, "ur / or / ear as in nurse"],
   [["chef", "machine", "shop", "chair"], 3, "ch / sh = /ʃ/"],
   [["teach", "clean", "seat", "great"], 3, "ea as in teach"]
  ]
 },
 4: {
  rm: "Comparatives: tall → <b>taller than</b>, big → <b>bigger</b>, easy → <b>easier</b>, beautiful → <b>more beautiful</b>; good → <b>better</b>, bad → <b>worse</b>. Superlatives: <b>the tallest, the most beautiful, the best</b>. · <b>have to</b> = necessary: I <b>have to</b> wear a uniform. <b>don't have to</b> = not necessary.",
  g: [
   ["My brother is ___ than me.", "taller", ["tallest", "more tall", "tall"], "One syllable → -er than."],
   ["This is the ___ dress in the shop.", "most expensive", ["more expensive", "expensivest", "expensive"], "Long adjective → the most."],
   ["Today is ___ than yesterday. It's raining!", "worse", ["badder", "worst", "more bad"], "bad → worse."],
   ["She's the ___ student in the class.", "funniest", ["funnyest", "most funny", "funnier"], "y → iest."],
   ["We ___ wear a uniform at my school. It's a rule.", "have to", ["has to", "don't have to", "having"], "Obligation → have to."],
   ["You ___ bring food. There's a café.", "don't have to", ["have to", "doesn't have to", "must to"], "Not necessary → don't have to."],
   ["___ your sister have to work on Saturdays?", "Does", ["Do", "Has", "Is"], "she → Does … have to?"],
   ["My grandad is ___ person in our family.", "the oldest", ["older", "the older", "oldest than"], "Superlative: the oldest."]
  ],
  vd: [
   ["Hair that is not straight.", "curly"],
   ["Not tall and not short.", "medium height"],
   ["A person who always tells the truth.", "honest"],
   ["A person who talks a lot and likes people.", "outgoing"],
   ["A person who doesn't like working.", "lazy"],
   ["To finish school or university with a diploma.", "graduate"],
   ["The day two people become husband and wife.", "get married"],
   ["Clothes you wear on your feet for running.", "trainers"],
   ["A warm piece of clothing with long sleeves.", "jumper"],
   ["Hair on a man's face, under his nose.", "moustache"]
  ],
  r: { t: "Twins, But Different", x: [
    "Mia and Maya are fifteen-year-old twins, but they are very different. Mia is taller than Maya and she has long, straight hair. Maya has short, curly hair and she's the funniest person in the family.",
    "Mia is shy and hard-working. She has to get up at six because she plays the violin before school. Maya is more outgoing; she doesn't have to get up early, but she's often late!",
    "Their mum says they are the best sisters in the world. \"They argue sometimes, but they always help each other.\""],
   q: [
    ["Who is taller?", "Mia", ["Maya", "They are the same.", "their mum"]],
    ["Why does Mia get up at six?", "She plays the violin.", ["She goes running.", "She is late.", "She walks to school."]],
    ["What is Maya like?", "outgoing and funny", ["shy and hard-working", "quiet and lazy", "tall and serious"]]
   ] },
  l: [
   ["Girl: What does your new friend look like? Boy: He's tall, with short dark hair and glasses.", "What does the friend wear?", "glasses", ["a cap", "a moustache", "a uniform"]],
   ["At my new school we don't have to wear a uniform, but we have to be on time.", "What do they have to do?", "be on time", ["wear a uniform", "wear trainers", "get up at six"]],
   ["My grandparents got married in 1975, in a small village.", "When did they get married?", "1975", ["1957", "1965", "1995"]],
   ["The black jacket is cheaper than the blue one, but the blue one is warmer.", "Which jacket is warmer?", "the blue one", ["the black one", "both", "neither"]]
  ],
  w: { u: ["My sister is taller than me.", "We have to wear a uniform.", "He is the funniest boy in the class."],
   o: ["Compare two people in your family: appearance and personality.", "Write the rules of your school: what you have to and don't have to do."] },
  p: [
   [["curly", "early", "shirt", "hair"], 3, "ur / ear / ir sound"],
   [["shy", "lazy", "my", "try"], 1, "y as in shy"],
   [["wear", "hair", "there", "here"], 3, "air sound"]
  ]
 },
 5: {
  rm: "<b>must / mustn't</b> = rules: You <b>must</b> listen. You <b>mustn't</b> cheat. · <b>should / shouldn't</b> = advice: You <b>should</b> revise. · Past of be: I / he / she / it <b>was</b>, you / we / they <b>were</b> (<b>wasn't, weren't</b>). · Past ability: I <b>could</b> read when I was four. I <b>couldn't</b> swim.",
  g: [
   ["You ___ use your phone in the exam. It's forbidden.", "mustn't", ["must", "should", "don't have"], "Prohibition → mustn't."],
   ["You look tired. You ___ go to bed earlier.", "should", ["mustn't", "shouldn't", "must to"], "Advice → should."],
   ["You ___ eat so many sweets before dinner.", "shouldn't", ["should", "must", "can"], "Negative advice → shouldn't."],
   ["I ___ at school yesterday because I was ill.", "wasn't", ["weren't", "didn't", "not was"], "I → wasn't."],
   ["___ your teachers nice at primary school?", "Were", ["Was", "Did", "Are"], "they → Were…?"],
   ["When I was five, I ___ read short books.", "could", ["can", "could to", "was"], "Past ability → could."],
   ["We ___ hear the teacher. It was too noisy.", "couldn't", ["can't", "weren't", "didn't could"], "Past negative ability → couldn't."],
   ["Students ___ wear a uniform. It's a school rule.", "must", ["should", "mustn't", "could"], "Rule → must."]
  ],
  vd: [
   ["A school for children from 5 to 11.", "primary school"],
   ["The school subject about numbers.", "maths"],
   ["The school subject about the past.", "history"],
   ["To study again before an exam.", "revise"],
   ["To copy answers in an exam.", "cheat"],
   ["To get a good result in an exam.", "pass"],
   ["To get a bad result in an exam.", "fail"],
   ["The number or letter you get for your work.", "mark"],
   ["Work the teacher gives you to do at home.", "homework"],
   ["The person in charge of a school.", "head teacher"]
  ],
  r: { t: "School in 1965", x: [
    "My grandmother went to school in 1965. Her school was very different from mine. There were forty students in her class and the teachers were very strict.",
    "Students mustn't talk in class and they couldn't use pens until they were nine – only pencils. There weren't any computers, of course. They had to learn long poems by heart.",
    "But my grandmother loved school. She could read at four and she was the best student in maths. Her advice for me: \"You should always ask questions. And you shouldn't be afraid of mistakes.\""],
   q: [
    ["How many students were in her class?", "forty", ["fourteen", "nine", "sixty-five"]],
    ["What couldn't students use until they were nine?", "pens", ["pencils", "books", "computers"]],
    ["What is the grandmother's advice?", "Ask questions.", ["Learn poems.", "Don't talk in class.", "Use pencils."]]
   ] },
  l: [
   ["Teacher: In the exam you must write in pen, and you mustn't talk.", "What must students write with?", "a pen", ["a pencil", "a computer", "a marker"]],
   ["Boy: I failed my history test. Girl: You should revise with me next time.", "What subject did he fail?", "history", ["maths", "English", "science"]],
   ["When I was six, I couldn't swim, but I could ride a bike.", "What could the speaker do at six?", "ride a bike", ["swim", "read", "dive"]],
   ["Yesterday we weren't at school because there was a big storm.", "Why weren't they at school?", "a storm", ["a holiday", "they were ill", "an exam"]]
  ],
  w: { u: ["You should revise every day.", "We mustn't use phones in class.", "I could read when I was five."],
   o: ["Write five rules for a good school. Use must and mustn't.", "Give advice to a student who has an exam tomorrow. Use should and shouldn't."] },
  p: [
   [["could", "should", "would", "cold"], 3, "silent l in could"],
   [["maths", "pass", "fail", "cat"], 2, "a as in cat"],
   [["school", "food", "pool", "book"], 3, "oo as in school"]
  ]
 },
 6: {
  rm: "Past Simple regular: play → <b>played</b>, study → <b>studied</b>. Irregular: go → <b>went</b>, win → <b>won</b>, run → <b>ran</b>. · Negative: <b>didn't</b> + verb (She <b>didn't win</b>). · Questions: <b>Did</b> you <b>play</b>? <b>Where did</b> they <b>go</b>? · <b>play</b> football, <b>go</b> swimming, <b>do</b> karate.",
  g: [
   ["Our team ___ the match last Saturday.", "won", ["winned", "win", "wins"], "win → won."],
   ["I ___ watch the final. I was asleep.", "didn't", ["don't", "wasn't", "not"], "Past negative → didn't + verb."],
   ["___ you go swimming yesterday?", "Did", ["Do", "Were", "Was"], "Past question → Did."],
   ["She ___ tennis for two hours.", "played", ["plaied", "play", "plays"], "play → played."],
   ["Where did they ___ skiing?", "go", ["went", "goes", "going"], "After did → base verb."],
   ["My brother ___ judo when he was ten.", "did", ["played", "went", "made"], "do judo / karate → did."],
   ["We ___ to the stadium by train.", "went", ["goed", "go", "gone"], "go → went."],
   ["I love ___ basketball.", "playing", ["play", "played", "to playing"], "love + -ing."]
  ],
  vd: [
   ["A sport you play with a ball and a net, in teams of six.", "volleyball"],
   ["A sportsperson who uses a racket and hits a ball over a net.", "tennis player"],
   ["The person who controls a football match.", "referee"],
   ["A big place where people watch matches.", "stadium"],
   ["The person who trains a team.", "coach"],
   ["To get more points and be first.", "win"],
   ["A prize for the winner, often gold.", "medal"],
   ["A big competition between teams, with a final.", "tournament"],
   ["Exercise you do to be fit, e.g. at the gym.", "work out"],
   ["Not to like something at all.", "can't stand"]
  ],
  r: { t: "The Comeback", x: [
    "Last year, sixteen-year-old Sara broke her leg in a basketball match. She couldn't play for six months and she felt terrible. She didn't want to watch her team's games.",
    "Her coach visited her every week. He gave her exercises and she worked out at home. Slowly, her leg got stronger. In March she started training again.",
    "In June her team played in the national tournament. Sara scored the last point in the final and they won the gold medal! \"I didn't give up,\" she said, \"and it was the best day of my life.\""],
   q: [
    ["How did Sara break her leg?", "in a basketball match", ["in a car accident", "at the gym", "skiing"]],
    ["Who visited her every week?", "her coach", ["her team", "the referee", "her doctor"]],
    ["What did the team win?", "a gold medal", ["a silver medal", "nothing", "a car"]]
   ] },
  l: [
   ["Girl: Did you go to the match on Sunday? Boy: No, I didn't. I went swimming.", "What did the boy do on Sunday?", "went swimming", ["went to the match", "played football", "did karate"]],
   ["I can't stand running, but I love doing yoga.", "What does the speaker love?", "yoga", ["running", "football", "swimming"]],
   ["Our team scored three goals, but the other team scored four.", "Did they win?", "No, they lost 3–4.", ["Yes, 4–3.", "It was a draw.", "Yes, 3–0."]],
   ["The referee stopped the game because it started to rain heavily.", "Why did the game stop?", "rain", ["a fight", "an injury", "the night"]]
  ],
  w: { u: ["We won the match last week.", "Did you play tennis yesterday?", "She didn't go swimming."],
   o: ["Write about a sports event you watched or played in. What happened?", "Write about the sports you like, don't mind and can't stand."] },
  p: [
   [["played", "watched", "trained", "wanted"], 3, "-ed /ɪd/"],
   [["won", "run", "fun", "own"], 3, "u as in run"],
   [["coach", "goal", "boat", "board"], 3, "oa as in coach"]
  ]
 },
 7: {
  rm: "Present Perfect = <b>have / has</b> + past participle. Experiences: <b>Have</b> you <b>ever been</b> to Paris? I<b>'ve never flown</b>. · <b>just</b> = a moment ago: She<b>'s just arrived</b>. · <b>already</b> = sooner than expected: I<b>'ve already packed</b>. · <b>yet</b> in questions and negatives: <b>Have</b> you <b>checked in yet</b>? I <b>haven't</b> eaten <b>yet</b>.",
  g: [
   ["Have you ___ been to Europe?", "ever", ["never", "yet", "just"], "Questions about experience → ever."],
   ["I've ___ travelled by plane. I'm scared!", "never", ["ever", "yet", "already"], "Experience: never."],
   ["The train has ___ left. We missed it by one minute!", "just", ["yet", "ever", "never"], "A moment ago → just."],
   ["Have you bought the tickets ___?", "yet", ["already", "just", "ever"], "Question at the end → yet."],
   ["We've ___ booked the hotel, so don't worry.", "already", ["yet", "ever", "never"], "already = done earlier than expected."],
   ["She ___ visited Rome three times.", "has", ["have", "is", "did"], "she → has visited."],
   ["They haven't ___ the museum yet.", "seen", ["saw", "see", "seeing"], "Past participle: see → seen."],
   ["I've ___ in a five-star hotel once.", "stayed", ["stay", "staied", "stood"], "Past participle: stayed."]
  ],
  vd: [
   ["A cheap place to stay for young travellers.", "hostel"],
   ["A place to stay in a tent.", "campsite"],
   ["To reserve a room or a ticket.", "book"],
   ["To give your passport at the airport before you fly.", "check in"],
   ["A trip on a big ship with stops at different places.", "cruise"],
   ["Things you carry when you travel, like suitcases.", "luggage"],
   ["A famous building or statue that tourists visit.", "monument"],
   ["Something you buy to remember a trip.", "souvenir"],
   ["A small bag you carry on your back.", "backpack"],
   ["A document you need to travel to other countries.", "passport"]
  ],
  r: { t: "First Time Abroad", x: [
    "Daniel is seventeen and he has just arrived in London with his school. He has never been abroad before, so everything is new for him.",
    "The group is staying in a hostel near the river. They've already visited the British Museum and they've taken a boat trip on the Thames. Daniel has bought a few souvenirs for his family.",
    "They haven't seen Buckingham Palace yet – that's tomorrow. \"I've eaten fish and chips for the first time,\" Daniel writes to his mum. \"It was great, but I miss your tacos!\""],
   q: [
    ["Has Daniel travelled abroad before?", "No, it's his first time.", ["Yes, many times.", "Yes, once.", "Yes, to Paris."]],
    ["Where is the group staying?", "in a hostel", ["in a hotel", "at a campsite", "with a family"]],
    ["What haven't they seen yet?", "Buckingham Palace", ["the British Museum", "the Thames", "souvenirs"]]
   ] },
  l: [
   ["Girl: Have you ever been on a cruise? Boy: No, never. But I've been on a ferry.", "What has the boy been on?", "a ferry", ["a cruise", "a plane", "a train"]],
   ["Mum: Have you packed your bag yet? Boy: Yes, I've already done it!", "Has the boy packed?", "Yes, already.", ["No, not yet.", "He's just started.", "He forgot."]],
   ["Passengers for flight 207 to Cancún, please go to gate 12.", "Which gate?", "12", ["207", "20", "17"]],
   ["We've just checked in. Our room is on the fifth floor with a sea view.", "Which floor is the room on?", "the fifth", ["the first", "the fifteenth", "the fourth"]]
  ],
  w: { u: ["Have you ever been to Canada?", "We have just arrived at the hotel.", "I haven't packed my bag yet."],
   o: ["Write about three places you have visited and one you have never been to.", "Write an email from a holiday: what you have already done and haven't done yet."] },
  p: [
   [["been", "seen", "green", "bread"], 3, "ee as in seen"],
   [["flown", "known", "shown", "town"], 3, "own as in flown"],
   [["already", "ready", "head", "seat"], 3, "ea as in ready"]
  ]
 },
 8: {
  rm: "<b>will</b> = predictions, quick decisions, promises: It <b>will</b> rain tomorrow. I<b>'ll</b> help you. <b>won't</b> = will not. · <b>be going to</b> = plans and evidence: I<b>'m going to</b> visit the desert. Look at those clouds – it<b>'s going to</b> rain!",
  g: [
   ["I think robots ___ do most jobs in the future.", "will", ["are going", "going to", "are"], "Opinion / prediction → will."],
   ["Look at those black clouds! It ___ rain.", "is going to", ["will to", "goes to", "is go"], "Evidence now → be going to."],
   ["We ___ visit the national park next weekend. We've booked it.", "are going to", ["will to", "go to", "are go"], "Plan → be going to."],
   ["It's cold. I ___ close the window.", "'ll", ["'m going", "going to", "won't to"], "Quick decision → will ('ll)."],
   ["Don't worry. I ___ tell anybody.", "won't", ["don't", "willn't", "am not"], "Promise, negative → won't."],
   ["___ it be sunny tomorrow?", "Will", ["Is", "Does", "Going"], "Question with will."],
   ["They ___ going to climb the mountain in May.", "are", ["is", "will", "do"], "they → are going to."],
   ["Polar bears ___ survive if the ice melts.", "won't", ["will not to", "don't", "aren't"], "Negative prediction → won't."]
  ],
  vd: [
   ["A very large area of salt water.", "ocean"],
   ["A very dry place with lots of sand.", "desert"],
   ["A large area with many trees.", "forest"],
   ["A mountain that can send out fire and lava.", "volcano"],
   ["A big animal from Africa with a long neck.", "giraffe"],
   ["A large sea animal that breathes air.", "whale"],
   ["Weather with a lot of wind and rain.", "stormy"],
   ["Frozen water that falls from the sky.", "snow"],
   ["When it's not cold and not hot.", "mild"],
   ["Light from the sky during a storm.", "lightning"]
  ],
  r: { t: "Expedition to the Rainforest", x: [
    "Next summer, a group of students from our school is going to spend two weeks in the Amazon rainforest. They are going to help scientists count birds and monkeys.",
    "The weather will be hot and very wet, so they are going to take light clothes and good raincoats. They won't have Wi-Fi in the camp, so they will write a diary every evening.",
    "Our science teacher thinks the trip will change the way they see nature. \"I'm sure they'll come back with amazing photos – and a lot of mosquito bites!\""],
   q: [
    ["Where are the students going?", "to the Amazon rainforest", ["to the desert", "to the ocean", "to a volcano"]],
    ["What are they going to count?", "birds and monkeys", ["trees and flowers", "fish", "insects"]],
    ["Why will they write a diary?", "They won't have Wi-Fi.", ["The teacher wants it.", "It will rain.", "They will be bored."]]
   ] },
  l: [
   ["Tomorrow will be cloudy in the morning, with storms in the afternoon.", "When will there be storms?", "in the afternoon", ["in the morning", "at night", "all day"]],
   ["Boy: What are you going to do this weekend? Girl: I'm going to go camping by the lake.", "Where is she going camping?", "by the lake", ["in the forest", "in the desert", "at the beach"]],
   ["The whale shark is the biggest fish in the ocean. It can be 12 metres long.", "How long can it be?", "12 metres", ["20 metres", "2 metres", "120 metres"]],
   ["It's very hot. I'll get some water for everyone.", "What will the speaker get?", "water", ["ice cream", "hats", "food"]]
  ],
  w: { u: ["It will be sunny tomorrow.", "We are going to visit the beach.", "I won't forget your birthday."],
   o: ["Write your plans for the next holiday. Use be going to.", "Write five predictions about the planet in 2050. Use will and won't."] },
  p: [
   [["snow", "slow", "know", "now"], 3, "ow as in snow"],
   [["whale", "rain", "lake", "sand"], 3, "a as in whale"],
   [["forest", "storm", "north", "worm"], 3, "or sound"]
  ]
 }
});

/* ───────── Focus 2 ───────── */
put("focus-2", {
 4: {
  rm: "Present Perfect + <b>for</b> (a period: for ten years) / <b>since</b> (a point: since 2020): We<b>'ve lived</b> here <b>for</b> five years. · Future: <b>Present Continuous</b> = fixed arrangements (We<b>'re moving</b> on Saturday) · <b>be going to</b> = plans and intentions · <b>will</b> = predictions, decisions now. · <b>make</b> a mess / <b>do</b> the washing-up.",
  g: [
   ["We've lived in this flat ___ 2019.", "since", ["for", "from", "ago"], "A point in time → since."],
   ["My grandparents have had that sofa ___ thirty years.", "for", ["since", "during", "ago"], "A period → for."],
   ["How long ___ you known your neighbours?", "have", ["did", "are", "do"], "How long + Present Perfect."],
   ["We ___ to a new house on Saturday. The van is booked.", "are moving", ["will move", "move", "moved"], "Fixed arrangement → Present Continuous."],
   ["I think I ___ paint my room blue one day.", "will", ["am", "do", "going"], "Prediction / opinion → will."],
   ["Who's going to ___ the washing-up tonight?", "do", ["make", "have", "take"], "do the washing-up."],
   ["Sorry, I've ___ a mess in the kitchen.", "made", ["done", "had", "taken"], "make a mess."],
   ["She cleaned her room very ___.", "quickly", ["quick", "quicker", "quickness"], "How? → adverb: quickly."]
  ],
  vd: [
   ["A building with several flats.", "block of flats"],
   ["A room at the top of a house, under the roof.", "attic"],
   ["A room under a house, below the ground.", "basement"],
   ["Full of light, with big windows.", "bright"],
   ["Small, warm and comfortable.", "cosy"],
   ["The opposite of tidy.", "messy"],
   ["To put things back in the right place (phrasal verb).", "tidy up"],
   ["To start living in a new house (phrasal verb).", "move in"],
   ["To make a room look nicer with paint and new things.", "decorate"],
   ["The area outside a house where plants grow.", "garden"]
  ],
  r: { t: "A Tiny House", x: [
    "Emma and her parents have lived in a tiny house for two years. It's only 25 square metres, but it's bright and cosy, with a small attic where Emma sleeps.",
    "They have had to give away a lot of things since they moved in. \"Now we only keep what we really need,\" says her mum. Everyone does the housework, and nobody makes a mess – there's no space for it!",
    "Next year they are going to travel around the country with the house, because it's on wheels. Emma thinks it will be the adventure of her life."],
   q: [
    ["How long have they lived in the tiny house?", "for two years", ["since two years", "for 25 years", "for one month"]],
    ["Where does Emma sleep?", "in the attic", ["in the basement", "in the garden", "on the sofa"]],
    ["What are they going to do next year?", "travel with the house", ["move to a flat", "build a garden", "sell the house"]]
   ] },
  l: [
   ["Girl: How long have you had your dog? Boy: Since I was eight. So, for six years.", "How long has he had the dog?", "six years", ["eight years", "two years", "since last year"]],
   ["I'm meeting the estate agent at four. We're looking at a flat near the park.", "What time is the meeting?", "at four", ["at two", "at eight", "at fourteen"]],
   ["Mum: Your room is so messy! Tidy it up before dinner, please.", "What must the boy do?", "tidy his room", ["make dinner", "do the washing-up", "paint his room"]],
   ["Our new flat is on the tenth floor and has amazing views of the city.", "Which floor is the flat on?", "the tenth", ["the first", "the third", "the twelfth"]]
  ],
  w: { u: ["We have lived here since 2015.", "We are moving house next week.", "I always do my homework carefully."],
   o: ["Describe your home and how long you have lived there.", "Write about your plans and arrangements for next weekend."] },
  p: [
   [["since", "city", "cosy", "nice"], 2, "c as /s/"],
   [["house", "mouse", "down", "show"], 3, "ou / ow as in house"],
   [["attic", "flat", "make", "cat"], 2, "a as in flat"]
  ]
 },
 5: {
  rm: "First Conditional: <b>If</b> + Present Simple, <b>will</b> + verb: <b>If</b> you <b>study</b>, you<b>'ll pass</b>. · Time clauses: <b>when, as soon as, before, after, until</b> + Present Simple (not will): I'll call you <b>when</b> I <b>finish</b>. · Defining relative clauses: <b>who</b> (people), <b>which</b> (things), <b>where</b> (places), <b>that</b> (people / things).",
  g: [
   ["If you ___ hard, you'll pass the exam.", "study", ["will study", "studied", "studies"], "If + Present Simple."],
   ["If it rains, we ___ the trip.", "will cancel", ["cancel", "cancelled", "cancels"], "Result → will + verb."],
   ["I'll text you as soon as I ___ home.", "get", ["will get", "got", "getting"], "Time clause → Present Simple."],
   ["He won't go out ___ he finishes his project.", "until", ["if", "when will", "since"], "until = up to the moment."],
   ["The teacher ___ helped me most was Mr Ortiz.", "who", ["which", "where", "whose"], "People → who."],
   ["This is the library ___ I study every afternoon.", "where", ["which", "who", "when"], "Places → where."],
   ["I lost the book ___ you lent me.", "that", ["who", "where", "what"], "Things → that / which."],
   ["You ___ get good marks if you don't revise.", "won't", ["don't", "aren't", "not"], "Negative result → won't."]
  ],
  vd: [
   ["A school for students aged 11 to 18.", "secondary school"],
   ["To learn something by heart.", "memorise"],
   ["To find information in a dictionary (phrasal verb).", "look up"],
   ["To stop trying (phrasal verb).", "give up"],
   ["To receive marks in an exam: ___ good grades.", "get"],
   ["To become better at something.", "improve"],
   ["A piece of work you do at home and give to the teacher.", "assignment"],
   ["The list of subjects and times for the week.", "timetable"],
   ["Money a student gets to pay for studies.", "scholarship"],
   ["A person who studies at university.", "undergraduate"]
  ],
  r: { t: "Learning Online", x: [
    "Carlos lives in a village where there isn't a secondary school. For three years he has studied online with a teacher who lives in the city.",
    "Every morning he gets up early and checks his timetable. When he doesn't understand something, he looks it up or sends a message to his teacher. \"If I give up, I won't go to university,\" he says.",
    "Carlos wants to study engineering. If he gets good grades this year, he will apply for a scholarship. His family is very proud of him."],
   q: [
    ["Why does Carlos study online?", "There isn't a secondary school in his village.", ["He doesn't like school.", "He lives in the city.", "He is ill."]],
    ["What does he do when he doesn't understand?", "He looks it up or messages his teacher.", ["He gives up.", "He asks his family.", "He goes to the city."]],
    ["What will he do if he gets good grades?", "apply for a scholarship", ["stop studying", "move to the city", "become a teacher"]]
   ] },
  l: [
   ["If you finish early, you can start the reading on page forty.", "Which page is the reading on?", "40", ["14", "4", "44"]],
   ["The teacher who teaches us chemistry is from Argentina.", "Where is the chemistry teacher from?", "Argentina", ["Spain", "Mexico", "Chile"]],
   ["I'll go to the gym after I do my homework.", "What will the speaker do first?", "homework", ["go to the gym", "eat", "sleep"]],
   ["If I don't get a scholarship, I'll work for a year and then go to university.", "What will he do without a scholarship?", "work for a year", ["give up", "study online", "go abroad"]]
  ],
  w: { u: ["If you study, you will pass.", "This is the school where my mum worked.", "I will call you when I arrive."],
   o: ["Write five First Conditional sentences about your studies this year.", "Describe your ideal school using who, which and where."] },
  p: [
   [["give", "get", "go", "gym"], 3, "hard g vs. soft g"],
   [["school", "chemistry", "scholarship", "chair"], 3, "ch = /k/"],
   [["study", "until", "up", "university"], 3, "u as in up"]
  ]
 },
 6: {
  rm: "Second Conditional (imaginary): <b>If</b> + Past Simple, <b>would</b> + verb: <b>If</b> I <b>had</b> more money, I<b>'d</b> travel. If I <b>were</b> you, I<b>'d</b>… · Obligation and permission: <b>must / have to</b> (necessary), <b>don't have to</b> (not necessary), <b>mustn't / can't</b> (not allowed), <b>can / be allowed to</b> (permission). · <b>-ed</b> = how you feel (bored), <b>-ing</b> = what causes it (boring).",
  g: [
   ["If I ___ a pilot, I would travel the world.", "were", ["am", "will be", "would be"], "Second Conditional: If I were…"],
   ["If she had more time, she ___ get a part-time job.", "would", ["will", "can", "has"], "Result → would + verb."],
   ["What would you do if you ___ the lottery?", "won", ["win", "will win", "would win"], "If + Past Simple."],
   ["Doctors ___ work at night sometimes. It's part of the job.", "have to", ["don't have to", "mustn't", "can to"], "Necessary → have to."],
   ["You ___ wear a suit. Jeans are fine.", "don't have to", ["mustn't", "have to", "can't to"], "Not necessary → don't have to."],
   ["Employees ___ use their phones in the factory. It's dangerous.", "mustn't", ["don't have to", "must", "are allowed to"], "Not allowed → mustn't."],
   ["My job is so ___. I do the same thing every day.", "boring", ["bored", "bore", "boringly"], "What causes the feeling → -ing."],
   ["I was really ___ when I got the job!", "excited", ["exciting", "excite", "excitedly"], "How you feel → -ed."]
  ],
  vd: [
   ["A person who writes computer programs.", "software developer"],
   ["A person who helps people with legal problems.", "lawyer"],
   ["A person who looks after animals' health.", "vet"],
   ["Very hard and tiring work.", "demanding"],
   ["Money you get for working, per hour or per month.", "wages"],
   ["A meeting where an employer asks you questions for a job.", "job interview"],
   ["To ask officially for a job.", "apply"],
   ["The noun from 'employ': a person who works for a company.", "employee"],
   ["The noun from 'manage': a person in charge.", "manager"],
   ["Your knowledge and skills from past jobs.", "experience"]
  ],
  r: { t: "The Strangest Jobs", x: [
    "Would you like to be paid for sleeping? Some companies have to test new mattresses, so they employ 'professional sleepers'. They don't have to do anything – just sleep and write a report.",
    "Another unusual job is a golf ball diver. Divers collect lost balls from lakes on golf courses. It's a demanding job: the water is often cold and dark, and divers mustn't work alone.",
    "If I could choose, I'd be a chocolate taster. It sounds exciting, but tasters can't eat too much – they have to stay healthy to do their job well!"],
   q: [
    ["What do professional sleepers have to do?", "sleep and write a report", ["make mattresses", "sell beds", "test chocolate"]],
    ["Why is golf ball diving demanding?", "The water is cold and dark.", ["The balls are heavy.", "It's boring.", "The pay is low."]],
    ["What job would the writer choose?", "chocolate taster", ["golf ball diver", "professional sleeper", "doctor"]]
   ] },
  l: [
   ["Girl: What would you do if you didn't have to work? Man: I'd sail around the world.", "What would the man do?", "sail around the world", ["work more", "learn to cook", "stay at home"]],
   ["In this job you have to start at 6 a.m., but you can leave at two.", "When can they leave?", "at two", ["at six", "at ten", "at twelve"]],
   ["The interview was so tiring. They asked me questions for two hours!", "How long was the interview?", "two hours", ["two minutes", "half an hour", "twenty minutes"]],
   ["You aren't allowed to take photos inside the factory.", "What can't you do?", "take photos", ["talk", "eat", "walk"]]
  ],
  w: { u: ["If I had a car, I would drive to work.", "You don't have to wear a tie.", "The film was really boring."],
   o: ["Write about your dream job and the rules of that job (have to / don't have to / mustn't).", "What would you do if you were the head of your school? Write five sentences."] },
  p: [
   [["would", "could", "should", "cloud"], 3, "ou as in would"],
   [["bored", "excited", "interested", "wanted"], 0, "-ed: /d/ vs. /ɪd/"],
   [["lawyer", "law", "saw", "low"], 3, "aw sound"]
  ]
 },
 7: {
  rm: "Passive = <b>be</b> + past participle: Present: These shoes <b>are made</b> in Italy. Past: The shop <b>was opened</b> in 1990. <b>by</b> = who did it. · Quantifiers: <b>too much</b> (uncountable) / <b>too many</b> (countable) / <b>(not) enough</b>, <b>a lot of, a few, a little</b>. · Indefinite pronouns: <b>someone, anything, nowhere, everybody</b>.",
  g: [
   ["Millions of phones ___ every year.", "are sold", ["sell", "are sell", "sold"], "Present passive: are + past participle."],
   ["This shopping centre ___ in 2015.", "was built", ["built", "is built", "was build"], "Past passive: was + past participle."],
   ["The Mona Lisa was painted ___ Leonardo da Vinci.", "by", ["from", "of", "with"], "Agent → by."],
   ["There are ___ people in this shop. Let's leave.", "too many", ["too much", "enough", "a little"], "Countable → too many."],
   ["I can't buy it. I haven't got ___ money.", "enough", ["too many", "a few", "many"], "not … enough = less than necessary."],
   ["You spend ___ time online.", "too much", ["too many", "a few", "enough of"], "Uncountable → too much."],
   ["Is there ___ I can do to help?", "anything", ["something", "nothing", "anywhere"], "Questions → anything."],
   ["I looked for my size, but it was ___. They had none.", "nowhere", ["anywhere", "somewhere", "everywhere"], "No place → nowhere."]
  ],
  vd: [
   ["A shop that sells medicine.", "chemist's"],
   ["A big shop that sells many different things on several floors.", "department store"],
   ["A paper you get after you pay.", "receipt"],
   ["A lower price than usual.", "discount"],
   ["To give something back to a shop and get your money.", "return"],
   ["To put on clothes in a shop to see if they fit.", "try on"],
   ["Money in coins and notes.", "cash"],
   ["Not expensive; good value.", "cheap"],
   ["A period when shops sell things at lower prices.", "sale"],
   ["A person who buys things in a shop.", "customer"]
  ],
  r: { t: "Second-Hand Is the New Cool", x: [
    "Every year, millions of clothes are thrown away. Many of them are only worn a few times. Now, young people are changing that: second-hand shopping is more popular than ever.",
    "Ana, sixteen, buys almost all her clothes in charity shops and on apps. \"You don't need much money,\" she says. \"Someone else's old jacket can be your new favourite.\"",
    "Some experts say we still buy too many things. Their advice: before you buy anything, ask yourself if you really need it – and if it was made in a fair way."],
   q: [
    ["What happens to many clothes?", "They are thrown away after a few uses.", ["They are sold again.", "They are given to charity.", "They are made by hand."]],
    ["Where does Ana buy her clothes?", "in charity shops and on apps", ["in department stores", "online only", "at the market"]],
    ["What is the experts' advice?", "Ask if you really need it.", ["Buy more clothes.", "Only buy new things.", "Use cards, not cash."]]
   ] },
  l: [
   ["Customer: Can I return these trainers? Assistant: Yes, if you have the receipt.", "What does the customer need?", "the receipt", ["a card", "the box", "cash"]],
   ["Everything in the store is twenty percent off until Sunday.", "How much is the discount?", "20%", ["12%", "2%", "50%"]],
   ["This jacket was designed in Spain but it was made in Portugal.", "Where was it made?", "Portugal", ["Spain", "Italy", "Mexico"]],
   ["I wanted the blue shirt, but there weren't any in my size.", "What was the problem?", "no shirts in her size", ["too expensive", "wrong colour", "shop closed"]]
  ],
  w: { u: ["These shoes were made in Italy.", "There are too many people here.", "Is there anything I can do?"],
   o: ["Describe a product you own: where it was made and how it is used.", "Write about your shopping habits. Use too much, too many and enough."] },
  p: [
   [["receipt", "listen", "island", "return"], 3, "silent letters"],
   [["cheap", "chemist", "change", "choose"], 1, "ch = /k/ in chemist"],
   [["sale", "pay", "made", "bag"], 3, "a as in sale"]
  ]
 },
 8: {
  rm: "Past Perfect = <b>had</b> + past participle: an action before another past action: When I arrived, the film <b>had</b> already <b>started</b>. · Reported speech (one tense back): \"I <b>am</b> tired.\" → She said (that) she <b>was</b> tired. \"I <b>can't</b> run.\" → He said he <b>couldn't</b> run. · <b>say</b> (something) / <b>tell</b> (someone).",
  g: [
   ["When we got to the hospital, the doctor ___ already left.", "had", ["has", "was", "did"], "Earlier past → had + past participle."],
   ["She was tired because she ___ badly the night before.", "had slept", ["has slept", "slept had", "was sleeping"], "Past Perfect explains a past situation."],
   ["\"I feel sick.\" → He said he ___ sick.", "felt", ["feels", "has felt", "feel"], "Reported speech: Present → Past."],
   ["\"I can't come.\" → She said she ___ come.", "couldn't", ["can't", "won't", "doesn't"], "can't → couldn't."],
   ["The doctor ___ me to rest for three days.", "told", ["said", "spoke", "talked"], "tell + person."],
   ["He ___ that he had a headache.", "said", ["told", "told me to", "spoke"], "say + that."],
   ["I ___ never seen a cast before I broke my arm.", "had", ["have", "was", "did"], "Past Perfect: had never seen."],
   ["You should ___ smoking. It's bad for you.", "give up", ["give in", "take up", "get up"], "give up = stop."]
  ],
  vd: [
   ["A high temperature when you are ill.", "fever"],
   ["A pain in your head.", "headache"],
   ["When your nose is blocked and you sneeze.", "a cold"],
   ["Feeling that you are going to vomit.", "sick"],
   ["A doctor's note that says what medicine you need.", "prescription"],
   ["To start doing a new sport or hobby (phrasal verb).", "take up"],
   ["To recover after an illness (phrasal verb).", "get over"],
   ["A place with a pool where you can swim.", "swimming pool"],
   ["A place where you can do exercise with machines.", "gym"],
   ["An area with a net where you hit a ball with a racket.", "tennis court"]
  ],
  r: { t: "From the Sofa to the Marathon", x: [
    "Two years ago, Mr. Díaz couldn't run for the bus. He had spent years working long hours and he had never done any sport. His doctor told him he needed to change.",
    "So he took up running. At first he could only run for five minutes, but he didn't give up. He also started eating better and sleeping more.",
    "Last month he ran his first marathon. When he crossed the finish line, his family was waiting for him. He told reporters that it had been the hardest – and best – day of his life."],
   q: [
    ["Why couldn't Mr. Díaz run two years ago?", "He had never done any sport.", ["He had broken his leg.", "He was too old.", "He had a fever."]],
    ["What did his doctor tell him?", "that he needed to change", ["to stop working", "to take medicine", "to run a marathon"]],
    ["What did he say to reporters?", "It had been the hardest and best day.", ["He was very tired.", "He would never run again.", "He had lost the race."]]
   ] },
  l: [
   ["Doctor: You've got a fever. Take this twice a day and stay in bed for two days.", "How many times a day?", "twice", ["once", "three times", "four times"]],
   ["She said she had already eaten, so she didn't come to lunch.", "Why didn't she come to lunch?", "She had already eaten.", ["She was sick.", "She was busy.", "She didn't like the food."]],
   ["The new sports centre has a swimming pool, a gym and two tennis courts.", "How many tennis courts?", "two", ["one", "three", "four"]],
   ["Boy: I've had a headache all day. Mum: You should drink more water.", "What does Mum suggest?", "drink more water", ["take medicine", "go to bed", "see a doctor"]]
  ],
  w: { u: ["When I arrived, the class had started.", "She said she was tired.", "The doctor told me to rest."],
   o: ["Write about a time you were ill. What had happened before?", "Report a conversation with a friend about health. Use said and told."] },
  p: [
   [["fever", "theme", "even", "head"], 3, "e as in fever"],
   [["cough", "rough", "enough", "though"], 3, "ough = /ʌf/"],
   [["sick", "kick", "ill", "like"], 3, "i as in sick"]
  ]
 }
});
})(window.MOVA_BQ);
