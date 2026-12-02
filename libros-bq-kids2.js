/* MOVA · Banco de preguntas · Dream Makers 2 (Unit 1) y Dream Makers 3 (Units 1–3) (v149).
   Solo agrega unidades que aún no existen. Cargar después de libros-bq-dreammakers.js. */
(function(){
var B = window.MOVA_BQ = window.MOVA_BQ || {};
function add(k, n, u){ B[k] = B[k] || {}; if (!B[k][n]) B[k][n] = u; }

add("dream-makers-2", 1, {
 rm: "What's <b>your</b> name? — <b>My</b> name's Ana. / <b>I'm</b> Ana. · What's <b>his</b> name? — <b>He's</b> Leo. · What's <b>her</b> name? — <b>She's</b> Mia. · I → my · you → your · he → his · she → her · we → our",
 g: [
  ["What's ___ name? — My name's Tom.", "your", ["you", "my", "his"], "you → your."],
  ["___ name's Sofía.", "My", ["I", "Me", "Your"], "I → my."],
  ["This is Leo. ___ is a new student.", "He", ["She", "His", "It"], "A boy → he."],
  ["This is Mia. ___ name is Mia.", "Her", ["His", "She", "He"], "A girl → her."],
  ["What's ___ name? — His name's Max.", "his", ["her", "he", "your"], "A boy → his."],
  ["Hello! ___ Andrea.", "I'm", ["I", "My", "Me"], "I'm = I am."],
  ["This is ___ teacher. We love her!", "our", ["we", "us", "they"], "we → our."],
  ["She ___ my friend.", "is", ["am", "are", "be"], "she → is."]
 ],
 vd: [
  ["You say it when you meet someone.", "hello"], ["You say it when you leave.", "goodbye"], ["A child who is a girl.", "girl"],
  ["A child who is a boy.", "boy"], ["A person you like and play with.", "friend"], ["A person who learns at school.", "student"],
  ["You say it at 8 a.m.: Good ___!", "morning"], ["Not old.", "new"]
 ],
 w: { u: ["My name is Ana.", "What's your name?", "She is my friend."], o: ["Write about you: My name is… I am… years old.", "Draw your best friend. Write: His / Her name is…"] }
});

add("dream-makers-3", 1, {
 rm: "Days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. · <b>on</b> + day: on Monday · <b>in</b> + month / season: in May, in summer. · My birthday is <b>in</b> June. · Monday is <b>before</b> Tuesday. Friday is <b>after</b> Thursday.",
 g: [
  ["My birthday is ___ July.", "in", ["on", "at", "of"], "Months → in."],
  ["I have art ___ Tuesday.", "on", ["in", "at", "to"], "Days → on."],
  ["Wednesday is ___ Thursday.", "before", ["after", "on", "in"], "Wed → Thu."],
  ["Saturday is ___ Friday.", "after", ["before", "in", "on"], "Fri → Sat."],
  ["My favorite season is ___. It's hot!", "summer", ["winter", "fall", "Monday"], "Hot season → summer."],
  ["What day ___ today? — It's Monday.", "is", ["are", "am", "do"], "What day is today?"],
  ["When ___ you have P.E.? — On Friday.", "do", ["does", "is", "are"], "When do you have…?"],
  ["I'm nine years ___.", "old", ["age", "years", "big"], "I'm nine years old."]
 ],
 vd: [
  ["The day after Sunday.", "Monday"], ["The day after Thursday.", "Friday"], ["The first month of the year.", "January"],
  ["The last month of the year.", "December"], ["Seven days together.", "week"], ["The season with snow and cold.", "winter"],
  ["The season with flowers.", "spring"], ["The school subject with numbers.", "math"], ["The school subject where you paint.", "art"], ["The subject where you run and play sports.", "P.E."]
 ],
 w: { u: ["My birthday is in May.", "Today is Wednesday.", "I have English on Monday."], o: ["Write about your birthday: When is it? What do you do?", "What's your favorite season? Why?"] }
});

add("dream-makers-3", 2, {
 rm: "What <b>are you wearing</b>? — <b>I'm wearing</b> a blue T-shirt. · <b>He's / She's wearing</b> a red dress. · <b>This is</b> my cap. (one) · <b>These are</b> my shoes. (two or more)",
 g: [
  ["I'm ___ a green jacket.", "wearing", ["wear", "wears", "weared"], "I'm wearing…"],
  ["She's wearing ___ yellow dress.", "a", ["an", "these", "two"], "One thing → a."],
  ["___ are my new sneakers.", "These", ["This", "It", "Is"], "Plural → these."],
  ["___ is my cap.", "This", ["These", "They", "Are"], "One thing → this."],
  ["What ___ you wearing?", "are", ["is", "do", "am"], "What are you wearing?"],
  ["He's wearing blue ___.", "pants", ["pant", "a pants", "dress"], "pants is plural."],
  ["___ wearing a skirt and boots.", "She's", ["She", "Her", "She are"], "She's = She is."],
  ["It's cold. I'm wearing a ___.", "jacket", ["shorts", "flip-flops", "T-shirt"], "Cold → jacket."]
 ],
 vd: [
  ["You wear them on your feet in the snow.", "boots"], ["You wear it on your head.", "cap"], ["Short pants for hot days.", "shorts"],
  ["Shoes for sports.", "sneakers"], ["You wear them on your feet, inside your shoes.", "socks"], ["A girl's piece of clothing, like a long shirt.", "dress"],
  ["You wear it when it's cold, over your T-shirt.", "jacket"], ["Clothes all students wear at school.", "uniform"], ["Shoes for the beach.", "flip-flops"], ["A girl's piece of clothing, from the waist down.", "skirt"]
 ],
 w: { u: ["I'm wearing a red T-shirt.", "These are my new shoes.", "She is wearing a blue dress."], o: ["What are you wearing today? Write three sentences.", "Draw your friend. Write what he / she is wearing."] }
});

add("dream-makers-3", 3, {
 rm: "How many… <b>are there</b>? — <b>There is</b> one cat. / <b>There are</b> twenty-five pencils. · 21 twenty-one · 30 thirty · 40 forty · 50 fifty · plus (+) · minus (−) · times (×) · equals (=)",
 g: [
  ["How many apples ___ there?", "are", ["is", "am", "do"], "How many… are there?"],
  ["There ___ one dog in the park.", "is", ["are", "am", "be"], "One → there is."],
  ["There ___ thirty students in my school bus.", "are", ["is", "am", "be"], "Many → there are."],
  ["Fifteen plus seventeen ___ thirty-two.", "equals", ["plus", "minus", "times"], "= equals."],
  ["Five ___ six equals thirty.", "times", ["plus", "minus", "equals"], "× times."],
  ["Forty ___ ten equals thirty.", "minus", ["plus", "times", "equals"], "− minus."],
  ["He's twenty-___ years old. (21)", "one", ["first", "eleven", "won"], "21 = twenty-one."],
  ["Ten is ___ than twenty.", "less", ["more", "plus", "many"], "10 < 20 → less."]
 ],
 vd: [
  ["The number 30.", "thirty"], ["The number 40.", "forty"], ["The number 50.", "fifty"],
  ["The number 25.", "twenty-five"], ["The sign +.", "plus"], ["The sign −.", "minus"],
  ["The sign ×.", "times"], ["The sign =.", "equals"], ["Not less; a bigger number.", "more"], ["Not more; a smaller number.", "less"]
 ],
 w: { u: ["There are thirty pencils.", "How many books are there?", "Five times two equals ten."], o: ["Count things in your classroom. Write: There are… / There is…", "Write three math problems in words. Example: Twenty plus ten equals thirty."] }
});
})();
