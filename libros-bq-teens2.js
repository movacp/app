/* MOVA · Banco de preguntas por libro (Teens) · parte 2 (v147)
   Completa las unidades que faltaban de Focus 1, Focus 2 y High Note 1
   (mismo formato que libros-bq-teens.js) para Monthly Quiz y Worksheets.
   Debe cargarse DESPUÉS de libros-bq-teens.js. */
(function(B){
function put(b,o){B[b]=B[b]||{};for(var k in o){if(!B[b][k])B[b][k]=o[k];}}
function add(b,n,k,arr){var u=B[b]&&B[b][n];if(!u)return;var seen={};(u[k]||[]).forEach(function(x){seen[x[0]]=1;});u[k]=(u[k]||[]).concat(arr.filter(function(x){return !seen[x[0]];}));}

/* ───────── Focus 1 ───────── */
put("focus-1", {
 0: {
  rm: "<b>to be</b>: I <b>am</b> · you / we / they <b>are</b> · he / she / it <b>is</b>. · <b>have got</b>: I <b>have got</b> / she <b>has got</b>. · <b>there is</b> + singular / <b>there are</b> + plural. · <b>can / can't</b> + verb. · Possessive <b>'s</b>: my sister<b>'s</b> bag.",
  g: [
   ["My friends ___ from Brazil.", "are", ["is", "am", "be"], "they → are."],
   ["___ your teacher from London?", "Is", ["Are", "Am", "Do"], "he / she → Is…?"],
   ["She ___ got two brothers.", "has", ["have", "is", "had"], "she → has got."],
   ["There ___ three books on the desk.", "are", ["is", "be", "has"], "Plural → there are."],
   ["I ___ swim, but I can't dive.", "can", ["can't", "am", "do"], "Ability → can."],
   ["This is ___ new phone. I love it!", "my", ["me", "I", "mine"], "I → my (possessive adjective)."],
   ["___ are my shoes over there.", "Those", ["That", "This", "It"], "Plural, far → those."],
   ["That's ___ bike. It's red.", "Tom's", ["Toms", "Tom", "Toms'"], "Possessive 's."],
   ["We've got two ___ in our class.", "boxes", ["boxs", "boxies", "box"], "-x → -es."],
   ["Please ___ your books on page 12.", "open", ["opens", "opening", "to open"], "Imperative: base form."]
  ],
  vd: [
   ["A person from Mexico.", "Mexican"], ["A person from Brazil.", "Brazilian"], ["A person from Japan.", "Japanese"],
   ["A person from Spain.", "Spanish"], ["The number after nineteen.", "twenty"], ["The number 100.", "a hundred"],
   ["You write in it at school.", "notebook"], ["You use it to delete mistakes.", "rubber"], ["A list of school lessons and times.", "timetable"],
   ["The opposite of 'open the door'.", "close"]
  ],
  w: { u: ["She has got two brothers.", "There are twenty students in my class.", "Can you speak Japanese?"], o: ["Introduce yourself: name, age, nationality and three things you can do.", "Describe your classroom. Use there is / there are."] }
 },
 3: {
  rm: "<b>Present Continuous</b>: am / is / are + verb<b>-ing</b> → actions happening now or temporary situations: <i>She's working in Madrid this month.</i> · <b>Present Simple</b> → habits and routines: <i>She usually works in an office.</i> · Time words: <b>now, at the moment, today</b> (continuous) · <b>usually, every day, often</b> (simple).",
  g: [
   ["Listen! The baby ___.", "is crying", ["cries", "cry", "crying"], "Now → Present Continuous."],
   ["My mum ___ in a hospital. She's a nurse.", "works", ["is working", "work", "working"], "Permanent job → Present Simple."],
   ["They ___ dinner at the moment.", "are having", ["have", "has", "having"], "At the moment → continuous."],
   ["I ___ to school by bus every day.", "go", ["am going", "goes", "going"], "Every day → simple."],
   ["Why ___ you laughing?", "are", ["do", "is", "does"], "Continuous question: are you …ing?"],
   ["He ___ wearing a uniform today.", "isn't", ["doesn't", "don't", "aren't"], "Negative continuous: isn't + -ing."],
   ["What ___ your dad do? — He's a chef.", "does", ["is", "do", "are"], "Job question: What does he do?"],
   ["This week I ___ at my aunt's house.", "am staying", ["stay", "stays", "staying"], "Temporary → continuous."],
   ["She ___ like working at weekends.", "doesn't", ["isn't", "don't", "aren't"], "Present Simple negative: doesn't."],
   ["Look! Our teacher ___ a funny hat.", "is wearing", ["wears", "wear", "wearing"], "Look! → continuous."]
  ],
  vd: [
   ["A person who looks after sick people in a hospital.", "nurse"], ["A person who cooks in a restaurant.", "chef"],
   ["A person who designs buildings.", "architect"], ["A person who repairs cars.", "mechanic"],
   ["A person who helps people with legal problems.", "lawyer"], ["A person who fixes water pipes.", "plumber"],
   ["A person who serves food in a restaurant.", "waiter"], ["A person who looks after animals' health.", "vet"],
   ["Money you get for your work.", "salary"], ["To give lessons to students.", "teach"]
  ],
  w: { u: ["She is working in London this month.", "My dad works in a big hospital.", "What are you doing right now?"], o: ["Describe the job of someone in your family. What does he / she do every day?", "Look around you. Write five things people are doing at the moment."] }
 },
 4: {
  rm: "Comparatives: short adjectives <b>-er than</b> (taller than) · long adjectives <b>more … than</b> (more intelligent than). Superlatives: <b>the -est</b> / <b>the most</b>. Irregular: good → better → the best · bad → worse → the worst. · <b>have to</b> (necessary) / <b>don't have to</b> (not necessary): <i>I have to wear a uniform. We don't have to study on Sundays.</i>",
  g: [
   ["My brother is ___ than me.", "taller", ["tallest", "more tall", "tall"], "Short adjective → -er than."],
   ["This is the ___ film I've ever seen.", "funniest", ["funnier", "most funny", "funny"], "funny → the funniest."],
   ["Maths is ___ than History for me.", "more difficult", ["difficulter", "most difficult", "the more difficult"], "Long adjective → more … than."],
   ["She's the ___ student in the class.", "best", ["better", "goodest", "most good"], "good → the best."],
   ["Today is ___ than yesterday. It's raining a lot!", "worse", ["badder", "worst", "more bad"], "bad → worse."],
   ["We ___ wear a uniform at my school. It's a rule.", "have to", ["don't have to", "has to", "haves to"], "Obligation → have to."],
   ["You ___ bring food. There's a café.", "don't have to", ["have to", "doesn't have to", "mustn't to"], "Not necessary → don't have to."],
   ["___ she have to get up early?", "Does", ["Do", "Is", "Has"], "she → Does … have to?"],
   ["He ___ to work on Saturdays. He's free.", "doesn't have", ["don't have", "hasn't", "isn't have"], "he → doesn't have to."],
   ["My grandpa is the ___ person in my family.", "oldest", ["older", "most old", "old"], "old → the oldest."]
  ],
  vd: [
   ["Hair that is not straight.", "curly"], ["Not tall.", "short"], ["Happy to give and share.", "generous"],
   ["Always tells the truth.", "honest"], ["Nervous when you meet new people.", "shy"], ["Doesn't want to work.", "lazy"],
   ["Hair on a man's face, under his mouth.", "beard"], ["You wear it on your head.", "cap"],
   ["You wear them on your feet for sport.", "trainers"], ["To start a new life with your husband or wife.", "get married"]
  ],
  w: { u: ["My sister is taller than me.", "You don't have to wear a uniform.", "She is the most generous person I know."], o: ["Compare two people in your family: appearance and personality.", "Write about the rules at your school. What do you have to / don't you have to do?"] }
 },
 5: {
  rm: "<b>must</b> (strong obligation / rule) · <b>mustn't</b> (prohibited): <i>You mustn't use your phone in class.</i> · <b>should / shouldn't</b> (advice): <i>You should study more.</i> · Past of <b>to be</b>: I / he / she / it <b>was</b>, you / we / they <b>were</b>. Past of <b>can</b>: <b>could / couldn't</b>.",
  g: [
   ["You ___ use your phone during the exam. It's not allowed.", "mustn't", ["must", "should", "don't have to"], "Prohibited → mustn't."],
   ["You look tired. You ___ go to bed earlier.", "should", ["mustn't", "shouldn't", "can't"], "Advice → should."],
   ["Students ___ arrive on time. It's a school rule.", "must", ["mustn't", "shouldn't", "could"], "Rule → must."],
   ["You ___ eat so much sugar. It's bad for you.", "shouldn't", ["should", "must", "can"], "Negative advice → shouldn't."],
   ["I ___ at home yesterday afternoon.", "was", ["were", "am", "be"], "I → was."],
   ["We ___ late for school this morning.", "were", ["was", "are", "been"], "we → were."],
   ["___ your teacher happy with your test?", "Was", ["Were", "Did", "Is"], "he / she → Was…?"],
   ["When I was five, I ___ read.", "couldn't", ["can't", "wasn't", "don't"], "Past of can't → couldn't."],
   ["She ___ swim when she was four. She was very good!", "could", ["can", "was", "couldn't"], "Past ability → could."],
   ["They ___ at school last Friday. It was a holiday.", "weren't", ["wasn't", "didn't", "aren't"], "they → weren't."]
  ],
  vd: [
   ["A school where students live and sleep.", "boarding school"], ["A school you pay for.", "private school"],
   ["The person in charge of a school.", "head teacher"], ["To not pass an exam.", "fail"], ["To be successful in an exam.", "pass"],
   ["The points or letter you get for your work.", "mark"], ["To study again before an exam.", "revise"],
   ["To copy answers from someone in an exam.", "cheat"], ["Clothes all students must wear.", "uniform"], ["Work you do at home for school.", "homework"]
  ],
  w: { u: ["You mustn't use your phone in class.", "You should revise for the exam.", "I couldn't swim when I was five."], o: ["Give advice to a new student at your school. Use should and must.", "Describe your first day at school. Where were you? What could you do?"] }
 },
 6: {
  rm: "<b>Past Simple</b>: regular verbs <b>+ed</b> (played, studied, stopped) · irregular verbs (go → went, win → won, have → had). Negative: <b>didn't</b> + verb. Questions: <b>Did</b> + subject + verb? <i>Did you win? — Yes, I did.</i> · <b>go</b> + -ing sports (go swimming) · <b>play</b> + ball games (play tennis) · <b>do</b> + other activities (do karate).",
  g: [
   ["Our team ___ the match last Saturday.", "won", ["winned", "win", "wins"], "win → won (irregular)."],
   ["I ___ football with my friends yesterday.", "played", ["play", "plaied", "playing"], "Regular verb: +ed."],
   ["She ___ go to the gym last week.", "didn't", ["doesn't", "wasn't", "don't"], "Past negative: didn't + verb."],
   ["___ you watch the final on TV?", "Did", ["Do", "Were", "Was"], "Past question: Did…?"],
   ["What time did the race ___?", "start", ["started", "starts", "starting"], "After did → base form."],
   ["We ___ swimming every summer when I was a child.", "went", ["goed", "go", "were go"], "go → went."],
   ["My cousin does ___ every Tuesday.", "karate", ["tennis", "swimming", "football"], "do + karate."],
   ["They play ___ at the weekend.", "basketball", ["judo", "cycling", "yoga"], "play + ball games."],
   ["He ___ a goal in the last minute!", "scored", ["score", "scoring", "scorred"], "Regular: score → scored."],
   ["I'm not interested ___ ice hockey.", "in", ["on", "at", "of"], "interested in."]
  ],
  vd: [
   ["A person who plays football.", "footballer"], ["A person who rides a bike in races.", "cyclist"], ["A person who swims in competitions.", "swimmer"],
   ["The person who controls a football match.", "referee"], ["The person who trains a team.", "coach"], ["A place where you play tennis.", "court"],
   ["A big building where people watch football.", "stadium"], ["To be the best in a game.", "win"], ["To not win.", "lose"], ["I really like it: I'm ___ about it.", "crazy"]
  ],
  w: { u: ["Did you watch the match last night?", "We didn't win the game.", "She went swimming on Saturday."], o: ["Write about a sports event you saw or played in. What happened?", "Write about sports you like and don't like. Use love, like, can't stand."] }
 },
 7: {
  rm: "<b>Present Perfect</b>: have / has + past participle. Experiences: <b>Have you ever</b> been to Paris? · I've <b>never</b> flown. · <b>just</b> (a moment ago): I've just arrived. · <b>already</b> (before now): She's already packed. · <b>yet</b> (questions / negatives, at the end): Have you finished yet? I haven't finished yet.",
  g: [
   ["Have you ever ___ to Cancún?", "been", ["went", "go", "gone to"], "Experience: have been."],
   ["I've ___ eaten sushi. I'd like to try it.", "never", ["ever", "yet", "already"], "never = at no time."],
   ["She ___ visited London three times.", "has", ["have", "is", "did"], "she → has."],
   ["We've ___ arrived at the hotel. We're so tired!", "just", ["yet", "ever", "never"], "A moment ago → just."],
   ["Have you packed your bag ___?", "yet", ["already", "just", "ever"], "Questions → yet at the end."],
   ["They've ___ bought the tickets, so we can go.", "already", ["yet", "ever", "never"], "Before now → already."],
   ["He hasn't checked in ___.", "yet", ["already", "just", "ever"], "Negatives → yet."],
   ["I have ___ my passport! I can't find it.", "lost", ["lose", "losed", "losing"], "lose → lost."],
   ["___ your parents ever flown in a helicopter?", "Have", ["Has", "Did", "Are"], "they → Have…?"],
   ["My brother has never ___ abroad.", "travelled", ["travel", "travelling", "travels"], "Past participle: travelled."]
  ],
  vd: [
   ["The document you need to travel to another country.", "passport"], ["Bags and cases you take on a trip.", "luggage"],
   ["A cheap place to stay, often for young people.", "hostel"], ["A place to stay in a tent.", "campsite"],
   ["To arrive at a hotel and get your key.", "check in"], ["A journey on a ship for a holiday.", "cruise"],
   ["Something you buy to remember a place.", "souvenir"], ["Visiting famous places in a city.", "sightseeing"],
   ["A person who visits places on holiday.", "tourist"], ["In another country.", "abroad"]
  ],
  w: { u: ["Have you ever been to Paris?", "I have just arrived at the hotel.", "She hasn't packed her bag yet."], o: ["Write about places you have and haven't visited. Use ever and never.", "You are on holiday. Write a message: what have you already done? What haven't you done yet?"] }
 },
 8: {
  rm: "<b>will</b> + verb: predictions and quick decisions: <i>It will be hot tomorrow. I'll help you!</i> · Negative: <b>won't</b>. · <b>be going to</b> + verb: plans and intentions: <i>We're going to visit the zoo.</i> · Predictions with evidence: <i>Look at the clouds! It's going to rain.</i>",
  g: [
   ["Look at those black clouds! It ___ rain.", "is going to", ["will", "going to", "is going"], "Evidence now → be going to."],
   ["I think people ___ live on Mars one day.", "will", ["are going", "going to", "won't to"], "Opinion / prediction → will."],
   ["We ___ visit the national park next weekend. We've got the tickets.", "are going to", ["will", "go to", "are go"], "Plan → be going to."],
   ["It's cold. — Wait, I ___ close the window.", "'ll", ["'m going to", "am", "won't"], "Quick decision → I'll."],
   ["Polar bears ___ survive if the ice melts.", "won't", ["will", "don't", "aren't"], "Negative prediction → won't."],
   ["___ it be sunny tomorrow?", "Will", ["Is", "Does", "Are"], "Question → Will…?"],
   ["What ___ you going to do this summer?", "are", ["will", "do", "is"], "be going to: are you going to…?"],
   ["She isn't going ___ camping this year.", "to go", ["go", "going", "will go"], "be going to + verb."],
   ["Tomorrow will ___ windy in the mountains.", "be", ["is", "being", "to be"], "will + base form."],
   ["I'm going to ___ a photo of that eagle!", "take", ["took", "taking", "takes"], "going to + base form."]
  ],
  vd: [
   ["A very high hill.", "mountain"], ["A large area of trees.", "forest"], ["A big, dry area with lots of sand.", "desert"],
   ["A large area of water with land all around it.", "lake"], ["A piece of land with water all around it.", "island"],
   ["A big cat with orange and black stripes.", "tiger"], ["A large bird that hunts other animals.", "eagle"],
   ["A very strong wind with rain.", "storm"], ["Light and loud noise in a storm: thunder and ___.", "lightning"], ["Frozen water that falls as white flakes.", "snow"]
  ],
  w: { u: ["It is going to rain this afternoon.", "I think it will be sunny tomorrow.", "We are going to visit the zoo."], o: ["Write your plans for the next holidays. Use be going to.", "How will the world be in 2050? Write five predictions with will / won't."] }
 }
});

/* ───────── Focus 2 ───────── */
put("focus-2", {
 4: {
  rm: "<b>Present Perfect + for / since</b>: <b>for</b> + period (for two years) · <b>since</b> + starting point (since 2020). <i>How long have you lived here?</i> · Future: <b>Present Continuous</b> (fixed arrangements) · <b>be going to</b> (plans) · <b>will</b> (predictions, quick decisions). · Adverbs: quick → quick<b>ly</b>, good → <b>well</b>, hard → <b>hard</b>.",
  g: [
   ["We've lived in this flat ___ five years.", "for", ["since", "from", "during"], "Period → for."],
   ["She's had her bedroom painted pink ___ March.", "since", ["for", "from", "ago"], "Starting point → since."],
   ["How long ___ you known your neighbours?", "have", ["did", "do", "are"], "How long have you known…?"],
   ["I'm ___ my cousins on Saturday. We've arranged it.", "seeing", ["see", "will see", "saw"], "Fixed arrangement → Present Continuous."],
   ["We ___ paint the kitchen next month. That's the plan.", "are going to", ["will", "are", "going"], "Plan → be going to."],
   ["I'm sure you ___ love the new house.", "will", ["are going", "are", "do"], "Prediction (opinion) → will."],
   ["He drives very ___. I'm scared!", "fast", ["fastly", "quick", "good"], "fast → fast (adverb)."],
   ["She speaks English really ___.", "well", ["good", "goodly", "best"], "good → well."],
   ["They opened the door ___ so the baby didn't wake up.", "quietly", ["quiet", "quietlly", "quieter"], "quiet → quietly."],
   ["My dad has worked from home ___ the pandemic.", "since", ["for", "ago", "during"], "Since + event / starting point."]
  ],
  vd: [
   ["A room under the house, below ground.", "basement"], ["A room at the top of a house, under the roof.", "attic"],
   ["A house joined to another house on one side.", "semi-detached"], ["Full of light from the sun.", "bright"],
   ["Big, with a lot of space.", "spacious"], ["Small and comfortable.", "cosy"], ["___ the bed: put the sheets tidy.", "make"],
   ["___ the washing-up: wash the dishes.", "do"], ["To arrive and start living in a new house.", "move in"], ["To make a place tidy.", "tidy up"]
  ],
  w: { u: ["We have lived here for ten years.", "I'm meeting my friends on Saturday.", "She sings really well."], o: ["Describe your dream house: rooms, furniture and why you like it.", "Write about your plans and arrangements for next weekend."] }
 },
 5: {
  rm: "<b>First Conditional</b>: <b>If</b> + Present Simple, <b>will</b> + verb: <i>If you study, you'll pass.</i> · Future time clauses: <b>when, as soon as, before, after, until</b> + Present Simple (not will): <i>I'll call you when I arrive.</i> · <b>Defining relative clauses</b>: <b>who</b> (people), <b>which</b> (things), <b>where</b> (places), <b>whose</b> (possession), <b>that</b> (people / things).",
  g: [
   ["If you ___ hard, you'll pass the exam.", "study", ["will study", "studied", "studies"], "If + Present Simple."],
   ["If it rains, we ___ stay at home.", "will", ["would", "are", "do"], "Result → will."],
   ["I'll text you as soon as I ___ home.", "get", ["will get", "got", "getting"], "Time clause → Present Simple."],
   ["She won't go out ___ she finishes her project.", "until", ["if", "when", "since"], "until = up to the moment."],
   ["The teacher ___ teaches us Physics is very patient.", "who", ["which", "where", "whose"], "People → who."],
   ["This is the book ___ helped me pass my exam.", "which", ["who", "where", "whose"], "Things → which."],
   ["That's the school ___ my mum studied.", "where", ["which", "who", "when"], "Places → where."],
   ["He's the student ___ dad is a famous scientist.", "whose", ["who", "who's", "which"], "Possession → whose."],
   ["If you don't revise, you ___ get a good mark.", "won't", ["don't", "wouldn't", "aren't"], "Negative result → won't."],
   ["What will you do if you ___ the bus?", "miss", ["will miss", "missed", "misses"], "If + Present Simple."]
  ],
  vd: [
   ["A university course you do after school.", "degree"], ["Money given to a good student to pay for studies.", "scholarship"],
   ["To learn something by heart.", "memorise"], ["The final exam result you get: a ___.", "grade"],
   ["To get the qualification at the end of studies.", "graduate"], ["To join a course officially.", "enrol"],
   ["To continue doing something: ___ on.", "carry"], ["To have a good relationship with someone: get ___ with.", "on"],
   ["To stop doing a course before the end: drop ___.", "out"], ["To get a better mark than before: ___ better.", "get"]
  ],
  w: { u: ["If you study hard, you will pass.", "I'll call you when I get home.", "She is the teacher who helped me."], o: ["Write about your plans after school. Use when, if and as soon as.", "Describe your perfect teacher. Use who, which and where."] }
 },
 6: {
  rm: "<b>-ed / -ing adjectives</b>: <b>-ed</b> = how you feel (I'm bored), <b>-ing</b> = what causes it (the film is boring). · <b>Second Conditional</b> (imaginary): <b>If</b> + Past Simple, <b>would</b> + verb: <i>If I had more money, I'd buy a car.</i> <i>If I were you, I'd…</i> · Obligation and permission: <b>must, have to, can, be allowed to</b>; <b>don't have to</b> = not necessary; <b>mustn't / can't</b> = not allowed.",
  g: [
   ["I'm ___ because I've got nothing to do.", "bored", ["boring", "bore", "bores"], "Feeling → -ed."],
   ["The job interview was really ___.", "tiring", ["tired", "tire", "tiringly"], "Cause → -ing."],
   ["If I ___ a millionaire, I'd travel the world.", "were", ["am", "will be", "would be"], "Second Conditional: If I were…"],
   ["If she had more time, she ___ learn Chinese.", "would", ["will", "does", "is"], "Result → would."],
   ["What would you do if you ___ your job?", "lost", ["lose", "will lose", "would lose"], "If + Past Simple."],
   ["We ___ wear jeans at work. It's against the rules.", "aren't allowed to", ["don't have to", "are allowed to", "must"], "Not permitted → aren't allowed to."],
   ["You ___ work at weekends. It's optional.", "don't have to", ["mustn't", "can't", "have to"], "Not necessary → don't have to."],
   ["Nurses ___ work at night sometimes.", "have to", ["don't have to", "are allowed", "mustn't"], "Obligation → have to."],
   ["I was ___ when I heard the news!", "amazed", ["amazing", "amaze", "amazes"], "Feeling → -ed."],
   ["If I were you, I ___ apply for that job.", "would", ["will", "am", "did"], "Advice: If I were you, I'd…"]
  ],
  vd: [
   ["Money you earn every month.", "salary"], ["Not permanent; for a short time.", "temporary"], ["To write and send a form to ask for a job.", "apply"],
   ["A meeting where you answer questions to get a job.", "interview"], ["Doing the same things every day; not interesting.", "repetitive"],
   ["Needing a lot of physical effort.", "demanding"], ["To lose your job because you did something wrong.", "fired"],
   ["Time when you are not working but still paid.", "holiday"], ["A person who works for a company.", "employee"], ["A person who designs the inside of buildings.", "designer"]
  ],
  w: { u: ["If I were you, I would apply.", "We aren't allowed to use phones.", "The film was really boring."], o: ["What would you do if you were the head of your school? Write five sentences.", "Describe a job you'd like to do. What do you have to do in that job?"] }
 },
 7: {
  rm: "<b>Indefinite pronouns</b>: some- (affirmative), any- (questions / negatives), no-, every-: someone, anything, nowhere, everybody. · <b>The Passive</b>: be + past participle: <i>English is spoken here. The shop was opened in 1990.</i> · Quantifiers: <b>a lot of / many</b> (countable), <b>much</b> (uncountable), <b>a few</b> (countable), <b>a little</b> (uncountable), <b>too many / too much</b>.",
  g: [
   ["Is there ___ in the fridge? I'm hungry.", "anything", ["something", "nothing", "everything"], "Question → anything."],
   ["___ called you while you were out.", "Someone", ["Anyone", "No one", "Anything"], "Affirmative → someone."],
   ["I looked everywhere, but my keys were ___.", "nowhere", ["anywhere", "somewhere", "everywhere"], "Negative meaning → nowhere."],
   ["These trainers ___ made in Vietnam.", "are", ["is", "were make", "have"], "Plural passive: are made."],
   ["The shopping centre ___ opened in 2015.", "was", ["is", "were", "has"], "Past passive: was opened."],
   ["Coffee ___ grown in Colombia.", "is", ["are", "be", "has"], "Present passive: is grown."],
   ["There isn't ___ milk left.", "much", ["many", "a few", "lots"], "Uncountable negative → much."],
   ["How ___ shops are there in your town?", "many", ["much", "a little", "lot"], "Countable → many."],
   ["I spent ___ money on clothes. Now I'm broke!", "too much", ["too many", "a few", "enough many"], "Uncountable → too much."],
   ["Only ___ people came to the sale.", "a few", ["a little", "much", "a lot"], "Countable, small number → a few."]
  ],
  vd: [
   ["A piece of paper that shows what you paid.", "receipt"], ["A time when shops sell things cheaper.", "sale"],
   ["A reduction in price.", "discount"], ["To take something back to the shop.", "return"], ["To give money back to a customer.", "refund"],
   ["A shop that sells medicines.", "chemist's"], ["A shop that sells meat.", "butcher's"], ["To try clothes to see if they fit: try ___.", "on"],
   ["The place where you pay in a shop.", "checkout"], ["To buy things in the internet.", "online shopping"]
  ],
  w: { u: ["This phone was made in China.", "Is there anything to eat?", "There aren't many shops here."], o: ["Write about your favourite shop. What is sold there?", "Describe a shopping problem you had. Use refund, receipt and return."] }
 },
 8: {
  rm: "<b>Past Perfect</b>: had + past participle → an action before another past action: <i>When I arrived, the film had started.</i> · <b>Reported speech</b>: one tense back: \"I'm tired\" → She said (that) she <b>was</b> tired. \"I will help\" → He said he <b>would</b> help. say / tell: He <b>told me</b> that… · Phrasal verbs: <b>give up, look after, work out, cut down on</b>.",
  g: [
   ["When we got to the station, the train ___ left.", "had", ["has", "was", "did"], "Earlier past action → had + participle."],
   ["She was tired because she ___ slept well.", "hadn't", ["didn't", "hasn't", "wasn't"], "Past Perfect negative: hadn't."],
   ["\"I feel sick.\" → He said he ___ sick.", "felt", ["feels", "feel", "has felt"], "Present → past."],
   ["\"I will see a doctor.\" → She said she ___ see a doctor.", "would", ["will", "can", "is"], "will → would."],
   ["The doctor ___ me to stay in bed.", "told", ["said", "say", "says"], "tell + person."],
   ["She ___ that she had a headache.", "said", ["told", "tell", "told me to"], "say (that)…"],
   ["I've decided to give ___ sugar.", "up", ["on", "off", "out"], "give up = stop."],
   ["He works ___ at the gym three times a week.", "out", ["up", "on", "off"], "work out = do exercise."],
   ["You should cut down ___ fast food.", "on", ["of", "with", "up"], "cut down on = eat less."],
   ["By the time the ambulance arrived, he ___ up.", "had woken", ["woke", "has woken", "wakes"], "Earlier action → Past Perfect."]
  ],
  vd: [
   ["Pain in your head.", "headache"], ["A high body temperature.", "fever"], ["Feeling that you want to vomit.", "sick"],
   ["You do it when you have a cold: a-choo!", "sneeze"], ["Medicine a doctor writes for you.", "prescription"],
   ["Feeling very tired with no energy.", "exhausted"], ["A place with a pool for swimming.", "swimming pool"],
   ["A place where you lift weights and do exercise.", "gym"], ["Food that is good for you.", "healthy"], ["To stop doing something: give ___.", "up"]
  ],
  w: { u: ["The film had started when we arrived.", "She said that she was tired.", "I have given up sugar."], o: ["Write five tips for a healthy life. Use phrasal verbs.", "Report what a doctor told you: \"Drink water.\" → She told me to drink water."] }
 }
});
/* Focus 2 · Unit 1: so / such y verb + -ing / to (Use of English de la unidad) */
add("focus-2", 1, "g", [
 ["It was ___ a long journey that we slept in the car.", "such", ["so", "very", "too"], "such + a + adjective + noun."],
 ["Your brother is ___ kind!", "so", ["such", "such a", "very much"], "so + adjective."],
 ["They are ___ friendly people.", "such", ["so", "such a", "so much"], "such + adjective + plural noun."],
 ["Would you like ___ how to play the violin?", "to learn", ["learning", "learn", "learned"], "would like + to."],
 ["My sister has decided ___ her birthday at home.", "to celebrate", ["celebrating", "celebrate", "celebrated"], "decide + to."]
]);

/* ───────── High Note 1 ───────── */
put("high-note-1", {
 2: {
  rm: "<b>There is</b> + singular / uncountable · <b>There are</b> + plural. Questions: <b>Is there…? Are there…?</b> · <b>some</b> (affirmative) / <b>any</b> (questions and negatives): <i>There are some chairs. Are there any windows? There isn't any milk.</i> · <b>can / can't</b>: ability and permission.",
  g: [
   ["There ___ a big sofa in the living room.", "is", ["are", "be", "has"], "Singular → there is."],
   ["There ___ two bathrooms in my house.", "are", ["is", "am", "has"], "Plural → there are."],
   ["___ there any shelves in your bedroom?", "Are", ["Is", "Do", "Have"], "Plural question → Are there…?"],
   ["There aren't ___ posters on the wall.", "any", ["some", "a", "no"], "Negative → any."],
   ["There are ___ cushions on the bed.", "some", ["any", "a", "an"], "Affirmative plural → some."],
   ["Is there ___ lamp next to your bed?", "a", ["any", "some", "an"], "Singular countable → a."],
   ["I ___ do the washing-up, but I can't cook.", "can", ["can't", "am", "do"], "Ability → can."],
   ["___ I use your laptop, please?", "Can", ["Do", "Am", "Is"], "Permission → Can I…?"],
   ["The cat is ___ the bed. I can only see its tail!", "under", ["on", "opposite", "between"], "Hidden below → under."],
   ["The lamp is ___ the bed and the desk.", "between", ["next", "opposite", "in front"], "Between A and B."]
  ],
  vd: [
   ["The room where you cook.", "kitchen"], ["A soft seat for two or three people.", "sofa"], ["You put books on it, on the wall.", "shelf"],
   ["You hang clothes in it.", "wardrobe"], ["A soft thing you put on a sofa.", "cushion"], ["To wash plates and cups: do the ___.", "washing-up"],
   ["To make your bed tidy: ___ the bed.", "make"], ["To clean the floor with a machine.", "vacuum"], ["Across from; facing.", "opposite"], ["Very near; at the side of.", "next to"]
  ],
  w: { u: ["There is a big sofa in the living room.", "Are there any shelves in your room?", "I can make my bed."], o: ["Describe your bedroom. Use there is / there are and prepositions.", "What chores do you do at home? What can't you do?"] }
 },
 3: {
  rm: "<b>Countable</b> nouns (an apple, two eggs) / <b>uncountable</b> nouns (bread, water). · <b>some</b> (affirmative), <b>any</b> (questions / negatives), <b>no</b> (= not any). · Quantifiers: <b>How much</b> + uncountable? <b>How many</b> + countable? <b>a lot of</b>, <b>a few</b> (countable), <b>a little</b> (uncountable).",
  g: [
   ["How ___ sugar do you want in your tea?", "much", ["many", "a few", "lot"], "Uncountable → how much."],
   ["How ___ eggs do we need?", "many", ["much", "a little", "any"], "Countable → how many."],
   ["There's ___ milk left. Let's buy some.", "no", ["any", "some", "a"], "no = not any."],
   ["Have we got ___ cheese?", "any", ["some", "a", "an"], "Question → any."],
   ["I'd like ___ water, please.", "some", ["any", "a", "many"], "Affirmative uncountable → some."],
   ["There are only ___ biscuits in the box.", "a few", ["a little", "much", "a lot"], "Small number, countable → a few."],
   ["Add ___ salt to the soup. Just a bit.", "a little", ["a few", "many", "few"], "Small amount, uncountable → a little."],
   ["We eat ___ vegetables at home. We love them!", "a lot of", ["much", "a little", "any"], "Big amount → a lot of."],
   ["Can I have ___ orange, please?", "an", ["a", "some", "any"], "Vowel sound → an."],
   ["How much ___ this sandwich?", "is", ["are", "does", "costs"], "Price: How much is…?"]
  ],
  vd: [
   ["A ___ of water: a plastic container for drinks.", "bottle"], ["A ___ of cola: a metal container.", "can"], ["A ___ of jam: a glass container.", "jar"],
   ["A ___ of milk: a paper container.", "carton"], ["A ___ of crisps: a small bag.", "packet"], ["A ___ of chocolate: a long, thin piece.", "bar"],
   ["The money you need to buy something.", "price"], ["Not expensive.", "cheap"], ["To pay a lot: it ___ a lot.", "costs"], ["To eat in a restaurant: eat ___.", "out"]
  ],
  w: { u: ["How much water do you drink?", "There are a few eggs in the fridge.", "We haven't got any milk."], o: ["Write your shopping list for a party. Use a bottle of, a packet of, some.", "Describe what you usually eat for breakfast and lunch."] }
 },
 4: {
  rm: "<b>Present Continuous</b>: am / is / are + verb<b>-ing</b> → now, at the moment, today, this week. · <b>Present Simple</b> → routines, facts: every day, usually, on Mondays. · Spelling: write → wri<b>ting</b>, swim → swi<b>mming</b>, study → study<b>ing</b>.",
  g: [
   ["We ___ Science on Mondays and Wednesdays.", "have", ["are having", "has", "having"], "Routine → Present Simple."],
   ["Shh! The students ___ an exam right now.", "are doing", ["do", "does", "doing"], "Now → Present Continuous."],
   ["She ___ her notebook at the moment.", "is looking for", ["looks for", "look for", "looking for"], "At the moment → continuous."],
   ["I usually ___ to school with my brother.", "walk", ["am walking", "walks", "walking"], "usually → simple."],
   ["Why ___ you running? — I'm late!", "are", ["do", "is", "does"], "Now: Why are you…ing?"],
   ["He ___ studying in the library today. He's at home.", "isn't", ["doesn't", "don't", "aren't"], "Negative continuous."],
   ["Our teacher ___ give us homework on Fridays.", "doesn't", ["isn't", "don't", "aren't"], "Present Simple negative."],
   ["Look! Ana is ___ on the board.", "writing", ["writeing", "writting", "writes"], "write → writing."],
   ["They're ___ in the school pool now.", "swimming", ["swiming", "swim", "swims"], "swim → swimming."],
   ["What ___ you usually do after school?", "do", ["are", "does", "is"], "Routine question: do you…?"]
  ],
  vd: [
   ["The room where you eat lunch at school.", "canteen"], ["The place where you borrow books.", "library"], ["A room for experiments.", "laboratory"],
   ["The school subject about plants, animals and the body.", "Biology"], ["The subject about the past.", "History"], ["The subject about countries and maps.", "Geography"],
   ["You use it to cut paper.", "scissors"], ["A long, thin box for pens and pencils.", "pencil case"], ["You use it to draw straight lines.", "ruler"], ["To ___ an exam: to do an exam.", "take"]
  ],
  w: { u: ["We have English every Monday.", "The students are doing an exam now.", "What are you reading at the moment?"], o: ["Describe your school timetable. What subjects do you have and when?", "Look at your classroom. Write five sentences about what people are doing now."] }
 },
 5: {
  rm: "Past Simple of <b>to be</b>: was / were. Past of <b>can</b>: could / couldn't. · Regular verbs: <b>+ed</b> (walked, liked, studied, stopped). Irregular: go → went, wear → wore, have → had, buy → bought. Negative: <b>didn't</b> + verb. · Time expressions: <b>yesterday, last week, two days ago, in 2020</b>.",
  g: [
   ["My grandma ___ very beautiful when she was young.", "was", ["were", "is", "be"], "she → was."],
   ["They ___ at the party last night.", "weren't", ["wasn't", "didn't", "aren't"], "they → weren't."],
   ["She ___ a red dress to the wedding.", "wore", ["weared", "wear", "wears"], "wear → wore."],
   ["I ___ this jacket two weeks ago.", "bought", ["buyed", "buy", "boughted"], "buy → bought."],
   ["We ___ the film last weekend.", "watched", ["watch", "watchd", "watching"], "Regular: +ed."],
   ["He didn't ___ glasses when he was a child.", "wear", ["wore", "wears", "weared"], "didn't + base form."],
   ["When I was six, I ___ ride a bike.", "could", ["can", "was", "did"], "Past ability → could."],
   ["I met my best friend three years ___.", "ago", ["last", "before", "yesterday"], "Time + ago."],
   ["___ you at school yesterday?", "Were", ["Was", "Did", "Are"], "you → Were…?"],
   ["She ___ her hair short last month.", "had", ["has", "haved", "have"], "have → had."]
  ],
  vd: [
   ["Hair that is not curly.", "straight"], ["Hair that is yellow or very light.", "blonde"], ["Not thin; a bit heavy.", "chubby"],
   ["Hair on a man's face above his mouth.", "moustache"], ["Friendly and likes talking to people.", "outgoing"], ["Always tells other people what to do.", "bossy"],
   ["Can wait without getting angry.", "patient"], ["A warm piece of clothing with sleeves, often with a hood.", "hoodie"], ["Trousers made of denim.", "jeans"], ["Shoes for sport.", "trainers"]
  ],
  w: { u: ["She had long blonde hair.", "We were at the cinema yesterday.", "I couldn't swim when I was four."], o: ["Describe a person in your family when he / she was young. Use was, had and wore.", "Write about what you did last weekend. Use time expressions."] }
 },
 6: {
  rm: "Comparatives: <b>-er than / more … than</b>. Superlatives: <b>the -est / the most</b>. good → better → the best · bad → worse → the worst. · <b>(not) as … as</b>: <i>This film isn't as good as the book.</i> · <b>too</b> + adjective (more than OK) · adjective + <b>enough</b> (OK) · <b>not</b> + adjective + <b>enough</b>.",
  g: [
   ["The concert was ___ than the play.", "more exciting", ["excitinger", "most exciting", "the more exciting"], "Long adjective → more … than."],
   ["She's the ___ singer in the competition.", "best", ["better", "goodest", "most good"], "good → the best."],
   ["This museum isn't ___ big as the Louvre.", "as", ["so", "than", "more"], "(not) as … as."],
   ["The tickets are ___ expensive. We can't buy them.", "too", ["enough", "as", "very much"], "More than OK → too."],
   ["He isn't tall ___ to see the stage.", "enough", ["too", "as", "so"], "adjective + enough."],
   ["That was the ___ film of the year. Terrible!", "worst", ["worse", "baddest", "most bad"], "bad → the worst."],
   ["My drawing is ___ than yours.", "uglier", ["more ugly", "ugliest", "uglyer"], "ugly → uglier."],
   ["The room is ___ small for ten people.", "too", ["enough", "as", "more"], "too + adjective = more than OK."],
   ["This song is as popular ___ that one.", "as", ["than", "like", "so"], "as … as."],
   ["The book is ___ interesting than the film.", "more", ["most", "much", "as"], "more + long adjective + than."]
  ],
  vd: [
   ["A person who paints pictures.", "painter"], ["A person who writes music.", "composer"], ["A person who directs films.", "director"],
   ["A person who makes statues.", "sculptor"], ["A building where you see paintings.", "gallery"], ["A film that makes you laugh.", "comedy"],
   ["A film with ghosts and scary moments.", "horror"], ["A film with action in space or the future.", "sci-fi"], ["The people who watch a show.", "audience"], ["The place in a theatre where actors perform.", "stage"]
  ],
  w: { u: ["The book is better than the film.", "This ticket is too expensive.", "She isn't as tall as her sister."], o: ["Compare two films you have seen. Which one is better? Why?", "Write about your favourite artist or singer."] }
 },
 7: {
  rm: "<b>be going to</b> + verb: plans and intentions: <i>I'm going to visit the museum.</i> · <b>Present Continuous</b> for fixed arrangements (time and place decided): <i>We're meeting at 5 at the cinema.</i> · Future time expressions: <b>tonight, tomorrow, next week, this weekend, in two days</b>.",
  g: [
   ["I ___ going to buy a new bike.", "am", ["is", "are", "will"], "I → am going to."],
   ["They're ___ visit the castle tomorrow.", "going to", ["go to", "going", "will"], "be going to + verb."],
   ["We ___ our friends at the station at 6. It's arranged.", "are meeting", ["meet", "met", "will meeting"], "Arrangement → Present Continuous."],
   ["What ___ you doing this weekend?", "are", ["do", "will", "is"], "Arrangement question: What are you doing…?"],
   ["She isn't going ___ the bus. She's walking.", "to take", ["take", "taking", "takes"], "going to + verb."],
   ["My parents ___ flying to Cancún next Friday.", "are", ["is", "will", "do"], "they → are flying."],
   ["Is he going to ___ the train?", "catch", ["catches", "catching", "caught"], "going to + base form."],
   ["We're having a party ___ Saturday.", "on", ["in", "at", "next"], "Days → on."],
   ["I'll see you ___ two days.", "in", ["on", "after", "at"], "in + period (future)."],
   ["___ you going to go to the concert?", "Are", ["Do", "Will", "Is"], "you → Are you going to…?"]
  ],
  vd: [
   ["A place where you buy medicines.", "chemist's"], ["A place where you can see old and important objects.", "museum"], ["A place where you can borrow books.", "library"],
   ["A big shopping place with many shops.", "shopping centre"], ["A place where you take a train.", "station"], ["An underground train.", "underground"],
   ["A bus that takes you around a city to see the sights: a ___ bus.", "tour"], ["To get on a bus or train in time.", "catch"], ["To go round the shops looking: go ___.", "window-shopping"], ["A ticket to go and come back.", "return"]
  ],
  w: { u: ["We are going to visit the museum.", "I'm meeting my friends at six.", "Are you going to take the bus?"], o: ["Write your plans for next weekend in your city.", "Invite a friend: where are you going, when and how?"] }
 },
 8: {
  rm: "<b>will / won't</b> + verb for predictions: <i>Robots will do the housework. People won't use cash.</i> · <b>I think / I don't think</b> + will. · <b>probably / definitely</b>: <i>It will probably rain. It definitely won't snow.</i> · Questions: <b>Will</b> + subject + verb?",
  g: [
   ["In the future, robots ___ teach in schools.", "will", ["are", "do", "going"], "Prediction → will."],
   ["I don't think people ___ live on the Moon.", "will", ["won't", "don't", "are"], "I don't think + will."],
   ["Cars ___ need drivers in 2050.", "won't", ["don't will", "willn't", "not will"], "Negative → won't."],
   ["___ we have flying cars one day?", "Will", ["Do", "Are", "Going"], "Question → Will…?"],
   ["Phones will ___ smaller and smarter.", "be", ["are", "being", "to be"], "will + base form."],
   ["It will ___ be expensive at first.", "probably", ["probable", "maybe will", "perhaps to"], "will + probably."],
   ["She ___ definitely love this gadget!", "will", ["is", "does", "going"], "will + definitely."],
   ["I'm worried. I think I ___ pass the test.", "won't", ["don't", "willn't", "am not"], "Negative prediction → won't."],
   ["People will ___ more time online.", "spend", ["spends", "spending", "spent"], "will + base form."],
   ["Will students use books in the future? — No, they ___.", "won't", ["don't", "aren't", "willn't"], "Short answer: No, they won't."]
  ],
  vd: [
   ["A small computer you can carry.", "laptop"], ["A computer with a touch screen, bigger than a phone.", "tablet"], ["You use it to type.", "keyboard"],
   ["The part of a computer where you see images.", "screen"], ["To put a file from the internet on your computer.", "download"], ["A secret word to enter an account.", "password"],
   ["To make a copy of a file just in case.", "back up"], ["Feeling worried about something.", "anxious"], ["Very surprised.", "amazed"], ["A machine that can do jobs people do.", "robot"]
  ],
  w: { u: ["Robots will do the housework.", "I don't think people will use cash.", "Will we have flying cars?"], o: ["Write five predictions about schools in 2050.", "Describe a gadget you think everyone will have in the future."] }
 },
 9: {
  rm: "<b>must</b> (rule / strong obligation) · <b>mustn't</b> (prohibited) · <b>have to</b> (obligation) · <b>don't have to</b> (not necessary) · <b>should / shouldn't</b> (advice). <i>You mustn't run near the pool. You don't have to bring a towel. You should drink water.</i>",
  g: [
   ["You ___ swim here. It's dangerous.", "mustn't", ["must", "don't have to", "should"], "Prohibited → mustn't."],
   ["Players ___ wear a helmet. It's the rule.", "have to", ["don't have to", "mustn't", "shouldn't"], "Obligation → have to."],
   ["You ___ bring a racket. We have some here.", "don't have to", ["mustn't", "have to", "must"], "Not necessary → don't have to."],
   ["You've got a cold. You ___ stay in bed.", "should", ["mustn't", "shouldn't", "don't have to"], "Advice → should."],
   ["You ___ eat so much junk food.", "shouldn't", ["should", "have to", "must"], "Negative advice → shouldn't."],
   ["Does she ___ train every day?", "have to", ["has to", "must to", "should to"], "Does … have to…?"],
   ["He ___ wear glasses to play. He can see well.", "doesn't have to", ["mustn't", "don't have to", "hasn't to"], "he → doesn't have to."],
   ["All students ___ wear trainers in the gym.", "must", ["mustn't", "shouldn't", "don't must"], "Rule → must."],
   ["I've got a headache. — You should ___ some water.", "drink", ["to drink", "drinking", "drinks"], "should + base form."],
   ["We ___ to get up early on Sundays. We can sleep!", "don't have", ["mustn't", "haven't", "doesn't have"], "Not necessary → don't have to."]
  ],
  vd: [
   ["You hit the ball with it in tennis.", "racket"], ["You wear it on your head to protect it.", "helmet"], ["Special glasses for swimming.", "goggles"],
   ["The part of your body between your hand and your shoulder.", "arm"], ["The part of your leg that bends.", "knee"], ["Pain in your tooth.", "toothache"],
   ["A small accident: you ___ your ankle.", "twist"], ["You wear it in the sea or the pool.", "swimsuit"], ["Exercise to make your body warm before sport.", "warm-up"], ["Good for your body.", "healthy"]
  ],
  w: { u: ["You mustn't run near the pool.", "You should drink more water.", "We don't have to wear a uniform."], o: ["Write the rules of your favourite sport. Use must, mustn't and have to.", "Give advice to a friend who wants to be healthier."] }
 },
 10: {
  rm: "<b>Present Perfect</b>: have / has + past participle. Experiences: <b>Have you ever</b> seen a whale? · I've <b>never</b> climbed a mountain. · <b>already</b> (sooner than expected), <b>just</b> (very recently), <b>yet</b> (questions / negatives, at the end).",
  g: [
   ["Have you ever ___ a volcano?", "seen", ["saw", "see", "seeing"], "see → seen."],
   ["I've ___ been to the desert. I'd love to go!", "never", ["ever", "yet", "already"], "never = at no time."],
   ["She ___ climbed that mountain twice.", "has", ["have", "is", "did"], "she → has."],
   ["We've ___ planted a tree. Look, it's here!", "just", ["yet", "ever", "never"], "Very recently → just."],
   ["Have you recycled the bottles ___?", "yet", ["already", "just", "ever"], "Question → yet."],
   ["They've ___ cleaned the beach. That was fast!", "already", ["yet", "ever", "never"], "Sooner than expected → already."],
   ["It hasn't stopped raining ___.", "yet", ["already", "just", "ever"], "Negative → yet."],
   ["___ your brother ever swum in a lake?", "Has", ["Have", "Did", "Is"], "he → Has…?"],
   ["I've never ___ a polar bear.", "seen", ["saw", "see", "seed"], "Past participle: seen."],
   ["My family has ___ to the Grand Canyon.", "been", ["gone to", "went", "go"], "Experience: has been."]
  ],
  vd: [
   ["A mountain that can throw out fire and hot rock.", "volcano"], ["Water that falls from a high place.", "waterfall"], ["A very large, dry area with sand.", "desert"],
   ["A large area of very tall trees in a hot, wet place.", "rainforest"], ["A large sea animal that breathes air.", "whale"], ["An animal with a very long neck.", "giraffe"],
   ["Weather with a lot of water in the air, not clear.", "foggy"], ["A lot of water falling from the sky.", "pouring"], ["To use bottles and paper again.", "recycle"], ["Animals that live in the wild.", "wildlife"]
  ],
  w: { u: ["Have you ever seen a whale?", "We have just planted a tree.", "I haven't recycled the bottles yet."], o: ["Write about amazing places you have and haven't visited.", "What have you already done this year to help the planet? What haven't you done yet?"] }
 }
});
})(window.MOVA_BQ = window.MOVA_BQ || {});
