import shelleyManorItem from '../../assets/shelleyManor.jpg';
import elysiumItem from '../../assets/elysium.png';
import ivaoItem from '../../assets/ivao.png';
import chronosItem from '../../assets/chronos.png';
import keyboardItem from '../../assets/keyboard.png';
import archeryItem from '../../assets/archeryscorer.png';
import hicrewItem from '../../assets/hicrew.png';
import teidokuItem from '../../assets/teidoku.png';
import teidokuScreenshot from '../../assets/teidoku-screenshot.png';
import SMmap from '../../assets/shelley-map.gif';
import SMnote from '../../assets/shelley-note.gif';
import SMcontroller from '../../assets/shelley-controller.gif';
import Archery1 from '../../assets/Archery1.png';
import Archery2 from '../../assets/Archery2.png';
import Archery3 from '../../assets/Archery3.png';
import hicrew1 from '../../assets/hicrew1.png';
import hicrew2 from '../../assets/hicrew2.png';

// Picks the current language from a { en, es } object.
export const localise = (value, language) =>
    value && typeof value === 'object' ? value[language] ?? value.en : value;

/*
 * Text fields are { en, es } objects. Paragraphs support **bold** and [text](url).
 */
const projects = [
    {
        id: 'teidoku',
        featured: true,
        fit: 'contain',
        imageBackground: '#fff5e1',
        title: 'Teidoku',
        image: teidokuItem,
        tags: ['Godot', 'HTML5', 'Game Jam'],
        summary: {
            en: 'Sudoku roguelike where you dismantle the puzzle instead of solving it.',
            es: 'Roguelike de sudoku en el que desmontas el puzle en lugar de resolverlo.',
        },
        team: { en: '1 (solo)', es: '1 (en solitario)' },
        duration: { en: 'Tranki Jam #1', es: 'Tranki Jam #1' },
        dates: { en: 'September 2026', es: 'septiembre de 2026' },
        links: [
            { label: { en: 'Play on itch.io', es: 'Jugar en itch.io' }, url: 'https://diazro.itch.io/teidoku' },
        ],
        embed: { src: 'https://itch.io/embed/5051356?dark=true', title: 'Teidoku on itch.io' },
        about: [
            {
                en: 'An arcade Sudoku roguelike inspired by the hypnotic feel and scoring mechanics of **Balatro**. Rather than solving the puzzle, you dismantle it: cells are cleared one at a time, and every removal has to be a unique logical deduction.',
                es: 'Un roguelike arcade de sudoku inspirado en la sensación hipnótica y las mecánicas de puntuación de **Balatro**. En lugar de resolver el puzle, lo desmontas: las casillas se vacían de una en una y cada eliminación tiene que ser una deducción lógica única.',
            },
            {
                en: 'Between rounds there is a shop to strengthen your run, permanent curses that pile up as you reach progression milestones and an emergency deadlock protocol for when the board leaves you with no way out.',
                es: 'Entre rondas hay una tienda para reforzar tu partida, maldiciones permanentes que se acumulan al alcanzar hitos de progreso y un protocolo de emergencia para cuando el tablero te deja sin salida.',
            },
            {
                en: 'Teidoku was made for **Tranki Jam #1**, whose theme was *Return*, using a restricted colour palette. It is free and playable in the browser on [itch.io](https://diazro.itch.io/teidoku). You can also read [how I made it](#/blog).',
                es: 'Teidoku se hizo para la **Tranki Jam #1**, cuyo tema era *Return* (volver), con una paleta de colores restringida. Es gratis y se puede jugar en el navegador en [itch.io](https://diazro.itch.io/teidoku). También puedes leer [cómo lo hice](#/blog).',
            },
        ],
        roleHeading: { en: 'My goals in this project', es: 'Mis objetivos en este proyecto' },
        role: {
            en: 'I went into the jam with three clear goals.',
            es: 'Entré en la jam con tres objetivos claros.',
        },
        features: [
            { icon: '🎮', title: { en: 'Learn Godot', es: 'Aprender Godot' }, text: { en: 'My first project with the Godot engine, built from scratch during the jam.', es: 'Mi primer proyecto con el motor Godot, construido desde cero durante la jam.' } },
            { icon: '🚀', title: { en: 'Ship it', es: 'Terminarlo' }, text: { en: 'Deliver a finished, fully playable build instead of a prototype.', es: 'Entregar una versión terminada y totalmente jugable en lugar de un prototipo.' } },
            { icon: '✨', title: { en: 'Have fun', es: 'Divertirme' }, text: { en: 'Enjoy the creative process and experiment with a new take on Sudoku.', es: 'Disfrutar del proceso creativo y experimentar con una nueva forma de entender el sudoku.' } },
        ],
        gallery: [teidokuItem, teidokuScreenshot],
    },
    {
        id: 'shelley-manor',
        featured: true,
        title: 'Shelley Manor',
        image: shelleyManorItem,
        tags: ['Unreal Engine 5.2'],
        summary: {
            en: 'Third person puzzle game with fixed cameras, made in Unreal Engine 5.2.',
            es: 'Juego de puzles en tercera persona con cámaras fijas, hecho en Unreal Engine 5.2.',
        },
        team: { en: '18 (8 programmers, 7 artists and 3 game designers)', es: '18 (8 programadores, 7 artistas y 3 diseñadores de juego)' },
        duration: { en: '10 months', es: '10 meses' },
        dates: { en: 'September 2023 - June 2024', es: 'septiembre de 2023 - junio de 2024' },
        links: [
            { label: { en: 'Play on Steam', es: 'Jugar en Steam' }, url: 'https://store.steampowered.com/app/2999270/Shelley_Manor/' },
        ],
        video: { src: 'https://www.youtube.com/embed/uukJZx18KDY', title: 'Shelley Manor trailer' },
        about: [
            {
                en: 'A third person puzzle game with fixed cameras in the style of the classic Resident Evil games, made in UE 5.2 by a multidisciplinary team.',
                es: 'Un juego de puzles en tercera persona con cámaras fijas al estilo de los clásicos Resident Evil, hecho en UE 5.2 por un equipo multidisciplinar.',
            },
            {
                en: 'Find your way through a puzzle-filled manor while barely dodging human-eating monsters. You wake up in a dark room with one main objective: escape those sharpened teeth. However, do not worry, you will meet friends along the way.',
                es: 'Abre camino por una mansión llena de puzles mientras esquivas por los pelos a monstruos devoradores de humanos. Despiertas en una habitación oscura con un objetivo principal: escapar de esos dientes afilados. Eso sí, no te preocupes, por el camino conocerás amigos.',
            },
            {
                en: 'We used Agile methodologies and Trello for project management. Shelley Manor is currently [available on Steam](https://store.steampowered.com/app/2999270/Shelley_Manor/). The game has also been nominated for the Quirino Awards (Best Animation for a Video Game), reached the Best Hobby Game TOP 5 of the GDWC and was a finalist for Best Student Game at gamescom latam.',
                es: 'Usamos metodologías Agile y Trello para gestionar el proyecto. Shelley Manor está actualmente [disponible en Steam](https://store.steampowered.com/app/2999270/Shelley_Manor/). Además, el juego ha sido nominado a los Premios Quirino (Mejor Animación para un Videojuego), ha estado en el TOP 5 de Mejor Juego Hobby de los GDWC y fue finalista a Mejor Juego Estudiantil en gamescom latam.',
            },
        ],
        role: {
            en: 'My primary task was the interface, including the systems connected to it, such as the inventory and the map, and all the menus. I also implemented the sound and supported the other programmers with their remaining tasks.',
            es: 'Mi tarea principal fue la interfaz, incluyendo los sistemas conectados a ella, como el inventario y el mapa, y todos los menús. También implementé el sonido y apoyé a los demás programadores con sus tareas pendientes.',
        },
        features: [
            { icon: '💻', title: { en: 'UI', es: 'Interfaz' }, text: { en: 'Designed and implemented the user interface, including all menus, ensuring intuitive navigation and a polished player experience.', es: 'Diseñé e implementé la interfaz de usuario, incluidos todos los menús, con una navegación intuitiva y una experiencia pulida.' } },
            { icon: '🔉', title: { en: 'Sound', es: 'Sonido' }, text: { en: 'Integrated sound effects and audio cues to enhance immersion and align with gameplay events.', es: 'Integré efectos de sonido y señales de audio para aumentar la inmersión y acompañar los eventos del juego.' } },
            { icon: '🗺️', title: { en: 'Map system', es: 'Sistema de mapa' }, text: { en: 'Implemented the map system, giving players a clear and functional navigation tool.', es: 'Implementé el sistema de mapa, una herramienta de navegación clara y funcional para el jugador.' } },
            { icon: '📦', title: { en: 'Inventory system', es: 'Sistema de inventario' }, text: { en: 'Developed the inventory system, enabling efficient item management and interaction.', es: 'Desarrollé el sistema de inventario, que permite gestionar los objetos e interactuar con ellos de forma eficiente.' } },
            { icon: '🎞️', title: { en: 'Cinematics', es: 'Cinemáticas' }, text: { en: 'Implemented the 2D cinematics.', es: 'Implementé las cinemáticas en 2D.' } },
            { icon: '🗒️', title: { en: 'Note system', es: 'Sistema de notas' }, text: { en: 'Implemented the system that delivers the lore of the game.', es: 'Implementé el sistema que cuenta el trasfondo del juego.' } },
        ],
        gallery: [SMmap, SMnote, SMcontroller],
        extraVideo: {
            title: { en: 'Making of', es: 'Making of' },
            src: 'https://www.youtube.com/embed/MLaAiL0HdHE?si=cENz5ikFNsp02R-9',
        },
    },
    {
        id: 'elysium-engine',
        fit: 'contain',
        title: 'Elysium Engine',
        image: elysiumItem,
        tags: ['C++', 'OpenGL', 'DirectX11'],
        summary: {
            en: 'Proprietary C++ engine with OpenGL, DirectX11, physics and sound.',
            es: 'Motor propio en C++ con OpenGL, DirectX11, físicas y sonido.',
        },
        team: { en: '2 (2 programmers)', es: '2 (2 programadores)' },
        duration: { en: '8 months', es: '8 meses' },
        dates: { en: 'October 2023 - May 2024', es: 'octubre de 2023 - mayo de 2024' },
        links: [],
        video: { src: 'https://www.youtube.com/embed/WPwDoXu5cbg?si=QA6GWbQ2X0C9j6Q0', title: 'Elysium Engine demo' },
        about: [
            {
                en: 'A proprietary engine written in C++ that uses OpenGL and DirectX, and integrates physics, sound and physically based rendering. The engine was developed by [Joel Vinaroz](https://www.linkedin.com/in/joel-vinaroz-gim%C3%A9nez-474b3a2b8/) and me during the last year of an HND in Computer Science, for the Engine Programming subject.',
                es: 'Un motor propio escrito en C++ que usa OpenGL y DirectX e integra físicas, sonido y renderizado basado en físicas (PBR). El motor lo desarrollamos [Joel Vinaroz](https://www.linkedin.com/in/joel-vinaroz-gim%C3%A9nez-474b3a2b8/) y yo durante el último año del ciclo superior de Informática, para la asignatura de Programación de Motores.',
            },
        ],
        role: {
            en: 'I ported OpenGL to DirectX11 and developed the logging system, user input handling, the UI system, an event system, the scene graph, the camera system, window management, physics and sound, apart from some components such as transform and names.',
            es: 'Porté OpenGL a DirectX11 y desarrollé el sistema de logs, la gestión de entrada del usuario, el sistema de interfaz, un sistema de eventos, el grafo de escena, el sistema de cámaras, la gestión de ventanas, las físicas y el sonido, además de algunos componentes como transform y nombres.',
        },
        features: [
            { icon: '💻', title: 'DirectX11', text: { en: 'Ported the rendering pipeline of the engine from OpenGL to DirectX11, improving graphical capabilities and performance.', es: 'Porté el pipeline de renderizado del motor de OpenGL a DirectX11, mejorando las capacidades gráficas y el rendimiento.' } },
            { icon: '📝', title: { en: 'Logging system', es: 'Sistema de logs' }, text: { en: 'Developed a robust logging system to track engine events, errors and debugging information.', es: 'Desarrollé un sistema de logs robusto para seguir eventos, errores e información de depuración del motor.' } },
            { icon: '🎮', title: { en: 'Input system', es: 'Sistema de entrada' }, text: { en: 'Managed user input handling for keyboard, mouse and other devices.', es: 'Gestioné la entrada del usuario con teclado, ratón y otros dispositivos.' } },
            { icon: '🖥️', title: { en: 'UI system', es: 'Sistema de interfaz' }, text: { en: 'Designed and implemented the user interface system, an intuitive framework for in-engine tools and displays.', es: 'Diseñé e implementé el sistema de interfaz de usuario, un marco intuitivo para las herramientas y pantallas del motor.' } },
            { icon: '📡', title: { en: 'Event system', es: 'Sistema de eventos' }, text: { en: 'Created an event system for communication between engine components, improving modularity and responsiveness.', es: 'Creé un sistema de eventos para comunicar los componentes del motor, mejorando la modularidad y la capacidad de respuesta.' } },
            { icon: '📷', title: { en: 'Camera system', es: 'Sistema de cámaras' }, text: { en: 'Built the camera system, enabling flexible and dynamic control of perspectives.', es: 'Construí el sistema de cámaras, que permite controlar las perspectivas de forma flexible y dinámica.' } },
            { icon: '⚙️', title: { en: 'Physics system', es: 'Sistema de físicas' }, text: { en: 'Integrated a physics system to support realistic object interactions and simulations (NVIDIA PhysX).', es: 'Integré un sistema de físicas para interacciones y simulaciones realistas entre objetos (NVIDIA PhysX).' } },
            { icon: '🔊', title: { en: 'Sound system', es: 'Sistema de sonido' }, text: { en: 'Implemented the sound system, adding audio support for environmental and event-based effects.', es: 'Implementé el sistema de sonido, con soporte de audio para efectos ambientales y de eventos.' } },
            { icon: '🌳', title: { en: 'Scene graph', es: 'Grafo de escena' }, text: { en: 'Designed the scene graph to organise and manage the spatial relationships between objects.', es: 'Diseñé el grafo de escena para organizar y gestionar las relaciones espaciales entre objetos.' } },
        ],
    },
    {
        id: 'keyboard-party',
        fit: 'contain',
        title: 'Keyboard Party',
        image: keyboardItem,
        tags: ['Unity', 'C#', 'Blender'],
        summary: {
            en: 'Multiplayer party game played with the whole keyboard.',
            es: 'Juego de fiesta multijugador que se juega con todo el teclado.',
        },
        team: { en: '2 (2 programmers)', es: '2 (2 programadores)' },
        duration: { en: '1 month', es: '1 mes' },
        dates: { en: 'April 2023 - May 2023', es: 'abril de 2023 - mayo de 2023' },
        links: [
            { label: { en: 'Steam page', es: 'Página de Steam' }, url: 'https://store.steampowered.com/app/3754830/Keyboard_Party/' },
        ],
        video: { src: 'https://www.youtube.com/embed/cC5MaIs3f0k?si=vJdIBBfQ7ZLslET1', title: 'Keyboard Party trailer' },
        about: [
            {
                en: 'A multiplayer game made with the Unity engine as part of the HND design course in Computer Science. The goal was to make a game with a unique input method: using the whole keyboard, with more than 30 keys. It was developed by my partner [Enrique Tarin](https://www.linkedin.com/in/enrique-tarin-12436a222/) and me.',
                es: 'Un juego multijugador hecho con Unity como parte del ciclo superior de Informática. El objetivo era crear un juego con un método de entrada único: usar todo el teclado, con más de 30 teclas. Lo desarrollamos mi compañero [Enrique Tarin](https://www.linkedin.com/in/enrique-tarin-12436a222/) y yo.',
            },
            {
                en: 'This project helped me deepen my knowledge of how to develop an online game in Unity using Unity Gaming Services, focusing specifically on its replay system. Besides the online system, the game features a single-player mode with several minigames.',
                es: 'Este proyecto me ayudó a profundizar en cómo desarrollar un juego online en Unity con Unity Gaming Services, centrándome sobre todo en su sistema de repeticiones. Además del sistema online, el juego tiene un modo para un jugador con varios minijuegos.',
            },
        ],
        role: {
            en: 'I handled all the UI/UX design and implementation, developed the game options system, implemented the online multiplayer with Unity Gaming Services, created the dialogue system and built the laser game minigame. I also modelled all the 3D assets visible in the game.',
            es: 'Me encargué de todo el diseño e implementación de UI/UX, desarrollé el sistema de opciones, implementé el multijugador online con Unity Gaming Services, creé el sistema de diálogos y construí el minijuego del láser. También modelé todos los recursos 3D visibles del juego.',
        },
        features: [
            { icon: '💻', title: 'UI/UX', text: { en: 'Designed and implemented the entire UI/UX for an intuitive and visually appealing player experience.', es: 'Diseñé e implementé toda la UI/UX para una experiencia intuitiva y visualmente atractiva.' } },
            { icon: '⚙️', title: { en: 'Game options', es: 'Opciones de juego' }, text: { en: 'Developed the options system so players can customise settings and controls.', es: 'Desarrollé el sistema de opciones para que los jugadores personalicen ajustes y controles.' } },
            { icon: '🌐', title: { en: 'Online system', es: 'Sistema online' }, text: { en: 'Implemented the online multiplayer with Unity Gaming Services for smooth real-time gameplay.', es: 'Implementé el multijugador online con Unity Gaming Services para una jugabilidad fluida en tiempo real.' } },
            { icon: '💬', title: { en: 'Dialogue system', es: 'Sistema de diálogos' }, text: { en: 'Created the dialogue system to deliver narrative content and keep players engaged.', es: 'Creé el sistema de diálogos para transmitir la narrativa y mantener el interés del jugador.' } },
            { icon: '🎮', title: { en: 'Laser game', es: 'Juego del láser' }, text: { en: 'Built the laser minigame with unique keyboard-based mechanics.', es: 'Construí el minijuego del láser, con mecánicas únicas basadas en el teclado.' } },
            { icon: '🖼️', title: { en: '3D modelling', es: 'Modelado 3D' }, text: { en: 'Modelled all the 3D assets in the game, contributing to its visual design and environment.', es: 'Modelé todos los recursos 3D del juego, contribuyendo a su diseño visual y su entorno.' } },
        ],
    },
    {
        id: 'son-of-chronos',
        fit: 'contain',
        title: 'The Son of Chronos',
        image: chronosItem,
        tags: ['Unity', 'VR', 'C#'],
        summary: {
            en: 'VR game based on motion sensors where time moves when you do.',
            es: 'Juego de VR basado en sensores de movimiento donde el tiempo avanza cuando tú te mueves.',
        },
        team: { en: '3 (3 programmers)', es: '3 (3 programadores)' },
        duration: { en: '3 months', es: '3 meses' },
        dates: { en: 'March 2023 - May 2023', es: 'marzo de 2023 - mayo de 2023' },
        links: [],
        video: { src: 'https://www.youtube.com/embed/cgSt0yT20UE?si=B6YI6iRlrltXADN6', title: 'The Son of Chronos gameplay' },
        about: [
            {
                en: 'A VR game based on motion sensors, inspired by Super Hot and made with the Unity engine. It was developed by [Joel Vinaroz](https://www.linkedin.com/in/joel-vinaroz-gim%C3%A9nez-474b3a2b8/), [Enrique Tarin](https://www.linkedin.com/in/enrique-tarin-12436a222/) and me.',
                es: 'Un juego de VR basado en sensores de movimiento, inspirado en Super Hot y hecho con Unity. Lo desarrollamos [Joel Vinaroz](https://www.linkedin.com/in/joel-vinaroz-gim%C3%A9nez-474b3a2b8/), [Enrique Tarin](https://www.linkedin.com/in/enrique-tarin-12436a222/) y yo.',
            },
            {
                en: 'We drew inspiration from the unique mechanics of Super Hot to craft an immersive VR experience where time only moves forward when the player moves. The motion sensors add an extra layer of interactivity, letting players physically dodge bullets and plan their movements with precision.',
                es: 'Nos inspiramos en las mecánicas únicas de Super Hot para crear una experiencia de VR inmersiva en la que el tiempo solo avanza cuando el jugador se mueve. Los sensores de movimiento añaden una capa extra de interactividad: se pueden esquivar balas físicamente y planificar cada movimiento con precisión.',
            },
            {
                en: 'The main goal was to deliver an exciting and immersive experience that makes the most of virtual reality and motion sensors. We hope players enjoy the mix of strategic action and physical movement.',
                es: 'El objetivo principal era ofrecer una experiencia emocionante e inmersiva que aproveche al máximo la realidad virtual y los sensores de movimiento. Esperamos que los jugadores disfruten de la mezcla de acción estratégica y movimiento físico.',
            },
        ],
        role: {
            en: 'I focused on the foundational AI systems, designed and implemented the UI/UX, optimised performance for VR, created particle effects, crafted level designs and programmed the behaviour of melee enemies.',
            es: 'Me centré en los sistemas básicos de IA, diseñé e implementé la UI/UX, optimicé el rendimiento para VR, creé efectos de partículas, diseñé niveles y programé el comportamiento de los enemigos cuerpo a cuerpo.',
        },
        features: [
            { icon: '🤖', title: { en: 'AI basics', es: 'Bases de IA' }, text: { en: 'Developed the core AI systems that drive enemy behaviour and responsiveness in VR.', es: 'Desarrollé los sistemas de IA centrales que controlan el comportamiento y la reacción de los enemigos en VR.' } },
            { icon: '💻', title: 'UI/UX', text: { en: 'Designed and implemented the interface and experience, ensuring intuitive navigation and immersion in VR.', es: 'Diseñé e implementé la interfaz y la experiencia, con una navegación intuitiva y mucha inmersión en VR.' } },
            { icon: '⚡', title: { en: 'Optimisation', es: 'Optimización' }, text: { en: 'Optimised the performance for smooth gameplay and responsiveness on VR hardware.', es: 'Optimicé el rendimiento para una jugabilidad fluida y receptiva en hardware de VR.' } },
            { icon: '✨', title: { en: 'Particles', es: 'Partículas' }, text: { en: 'Created particle effects to improve visual feedback and lift the atmosphere.', es: 'Creé efectos de partículas para mejorar el feedback visual y elevar la atmósfera.' } },
            { icon: '🗺️', title: { en: 'Level design', es: 'Diseño de niveles' }, text: { en: 'Designed engaging levels that complement the motion-based gameplay and VR immersion.', es: 'Diseñé niveles atractivos que complementan la jugabilidad basada en movimiento y la inmersión en VR.' } },
            { icon: '⚔️', title: { en: 'Melee enemies', es: 'Enemigos cuerpo a cuerpo' }, text: { en: 'Programmed the behaviour and mechanics of melee enemies, adding challenge and intensity to combat.', es: 'Programé el comportamiento y las mecánicas de los enemigos cuerpo a cuerpo, aportando reto e intensidad al combate.' } },
        ],
    },
    {
        id: 'archery-scorer',
        fit: 'contain',
        title: 'Archery Scorer',
        image: archeryItem,
        tags: ['React', 'JS', 'CSS'],
        summary: {
            en: 'Mobile-first web app to score archery without a backend.',
            es: 'Aplicación web mobile-first para puntuar tiro con arco sin backend.',
        },
        team: { en: '1 (me)', es: '1 (yo)' },
        duration: { en: '1 week', es: '1 semana' },
        dates: { en: 'March 2025', es: 'marzo de 2025' },
        links: [
            { label: { en: 'Open the app', es: 'Abrir la app' }, url: 'https://score.arquerosdelcentenero.com/' },
        ],
        about: [
            {
                en: 'Archery Scorer is a mobile-first web application designed to simplify archery scoring. Built with usability in mind, it uses the local storage of the browser for data, so there is no need for a backend and archers get a seamless experience on the go.',
                es: 'Archery Scorer es una aplicación web mobile-first pensada para simplificar la puntuación en tiro con arco. Está diseñada para ser fácil de usar y guarda los datos en el almacenamiento local del navegador, sin necesidad de backend, para que los arqueros la usen sin complicaciones.',
            },
        ],
        role: {
            en: 'I designed and developed the entire application on my own, creating a versatile tool for archery enthusiasts. It features a robust scoring system, local data persistence, PDF export and sharing, all tailored for mobile use.',
            es: 'Diseñé y desarrollé toda la aplicación yo solo, creando una herramienta versátil para aficionados al tiro con arco. Incluye un sistema de puntuación robusto, persistencia local de datos, exportación a PDF y compartición, todo pensado para móvil.',
        },
        features: [
            { icon: '💻', title: { en: 'UI/UX design', es: 'Diseño UI/UX' }, text: { en: 'Crafted an intuitive, responsive interface optimised for mobile so archers can enter scores easily during practice or competition.', es: 'Creé una interfaz intuitiva y adaptable, optimizada para móvil, para introducir puntuaciones con facilidad en entrenamientos y competiciones.' } },
            { icon: '📦', title: { en: 'Local storage', es: 'Almacenamiento local' }, text: { en: 'Implemented a local caching system to save scores and settings, providing offline use without a backend.', es: 'Implementé un sistema de caché local para guardar puntuaciones y ajustes, con uso sin conexión y sin backend.' } },
            { icon: '📄', title: { en: 'PDF export', es: 'Exportar a PDF' }, text: { en: 'Developed the export of scorecards as PDF files so users can save or print their results.', es: 'Desarrollé la exportación de las hojas de puntuación a PDF para guardar o imprimir los resultados.' } },
            { icon: '📲', title: { en: 'Sharing system', es: 'Sistema de compartir' }, text: { en: 'Integrated sharing so users can send their scores through mobile apps or email.', es: 'Integré la opción de compartir para enviar las puntuaciones desde apps móviles o por correo.' } },
            { icon: '🎯', title: { en: 'Scoring modes', es: 'Modos de puntuación' }, text: { en: 'Built a flexible scoring system with eliminations, team matches, various target types and bow styles.', es: 'Construí un sistema de puntuación flexible con eliminatorias, partidos por equipos, varios tipos de diana y de arco.' } },
            { icon: '📱', title: { en: 'Mobile optimisation', es: 'Optimización móvil' }, text: { en: 'Optimised the app for fast performance and a friendly experience on smartphones and tablets.', es: 'Optimicé la app para que sea rápida y cómoda en móviles y tabletas.' } },
        ],
        gallery: [Archery3, Archery1, Archery2],
    },
    {
        id: 'ivao-spain',
        fit: 'contain',
        title: 'Web 2.0 IVAO Spain',
        image: ivaoItem,
        tags: ['React', 'NestJS', 'PHP', 'SQL', 'Python'],
        summary: {
            en: 'Web projects for the Spanish division of the IVAO network.',
            es: 'Proyectos web para la división española de la red IVAO.',
        },
        team: { en: '4 (4 programmers)', es: '4 (4 programadores)' },
        duration: { en: 'In progress', es: 'En curso' },
        dates: { en: 'June 2023 - present', es: 'junio de 2023 - actualidad' },
        links: [],
        about: [
            {
                en: 'International Virtual Aviation Organisation VZW (IVAO) is a non-profit association which operates a free-of-charge online flight-simulation network.',
                es: 'International Virtual Aviation Organisation VZW (IVAO) es una asociación sin ánimo de lucro que opera una red gratuita de simulación de vuelo online.',
            },
        ],
        roleHeading: { en: 'My work in this organisation', es: 'Mi trabajo en esta organización' },
        role: {
            en: 'As webmaster I am the project manager within the team, apart from working on the multiple projects the division has (React, NestJS, PHP, SQL, Python). Select a project to visit it.',
            es: 'Como webmaster soy el jefe de proyecto dentro del equipo, además de trabajar en los múltiples proyectos de la división (React, NestJS, PHP, SQL, Python). Pulsa un proyecto para visitarlo.',
        },
        features: [
            { icon: '📅', url: 'https://new.es.ivao.aero/eventos/', title: { en: 'Event system', es: 'Sistema de eventos' }, text: { en: 'Lets users reserve slots autonomously, without the intervention of the web department staff. I developed most of it, with the collaboration of another member of the department.', es: 'Permite a los usuarios reservar huecos de forma autónoma, sin intervención del personal del departamento web. Lo desarrollé yo en su mayor parte, con la colaboración de otro miembro del departamento.' } },
            { icon: '✈️', url: 'https://new.es.ivao.aero/aerolineas/', title: { en: 'Virtual airline system', es: 'Sistema de aerolíneas virtuales' }, text: { en: 'Gives virtual airlines their own space to present themselves properly, and includes a Python tracking system that collects pilot information from the websites of the airlines.', es: 'Da a las aerolíneas virtuales su propio espacio para presentarse como merecen e incluye un sistema de seguimiento en Python que recoge información de los pilotos desde las webs de las aerolíneas.' } },
            { icon: '🎓', url: 'https://cavok.es.ivao.aero/', title: { en: 'Cavok system', es: 'Sistema Cavok' }, text: { en: 'An academy designed so users can learn within the network. It also has an internal appointment management system.', es: 'Una academia pensada para que los usuarios aprendan dentro de la red. Incluye también un sistema interno de gestión de citas.' } },
            { icon: '📚', url: 'https://wiki.es.ivao.aero/', title: 'Wiki', text: { en: 'Acts as an encyclopaedia for IVAO Spain, with detailed information and educational resources. It also includes an internal appointment management system.', es: 'Funciona como enciclopedia de IVAO España, con información detallada y recursos educativos. Incluye también un sistema interno de gestión de citas.' } },
        ],
    },
    {
        id: 'hicrew',
        title: 'HiCrew!',
        image: hicrewItem,
        tags: ['React', 'JS', 'CSS', 'NestJS'],
        summary: {
            en: 'Management website for virtual airlines of the IVAO network.',
            es: 'Web de gestión para aerolíneas virtuales de la red IVAO.',
        },
        team: { en: '1 (me)', es: '1 (yo)' },
        duration: { en: '3 months', es: '3 meses' },
        dates: { en: 'November 2024 - January 2025', es: 'noviembre de 2024 - enero de 2025' },
        links: [
            { label: { en: 'Visit the website', es: 'Visitar la web' }, url: 'https://alejandro-diazro.github.io/hicrew/' },
        ],
        about: [
            {
                en: 'HiCrew! is a web application crafted for virtual airlines operating within the IVAO network. Designed to streamline pilot management and flight tracking, it integrates with the Single Sign-On (SSO) system of IVAO and offers a lightweight, ACARS-free solution for logging flights.',
                es: 'HiCrew! es una aplicación web creada para las aerolíneas virtuales que operan dentro de la red IVAO. Está pensada para simplificar la gestión de pilotos y el seguimiento de vuelos, se integra con el Single Sign-On (SSO) de IVAO y ofrece una solución ligera, sin ACARS, para registrar vuelos.',
            },
        ],
        role: {
            en: 'I designed and developed HiCrew! on my own from the ground up, delivering a robust tool for virtual aviation enthusiasts. The app features IVAO SSO authentication, real-time flight tracking and an intuitive interface, all built to improve the experience of virtual airline members.',
            es: 'Diseñé y desarrollé HiCrew! yo solo desde cero, entregando una herramienta robusta para aficionados a la aviación virtual. La app incluye autenticación con IVAO SSO, seguimiento de vuelos en tiempo real y una interfaz intuitiva, todo pensado para mejorar la experiencia de los miembros de las aerolíneas virtuales.',
        },
        features: [
            { icon: '💻', title: { en: 'UI/UX design', es: 'Diseño UI/UX' }, text: { en: 'Created a clean, responsive interface for virtual pilots, with easy navigation and accessibility on any device.', es: 'Creé una interfaz limpia y adaptable para pilotos virtuales, con navegación sencilla y accesible desde cualquier dispositivo.' } },
            { icon: '🔑', title: { en: 'IVAO SSO login', es: 'Acceso con IVAO SSO' }, text: { en: 'Integrated the Single Sign-On system of IVAO for secure and seamless authentication through the network.', es: 'Integré el sistema Single Sign-On de IVAO para una autenticación segura y sin fricciones a través de la red.' } },
            { icon: '✈️', title: { en: 'Flight tracking', es: 'Seguimiento de vuelos' }, text: { en: 'Developed a custom flight tracking system that logs flights without relying on ACARS.', es: 'Desarrollé un sistema propio de seguimiento que registra los vuelos sin depender de ACARS.' } },
            { icon: '⚙️', title: { en: 'NestJS backend', es: 'Backend con NestJS' }, text: { en: 'Built a lightweight backend with NestJS to handle data processing and API interactions efficiently.', es: 'Construí un backend ligero con NestJS para procesar datos y gestionar las interacciones con la API de forma eficiente.' } },
            { icon: '📊', title: { en: 'Data management', es: 'Gestión de datos' }, text: { en: 'Implemented tools to manage pilot and flight data, giving virtual airlines an organised and reliable platform.', es: 'Implementé herramientas para gestionar los datos de pilotos y vuelos, dando a las aerolíneas virtuales una plataforma ordenada y fiable.' } },
            { icon: '📱', title: { en: 'Cross-device support', es: 'Soporte multidispositivo' }, text: { en: 'Optimised the app for desktops, tablets and smartphones for a consistent experience on any device.', es: 'Optimicé la app para ordenadores, tabletas y móviles para ofrecer una experiencia coherente en cualquier dispositivo.' } },
        ],
        gallery: [hicrew1, hicrew2],
    },
];

export default projects;
