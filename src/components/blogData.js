/*
 * Blog posts. Text fields are { en, es } objects.
 * Content blocks: { type: 'h' | 'p' | 'list', ... }. Text supports **bold** and [text](url).
 */
const posts = [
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
