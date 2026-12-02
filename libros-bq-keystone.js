/* MOVA · Banco de preguntas por libro: New Keystone A (U1, U2, U3, U5, U6) y Poptropica English 6 (U9 · Goodbye, repaso).
   Completa lo que ya está en libros-bq-teens.js (Keystone U4) y libros-bq-poptropica.js. Mismo formato que libros-quiz.js. */
window.MOVA_BQ = window.MOVA_BQ || {};
(function(B){
/* Si la unidad ya existe (libros-bq-keystone2.js), se combinan: se suman los reactivos nuevos y se agregan las secciones que faltan (reading, listening, phonics). */
function put(b,o){B[b]=B[b]||{};for(var k in o){var u=B[b][k],n=o[k];if(!u){B[b][k]=n;continue;}
  ["g","vd","l","p"].forEach(function(s){var seen={};var key=function(x){return s==="vd"?String(x[1]).toLowerCase():JSON.stringify(x[0]);};(u[s]||[]).forEach(function(x){seen[key(x)]=1;});u[s]=(u[s]||[]).concat((n[s]||[]).filter(function(x){return !seen[key(x)];}));});
  if(!u.r)u.r=n.r;if(!u.rm)u.rm=n.rm;if(!u.w)u.w=n.w;else if(n.w){u.w.u=(u.w.u||[]).concat((n.w.u||[]).filter(function(x){return (u.w.u||[]).indexOf(x)<0;}));u.w.o=(u.w.o||[]).concat((n.w.o||[]).filter(function(x){return (u.w.o||[]).indexOf(x)<0;}));}}}

put("new-keystone-a", {
 1: {
  rm: "Parts of speech: <b>noun</b> (clue), <b>verb</b> (solve), <b>adjective</b> (ancient), <b>adverb</b> (quickly), <b>preposition</b> (under). · Possessives: Maria<b>'s</b> map, the explorers<b>'</b> tent; <b>my / mine, your / yours, her / hers, our / ours, their / theirs</b>. · Indefinite pronouns: <b>someone, anything, nobody, everything</b> take a singular verb: Everyone <b>is</b> here.",
  g: [
   ["In \"The archaeologist found a clue,\" the word clue is a ___.", "noun", ["verb", "adjective", "adverb"], "clue names a thing → noun."],
   ["In \"The creature disappeared quickly,\" quickly is an ___.", "adverb", ["adjective", "noun", "preposition"], "It describes how → adverb."],
   ["The map is ___. I drew it myself.", "mine", ["my", "me", "I"], "Possessive pronoun without a noun → mine."],
   ["The two explorers left ___ tent near the river.", "their", ["there", "they're", "theirs"], "Possessive adjective + noun → their."],
   ["___ knows where the treasure is. It's still a mystery.", "Nobody", ["Somebody", "Everybody", "Anybody"], "Unsolved mystery → nobody knows."],
   ["Everyone in the team ___ excited about the discovery.", "is", ["are", "were", "be"], "Indefinite pronouns take a singular verb."],
   ["The ancient coins were hidden ___ a large stone.", "beneath", ["among", "during", "since"], "Location → beneath (under)."],
   ["This is my ___ notebook. She left it in class.", "sister's", ["sisters", "sister", "sisters's"], "Possessive noun → sister's."]
  ],
  vd: [
   ["A scientist who studies ancient objects and places.", "archaeologist"],
   ["Pieces of information that help solve a mystery.", "clues"],
   ["An animal or strange living being.", "creature"],
   ["Facts that show something is true.", "evidence"],
   ["Correct and exact.", "accurate"],
   ["A reason for doing something, often a crime.", "motive"],
   ["Holy; connected with religion.", "sacred"],
   ["To continue to live after danger.", "survive"],
   ["Very slow, happening little by little.", "gradual"],
   ["A noun made of two words, like sunflower.", "compound noun"]
  ],
  r: { t: "The Lost City in the Jungle", x: [
    "For centuries, people told stories about a white city hidden in the jungle of Honduras. Nobody had evidence, so many thought it was only a legend.",
    "In 2012, a team of scientists flew over the jungle with a special laser. The images revealed streets, pyramids and plazas under the trees. Later, archaeologists walked for days to reach the site and found sacred stone objects.",
    "Some mysteries remain. Why did the people disappear? Experts believe diseases arrived and the population could not survive. The jungle gradually covered everything again."],
   q: [
    ["Why did many people think the city was a legend?", "Nobody had evidence.", ["It was too far.", "It was in the sea.", "The scientists said so."]],
    ["How did the scientists first find the city?", "with a laser from the air", ["by digging", "with old maps", "by asking local people"]],
    ["What do experts think happened to the people?", "Diseases arrived.", ["They moved to the sea.", "A volcano erupted.", "They became explorers."]]
   ] },
  l: [
   ["The detective noticed three clues: a wet umbrella, a broken window and muddy footprints.", "How many clues did the detective notice?", "three", ["two", "four", "five"]],
   ["Some people believe a creature lives in the lake, but there is no accurate photo of it.", "What is missing?", "an accurate photo", ["the lake", "people", "a creature"]],
   ["The pyramid is steep: it has 365 steps, one for each day of the year.", "How many steps does it have?", "365", ["356", "300", "52"]],
   ["\"It's raining cats and dogs\" is an idiom. It means it's raining very hard.", "What does the idiom mean?", "It's raining very hard.", ["Animals are falling.", "It's a little rainy.", "Pets are outside."]]
  ],
  w: { u: ["Nobody knows the answer to the mystery.", "The map is hers, not mine.", "The archaeologists found new evidence."],
   o: ["Write about a mystery you know (real or a legend). Give three clues.", "Write five sentences and label one noun, verb, adjective and adverb in each."] },
  p: [
   [["clue", "true", "blue", "club"], 3, "ue as in clue"],
   [["sacred", "ancient", "clue", "creature"], 1, "c as /ʃ/ in ancient"],
   [["mystery", "myth", "gym", "my"], 3, "y as in myth"]
  ]
 },
 2: {
  rm: "Contrast: <b>but, yet</b> (coordinating conjunctions) / <b>however, nevertheless</b> (conjunctive adverbs, followed by a comma): It was hard; <b>however,</b> she finished. · Direct quotations: \"I'm ready,\" she said. He asked, \"<b>Are</b> you coming?\" · Simple Past: regular <b>-ed</b>, irregular (become → <b>became</b>, teach → <b>taught</b>).",
  g: [
   ["The ceremony was long, ___ the children enjoyed it.", "but", ["so", "because", "or"], "Contrast → but."],
   ["The test was difficult; ___, everyone passed.", "however", ["because", "so", "and"], "Contrast between sentences → however."],
   ["She was only twelve, ___ she spoke three languages.", "yet", ["so", "because", "for"], "yet = but (surprising contrast)."],
   ["In ancient Greece, boys ___ philosophy and music.", "studied", ["study", "studyed", "studies"], "study → studied."],
   ["My grandfather ___ a citizen of Mexico in 1980.", "became", ["become", "becomed", "becames"], "become → became."],
   ["Which sentence is punctuated correctly?", "\"Are you ready?\" asked the teacher.", ["\"Are you ready\"? asked the teacher.", "\"Are you ready? asked the teacher.\"", "Are you ready? \"asked the teacher.\""], "The question mark goes inside the quotation marks."],
   ["Her teacher ___ her to be patient.", "taught", ["teached", "teach", "thought"], "teach → taught."],
   ["The word kindness uses the suffix ___ to make a noun.", "-ness", ["-tion", "-ation", "-ful"], "kind + -ness = kindness."]
  ],
  vd: [
   ["Very old; from a long time ago.", "ancient"],
   ["A formal event for a special occasion.", "ceremony"],
   ["A person who belongs to a country.", "citizen"],
   ["Things that people are allowed to have or do by law.", "rights"],
   ["Actions repeated in the same way for tradition.", "rituals"],
   ["A strong connection between people.", "bond"],
   ["A serious disagreement.", "conflict"],
   ["To help someone.", "assist"],
   ["How tall someone is.", "height"],
   ["The words characters say in a story.", "dialogue"]
  ],
  r: { t: "Coming of Age Around the World", x: [
    "In many cultures, becoming an adult is marked with a special ceremony. In ancient Rome, boys received a white toga at about sixteen. It showed that they were citizens with new rights.",
    "In Mexico and other Latin American countries, many girls celebrate their quinceañera. The celebration includes rituals, music and a dance with the family. It is a joyful event; however, it also reminds young people of new responsibilities.",
    "Today, some teens say that growing up is a gradual process, not a single day. Nevertheless, these traditions create a strong bond between generations."],
   q: [
    ["What did Roman boys receive at about sixteen?", "a white toga", ["a sword", "a ring", "a book"]],
    ["What does a quinceañera remind young people of?", "new responsibilities", ["school exams", "ancient Rome", "their friends"]],
    ["What do the traditions create?", "a bond between generations", ["conflict in families", "new laws", "expensive parties"]]
   ] },
  l: [
   ["\"I'm nervous,\" said Ana, \"but I'm also very excited about the ceremony.\"", "How does Ana feel?", "nervous and excited", ["bored", "sad and angry", "only excited"]],
   ["The average height of a twelve-year-old is about 150 centimeters.", "What is the average height?", "about 150 cm", ["about 115 cm", "about 105 cm", "about 160 cm"]],
   ["In ancient Greece, girls did not go to school; however, some learned to read at home.", "Where did some girls learn to read?", "at home", ["at school", "in the temple", "in the market"]],
   ["To convert inches to centimeters, multiply by two point five four.", "What number do you multiply by?", "2.54", ["25.4", "2.45", "254"]]
  ],
  w: { u: ["She was tired; however, she finished the race.", "\"Where are you going?\" asked my mom.", "The ceremony began at noon."],
   o: ["Write about a celebration that marks growing up in your culture. Use however and yet.", "Write a short dialogue between a parent and a teenager. Use quotation marks correctly."] },
  p: [
   [["education", "nation", "station", "question"], 3, "-tion /ʃən/"],
   [["ceremony", "citizen", "cell", "culture"], 3, "soft c"],
   [["rights", "height", "weight", "light"], 2, "igh / eigh = /aɪ/"]
  ]
 },
 3: {
  rm: "Subject–verb agreement: The team <b>works</b>. The volunteers <b>work</b>. Each of the students <b>has</b>… · Prepositions of time: <b>in</b> 2004 / <b>in</b> December, <b>on</b> Monday / <b>on</b> May 5th, <b>at</b> 6:00 / <b>at</b> night. · Order of adjectives: opinion → size → age → color: a <b>beautiful big old red</b> boat. · Participial adjectives: <b>-ed</b> (feeling) / <b>-ing</b> (cause): an <b>amazing</b> story, <b>amazed</b> people.",
  g: [
   ["The group of volunteers ___ food every Saturday.", "collects", ["collect", "are collecting them", "collecting"], "The group (one) → collects."],
   ["Each of the founders ___ a different role.", "has", ["have", "are having", "having"], "Each of… → singular verb."],
   ["The tsunami hit the coast ___ December 26th.", "on", ["in", "at", "during"], "Dates → on."],
   ["The rescue team arrived ___ midnight.", "at", ["on", "in", "by"], "Clock times and midnight → at."],
   ["She lived in Japan ___ 2011.", "in", ["on", "at", "since on"], "Years → in."],
   ["They sailed on a ___ boat.", "beautiful large old", ["large beautiful old", "old large beautiful", "large old beautiful"], "Opinion → size → age."],
   ["The children were ___ by the gigantic wave.", "frightened", ["frightening", "fright", "frighten"], "How they felt → -ed."],
   ["It was an ___ act of kindness.", "extraordinary", ["extraordinarily", "extraordinarity", "extra ordinary"], "Adjective before the noun."]
  ],
  vd: [
   ["Very unusual and special.", "extraordinary"],
   ["People who start an organization.", "founders"],
   ["Accepting people who are different from you.", "tolerance"],
   ["To work together with others.", "cooperate"],
   ["Very, very big.", "gigantic"],
   ["A huge wave caused by an earthquake.", "tsunami"],
   ["Physical harm to something.", "damage"],
   ["A strong effect on something.", "impact"],
   ["To succeed in doing something difficult.", "achieve"],
   ["The feeling or atmosphere of a story.", "mood"]
  ],
  r: { t: "Hands Across the Coast", x: [
    "In March 2011, a gigantic tsunami hit the coast of Japan. It caused terrible damage to towns and many families lost their homes.",
    "In the days after the disaster, thousands of volunteers arrived. They cooperated to clean streets, cook meals and find lost photos for families. One group of students washed and returned more than 200,000 photos.",
    "Many volunteers said that helping others changed them. \"We came to help, but we left with new friends and a new way of seeing life,\" said one student. Their impact is still remembered today."],
   q: [
    ["When did the tsunami hit Japan?", "in March 2011", ["on March 2001", "in May 2011", "at 2011"]],
    ["What did one group of students do?", "returned lost photos", ["built houses", "cooked for tourists", "studied the tsunami"]],
    ["What did the volunteers get from helping?", "new friends and a new way of seeing life", ["money", "a prize", "a trip to Japan"]]
   ] },
  l: [
   ["The museum opens at nine on weekdays and at ten on Sundays.", "What time does it open on Sundays?", "at ten", ["at nine", "at noon", "at eight"]],
   ["The volunteers were exhausted, but they were proud of what they had achieved.", "How did the volunteers feel?", "exhausted but proud", ["bored", "frightened", "angry"]],
   ["Each of the students brings one can of food on Friday.", "What does each student bring?", "a can of food", ["a toy", "money", "clothes"]],
   ["The story has a mysterious mood. The writer uses suspense to keep you reading.", "What does the writer use?", "suspense", ["humor", "dialect", "rhyme"]]
  ],
  w: { u: ["The team works together every day.", "The volunteers arrived on Monday.", "It was an amazing experience."],
   o: ["Write about a time you helped someone. Use prepositions of time.", "Describe a volunteer project in your community. Use at least four adjectives in the correct order."] },
  p: [
   [["tsunami", "tolerance", "tiny", "take"], 0, "silent t in tsunami"],
   [["damage", "image", "village", "page"], 3, "-age /ɪdʒ/ vs /eɪdʒ/"],
   [["achieve", "believe", "piece", "friend"], 3, "ie as in achieve"]
  ]
 },
 5: {
  rm: "<b>will</b> = predictions / promises; <b>be going to</b> = plans / evidence. Certainty: <b>will definitely</b> › <b>will probably</b> › <b>might / may</b> › <b>probably won't</b> › <b>definitely won't</b>. · Imperatives: <b>Join</b> us! <b>Don't</b> waste water. · Sequence: <b>first, then, next, after that, finally</b>. · Reported speech: \"I <b>am</b> brave.\" → She said she <b>was</b> brave.",
  g: [
   ["Look at the posters! The campaign ___ start soon.", "is going to", ["will to", "goes", "is go"], "Evidence → be going to."],
   ["I think the committee ___ probably approve the project.", "will", ["is", "going", "does"], "will probably = likely."],
   ["Take an umbrella. It ___ rain later – I'm not sure.", "might", ["will definitely", "is", "must"], "Not sure → might."],
   ["___ forget to bring your script to rehearsal!", "Don't", ["Not", "No", "Doesn't"], "Negative imperative → Don't."],
   ["First, read the stage directions. ___, practice your lines.", "Then", ["Finally first", "Before", "Since"], "Sequence → then."],
   ["\"I want to be an actor.\" → He said he ___ to be an actor.", "wanted", ["wants", "will want", "has wanted"], "Reported speech: Present → Past."],
   ["\"We can win.\" → They said they ___ win.", "could", ["can", "will", "might to"], "can → could."],
   ["Someone who studies science is a scient___.", "ist", ["ic", "able", "ness"], "-ist = a person."]
  ],
  vd: [
   ["Organized actions to achieve a goal, e.g. to save water.", "campaign"],
   ["A small group chosen to make decisions.", "committee"],
   ["Food that the body needs to be healthy.", "nutrition"],
   ["To take part in an activity.", "participate"],
   ["To show something that was hidden.", "reveal"],
   ["To keep something going over time.", "sustain"],
   ["Notes in a play script that tell actors how to move.", "stage directions"],
   ["Something useful that people can use, like water or money.", "resource"],
   ["The health and happiness of people.", "welfare"],
   ["A serious play or story for the theater.", "drama"]
  ],
  r: { t: "The Garden on the Roof", x: [
    "Last year, a group of students in Monterrey noticed that their school had no green spaces. They formed a committee and started a campaign: \"One roof, one garden.\"",
    "First, they asked the principal for permission. Then, they collected old containers and seeds. After that, they invited parents to participate on weekends. Finally, the roof became a garden full of tomatoes, herbs and flowers.",
    "The principal said she was proud of them. Next year, the students are going to sell vegetables to raise money. They think other schools will probably copy their idea."],
   q: [
    ["Why did the students start the campaign?", "The school had no green spaces.", ["They wanted to sell food.", "The principal asked them.", "They had a science test."]],
    ["What did they do first?", "asked the principal for permission", ["collected seeds", "invited parents", "sold vegetables"]],
    ["What are they going to do next year?", "sell vegetables", ["build a new school", "close the garden", "start a play"]]
   ] },
  l: [
   ["Director: First, walk to the center of the stage. Then, look at the audience and say your line.", "What should the actor do first?", "walk to the center of the stage", ["say the line", "look at the audience", "leave the stage"]],
   ["The forecast says it will definitely be sunny on Saturday, but it might rain on Sunday.", "When might it rain?", "on Sunday", ["on Saturday", "both days", "never"]],
   ["The coach said that we were the best team he had ever trained.", "What did the coach say?", "They were the best team.", ["They needed to train more.", "They will lose.", "They were tired."]],
   ["Join the nutrition campaign! Eat five fruits and vegetables every day.", "How many fruits and vegetables?", "five", ["four", "three", "fifteen"]]
  ],
  w: { u: ["First, read the script. Then, practice.", "She said she was ready.", "It might rain tomorrow."],
   o: ["Write instructions for a school campaign. Use imperatives and sequence words.", "Report what three people told you this week. Use said and told."] },
  p: [
   [["campaign", "sign", "design", "sing"], 3, "silent g"],
   [["nature", "stage", "name", "natural"], 3, "a as in nature"],
   [["resource", "source", "course", "cause"], 3, "our as in course"]
  ]
 },
 6: {
  rm: "Transitions: <b>in addition, as a result, for example, on the other hand</b>. · Present Perfect for recent and unfinished time: Technology <b>has changed</b> a lot <b>this decade</b>. · Count / non-count: <b>many</b> robots, <b>much</b> research, <b>a few</b> ideas, <b>a little</b> information. · Past Perfect: When I arrived, the robot <b>had</b> already <b>cleaned</b> the room.",
  g: [
   ["Cars will be automated. ___, there will be fewer accidents.", "As a result", ["On the other hand", "For example", "However,"], "Consequence → As a result."],
   ["Robots are useful. ___, they can be expensive.", "On the other hand", ["As a result", "For example", "In addition"], "Contrast → On the other hand."],
   ["Scientists ___ made great progress in AI this year.", "have", ["has", "had been", "are"], "Present Perfect: have made."],
   ["There isn't ___ research on life on Mars yet.", "much", ["many", "a few", "few"], "research is non-count → much."],
   ["We need ___ volunteers for the science fair – about four.", "a few", ["a little", "much", "a lot"], "Count, small number → a few."],
   ["When we got to the lab, the experiment ___ already finished.", "had", ["has", "have", "was"], "Earlier past → had + participle."],
   ["Which sentence uses capital letters correctly?", "We visited the Grand Canyon in July.", ["We visited the grand canyon in july.", "we visited the Grand Canyon in July.", "We Visited The Grand Canyon In July."], "Names of places and months → capitals."],
   ["\"The future is a door\" is an example of a ___.", "metaphor", ["simile", "stanza", "pun"], "A comparison without like / as → metaphor."]
  ],
  vd: [
   ["Made by people, not natural.", "artificial"],
   ["Technology that adds digital images to the real world.", "augmented reality"],
   ["Working by machines without people.", "automated"],
   ["The edge of what is known or explored.", "frontier"],
   ["Careful study to discover new facts.", "research"],
   ["A general direction of change.", "trend"],
   ["A job or profession.", "occupation"],
   ["A comparison using like or as.", "simile"],
   ["A group of lines in a poem.", "stanza"],
   ["A way of seeing a situation.", "perspective"]
  ],
  r: { t: "A Day in 2060", x: [
    "Lena wakes up at seven. Her automated house has already made breakfast and opened the curtains. Through her augmented reality glasses, she checks the weather and her school schedule.",
    "School is different too. Students learn online for part of the day and meet in person for projects. In addition, many occupations have changed: Lena's mother designs cities on Mars, and her father is a robot trainer.",
    "On the other hand, some things haven't changed. Lena still loves reading paper books, and every weekend her family hikes in the canyons near their town. Technology is everywhere, but people still need nature."],
   q: [
    ["What has Lena's house done before she wakes up?", "made breakfast and opened the curtains", ["cleaned her room", "driven her to school", "called her teacher"]],
    ["What is her mother's occupation?", "She designs cities on Mars.", ["She's a robot trainer.", "She's a teacher.", "She's a doctor."]],
    ["What hasn't changed for Lena?", "She still loves paper books.", ["She studies in a classroom all day.", "She doesn't use glasses.", "She lives on Mars."]]
   ] },
  l: [
   ["In the last ten years, the number of electric cars has grown five times.", "How much has the number grown?", "five times", ["ten times", "fifteen times", "two times"]],
   ["The poem has four stanzas and uses free verse, so it doesn't rhyme.", "How many stanzas does it have?", "four", ["two", "three", "five"]],
   ["By the time the rocket launched, the team had worked on it for six years.", "How long had they worked on it?", "six years", ["six months", "sixteen years", "six weeks"]],
   ["I need a little information about volcanoes for my research project.", "What is the project about?", "volcanoes", ["canyons", "robots", "space"]]
  ],
  w: { u: ["Technology has changed our lives.", "As a result, people work from home.", "When I arrived, the lesson had started."],
   o: ["Describe your vision of life in 2060. Use transitions like in addition and on the other hand.", "Write a short free-verse poem about the future with one simile and one metaphor."] },
  p: [
   [["research", "search", "heard", "hear"], 3, "ear / ear sound"],
   [["future", "nature", "picture", "true"], 3, "-ture /tʃər/"],
   [["volcano", "computer", "tomato", "canyon"], 3, "stress on second syllable"]
  ]
 }
});

/* ───────── Poptropica English 6 · Unit 9 (Goodbye · repaso del libro) ───────── */
put("poptropica-6", {
 9: {
  rm: "Review: <b>good at</b> + -ing · <b>looks / smells / tastes</b> + adjective · Past Simple: I <b>visited</b>, we <b>went</b> · <b>going to</b> for plans: I<b>'m going to</b> study music. · <b>will</b> for predictions: We<b>'ll</b> stay in touch. · Comparatives: <b>better than, the best</b>.",
  g: [
   ["Next year I'm ___ to start secondary school.", "going", ["go", "will", "goes"], "Plans → be going to."],
   ["We ___ always remember this class.", "will", ["are", "going", "did"], "Prediction / promise → will."],
   ["Last summer our class ___ to the science museum.", "went", ["goed", "go", "goes"], "go → went."],
   ["Sara is good at ___ pictures.", "drawing", ["draw", "draws", "to draw"], "good at + -ing."],
   ["This was the ___ year of primary school!", "best", ["better", "goodest", "most good"], "good → the best."],
   ["The cake ___ delicious. Can I have more?", "tastes", ["taste", "tastes like", "is taste"], "taste + adjective."],
   ["Did you ___ the school play?", "enjoy", ["enjoyed", "enjoys", "enjoying"], "Did + base verb."],
   ["I'm going to miss you, ___ I'm excited about the future.", "but", ["so", "because", "or"], "Contrast → but."]
  ],
  vd: [
   ["A book with photos of all the students in a school year.", "yearbook"],
   ["The ceremony when you finish school.", "graduation"],
   ["Something you remember from the past.", "memory"],
   ["To feel sad because someone is not with you.", "miss"],
   ["To continue talking to someone after you leave.", "keep in touch"],
   ["A prize you get for good work.", "award"],
   ["The school after primary school.", "secondary school"],
   ["A party at the end of the school year.", "farewell party"],
   ["What you say when you leave.", "goodbye"],
   ["A person in your class.", "classmate"]
  ],
  r: { t: "Our Last Day", x: [
    "Today is our last day of primary school. In the morning we had our graduation ceremony. Our teacher, Mr. Brown, gave everyone an award. I got the award for 'Best Reader'!",
    "After the ceremony we signed each other's yearbooks. My best friend Leo wrote: 'You're the funniest classmate ever. We'll keep in touch!' I'm going to miss him because he's going to a different secondary school.",
    "In the afternoon there was a farewell party with music and a big chocolate cake. It was sad, but it was also the best day of the year."],
   q: [
    ["What award did the writer get?", "Best Reader", ["Best Classmate", "Best Artist", "Best Athlete"]],
    ["Why is the writer going to miss Leo?", "Leo is going to a different school.", ["Leo is moving to another country.", "Leo is angry.", "Leo is sick."]],
    ["What was at the farewell party?", "music and a chocolate cake", ["a play", "a film", "a sports competition"]]
   ] },
  l: [
   ["Girl: What are you going to do in the summer? Boy: I'm going to visit my grandparents in Canada.", "Where are the boy's grandparents?", "Canada", ["Mexico", "England", "Spain"]],
   ["I'll never forget our trip to the zoo in fourth grade. We saw a baby elephant!", "What did they see at the zoo?", "a baby elephant", ["a lion", "a giraffe", "a tiger"]],
   ["Please write your name and a message in my yearbook.", "What does the speaker want?", "a message in the yearbook", ["a photo", "a gift", "a phone number"]],
   ["The graduation ceremony starts at ten o'clock in the school hall.", "Where is the ceremony?", "in the school hall", ["in the park", "in the classroom", "in the gym"]]
  ],
  w: { u: ["I'm going to miss my classmates.", "We will keep in touch.", "This was the best year ever."],
   o: ["Write a message for a classmate's yearbook.", "Write about your favorite memory from primary school and your plans for next year."] },
  p: [
   [["miss", "kiss", "this", "mice"], 3, "i as in miss"],
   [["year", "hear", "near", "bear"], 3, "ear as in year"],
   [["award", "warm", "water", "car"], 3, "war sound"]
  ]
 }
});
})(window.MOVA_BQ);
