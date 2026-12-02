/* MOVA · Monthly Quiz de Matemáticas por libro (en español).
   Libros: Larousse · Ejercicios y problemas matemáticos 4° (Daniel) y Exploradores Matemáticos 2 (Andy).
   Secciones: g = Operaciones, v = Conceptos, r = Problemas, l = Dictado (se escucha en español).
   Mismo formato que libros-quiz.js; lang:"es" hace que la app muestre el quiz en español. */
(function(){
  var BK = window.MOVA_BOOKS = window.MOVA_BOOKS || {};
  var SEC = {g:"Operaciones", v:"Conceptos", r:"Problemas", l:"Dictado", w:"Escritura", p:"Sonidos"};
  BK["mate-larousse-4"] = { name: "Matemáticas · Larousse 4°", lang: "es", subj: "mate", un: "Capítulo", uns: "Capítulos", sec: SEC, who: ["daniel"], units: [
    { n: 1, t: "Número", g: ["¿Cómo se escriben los números?", "Valor posicional", "Notación desarrollada", "Antecesor y sucesor", "Números romanos"], v: [] },
    { n: 2, t: "Adición y sustracción", g: ["Suma de números naturales", "Suma con punto decimal", "Resta de números naturales", "Resta con punto decimal", "Resolución de problemas", "Cálculo mental"], v: [] },
    { n: 3, t: "Multiplicación y división", g: ["Multiplicación de números naturales", "División de números naturales", "Resolución de problemas", "Cálculo mental"], v: [] },
    { n: 4, t: "Fracciones", g: ["Fracciones propias, impropias y mixtas", "Equivalencias", "Mayor que, menor que o igual", "De impropias a mixtas", "Suma y resta de fracciones", "Resolución de problemas"], v: [] },
    { n: 5, t: "Proporcionalidad", g: ["Variación proporcional directa"], v: [] },
    { n: 6, t: "Ubicación espacial", g: ["Mapas, planos y trayectos", "Plano cartesiano"], v: [] },
    { n: 7, t: "Figuras y cuerpos geométricos", g: ["Líneas paralelas y perpendiculares", "Simetría", "Cuerpos geométricos", "Ángulos", "Perímetro", "Área"], v: [] },
    { n: 8, t: "Magnitudes y medidas", g: ["Medidas de peso", "Medidas de capacidad", "Medidas de longitud"], v: [] },
    { n: 9, t: "Estadística y probabilidad", g: ["Promedio", "Moda", "Gráficas de barras"], v: [] }
  ] };
  BK["mate-exploradores-2"] = { name: "Matemáticas · Exploradores Matemáticos 2", lang: "es", subj: "mate", un: "Viaje", uns: "Viajes", sec: SEC, who: ["andrea veliz", "andy"], units: [
    { n: 1, t: "Números", g: ["Agrupar y desagrupar hasta 1 000", "Leer y escribir números hasta 1 000", "Números en la recta numérica", "Comparar números", "Centenas y decenas", "Valor posicional con dinero", "Ordenar números", "De 1 en 1, de 10 en 10 y de 100 en 100"], v: [] },
    { n: 2, t: "Suma y resta", g: ["Completar decenas para sumar", "Sumas y restas en la recta numérica", "Sumar decenas y unidades", "Sumas y restas mentalmente", "100 menos un número", "Descomposición de números de tres cifras", "Sumas con reagrupación"], v: [] },
    { n: 3, t: "Multiplicación y división", g: ["Cantidades que se repiten", "Arreglos rectangulares", "Repartir en partes iguales"], v: [] },
    { n: 4, t: "Figuras y cuerpos geométricos", g: ["Clasificación de cuerpos", "Tangram", "Triángulos y cuadriláteros", "Pentágonos, hexágonos y octágonos"], v: [] },
    { n: 5, t: "Medida", g: ["Comparar longitudes", "Comparar capacidades", "Comparar masas", "Día, semana, mes y año"], v: [] },
    { n: 6, t: "Datos", g: ["Datos en tablas", "Datos en pictogramas"], v: [] }
  ] };

  var B = window.MOVA_BQ = window.MOVA_BQ || {};
  B["mate-larousse-4"] = {
   1: {
    rm: "Valor posicional: en 45 382 → 4 decenas de millar (40 000), 5 unidades de millar (5 000), 3 centenas (300), 8 decenas (80), 2 unidades. · Notación desarrollada: 40 000 + 5 000 + 300 + 80 + 2. · Antecesor = número − 1; sucesor = número + 1. · Romanos: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000; IV = 4, IX = 9, XL = 40, XC = 90.",
    g: [
     ["En 36 482, el 6 vale ___.", "6 000", ["600", "60 000", "60"], "El 6 está en las unidades de millar."],
     ["En 52 917, el 9 vale ___.", "900", ["9 000", "90", "9"], "El 9 está en las centenas."],
     ["En 81 305, el 8 vale ___.", "80 000", ["8 000", "800", "8"], "El 8 está en las decenas de millar."],
     ["Cincuenta y cuatro mil doce se escribe ___.", "54 012", ["54 120", "5 412", "50 412"], "54 mil y 12."],
     ["Treinta mil quinientos ocho se escribe ___.", "30 508", ["30 580", "3 508", "35 008"], "30 mil, 5 centenas y 8 unidades."],
     ["9 000 + 400 + 30 + 2 = ___", "9 432", ["9 342", "94 302", "9 423"], "Se juntan los valores de cada lugar."],
     ["20 000 + 6 000 + 70 + 1 = ___", "26 071", ["26 701", "2 671", "26 017"], "No hay centenas: va un 0 en ese lugar."],
     ["El antecesor de 30 000 es ___.", "29 999", ["30 001", "29 000", "39 999"], "Antecesor = 30 000 − 1."],
     ["El sucesor de 7 899 es ___.", "7 900", ["7 898", "7 800", "8 000"], "Sucesor = 7 899 + 1."],
     ["XXIV en números romanos es ___.", "24", ["26", "14", "204"], "XX = 20 y IV = 4."],
     ["El número 49 en romano se escribe ___.", "XLIX", ["IL", "XXXXIX", "XLVIIII"], "XL = 40 y IX = 9."],
     ["LXXVI en números romanos es ___.", "76", ["74", "56", "86"], "L = 50, XX = 20, VI = 6."]
    ],
    vd: [
     ["Número que va justo antes de otro.", "antecesor"],
     ["Número que va justo después de otro.", "sucesor"],
     ["Valor de la letra L en números romanos.", "50"],
     ["Valor de la letra C en números romanos.", "100"],
     ["Valor de la letra D en números romanos.", "500"],
     ["Escribir un número como la suma del valor de sus cifras.", "notación desarrollada"],
     ["Lugar que ocupa una cifra y que le da su valor.", "valor posicional"],
     ["Diez unidades de millar forman una…", "decena de millar"],
     ["Mil unidades forman una…", "unidad de millar"],
     ["Diez decenas forman una…", "centena"]
    ],
    r: { t: "El estadio", x: [
      "En el estadio de la ciudad caben 45 380 personas. El sábado asistieron 40 000 + 3 000 + 200 + 50 personas.",
      "En la entrada hay un reloj con números romanos y una placa que dice MCMXCIX, el año en que se construyó el estadio."],
     q: [
      ["¿Cuántas personas asistieron el sábado?", "43 250", ["40 325", "43 205", "4 325"]],
      ["¿Cuántos lugares quedaron vacíos?", "2 130", ["2 310", "12 130", "3 130"]],
      ["¿En qué año se construyó el estadio?", "1999", ["1909", "2001", "1990"]],
      ["¿Cuál es el sucesor de la capacidad del estadio?", "45 381", ["45 379", "45 390", "46 380"]]
     ] },
    l: [
     ["Sesenta y dos mil cuatrocientos cinco.", "¿Qué número escuchaste?", "62 405", ["62 450", "6 245", "60 245"]],
     ["Ocho mil noventa.", "¿Qué número escuchaste?", "8 090", ["8 900", "8 009", "80 090"]],
     ["Setenta mil setecientos siete.", "¿Qué número escuchaste?", "70 707", ["77 707", "70 770", "7 707"]],
     ["El antecesor de quince mil.", "¿Cuál es la respuesta?", "14 999", ["15 001", "14 000", "15 999"]]
    ]
   },
   2: {
    rm: "Suma y resta: acomoda unidades debajo de unidades, decenas debajo de decenas. Con punto decimal, el punto va debajo del punto. · Si en la suma pasas de 9, llevas 1. · En la resta, si arriba hay un número menor, pides prestada una decena.",
    g: [
     ["3 456 + 2 789 = ___", "6 245", ["6 235", "5 245", "6 345"], "Suma columna por columna llevando."],
     ["6 000 − 2 475 = ___", "3 525", ["4 525", "3 535", "3 425"], "Resta pidiendo prestado."],
     ["4 208 + 1 593 = ___", "5 801", ["5 791", "5 811", "6 801"], "8 + 3 = 11, llevas 1."],
     ["8 305 − 4 126 = ___", "4 179", ["4 189", "4 221", "3 179"], "Resta con préstamos."],
     ["14.75 + 3.50 = ___", "18.25", ["17.25", "18.15", "18.75"], "Punto debajo del punto."],
     ["25.00 − 8.30 = ___", "16.70", ["17.70", "16.30", "17.30"], "25.00 − 8.30."],
     ["9.40 + 6.85 = ___", "16.25", ["15.25", "16.15", "15.125"], "Suma centésimos, décimos y enteros."],
     ["57 + 43 = ___ (cálculo mental)", "100", ["90", "110", "104"], "57 + 43 completa 100."],
     ["800 − 350 = ___", "450", ["550", "350", "460"], "800 − 300 = 500; 500 − 50 = 450."],
     ["1 000 − 275 = ___", "725", ["825", "735", "775"], "1 000 − 275."]
    ],
    vd: [
     ["El resultado de una suma.", "total"],
     ["El resultado de una resta.", "diferencia"],
     ["Operación para juntar cantidades.", "suma"],
     ["Operación para saber cuánto queda o cuánto falta.", "resta"],
     ["Signo que separa los enteros de los décimos.", "punto decimal"],
     ["Calcular sin papel ni lápiz.", "cálculo mental"],
     ["La décima parte de un entero.", "décimo"],
     ["Cincuenta centavos escritos con punto decimal.", "$0.50"]
    ],
    r: { t: "La tiendita escolar", x: [
      "Valeria tiene $200.00. En la tiendita compra un sándwich de $35.50, un jugo de $18.00 y una galleta de $12.50.",
      "Después, su tía le regala $50.00 para ahorrar."],
     q: [
      ["¿Cuánto gastó Valeria en la tiendita?", "$66.00", ["$56.00", "$66.50", "$65.00"]],
      ["¿Cuánto dinero le quedó después de comprar?", "$134.00", ["$144.00", "$134.50", "$124.00"]],
      ["¿Cuánto tiene después del regalo de su tía?", "$184.00", ["$174.00", "$250.00", "$194.00"]]
     ] },
    l: [
     ["Dos mil quinientos más mil quinientos.", "¿Cuánto es?", "4 000", ["3 500", "4 500", "3 000"]],
     ["Novecientos menos doscientos cincuenta.", "¿Cuánto es?", "650", ["750", "550", "700"]],
     ["Quince pesos con setenta y cinco centavos.", "¿Qué cantidad escuchaste?", "$15.75", ["$15.07", "$57.15", "$15.57"]],
     ["Tenía ochenta y cinco canicas y regalé treinta.", "¿Cuántas me quedan?", "55", ["115", "65", "45"]]
    ]
   },
   3: {
    rm: "Multiplicación: 187 × 6 → 7 × 6 = 42 (pongo 2, llevo 4); 8 × 6 = 48 + 4 = 52 (pongo 2, llevo 5); 1 × 6 = 6 + 5 = 11 → 1 122. · División: 84 ÷ 4 = 21 porque 21 × 4 = 84. · El residuo es lo que sobra: 47 ÷ 5 = 9 y sobran 2.",
    g: [
     ["216 × 5 = ___", "1 080", ["1 050", "1 008", "1 180"], "6 × 5 = 30, llevo 3…"],
     ["143 × 7 = ___", "1 001", ["1 011", "981", "1 101"], "143 × 7."],
     ["38 × 12 = ___", "456", ["446", "466", "376"], "38 × 10 + 38 × 2 = 380 + 76."],
     ["25 × 16 = ___", "400", ["350", "410", "390"], "25 × 4 = 100; 100 × 4 = 400."],
     ["96 ÷ 3 = ___", "32", ["33", "31", "23"], "32 × 3 = 96."],
     ["144 ÷ 6 = ___", "24", ["26", "22", "34"], "24 × 6 = 144."],
     ["175 ÷ 5 = ___", "35", ["25", "45", "37"], "35 × 5 = 175."],
     ["En 58 ÷ 6, el cociente es 9 y el residuo es ___.", "4", ["2", "6", "8"], "9 × 6 = 54; 58 − 54 = 4."],
     ["500 × 10 = ___", "5 000", ["500", "50 000", "510"], "Por 10, agrega un cero."],
     ["8 × 9 = ___", "72", ["64", "81", "63"], "Tabla del 9."]
    ],
    vd: [
     ["El resultado de una multiplicación.", "producto"],
     ["El resultado de una división.", "cociente"],
     ["Lo que sobra en una división.", "residuo"],
     ["El número que se reparte en una división.", "dividendo"],
     ["El número entre el que se divide.", "divisor"],
     ["El doble de 45.", "90"],
     ["La mitad de 70.", "35"],
     ["Dos docenas.", "24"]
    ],
    r: { t: "El castillo", x: [
      "En un castillo hay 168 cuartos y cada cuarto necesita 5 muebles.",
      "Además, la reina quiere repartir 120 cobijas en partes iguales entre sus 8 torres."],
     q: [
      ["¿Cuántos muebles se necesitan en total?", "840", ["830", "173", "850"]],
      ["¿Cuántas cobijas le tocan a cada torre?", "15", ["12", "16", "112"]],
      ["Si cada mueble cuesta $10, ¿cuánto cuestan todos?", "$8 400", ["$840", "$84 000", "$8 300"]]
     ] },
    l: [
     ["Siete por ocho.", "¿Cuánto es?", "56", ["54", "48", "63"]],
     ["Cien entre cinco.", "¿Cuánto es?", "20", ["25", "50", "15"]],
     ["Seis cajas con doce lápices cada una.", "¿Cuántos lápices hay?", "72", ["18", "62", "66"]],
     ["Nueve por seis.", "¿Cuánto es?", "54", ["56", "45", "63"]]
    ]
   },
   4: {
    rm: "Propia: numerador menor que el denominador (3/4). · Impropia: numerador mayor (7/4). · Mixta: un entero y una fracción (1 3/4). · De impropia a mixta: 7 ÷ 4 = 1 y sobran 3 → 1 3/4. · Equivalentes: 1/2 = 2/4 = 4/8. · Mismo denominador: sumas o restas solo los numeradores.",
    g: [
     ["5/8 es una fracción ___.", "propia", ["impropia", "mixta", "entera"], "5 es menor que 8."],
     ["9/5 es una fracción ___.", "impropia", ["propia", "mixta", "decimal"], "9 es mayor que 5."],
     ["3 1/4 es un número ___.", "mixto", ["propio", "impropio", "decimal"], "Tiene enteros y una fracción."],
     ["1/2 = ___/10", "5", ["2", "4", "10"], "Multiplica arriba y abajo por 5."],
     ["2/3 = ___/9", "6", ["3", "4", "5"], "Multiplica arriba y abajo por 3."],
     ["11/4 como número mixto es ___.", "2 3/4", ["2 1/4", "3 1/4", "1 3/4"], "11 ÷ 4 = 2 y sobran 3."],
     ["2 1/2 como fracción impropia es ___.", "5/2", ["3/2", "4/2", "2/5"], "2 × 2 + 1 = 5."],
     ["3/5 ___ 3/8", ">", ["<", "=", "+"], "Mismo numerador: es mayor la de denominador menor."],
     ["2/7 ___ 5/7", "<", [">", "=", "+"], "Mismo denominador: compara numeradores."],
     ["4/9 + 2/9 = ___", "6/9", ["6/18", "2/9", "8/9"], "Suma solo los numeradores."],
     ["7/8 − 3/8 = ___", "4/8", ["4/0", "10/8", "4/16"], "Resta solo los numeradores."],
     ["1/2 + 1/4 = ___", "3/4", ["2/6", "2/4", "1/6"], "1/2 = 2/4; 2/4 + 1/4 = 3/4."]
    ],
    vd: [
     ["El número de abajo en una fracción.", "denominador"],
     ["El número de arriba en una fracción.", "numerador"],
     ["Fracción con el numerador menor que el denominador.", "fracción propia"],
     ["Fracción con el numerador mayor que el denominador.", "fracción impropia"],
     ["Un entero y una fracción juntos.", "número mixto"],
     ["Fracciones que valen lo mismo.", "equivalentes"],
     ["Cada parte de un pastel cortado en 4 partes iguales.", "un cuarto"],
     ["El menor número que sirve como denominador común.", "mínimo común denominador"]
    ],
    r: { t: "La pizzería", x: [
      "La familia de Sofía pidió 2 pizzas partidas en 8 rebanadas cada una.",
      "Sofía comió 3/8 de una pizza y su hermano 2/8 de la misma pizza. Su papá comió 1 1/4 de pizza."],
     q: [
      ["¿Qué fracción comieron Sofía y su hermano juntos?", "5/8", ["5/16", "1/8", "6/8"]],
      ["¿Qué fracción de esa pizza sobró?", "3/8", ["5/8", "2/8", "1/8"]],
      ["¿Cuántas rebanadas son 1 1/4 de pizza?", "10", ["9", "12", "5"]]
     ] },
    l: [
     ["Tres cuartos.", "¿Qué fracción escuchaste?", "3/4", ["4/3", "3/8", "1/4"]],
     ["Dos enteros y un medio.", "¿Qué número escuchaste?", "2 1/2", ["1/2", "2/2", "1 2/2"]],
     ["Cinco octavos.", "¿Qué fracción escuchaste?", "5/8", ["8/5", "5/6", "3/8"]],
     ["Un medio más un cuarto.", "¿Cuánto es?", "3/4", ["2/6", "2/4", "1/6"]]
    ]
   }
  };

  B["mate-exploradores-2"] = {
   1: {
    rm: "Cada centena son 100, cada decena son 10 y cada unidad es 1. · 345 = 3 centenas, 4 decenas, 5 unidades. · Antes = número − 1; después = número + 1. · Para comparar, mira primero las centenas: 472 > 427.",
    g: [
     ["3 centenas, 2 decenas y 6 unidades forman el número ___.", "326", ["362", "623", "32"], "300 + 20 + 6."],
     ["Quinientos ocho se escribe ___.", "508", ["580", "5 008", "58"], "5 centenas, 0 decenas, 8 unidades."],
     ["Después de 499 sigue ___.", "500", ["498", "400", "4 100"], "499 + 1 = 500."],
     ["Antes de 300 está ___.", "299", ["301", "200", "290"], "300 − 1 = 299."],
     ["10 decenas forman ___.", "1 centena", ["1 unidad", "10 unidades", "100 centenas"], "10 × 10 = 100."],
     ["472 ___ 427", ">", ["<", "=", "+"], "Mismas centenas; 7 decenas es más que 2."],
     ["309 ___ 390", "<", [">", "=", "+"], "0 decenas es menos que 9 decenas."],
     ["De 10 en 10: 230, 240, ___", "250", ["241", "340", "260"], "Suma 10."],
     ["De 100 en 100: 300, 400, ___", "500", ["401", "410", "600"], "Suma 100."],
     ["El número más grande es ___.", "815", ["518", "158", "185"], "Tiene más centenas."],
     ["En 607, el 6 vale ___.", "600", ["60", "6", "67"], "El 6 está en las centenas."],
     ["2 billetes de $100 y 4 monedas de $10 son ___.", "$240", ["$204", "$24", "$420"], "200 + 40."]
    ],
    vd: [
     ["Diez unidades forman una…", "decena"],
     ["Cien unidades forman una…", "centena"],
     ["El número que sigue de 999.", "1 000"],
     ["Línea con números en orden.", "recta numérica"],
     ["Signo que significa «mayor que».", ">"],
     ["Signo que significa «menor que».", "<"],
     ["Ochocientos cincuenta en número.", "850"],
     ["Número con 3 decenas y 7 unidades.", "37"]
    ],
    r: { t: "La alcancía de Leo", x: [
      "Leo tiene en su alcancía 3 billetes de $100, 4 monedas de $10 y 7 monedas de $1.",
      "Su hermana Ana tiene $374."],
     q: [
      ["¿Cuánto dinero tiene Leo?", "$347", ["$374", "$437", "$14"]],
      ["¿Quién tiene más dinero?", "Ana", ["Leo", "tienen igual", "nadie"]],
      ["¿Cuántas centenas hay en el dinero de Leo?", "3", ["4", "7", "34"]]
     ] },
    l: [
     ["Setecientos cuarenta y uno.", "¿Qué número escuchaste?", "741", ["714", "147", "700"]],
     ["Quinientos ocho.", "¿Qué número escuchaste?", "508", ["580", "58", "5 008"]],
     ["Doscientos noventa y nueve más uno.", "¿Qué número es?", "300", ["298", "2 991", "301"]],
     ["Cien, doscientos, trescientos.", "¿Qué número sigue?", "400", ["310", "301", "500"]]
    ]
   },
   2: {
    rm: "Para sumar, suma primero las unidades y después las decenas: 45 + 23 → 5 + 3 = 8; 4 + 2 = 6 → 68. · Si las unidades pasan de 9, forma una decena y llévala. · 100 − 45: de 45 a 50 son 5, de 50 a 100 son 50 → 55.",
    g: [
     ["36 + 4 = ___", "40", ["30", "41", "304"], "6 + 4 completa la decena."],
     ["45 + 23 = ___", "68", ["78", "22", "58"], "5 + 3 = 8; 4 + 2 = 6."],
     ["57 + 28 = ___", "85", ["75", "84", "95"], "7 + 8 = 15, llevas 1."],
     ["90 − 30 = ___", "60", ["120", "50", "70"], "9 decenas − 3 decenas."],
     ["100 − 45 = ___", "55", ["65", "45", "145"], "De 45 a 100 faltan 55."],
     ["100 − 80 = ___", "20", ["180", "30", "10"], "De 80 a 100 faltan 20."],
     ["234 + 152 = ___", "386", ["382", "396", "286"], "Suma centenas, decenas y unidades."],
     ["348 = 300 + 40 + ___", "8", ["80", "48", "3"], "8 unidades."],
     ["176 + 218 = ___", "394", ["384", "392", "494"], "6 + 8 = 14, llevas 1."],
     ["68 − 25 = ___", "43", ["53", "33", "93"], "8 − 5 = 3; 6 − 2 = 4."],
     ["En la recta, 25 + 10 llega a ___.", "35", ["26", "15", "45"], "Un salto de 10."],
     ["20 + 20 + 20 = ___", "60", ["40", "80", "222"], "Tres veces 20."]
    ],
    vd: [
     ["Juntar o agregar cantidades.", "suma"],
     ["Quitar una cantidad a otra.", "resta"],
     ["El resultado de una suma.", "total"],
     ["Lo que queda en una resta.", "diferencia"],
     ["Cambiar 10 unidades por 1 decena.", "reagrupar"],
     ["Resolver sin escribir, en la cabeza.", "mentalmente"],
     ["100 − 50", "50"],
     ["El doble de 40.", "80"]
    ],
    r: { t: "En la papelería", x: [
      "Mía compró un cuaderno de $35 y un lápiz de $12. Pagó con un billete de $100.",
      "En la papelería había 125 lápices y ese día vendieron 40."],
     q: [
      ["¿Cuánto gastó Mía?", "$47", ["$23", "$37", "$57"]],
      ["¿Cuánto le dieron de cambio?", "$53", ["$63", "$47", "$43"]],
      ["¿Cuántos lápices quedaron?", "85", ["165", "95", "80"]]
     ] },
    l: [
     ["Veinte más quince.", "¿Cuánto es?", "35", ["25", "45", "5"]],
     ["Cien menos treinta.", "¿Cuánto es?", "70", ["130", "60", "80"]],
     ["Tengo cuarenta y cinco canicas y gano diez.", "¿Cuántas tengo?", "55", ["35", "45", "65"]],
     ["Cincuenta menos veinticinco.", "¿Cuánto es?", "25", ["75", "35", "30"]]
    ]
   }
  };
})();
