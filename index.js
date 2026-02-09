// app.js
// Flashcards data: Term on front, Definition on back
const flashcardsData = [
    { front: "Film as Technology", back: "Aspect of film involving technical elements like cinematography." },
    { front: "Film as Entertainment", back: "Aspect focused on providing enjoyment to the audience." },
    { front: "Film as Commodity", back: "Film as a product for sale and profit." },
    { front: "Film as Social Practice", back: "Includes streaming online; film as a cultural activity." },
    { front: "Film as Art", back: "Creative expression through forms like cinematography, editing, script, angle shot, acting." },
    { front: "Film as Ideology", back: "Conveys beliefs and values." },
    { front: "Film as Dream Machine", back: "Creates immersive, fantastical experiences." },
    { front: "Studio System Big 4 (PSLL)", back: "Premiere Production, Sampaguita, LVN Picture, Lebran." },
    { front: "Eric De Guia (Kidlat Tahimik)", back: "Father of Independent filmmakers; Perfumed Nightmare (Mababangong Bangungot); Style: Documentary or Narrative." },
    { front: "Lav Diaz", back: "Hele sa Hiwagang Hapis (John Lloyd Cruz and Piolo Pascual)." },
    { front: "Brillante Mendoza", back: "Kinatay (Coco Martin)." },
    { front: "Lino Brocka", back: "Maynila sa Kuko ng Liwanag (Manila in the Claws of Night); Actors: Bembol Roco and Hilda Koronel." },
    { front: "Ismael Bernal", back: "Himala; Actor: Nora Aunor." },
    { front: "Mike De Leon", back: "Important independent filmmaker." },
    { front: "Film Categories", back: "Narrative, Animation, Experimental, Documentary (subjective and persuades audience)." },
    { front: "Experimental Film: Abbas Kiarostami", back: "Lumiere and Company (1995); Dinner for One." },
    { front: "3 Components of Film Industry", back: "Production, Distribution, Exhibition." },
    { front: "5 Phases of Filmmaking", back: "Development, Pre-production, Production, Post-production, Distribution." },
    { front: "Pre-Production", back: "Process of breaking down the script and preparing all elements for production." },
    { front: "Script in Pre-Production", back: "Number of scenes, number each paper, revision each color." },
    { front: "Lining the Script", back: "Measure of the length ⅛ or full page 2 ⅜." },
    { front: "Breakdown Sheet", back: "Used in pre-production for scheduling." },
    { front: "Required Film Crew", back: "Director, Assistant Director, Scriptwriter/s, Continuity Supervisor, Director of Photography, Assistant Camera, Storyboard Artist, Production Manager, Production Designer, Editor, BTS/Still Photographer." },
    { front: "Film Departments", back: "Producers, Production, Camera, Grip, Electric, Art, Prop, Hair and Makeup, Wardrobe, Audio, Stunts/SFX, Transportation, Post Production." },
    { front: "Types of Producers", back: "Executive Producer, Line Producer, Associate Producer." },
    { front: "Producer", back: "Responsible for finding script, attaching director/actors, securing financing, coordinating cast/crew, supervising production/post-production, assisting sales/distribution; in charge of business components." },
    { front: "Executive Producer", back: "Oversees entire production; typically the financier; arranged financing." },
    { front: "Line Producer", back: "Responsible for daily operations, expenditures; works with UPM/directors on budget/schedule; liaison between team and producers." },
    { front: "Associate Producer", back: "Assists line producer; liaison with labs/technical personnel." },
    { front: "Production Department Types", back: "Director, Assistant Director (1st/2nd AD), Casting Director, Production Manager/UPM, Production Coordinator, Production Assistants, Script Supervisor, Location Manager/Scout, Craft Services, Stand-in, Still Photographer, Storyboard Artist." },
    { front: "Director", back: "Translates script to screen; involved in all aspects from casting to editing." },
    { front: "Assistant Director (1st AD)", back: "Creates shooting schedule, coordinates departments, ensures on schedule, solves logistical problems, directs extras." },
    { front: "2nd Assistant Director", back: "Assists 1st AD, signs actors in/out, completes paperwork, manages PAs." },
    { front: "Casting Director", back: "Finds, auditions, casts actors/extras with approval." },
    { front: "Production Manager (UPM)", back: "Manages daily business, prepares budget/schedule, secures permissions, ensures on schedule/budget." },
    { front: "Production Coordinator", back: "Books personnel/equipment, ensures materials in place." },
    { front: "Production Assistants", back: "Runners/general assistants; errands, coffee, transporting actors." },
    { front: "Script Supervisor", back: "Ensures continuity; logs dialog, takes, actor movements, props." },
    { front: "Location Manager", back: "Coordinates location use, logistics, permits, facilities." },
    { front: "Location Scout", back: "Finds locations, photographs/videos them." },
    { front: "Craft Services", back: "Provides snacks/beverages on set." },
    { front: "Stand-in", back: "Resembles actor for lighting setup to avoid fatiguing actor." },
    { front: "Still Photographer", back: "Takes BTS photos for marketing." },
    { front: "Storyboard Artist", back: "Maps ideas into rough drawings (storyboards)." },
    { front: "Camera Department Types", back: "Director of Photography (DOP), Camera Operator, Assistant Camera (1st/2nd AC), Media Manager." },
    { front: "Director of Photography (DOP)", back: "Responsible for photographic look; translates scenes into blocking/lighting/angles; coordinates with operator/gaffer/key grip." },
    { front: "Camera Operator", back: "Operates camera during takes; instructs boom operator." },
    { front: "Assistant Camera (1st AC)", back: "Sets up/maintains camera; pulls focus; keeps shots in focus." },
    { front: "2nd AC", back: "Loads film, threads camera, marks shots with clapboard, maintains logs." },
    { front: "Media Manager", back: "Downloads/backups/organizes footage." },
    { front: "Grip Department", back: "Key Grip, Best Boy Grip, Dolly Grip, Grips." },
    { front: "Key Grip", back: "Head of grips; supervises setup/teardown of screens/lighting/camera support; answers to DOP." },
    { front: "Best Boy Grip", back: "Assistant to key grip; prepares/issues equipment." },
    { front: "Dolly Grip", back: "Sets up/operates camera dolly/track." },
    { front: "Grips", back: "Move/setup/tear down equipment; riggers on set." },
    { front: "Electric Department (BEGG)", back: "Gaffer, Best Boy Electric, Electrician, Generator Operator." },
    { front: "Gaffer", back: "Chief lighting technician; designs/rigs lighting per DOP; experts at lighting." },
    { front: "Best Boy Electric", back: "Assistant to gaffer; maintains equipment." },
    { front: "Electrician", back: "Rigs/wires/plugs cables; answers to best boy/gaffer." },
    { front: "Generator Operator", back: "Transports/maintains/operates generator." },
    { front: "Art Department Types", back: "Production Designer, Art Director, Assistant Art Director, Set Designer, Set Decorator, Buyer, Lead Man, Set Dresser, Key Scenic, Construction Coordinator, Head Carpenter, Greensman." },
    { front: "Production Designer", back: "Designs overall look of sets/props/costumes; works with director/DOP." },
    { front: "Art Director", back: "Supervises art crew; implements production design." },
    { front: "Assistant Art Director", back: "Daily duties like measuring spaces." },
    { front: "Set Designer", back: "Drafts blueprints of sets." },
    { front: "Set Decorator", back: "Coordinates furnishings not touched by actors." },
    { front: "Buyer (Art)", back: "Finds/buys/rents set-dressing elements." },
    { front: "Lead Man", back: "Foreman of set decorating crew." },
    { front: "Set Dresser", back: "Dresses/alters/maintains set dressing." },
    { front: "Key Scenic", back: "Handles set surfaces; oversees painters." },
    { front: "Construction Coordinator", back: "Oversees set construction; orders materials." },
    { front: "Head Carpenter", back: "Foreman of carpenters." },
    { front: "Greensman", back: "Sets/dresses plants/foliage." },
    { front: "Prop Department", back: "Property Master, Props Builder, Armorer." },
    { front: "Property Master", back: "Identifies/acquires/maintains props handled by actors." },
    { front: "Props Builder", back: "Designs/builds original props." },
    { front: "Armorer", back: "Handles firearms/weaponry with licenses." },
    { front: "Hair and Makeup Department", back: "Hairstylist, Makeup Artist." },
    { front: "Hairstylist", back: "Creates/maintains actors' hairstyles." },
    { front: "Makeup Artist", back: "Maintains cosmetic look; from natural to SFX." },
    { front: "Wardrobe Department", back: "Costume Designer, Wardrobe Supervisor, Costume Standby, Art Finisher, Buyer." },
    { front: "Costume Designer", back: "Designs/oversees costumes per director's vision." },
    { front: "Wardrobe Supervisor", back: "Maintains costumes; ensures continuity with photos." },
    { front: "Costume Standby", back: "On set; dresses actors, maintains look." },
    { front: "Art Finisher", back: "Alters wardrobe (worn/torn)." },
    { front: "Buyer (Wardrobe)", back: "Locates/purchases fabric/material." },
    { front: "Audio Department", back: "Production Sound Mixer, Boom Operator." },
    { front: "Production Sound Mixer", back: "Sets/monitors/records audio; notifies of problems." },
    { front: "Boom Operator", back: "Places mic optimally without shadows/frame breach." },
    { front: "Stunts/SFX Department", back: "Special Effects, Stunt Coordinator, Stunt People, Pyrotechnicians." },
    { front: "Special Effects (SFX)", back: "Mechanical/physical effects on set (breaking glass, weather)." },
    { front: "Stunt Coordinator", back: "Creates/rigs/executes stunts safely." },
    { front: "Stunt People", back: "Replace actors in dangerous actions." },
    { front: "Pyrotechnicians", back: "Licensed for explosives (gunshots, sparks)." },
    { front: "Transportation Department", back: "Transportation Captain, Drivers." },
    { front: "Transportation Captain", back: "Gets cast/crew to location; vehicle movement/parking." },
    { front: "Drivers", back: "Transport talent/key crew." },
    { front: "Post Production Roles", back: "Composer, Editor, Sound Designer, Foley Artist, Animator/Compositor." },
    { front: "Composer", back: "Writes score; works with director; last to work." },
    { front: "Editor", back: "Assembles footage into linear story; provides objective view." },
    { front: "Sound Designer", back: "Edits soundtrack; records ADR/Foley, mixes final track." },
    { front: "Foley Artist", back: "Recreates everyday sounds (footsteps, doors)." },
    { front: "Animator/Compositor", back: "Creates/supplements footage with 2D/3D; involved early." },
    { front: "Adventure Genre", back: "Larger-than-life heroes; male hero rescues female; ritual/mythology; rootless protagonist; superhuman antagonist; humor; plot-driven." },
    { front: "Sci-Fi Genre", back: "Innocent bystander victimized; central character may/may not overcome; antagonist scientist/product; hopeful outcome; plot-intensive threat to natural order." },
    { front: "Horror Genre", back: "Victim central character; antagonist from aberration; aggression/sexuality; tech unleashes antagonist; fears past/future; religion intermediary; children powerful; location significant; supernatural role." },
    { front: "Comedy Genre", back: "High-concept premise challenging morality; humor from character; tragedy + time = funny; pain + truth = funny; familiar + unexpected." },
    { front: "Thriller Genre", back: "Strong goal protagonist; villain heart; web of danger; clever title; thin good/evil line; crime-focused; unpredictable; raise stakes." },
    { front: "Fantasy Genre", back: "Magical/supernatural elements; fantastical environments; clear rules." },
    { front: "Drama Musical Genre", back: "Emotionally realistic; relatable protagonist; high stakes; songs forward narrative." },
    { front: "Romance Musical Genre", back: "Revolves around love; deep/true love; lovers apart for conflict; songs reveal character/story." },
    { front: "Mise-en-Scene", back: "Details added for visual info; essence of filmmaking; montage creates meaning. Types: Naturalist (realistic), Theatrical (exaggerated)." },
    { front: "Mise-en-Scene Components", back: "Costume and makeup, set design (setting/location/constructed), acting/performance, lighting, highlights." },
    { front: "Lighting", back: "Creates composition, articulates texture, generates depth, creates feelings." },
    { front: "Highlights", back: "Patch of brightness; cues texture; smooth surface." },
    { front: "Shadows", back: "Attached (unilluminated part), Cast." },
    { front: "Quality of Light", back: "Hard (defined shadows, crisp; scary), Soft (diffused, flattering; warmth)." },
    { front: "Lighting Directions", back: "Top (lines), Back (silhouette), Side, Front (flattens), Under (below), Contour (frontal), Edge/Rim (narrow line), Kicker (side backlight), Eye light." },
    { front: "Light Source/Trio System (45 Degree)", back: "Key (primary, diagonal), Fill (eliminates shadows, opposite), Back (halo, outline)." },
    { front: "Quantity of Light", back: "Over source." },
    { front: "Contrast", back: "High (very light/dark), Low (even)." },
    { front: "High Key Lighting", back: "Low contrast (comedy, adventure, drama)." },
    { front: "Low Key Lighting", back: "High contrast, chiaroscuro (horror)." },
    { front: "Color", back: "Visible (ROYGBIV), Invisible, Energy (electromagnetic; red longest, violet shortest)." },
    { front: "Color Wheel", back: "Primary (Red, Blue, Yellow), Analogous (violet, red-violet, red), Additive (RGB), Subtractive (Magenta, Yellow, Cyan)." },
    { front: "Hue", back: "Color spectrum; Saturation (intensity; fully saturated pure, desaturated gray)." },
    { front: "Brightness", back: "Tone; Shade (dark), Tint (white)." },
    { front: "Temperature", back: "Lowest 3200, highest 5600." },
    { front: "White Balance", back: "Tungsten (3200 artificial), Daylight (5600 natural)." },
    { front: "Frame", back: "Active recordable image area; Width." },
    { front: "Aspect Ratio", back: "L:W; 4:3 SD, 16:9 HD." },
    { front: "High Definition Formats", back: "720p, 1080p (film-like), 1080i (video-like)." },
    { front: "Shot", back: "Smallest unit of visual info captured at one time." },
    { front: "Scene and Sequence", back: "Overlap." },
    { front: "Film Language: Shot Types", back: "Close Up (Extreme CU), Medium Shot (MCU, MLS), Long Shot (Extreme LS)." },
    { front: "Medium Shot", back: "Waist shot; human figure prominent; subject movement; who and generic detail." },
    { front: "Medium Close Up (MCU)", back: "Two button; facial clear; focus on face/action." },
    { front: "Medium Long Shot (MLS)", back: "Below/above knee; cowboy; facial visible." },
    { front: "Close Up (CU)", back: "Headshot; intimate; health/hair/makeup visible; focus eyes/mouth; who." },
    { front: "Big Close Up (BCU)", back: "Face occupies; detail of face; who and feels." },
    { front: "Extreme Close Up (ECU)", back: "Pure detail; lacking reference; documentary." },
    { front: "Long Shot", back: "Full body; large figure/environment; not establishing; where/when/who." },
    { front: "Very Long Shot (VLS)", back: "Environment important; establishing; when/where/little who." },
    { front: "Extreme Long Shot (ELS)", back: "Very wide; ext; large field; drone." },
    { front: "Tilt Shot (Vertical)", back: "Zoom In/Out." },
    { front: "Vertigo Effect", back: "Zoom in = track out; Zoom out = track in." },
    { front: "Pan Shot (Horizontal)", back: "Dolly, Track in/out, Camera." },
    { front: "Two Shot", back: "Two subjects; profile (side), over the shoulder (OTS)." },
    { front: "Objective Shot", back: "Not looking." },
    { front: "Subjective Shot", back: "Looking." },
    { front: "Camera Movements", back: "Tilt (up/down), Aerial (helicopter/bird's eye), Crane (mounted height), Tracking (rolled along)." },
    { front: "Other Views", back: "Bird's View, Worm's View, High, Low, Eye Level, POV shot, Hand Held Shot." }
];



// Quiz questions: Multiple choice format
const quizQuestions = [
    { question: "What does TECSAID stand for in aspects of film?", options: ["Technology, Entertainment, Commodity, Social practice, Art, Ideology, Dream Machine", "Tech, Edit, Cut, Sound, Act, Image, Direct"], answer: 0 },
    { question: "Who is the father of independent filmmakers?", options: ["Eric De Guia (Kidlat Tahimik)", "Lav Diaz"], answer: 0 },
    { question: "What film is associated with Lino Brocka?", options: ["Maynila sa Kuko ng Liwanag", "Himala"], answer: 0 },
    { question: "What are the 3 components of the film industry?", options: ["Production, Distribution, Exhibition", "Script, Shoot, Edit"], answer: 0 },
    { question: "What is the role of the Director of Photography?", options: ["Responsible for photographic look", "Handles props"], answer: 0 },
    { question: "What is Mise-en-Scene?", options: ["Expressive totality in a film image", "Sound editing"], answer: 0 },
    { question: "What is Hard Lighting?", options: ["Defined shadows, scary", "Diffused, flattering"], answer: 0 },
    { question: "What is Key Light?", options: ["Primary source, diagonal", "Eliminates shadows"], answer: 0 },
    { question: "What is Aspect Ratio for HD?", options: ["16:9", "4:3"], answer: 0 },
    { question: "What is a Close Up shot?", options: ["Headshot, intimate", "Full body"], answer: 0 },
    { question: "Who is responsible for continuity in scenes?", options: ["Script Supervisor", "Gaffer"], answer: 0 },
    { question: "What genre focuses on larger-than-life heroes?", options: ["Adventure", "Horror"], answer: 0 },
    { question: "What is the role of a Gaffer?", options: ["Chief lighting technician", "Sound mixer"], answer: 0 },
    { question: "What is Low Key Lighting used for?", options: ["Horror, high contrast", "Comedy, low contrast"], answer: 0 },
    { question: "What is White Balance for artificial light?", options: ["Tungsten (3200)", "Daylight (5600)"], answer: 0 },
    { question: "What is a Stunt Coordinator's job?", options: ["Create/rig stunts safely", "Design costumes"], answer: 0 },
    { question: "Who writes the film score?", options: ["Composer", "Editor"], answer: 0 },
    { question: "What is Foley Artist?", options: ["Recreates everyday sounds", "Lights the set"], answer: 0 },
    { question: "What is Vertigo Effect?", options: ["Zoom in/track out", "Pan horizontal"], answer: 0 },
    { question: "What department handles firearms?", options: ["Prop (Armorer)", "Wardrobe"], answer: 0 },
    { question: "What is the 5th phase of filmmaking?", options: ["Distribution", "Development"], answer: 0 },
    { question: "Who is Brillante Mendoza associated with?", options: ["Kinatay", "Himala"], answer: 0 },
    { question: "What is Production Designer responsible for?", options: ["Overall look of world", "Audio recording"], answer: 0 },
    { question: "What is Boom Operator's role?", options: ["Places mic optimally", "Operates camera"], answer: 0 },
    { question: "What genre has magical elements?", options: ["Fantasy", "Thriller"], answer: 0 },
    { question: "What is High Key Lighting?", options: ["Low contrast, comedy", "High contrast, horror"], answer: 0 },
    { question: "What is Extreme Long Shot?", options: ["Very wide, drone", "Headshot"], answer: 0 },
    { question: "Who oversees daily operations in production?", options: ["Line Producer", "Executive Producer"], answer: 0 },
    { question: "What is Craft Services?", options: ["Provides snacks on set", "Designs sets"], answer: 0 },
    { question: "What is the Color Wheel Primary colors?", options: ["Red, Blue, Yellow", "Magenta, Yellow, Cyan"], answer: 0 },
    
    { question: "The Key Grip supervises:", options: ["All grip equipment and camera support", "Electrical cables", "Costume continuity"], answer: 0 },
    { question: "Who loads film magazines and marks shots with the clapboard?", options: ["2nd Assistant Camera (2nd AC)", "Camera Operator", "Media Manager"], answer: 0 },
    { question: "The Set Decorator is responsible for:", options: ["Furnishings and set dressing not handled by actors", "Building physical sets"], answer: 0 },
    { question: "Which department handles plants, trees, and foliage (real or fake)?", options: ["Greensman", "Key Scenic", "Construction Coordinator"], answer: 0 },
    { question: "The Property Master controls props that are:", options: ["Handled by actors", "Part of the set background only"], answer: 0 },
    { question: "Who creates and maintains actors' hairstyles on set?", options: ["Hairstylist", "Makeup Artist", "Costume Designer"], answer: 0 },
    { question: "The Wardrobe Supervisor ensures:", options: ["Costume continuity by taking photos between scenes", "Lighting continuity"], answer: 0 },
    { question: "Production Sound Mixer is responsible for:", options: ["Recording clean audio on set and alerting to issues", "Post-production sound design"], answer: 0 },
    { question: "Pyrotechnicians are licensed experts in:", options: ["Explosions, gunshots, sparks", "Camera rigging"], answer: 0 },
    { question: "Who writes the score and is usually the last person to work on the film?", options: ["Composer", "Editor", "Sound Designer"], answer: 0 },
    { question: "The Editor assembles footage to create:", options: ["A linear, sensible story with good pacing", "The lighting plan"], answer: 0 },
    { question: "In Horror genre, the central character is usually a:", options: ["Victim rather than hero", "Superhuman protagonist"], answer: 0 },
    { question: "Sci-Fi often features an antagonist who is a:", options: ["Scientist or product of science/technology", "Supernatural entity"], answer: 0 },
    { question: "Soft lighting creates:", options: ["Diffused illumination, warmth, flattering to faces", "Crisp shadows and danger feel"], answer: 0 },
    { question: "Back light in three-point system creates:", options: ["Halo/rim around subject to separate from background", "Flat face with no shadows"], answer: 0 },
    { question: "A Medium Long Shot (MLS) is also called:", options: ["Cowboy shot (cuts below knees)", "Extreme close-up"], answer: 0 },
    { question: "Tilt shot moves the camera:", options: ["Up and down on a fixed axis", "Left and right"], answer: 0 },
    { question: "Over-the-shoulder (OTS) is a type of:", options: ["Two shot", "Extreme long shot"], answer: 0 },
    { question: "POV shot means:", options: ["Point of View – subjective shot from character's perspective", "Objective wide shot"], answer: 0 },
    { question: "Hand Held Shot typically conveys:", options: ["Tension, realism, urgency", "Static calm"], answer: 0 }

];


// Carousel logic
let currentIndex = 0;
const carousel = document.getElementById('carousel');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const indicatorsContainer = document.getElementById('indicators');

function createFlashcards() {
    flashcardsData.forEach((data, index) => {
        const card = document.createElement('div');
        card.classList.add('flashcard');
        if (index === 0) card.classList.add('active');

        card.innerHTML = `
            <div class="flashcard-inner">
                <div class="flashcard-front">${data.front}</div>
                <div class="flashcard-back">${data.back}</div>
            </div>
        `;

        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });

        carousel.appendChild(card);
    });
}

function createIndicators() {
    flashcardsData.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('indicator');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(dot);
    });
}

function updateCarousel() {
    const cards = document.querySelectorAll('.flashcard');
    const dots = document.querySelectorAll('.indicator');

    cards.forEach((card, i) => {
        card.classList.remove('active');
        if (i === currentIndex) {
            card.classList.add('active');
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === currentIndex) dot.classList.add('active');
    });

    // Optional: reset flip when changing card
    cards.forEach(card => card.classList.remove('flipped'));
}

function goToSlide(index) {
    currentIndex = (index + flashcardsData.length) % flashcardsData.length;
    updateCarousel();
}

function nextSlide() {
    goToSlide(currentIndex + 1);
}

function prevSlide() {
    goToSlide(currentIndex - 1);
}

// Initialize
createFlashcards();
createIndicators();
updateCarousel();

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Optional: keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

// Quiz code remains the same
const quizForm = document.getElementById('quiz-form');
quizQuestions.forEach((q, index) => {
    const questionDiv = document.createElement('div');
    questionDiv.classList.add('question');
    questionDiv.innerHTML = `<p>${index + 1}. ${q.question}</p>`;
    q.options.forEach((option, optIndex) => {
        questionDiv.innerHTML += `
            <label>
                <input type="radio" name="q${index}" value="${optIndex}">
                ${option}
            </label><br>
        `;
    });
    quizForm.appendChild(questionDiv);
});

document.getElementById('submit-quiz').addEventListener('click', () => {
    let score = 0;
    quizQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && parseInt(selected.value) === q.answer) {
            score++;
        }
    });
    document.getElementById('result').innerText = `You scored ${score} out of ${quizQuestions.length}!`;
});
