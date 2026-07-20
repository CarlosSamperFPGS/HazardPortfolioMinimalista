// Dictionary of translations
const translations = {
    va: {
        nav_home: "Inici",
        nav_collections: "Col·leccions",
        nav_news: "Novetats",
        nav_bio: "Bio",
        nav_contact: "Contacte",
        hero_welcome: "Benvinguts a",
        hero_subtitle: "Pintura Hiperrealista",
        hero_prefix: "Models de ",
        hero_creative_space: "L'Espai Creatiu",
        hero_description: "Un refugi d'art, pintura realista i essència mediterrània al cor de Castelló.",
        hero_button: "Conèixer l'Espai",
        footer_copyright: "© 2026 Hazard Carlos Samper. Tots els drets reservats.",
        about_title: "L'Espai Creatiu",
        about_desc: "L'Espai Creatiu Claudia de Vilafamés és el meu estudi de pintura, on cree les meues obres i on compartisc la meua passió fent classes per a adults i xiquets. El lloc ideal per a explorar la teua creativitat i gaudir de l'art en un entorn inspirador.",
        about_location_title: "On Som",
        about_address_title: "Direcció",
        about_address_street: "Carrer del Puig 5, baix, esquerra.",
        about_address_city: "12004 Castelló",
        about_hours_title: "Horari de Contacte",
        about_hours_detail: "Dilluns a Divendres: 17:00h - 20:00h",
        about_map_link: "Veure mapa",
        
        // Bio page
        bio_title: "BIOGRAFIA",
        bio_p1: "Claudia Trilles Porcar, nascuda a Vilafamés al 1967, s'inicia al món de la pintura a l'estudi que l'artista Progreso crea al poble. És allà on comparteix experiències amb artistes com Custodio Marco, Uiso Alemany o Nassio Bayarri. En paraules de l'artista, tant l'existència del Museu com la de l'estudi, van propiciar que un cert nombre de joves iniciaren una carrera artística que amb els anys ha anat evolucionant de maneres diverses i que en el cas de Claudia haja estat i continue essent molt interessant i complexa.",
        bio_p2: "L'any 1987 munta el seu primer estudi a València on anys després i de la ma de l'artista Amat Bellés estableix contacte amb la Galeria Subex de Barcelona, relació que encara es manté en l'actualitat. Dedicada plenament durant tota la seua trajectòria artística a la pintura realista, centra bona part de les seues produccions als bodegons, dels que en 2011 es compleixen 25 anys de la seua primera exposició dedicada, a la Galeria Trassos de Castelló. Es tracta d'unes natures mortes mediterranitzades que gràcies en part a la seua relació amb la Galería Subex, motivaran una major especialització de l'artista en aquesta matèria.",
        bio_p3: "Junt a aquesta producció i com a dona compromesa amb la societat, posseeix una sèrie d'ólis, molt més hiperrealistes, que sota el títol “Rostres ocults” ens apropen als sentimients de soledat i angúnia que patim a la massificada societat actual. Aquestes obres de caràcter crític tenen la capacitat d'alçar el material plàstic a la condició de paradoxa. Un element propi de la nostra societat híper-industrialitzada, en contrapunt a la bellesa i serenitat de les efígies clàssiques. La preciosista llum que rodeja l'espai així com els marcats contrasts de color procurats per les textures, són l'escenari d'unes obres repletes d'ironia, que denoten el domini de la tècnica i el curat dibuix de l'artista.",
        cv_title: "CURRICULUM VITAE",
        cv_section_rep: "Representada en",
        cv_section_rep_onda: "Museu Municipal d'Onda (Castelló)",
        cv_section_rep_benassal: "Museu Municipal de Benassal (Castelló)",
        cv_section_rep_chile: "Museo de la Solidaridad Salvador Allende (Xile)",
        cv_section_rep_vilafames: "Museu Popular d'Art Contemporani de Vilafamés (Castelló)",
        cv_section_rep_carcaixent: "Ajuntament de Carcaixent (València)",
        cv_section_rep_aj_vilafames: "Ajuntament de Vilafamés (Castelló)",
        cv_section_rep_dip: "Diputació de Castelló",
        cv_section_courses: "Formació Destacada",
        cv_course_90: "1990 - Curs de gravat a l'Acadèmia 'Raffaello' d'Urbino (Itàlia)",
        cv_course_91: "1991 - Curs de gravat a València, impartit per Lola Vázquez",
        cv_course_96: "1996 - Curs de gravat a Vilafamés, impartit per Progreso",
        cv_section_bib: "Bibliografia Seleccionada",
        cv_b1: "Claudia de Vilafamés, La poesia del bodegón. Ed. Servicio de Publicaciones Diputació de Castelló. ISBN: 978-84-15301-14-1",
        cv_b2: "Diccionario de artists valencianos del siglo XX. Agramunt Lacruz, Francisco. València 1999.",
        cv_b3: "Pintores de Castellón. Del neoclasicismo al arte contemporáneo. Gascó Sidro, Antonio J. València 1996.",
        cv_b4: "Artistas valencianos contemporáneos. Berenguer Palau, Lorenzo. València 1997.",
        cv_b5: "Museu d’art contemporani de Vilafamés, Vicente Aguilera Cerni. Blasco Carrascosa, Juan Angel. Generalitat Valenciana 2001.",
        
        // Collections page
        col_title: "COL·LECCIONS",
        col_technique: "Oli sobre llenç",
        col_title_ceps: "CEPS",
        col_title_fardells: "FARDELLS",
        col_title_rostres: "ROSTRES OCULTS",
        col_title_joguines: "JOGUINES",
        col_title_bodegons: "BODEGONS",
        col_ceps_desc: "Un profund estudi de la llum, el pas del temps i les textures de la vinya a Vilafamés. Les branques retorçades dels ceps simbolitzen la força tel·lúrica de la terra mediterrània, la resistència de la natura i els cicles inacabables de la vida i la regeneració.",
        col_fardells_desc: "Una col·lecció lírica al voltant de la memòria, el viatge i els objectes quotidians embolicats en teles i fardos tradicionals. Mitjançant un plec minuciós de les teixidures i un joc de llums i ombres d'alta definició, aquestes obres aborden la càrrega emocional, el bagatge de les nostres arrels i el misteri d'allò que guardem en el nostre interior.",
        col_rostres_desc: "Pintura realista i hiperrealista de gran format. Una reflexió crítica i colpidora sobre la soledat, la identitat i l'angoixa de l'ésser humà en la societat massificada contemporània. Obres on la paradoxa dels materials plàstics enfrontats a l'elegància de les efígies clàssiques genera un contrast carregat d'ironia i bellesa.",
        col_joguines_desc: "Un viatge a la infantesa a través del joc, les caixes de joguines antigues, nines i la memòria nostàlgica. Claudia capta la pàtina del temps sobre la fusta i el metall, convidant a la reflexió sobre la innocència perduda i la màgia dels records guardats a les golfes del temps.",
        col_bodegons_desc: "Natures mortes que celebren l'essència de la nostra terra: la ceràmica tradicional, els vidres bufats, les fruites fresques, les textures de les moreres i els detalls de la llum natural. Una especialització que converteix l'escena cotidiana en una meditació sobre la calma i la bellesa serena.",
        btn_prev: "Anterior",
        btn_next: "Següent",
        btn_all_collections: "Totes les Sèries",
        
        // News page
        news_title: "NOVETATS I EXPOSICIONS",
        news_section_upcoming: "PROPERES EXPOSICIONS",
        news_section_history: "HISTÒRIC D'EXPOSICIONS",
        news_ex_indiv: "Exposicions individuals",
        news_ex_col: "Exposicions col·lectives",
        news_table_year: "ANY",
        news_table_space: "ESPAI",
        news_table_city: "CIUTAT",
        news_table_desc: "DESCRIPCIÓ / TÍTOL",
        
        // Contact page
        contact_title: "CONTACTE",
        contact_intro: "Si vols posar-te en contacte amb mi per a adquirir obres o sol·licitar col·laboracions, pots fer-ho a través del següent formulari o enviant un correu.",
        contact_name: "Nom",
        contact_email: "Correu electrònic",
        contact_subject: "Assumpte",
        contact_message: "Missatge",
        contact_submit: "Enviar Missatge",
        contact_success: "Missatge enviat correctament. Gràcies!"
    },
    es: {
        nav_home: "Inicio",
        nav_collections: "Colecciones",
        nav_news: "Novedades",
        nav_bio: "Bio",
        nav_contact: "Contacto",
        hero_welcome: "Bienvenidos a",
        hero_subtitle: "Pintura Hiperrealista",
        hero_prefix: "Modelos de ",
        hero_creative_space: "El Espacio Creativo",
        hero_description: "Un refugio de arte, pintura realista y esencia mediterránea en el corazón de Castellón.",
        hero_button: "Conocer el Espacio",
        footer_copyright: "© 2026 Hazard Carlos Samper. Todos los derechos reservados.",
        about_title: "El Espacio Creativo",
        about_desc: "L'Espai Creatiu Claudia de Vilafamés es mi estudio de pintura, donde creo mis obras y comparto mi pasión impartiendo clases para adultos y niños. El lugar ideal para explorar tu creatividad y disfrutar del arte en un entorno inspirador.",
        about_location_title: "Dónde Estamos",
        about_address_title: "Dirección",
        about_address_street: "Carrer del Puig 5, bajo, izquierda.",
        about_address_city: "12004 Castellón",
        about_hours_title: "Horario de Contacto",
        about_hours_detail: "Lunes a Viernes: 17:00h - 20:00h",
        about_map_link: "Ver mapa",
        
        // Bio page
        bio_title: "BIOGRAFÍA",
        bio_p1: "Claudia Trilles Porcar, nacida en Vilafamés en 1967, se inicia en el mundo de la pintura en el estudio que el artista Progreso crea en el pueblo. Es allí donde comparte experiencias con artistas como Custodio Marco, Uiso Alemany o Nassio Bayarri. En palabras de la artista, tanto la existencia del Museo como la del estudio, propiciaron que un cierto número de jóvenes iniciaran una carrera artística que con los años ha ido evolucionando de maneras diversas y que en el caso de Claudia haya sido y continúe siendo muy interesante y compleja.",
        bio_p2: "En el año 1987 monta su primer estudio en Valencia donde años después y de la mano del artista Amat Bellés establece contacto con la Galería Subex de Barcelona, relación que todavía se mantiene en la actualidad. Dedicada plenamente durante toda su trayectoria artística a la pintura realista, centra buena parte de sus producciones en los bodegones, de los que en 2011 se cumplen 25 años de su primera exposición dedicada, en la Galería Trassos de Castellón. Se trata de unas naturalezas muertas mediterranizadas que gracias en parte a su relación con la Galería Subex, motivarán una mayor especialización de la artista en esta materia.",
        bio_p3: "Junto a esta producción y como mujer comprometida con la sociedad, posee una serie de óleos, mucho más hiperrealistas, que bajo el título “Rostros ocultos” nos acercan a los sentimientos de soledad y angustia que sufrimos en la masificada sociedad actual. Estas obras de carácter crítico tienen la capacidad de elevar el material plástico a la condición de paradoja. Un elemento propio de nuestra sociedad híper-industrializada, en contrapunto a la belleza y serenidad de las efigies clásicas. La preciosista luz que rodea el espacio así como los marcados contrastes de color procurados por las texturas, son el escenario de unas obras repletas de ironía, que denotan el dominio de la técnica y el cuidado dibujo de la artista.",
        cv_title: "CURRICULUM VITAE",
        cv_section_rep: "Representada en",
        cv_section_rep_onda: "Museo Municipal de Onda (Castellón)",
        cv_section_rep_benassal: "Museo Municipal de Benassal (Castellón)",
        cv_section_rep_chile: "Museo de la Solidaridad Salvador Allende (Chile)",
        cv_section_rep_vilafames: "Museo Popular de Arte Contemporáneo de Vilafamés (Castellón)",
        cv_section_rep_carcaixent: "Ayuntamiento de Carcaixent (Valencia)",
        cv_section_rep_aj_vilafames: "Ayuntamiento de Vilafamés (Castellón)",
        cv_section_rep_dip: "Diputación de Castellón",
        cv_section_courses: "Formación Destacada",
        cv_course_90: "1990 - Curso de grabado en la Academia 'Raffaello' de Urbino (Italia)",
        cv_course_91: "1991 - Curso de grabado en Valencia, impartido por Lola Vázquez",
        cv_course_96: "1996 - Curso de grabado en Vilafamés, impartido por Progreso",
        cv_section_bib: "Bibliografía Seleccionada",
        cv_b1: "Claudia de Vilafamés, La poesia del bodegón. Ed. Servicio de Publicaciones Diputació de Castelló. ISBN: 978-84-15301-14-1",
        cv_b2: "Diccionario de artistas valencianos del siglo XX. Agramunt Lacruz, Francisco. Valencia 1999.",
        cv_b3: "Pintores de Castellón. Del neoclasicismo al arte contemporáneo. Gascó Sidro, Antonio J. Valencia 1996.",
        cv_b4: "Artistas valencianos contemporáneos. Berenguer Palau, Lorenzo. Valencia 1997.",
        cv_b5: "Museu d’art contemporani de Vilafamés, Vicente Aguilera Cerni. Blasco Carrascosa, Juan Angel. Generalitat Valenciana 2001.",
        
        // Collections page
        col_title: "COLECCIONES",
        col_technique: "Óleo sobre lienzo",
        col_title_ceps: "CEPS",
        col_title_fardells: "FARDELLS",
        col_title_rostres: "ROSTROS OCULTOS",
        col_title_joguines: "JUGUETES",
        col_title_bodegons: "BODEGONES",
        col_ceps_desc: "Un profundo estudio de la luz, el paso del tiempo y las texturas de la vid en Vilafamés. Las ramas retorcidas de las cepas simbolizan la fuerza telúrica de la tierra mediterránea, la resistencia de la naturaleza y los ciclos inacabables de la vida y la regeneración.",
        col_fardells_desc: "Una colección lírica alrededor de la memoria, el viaje y los objetos cotidianos envueltos en telas y fardos tradicionales. Mediante un pliegue minucioso de los tejidos y un juego de luces y sombras de alta definición, estas obras abordan la carga emocional, el equipaje de nuestras raíces y el misterio de aquello que guardamos en nuestro interior.",
        col_rostres_desc: "Pintura realista e hiperrealista de gran formato. Una reflexión crítica y conmovedora sobre la soledad, la identidad y la angustia del ser humano en la sociedad masificada contemporánea. Obras donde la paradoja de los materiales plásticos enfrentados a la elegancia de las efigies clásicas genera un contraste cargado de ironía y belleza.",
        col_joguines_desc: "Un viaje a la infancia a través del juego, las cajas de juguetes antiguos, muñecas y la memoria nostálgica. Claudia capta la pátina del tiempo sobre la madera y el metal, invitando a la reflexión sobre la inocencia perdida y la magia de los recuerdos guardados en el desván del tiempo.",
        col_bodegons_desc: "Naturalezas muertas que celebran la esencia de nuestra tierra: la cerámica tradicional, los cristales soplados, las frutas frescas, las texturas de las moras y los detalles de la luz natural. Una especialización que convierte la escena cotidiana en una meditación sobre la calma y la belleza serena.",
        btn_prev: "Anterior",
        btn_next: "Siguiente",
        btn_all_collections: "Todas las Series",
        
        // News page
        news_title: "NOVEDADES Y EXPOSICIONES",
        news_section_upcoming: "PRÓXIMAS EXPOSICIONES",
        news_section_history: "HISTÓRICO DE EXPOSICIONES",
        news_ex_indiv: "Exposiciones individuales",
        news_ex_col: "Exposiciones colectivas",
        news_table_year: "AÑO",
        news_table_space: "ESPACIO",
        news_table_city: "CIUDAD",
        news_table_desc: "DESCRIPCIÓN / TÍTULO",
        
        // Contact page
        contact_title: "CONTACTO",
        contact_intro: "Si deseas ponerte en contacto conmigo para adquirir obras o solicitar colaboraciones, puedes hacerlo a través del siguiente formulario o enviando un correo.",
        contact_name: "Nombre",
        contact_email: "Correo electrónico",
        contact_subject: "Asunto",
        contact_message: "Mensaje",
        contact_submit: "Enviar Mensaje",
        contact_success: "Mensaje enviado correctamente. ¡Gracias!"
    },
    en: {
        nav_home: "Home",
        nav_collections: "Collections",
        nav_news: "News",
        nav_bio: "Bio",
        nav_contact: "Contact",
        hero_welcome: "Welcome to",
        hero_subtitle: "Hyperrealistic Painting",
        hero_prefix: "Models of ",
        hero_creative_space: "The Creative Space",
        hero_description: "A refuge of art, realistic painting and Mediterranean essence in the heart of Castellón.",
        hero_button: "Discover the Space",
        footer_copyright: "© 2026 Hazard Carlos Samper. All rights reserved.",
        about_title: "The Creative Space",
        about_desc: "L'Espai Creatiu Claudia de Vilafamés is my painting studio, where I create my artworks and share my passion teaching classes for adults and children. The ideal place to explore your creativity and enjoy art in an inspiring environment.",
        about_location_title: "Our Location",
        about_address_title: "Address",
        about_address_street: "Carrer del Puig 5, baix, esquerra.",
        about_address_city: "12004 Castellón, Spain",
        about_hours_title: "Opening Hours",
        about_hours_detail: "Monday to Friday: 5:00 PM - 8:00 PM",
        about_map_link: "View map",
        
        // Bio page
        bio_title: "BIOGRAPHY",
        bio_p1: "Claudia Trilles Porcar, born in Vilafamés in 1967, began her journey into the world of painting at the studio created in her hometown by the artist Progreso. There she shared experiences with artists such as Custodio Marco, Uiso Alemany, and Nassio Bayarri. In the words of the artist, both the existence of the Museum and the studio encouraged several young locals to embark on an artistic career that has evolved in diverse ways over the years, and which in Claudia's case has been and continues to be highly interesting and complex.",
        bio_p2: "In 1987, she set up her first studio in Valencia where, years later and with the help of the artist Amat Bellés, she established contact with the Subex Gallery in Barcelona—a relationship that is still active today. Dedicated entirely to realistic painting throughout her career, she focuses much of her production on still lifes, celebrating in 2011 the 25th anniversary of her first dedicated exhibition at the Trassos Gallery in Castellón. These Mediterranean still lifes, fostered by her relationship with the Subex Gallery, led to her specialization in this theme.",
        bio_p3: "Alongside this work, and as a woman committed to society, she created a series of oil paintings of a more hyperrealistic nature. Under the title 'Hidden Faces,' these works bring us closer to the feelings of solitude and anguish experienced in today's crowded society. These critical pieces have the capacity to raise plastic material to the condition of a paradox. An element typical of our hyper-industrialized society, in counterpoint to the beauty and serenity of classical effigies. The precious light that surrounds the space and the sharp contrasts of color provided by the textures set the stage for works full of irony, demonstrating the artist's mastery of technique and refined draftsmanship.",
        cv_title: "CURRICULUM VITAE",
        cv_section_rep: "Represented in",
        cv_section_rep_onda: "Municipal Museum of Onda (Castellón)",
        cv_section_rep_benassal: "Municipal Museum of Benassal (Castellón)",
        cv_section_rep_chile: "Salvador Allende Solidarity Museum (Chile)",
        cv_section_rep_vilafames: "Popular Museum of Contemporary Art of Vilafamés (Castellón)",
        cv_section_rep_carcaixent: "City Council of Carcaixent (Valencia)",
        cv_section_rep_aj_vilafames: "City Council of Vilafamés (Castellón)",
        cv_section_rep_dip: "Provincial Council of Castellón",
        cv_section_courses: "Highlighted Training",
        cv_course_90: "1990 - Engraving course at the 'Raffaello' Academy in Urbino (Italy)",
        cv_course_91: "1991 - Engraving course in Valencia, taught by Lola Vázquez",
        cv_course_96: "1996 - Engraving course in Vilafamés, taught by Progreso",
        cv_section_bib: "Selected Bibliography",
        cv_b1: "Claudia de Vilafamés, La poesia del bodegón. Ed. Servicio de Publicaciones Diputació de Castelló. ISBN: 978-84-15301-14-1",
        cv_b2: "Diccionario de artistas valencianos del siglo XX. Agramunt Lacruz, Francisco. Valencia 1999.",
        cv_b3: "Pintores de Castellón. Del neoclasicismo al arte contemporáneo. Gascó Sidro, Antonio J. Valencia 1996.",
        cv_b4: "Artistas valencianos contemporáneos. Berenguer Palau, Lorenzo. Valencia 1997.",
        cv_b5: "Museu d’art contemporani de Vilafamés, Vicente Aguilera Cerni. Blasco Carrascosa, Juan Angel. Generalitat Valenciana 2001.",
        
        // Collections page
        col_title: "COLLECTIONS",
        col_technique: "Oil on canvas",
        col_title_ceps: "CEPS",
        col_title_fardells: "FARDELLS",
        col_title_rostres: "HIDDEN FACES",
        col_title_joguines: "TOYS",
        col_title_bodegons: "STILL LIFES",
        col_ceps_desc: "A deep study of light, the passage of time, and the textures of the grapevine in Vilafamés. The twisted vine branches symbolize the telluric force of Mediterranean soil, nature's resilience, and the endless cycles of life and renewal.",
        col_fardells_desc: "A lyrical collection exploring memory, travel, and everyday items wrapped in traditional fabrics and bundles. Through intricate cloth folds and subtle light and shade, these paintings reflect on emotional baggage, ancestral roots, and the mystery of what we carry within.",
        col_rostres_desc: "Large-format realistic and hyperrealistic paintings. A critical and poignant reflection on solitude, identity, and human angst in modern mass society. Pieces where plastic elements contrasting against classical effigies create a striking paradox full of irony and beauty.",
        col_joguines_desc: "A journey back to childhood through classic toys, old toy boxes, dolls, and nostalgic memories. Claudia captures the patina of time on wood and metal, inviting reflection on lost innocence and the magic of preserved memories.",
        col_bodegons_desc: "Still lifes celebrating the essence of the region: traditional ceramics, blown glass, fresh fruits, mulberry textures, and natural light. A core mastery that transforms everyday scenes into quiet meditations on calm and serene beauty.",
        btn_prev: "Previous",
        btn_next: "Next",
        btn_all_collections: "All Series",
        
        // News page
        news_title: "NEWS AND EXHIBITIONS",
        news_section_upcoming: "UPCOMING EXHIBITIONS",
        news_section_history: "EXHIBITION HISTORY",
        news_ex_indiv: "Solo exhibitions",
        news_ex_col: "Group exhibitions",
        news_table_year: "YEAR",
        news_table_space: "VENUE",
        news_table_city: "CITY",
        news_table_desc: "DESCRIPTION / TITLE",
        
        // Contact page
        contact_title: "CONTACT",
        contact_intro: "If you would like to get in touch with me to acquire artworks or request collaborations, you can fill out the form below or send an email.",
        contact_name: "Name",
        contact_email: "Email",
        contact_subject: "Subject",
        contact_message: "Message",
        contact_submit: "Send Message",
        contact_success: "Message sent successfully. Thank you!"
    }
};

// Rotating words on the hero section (Collection Names)
const rotatingWords = {
    va: [
        "CEPS", 
        "FARDELLS", 
        "ROSTRES OCULTS", 
        "JOGUINES", 
        "BODEGONS"
    ],
    es: [
        "CEPS", 
        "FARDELLS", 
        "ROSTROS OCULTOS", 
        "JUGUETES", 
        "BODEGONES"
    ],
    en: [
        "CEPS", 
        "FARDELLS", 
        "HIDDEN FACES", 
        "TOYS", 
        "STILL LIFES"
    ]
};

// Default language state
let currentLang = 'va';
let currentWords = rotatingWords[currentLang];
let currentIndex = 0;

// Expose changeLanguage globally for the inline onclick handlers
window.changeLanguage = function(lang) {
    // Validate language
    if (!translations[lang]) {
        lang = 'va';
    }
    
    currentLang = lang;
    currentWords = rotatingWords[lang];
    localStorage.setItem("preferred_lang", lang);
    
    // 1. Update HTML lang attribute
    document.documentElement.lang = lang === 'va' ? 'ca' : lang;
    
    // 2. Update language switcher buttons
    const langButtons = document.querySelectorAll(".lang-btn");
    langButtons.forEach(btn => {
        if (btn.getAttribute("data-lang") === lang) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    
    // 3. Translate all elements with data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(element => {
        const key = element.getAttribute("data-i18n");
        // Special case: the rotating text element.
        // It will be updated to the current word in the rotating list.
        if (element.id === "changing-text") {
            element.textContent = currentWords[currentIndex];
        } else if (translations[lang][key] !== undefined) {
            // Check if element is a form input placeholder
            if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
};

document.addEventListener("DOMContentLoaded", function() {
    // Initialize Dark Theme from localStorage
    const savedTheme = localStorage.getItem("preferred_theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }
    
    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function() {
            document.body.classList.toggle("dark-theme");
            const isDark = document.body.classList.contains("dark-theme");
            localStorage.setItem("preferred_theme", isDark ? "dark" : "light");
        });
    }

    // Initialize language from localStorage or default
    const savedLang = localStorage.getItem("preferred_lang");
    const initialLang = savedLang && translations[savedLang] ? savedLang : 'va';
    
    // Run the initial translation
    window.changeLanguage(initialLang);
    
    const textElement = document.getElementById("changing-text");
    
    // Only run the text rotation animation if the element is present
    if (textElement) {
        // Set initial word
        textElement.textContent = currentWords[currentIndex];
        
        setInterval(() => {
            // 1. Fade out current word
            textElement.style.opacity = 0;
            
            // 2. Wait for fade out (600ms) then change content
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % currentWords.length;
                textElement.textContent = currentWords[currentIndex];
                
                // 3. Fade in new word
                textElement.style.opacity = 1;
            }, 600);
            
        }, 3500); // Repeat cycle every 3.5 seconds
    }
    
    // Gallery filter & Collection Navigation logic for colleccions.html
    const collectionsOrder = ["ceps", "fardells", "rostres", "joguines", "bodegons"];
    let currentCollectionIndex = -1; // -1 means overview mode
    const filterButtons = document.querySelectorAll(".filter-btn");
    const overviewGrid = document.getElementById("collections-overview");
    const introsContainer = document.querySelector(".intros-container");
    const galleryGrid = document.querySelector(".gallery-grid");
    const navBar = document.querySelector(".collection-nav-bar");
    const prevBtn = document.getElementById("prev-collection-btn");
    const nextBtn = document.getElementById("next-collection-btn");
    const overviewBtn = document.getElementById("overview-collection-btn");
    const currentNumSpan = document.getElementById("current-collection-num");

    function showOverviewMode() {
        currentCollectionIndex = -1;
        
        filterButtons.forEach(btn => btn.classList.remove("active"));
        
        if (galleryGrid) galleryGrid.style.display = "none";
        if (introsContainer) introsContainer.style.display = "none";
        if (navBar) navBar.style.display = "none";

        if (overviewGrid) {
            overviewGrid.style.display = "grid";
            overviewGrid.style.opacity = 1;
        }
    }

    function updateCollectionState(index, scrollToTop = false) {
        if (index < 0) {
            showOverviewMode();
            return;
        }

        currentCollectionIndex = index;
        const currentSlug = collectionsOrder[currentCollectionIndex];

        // Hide overview
        if (overviewGrid) overviewGrid.style.display = "none";
        if (introsContainer) introsContainer.style.display = "block";
        if (navBar) navBar.style.display = "flex";
        if (galleryGrid) galleryGrid.style.display = "block";

        // 1. Update filter tab buttons
        filterButtons.forEach(btn => {
            if (btn.getAttribute("data-filter") === currentSlug) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // 2. Update indicator with leading zeros (e.g., 01 / 05)
        if (currentNumSpan) {
            currentNumSpan.textContent = String(currentCollectionIndex + 1).padStart(2, '0');
        }

        // 3. Fade out gallery and intros
        if (galleryGrid) {
            galleryGrid.style.opacity = 0;
            
            setTimeout(() => {
                // Show items for active collection
                const items = galleryGrid.querySelectorAll(".gallery-item");
                items.forEach(item => {
                    if (item.classList.contains(currentSlug)) {
                        item.style.display = "inline-block";
                    } else {
                        item.style.display = "none";
                    }
                });

                // Update intros
                const intros = document.querySelectorAll(".collection-intro");
                intros.forEach(intro => {
                    if (intro.getAttribute("data-intro") === currentSlug) {
                        intro.classList.add("active");
                    } else {
                        intro.classList.remove("active");
                    }
                });

                // Fade in gallery grid
                galleryGrid.style.opacity = 1;

                if (scrollToTop) {
                    const collectionsContainer = document.querySelector(".collections-container");
                    if (collectionsContainer) {
                        collectionsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            }, 200);
        }
    }

    if (overviewGrid && galleryGrid) {
        // Initial state: show overview featured cards
        showOverviewMode();

        // Featured Cover Cards click listeners
        document.querySelectorAll(".collection-cover-card").forEach(card => {
            card.addEventListener("click", () => {
                const slug = card.getAttribute("data-select");
                const idx = collectionsOrder.indexOf(slug);
                if (idx !== -1) {
                    updateCollectionState(idx, true);
                }
            });
        });

        // Top filter buttons click listeners
        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const slug = btn.getAttribute("data-filter");
                const idx = collectionsOrder.indexOf(slug);
                if (idx !== -1) {
                    updateCollectionState(idx);
                }
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                const newIdx = (currentCollectionIndex - 1 + collectionsOrder.length) % collectionsOrder.length;
                updateCollectionState(newIdx, true);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                const newIdx = (currentCollectionIndex + 1) % collectionsOrder.length;
                updateCollectionState(newIdx, true);
            });
        }

        if (overviewBtn) {
            overviewBtn.addEventListener("click", () => {
                showOverviewMode();
                const collectionsContainer = document.querySelector(".collections-container");
                if (collectionsContainer) {
                    collectionsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
    }

    // Lightbox modal functionality
    const modal = document.getElementById("lightbox-modal");
    const modalImg = document.getElementById("lightbox-img");
    const modalTitle = document.getElementById("lightbox-title");
    const modalClose = document.getElementById("lightbox-close");

    if (modal && modalImg) {
        document.querySelectorAll(".gallery-item").forEach(item => {
            item.addEventListener("click", () => {
                const img = item.querySelector("img");
                const activeIntro = document.querySelector(".collection-intro.active .collection-main-title");
                if (img) {
                    modalImg.src = img.src;
                    modalImg.alt = img.alt || "";
                    if (modalTitle) {
                        modalTitle.textContent = activeIntro ? activeIntro.textContent : "Claudia de Vilafamés";
                    }
                    modal.classList.add("open");
                }
            });
        });

        if (modalClose) {
            modalClose.addEventListener("click", () => {
                modal.classList.remove("open");
            });
        }

        modal.addEventListener("click", (e) => {
            if (e.target === modal || e.target === modalClose) {
                modal.classList.remove("open");
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modal.classList.contains("open")) {
                modal.classList.remove("open");
            }
        });
    }
    
    // Minimalist contact form feedback
    const contactForm = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success-msg");
    if (contactForm && successMsg) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            // In static site, simulate submission
            successMsg.style.display = "block";
            contactForm.reset();
            setTimeout(() => {
                successMsg.style.opacity = 1;
            }, 50);
        });
    }
});
