function go(id){
    document.querySelectorAll(".page").forEach(p =>
        p.classList.remove("active")
    );
    document.getElementById(id).classList.add("active");
}

/* 💜 corazones flotantes */
for(let i = 0; i < 40; i++){

    let h = document.createElement("div");

    h.innerHTML = "💜";
    h.style.position = "fixed";
    h.style.left = Math.random() * 100 + "vw";
    h.style.top = Math.random() * 80 + "vh";
    h.style.fontSize = (15 + Math.random() * 25) + "px";
    h.style.opacity = "0.7";
    h.style.pointerEvents = "none";
    h.style.zIndex = "-4";

    document.body.appendChild(h);
}

/* 🌌 GALAXIA */
window.addEventListener("load", () => {

    const canvas = document.getElementById("galaxy");
    if(!canvas) return;

    const ctx = canvas.getContext("2d");

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    let stars = [];
    let deepStars = [];
    let glowStars = [];

    let mouse = {
        x: w / 2,
        y: h / 2
    };

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    /* 🌠 CONSTELACIÓN */
    let constellation = [];

    function initConstellation(){

        constellation = [];

        for(let i = 0; i < 25; i++){

            constellation.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 2 + 1
            });

        }
    }

    function connectPoints(){

        for(let i = 0; i < constellation.length; i++){

            for(let j = i + 1; j < constellation.length; j++){

                let a = constellation[i];
                let b = constellation[j];

                let dx = a.x - b.x;
                let dy = a.y - b.y;

                let dist = Math.sqrt(dx * dx + dy * dy);

                if(dist < 140){

                    ctx.beginPath();

                    ctx.strokeStyle =
                        `rgba(168,85,247,${1 - dist/140})`;

                    ctx.lineWidth = 1;

                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);

                    ctx.stroke();
                }
            }
        }
    }

    function createStars(arr,count,size,speed){

        for(let i = 0; i < count; i++){

            arr.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * size,
                s: Math.random() * speed,
                a: Math.random()
            });

        }
    }

    createStars(stars,180,2.2,0.25);
    createStars(deepStars,120,3.0,0.15);
    createStars(glowStars,70,4.2,0.1);

    initConstellation();

    function draw(){

        ctx.clearRect(0,0,w,h);

        /* 💜 fondo galaxia */
        let bg = ctx.createRadialGradient(
            w/2,h/2,0,
            w/2,h/2,w
        );

        bg.addColorStop(0,"#4c1d95");
        bg.addColorStop(0.5,"#1a002b");
        bg.addColorStop(1,"#000000");

        ctx.fillStyle = bg;
        ctx.fillRect(0,0,w,h);

        /* ✨ estrellas blancas */
        for(let s of stars){

            ctx.fillStyle =
                `rgba(255,255,255,${0.6 + s.a * 0.8})`;

            ctx.beginPath();
            ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
            ctx.fill();

            s.y += s.s;

            s.x += (mouse.x - w/2) * 0.0003;
            s.y += (mouse.y - h/2) * 0.0003;

            if(s.y > h){
                s.y = 0;
                s.x = Math.random() * w;
            }
        }

        /* 💜 estrellas moradas */
        for(let s of deepStars){

            ctx.fillStyle =
                `rgba(168,85,247,${0.5 + s.a * 0.7})`;

            ctx.beginPath();
            ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
            ctx.fill();

            s.y += s.s;

            if(s.y > h){
                s.y = 0;
                s.x = Math.random() * w;
            }
        }

        /* ✨ glow */
        for(let s of glowStars){

            let glow = ctx.createRadialGradient(
                s.x,s.y,0,
                s.x,s.y,s.r*4
            );

            glow.addColorStop(
                0,
                "rgba(216,180,254,1)"
            );

            glow.addColorStop(
                1,
                "rgba(0,0,0,0)"
            );

            ctx.fillStyle = glow;

            ctx.beginPath();
            ctx.arc(
                s.x,
                s.y,
                s.r*2,
                0,
                Math.PI*2
            );

            ctx.fill();

            s.y += s.s;

            if(s.y > h){
                s.y = 0;
                s.x = Math.random() * w;
            }
        }

        /* 🌠 constelación */
        connectPoints();

        for(let p of constellation){

            ctx.beginPath();

            ctx.fillStyle =
                "rgba(255,255,255,0.8)";

            ctx.shadowBlur = 10;
            ctx.shadowColor = "#a855f7";

            ctx.arc(
                p.x,
                p.y,
                p.r,
                0,
                Math.PI*2
            );

            ctx.fill();

            p.x += (mouse.x - w/2) * 0.0001;
            p.y += (mouse.y - h/2) * 0.0001;
        }

        requestAnimationFrame(draw);
    }

    draw();

    window.addEventListener("resize", () => {

        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;

    });

});

/* 🌹 POEMAS */
/* 🌹 POEMAS */
const poems = [
{
title:"Eres mi sol",
text:`Eres la luz que aparece en mis días más oscuros
La calma cuando todo parece ruido
Tu sonrisa ilumina mi mundo entero
No hay distancia que apague lo que siento
Eres mi razón favorita para sonreír 💜`
},

{
title:"Mi princesa",
text:`Desde que llegaste todo es diferente
Tu forma de ser me cambia por dentro
No hay nadie como tú en este mundo
Eres única, especial e irrepetible
Tus palabras tienen magia
Tu mirada tiene calma
Y tu sonrisa tiene la capacidad
De alegrar cualquier día 💜`
},
{
title:"Mi hogar",
text:`Contigo siento paz sin explicación
Como si el mundo se detuviera
Tu voz es mi lugar seguro
Tus ojos mi destino favorito
Y tu cariño mi mejor refugio
No importa dónde esté
Mientras te tenga a ti
Siempre estaré en casa 💜`
},

// POEMA 4
{
title:"Tu luz",
text:`Hay personas que iluminan lugares
Y personas que iluminan vidas
Tú haces ambas cosas
Con una simple sonrisa
Con una simple mirada
Con tu forma de ser
Y con ese corazón tan bonito
Que llevas dentro 💜`
},

// POEMA 5
{
title:"Quince estrellas",
text:`Esta noche brillan las estrellas
Pero ninguna como tú
Porque celebran tus quince años
Y el mundo parece más bonito
Cuando alguien tan especial sonríe
Hoy el cielo tiene competencia
Porque tu felicidad
Brilla mucho más 💜`
},

// poema 6
{
title:"Pensarte",
text:`A veces sin darme cuenta
Termino pensando en ti
Y cuando lo noto
Ya llevo varios minutos sonriendo
Porque tienes ese efecto especial
Que nadie más consigue provocar
Y que hace mis días
Mucho más bonitos 💜`
},

{
title:"Tu sonrisa",
text:`Tu sonrisa tiene algo único
Algo difícil de explicar
Porque basta verla un instante
Para alegrar cualquier momento
Es como una pequeña luz
Que aparece cuando más se necesita
Y convierte lo normal
En algo extraordinario 💜`
},

{
title:"Destino",
text:`No sé cómo ocurrió
Ni en qué momento exacto
Pero apareciste en mi vida
Y todo empezó a sentirse diferente
Como si el destino hubiera decidido
Regalarme a alguien especial
Alguien como tú 💜`
},

{
title:"Mi calma",
text:`Cuando el mundo hace ruido
Pienso en ti
Y todo parece tranquilizarse
Porque tienes una forma especial
De transmitir paz
Incluso sin darte cuenta
Incluso estando lejos 💜`
},

{
title:"Tus ojos",
text:`Tus ojos guardan historias
Sueños y estrellas
Podría mirarlos durante horas
Y seguir encontrando belleza
Porque tienen algo mágico
Algo imposible de describir
Pero imposible de olvidar 💜`
},

{
title:"Coincidencia",
text:`Dicen que algunas personas
Llegan por casualidad
Pero contigo parece diferente
Porque encontrarte fue demasiado bonito
Para ser simplemente suerte
Y demasiado especial
Para ser una coincidencia 💜`
},

{
title:"Mi día favorito",
text:`Mi día favorito no tiene fecha
Ni aparece en un calendario
Sucede cada vez que hablo contigo
Cada vez que sonríes
Y cada vez que haces
Que todo parezca más bonito 💜`
},

{
title:"Pequeños momentos",
text:`No hacen falta grandes cosas
Para crear recuerdos hermosos
A veces basta una conversación
Una sonrisa o una mirada
Porque cuando se trata de ti
Los pequeños momentos
Se vuelven gigantes 💜`
},

{
title:"Única",
text:`Hay millones de personas
Pero solo existe una tú
Y eso es precisamente
Lo que te hace tan especial
Porque nadie puede reemplazar
Todo lo bueno que eres
Ni todo lo que haces sentir 💜`
},

{
title:"Gracias",
text:`Gracias por existir
Gracias por ser tú
Gracias por cada sonrisa
Y por cada momento bonito
Porque aunque quizá no lo notes
Has hecho mis días
Mucho más felices 💜`
},

{
title:"Eres diferente",
text:`Hay algo en ti
Que te hace diferente a todos
No sé si es tu forma de hablar
Tu forma de sonreír
O simplemente tu esencia
Pero tienes algo especial
Que hace imposible olvidarte 💜`
},

{
title:"La mejor parte",
text:`Entre todos mis pensamientos
Siempre apareces tú
Como la mejor parte del día
Como el recuerdo más bonito
Como esa persona especial
Que nunca quiero perder 💜`
},

{
title:"Tu nombre",
text:`Tu nombre tiene algo curioso
Porque cuando lo escucho
Automáticamente sonrío
Y cuando lo leo
Me recuerda todos los motivos
Por los que eres tan importante
Para mí 💜`
},

{
title:"Estrella favorita",
text:`Podría mirar el cielo entero
Contar cada estrella
Y admirar cada brillo
Pero aun así seguirías siendo
Mi favorita de todas
Porque ninguna ilumina tanto
Como tú 💜`
},

{
title:"Bonita casualidad",
text:`Qué bonita casualidad
Haber coincidido contigo
Porque entre tantas personas
El destino decidió cruzarnos
Y desde entonces
Todo tiene un poco más de color
Y mucha más felicidad 💜`
},

{
title:"Mi pensamiento feliz",
text:`Cuando tengo un mal día
Pienso en ti
Y algo cambia dentro de mí
Porque tus recuerdos
Tienen la capacidad
De convertir la tristeza
En una sonrisa 💜`
},

{
title:"Primavera",
text:`Algunas personas parecen primavera
Porque llenan todo de color
Porque hacen que todo florezca
Y porque traen alegría
Sin siquiera intentarlo
Tú eres una de ellas 💜`
},

{
title:"Tus detalles",
text:`Me gustan las cosas grandes
Pero también las pequeñas
Y de ti me gustan ambas
Porque hasta tus detalles
Más simples y pequeños
Consiguen parecer hermosos 💜`
},

{
title:"Un deseo",
text:`Si pudiera pedir un deseo
No pediría riquezas
Ni fama ni fortuna
Solo pediría seguir viendo
Esa sonrisa tan bonita
Que ilumina mis días
Y alegra mi corazón 💜`
},

{
title:"Siempre especial",
text:`Puede pasar el tiempo
Pueden cambiar muchas cosas
Pero hay algo que no cambiará
Y es el cariño que te tengo
Porque eres alguien especial
Y siempre lo serás
Para mí 💜`
},

{
title:"Tu magia",
text:`No sé cómo lo haces
Pero siempre logras alegrarme
Con una palabra
Con una sonrisa
O simplemente estando ahí
Tienes una magia especial
Que hace todo más bonito
Y cada día más feliz 💜`
},

{
title:"Mi suerte favorita",
text:`Muchos hablan de suerte
Como si fuera algo imposible
Pero yo sé exactamente
Cómo se ve la suerte
Porque tiene tu nombre
Tu sonrisa y tu mirada
Y apareció en mi vida
Cuando menos lo esperaba 💜`
},

{
title:"Pequeño infinito",
text:`Dicen que el infinito
No puede encontrarse
Pero yo creo haberlo visto
En cada momento contigo
Porque aunque sean instantes
Parecen durar para siempre
Dentro de mi corazón 💜`
},

{
title:"Tus palabras",
text:`Tus palabras tienen algo
Que siempre logra quedarse
Mucho después de escucharlas
Porque nacen de alguien
Con un corazón hermoso
Y una forma especial
De hacer sentir bien a los demás 💜`
},

{
title:"Tu compañía",
text:`No importa dónde esté
Ni cómo haya sido el día
Si estoy contigo
Todo mejora un poco
Porque tu compañía
Tiene el poder de convertir
Lo ordinario en extraordinario 💜`
},

{
title:"La luna y tú",
text:`La luna es hermosa
Y las estrellas también
Pero ninguna de ellas
Consigue llamar mi atención
Tanto como lo haces tú
Con una sola sonrisa
Y una sola mirada 💜`
},

{
title:"Razones",
text:`Podría escribir mil razones
Para explicar por qué te quiero
Pero ninguna sería suficiente
Porque lo que siento por ti
Es mucho más grande
Que cualquier palabra
Que pueda escribir aquí 💜`
},

{
title:"Mi canción favorita",
text:`Hay canciones bonitas
Que nunca pasan de moda
Pero mi favorita
Siempre será tu voz
Porque ninguna melodía
Consigue transmitir
Tanta tranquilidad y alegría 💜`
},

{
title:"Lo mejor del día",
text:`Hay días buenos
Y días complicados
Pero todos tienen algo bonito
Y normalmente eres tú
Porque apareces en mis pensamientos
Y haces que todo
Se vea mucho mejor 💜`
},

{
title:"Imposible no sonreír",
text:`Es imposible no sonreír
Cuando pienso en ti
Porque cada recuerdo tuyo
Trae algo bonito consigo
Y convierte cualquier momento
En algo especial
Y digno de recordar 💜`
},

{
title:"Tu brillo",
text:`Hay personas que destacan
Por lo que hacen
Y otras por lo que son
Tú perteneces a las dos
Porque tu forma de ser
Tiene un brillo especial
Que ilumina a quienes te rodean
Y deja recuerdos hermosos 💜`
},

{
title:"Mi lugar feliz",
text:`Muchos buscan lugares
Para sentirse felices
Yo encontré el mío
En cada conversación contigo
En cada momento compartido
Y en cada sonrisa tuya
Que hace mejor cualquier día 💜`
},

{
title:"Esa sonrisa",
text:`Tu sonrisa tiene la costumbre
De aparecer cuando más la necesito
Y cuando lo hace
Todo parece más ligero
Más bonito y más tranquilo
Como si el mundo recordara
Que todavía existen cosas hermosas 💜`
},

{
title:"Un pensamiento",
text:`A veces basta un segundo
Para que aparezcas en mi mente
Y una vez que llegas
Es difícil pensar en otra cosa
Porque ocupas un lugar especial
Entre mis mejores recuerdos
Y mis pensamientos favoritos 💜`
},

{
title:"Quince primaveras",
text:`Quince años parecen pocos
Pero en ellos has logrado
Convertirte en alguien increíble
Alguien que transmite alegría
Bondad y luz
Y que merece toda la felicidad
Que el mundo pueda ofrecer 💜`
},

{
title:"Mi inspiración",
text:`Hay personas que inspiran
Sin darse cuenta
Con su forma de actuar
Con su forma de hablar
Y con la manera en que tratan a los demás
Tú eres una de ellas
Y probablemente la más especial 💜`
},

{
title:"Lo que siento",
text:`A veces las palabras
No alcanzan para explicar
Lo importante que eres para mí
Porque algunos sentimientos
Son demasiado grandes
Para caber en unas cuantas líneas
Pero aun así intento escribirlos 💜`
},

{
title:"Siempre apareces",
text:`Entre todas las cosas
Que pasan durante el día
Siempre terminas apareciendo tú
En algún pensamiento
En alguna sonrisa
O en algún recuerdo bonito
Que me acompaña hasta dormir 💜`
},

{
title:"La mejor casualidad",
text:`De todas las casualidades
Que pudieron ocurrir
Mi favorita fue conocerte
Porque desde entonces
Los días tienen más color
Las sonrisas son más sinceras
Y los recuerdos mucho más bonitos 💜`
},

{
title:"Mi estrella",
text:`Si alguna vez me preguntan
Cuál es mi estrella favorita
No miraré al cielo
Porque la respuesta está aquí
Tiene tu nombre
Tu sonrisa y tu corazón
Y brilla más que cualquiera 💜`
},

{
title:"Tu recuerdo",
text:`Hay recuerdos que aparecen
Y desaparecen con el tiempo
Pero los que tienen que ver contigo
Permanecen siempre conmigo
Porque están hechos de momentos
Que significan demasiado
Y que nunca quiero olvidar 💜`
},

{
title:"Mi alegría",
text:`No siempre hacen falta grandes cosas
Para ser feliz
A veces basta una conversación
Una sonrisa tuya
O simplemente saber
Que estás bien
Para que mi día mejore 💜`
},

{
title:"Como un sueño",
text:`A veces pareces un sueño bonito
De esos que no quieres terminar
Porque cada vez que pienso en ti
Todo parece más tranquilo
Más alegre
Y mucho más especial 💜`
},

{
title:"La distancia",
text:`La distancia puede separar lugares
Pero nunca sentimientos
Porque incluso cuando no estás cerca
Sigues apareciendo en mis pensamientos
Y haciendo compañía
A cada uno de mis días 💜`
},

{
title:"Tus detalles",
text:`Hay detalles que parecen pequeños
Pero cuando vienen de ti
Se vuelven enormes
Porque tienen algo especial
Algo que los hace quedarse
Mucho tiempo en mi corazón 💜`
},

{
title:"Eres arte",
text:`Algunas personas pintan cuadros
O escriben canciones hermosas
Pero tú eres una obra de arte
Por la forma en que sonríes
Por la forma en que sueñas
Y por la forma en que iluminas vidas 💜`
},

{
title:"Un minuto contigo",
text:`Un minuto contigo
Vale más que horas enteras
Porque siempre logras llenar
Cada instante de alegría
Y convertir momentos simples
En recuerdos inolvidables 💜`
},

{
title:"Tu esencia",
text:`Lo más bonito de ti
No es algo que se pueda ver
Es tu esencia
Tu manera de ser
Tu corazón tan noble
Y esa forma única
De hacer sentir bien a los demás 💜`
},

{
title:"Mi fortuna",
text:`Si alguien me preguntara
Qué es la fortuna
No hablaría de dinero
Ni de tesoros escondidos
Hablaría de haberte conocido
Porque eres el mejor regalo
Que la vida pudo darme 💜`
},

{
title:"Brillas diferente",
text:`Hay muchas personas especiales
Pero tú brillas diferente
Porque no necesitas llamar la atención
Para dejar huella
Ni hacer algo extraordinario
Para convertirte en inolvidable 💜`
},

{
title:"Tu forma de estar",
text:`No hace falta que digas mucho
Para hacer sentir bien a alguien
Porque tu sola presencia
Ya cambia el ambiente
Y hace que todo
Se sienta más tranquilo
Más bonito y más real 💜`
},

{
title:"Pensarte es fácil",
text:`Pensarte se ha vuelto costumbre
Algo que ocurre sin aviso
En cualquier momento del día
Porque estás presente
En cada pequeño detalle
Que me recuerda a ti 💜`
},

{
title:"Lo que no se dice",
text:`Hay cosas que no se dicen
Pero se sienten igual
Y lo que siento por ti
Es una de esas cosas
Que no necesitan explicación
Solo un corazón que lo entienda 💜`
},

{
title:"Tu luz en mí",
text:`Desde que llegaste
Algo cambió en mí
Como si tu luz
Se hubiera quedado conmigo
Iluminando incluso
Los días más normales 💜`
},

{
title:"Momentos simples",
text:`Los momentos más simples
Son los que más recuerdo
Porque contigo todo cambia
Una conversación pequeña
Se convierte en algo grande
Y bonito para guardar 💜`
},

{
title:"Tu risa",
text:`Tu risa tiene algo especial
Algo que no se puede copiar
Porque suena a felicidad pura
Y tiene la capacidad
De hacer que todo alrededor
Se sienta más ligero 💜`
},

{
title:"Lo mejor sin razón",
text:`No necesito una razón
Para pensar en ti
Simplemente apareces
En los momentos más tranquilos
Y haces que todo
Se sienta mejor 💜`
},

{
title:"Tu presencia",
text:`Estar contigo es suficiente
No hace falta más nada
Porque tu presencia
Llena cualquier espacio
Con una calma bonita
Que no se puede explicar 💜`
},

{
title:"Pequeño milagro",
text:`Conocerte fue un pequeño milagro
De esos que no se esperan
Pero que cambian todo
Sin pedir permiso
Y se quedan para siempre
En el corazón 💜`
},

{
title:"Lo que eres",
text:`No eres solo alguien especial
Eres alguien que deja huella
Sin intentarlo
Con cada palabra
Con cada gesto
Y con cada sonrisa 💜`
},

{
title:"Efecto tú",
text:`Hay personas que pasan
Sin dejar nada
Y otras como tú
Que dejan una huella
Que no se borra
Ni con el tiempo
Ni con la distancia 💜`
},

{
title:"Mi pensamiento constante",
text:`Sin darme cuenta
Terminas en mis pensamientos
Una y otra vez
Como si mi mente
Hubiera aprendido tu nombre
Y no quisiera olvidarlo 💜`
},

{
title:"Tu manera de ser",
text:`Lo más bonito de ti
No es algo visible
Es la forma en la que eres
Tan natural, tan tú
Que hace imposible
No admirarte 💜`
},

{
title:"Pequeña eternidad",
text:`Hay momentos contigo
Que parecen pequeños
Pero se sienten eternos
Porque tienen algo especial
Que los hace quedarse
En la memoria para siempre 💜`
},

{
title:"Tu importancia",
text:`Quizá no lo notes
Pero eres importante
En formas que no se dicen
Pero se sienten
En cada pensamiento
Y en cada recuerdo 💜`
},

{
title:"Sin explicación",
text:`No sé explicar bien
Por qué eres tan importante
Solo sé que lo eres
Y que cada día
Lo siento más fuerte
Sin necesitar razones 💜`
},

{
title:"Tu presencia basta",
text:`No necesito mucho
Para estar bien
Solo saber de ti
Solo verte sonreír
Solo sentir que estás
Es suficiente 💜`
},

{
title:"Algo bonito",
text:`Contigo todo se vuelve bonito
Incluso lo simple
Incluso lo cotidiano
Porque tú haces que todo
Tenga un significado
Más especial 💜`
},

{
title:"Mi tranquilidad",
text:`Cuando pienso en ti
Todo se calma un poco
Como si tu recuerdo
Tuviera el poder
De ordenar mis pensamientos
Y darme paz 💜`
},

{
title:"Eres suficiente",
text:`No necesitas cambiar nada
Porque tal como eres
Ya eres suficiente
Para hacer que alguien
Sonría sin razón
Todos los días 💜`
},

{
title:"Lo que provocas",
text:`No sé cómo lo haces
Pero sin intentarlo
Provocas sonrisas
Provocas calma
Y provocas pensamientos
Que se quedan todo el día contigo 💜`
},

{
title:"Tu forma de existir",
text:`No haces falta en el mundo
Pero lo haces mejor
Con solo existir
Con solo ser tú
Con solo aparecer
En la vida de alguien 💜`
},

{
title:"Mi razón tranquila",
text:`No eres un caos
Eres tranquilidad
Eres esa parte del día
Que no genera ruido
Pero sí paz
En todo lo demás 💜`
},

{
title:"Pequeños pensamientos",
text:`A veces no es mucho
Solo un pensamiento tuyo
Que aparece sin aviso
Y convierte un momento normal
En algo bonito 💜`
},

{
title:"Sin darte cuenta",
text:`Sin darte cuenta
Te has vuelto importante
Sin darte cuenta
Te has quedado en mi mente
Y sin darte cuenta
Has cambiado mis días 💜`
},

{
title:"Lo bonito de ti",
text:`Lo bonito de ti
No es solo cómo eres
Es cómo haces sentir
A las personas
Sin siquiera intentarlo 💜`
},

{
title:"Mi lugar seguro",
text:`Pensarte es como volver a casa
A un lugar tranquilo
Donde todo está bien
Donde no hay ruido
Solo calma y tú 💜`
},

{
title:"Tu recuerdo diario",
text:`Cada día apareces
En algún pensamiento
En alguna sonrisa
O en algún recuerdo
Que no quiero soltar 💜`
},

{
title:"Algo natural",
text:`Pensarte ya no es raro
Es natural
Como respirar
Como vivir
Como sonreír sin razón 💜`
},

{
title:"Tu impacto",
text:`No sabes cuánto impacto tienes
En alguien como yo
Con cosas simples
Con momentos pequeños
Con solo ser tú 💜`
},

{
title:"Lo que eres para mí",
text:`No eres solo alguien especial
Eres alguien que se volvió importante
Sin pedirlo
Sin forzarlo
Simplemente pasando a formar parte
De mis pensamientos y mis días 💜`
},

{
title:"Última casualidad",
text:`Si el destino existe
Quiero creer que nos juntó
Porque de todas las personas
Eres la única
Que hizo todo esto
Más bonito 💜`
},

{
title:"Tu esencia en mí",
text:`Hay algo de ti
Que se quedó en mí
No es visible
Pero se siente
En cada pensamiento
Que termina en tu nombre 💜`
},

{
title:"Mi mejor parte del día",
text:`No importa cómo empiece el día
Siempre mejora
Cuando apareces en un pensamiento
Aunque sea pequeño
Aunque sea rápido
Siempre cambia todo 💜`
},

{
title:"No es costumbre",
text:`Pensarte no es costumbre
Es algo más profundo
Algo que ocurre solo
Porque significas demasiado
Para que no estés presente 💜`
},

{
title:"Eres calma",
text:`Eres esa calma
Que no se busca
Pero que llega sola
Y se queda
En los momentos más necesarios 💜`
},

{
title:"Pequeño universo",
text:`Contigo todo es distinto
Como si creara un universo
En cada conversación
En cada sonrisa
En cada recuerdo 💜`
},

{
title:"Sin final",
text:`No sé si esto tiene un final
Pero sí sé que lo que siento
No depende del tiempo
Ni de la distancia
Solo de lo que eres 💜`
},

{
title:"Mi pensamiento bonito",
text:`De todos los pensamientos
El más bonito siempre eres tú
Porque apareces
Y cambias todo
Sin hacer ruido 💜`
},

{
title:"Lo que me haces sentir",
text:`No hay forma exacta de explicarlo
Solo sé que contigo
Todo se siente mejor
Más ligero
Más real 💜`
},

{
title:"Eres suficiente",
text:`No necesitas cambiar nada
Ya eres suficiente
Tal como eres
Para llenar de luz
A alguien más 💜`
},

{
title:"Mi paz",
text:`Cuando pienso en ti
Todo se ordena
Como si el mundo entendiera
Que contigo
Todo está bien 💜`
},

{
title:"Lo que no cambia",
text:`Pase lo que pase
Hay algo que no cambia
Y es la forma
En la que apareces
En mis pensamientos 💜`
},

{
title:"Para ti, mi amor",
text:`No puedo comprarte algo ahora mismo
porque mi dinero aún lo maneja mi familia,
pero pronto podré hacerlo.

He pensado mucho en esto…
no sabía si hacerte manualidades,
pero siempre que intento,
no me salen como quiero.

Yo solo quiero darte lo mejor,
para mi princesa.

Y entonces pensé algo distinto:
yo sé programar,
y puedo crearte una página web
solo para ti, mi vida.

Perdón si esto “solo” es una página web,
es lo máximo que pude hacer
con mis capacidades en este momento.

Pero no te preocupes,
de aquí en adelante
te daré regalos más hermosos aún.

Espero que te haya gustado esto,
mis 15 cartas,
y mis 100 poemas que te escribí.

Me sentí muy creativo haciéndolo todo esto.

Solo quiero que sepas algo:

te amo,
gracias por llegar a mi vida,
eres lo mejor que tengo.

Nunca me separaré de ti.

TE AMO 💜`
}
];

let index = 0;

function renderPoem(){
document.getElementById("poemTitle").innerText = poems[index].title;
document.getElementById("poemText").innerHTML =
poems[index].text.replace(/\n/g,"<br>");
}

function nextPoem(){
index = (index+1) % poems.length;
renderPoem();
}

function prevPoem(){
index = (index-1+poems.length) % poems.length;
renderPoem();
}

renderPoem();