/*
 * Blog posts. Text fields are { en, es } objects.
 * Content blocks: { type: 'h' | 'p' | 'list' | 'img' | 'table', ... }. Text supports **bold** and [text](url).
 */
const posts = [
    {
        id: 'teidoku-devlog',
        date: '2026-09-28',
        minutes: 4,
        tags: [
            { en: 'Devlog', es: 'Devlog' },
            { en: 'Godot', es: 'Godot' },
            { en: 'Game jam', es: 'Game jam' },
        ],
        title: {
            en: 'Teidoku: my first game in Godot',
            es: 'Teidoku: mi primer juego en Godot',
        },
        excerpt: {
            en: 'How I made a Sudoku roguelike for Tranki Jam #1, day by day.',
            es: 'Cómo hice un roguelike de sudoku para la Tranki Jam #1, día a día.',
        },
        content: [
            { type: 'img', src: '/blog/teidoku/banner.png', alt: { en: 'Teidoku', es: 'Teidoku' } },
            {
                type: 'p',
                text: {
                    en: 'A couple of weeks ago **Tranki Jam #1** started, with the theme *Return* and a restricted colour palette. I went in with three very clear goals:',
                    es: 'Hace un par de semanas empezó la **Tranki Jam #1**, con el tema *Return* (volver) y una paleta de colores restringida. Entré con tres objetivos muy claros:',
                },
            },
            {
                type: 'list',
                items: [
                    {
                        en: '**Learn Godot.** I always work with Unreal, so this was the perfect excuse to try something new.',
                        es: '**Aprender Godot.** Siempre trabajo con Unreal, así que era la excusa perfecta para probar algo nuevo.',
                    },
                    {
                        en: '**Make something playable.** I had spent a while leaving every side project half finished, and I wanted to break that streak.',
                        es: '**Hacer algo jugable.** Llevaba un tiempo dejando todos mis proyectos personales a medias y quería romper esa racha.',
                    },
                    {
                        en: '**Have fun** tinkering along the way.',
                        es: '**Divertirme** trasteando por el camino.',
                    },
                ],
            },
            {
                type: 'p',
                text: {
                    en: 'The result is [Teidoku](https://diazro.itch.io/teidoku), and you can play it for free in your browser.',
                    es: 'El resultado es [Teidoku](https://diazro.itch.io/teidoku), y puedes jugarlo gratis en tu navegador.',
                },
            },
            { type: 'h', text: { en: 'The idea', es: 'La idea' } },
            {
                type: 'p',
                text: {
                    en: 'Explained as simply as possible: Teidoku is a puzzle roguelike where you do not solve a Sudoku, you **dismantle it**. You remove numbers one by one, making sure that every removal still leads to a unique deduction. In other words, you take the board back to its starting state so that someone else could solve it. That is my take on the *Return* theme.',
                    es: 'Explicado de la forma más sencilla: Teidoku es un roguelike de puzles en el que no resuelves un sudoku, sino que lo **desmontas**. Quitas números uno a uno asegurándote de que cada eliminación siga llevando a una deducción única. Es decir, devuelves el tablero a su estado inicial para que otra persona pueda resolverlo. Esa es mi interpretación del tema *Return*.',
                },
            },
            {
                type: 'p',
                text: {
                    en: 'Every number you remove gives you resources to buy abilities, and there are penalties waiting for you whilst you try to strip the board down to its minimum clues.',
                    es: 'Cada número que quitas te da recursos para comprar habilidades, y hay penalizaciones esperándote mientras intentas dejar el tablero con sus pistas mínimas.',
                },
            },
            { type: 'h', text: { en: 'Day 1: getting to know Godot', es: 'Día 1: conociendo Godot' } },
            {
                type: 'p',
                text: {
                    en: 'Most of the first day was spent working out how Godot works. Even so, by the end of it I already had **random board generation** for 4x4, 6x6 and 9x9 grids. The code still needed some polishing, but the core was there.',
                    es: 'La mayor parte del primer día la dediqué a entender cómo funciona Godot. Aun así, al terminar ya tenía **generación aleatoria de tableros** de 4x4, 6x6 y 9x9. El código aún necesitaba pulirse, pero el núcleo estaba ahí.',
                },
            },
            { type: 'h', text: { en: 'Day 2: removing numbers', es: 'Día 2: quitar números' } },
            {
                type: 'p',
                text: {
                    en: 'Progress was slow, but you could already **remove numbers** with their validation. If a move is not possible you lose a life. Each level asks you to remove a certain number of digits, and once you complete it you move up a level, which either asks you to remove more numbers or introduces the 6x6 and 9x9 boards.',
                    es: 'El avance fue lento, pero ya se podían **quitar números** con su validación. Si un movimiento no es posible, pierdes una vida. Cada nivel te pide quitar cierta cantidad de dígitos y, al completarlo, subes de nivel, que te pide quitar más números o introduce los tableros de 6x6 y 9x9.',
                },
            },
            { type: 'h', text: { en: 'Day 3: a name and some art', es: 'Día 3: un nombre y algo de arte' } },
            {
                type: 'p',
                text: {
                    en: 'Life got busy and I could not work on it for a few days, but at least the project got a name: **Teidoku**, a mix of Teide and Sudoku.',
                    es: 'La vida se complicó y no pude trabajar en él durante unos días, pero al menos el proyecto consiguió nombre: **Teidoku**, una mezcla de Teide y sudoku.',
                },
            },
            {
                type: 'p',
                text: {
                    en: 'I also started on the art side, which is not my strong point. For the background I wrote a simple **shader** with a bit of movement, and I built the home screen with two buttons: *Play* and *How to play*. It was my first time building interfaces in Godot, so I was learning how its UI system works as I went.',
                    es: 'También empecé con el apartado artístico, que no es mi punto fuerte. Para el fondo escribí un **shader** sencillo con algo de movimiento y construí la pantalla de inicio con dos botones: *Jugar* y *Cómo jugar*. Era la primera vez que hacía interfaces en Godot, así que fui aprendiendo cómo funciona su sistema de UI sobre la marcha.',
                },
            },
            { type: 'h', text: { en: 'Day 4: working on the interface', es: 'Día 4: trabajando la interfaz' } },
            {
                type: 'p',
                text: {
                    en: 'I spent the day polishing the interface. There was still plenty of **juice** missing from the game loop, such as combos popping up on screen, and the abilities were still to be done.',
                    es: 'Dediqué el día a pulir la interfaz. Todavía faltaba mucho **juice** en el bucle de juego, como los combos apareciendo en pantalla, y las habilidades seguían sin hacer.',
                },
            },
            { type: 'h', text: { en: 'Day 5: the game takes shape', es: 'Día 5: el juego toma forma' } },
            {
                type: 'p',
                text: {
                    en: 'By now most of the game was done. I added the classic **CRT shader** for that old-screen look, and built the whole interface for points, lives and so on, along with the lose condition.',
                    es: 'A estas alturas la mayor parte del juego estaba hecha. Añadí el clásico **shader CRT** para ese aspecto de pantalla antigua y construí toda la interfaz de puntos, vidas y demás, junto con la condición de derrota.',
                },
            },
            { type: 'h', text: { en: 'Days 6, 7 and 8: shop and curses', es: 'Días 6, 7 y 8: tienda y maldiciones' } },
            {
                type: 'p',
                text: {
                    en: 'During these three days I worked on the **shop** and the **curses**, the permanent penalties that stack up as you reach progression milestones. I also replaced the default cursor with a custom one.',
                    es: 'Durante estos tres días trabajé en la **tienda** y las **maldiciones**, las penalizaciones permanentes que se acumulan al alcanzar hitos de progreso. También sustituí el cursor por defecto por uno personalizado.',
                },
            },
            {
                type: 'p',
                text: {
                    en: 'After that I was running out of time, so the rest of the jam went into fixing bugs and preparing the itch.io page.',
                    es: 'Después me estaba quedando sin tiempo, así que el resto de la jam lo dediqué a arreglar errores y preparar la página de itch.io.',
                },
            },
            { type: 'h', text: { en: 'What I take away from it', es: 'Lo que me llevo' } },
            {
                type: 'p',
                text: {
                    en: 'Looking back at my three goals:',
                    es: 'Si miro atrás a mis tres objetivos:',
                },
            },
            {
                type: 'table',
                head: [{ en: 'Goal', es: 'Objetivo' }, { en: 'Result', es: 'Resultado' }],
                rows: [
                    [{ en: 'Learn Godot', es: 'Aprender Godot' }, { en: '✅ From zero to a released game', es: '✅ De cero a un juego publicado' }],
                    [{ en: 'Make something playable', es: 'Hacer algo jugable' }, { en: '✅ Finished and published', es: '✅ Terminado y publicado' }],
                    [{ en: 'Have fun', es: 'Divertirme' }, { en: '✅ Absolutely', es: '✅ Muchísimo' }],
                ],
            },
            {
                type: 'p',
                text: {
                    en: 'Coming from Unreal, Godot felt light and quick to iterate with, and its UI system is something I want to keep exploring. There are still things I would like to add, such as proper icons for the shop items and curses, but for the first time in a while I **finished** a project, and that was the whole point.',
                    es: 'Viniendo de Unreal, Godot me pareció ligero y rápido para iterar, y su sistema de UI es algo que quiero seguir explorando. Todavía hay cosas que me gustaría añadir, como iconos propios para los objetos de la tienda y las maldiciones, pero por primera vez en mucho tiempo **terminé** un proyecto, y ese era todo el objetivo.',
                },
            },
            { type: 'img', src: '/blog/teidoku/cover.png', alt: { en: 'Teidoku cover', es: 'Portada de Teidoku' } },
            {
                type: 'p',
                text: {
                    en: 'If you give it a go, I would love to hear what you think. [Play Teidoku on itch.io](https://diazro.itch.io/teidoku).',
                    es: 'Si lo pruebas, me encantaría saber qué te parece. [Juega a Teidoku en itch.io](https://diazro.itch.io/teidoku).',
                },
            },
        ],
    },
    {
        id: 'fixed-cameras',
        date: '2026-12-18',
        minutes: 3,
        tags: [
            { en: 'Game design', es: 'Diseño de juegos' },
            { en: 'Horror', es: 'Terror' },
        ],
        title: {
            en: 'Why fixed cameras still work: the design behind classic survival horror',
            es: 'Por qué las cámaras fijas siguen funcionando: el diseño del survival horror clásico',
        },
        excerpt: {
            en: 'A fixed camera takes control away from the player on purpose. Here is why that makes games like Resident Evil so tense.',
            es: 'Una cámara fija le quita el control al jugador a propósito. Esto es lo que hace que juegos como Resident Evil sean tan tensos.',
        },
        content: [
            {
                type: 'h',
                text: { en: 'A trick born from hardware limits', es: 'Un truco nacido de las limitaciones del hardware' },
            },
            {
                type: 'p',
                text: {
                    en: 'In 1992 **Alone in the Dark** placed 3D characters over pre-rendered backgrounds, and **Resident Evil** (1996) took the idea to a wide audience. The reason was partly technical: the original PlayStation could not draw detailed 3D rooms in real time, but it could display a beautiful pre-rendered image and put a few polygons in front of it.',
                    es: 'En 1992 **Alone in the Dark** colocó personajes 3D sobre fondos prerrenderizados, y **Resident Evil** (1996) llevó la idea a un público enorme. El motivo era en parte técnico: la PlayStation original no podía dibujar habitaciones 3D detalladas en tiempo real, pero sí mostrar una imagen prerrenderizada preciosa y poner unos pocos polígonos delante.',
                },
            },
            {
                type: 'h',
                text: { en: 'The camera is a director', es: 'La cámara es un director' },
            },
            {
                type: 'p',
                text: {
                    en: 'With a free camera the player decides what to look at. With a fixed one the designer does. A door that opens onto a corridor you cannot see into, a monster that is heard before it is seen, a staircase framed from above: all of this is composition, the same way a film director frames a shot.',
                    es: 'Con una cámara libre, el jugador decide qué mirar. Con una fija, lo decide el diseñador. Una puerta que da a un pasillo en el que no se ve nada, un monstruo que se oye antes de verse, una escalera encuadrada desde arriba: todo eso es composición, igual que cuando un director de cine encuadra un plano.',
                },
            },
            {
                type: 'h',
                text: { en: 'What it gives the designer', es: 'Qué le da al diseñador' },
            },
            {
                type: 'list',
                items: [
                    {
                        en: '**Tension:** you cannot look around the corner, so every corner is a question.',
                        es: '**Tensión:** no puedes mirar al otro lado de la esquina, así que cada esquina es una pregunta.',
                    },
                    {
                        en: '**Atmosphere:** every screen can be composed like a painting.',
                        es: '**Atmósfera:** cada pantalla se puede componer como un cuadro.',
                    },
                    {
                        en: '**Performance:** you only need to render what the camera sees.',
                        es: '**Rendimiento:** solo hace falta renderizar lo que ve la cámara.',
                    },
                    {
                        en: '**Pacing:** the cut between two cameras is a beat that the designer owns.',
                        es: '**Ritmo:** el corte entre dos cámaras es un pulso que controla el diseñador.',
                    },
                ],
            },
            {
                type: 'h',
                text: { en: 'The price: controls', es: 'El precio: los controles' },
            },
            {
                type: 'p',
                text: {
                    en: 'Fixed cameras have an awkward side effect. When the camera cuts, "up" on the stick may suddenly point somewhere else. Classic games answered with **tank controls** (left and right rotate the character, up moves it forward), which stay consistent whatever the camera does. A common fix in modern games is to keep the direction the player was holding until they release the stick, so a cut does not make you turn around by accident.',
                    es: 'Las cámaras fijas tienen un efecto secundario incómodo. Cuando la cámara cambia, el "arriba" del stick puede apuntar de repente a otro sitio. Los juegos clásicos lo resolvieron con los **controles tipo tanque** (izquierda y derecha giran al personaje, arriba lo mueve hacia delante), que son coherentes sea cual sea la cámara. Una solución habitual en juegos modernos es mantener la dirección que el jugador estaba pulsando hasta que suelta el stick, para que un corte no te haga dar media vuelta sin querer.',
                },
            },
            {
                type: 'h',
                text: { en: 'Why it is still worth it', es: 'Por qué sigue mereciendo la pena' },
            },
            {
                type: 'p',
                text: {
                    en: 'Shelley Manor follows this tradition: a puzzle-filled manor, fixed cameras and very little time to think when something hungry shows up. It is a good reminder that limiting the player is a design tool, not a flaw. When you take one freedom away, the ones you keep start to matter more.',
                    es: 'Shelley Manor sigue esta tradición: una mansión llena de puzles, cámaras fijas y muy poco tiempo para pensar cuando aparece algo con hambre. Es un buen recordatorio de que limitar al jugador es una herramienta de diseño y no un defecto. Cuando quitas una libertad, las que conservas pasan a importar más.',
                },
            },
        ],
    },
];

export default posts;
