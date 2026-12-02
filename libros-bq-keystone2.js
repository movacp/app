/* MOVA · Banco de preguntas · New Keystone A · Units 1, 2, 3, 5 y 6 (v150).
   Solo agrega unidades que aún no existen. Cargar después de libros-bq-teens.js. */
(function(){
var B = window.MOVA_BQ = window.MOVA_BQ || {};
function add(k, n, u){ B[k] = B[k] || {}; if (!B[k][n]) B[k][n] = u; }

add("new-keystone-a", 1, {
 rm: "Prepositions of location: <b>in, on, under, above, below, beside, between, among, behind, across from</b>. · Possessives: noun + <b>'s</b> (the explorer's map), plural <b>s'</b> (the scientists' notes) · adjectives <b>my, your, his, her, its, our, their</b> · pronouns <b>mine, yours, his, hers, ours, theirs</b>. · Indefinite pronouns: <b>someone, anyone, no one, everything, nothing…</b> take a singular verb: <i>Everyone <b>is</b> here.</i>",
 g: [
  ["The ancient map was hidden ___ two heavy stones.", "between", ["among", "across", "on"], "Two things → between."],
  ["The treasure was found ___ the ruins of the temple.", "among", ["between", "beside", "across from"], "Many things → among."],
  ["This notebook isn't mine. It's ___.", "hers", ["her", "she's", "hers'"], "Possessive pronoun → hers."],
  ["The ___ discovery surprised the whole world.", "archaeologists'", ["archaeologist's's", "archaeologists", "archaeologists's"], "Plural possessive → s'."],
  ["The creature hid ___ tail under the leaves.", "its", ["it's", "his", "their"], "its = possessive (no apostrophe)."],
  ["Everyone ___ excited about the mystery.", "is", ["are", "were", "be"], "Indefinite pronoun → singular verb."],
  ["___ knows where the sacred stone is. It's a total mystery!", "No one", ["Anyone", "Someone", "Everyone"], "Negative meaning → no one."],
  ["Is there ___ in the box? — No, it's empty.", "anything", ["something", "nothing", "everything"], "Question → anything."],
  ["The detective's office is ___ the museum, on the other side of the street.", "across from", ["among", "between", "inside"], "Opposite side → across from."],
  ["We found clues, but ___ of them were useful.", "none", ["no one", "nothing", "anyone"], "none of + plural."]
 ],
 vd: [
  ["A scientist who studies ancient objects and places.", "archaeologist"], ["Pieces of information that help solve a mystery.", "clues"],
  ["An animal or imaginary being, often strange.", "creature"], ["Stopped being seen; went away suddenly.", "disappeared"],
  ["Stories about magic and imaginary worlds.", "fantasy"], ["Holy; very important for a religion.", "sacred"],
  ["Correct and exact.", "accurate"], ["Something that is difficult to explain or understand.", "mystery"],
  ["To find the answer to a problem.", "solve"], ["Facts or signs that show something is true.", "evidence"]
 ],
 r: { t: "The Lost Statue", x: [
   "In 1922, a small stone statue disappeared from a village temple in Peru. For decades, nobody knew where it was, and the villagers believed it had been taken by a mysterious creature from the mountains.",
   "In 2019, an archaeologist named Lucía Ramos studied old photographs of the temple. Among the details, she noticed a tiny symbol on a wall that matched a symbol in a museum catalogue in Europe.",
   "After two years of careful research and accurate documents, the museum agreed that the statue belonged to the village. It returned home in 2021, and the villagers celebrated with music and food."],
  q: [
   ["What did the villagers believe at first?", "A creature from the mountains took the statue.", ["A museum bought the statue.", "The statue broke.", "An archaeologist hid it."]],
   ["What clue helped Lucía?", "A symbol in old photographs.", ["A letter from a thief.", "A map under the temple.", "A video of the theft."]],
   ["When did the statue return to the village?", "In 2021.", ["In 1922.", "In 2019.", "It never returned."]]
  ] },
 w: { u: ["The map was hidden between two stones.", "Everyone is curious about the mystery.", "This notebook is hers, not mine."], o: ["Write a short mystery story (80–100 words). Use prepositions of location and indefinite pronouns.", "Describe a famous unsolved mystery. Why do you think nobody has solved it?"] }
});

add("new-keystone-a", 2, {
 rm: "Contrast: <b>but, yet</b> (coordinating conjunctions) · <b>however, nevertheless</b> (conjunctive adverbs, after a period or semicolon + comma): <i>Life was hard; <b>however</b>, they were happy.</i> · Direct quotations: <i>\"I'm ready,\" she said.</i> / <i>He asked, \"Are you coming?\"</i> · <b>Simple Past</b>: regular <b>-ed</b> and irregular verbs (become → became, teach → taught).",
 g: [
  ["Ancient Spartan boys trained hard; ___, they rarely complained.", "however", ["but", "because", "so"], "After a semicolon → however,"],
  ["The ceremony was long, ___ the children enjoyed it.", "but", ["however", "although", "despite"], "Two clauses with a comma → but."],
  ["Girls in Athens didn't go to school. ___, many of them learned to read at home.", "Nevertheless", ["But", "Yet,", "Because"], "New sentence → Nevertheless,"],
  ["\"When will I become a citizen?\" ___ asked.", "he", ["said he", "he said:", "asked he"], "Quotation + reporting verb: …?\" he asked."],
  ["\"Are you ready?\" the teacher ___.", "asked", ["said", "told", "answered"], "Question in quotation marks → asked."],
  ["Young Romans ___ adults at the age of fourteen.", "became", ["becomed", "become", "becoming"], "become → became."],
  ["Their parents ___ them important traditions.", "taught", ["teached", "teach", "taughted"], "teach → taught."],
  ["The young warriors ___ a test of courage.", "passed", ["past", "pass", "passing"], "Regular verb: pass → passed."],
  ["Did children in ancient Egypt ___ to school?", "go", ["went", "goes", "going"], "Did + base form."],
  ["Education was a right for boys, ___ not for most girls.", "but", ["however", "nevertheless", "so"], "Short contrast inside a sentence → but."]
 ],
 vd: [
  ["Very old; from a long time ago.", "ancient"], ["A formal event to celebrate something important.", "ceremony"],
  ["A person who legally belongs to a country.", "citizen"], ["The process of teaching and learning.", "education"],
  ["Things that every person should be allowed to have or do.", "rights"], ["Actions that are always done in the same way, often in ceremonies.", "rituals"],
  ["Related to ancient Greece and Rome.", "classical"], ["The ideas, customs and art of a group of people.", "culture"],
  ["Being an adult, not a child.", "adulthood"], ["Something people have done for a very long time.", "tradition"]
 ],
 r: { t: "Coming of Age Around the World", x: [
   "In many cultures, a special ceremony marks the moment when a child becomes an adult. In Japan, young people celebrate Seijin no Hi when they turn twenty; they wear traditional clothes and visit shrines.",
   "In some Latin American countries, girls celebrate their quinceañera at fifteen. The celebration includes a religious ceremony, a big party and a special dance with the family.",
   "These rituals are different; however, they share one idea: growing up brings new rights and new responsibilities, and the community is there to celebrate it."],
  q: [
   ["At what age do young people celebrate Seijin no Hi?", "Twenty.", ["Fifteen.", "Eighteen.", "Twelve."]],
   ["What does a quinceañera include?", "A ceremony, a party and a family dance.", ["A school exam.", "A trip to Japan.", "A visit to a shrine."]],
   ["What idea do these rituals share?", "Growing up brings rights and responsibilities.", ["Children must leave home.", "Only girls celebrate.", "Parties are more important than ceremonies."]]
  ] },
 w: { u: ["Life was difficult; however, they were happy.", "She asked, \"Can I join the ceremony?\"", "The boys became citizens at eighteen."], o: ["Describe a coming-of-age celebration in your family or country. Use however and but.", "Write a short dialogue between a parent and a teen about growing up. Use direct quotations."] }
});

add("new-keystone-a", 3, {
 rm: "Subject–verb agreement: <i>The <b>group</b> of volunteers <b>helps</b>… · My friends and I <b>help</b>…</i> · Prepositions of time: <b>at</b> + clock time / night · <b>on</b> + days and dates · <b>in</b> + months, years, seasons, parts of the day. · Adjective order: opinion → size → age → color → origin → material + noun: <i>a beautiful old Mexican house</i>.",
 g: [
  ["The team of volunteers ___ every Saturday.", "meets", ["meet", "are meeting", "have met"], "The team (singular) → meets."],
  ["My brother and my cousin ___ at the food bank.", "help", ["helps", "is helping", "has help"], "Two subjects with and → plural verb."],
  ["Martin Luther King Jr. was born ___ January 15, 1929.", "on", ["in", "at", "by"], "Dates → on."],
  ["The community center opens ___ 8 a.m.", "at", ["on", "in", "by"], "Clock time → at."],
  ["Many people volunteer ___ the winter.", "in", ["on", "at", "during in"], "Seasons → in."],
  ["She lives in a ___ house.", "beautiful old white", ["white old beautiful", "old beautiful white", "white beautiful old"], "Opinion → age → color."],
  ["Each of the founders ___ a different idea.", "had", ["have", "were having", "are having"], "Each of → singular (past: had)."],
  ["Neither the students nor the teacher ___ ready.", "is", ["are", "were being", "have"], "Neither… nor: verb agrees with the nearest subject (teacher)."],
  ["They worked together ___ the night to build the dam.", "at", ["on", "in", "by"], "at night."],
  ["He bought a ___ bag for the donations.", "big brown leather", ["leather brown big", "brown big leather", "big leather brown"], "Size → color → material."]
 ],
 vd: [
  ["Killed, usually a famous person, for political reasons.", "assassinated"], ["Very unusual and surprising.", "extraordinary"],
  ["People who start an organization or a country.", "founders"], ["Fighting against something you think is unfair.", "resistance"],
  ["Accepting people who are different from you.", "tolerance"], ["To work together to do something.", "cooperate"],
  ["A wall built across a river to hold back water.", "dam"], ["A plan for how things are organized.", "arrangement"],
  ["A person who works without being paid to help others.", "volunteer"], ["To give money or things to help people.", "donate"]
 ],
 r: { t: "The Neighbors Who Built a Library", x: [
   "In 2015, the small town of San Felipe had no public library. Children walked two hours to borrow books in the next town, and many families could not buy books.",
   "A group of neighbors decided to cooperate. They collected donations every weekend, and a local carpenter built shelves from old wooden doors. In winter, they painted the walls of an empty house.",
   "On May 3, 2017, the library opened with more than 2,000 books. Today it has reading clubs, homework help and English classes, and the founders say that helping others helped them become a real community."],
  q: [
   ["What was the problem in San Felipe?", "It had no public library.", ["It had no school.", "Books were free.", "The library closed."]],
   ["How did the carpenter help?", "He built shelves from old doors.", ["He donated money.", "He taught English.", "He painted the walls."]],
   ["What do the founders say?", "Helping others made them a community.", ["They want to close the library.", "They need more carpenters.", "Children don't like reading."]]
  ] },
 w: { u: ["The group of volunteers meets on Saturdays.", "My friends and I help at the shelter.", "She lives in a beautiful old house."], o: ["Write about a person who helps your community. Use prepositions of time.", "How can teenagers help others? Write a paragraph with three ideas."] }
});

add("new-keystone-a", 5, {
 rm: "<b>be going to</b> (plans, evidence) / <b>will</b> (predictions, decisions, promises). · Certainty: <b>will definitely</b>, <b>will probably</b>, <b>might / may</b>, <b>probably won't</b>, <b>definitely won't</b>. · Imperatives: <b>Write</b> your name. <b>Don't</b> forget. · Sequence: <b>first, next, then, after that, finally</b>. · Reported speech: \"I will help.\" → She said she <b>would</b> help.",
 g: [
  ["Look at those clouds! It ___ rain.", "is going to", ["will", "might to", "going to"], "Evidence now → be going to."],
  ["I think the campaign ___ be a success.", "will", ["is going", "might to", "goes to"], "Opinion / prediction → will."],
  ["We're not sure. The committee ___ change the date.", "might", ["will definitely", "is going", "must"], "Uncertain → might."],
  ["She'll ___ win the election. Everyone supports her.", "definitely", ["probable", "might", "maybe"], "Very sure → will definitely."],
  ["___ forget to bring your notebook!", "Don't", ["Not", "No", "Doesn't"], "Negative imperative → Don't."],
  ["___, mix the ingredients. Then, bake for 20 minutes.", "First", ["Finally", "After", "Last"], "Beginning of a sequence → First."],
  ["\"I will help you,\" he said. → He said he ___ help me.", "would", ["will", "can", "is going"], "will → would in reported speech."],
  ["\"We are going to travel,\" they said. → They said they ___ going to travel.", "were", ["are", "was", "will be"], "are → were."],
  ["Healthy food ___ probably become more expensive.", "will", ["is", "might to", "going"], "will + probably."],
  ["After that, ___ the results to the committee.", "present", ["presenting", "presents", "to present"], "Imperative = base form."]
 ],
 vd: [
  ["A planned series of actions to achieve a goal.", "campaign"], ["A group of people chosen to make decisions.", "committee"],
  ["One of the seven large areas of land on Earth.", "continent"], ["Based on the idea that everyone can vote and decide.", "democratic"],
  ["Not made by people; from nature.", "natural"], ["The food you eat and how it keeps you healthy.", "nutrition"],
  ["A way of dealing with a problem.", "approach"], ["The ability to do brave things without fear.", "courage"],
  ["The ability to create new ideas and pictures in your mind.", "imagination"], ["To change something so it is better.", "improve"]
 ],
 r: { t: "A School Garden for the Future", x: [
   "When the students at Riverside School learned that many children ate very few vegetables, they decided to start a campaign called \"Grow It, Eat It\". First, they formed a committee and asked the principal for a piece of land.",
   "Next, they planted tomatoes, lettuce and beans. Some parents said the garden probably wouldn't survive the hot summer; however, the students organized watering shifts and the plants grew.",
   "Now the school cafeteria uses the vegetables twice a week. The students say they will definitely continue next year, and they might share their seeds with other schools on the continent."],
  q: [
   ["Why did the students start the campaign?", "Many children ate very few vegetables.", ["They wanted to sell vegetables.", "The cafeteria closed.", "Their parents asked them."]],
   ["What did some parents think?", "The garden wouldn't survive the summer.", ["The garden was too big.", "The vegetables were expensive.", "The students were lazy."]],
   ["What might the students do in the future?", "Share seeds with other schools.", ["Close the garden.", "Stop planting beans.", "Move to another continent."]]
  ] },
 w: { u: ["It is going to rain this afternoon.", "Don't forget to bring your notebook.", "She said she would help us."], o: ["Write the steps to start a campaign at your school. Use first, next, then and finally.", "Predict your life in ten years. Use will definitely, will probably and might."] }
});

add("new-keystone-a", 6, {
 rm: "Transitions: <b>in addition, as a result, on the other hand, for example</b>. · Present Perfect for recent events and unfinished time: <i>Scientists <b>have developed</b> new robots this year.</i> · Count / non-count nouns: <b>many</b> robots / <b>much</b> energy · <b>a few</b> / <b>a little</b> · Past Perfect: <i>By 2020, engineers <b>had built</b> automated cars.</i> · Capital letters for names, places, days and months.",
 g: [
  ["Robots can work all day. ___, they don't get tired.", "In addition", ["On the other hand", "However", "For example"], "Adding information → In addition."],
  ["The city used solar panels. ___, pollution decreased.", "As a result", ["For example", "In addition", "On the other hand"], "Consequence → As a result."],
  ["Technology helps us. ___, it can make us less active.", "On the other hand", ["As a result", "In addition", "For example"], "Contrast → On the other hand."],
  ["Scientists ___ a new type of battery this year.", "have developed", ["developed have", "has developed", "are develop"], "Present Perfect: have + participle."],
  ["How ___ energy does a smart home use?", "much", ["many", "a few", "few"], "energy is non-count → much."],
  ["There are only ___ automated buses in our city.", "a few", ["a little", "much", "little"], "Countable → a few."],
  ["By the time we arrived, the robot ___ the room.", "had cleaned", ["has cleaned", "cleaned had", "was clean"], "Earlier past action → Past Perfect."],
  ["She ___ never seen augmented reality before 2023.", "had", ["has", "was", "did"], "Past Perfect: had + never + participle."],
  ["We need ___ information before we decide.", "more", ["many", "a few", "fewer"], "information is non-count → more / much."],
  ["Engineers ___ already tested the robots when the storm started.", "had", ["have", "has", "were"], "Past Perfect: had + participle."]
 ],
 vd: [
  ["Made by people, not natural.", "artificial"], ["Technology that adds digital images to the real world.", "augmented reality"],
  ["Done by machines, not people.", "automated"], ["Deep valleys with steep sides, often with a river.", "canyons"],
  ["The edge of what is known or explored.", "frontier"], ["Mountains that can erupt with lava.", "volcanoes"],
  ["A machine that can do tasks automatically.", "robot"], ["To create something new for the first time.", "invent"],
  ["Not existing yet; in the time after now.", "future"], ["To travel to a new place to learn about it.", "explore"]
 ],
 r: { t: "Living on the New Frontier", x: [
   "For centuries, people have dreamed of living on other planets. Today, engineers are designing automated homes that could protect people from the extreme cold and radiation on Mars.",
   "These homes would use artificial light to grow food and robots to repair the walls. In addition, astronauts could use augmented reality glasses to see maps of canyons and volcanoes before they explore them.",
   "On the other hand, some scientists say that we should solve problems on Earth first. By 2030, they hope, we will have learned enough to protect both our planet and the new frontier."],
  q: [
   ["What are engineers designing?", "Automated homes for Mars.", ["Cars for the Moon.", "Robots for schools.", "New volcanoes."]],
   ["How could astronauts use augmented reality?", "To see maps before exploring.", ["To grow food.", "To repair walls.", "To call Earth."]],
   ["What do some scientists think?", "We should solve problems on Earth first.", ["Mars is too small.", "Robots are dangerous.", "We should stop exploring."]]
  ] },
 w: { u: ["Scientists have developed a new robot.", "As a result, pollution decreased.", "There are only a few automated buses."], o: ["Describe your vision of life in 2050. Use in addition, as a result and on the other hand.", "Would you like to live on Mars? Give two reasons for and two against."] }
});
})();
