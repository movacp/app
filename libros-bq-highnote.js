/* MOVA · Banco de preguntas por libro: High Note 1 (U2–U10).
   Completa lo que ya está en libros-bq-teens.js (U0–U1). Mismo formato que libros-quiz.js. */
window.MOVA_BQ = window.MOVA_BQ || {};
(function(B){
/* Si la unidad ya existe (libros-bq-teens2.js), se combinan: se suman los reactivos nuevos y se agregan las secciones que faltan (reading, listening, phonics). */
function put(b,o){B[b]=B[b]||{};for(var k in o){var u=B[b][k],n=o[k];if(!u){B[b][k]=n;continue;}
  ["g","vd","l","p"].forEach(function(s){var seen={};var key=function(x){return s==="vd"?String(x[1]).toLowerCase():JSON.stringify(x[0]);};(u[s]||[]).forEach(function(x){seen[key(x)]=1;});u[s]=(u[s]||[]).concat((n[s]||[]).filter(function(x){return !seen[key(x)];}));});
  if(!u.r)u.r=n.r;if(!u.rm)u.rm=n.rm;if(!u.w)u.w=n.w;else if(n.w){u.w.u=(u.w.u||[]).concat((n.w.u||[]).filter(function(x){return (u.w.u||[]).indexOf(x)<0;}));u.w.o=(u.w.o||[]).concat((n.w.o||[]).filter(function(x){return (u.w.o||[]).indexOf(x)<0;}));}}}
put("high-note-1", {
 2: {
  rm: "<b>There's</b> a fridge (one). <b>There are</b> two chairs (more). · <b>some</b> in affirmatives: There are <b>some</b> plants. · <b>any</b> in negatives and questions: There aren't <b>any</b> curtains. <b>Are there any</b> towels? · <b>can / can't</b> + verb: I <b>can</b> cook. · Prepositions: <b>in, on, under, next to, between, opposite, behind, in front of</b>.",
  g: [
   ["___ a big mirror in the bathroom.", "There's", ["There are", "It's", "Has"], "One thing → There's."],
   ["There ___ any cushions on the sofa.", "aren't", ["isn't", "are", "haven't"], "Plural negative → aren't any."],
   ["Are there ___ glasses in the cupboard?", "any", ["some", "a", "much"], "Questions → any."],
   ["There are ___ books on the shelf.", "some", ["any", "a", "much"], "Affirmative plural → some."],
   ["My brother ___ iron his shirts. He always asks Mum!", "can't", ["can", "isn't", "doesn't can"], "Not able → can't."],
   ["The lamp is ___ the bed and the window.", "between", ["next", "opposite of", "in front"], "between A and B."],
   ["The cat is sleeping ___ the table. I can see it on the floor.", "under", ["on", "above", "in"], "Below the table → under."],
   ["___ you load the dishwasher, please?", "Can", ["Are", "Do", "Is"], "Request → Can you…?"]
  ],
  vd: [
   ["The machine that keeps food cold.", "fridge"],
   ["A machine that washes plates.", "dishwasher"],
   ["Material that covers a window.", "curtains"],
   ["A soft pillow for a sofa.", "cushion"],
   ["To clean the floor with a machine.", "vacuum"],
   ["To make the bed and put things in order.", "tidy up"],
   ["To carry the bags with things you throw away outside.", "take out the rubbish"],
   ["On the other side of the street, facing something.", "opposite"],
   ["A cupboard for clothes.", "wardrobe"],
   ["To make clothes smooth with a hot machine.", "iron"]
  ],
  r: { t: "Who Does the Chores?", x: [
    "In Lucía's house there are five people, so there are a lot of chores. Lucía's dad cooks dinner every evening and her mum does the shopping on Saturdays.",
    "Lucía and her brother Tomás have a list on the fridge. Lucía loads the dishwasher and vacuums the living room. Tomás takes out the rubbish and walks the dog. They can't watch TV until they finish!",
    "Their grandmother lives with them too. She can't do heavy chores, but she waters the plants and teaches everyone her famous recipes."],
   q: [
    ["Who cooks dinner?", "Lucía's dad", ["Lucía's mum", "the grandmother", "Tomás"]],
    ["Where is the list of chores?", "on the fridge", ["on the door", "in the kitchen drawer", "on the TV"]],
    ["What does the grandmother do?", "She waters the plants.", ["She vacuums.", "She walks the dog.", "She does the shopping."]]
   ] },
  l: [
   ["Mum: Where are my keys? Boy: They're on the shelf, next to the clock.", "Where are the keys?", "on the shelf", ["in the drawer", "under the sofa", "on the table"]],
   ["There's a desk and a bed in my room, but there aren't any posters.", "What isn't there?", "posters", ["a desk", "a bed", "a window"]],
   ["Girl: Can you help me with the washing-up? Boy: Sorry, I can't. I'm late for training.", "Why can't the boy help?", "He's late for training.", ["He's ill.", "He's doing homework.", "He's sleeping."]],
   ["Our flat has two bedrooms, one bathroom and a small balcony.", "How many bedrooms?", "two", ["one", "three", "four"]]
  ],
  w: { u: ["There are some plants in the kitchen.", "Is there a garden?", "I can't iron my clothes."],
   o: ["Describe your living room. Use there is / there are and prepositions of place.", "Write about the chores you do and don't do at home."] },
  p: [
   [["chair", "kitchen", "chores", "machine"], 3, "ch /tʃ/"],
   [["fridge", "dish", "sink", "iron"], 3, "i as in fridge"],
   [["room", "spoon", "food", "door"], 3, "oo as in room"]
  ]
 },
 3: {
  rm: "Countable (an apple, two eggs) / uncountable (rice, milk, bread). · <b>some</b> (+) · <b>any</b> (− ?) · <b>no</b> = not any: There's <b>no</b> sugar. · <b>How much</b> + uncountable / <b>How many</b> + countable · <b>a lot of, a little</b> (U), <b>a few</b> (C). · Containers: a <b>bottle</b> of water, a <b>carton</b> of juice, a <b>packet</b> of crisps, a <b>jar</b> of jam, a <b>can</b> of cola.",
  g: [
   ["How ___ cheese do you want?", "much", ["many", "a few", "any"], "cheese is uncountable → much."],
   ["How ___ tomatoes are there?", "many", ["much", "a little", "a lot"], "tomatoes are countable → many."],
   ["There's ___ milk. The fridge is empty.", "no", ["any", "some", "a"], "no = not any."],
   ["Can I have ___ water, please?", "some", ["any", "a", "many"], "Offers and requests → some."],
   ["We only need ___ eggs for this cake – three.", "a few", ["a little", "much", "a lot"], "Small number, countable → a few."],
   ["Put ___ salt in the soup. Not too much!", "a little", ["a few", "many", "few"], "Small amount, uncountable → a little."],
   ["I'd like a ___ of orange juice.", "carton", ["packet", "jar", "bar"], "a carton of juice."],
   ["Let's eat ___ tonight – at the new Italian restaurant.", "out", ["in", "up", "off"], "eat out = eat at a restaurant."]
  ],
  vd: [
   ["A glass container for jam or honey.", "jar"],
   ["A paper or plastic bag for crisps.", "packet"],
   ["A long piece of bread from France.", "baguette"],
   ["A sweet, cold dessert made from milk.", "ice cream"],
   ["The paper that shows the price you must pay in a restaurant.", "bill"],
   ["The list of food in a restaurant.", "menu"],
   ["Extra money you give a waiter.", "tip"],
   ["To finish all of something (phrasal verb).", "run out of"],
   ["To eat at a restaurant, not at home.", "eat out"],
   ["How much something costs.", "price"]
  ],
  r: { t: "Pizza Night", x: [
    "Every Friday, the Martín family makes pizza at home. They don't eat out because it's expensive and they love cooking together.",
    "This week they've run out of cheese, so Diego goes to the shop. He buys two packets of mozzarella, a jar of tomato sauce and a few mushrooms. The bill is twelve euros.",
    "At home, his sister puts a little olive oil on the dough. There's no ham, so they make a vegetarian pizza. \"It's the best one we've made!\" says Dad."],
   q: [
    ["Why don't they eat out?", "It's expensive.", ["They don't like restaurants.", "There are no restaurants.", "It's too far."]],
    ["How much is the bill?", "twelve euros", ["twenty euros", "two euros", "fifteen euros"]],
    ["Why is the pizza vegetarian?", "There's no ham.", ["Diego doesn't eat meat.", "Mum wants it.", "The shop was closed."]]
   ] },
  l: [
   ["Waiter: Are you ready to order? Girl: Yes, a cheese sandwich and a bottle of water, please.", "What does she drink?", "water", ["orange juice", "cola", "milk"]],
   ["We haven't got any bread, but there's some rice and a few eggs.", "What haven't they got?", "bread", ["rice", "eggs", "milk"]],
   ["The burger is six pounds fifty and the salad is four pounds.", "How much is the burger?", "£6.50", ["£4.00", "£5.60", "£6.15"]],
   ["Boy: How many apples do we need? Mum: Just a few. Four or five.", "How many apples?", "four or five", ["a lot", "two", "ten"]]
  ],
  w: { u: ["How much sugar do you want?", "There are a few eggs in the fridge.", "Can I have a bottle of water?"],
   o: ["Write a shopping list for a party and say how much or how many of each thing you need.", "Describe your favourite restaurant: the food, the prices and why you like it."] },
  p: [
   [["bread", "head", "bean", "breakfast"], 2, "ea as in bread"],
   [["juice", "fruit", "suit", "build"], 3, "ui as in juice"],
   [["cheese", "chips", "chocolate", "chef"], 3, "ch /tʃ/"]
  ]
 },
 4: {
  rm: "Present Simple = routines and facts: I <b>study</b> maths every day. · Present Continuous = now / temporary: I<b>'m studying</b> for a test <b>at the moment</b>. · Time words: <b>always, usually, every day</b> → simple; <b>now, today, this week</b> → continuous. · Collocations: <b>take</b> an exam, <b>pass / fail</b> an exam, <b>do</b> homework, <b>make</b> a mistake.",
  g: [
   ["We ___ PE twice a week.", "have", ["are having", "has", "having"], "Routine → Present Simple."],
   ["Be quiet! The students ___ an exam.", "are taking", ["take", "takes", "taking"], "Now → Present Continuous."],
   ["This term we ___ about the Romans in history.", "are learning", ["learn", "learns", "learned"], "Temporary → Present Continuous."],
   ["My sister ___ like chemistry.", "doesn't", ["isn't", "don't", "not"], "she → doesn't."],
   ["What ___ you usually do at break?", "do", ["are", "does", "is"], "Routine question → do."],
   ["I always ___ my homework after dinner.", "do", ["make", "take", "have"], "do homework."],
   ["Don't worry if you ___ a mistake.", "make", ["do", "take", "have"], "make a mistake."],
   ["Why ___ you wearing a tracksuit today?", "are", ["do", "is", "does"], "Present Continuous question."]
  ],
  vd: [
   ["The room where you eat lunch at school.", "canteen"],
   ["The place where you do experiments.", "science lab"],
   ["The school subject about countries and maps.", "geography"],
   ["The school subject about computers.", "ICT"],
   ["A small bag where you keep your school things for writing.", "pencil case"],
   ["You use it to remove pencil marks.", "rubber"],
   ["A long, flat object for drawing straight lines.", "ruler"],
   ["The short free time between lessons.", "break"],
   ["To get a good result in an exam.", "pass"],
   ["A big area of grass at school for sports.", "playing field"]
  ],
  r: { t: "A Day at a Boarding School", x: [
    "Olivia is fourteen and she studies at a boarding school in the mountains. She lives at school from Monday to Friday and goes home at the weekend.",
    "Every day she gets up at seven, has breakfast in the canteen and starts lessons at half past eight. Her favourite subject is biology because she loves the science lab.",
    "This week is special: the students are preparing a play for parents' day. Olivia is painting the scenery and her best friend is learning lines every night."],
   q: [
    ["When does Olivia go home?", "at the weekend", ["every evening", "on Wednesdays", "once a month"]],
    ["What is her favourite subject?", "biology", ["history", "art", "maths"]],
    ["What is Olivia doing this week?", "painting the scenery", ["learning lines", "taking exams", "playing sports"]]
   ] },
  l: [
   ["Boy: Have you got a ruler? I'm drawing a graph. Girl: Sure, here you are.", "What is the boy drawing?", "a graph", ["a map", "a picture", "a table"]],
   ["On Tuesdays we have maths, English, ICT and two hours of art.", "How many hours of art?", "two", ["one", "three", "four"]],
   ["I usually walk to school, but this week I'm going by bus because it's raining.", "How is the speaker going to school this week?", "by bus", ["on foot", "by bike", "by car"]],
   ["The canteen is next to the library, opposite the gym.", "What is opposite the canteen?", "the gym", ["the library", "the science lab", "the playground"]]
  ],
  w: { u: ["We have English every day.", "They are taking an exam now.", "She never makes mistakes in maths."],
   o: ["Describe your school timetable and your favourite subject.", "Write what you usually do at school and what you are doing this week that is different."] },
  p: [
   [["science", "school", "scene", "scissors"], 1, "sc = /s/ vs /sk/"],
   [["ruler", "rubber", "study", "much"], 0, "u as in ruler"],
   [["break", "great", "steak", "speak"], 3, "ea as in break"]
  ]
 },
 5: {
  rm: "Past of be: <b>was / were</b> (<b>wasn't / weren't</b>). Past of can: <b>could / couldn't</b>. · Regular verbs: + <b>-ed</b> (wanted, stopped, tried). Irregular: buy → <b>bought</b>, wear → <b>wore</b>, see → <b>saw</b>. · Negative: <b>didn't</b> + verb. Questions: <b>Did</b> you…? · Time: <b>yesterday, last week, two days ago, in 2010</b>.",
  g: [
   ["My grandma ___ very beautiful when she was young.", "was", ["were", "is", "did"], "she → was."],
   ["Where ___ you last night?", "were", ["was", "did", "are"], "you → were."],
   ["I ___ a new jacket last Saturday.", "bought", ["buyed", "buy", "brought"], "buy → bought."],
   ["She ___ wear glasses when she was a child.", "didn't", ["wasn't", "doesn't", "not"], "Past negative → didn't."],
   ["When I was five, I ___ ride a bike.", "couldn't", ["can't", "didn't could", "wasn't"], "Past of can't → couldn't."],
   ["___ you see the fashion show yesterday?", "Did", ["Were", "Do", "Was"], "Past question → Did."],
   ["We met our new neighbours two weeks ___.", "ago", ["last", "before", "since"], "Time + ago."],
   ["He ___ a black suit at the wedding.", "wore", ["weared", "wear", "worn"], "wear → wore."]
  ],
  vd: [
   ["Hair that is light yellow.", "blond"],
   ["Hair to the shoulders.", "shoulder-length"],
   ["Small brown spots on the face.", "freckles"],
   ["A person who isn't afraid.", "brave"],
   ["A person who likes giving and sharing.", "generous"],
   ["A person who thinks only of himself.", "selfish"],
   ["A person who is polite and pleasant.", "friendly"],
   ["A piece of clothing for the neck when it's cold.", "scarf"],
   ["Elegant women's shoes that make you taller.", "high heels"],
   ["A warm knitted top with long sleeves.", "sweater"]
  ],
  r: { t: "An Old Photo", x: [
    "Yesterday I found an old photo in my grandparents' house. It was from 1985. My grandad was twenty and he had long, curly hair and a moustache! He wore a leather jacket and big sunglasses.",
    "My grandma was next to him. She had short blond hair and freckles. She wore a red dress and white trainers. They were at a concert in the park.",
    "I asked my grandma about the photo. She said grandad was very shy, but he was brave enough to ask her to dance. They got married two years later."],
   q: [
    ["When was the photo from?", "1985", ["1958", "1995", "2005"]],
    ["What did grandad look like?", "long curly hair and a moustache", ["short blond hair", "freckles", "a beard and glasses"]],
    ["Where were they?", "at a concert in the park", ["at a wedding", "at school", "at the beach"]]
   ] },
  l: [
   ["Girl: What was your first teacher like? Boy: She was kind and patient, and she had red hair.", "What colour was the teacher's hair?", "red", ["blond", "black", "brown"]],
   ["I couldn't find my scarf this morning, so I wore my brother's.", "What did the speaker wear?", "her brother's scarf", ["her own scarf", "a hat", "a jacket"]],
   ["We moved to this city three years ago, in 2023.", "When did they move?", "2023", ["2013", "2020", "2003"]],
   ["My best friend is very generous. She always shares her lunch with me.", "Why is the friend generous?", "She shares her lunch.", ["She lends money.", "She buys gifts.", "She helps with homework."]]
  ],
  w: { u: ["She was very shy at school.", "I bought new trainers last week.", "Did you see the film?"],
   o: ["Describe a person in an old photo: appearance, clothes and personality.", "Write about what you did last weekend. Use five irregular verbs."] },
  p: [
   [["wore", "door", "four", "word"], 3, "or as in wore"],
   [["bought", "thought", "caught", "laugh"], 3, "ough / augh = /ɔː/"],
   [["brave", "plain", "grey", "glasses"], 3, "ai / ay sound"]
  ]
 },
 6: {
  rm: "Comparatives: <b>-er than / more … than</b>; good → <b>better</b>, bad → <b>worse</b>. Superlatives: <b>the -est / the most</b>; <b>the best, the worst</b>. · <b>(not) as … as</b> = (not) equal: The book is <b>as good as</b> the film. · <b>too</b> + adj = more than OK: It's <b>too long</b>. · adj + <b>enough</b>: It's <b>funny enough</b>. <b>not</b> + adj + <b>enough</b>.",
  g: [
   ["The sequel was ___ than the first film.", "better", ["gooder", "best", "more good"], "good → better."],
   ["It's the ___ painting in the museum.", "most famous", ["more famous", "famousest", "famous"], "Long adjective → the most."],
   ["This concert is ___ expensive. I can't pay that much.", "too", ["enough", "as", "very much"], "too + adjective."],
   ["The film wasn't funny ___ for me.", "enough", ["too", "as", "so"], "adjective + enough."],
   ["Theatre tickets are not as cheap ___ cinema tickets.", "as", ["than", "like", "that"], "not as … as."],
   ["She's the ___ dancer in the school.", "best", ["better", "goodest", "most good"], "good → the best."],
   ["That was the ___ film I've ever seen. So boring!", "worst", ["baddest", "worse", "most bad"], "bad → the worst."],
   ["My brother is not old ___ to watch that horror film.", "enough", ["too", "as", "than"], "not + adjective + enough."]
  ],
  vd: [
   ["A person who writes music.", "composer"],
   ["A person who makes statues.", "sculptor"],
   ["A person who tells actors what to do in a film.", "director"],
   ["The words of a film shown at the bottom of the screen.", "subtitles"],
   ["A funny film.", "comedy"],
   ["A film with cars, fights and explosions.", "action film"],
   ["A frightening film.", "horror film"],
   ["A place where you can see paintings.", "gallery"],
   ["A written opinion about a film or book.", "review"],
   ["The most important person in a story.", "main character"]
  ],
  r: { t: "A Night at the Theatre", x: [
    "Last Friday our class went to see a musical in the city. It was my first time at a real theatre and it was more exciting than the cinema.",
    "The main character was a young girl who wanted to be a dancer. The actress was the best singer I've ever heard. The music was amazing, but the show was a bit too long – three hours!",
    "Some of my friends thought the story wasn't funny enough, but I loved it. Now I want to join the drama club at school."],
   q: [
    ["Where did the class go?", "to the theatre", ["to the cinema", "to a gallery", "to a concert"]],
    ["What was the problem with the show?", "It was too long.", ["It was too expensive.", "The music was bad.", "It was too short."]],
    ["What does the writer want to do now?", "join the drama club", ["see a film", "learn to dance", "write a review"]]
   ] },
  l: [
   ["Boy: Was the film good? Girl: It was OK, but the book is much better.", "What does the girl think?", "The book is better.", ["The film is better.", "They're the same.", "Both are bad."]],
   ["Tickets for the concert are twenty-five pounds. Students pay fifteen.", "How much do students pay?", "£15", ["£25", "£50", "£10"]],
   ["I don't like horror films. They're too scary for me.", "Why doesn't she like horror films?", "They're too scary.", ["They're too long.", "They're boring.", "They're too expensive."]],
   ["The new gallery is as big as the old museum, but it's more modern.", "How is the gallery different?", "It's more modern.", ["It's bigger.", "It's smaller.", "It's older."]]
  ],
  w: { u: ["The book is better than the film.", "It is the most famous painting.", "The show was too long."],
   o: ["Write a short review of a film you have seen. Compare it with another one.", "Compare three kinds of art (music, painting, cinema). Which is the best for you and why?"] },
  p: [
   [["musical", "music", "museum", "much"], 3, "u as in music"],
   [["theatre", "three", "thing", "then"], 3, "th /θ/"],
   [["gallery", "giant", "game", "good"], 1, "soft g"]
  ]
 },
 7: {
  rm: "<b>be going to</b> = plans and intentions: I<b>'m going to</b> visit the aquarium. · Present Continuous = arrangements with a time or place: We<b>'re meeting</b> at 6 at the station. · Future time expressions: <b>tonight, tomorrow, this weekend, next week, in two days</b>.",
  g: [
   ["We ___ going to take the bus to the stadium.", "are", ["is", "will", "do"], "we → are going to."],
   ["What ___ you doing on Saturday evening?", "are", ["do", "will", "does"], "Arrangement → Present Continuous."],
   ["I'm ___ my cousins at the shopping centre at four.", "meeting", ["meet", "met", "going meet"], "Arrangement → be + -ing."],
   ["She ___ going to buy a new bike next month.", "is", ["are", "will", "does"], "she → is going to."],
   ["They aren't going ___ the museum this weekend.", "to visit", ["visit", "visiting", "to visiting"], "going to + verb."],
   ["My parents are flying to Cancún ___ Friday.", "on", ["in", "at", "next on"], "Days → on."],
   ["We're having a party ___ two weeks.", "in", ["on", "after", "at"], "in + period = from now."],
   ["___ you going to take the train or the tram?", "Are", ["Do", "Will", "Is"], "Question: Are you going to…?"]
  ],
  vd: [
   ["A big building with many shops.", "shopping centre"],
   ["A place where you can see fish and sea animals.", "aquarium"],
   ["A train that runs on the streets of a city.", "tram"],
   ["A train that runs under the ground.", "underground"],
   ["The place where you wait for a bus.", "bus stop"],
   ["A car you pay to take you somewhere.", "taxi"],
   ["A place where you can go ice skating.", "ice rink"],
   ["A big outdoor space with grass and trees in a city.", "park"],
   ["Money you pay to travel on a bus or train.", "fare"],
   ["A place where you can see old objects and art.", "museum"]
  ],
  r: { t: "Weekend Plans", x: [
    "Hi Sam! This weekend my cousin Leo is coming to visit. On Saturday morning we're going to take the tram to the city centre. We're meeting my friends at the aquarium at eleven.",
    "In the afternoon we're going to have lunch at a burger place near the cathedral. Then Leo wants to go ice skating – the new ice rink opened last month.",
    "On Sunday we aren't doing anything special. I think we're going to watch the football match at home. Do you want to come? – Ana"],
   q: [
    ["How are they going to travel to the city centre?", "by tram", ["by bus", "by taxi", "on foot"]],
    ["Where are they meeting friends?", "at the aquarium", ["at the ice rink", "at the cathedral", "at the station"]],
    ["What are they going to do on Sunday?", "watch the football at home", ["go ice skating", "visit the museum", "go shopping"]]
   ] },
  l: [
   ["Girl: What are you doing tonight? Boy: I'm going to the cinema with my dad.", "Who is the boy going with?", "his dad", ["his mum", "his friends", "his sister"]],
   ["The number 42 bus leaves every fifteen minutes from the bus stop opposite the bank.", "How often does the bus leave?", "every 15 minutes", ["every 5 minutes", "every 42 minutes", "every hour"]],
   ["We're going to visit the science museum tomorrow. It opens at ten.", "What time does the museum open?", "10:00", ["9:00", "11:00", "2:00"]],
   ["A single ticket on the underground costs two pounds forty.", "How much is a ticket?", "£2.40", ["£4.20", "£2.14", "£24"]]
  ],
  w: { u: ["We are going to visit the museum.", "I'm meeting Ana at five.", "What are you doing tomorrow?"],
   o: ["Write an email to a friend about your plans for next weekend in your city.", "Describe the best way to travel around your city and why."] },
  p: [
   [["tram", "taxi", "station", "travel"], 2, "a as in tram"],
   [["bus", "museum", "much", "run"], 1, "u as in museum"],
   [["town", "down", "now", "own"], 3, "ow as in town"]
  ]
 },
 8: {
  rm: "<b>will</b> + verb = predictions about the future: Robots <b>will</b> clean our houses. · Negative: <b>won't</b> (will not). · Questions: <b>Will</b> people live on Mars? → <b>Yes, they will.</b> / <b>No, they won't.</b> · <b>I think / I don't think</b> + will: I <b>don't think</b> phones <b>will</b> disappear.",
  g: [
   ["In 2050, cars ___ drive themselves.", "will", ["are", "going", "do"], "Prediction → will."],
   ["I don't think people ___ use keyboards in the future.", "will", ["won't", "are", "do"], "I don't think + will (not won't)."],
   ["___ we have flying cars? – Yes, we will.", "Will", ["Are", "Do", "Did"], "Question → Will…?"],
   ["Paper books ___ disappear. People love them too much.", "won't", ["don't", "aren't", "willn't"], "Negative prediction → won't."],
   ["Click the ___ to open the file.", "icon", ["keyboard", "screen", "printer"], "You click an icon."],
   ["Don't forget to ___ your work before you close the program.", "save", ["delete", "type", "scroll"], "save your work."],
   ["I'm really ___ about my new phone. It arrives tomorrow!", "excited", ["exciting", "bored", "worried about"], "Feeling → -ed adjective."],
   ["Will robots ___ teachers one day?", "replace", ["replaced", "replacing", "to replace"], "will + base verb."]
  ],
  vd: [
   ["A small computer you can carry.", "laptop"],
   ["The part of a computer with letters that you type on.", "keyboard"],
   ["A machine that makes paper copies of documents.", "printer"],
   ["Small headphones you put in your ears.", "earbuds"],
   ["To move up or down on a screen.", "scroll"],
   ["To copy a file from the Internet to your device.", "download"],
   ["To remove a file.", "delete"],
   ["A machine that can do work like a person.", "robot"],
   ["Feeling nervous about something.", "worried"],
   ["A person who studies science.", "scientist"]
  ],
  r: { t: "School in 2050", x: [
    "What will school be like in 2050? Experts have some interesting predictions. Students won't carry heavy school bags – all their books will be on one light tablet.",
    "Some scientists think robots will help teachers in class. They will answer simple questions and check homework, but they won't replace human teachers, because students need people to inspire them.",
    "Will students still go to a school building? Most experts think they will, but some lessons will happen at home, with virtual reality glasses."],
   q: [
    ["What won't students carry in 2050?", "heavy school bags", ["tablets", "glasses", "laptops"]],
    ["What will robots do?", "answer simple questions and check homework", ["replace teachers", "build schools", "give exams"]],
    ["How will some lessons happen at home?", "with virtual reality glasses", ["on TV", "by phone", "with books"]]
   ] },
  l: [
   ["Boy: My laptop is so slow. Girl: You should delete some old files.", "What does the girl suggest?", "delete old files", ["buy a new laptop", "download more", "restart"]],
   ["I think we'll travel to the Moon for holidays in fifty years.", "When does he think it will happen?", "in fifty years", ["in five years", "in fifteen years", "next year"]],
   ["My new earbuds are wireless and the battery lasts eight hours.", "How long does the battery last?", "eight hours", ["eighteen hours", "four hours", "eight days"]],
   ["I'm worried about the test tomorrow. I didn't study enough.", "Why is she worried?", "She didn't study enough.", ["She's ill.", "She lost her laptop.", "It's too long."]]
  ],
  w: { u: ["Robots will help us at home.", "I don't think phones will disappear.", "Will people live on Mars?"],
   o: ["Write five predictions about technology in 2050.", "Describe your favourite gadget and how it will change in the future."] },
  p: [
   [["robot", "phone", "go", "top"], 3, "o as in robot"],
   [["delete", "keyboard", "screen", "printer"], 3, "ee sound"],
   [["save", "safe", "data", "laptop"], 3, "a as in save"]
  ]
 },
 9: {
  rm: "<b>must</b> = rule / strong obligation · <b>mustn't</b> = not allowed. · <b>have to</b> = necessary · <b>don't have to</b> = not necessary. · <b>should / shouldn't</b> = advice: You <b>should</b> drink water. You <b>shouldn't</b> skip breakfast.",
  g: [
   ["You ___ wear a helmet when you ride a bike. It's the law.", "must", ["mustn't", "shouldn't", "don't have to"], "Rule → must."],
   ["You ___ run near the swimming pool. It's dangerous.", "mustn't", ["must", "don't have to", "should"], "Not allowed → mustn't."],
   ["You ___ bring a racket. We have some at the club.", "don't have to", ["mustn't", "have to", "must"], "Not necessary → don't have to."],
   ["You look tired. You ___ sleep more.", "should", ["shouldn't", "mustn't", "don't have to"], "Advice → should."],
   ["You ___ eat so much sugar. It's bad for your teeth.", "shouldn't", ["should", "must", "have to"], "Negative advice → shouldn't."],
   ["Footballers ___ train every day.", "have to", ["has to", "don't have to", "mustn't"], "Necessary → have to."],
   ["___ we have to wear trainers for PE?", "Do", ["Does", "Must", "Are"], "Question: Do we have to…?"],
   ["She ___ to get up at 5 a.m. for swimming practice.", "has", ["have", "must", "should"], "she → has to."]
  ],
  vd: [
   ["You use it to hit the ball in tennis.", "racket"],
   ["Special glasses for swimming.", "goggles"],
   ["A hard hat to protect your head.", "helmet"],
   ["The big net where you score in football.", "goal"],
   ["The part of the body between your hand and your arm.", "wrist"],
   ["The joint in the middle of your leg.", "knee"],
   ["The part between your foot and your leg.", "ankle"],
   ["A pain in your stomach.", "stomachache"],
   ["Strong and healthy because you do exercise.", "fit"],
   ["To do exercises before sport so you don't get hurt.", "warm up"]
  ],
  r: { t: "Ready for the Race", x: [
    "Julia is training for her first 10 km race. Her coach gave her some rules: she must warm up for ten minutes before every run, and she mustn't run with a knee injury.",
    "She has to run four times a week, but she doesn't have to run fast every day. \"Two slow runs are as important as one fast run,\" says the coach.",
    "Her coach's advice for race day: you should eat pasta the night before, you should drink water, and you shouldn't wear new trainers – they can hurt your feet!"],
   q: [
    ["What must Julia do before every run?", "warm up for ten minutes", ["eat pasta", "run fast", "drink a lot"]],
    ["How many times a week does she have to run?", "four", ["two", "ten", "every day"]],
    ["Why shouldn't she wear new trainers?", "They can hurt her feet.", ["They're expensive.", "They're too fast.", "They're not allowed."]]
   ] },
  l: [
   ["At the swimming pool you must wear a swimming cap and you mustn't eat in the water.", "What must you wear?", "a swimming cap", ["goggles", "trainers", "a helmet"]],
   ["Doctor: You've hurt your ankle. You shouldn't play football for two weeks.", "How long can't he play?", "two weeks", ["two days", "two months", "one week"]],
   ["Boy: Do I have to bring a ball? Coach: No, you don't. We have lots.", "Does he have to bring a ball?", "No.", ["Yes.", "Only on Monday.", "Two balls."]],
   ["I go cycling every morning and I play tennis on Saturdays.", "When does she play tennis?", "on Saturdays", ["every morning", "on Sundays", "every day"]]
  ],
  w: { u: ["You must wear a helmet.", "You shouldn't eat too much sugar.", "We don't have to bring a racket."],
   o: ["Write the rules of your favourite sport. Use must, mustn't and have to.", "Give advice to a friend who wants to be fitter. Use should and shouldn't."] },
  p: [
   [["knee", "know", "knife", "kick"], 3, "silent k"],
   [["wrist", "write", "wrong", "wet"], 3, "silent w"],
   [["goal", "coach", "boat", "goggles"], 3, "oa as in goal"]
  ]
 },
 10: {
  rm: "Present Perfect = <b>have / has</b> + past participle. · Experiences: <b>Have</b> you <b>ever seen</b> a whale? I<b>'ve never climbed</b> a mountain. · <b>just</b> (a moment ago): It<b>'s just started</b> to rain. · <b>already</b> (sooner than expected): We<b>'ve already seen</b> the waterfall. · <b>yet</b> (− ?): <b>Have</b> you <b>packed yet</b>? I <b>haven't</b> finished <b>yet</b>.",
  g: [
   ["Have you ___ swum in a lake?", "ever", ["never", "yet", "just"], "Experience question → ever."],
   ["I've ___ seen a volcano. I'd love to!", "never", ["ever", "yet", "already"], "never = not at any time."],
   ["Look! It has ___ started to snow.", "just", ["yet", "ever", "never"], "A moment ago → just."],
   ["Have you visited the national park ___?", "yet", ["already", "ever", "just"], "Question → yet at the end."],
   ["We've ___ seen the dolphins. We saw them this morning.", "already", ["yet", "never", "ever"], "already = done."],
   ["My sister ___ been to the Amazon twice.", "has", ["have", "is", "did"], "she → has been."],
   ["They haven't ___ the river yet.", "crossed", ["cross", "crossing", "crosses"], "Past participle."],
   ["Have you ever ___ a shark?", "seen", ["saw", "see", "seeing"], "see → seen."]
  ],
  vd: [
   ["Water that falls from a high place.", "waterfall"],
   ["A very high mountain that can erupt.", "volcano"],
   ["Land with water all around it.", "island"],
   ["A large area of frozen water that moves slowly.", "glacier"],
   ["A deep valley with steep sides.", "canyon"],
   ["A big, intelligent sea animal that jumps.", "dolphin"],
   ["A big cat with stripes.", "tiger"],
   ["When there is no rain for a long time.", "drought"],
   ["A lot of water that covers land that is usually dry.", "flood"],
   ["Very cold, below zero degrees.", "freezing"]
  ],
  r: { t: "The Young Explorer", x: [
    "Mateo is only fifteen, but he has already visited three continents with his parents, who are wildlife photographers. He has seen elephants in Kenya and penguins in Argentina.",
    "He has never been to Asia, but next year the family is going to Indonesia to photograph orangutans. Mateo has just started a blog about his trips.",
    "\"I haven't decided what I want to study yet,\" he says, \"but I know I want to protect animals. Many of the places I've visited have changed because of climate change.\""],
   q: [
    ["Why does Mateo travel so much?", "His parents are wildlife photographers.", ["He's a scientist.", "He goes to school abroad.", "He has a blog."]],
    ["Which continent hasn't he visited?", "Asia", ["Africa", "South America", "Europe"]],
    ["What has he just started?", "a blog", ["a trip to Asia", "university", "a photo book"]]
   ] },
  l: [
   ["Girl: Have you ever been to the beach in winter? Boy: Yes, once. It was freezing!", "What was the beach like?", "freezing", ["hot", "rainy", "crowded"]],
   ["The guide has just told us that the waterfall is eighty metres high.", "How high is the waterfall?", "80 m", ["18 m", "8 m", "800 m"]],
   ["We haven't seen any tigers yet, but we've already seen two elephants.", "What have they seen?", "elephants", ["tigers", "dolphins", "nothing"]],
   ["There's been no rain for three months. It's the worst drought in years.", "How long without rain?", "three months", ["three weeks", "three years", "three days"]]
  ],
  w: { u: ["Have you ever seen a volcano?", "I have never been to an island.", "We have already visited the canyon."],
   o: ["Write about three natural places you have visited or would like to visit.", "Write a blog post from a trip: what you have already done and haven't done yet."] },
  p: [
   [["island", "listen", "Wednesday", "lizard"], 3, "silent letters"],
   [["flood", "blood", "food", "mud"], 2, "oo as in flood"],
   [["drought", "out", "house", "though"], 3, "ou as in out"]
  ]
 }
});
})(window.MOVA_BQ);
