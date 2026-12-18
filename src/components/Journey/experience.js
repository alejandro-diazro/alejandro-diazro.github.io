// Dates use the 'YYYY-MM' format. Leave `end` as null for current roles.
// Durations are calculated automatically, so there is no need to update them by hand.
// Text fields are { en, es } objects.
const volunteer = { en: 'Voluntary', es: 'Voluntario' };
const volunteerRemote = { en: 'Voluntary · Remote', es: 'Voluntario · Remoto' };

const developerSummary = {
    en: 'Voluntary technical role focused on high-performance aviation simulation.',
    es: 'Puesto técnico voluntario centrado en la simulación aeronáutica de alto rendimiento.',
};

const developerHighlights = [
    [
        { en: 'C++ & Qt Development', es: 'Desarrollo en C++ y Qt' },
        { en: "Developer for 'Altitude', IVAO's pilot client.", es: "Desarrollador de 'Altitude', el cliente de piloto de IVAO." },
    ],
    [
        { en: 'Rust Integration', es: 'Integración de Rust' },
        {
            en: 'Developing modern, memory-safe software solutions and tools using Rust to enhance system reliability.',
            es: 'Desarrollo de soluciones y herramientas modernas y seguras en memoria con Rust para mejorar la fiabilidad del sistema.',
        },
    ],
    [
        { en: 'Cross-platform Development', es: 'Desarrollo multiplataforma' },
        {
            en: 'Ensuring seamless software performance across different operating systems.',
            es: 'Garantizar un rendimiento correcto del software en distintos sistemas operativos.',
        },
    ],
    [
        { en: 'Code Optimisation', es: 'Optimización de código' },
        {
            en: 'Identifying bottlenecks and implementing efficient algorithms for real-time data processing.',
            es: 'Identificar cuellos de botella e implementar algoritmos eficientes para el procesamiento de datos en tiempo real.',
        },
    ],
];

const experience = [
    {
        organisation: 'FECTA',
        link: 'https://fecta.org/',
        subtitle: { en: 'Archery federation', es: 'Federación de tiro con arco' },
        roles: [
            {
                title: { en: 'Secretary', es: 'Secretario' },
                start: '2026-10',
                end: null,
                type: volunteer,
            },
        ],
    },
    {
        organisation: 'IVAO',
        subtitle: { en: 'International Virtual Aviation Organisation', es: 'International Virtual Aviation Organisation' },
        link: 'https://ivao.aero/',
        roles: [
            {
                title: { en: 'Software Developer Assistant Manager', es: 'Subdirector de Desarrollo de Software' },
                start: '2026-05',
                end: null,
                type: volunteerRemote,
                summary: developerSummary,
                highlights: developerHighlights,
                skills: ['C++', 'Qt', 'Rust'],
            },
            {
                title: { en: 'Public Relations (Spain)', es: 'Relaciones Públicas (España)' },
                start: '2025-12',
                end: '2026-12',
                type: volunteerRemote,
                summary: {
                    en: 'Volunteer-based role focused on community growth and social media management for IVAO Spain.',
                    es: 'Puesto voluntario centrado en el crecimiento de la comunidad y la gestión de redes sociales de IVAO España.',
                },
                highlights: [
                    [
                        { en: 'Social Media Management', es: 'Gestión de redes sociales' },
                        { en: 'Digital presence across Instagram, X (Twitter) and YouTube Shorts.', es: 'Presencia digital en Instagram, X (Twitter) y YouTube Shorts.' },
                    ],
                    [
                        { en: 'Content Creation', es: 'Creación de contenido' },
                        { en: 'Designing and publishing engaging content.', es: 'Diseño y publicación de contenido atractivo.' },
                    ],
                    [
                        { en: 'Community Engagement', es: 'Participación de la comunidad' },
                        {
                            en: 'Interacting with users and flight simulation enthusiasts to foster a positive and active environment.',
                            es: 'Interacción con usuarios y aficionados a la simulación de vuelo para fomentar un entorno positivo y activo.',
                        },
                    ],
                    [
                        { en: 'Brand Growth', es: 'Crecimiento de marca' },
                        {
                            en: 'Implementing strategies to increase the visibility of the Spanish division within the global simulation community.',
                            es: 'Aplicar estrategias para aumentar la visibilidad de la división española dentro de la comunidad global de simulación.',
                        },
                    ],
                ],
                skills: [{ en: 'Social media marketing', es: 'Marketing en redes sociales' }],
            },
            {
                title: { en: 'Webmaster (Spain)', es: 'Webmaster (España)' },
                start: '2021-12',
                end: null,
                type: volunteerRemote,
                summary: {
                    en: "Voluntary technical leadership role managing the Spanish division's digital ecosystem.",
                    es: 'Puesto voluntario de liderazgo técnico que gestiona el ecosistema digital de la división española.',
                },
                highlights: [
                    [
                        { en: 'Project Management', es: 'Gestión de proyectos' },
                        {
                            en: 'Leading the web development team, coordinating tasks and overseeing the delivery of multiple internal projects.',
                            es: 'Liderar el equipo de desarrollo web, coordinar tareas y supervisar la entrega de múltiples proyectos internos.',
                        },
                    ],
                    [
                        { en: 'Full-Stack Development', es: 'Desarrollo full-stack' },
                        {
                            en: 'Working on diverse divisional projects using React, NestJS, PHP, SQL and Python.',
                            es: 'Trabajar en diversos proyectos de la división con React, NestJS, PHP, SQL y Python.',
                        },
                    ],
                    [
                        { en: 'Technical Strategy', es: 'Estrategia técnica' },
                        {
                            en: 'Defining the roadmap for new web features and tools to improve the user experience of the Spanish division.',
                            es: 'Definir la hoja de ruta de nuevas funciones y herramientas web para mejorar la experiencia de usuario de la división española.',
                        },
                    ],
                ],
                skills: ['React', 'NestJS', 'PHP', 'SQL', 'Python', 'Git'],
            },
            {
                title: { en: 'Software Developer', es: 'Desarrollador de software' },
                start: '2024-02',
                end: '2026-05',
                type: volunteerRemote,
                summary: developerSummary,
                highlights: developerHighlights,
                skills: ['C++', 'Rust'],
            },
        ],
    },
    {
        organisation: 'Club Deportivo Arqueros del Centenero',
        subtitle: { en: 'Archery club', es: 'Club de tiro con arco' },
        link: 'https://arquerosdelcentenero.com/',
        roles: [
            {
                title: { en: 'Secretary', es: 'Secretario' },
                start: '2025-12',
                end: null,
                type: volunteer,
                summary: {
                    en: 'Voluntary executive role responsible for the legal and administrative management of the sports club for a 4-year term.',
                    es: 'Cargo ejecutivo voluntario responsable de la gestión legal y administrativa del club deportivo durante un mandato de 4 años.',
                },
                highlights: [
                    [
                        { en: 'Institutional Governance', es: 'Gobierno institucional' },
                        {
                            en: 'Managing official club documentation, bylaws and membership databases.',
                            es: 'Gestión de la documentación oficial del club, los estatutos y las bases de datos de socios.',
                        },
                    ],
                    [
                        { en: 'Administrative Oversight', es: 'Supervisión administrativa' },
                        {
                            en: 'Handling official correspondence and coordinating communication between the board of directors and club members.',
                            es: 'Gestión de la correspondencia oficial y coordinación de la comunicación entre la junta directiva y los socios.',
                        },
                    ],
                    [
                        { en: 'Event Logistics', es: 'Logística de eventos' },
                        {
                            en: 'Organising assemblies and supporting the coordination of archery competitions and social events.',
                            es: 'Organización de asambleas y apoyo a la coordinación de competiciones de tiro con arco y eventos sociales.',
                        },
                    ],
                    [
                        { en: 'Regulatory Compliance', es: 'Cumplimiento normativo' },
                        {
                            en: 'Ensuring all activities align with regional sports federation standards and legal requirements.',
                            es: 'Asegurar que todas las actividades cumplen las normas de la federación deportiva regional y los requisitos legales.',
                        },
                    ],
                ],
            },
        ],
    },
    {
        organisation: 'Tiny Terrors Studio',
        subtitle: { en: 'Game studio', es: 'Estudio de videojuegos' },
        roles: [
            {
                title: { en: 'Programmer', es: 'Programador' },
                start: '2023-09',
                end: '2024-06',
                type: { en: 'On-site · Valencia, Spain', es: 'Presencial · Valencia, España' },
            },
        ],
    },
];

export default experience;
