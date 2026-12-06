/* The GE question bank: every student gets these questions.
   It is a .js file (not .json) so it also works when index.html is opened directly.
   One question looks like this (the same as question-banks/template.json):
   { "subject", "topic", "questionType", "question",
     "choices": { "A", "B", "C", "D" }, "correctAnswer", "explanation", "source" } */
const GE_QUESTIONS = [
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Introduction to Art",
    "questionType": "knowledge",
    "question": "The word \"humanities\" comes from \"humanus.\" What does \"humanus\" mean?",
    "choices": {
      "A": "To take care",
      "B": "To join or put together",
      "C": "To carve",
      "D": "Human, cultured, refined"
    },
    "correctAnswer": "D",
    "explanation": "The reviewer says humanities comes from \"humanus,\" meaning human, cultured and refined. \"To join\" is the root of art, \"to carve\" is sculpere, and \"to take care\" is curare.",
    "source": "Chapter 1: Humanities"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Art as Viewed by Philosophy",
    "questionType": "knowledge",
    "question": "Which philosopher saw art as a \"copy of a copy\" and thought it was dangerous because it stirs emotions?",
    "choices": {
      "A": "Aristotle",
      "B": "Immanuel Kant",
      "C": "Plato",
      "D": "Martin Heidegger"
    },
    "correctAnswer": "C",
    "explanation": "Plato saw art as imitation (a copy of a copy) and as dangerous because it can stir emotions.",
    "source": "Chapter 1: Art as Viewed by Philosophy"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Art Forms",
    "questionType": "knowledge",
    "question": "Which art form is described as the most functional of all art forms?",
    "choices": {
      "A": "Architecture",
      "B": "Sculpture",
      "C": "Theatre",
      "D": "Painting"
    },
    "correctAnswer": "A",
    "explanation": "The reviewer lists architecture as the most functional art form, since it designs buildings and infrastructure.",
    "source": "Chapter 1: Art Forms"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Pre-Colonial Art",
    "questionType": "knowledge",
    "question": "What does the Manunggul Burial Jar represent?",
    "choices": {
      "A": "A fear figure used for protection",
      "B": "The social status of the person who wore it",
      "C": "A guardian of the rice harvest",
      "D": "The soul of the dead person on its journey to the afterlife"
    },
    "correctAnswer": "D",
    "explanation": "The Manunggul Jar from Palawan represents the soul of the dead person traveling to the afterlife. Social status refers to the Bongol necklace, the rice guardian is the Bulol, and the fear figure is the Bihang.",
    "source": "Chapter 2: Manunggul Burial Jar"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Elements of Art",
    "questionType": "knowledge",
    "question": "Which property of color refers to how light or dark a color is?",
    "choices": {
      "A": "Value",
      "B": "Texture",
      "C": "Intensity",
      "D": "Hue"
    },
    "correctAnswer": "A",
    "explanation": "Value is the lightness or darkness of a color. Hue is the color name and intensity is its brightness.",
    "source": "Chapter 3: Elements of Art – Color"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "2D Art",
    "questionType": "knowledge",
    "question": "Which shading technique uses a series of thin parallel lines that run in the same direction?",
    "choices": {
      "A": "Cross-hatching",
      "B": "Blending",
      "C": "Hatching",
      "D": "Stippling"
    },
    "correctAnswer": "C",
    "explanation": "Hatching uses thin parallel lines in one direction. Cross-hatching adds a second crossing set, stippling uses dots, and blending smooths tone with a finger or paper stump.",
    "source": "Chapters 6–7: Shading Techniques"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "2D Art",
    "questionType": "knowledge",
    "question": "Which painting medium uses pigment mixed with an egg yolk binder?",
    "choices": {
      "A": "Acrylic",
      "B": "Tempera",
      "C": "Gouache",
      "D": "Fresco"
    },
    "correctAnswer": "B",
    "explanation": "Tempera is pigment with an egg yolk binder and needs a rigid support like wood.",
    "source": "Chapters 6–7: Different Media used for Paintings"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "2D Art",
    "questionType": "knowledge",
    "question": "In which printmaking technique are lines cut into a metal plate so the depressions print the image?",
    "choices": {
      "A": "Intaglio",
      "B": "Surface printing",
      "C": "Relief printing",
      "D": "Collage"
    },
    "correctAnswer": "A",
    "explanation": "Intaglio is the opposite of relief: lines are incised into a metal plate, and the depressions print the image.",
    "source": "Chapters 6–7: Techniques for Printmaking"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Pre-Colonial Art",
    "questionType": "knowledge",
    "question": "In Mountain Province art, the Bulol (rice guardian) is an example of which type?",
    "choices": {
      "A": "Non-representational",
      "B": "Kinetic",
      "C": "Protective",
      "D": "Ritualistic"
    },
    "correctAnswer": "D",
    "explanation": "The reviewer lists two types: ritualistic (Bulol, the rice guardian) and protective (Bihang, the fear figure).",
    "source": "Chapter 2: Mountain Province Art"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Arts in Today's Society",
    "questionType": "knowledge",
    "question": "What is transcreation?",
    "choices": {
      "A": "Adapting art or a message across cultures while keeping its meaning",
      "B": "Mixing different art forms to create a new one",
      "C": "Creating art spontaneously without preparation",
      "D": "Borrowing existing images and giving them a new meaning"
    },
    "correctAnswer": "A",
    "explanation": "Transcreation is translation plus recreation: the form changes for a new culture but the message stays the same. The other choices describe appropriation, hybrid art and improvisation.",
    "source": "Chapter 8: Transcreation"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Elements of Art",
    "questionType": "situational",
    "question": "Mika paints distant mountains faded and blurry, as if covered by mist, so they look far away. Which method of creating space is she using?",
    "choices": {
      "A": "Linear perspective",
      "B": "Size variation",
      "C": "Overlapping",
      "D": "Aerial perspective"
    },
    "correctAnswer": "D",
    "explanation": "Aerial perspective simulates distance through haze, mist or atmosphere. Linear perspective uses converging lines instead.",
    "source": "Chapter 3: Methods of Creating Space"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Elements of Art",
    "questionType": "situational",
    "question": "An artist wants a landscape that makes viewers feel calm and at rest. Which type of line should dominate the work?",
    "choices": {
      "A": "Vertical lines",
      "B": "Zigzag lines",
      "C": "Diagonal lines",
      "D": "Horizontal lines"
    },
    "correctAnswer": "D",
    "explanation": "Horizontal lines express calmness, serenity and rest. Zigzag lines suggest tension and chaos, and diagonal lines suggest action.",
    "source": "Chapter 3: Elements of Art – Line"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "3D Art",
    "questionType": "situational",
    "question": "For a school project, Paolo carves a figure by cutting away pieces from a block of wood. Which sculpting process is he using?",
    "choices": {
      "A": "Additive process",
      "B": "Assembling",
      "C": "Subtractive process",
      "D": "Process of substitution (casting)"
    },
    "correctAnswer": "C",
    "explanation": "The subtractive process removes or cuts away material to form the figure. The additive process builds a figure by putting material together.",
    "source": "Chapters 6–7: The Process of Creating Sculpture"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Arts in Today's Society",
    "questionType": "situational",
    "question": "A Filipino snack brand entering Japan changes its ad's visuals and language to suit Japanese culture but keeps the same message. What is the brand doing?",
    "choices": {
      "A": "Photorealism",
      "B": "Improvisation",
      "C": "Transcreation",
      "D": "Appropriation"
    },
    "correctAnswer": "C",
    "explanation": "Transcreation adapts a message across cultures while keeping its meaning, as in global branding and advertising.",
    "source": "Chapter 8: Transcreation"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Arts in Today's Society",
    "questionType": "situational",
    "question": "During a play, an actor forgets his line and makes up new dialogue on the spot so the scene continues. Which concept does this show?",
    "choices": {
      "A": "Improvisation",
      "B": "Curation",
      "C": "Appropriation",
      "D": "Transcreation"
    },
    "correctAnswer": "A",
    "explanation": "Improvisation is creating spontaneously without preparation, showing adaptability and creativity under pressure.",
    "source": "Chapter 8: Improvisation"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Artist and Medium",
    "questionType": "situational",
    "question": "A museum staff member selects, arranges and manages artworks for a heritage exhibit. What process is this?",
    "choices": {
      "A": "Medium",
      "B": "Soul-making",
      "C": "Curation",
      "D": "Technique"
    },
    "correctAnswer": "C",
    "explanation": "Curation is managing and putting together an exhibit for a historical or artistic collection. It comes from the Latin \"curare,\" to take care.",
    "source": "Chapter 5: Art Production – Curation"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Elements of Art",
    "questionType": "situational",
    "question": "A painter uses only different shades of blue for an entire artwork. Which color harmony is this?",
    "choices": {
      "A": "Intensity",
      "B": "Complementary",
      "C": "Monochromatic",
      "D": "Analogous"
    },
    "correctAnswer": "C",
    "explanation": "Monochromatic harmony uses one color. Complementary uses opposite colors and analogous uses neighboring colors on the color wheel.",
    "source": "Chapter 3: Color Harmony"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Arts in Today's Society",
    "questionType": "situational",
    "question": "An artist fills a whole gallery room with an artwork that visitors walk through and touch, designed only for that space. What kind of art is this?",
    "choices": {
      "A": "Installation art",
      "B": "Photorealism",
      "C": "Applied arts",
      "D": "Relief sculpture"
    },
    "correctAnswer": "A",
    "explanation": "Installation art is large-scale, immersive, interactive and site-specific.",
    "source": "Chapter 8: Installation Art"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "2D Art",
    "questionType": "situational",
    "question": "A class will paint a mural on a wall made of mixed materials and needs paint that dries fast and works on almost any surface. Which medium fits best?",
    "choices": {
      "A": "Fresco",
      "B": "Acrylic",
      "C": "Watercolor",
      "D": "Tempera"
    },
    "correctAnswer": "B",
    "explanation": "Acrylic is quick-drying, versatile and usable on any surface. Fresco needs wet plaster, tempera needs a rigid support, and watercolor goes on paper.",
    "source": "Chapters 6–7: Different Media used for Paintings"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "2D Art",
    "questionType": "situational",
    "question": "Ana is drawing a night scene with charcoal and wants dark, velvety tones. Which kind of charcoal should she use?",
    "choices": {
      "A": "Hard pastel",
      "B": "Soft charcoal",
      "C": "Hard charcoal",
      "D": "Ink"
    },
    "correctAnswer": "B",
    "explanation": "Soft charcoal gives dark, velvety tones, while hard charcoal gives light, gray tones.",
    "source": "Chapters 6–7: Charcoal tones"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Art as Viewed by Philosophy",
    "questionType": "analysis",
    "question": "A critic praises a building because its parts are orderly, symmetrical and clearly defined. Whose idea of beauty does this match best?",
    "choices": {
      "A": "Plato",
      "B": "Aristotle",
      "C": "Immanuel Kant",
      "D": "James Hillman"
    },
    "correctAnswer": "B",
    "explanation": "Aristotle defined beauty as order, symmetry and definiteness. Kant said beauty depends on human perception.",
    "source": "Chapter 1: Art as Viewed by Philosophy"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Subject and Content",
    "questionType": "analysis",
    "question": "A painting shows a woman whose neck and arms are stretched unusually long to make her look thin. Which form of abstraction is used?",
    "choices": {
      "A": "Cubism",
      "B": "Symbolism",
      "C": "Mangling",
      "D": "Elongation"
    },
    "correctAnswer": "D",
    "explanation": "Elongation stretches the subject vertically, or lengthens some parts, to give an impression of thinness.",
    "source": "Chapter 4: Forms of Abstraction"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Subject and Content",
    "questionType": "analysis",
    "question": "An artwork shows only colored shapes and lines, with no recognizable object, story or symbol. How should it be classified?",
    "choices": {
      "A": "Representational (objective) art",
      "B": "Non-representational (non-objective) art",
      "C": "Realism",
      "D": "Naturalism"
    },
    "correctAnswer": "B",
    "explanation": "Non-representational art does not present descriptions, stories or identifiable objects, like Kandinsky's Composition 8.",
    "source": "Chapter 4: Subject"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Elements and Principles",
    "questionType": "analysis",
    "question": "To understand a painting, a student researches the artist's personality, beliefs and values. Which part of the artwork is she studying?",
    "choices": {
      "A": "Factual content",
      "B": "Secondary features of form",
      "C": "Primary context",
      "D": "Secondary context"
    },
    "correctAnswer": "C",
    "explanation": "Primary context is the artist's own characteristics. Secondary context is the setting or historical period.",
    "source": "Chapter 3: Three Key Elements of Art – Context"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Elements and Principles",
    "questionType": "analysis",
    "question": "A viewer explains how a painting made her feel lonely and reflective. Which level of content is she describing?",
    "choices": {
      "A": "Primary context",
      "B": "Subjective level",
      "C": "Factual level",
      "D": "Conventional level"
    },
    "correctAnswer": "B",
    "explanation": "The subjective level looks at the effect of the artwork's form and content on its viewers.",
    "source": "Chapter 3: Three Key Elements of Art – Content"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Arts in Today's Society",
    "questionType": "analysis",
    "question": "In a performance, music and dance are presented side by side, but each keeps its own identity. Which of Levinson's categories fits?",
    "choices": {
      "A": "Appropriation",
      "B": "Transformation",
      "C": "Synthesis",
      "D": "Juxtaposition"
    },
    "correctAnswer": "D",
    "explanation": "In juxtaposition, art forms are side by side but still separate. In synthesis they combine and lose their identity.",
    "source": "Chapter 8: Levinson's Categories"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Principles of Design",
    "questionType": "analysis",
    "question": "A painting has one large tree on the left and several small birds on the right, yet it still looks balanced. What type of balance is this?",
    "choices": {
      "A": "Asymmetrical balance",
      "B": "Symmetrical balance",
      "C": "Radial balance",
      "D": "Emphasis"
    },
    "correctAnswer": "A",
    "explanation": "Asymmetrical balance has different sides that still look balanced. Symmetrical balance has similar sides.",
    "source": "Chapter 4: Principles of Design – Balance"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Arts in Today's Society",
    "questionType": "analysis",
    "question": "An artist copies a famous painting but adds modern brand logos to criticize consumerism. Which concept best describes this?",
    "choices": {
      "A": "Transcreation",
      "B": "Appropriation",
      "C": "Photorealism",
      "D": "Improvisation"
    },
    "correctAnswer": "B",
    "explanation": "Appropriation borrows existing art and gives it new meaning or commentary. Transcreation keeps the original meaning.",
    "source": "Chapter 8: Appropriation"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "Pre-Colonial Art",
    "questionType": "analysis",
    "question": "A designer making a Kalinga-inspired textile wants one color to stand for bravery. Which color should she use?",
    "choices": {
      "A": "Red",
      "B": "Yellow",
      "C": "Indigo",
      "D": "Black"
    },
    "correctAnswer": "A",
    "explanation": "Among the symbolic colors, red means bravery. Black is earth, indigo is sky, and yellow is mountains, wealth and fertility.",
    "source": "Chapter 2: Textile Weaving – Symbolic colors"
  },
  {
    "subject": "GNED 01 - Art Appreciation",
    "topic": "3D Art",
    "questionType": "analysis",
    "question": "A sculptor wants figures that project almost halfway from the background so they create strong shadows. Which kind of sculpture fits?",
    "choices": {
      "A": "Freestanding sculpture",
      "B": "High relief",
      "C": "Kinetic sculpture",
      "D": "Low (bas) relief"
    },
    "correctAnswer": "B",
    "explanation": "In high relief, almost half of the figure projects from the background, creating more shadows. Low relief is only slightly raised.",
    "source": "Chapters 6–7: Kinds of Sculpture"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Introduction to Philosophy",
    "questionType": "knowledge",
    "question": "According to the reviewer, who first coined the term \"philosophy\"?",
    "choices": {
      "A": "Saint Augustine",
      "B": "Lawrence Kohlberg",
      "C": "Pythagoras",
      "D": "Immanuel Kant"
    },
    "correctAnswer": "C",
    "explanation": "Pythagoras, a Greek philosopher, first coined \"philosophy\" from philos (love) and sophia (wisdom).",
    "source": "Chapter 1: Etymological Definition"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Introduction to Philosophy",
    "questionType": "knowledge",
    "question": "Which concept of love refers to the paternal love of God for man?",
    "choices": {
      "A": "Agape",
      "B": "Philia",
      "C": "Ethos",
      "D": "Eros"
    },
    "correctAnswer": "A",
    "explanation": "Agape is the paternal love of God for man. Eros is passionate desire and philia is friendship or fondness.",
    "source": "Chapter 1: Three Concepts of Love"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Introduction to Philosophy",
    "questionType": "knowledge",
    "question": "Which discipline of philosophy studies the validity of knowledge?",
    "choices": {
      "A": "Theodicy",
      "B": "Metaphysics",
      "C": "Epistemology",
      "D": "Cosmology"
    },
    "correctAnswer": "C",
    "explanation": "Epistemology studies the validity of knowledge. Metaphysics explains being, cosmology studies the universe, and theodicy studies God.",
    "source": "Chapter 1: Eight Major Disciplines in Philosophy"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Imperatives of Ethics",
    "questionType": "knowledge",
    "question": "Which of the following is one of the three imperatives of ethics?",
    "choices": {
      "A": "Human freedom",
      "B": "Cultural relativism",
      "C": "Impartiality",
      "D": "Universalizability"
    },
    "correctAnswer": "A",
    "explanation": "The three imperatives of ethics are human freedom, the existence of God and the immortality of the soul.",
    "source": "Chapter 1: Three Imperatives of Ethics"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Asian Moral Character",
    "questionType": "knowledge",
    "question": "Which Confucian virtue refers to duty, reflected in the shame felt after doing something wrong?",
    "choices": {
      "A": "CHIH",
      "B": "YI",
      "C": "JEN",
      "D": "HSIN"
    },
    "correctAnswer": "B",
    "explanation": "YI is duty shown in shame after wrongdoing. JEN is benevolence, CHIH is wisdom and HSIN is loyalty and good faith.",
    "source": "Chapter 4: Five Cardinal Virtues (Confucianism)"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Virtue as Habit",
    "questionType": "knowledge",
    "question": "Which cardinal virtue is the virtue of managing sensitive appetites?",
    "choices": {
      "A": "Temperance",
      "B": "Prudence",
      "C": "Fortitude",
      "D": "Justice"
    },
    "correctAnswer": "A",
    "explanation": "Temperance manages sensitive appetites. Prudence is knowing what to do, and fortitude is staying resolute against overwhelming odds.",
    "source": "Chapter 5: Cardinal Virtues"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Conscience",
    "questionType": "knowledge",
    "question": "Conscience comes from the Latin \"cum alia scientia.\" What does this mean?",
    "choices": {
      "A": "Characteristic way of doing things",
      "B": "To be of worth",
      "C": "Application of knowledge",
      "D": "Custom"
    },
    "correctAnswer": "C",
    "explanation": "\"Cum alia scientia\" means application of knowledge. \"To be of worth\" is valere (value), and \"custom\" is mos (moral).",
    "source": "Chapter 5: Conscience-based Moral Decisions"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "The Act",
    "questionType": "knowledge",
    "question": "Which constituent of a human act requires the presence of both knowledge and freedom?",
    "choices": {
      "A": "Knowledge",
      "B": "Impartiality",
      "C": "Voluntariness",
      "D": "Freedom"
    },
    "correctAnswer": "C",
    "explanation": "Voluntariness requires both knowledge and freedom of the agent.",
    "source": "Chapter 6: Constituents of Human Act"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral Agent and Culture",
    "questionType": "knowledge",
    "question": "Which type of culture borrows ideas from high culture and makes them available to the masses?",
    "choices": {
      "A": "Global culture",
      "B": "Sub-culture",
      "C": "Popular culture",
      "D": "Multiculturalism"
    },
    "correctAnswer": "C",
    "explanation": "Popular culture takes ideas from high culture and makes them available to the masses.",
    "source": "Chapter 3: Six Types of Culture"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral Agent and Culture",
    "questionType": "knowledge",
    "question": "Which view says there is always one right answer to any ethical question?",
    "choices": {
      "A": "Moral absolutism",
      "B": "Normative moral relativism",
      "C": "Ethical relativism",
      "D": "Cultural relativism"
    },
    "correctAnswer": "A",
    "explanation": "Moral absolutism holds that there is always one right answer to any ethical question.",
    "source": "Chapter 3: Moral Absolutism"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral and Non-Moral Standards",
    "questionType": "situational",
    "question": "Your boarding house has a rule that visitors must leave by 9 PM. What kind of standard is this?",
    "choices": {
      "A": "Theological virtue",
      "B": "Non-moral standard",
      "C": "Ethical principle of integrity",
      "D": "Moral standard"
    },
    "correctAnswer": "B",
    "explanation": "House rules are given as examples of non-moral standards, which are rules unrelated to moral or ethical considerations.",
    "source": "Chapter 1: Non-Moral Standards"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Dilemma",
    "questionType": "situational",
    "question": "Carlo is offered a scholarship abroad, but his grandmother lives with him and relies on his daily help. Any choice leaves him unsatisfied. What type of moral dilemma is this?",
    "choices": {
      "A": "Personal dilemma",
      "B": "Unequal dilemma",
      "C": "Systematic dilemma",
      "D": "Organizational dilemma"
    },
    "correctAnswer": "A",
    "explanation": "A personal dilemma is a choice where neither option fully resolves the situation, so there is no satisfying outcome for the chooser.",
    "source": "Chapter 2: Three Types of Moral Dilemma"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Approaches to Moral Decisions",
    "questionType": "situational",
    "question": "Before deciding whether to report a classmate's cheating, Lara lists the benefits and harms of each option and picks the one with the best overall result. Which approach is she using?",
    "choices": {
      "A": "Rights approach",
      "B": "Utilitarian approach",
      "C": "Fairness/Justice approach",
      "D": "Virtue approach"
    },
    "correctAnswer": "B",
    "explanation": "The utilitarian approach asks what benefits and harms each action produces and which leads to the best overall consequences.",
    "source": "Chapter 6: Approaches to Moral Decisions"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Approaches to Moral Decisions",
    "questionType": "situational",
    "question": "A class president divides tasks by asking which option treats everyone the same and shows no favoritism. Which approach is she using?",
    "choices": {
      "A": "Utilitarian approach",
      "B": "Virtue approach",
      "C": "Common good approach",
      "D": "Fairness/Justice approach"
    },
    "correctAnswer": "D",
    "explanation": "The fairness/justice approach chooses the action that treats everyone the same, without favoritism or discrimination.",
    "source": "Chapter 6: Approaches to Moral Decisions"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Filipino Character",
    "questionType": "situational",
    "question": "A group starts its project with lots of energy, but after a week no one continues and the project is left half-done. Which Filipino trait does this show?",
    "choices": {
      "A": "Crab mentality",
      "B": "Ningas-kugon",
      "C": "Fatalism",
      "D": "Mañana habit"
    },
    "correctAnswer": "B",
    "explanation": "Ningas-kugon is great enthusiasm at the start of a project that ends with half-baked or unfinished work.",
    "source": "Chapter 4: Identified Filipino Negative Values"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Filipino Character",
    "questionType": "situational",
    "question": "Jay had three weeks to finish his essay but waited until the night before the deadline because he felt lazy to start. Which trait is this?",
    "choices": {
      "A": "Ningas-kugon",
      "B": "Procrastination / Mañana habit",
      "C": "Kanya-kanya syndrome",
      "D": "Colonial mentality"
    },
    "correctAnswer": "B",
    "explanation": "The mañana habit means waiting for the deadline instead of working while there is time. Ningas-kugon is starting with enthusiasm and then quitting.",
    "source": "Chapter 4: Identified Filipino Negative Values"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Filipino Character",
    "questionType": "situational",
    "question": "When a classmate gets the highest grade, some students spread rumors to pull her down. Which trait does this show?",
    "choices": {
      "A": "Extreme personalism",
      "B": "Fatalism",
      "C": "Filipino time",
      "D": "Crab mentality"
    },
    "correctAnswer": "D",
    "explanation": "Crab mentality is preventing someone from achieving something out of jealousy or envy.",
    "source": "Chapter 4: Identified Filipino Negative Values"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Reason and Morality",
    "questionType": "situational",
    "question": "Mia reports a bully to the guidance office even though she might become the next target. What does she show?",
    "choices": {
      "A": "Moral courage",
      "B": "Colonial mentality",
      "C": "Moral relativism",
      "D": "Temperance"
    },
    "correctAnswer": "A",
    "explanation": "Moral courage is taking action for moral reasons despite the risk of bad consequences.",
    "source": "Chapter 6: Moral Courage"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral Agent and Culture",
    "questionType": "situational",
    "question": "An exchange student judges a local tradition based on that culture's own beliefs and values, not her own. Which principle is she following?",
    "choices": {
      "A": "Colonial mentality",
      "B": "Moral absolutism",
      "C": "High culture",
      "D": "Cultural relativism"
    },
    "correctAnswer": "D",
    "explanation": "Cultural relativism regards a culture's beliefs, values and practices from the viewpoint of that culture itself.",
    "source": "Chapter 3: Culture Relativism"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Filipino Character",
    "questionType": "situational",
    "question": "A student keeps buying imported products because she believes anything local is low quality. Which trait does this reflect?",
    "choices": {
      "A": "Thriftiness",
      "B": "Bayanihan",
      "C": "Colonial mentality",
      "D": "Extreme family centeredness"
    },
    "correctAnswer": "C",
    "explanation": "Colonial mentality is preferring foreign things over our own.",
    "source": "Chapter 4: Weaknesses of the Filipino Character"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral Agent",
    "questionType": "analysis",
    "question": "A person with a severe mental disability damages a classmate's property. Based on the reviewer, why might this person not count as a moral agent?",
    "choices": {
      "A": "They belong to a sub-culture",
      "B": "They may not have the capacity to discern right from wrong",
      "C": "Moral standards are set by authority figures",
      "D": "Their action was done in public"
    },
    "correctAnswer": "B",
    "explanation": "A moral agent can discern right from wrong and be held responsible. The reviewer notes that people with mental disabilities may lack the capacity to be moral agents.",
    "source": "Chapter 2: Characteristics of Moral Agent"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "The Act",
    "questionType": "analysis",
    "question": "Rico hands a classmate's phone to a robber only because he is threatened with a knife. Which constituent of a human act is missing?",
    "choices": {
      "A": "Knowledge",
      "B": "Freedom",
      "C": "Reason",
      "D": "Culture"
    },
    "correctAnswer": "B",
    "explanation": "Freedom means the person is not forced to act against their will. Rico knew what he was doing, but he was forced.",
    "source": "Chapter 6: Constituents of Human Act"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral and Non-Moral Standards",
    "questionType": "analysis",
    "question": "Which of these rules is a moral standard rather than a non-moral standard?",
    "choices": {
      "A": "Keep your room clean as the house rules say",
      "B": "Do not cheat on exams",
      "C": "Follow the dress code at a formal event",
      "D": "Wear the school uniform on Mondays"
    },
    "correctAnswer": "B",
    "explanation": "\"Do not cheat\" is one of the five moral principles. Uniform rules, fashion standards and house rules are non-moral standards.",
    "source": "Chapter 1: Five Moral Principles; Non-Moral Standards"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral Development",
    "questionType": "analysis",
    "question": "As a child, Bea returned toys only to avoid being scolded. Now she returns lost items because she wants a better world for everyone. What does this show, according to Kohlberg?",
    "choices": {
      "A": "Moral development moves from avoiding punishment toward making the world better for all",
      "B": "A person's moral character is fixed in childhood and never changes",
      "C": "Morality is based only on feelings and never on reason at any age",
      "D": "Culture alone decides behavior, so personal growth does not matter"
    },
    "correctAnswer": "A",
    "explanation": "Kohlberg said moral development begins with the desire to avoid punishment and grows into a desire to make the world better for all people.",
    "source": "Chapter 5: The Theory of Lawrence Kohlberg"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Reason and Morality",
    "questionType": "analysis",
    "question": "In a debate, one student argues that moral judgments come from feelings and sentiments, not from reasoning. Which thinker's view is this?",
    "choices": {
      "A": "Quito",
      "B": "Immanuel Kant",
      "C": "Thomas Aquinas",
      "D": "David Hume"
    },
    "correctAnswer": "D",
    "explanation": "Hume believed morals come from moral sentiments, not cognition. Kant said morality is based on reason alone.",
    "source": "Chapter 6: Kant and Hume"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Moral Agent and Culture",
    "questionType": "analysis",
    "question": "A speaker says: \"Since there are no universal moral principles, all societies should accept each other's different moral values.\" Which view is this?",
    "choices": {
      "A": "Moral absolutism",
      "B": "Descriptive moral relativism",
      "C": "Cultural diversity",
      "D": "Normative moral relativism"
    },
    "correctAnswer": "D",
    "explanation": "Normative moral relativism says all societies should accept each other's differing moral values because there are no universal moral principles.",
    "source": "Chapter 3: Three Types of Moral Relativism"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Reason and Impartiality",
    "questionType": "analysis",
    "question": "A teacher gives her nephew a higher grade than his work deserves. Which minimum requirement of morality does she violate?",
    "choices": {
      "A": "Hope",
      "B": "Moral courage",
      "C": "Temperance",
      "D": "Impartiality"
    },
    "correctAnswer": "D",
    "explanation": "Impartiality means decisions should rest on objective criteria, not bias. Favoring a relative breaks this principle.",
    "source": "Chapter 6: Reason and Impartiality"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Acts and Character",
    "questionType": "analysis",
    "question": "Kim is patient, generous and kind in almost everything she does. Which conclusion does the reviewer best support?",
    "choices": {
      "A": "Her acts are outward expressions of her character",
      "B": "Acts and character are unrelated",
      "C": "Her character is inborn and cannot change",
      "D": "Character is formed in a single act"
    },
    "correctAnswer": "A",
    "explanation": "The reviewer says character is inside us and shaped over time, while acts are the outward expression of that character.",
    "source": "Chapter 5: Acts that Emanate from Character"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Asian Moral Character",
    "questionType": "analysis",
    "question": "A student turns down a solo opportunity so she can help her family business, putting the group's needs first. Which value best explains this?",
    "choices": {
      "A": "Theravada focus on keeping emotions in check and stressing karma",
      "B": "Belief that there is always one right answer",
      "C": "Lack of principled moral thinking",
      "D": "Confucian emphasis on obligation to the community over individual rights"
    },
    "correctAnswer": "D",
    "explanation": "Confucian character emphasizes obligation to the community rather than just individual rights, and Asians give the group's needs priority.",
    "source": "Chapter 4: Confucian Character"
  },
  {
    "subject": "GNED 02 - Ethics",
    "topic": "Will and Reason",
    "questionType": "analysis",
    "question": "Raf wants to skip class, but after thinking about the consequences he decides to attend. Based on Aquinas, what does this show?",
    "choices": {
      "A": "Reason is inferior to the will",
      "B": "Feelings alone decide human actions",
      "C": "The will, as a rational appetite, is guided by reason",
      "D": "The will has no movement of its own"
    },
    "correctAnswer": "C",
    "explanation": "Aquinas called the will a rational appetite: it is a form of desire, but it is guided by intellect or reason.",
    "source": "Chapter 6: Aquinas' Notion of Will and Reason"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "The Fibonacci Sequence",
    "questionType": "knowledge",
    "question": "Who introduced the Fibonacci sequence and helped spread Hindu-Arabic numerals in Europe?",
    "choices": {
      "A": "D'Arcy Thompson",
      "B": "Alan Turing",
      "C": "Leonardo Pisano Bogollo",
      "D": "Joseph Plateau"
    },
    "correctAnswer": "C",
    "explanation": "Leonardo Pisano Bogollo, known as Fibonacci or \"Son of Bonacci,\" introduced the sequence in Italy and spread Hindu-Arabic numerals in Europe.",
    "source": "A6: The Fibonacci Sequence"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "The Golden Ratio",
    "questionType": "knowledge",
    "question": "What is the approximate value of the Golden Ratio (φ)?",
    "choices": {
      "A": "1.414213",
      "B": "3.141592",
      "C": "1.618034",
      "D": "2.000000"
    },
    "correctAnswer": "C",
    "explanation": "The Golden Ratio, symbolized by φ (phi), is about 1.618034. It is an irrational, infinite number.",
    "source": "A7: The Golden Ratio"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Historical Contributions to Patterns",
    "questionType": "knowledge",
    "question": "Who predicted the mechanisms of morphogenesis that produce spots and stripes?",
    "choices": {
      "A": "Ernst Haeckel",
      "B": "W. Gary Smith",
      "C": "Alan Turing",
      "D": "Benoit Mandelbrot"
    },
    "correctAnswer": "C",
    "explanation": "Alan Turing predicted the mechanisms of morphogenesis (spots and stripes). Haeckel painted marine organisms, and Mandelbrot used fractals.",
    "source": "A7: Historical Contributions to Patterns"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Subsets",
    "questionType": "knowledge",
    "question": "What formula gives the total number of subsets of a set with n elements?",
    "choices": {
      "A": "2n",
      "B": "2^n",
      "C": "n^2",
      "D": "n + 2"
    },
    "correctAnswer": "B",
    "explanation": "The total number of subsets is 2 raised to n (2^n).",
    "source": "B4: Subset"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Kinds of Sets",
    "questionType": "knowledge",
    "question": "What do you call two sets that have no common element?",
    "choices": {
      "A": "Joint sets",
      "B": "Disjoint sets",
      "C": "Equivalent sets",
      "D": "Equal sets"
    },
    "correctAnswer": "B",
    "explanation": "Disjoint sets share no common element, while joint sets share at least one.",
    "source": "B3: Different Kinds of Sets"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Mathematical Sentences",
    "questionType": "knowledge",
    "question": "Which kind of mathematical sentence uses phrases like \"there exists\" or \"there is\"?",
    "choices": {
      "A": "Polynomial",
      "B": "Existential statement",
      "C": "Conditional statement",
      "D": "Universal statement"
    },
    "correctAnswer": "B",
    "explanation": "An existential statement says there is at least one thing for which a property is true, e.g. \"There is a prime number that is even.\"",
    "source": "C: Kinds of Mathematical Sentences"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Mathematical Language",
    "questionType": "knowledge",
    "question": "How does the reviewer describe mathematical language?",
    "choices": {
      "A": "Flexible, emotional and open to many meanings",
      "B": "Long, detailed and based on opinion",
      "C": "Informal and dependent on the speaker's mood",
      "D": "Precise, concise, powerful, clear and objective"
    },
    "correctAnswer": "D",
    "explanation": "Mathematical language is precise, concise, powerful, clear and objective. It has one meaning only.",
    "source": "C: Mathematical Language"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Mathematical Expressions",
    "questionType": "knowledge",
    "question": "What do you call a quantity with a fixed value?",
    "choices": {
      "A": "Constant",
      "B": "Variable",
      "C": "Term",
      "D": "Polynomial"
    },
    "correctAnswer": "A",
    "explanation": "A constant has a fixed value (numbers), while a variable may change within a problem.",
    "source": "C: Variable and Constant"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Composite Functions",
    "questionType": "knowledge",
    "question": "How is the composite function (f ∘ g)(x) written?",
    "choices": {
      "A": "g(f(x))",
      "B": "f(x) + g(x)",
      "C": "f(x) · g(x)",
      "D": "f(g(x))"
    },
    "correctAnswer": "D",
    "explanation": "A composite function applies one function inside another: (f ∘ g)(x) = f(g(x)).",
    "source": "D5: Composite Function"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Functions and Relations",
    "questionType": "knowledge",
    "question": "Which type of relation can never be a function?",
    "choices": {
      "A": "Many-to-one",
      "B": "A relation where each input has exactly one output",
      "C": "One-to-one",
      "D": "One-to-many"
    },
    "correctAnswer": "D",
    "explanation": "In a function, each input has only one output. One-to-many gives one input several outputs, so it cannot be a function.",
    "source": "D2–D3: Relations and Functions"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Operations on Sets",
    "questionType": "situational",
    "question": "In a class of 50 students, 28 like basketball, 25 like volleyball and 10 like both. How many like basketball or volleyball?",
    "choices": {
      "A": "43",
      "B": "7",
      "C": "53",
      "D": "18"
    },
    "correctAnswer": "A",
    "explanation": "Use union: 28 + 25 − 10 = 43. Subtract the 10 who like both so they are not counted twice.",
    "source": "B6–B7: Union and Venn Diagram"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Operations on Sets",
    "questionType": "situational",
    "question": "Of 40 students, 22 joined the Dance Club, 18 joined the Chess Club and 7 joined both. How many joined exactly one club?",
    "choices": {
      "A": "33",
      "B": "26",
      "C": "40",
      "D": "7"
    },
    "correctAnswer": "B",
    "explanation": "Dance only = 22 − 7 = 15 and Chess only = 18 − 7 = 11, so exactly one club = 15 + 11 = 26.",
    "source": "B6–B7: Operations on Sets and Venn Diagram"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Kinds of Sets",
    "questionType": "situational",
    "question": "A teacher asks for the set of planets in our solar system. What kind of set is it?",
    "choices": {
      "A": "Universal set",
      "B": "Infinite set",
      "C": "Finite set",
      "D": "Empty set"
    },
    "correctAnswer": "C",
    "explanation": "A finite set has a definite number of elements. The reviewer uses planets as its example.",
    "source": "B3: Different Kinds of Sets"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Ways to Write a Set",
    "questionType": "situational",
    "question": "A student writes A = {x | x is a vowel in the English alphabet}. Which way of writing a set is this?",
    "choices": {
      "A": "Venn diagram",
      "B": "Roster or tabular form",
      "C": "Power set",
      "D": "Rule or descriptive form"
    },
    "correctAnswer": "D",
    "explanation": "Rule form describes the elements (\"the set of x such that...\"). Roster form lists each element inside braces.",
    "source": "B2: Ways to Write a Set"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Converting Words to Symbols",
    "questionType": "situational",
    "question": "How do you write \"Six less than twice a number is forty-five\" in symbols?",
    "choices": {
      "A": "2y − 6 = 45",
      "B": "2(y − 6) = 45",
      "C": "2y + 6 = 45",
      "D": "6 − 2y = 45"
    },
    "correctAnswer": "A",
    "explanation": "\"Twice a number\" is 2y, and \"six less than\" flips the order to give 2y − 6. \"Is\" becomes the equal sign.",
    "source": "C: Converting Words into Symbols"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Converting Words to Symbols",
    "questionType": "situational",
    "question": "How do you write \"Nine less than the total of a number and two\" as an expression?",
    "choices": {
      "A": "(x + 2) − 9",
      "B": "(x + 2) + 9",
      "C": "9x + 2",
      "D": "9 − (x + 2)"
    },
    "correctAnswer": "A",
    "explanation": "\"The total of a number and two\" is (x + 2), and \"nine less than\" subtracts 9 from it.",
    "source": "C: Converting Words into Symbols"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Power Set",
    "questionType": "situational",
    "question": "Set B = {a, b, c}. How many subsets does B have, counting the empty set and B itself?",
    "choices": {
      "A": "3",
      "B": "8",
      "C": "6",
      "D": "9"
    },
    "correctAnswer": "B",
    "explanation": "With n = 3 elements, the number of subsets is 2^3 = 8. A power set always includes the empty set, and any set is a subset of itself.",
    "source": "B4–B5: Subset and Power Set"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Evaluating Functions",
    "questionType": "situational",
    "question": "Given f(x) = 3x + 2, what is f(4)?",
    "choices": {
      "A": "14",
      "B": "12",
      "C": "18",
      "D": "9"
    },
    "correctAnswer": "A",
    "explanation": "Substitute 4 for x: 3(4) + 2 = 12 + 2 = 14.",
    "source": "D4: Evaluating Functions"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "The Fibonacci Sequence",
    "questionType": "situational",
    "question": "A student writes the Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13, ... What is the next number?",
    "choices": {
      "A": "26",
      "B": "18",
      "C": "21",
      "D": "20"
    },
    "correctAnswer": "C",
    "explanation": "Each Fibonacci number is the sum of the two before it: 8 + 13 = 21.",
    "source": "A6: The Fibonacci Sequence"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Operations on Sets",
    "questionType": "situational",
    "question": "Let U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10} and A = {2, 4, 6, 8, 10}. What is A′?",
    "choices": {
      "A": "{ } (empty set)",
      "B": "{1, 3, 5, 7, 9}",
      "C": "{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}",
      "D": "{2, 4, 6, 8, 10}"
    },
    "correctAnswer": "B",
    "explanation": "The complement A′ has all elements of U that are not in A, so the odd numbers 1 to 9.",
    "source": "B6: Complement"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Kinds of Sets",
    "questionType": "analysis",
    "question": "A = {1, 2, 3} and B = {a, b, c}. Which statement is correct?",
    "choices": {
      "A": "A and B are equivalent but not equal",
      "B": "A and B are equal and equivalent",
      "C": "A and B are equal but not equivalent",
      "D": "A and B are neither equal nor equivalent"
    },
    "correctAnswer": "A",
    "explanation": "Both sets have 3 elements, so they are equivalent, but their elements differ, so they are not equal. All equal sets are equivalent, but not the other way around.",
    "source": "B3: Equal Set and Equivalent Set"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Operations on Sets",
    "questionType": "analysis",
    "question": "A = {1, 2, 3, 4} and B = {3, 4, 5}. What is A − B?",
    "choices": {
      "A": "{3, 4}",
      "B": "{1, 2, 5}",
      "C": "{1, 2}",
      "D": "{5}"
    },
    "correctAnswer": "C",
    "explanation": "A − B removes the common elements (3 and 4) from A, leaving {1, 2}. Note that A − B ≠ B − A.",
    "source": "B6: Difference"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Mathematical Sentences",
    "questionType": "analysis",
    "question": "\"If a number is divisible by 10, then it is divisible by 5.\" What kind of mathematical sentence is this?",
    "choices": {
      "A": "Mathematical expression",
      "B": "Universal statement",
      "C": "Existential statement",
      "D": "Conditional statement"
    },
    "correctAnswer": "D",
    "explanation": "A conditional statement uses an if-then form: if one thing is true, another must also be true.",
    "source": "C: Kinds of Mathematical Sentences"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Functions and Relations",
    "questionType": "analysis",
    "question": "Consider the relation {(1, a), (2, a), (3, b)}. Which description is correct?",
    "choices": {
      "A": "One-to-many, and it is not a function",
      "B": "One-to-many, and it is a function",
      "C": "Many-to-one, and it is a function",
      "D": "Many-to-one, and it is not a function"
    },
    "correctAnswer": "C",
    "explanation": "Inputs 1 and 2 share output a (many-to-one), but each input still has only one output, so it is a function.",
    "source": "D2–D3: Relations and Functions"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Mathematical Sentences",
    "questionType": "analysis",
    "question": "Which of the following is a mathematical sentence but NOT an equation?",
    "choices": {
      "A": "8x = 48",
      "B": "2x − y + 3",
      "C": "4x",
      "D": "3x + 2 > 11"
    },
    "correctAnswer": "D",
    "explanation": "A sentence compares two expressions and may be an inequality. 3x + 2 > 11 is an inequality, so it is not an equation. The others are an expression, an equation and a term.",
    "source": "C: Mathematical Sentence and Equation"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Composite Functions",
    "questionType": "analysis",
    "question": "Let f(x) = x + 1 and g(x) = 2x. Which result is correct, and what does it show?",
    "choices": {
      "A": "f(g(3)) = 8 and g(f(3)) = 8, so composition is commutative",
      "B": "f(g(3)) = 7 and g(f(3)) = 8, so composition is not commutative",
      "C": "f(g(3)) = 8 and g(f(3)) = 7, so composition is not commutative",
      "D": "f(g(3)) = 7 and g(f(3)) = 7, so composition is commutative"
    },
    "correctAnswer": "B",
    "explanation": "f(g(3)) = f(6) = 7 and g(f(3)) = g(4) = 8. The results differ, which shows composite functions are not commutative.",
    "source": "D5: Composite Function"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Operations on Functions",
    "questionType": "analysis",
    "question": "Which simplification follows the exponent rules in the reviewer?",
    "choices": {
      "A": "x^3 · x^4 = x^12",
      "B": "2x + 3y = 5xy",
      "C": "x^6 ÷ x^2 = x^3",
      "D": "x^7 ÷ x^2 = x^5"
    },
    "correctAnswer": "D",
    "explanation": "When dividing, subtract the exponents: 7 − 2 = 5. When multiplying, add them (x^3 · x^4 = x^7), and only like terms can be added.",
    "source": "D5: Important Rules"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Views on Mathematics",
    "questionType": "analysis",
    "question": "A classmate says, \"Math is everywhere, from beehives to galaxies.\" Which view is this, and why?",
    "choices": {
      "A": "Defensive side, because it stresses that math is present in all aspects of life",
      "B": "Attacking side, because it stresses math's universality",
      "C": "Defensive side, because it says math is only a calculation tool",
      "D": "Attacking side, because it says math does not need its own meaning"
    },
    "correctAnswer": "A",
    "explanation": "The defensive side holds that math is everywhere in life, emphasizing its universality and beauty. The attacking side says math does not need its own meaning.",
    "source": "A2: Categories of Views on Mathematics"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "The Golden Ratio",
    "questionType": "analysis",
    "question": "The ratios 13/8 ≈ 1.625, 21/13 ≈ 1.615 and 34/21 ≈ 1.619 come from successive Fibonacci numbers. What do they show?",
    "choices": {
      "A": "The ratios approach the Golden Ratio, about 1.618",
      "B": "The ratios approach 2",
      "C": "The ratios grow larger without limit",
      "D": "The ratios always equal exactly 1.5"
    },
    "correctAnswer": "A",
    "explanation": "The ratio of successive Fibonacci numbers approaches the Golden Ratio φ ≈ 1.618.",
    "source": "A7: The Golden Ratio"
  },
  {
    "subject": "GNED 03 - Mathematics in the Modern World",
    "topic": "Venn Diagram",
    "questionType": "analysis",
    "question": "In the reviewer's survey of 60 students, 33 take Math, 35 English, 37 Science, 19 Math and English, 20 Math and Science, 21 English and Science, and 11 all three. How many take at least two subjects?",
    "choices": {
      "A": "49",
      "B": "38",
      "C": "18",
      "D": "11"
    },
    "correctAnswer": "B",
    "explanation": "Exactly two: (19 − 11) + (20 − 11) + (21 − 11) = 27. Add the 11 taking all three: 27 + 11 = 38.",
    "source": "B7: Sample Problem (60 Students Survey)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Kasaysayan",
    "questionType": "knowledge",
    "question": "Ang \"kasaysayan\" ay galing sa salitang-ugat na \"saysay.\" Ano ang dalawang kahulugan nito?",
    "choices": {
      "A": "Pagsulat at pagbasa ng mga tala ng historyador",
      "B": "Opinyon at katotohanan tungkol sa nakaraan",
      "C": "Pag-aaral at pag-iimbestiga ng nakaraan",
      "D": "Salaysay; at katuturan, kabuluhan o kahalagahan"
    },
    "correctAnswer": "D",
    "explanation": "Ayon kay Xiao Chua, ang \"saysay\" ay may dalawang kahulugan: salaysay, at katuturan, kabuluhan o kahalagahan.",
    "source": "Kasaysayan (p. 1)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Historiograpiya",
    "questionType": "knowledge",
    "question": "Ano ang historiograpiya?",
    "choices": {
      "A": "Ang pinagdadaluyan ng mga tala at datos para maunawaan ang kronolohiya",
      "B": "Ang bakas o labi ng mga nabuhay na tao sa yungib o bato",
      "C": "Ang pagsulat ng kasaysayan at kung paano ito ini-interpret ng mga historyador",
      "D": "Ang mga salaysay na sali't salinang ibinabahagi ng mga tao"
    },
    "correctAnswer": "C",
    "explanation": "Ang historiograpiya ay ang pagsulat ng kasaysayan at kung paano ito binibigyang-kahulugan ng mga historyador. Ang ibang pagpipilian ay batis, kasaysayang oral at relikya.",
    "source": "Historiograpiya (p. 1)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Repositoryo ng Batis",
    "questionType": "knowledge",
    "question": "Ano ang layunin ng RA 10066 o National Cultural Heritage Act?",
    "choices": {
      "A": "Ipatupad ang pagtuturo ng buhay ni Rizal",
      "B": "Pangalagaan at protektahan ang kultura at kasaysayan ng bansa",
      "C": "Itatag ang Pambansang Aklatan ng Pilipinas",
      "D": "Ilipat ang Pambansang Museo sa Intramuros"
    },
    "correctAnswer": "B",
    "explanation": "Ayon sa reviewer, pinangangalagaan at pinoprotektahan ng RA 10066 ang ating kultura at kasaysayan.",
    "source": "RA 10066 (p. 3)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "First Voyage Around the World",
    "questionType": "knowledge",
    "question": "Ano ang papel ni Antonio Pigafetta sa ekspedisyon ni Magellan?",
    "choices": {
      "A": "Hari ng Mazaua (Limasawa)",
      "B": "Kapitan Heneral ng ekspedisyon",
      "C": "Opisyal na kronikler ng ekspedisyon",
      "D": "Tagasalin (translator) mula sa Sumatra"
    },
    "correctAnswer": "C",
    "explanation": "Si Pigafetta ang opisyal na kronikler. Si Magellan ang Kapitan Heneral, si Enrique ang tagasalin, at si Raja Colambu ang hari ng Mazaua.",
    "source": "Mga Importanteng Taong Nabanggit sa Dokumento (p. 4)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Customs of the Tagalogs",
    "questionType": "knowledge",
    "question": "Sino ang higit na sinasamba ng mga Tagalog at itinuturing na pinakamakapangyarihan sa lahat?",
    "choices": {
      "A": "Bathala",
      "B": "Pandot",
      "C": "Anito",
      "D": "Sibi"
    },
    "correctAnswer": "A",
    "explanation": "Si Bathala ang punong diyos at pinakamakapangyarihan. Ang sibi ay lugar-sambahan at ang pandot ay pista ng pagsamba.",
    "source": "Pagsamba ng mga Tagalog (p. 9)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Antas ng Lipunan",
    "questionType": "knowledge",
    "question": "Aling antas ng lipunan ang tinatawag na \"free people\" at hindi nagbabayad ng buwis sa pinuno?",
    "choices": {
      "A": "Maharlika",
      "B": "Aliping saguiguilid",
      "C": "Aliping namamahay",
      "D": "Datu"
    },
    "correctAnswer": "A",
    "explanation": "Ang maharlika (nobles) ay \"free people\" na hindi nagbabayad ng buwis at tumutulong sa datu kapag may laban.",
    "source": "Antas ng Lipunan (p. 9)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Customs of the Tagalogs",
    "questionType": "knowledge",
    "question": "Ano ang papel ng Catalonan o Babaylan sa makalumang pagsamba?",
    "choices": {
      "A": "Gumagawa ng gayuma mula sa halamang gamot",
      "B": "Tumutulong sa mga naghihingalo",
      "C": "Manghuhula ng mangyayari sa hinaharap",
      "D": "Tagapamagitan sa mga anito o espiritu ng kalikasan"
    },
    "correctAnswer": "D",
    "explanation": "Ang Catalonan o Babaylan ang tagapamagitan sa mga anito. Ang ibang pagpipilian ay naglalarawan sa Pangatahojan, Sonat at Mangagayoma.",
    "source": "Mga Kampon (Pari) sa Makalumang Pagsamba (p. 10)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "First Voyage Around the World",
    "questionType": "knowledge",
    "question": "Ilang manuscript version ng The First Voyage ang naisalba?",
    "choices": {
      "A": "Apat: isang Italian at tatlong French",
      "B": "Dalawa: isang Italian at isang Spanish",
      "C": "Isa: ang orihinal na diary ni Pigafetta",
      "D": "Tatlo: lahat ay nakasulat sa Portuguese"
    },
    "correctAnswer": "A",
    "explanation": "Nawawala ang orihinal na diary ni Pigafetta, pero apat na bersyon ang naisalba: isang Italian at tatlong French.",
    "source": "Antonio Pigafetta (p. 3)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Customs of the Tagalogs",
    "questionType": "knowledge",
    "question": "Sino ang nagbigay ng pangalang \"Las Islas Filipinas\" sa arkipelago?",
    "choices": {
      "A": "Ferdinand Magellan",
      "B": "Miguel Lopez de Legaspi",
      "C": "Juan Sebastian Elcano",
      "D": "Ruy Lopez de Villalobos"
    },
    "correctAnswer": "D",
    "explanation": "Si Villalobos ang nagbigay ng pangalang Las Islas Filipinas, pero si Legaspi ang nagwagi sa pagsakop.",
    "source": "Pagsulat sa Customs of the Tagalogs (p. 8)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Customs of the Tagalogs",
    "questionType": "knowledge",
    "question": "Kailan dumating si Fr. Juan de Plasencia sa Pilipinas kasama ang unang grupo ng Franciscan missionaries?",
    "choices": {
      "A": "Marso 16, 1521",
      "B": "Hulyo 2, 1578",
      "C": "Nobyembre 1, 1542",
      "D": "Setyembre 8, 1522"
    },
    "correctAnswer": "B",
    "explanation": "Dumating si Fr. Juan de Plasencia noong Hulyo 2, 1578 kasama ang unang grupo ng Franciscan missionaries.",
    "source": "Customs of the Tagalogs: Fr. Juan de Plasencia (p. 7)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Primaryang Batis",
    "questionType": "situational",
    "question": "Gumamit si Lea ng talaarawan ng isang sundalong mismong nakasaksi sa isang digmaan para sa kanyang pananaliksik. Anong uri ng batis ito?",
    "choices": {
      "A": "'Di nakasulat na primaryang batis",
      "B": "Repositoryo ng batis",
      "C": "Nakasulat na primaryang batis",
      "D": "Sekondaryang batis"
    },
    "correctAnswer": "C",
    "explanation": "Ang talaarawan ay salaysay ng mismong nakaranas at nakasaksi, kaya ito ay nakasulat na primaryang batis.",
    "source": "Primaryang Batis (p. 1)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Sekondaryang Batis",
    "questionType": "situational",
    "question": "Nagbasa si Marco ng encyclopedia tungkol sa Battle of Mactan para sa kanyang ulat. Anong uri ng batis ang ginamit niya?",
    "choices": {
      "A": "Sekondaryang batis",
      "B": "Nakasulat na primaryang batis",
      "C": "Kasaysayang oral",
      "D": "Relikya"
    },
    "correctAnswer": "A",
    "explanation": "Ang encyclopedia ay halimbawa ng sekondaryang batis, isang lathalaing hango sa primaryang batis.",
    "source": "Sekondaryang Batis (p. 2)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "'Di Nakasulat na Primaryang Batis",
    "questionType": "situational",
    "question": "Ikinuwento ng lola ni Ana ang mga pangyayaring ibinahagi sa kanila ng kanilang mga ninuno, sali't salinang ipinasa sa pamilya. Anong uri ng batis ito?",
    "choices": {
      "A": "Kasaysayang oral",
      "B": "Talumpati sa pagtitipon",
      "C": "Memoir ng may-akda",
      "D": "Artipakto o liktao"
    },
    "correctAnswer": "A",
    "explanation": "Ang kasaysayang oral ay mga pahayag, kuwento o salaysay na sali't salinang ibinabahagi.",
    "source": "'Di Nakasulat na Primaryang Batis (p. 2)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "'Di Nakasulat na Primaryang Batis",
    "questionType": "situational",
    "question": "Nakahukay ang isang arkeologo ng mga buto ng tao sa loob ng isang yungib. Anong uri ng batis ang mga ito?",
    "choices": {
      "A": "Larawan at dibuho",
      "B": "Artipakto",
      "C": "Opisyal na dokumento",
      "D": "Relikya"
    },
    "correctAnswer": "D",
    "explanation": "Ang relikya ay bakas, buto o labi ng mga nabuhay na tao, halaman o hayop sa mga yungib o bato. Ang artipakto ay likha ng tao.",
    "source": "'Di Nakasulat na Primaryang Batis (p. 2)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Repositoryo ng Batis",
    "questionType": "situational",
    "question": "Kailangan ng isang mananaliksik ng mga dokumento tungkol kay Honorata \"Atang\" dela Rama. Saan siya dapat pumunta?",
    "choices": {
      "A": "Intramuros Administration",
      "B": "Pambansang Dambana",
      "C": "Pambansang Museo ng Pilipinas",
      "D": "Gusali ng Sentrong Pangkultura ng Pilipinas"
    },
    "correctAnswer": "D",
    "explanation": "Ayon sa reviewer, nasa Gusali ng Sentrong Pangkultura ng Pilipinas ang mga dokumentong may kinalaman kay Atang dela Rama.",
    "source": "Repositoryo ng mga Sangguniang Batis (p. 2)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Nakasulat na Primaryang Batis",
    "questionType": "situational",
    "question": "Sumulat ang isang beteranong mamamahayag ng aklat tungkol sa sarili niyang buhay. Anong uri ng nakasulat na primaryang batis ito?",
    "choices": {
      "A": "Mga ulat",
      "B": "Awtobiograpiya",
      "C": "Liham",
      "D": "Kasunduan"
    },
    "correctAnswer": "B",
    "explanation": "Ang awtobiograpiya ay talambuhay na isinulat ng may-akda tungkol sa sarili.",
    "source": "Nakasulat na Primaryang Batis (p. 1)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Obhetibo at Subhetibo",
    "questionType": "situational",
    "question": "Sa isang talakayan, sinabi ni Jun: \"Sa tingin ko lang, maaaring tama o mali ito.\" Anong uri ng pahayag ito?",
    "choices": {
      "A": "Batis",
      "B": "Subhetibo",
      "C": "Historiograpiya",
      "D": "Obhetibo"
    },
    "correctAnswer": "B",
    "explanation": "Ang subhetibo ay batay sa opinyon at maaaring tama o mali. Ang obhetibo ay batay sa katotohanan at may ebidensya.",
    "source": "Obhetibo at Subhetibo (p. 1)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Multiperspectivity",
    "questionType": "situational",
    "question": "Magkaiba ang interpretasyon ng dalawang estudyante sa iisang pangyayari. Sinabi ng guro na dapat igalang ang dalawa dahil iba-iba ang pananaw sa lipunan. Anong konsepto ang tinutukoy?",
    "choices": {
      "A": "Obhetibidad",
      "B": "Repositoryo",
      "C": "Multiperspectivity",
      "D": "Pagkiling laban sa subhetibo"
    },
    "correctAnswer": "C",
    "explanation": "Kinikilala ng multiperspectivity ang pagkakaiba ng lipunan at nagbubukas ito sa pagtanggap sa interpretasyon ng kasaysayan.",
    "source": "Multiperspectivity (p. 1)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Pamahalaan at Pamana",
    "questionType": "situational",
    "question": "Namatay ang isang datu sa sinaunang lipunang Tagalog, at mayroon siyang panganay na lalaking anak. Kanino mapupunta ang kanyang titulo?",
    "choices": {
      "A": "Sa pinakamayamang maharlika",
      "B": "Sa pinakamatandang babae sa tribu",
      "C": "Sa panganay na lalaking anak",
      "D": "Sa Catalonan o Babaylan"
    },
    "correctAnswer": "C",
    "explanation": "Ipinapasa ang titulo sa panganay na lalaking anak. Kung walang anak, sa pinakamatanda, matalino at responsableng lalaki sa tribu.",
    "source": "Pamahalaan at Pamana (p. 9)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Kaugalian sa Pagpapakasal",
    "questionType": "situational",
    "question": "Nais magpakasal ng isang lalaking Tagalog noong sinaunang panahon. Ayon sa kaugalian, ano ang dapat niyang gawin?",
    "choices": {
      "A": "Hintaying ang babae ang magbigay ng dowry",
      "B": "Magbayad ng buwis sa maharlika bago ang kasal",
      "C": "Ipaubaya sa datu ang pagpili ng mapapangasawa",
      "D": "Magbigay ng dowry at pagsilbihan muna ang babae bago magpakasal"
    },
    "correctAnswer": "D",
    "explanation": "Nagbibigay ng dowry ang lalaki sa babae at kailangan muna niyang pagsilbihan ang babae bago sila ikasal.",
    "source": "Kaugalian sa Pagpapakasal (p. 9)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Kahalagahan ng Dokumento",
    "questionType": "analysis",
    "question": "Alin ang pinakamatibay na dahilan kung bakit mahalaga ang salaysay ni Pigafetta sa pag-unawa sa kasaysayan ng Pilipinas?",
    "choices": {
      "A": "Ito lang ang bumanggit kay Lapu-Lapu at nagpapakita ng pamumuno bago ang pananakop",
      "B": "Isa itong sekondaryang batis kaya wala itong anumang pagkiling",
      "C": "Isinulat ito ng isang katutubong Pilipino na nakasaksi sa mga pangyayari",
      "D": "Kumpleto pa hanggang ngayon ang orihinal na diary ni Pigafetta sa Italian"
    },
    "correctAnswer": "A",
    "explanation": "Patunay ang dokumento ng pamumuno at independensya ng bansa bago masakop, at ang diyornal ni Pigafetta lamang ang bumanggit kay Lapu-Lapu. Nawawala ang orihinal na diary.",
    "source": "Kontribusyon at Kahalagahan ng Dokumento (p. 7)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Bias ng Dokumento",
    "questionType": "analysis",
    "question": "Bakit kailangang maging mapanuri sa pagbasa ng ulat ni Pigafetta?",
    "choices": {
      "A": "Isinulat ito isang daang taon matapos ang paglalakbay",
      "B": "Hindi nakasama si Pigafetta sa ekspedisyon",
      "C": "Pabor ang dokumento kay Magellan dahil nagsilbing kanang kamay niya si Pigafetta",
      "D": "Wala itong datos tungkol sa heograpiya at mga tao"
    },
    "correctAnswer": "C",
    "explanation": "Ayon sa reviewer, pabor kay Magellan ang dokumento dahil kanang kamay niya si Pigafetta habang naglalakbay.",
    "source": "Bias ng Dokumento (p. 7)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Battle of Mactan",
    "questionType": "analysis",
    "question": "Ayon sa reviewer, ano ang pangunahing dahilan ng pagkatalo ni Magellan sa Battle of Mactan?",
    "choices": {
      "A": "Nagkasakit ang buong hukbo dahil sa bulok na tubig",
      "B": "Mas kabisado ni Lapu-Lapu ang lugar",
      "C": "Tumanggi ang mga sundalo ni Magellan na lumaban",
      "D": "Lumubog ang barkong Trinidad bago ang laban"
    },
    "correctAnswer": "B",
    "explanation": "Natalo si Magellan dahil mas kabisado ni Lapu-Lapu ang lugar.",
    "source": "Historical Background: Battle of Mactan (p. 4)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Antas ng Lipunan",
    "questionType": "analysis",
    "question": "Naglilingkod sa datu at maharlika ang isang tao, pero may sarili siyang karapatan at ari-arian. Saang antas siya nabibilang?",
    "choices": {
      "A": "Datu",
      "B": "Maharlika",
      "C": "Aliping namamahay",
      "D": "Aliping saguiguilid"
    },
    "correctAnswer": "C",
    "explanation": "Ang aliping namamahay ay naglilingkod pero may sariling karapatan at ari-arian. Ang aliping saguiguilid ay maaaring ibenta at ginagamit na pambayad-utang.",
    "source": "Antas ng Lipunan (p. 9)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Obhetibo at Subhetibo",
    "questionType": "analysis",
    "question": "Alin sa mga pahayag ang obhetibo?",
    "choices": {
      "A": "Si Magellan ang pinakamagaling na manlalakbay sa kasaysayan",
      "B": "Batay sa mga tala, nadiskubre ni Magellan ang Homonhon noong Marso 16, 1521",
      "C": "Mas kawili-wili ang kuwento ni Lapu-Lapu kaysa kay Humabon",
      "D": "Sa tingin ko, hindi dapat naglayag si Magellan"
    },
    "correctAnswer": "B",
    "explanation": "Ang obhetibo ay batay sa katotohanan at may ebidensya. Ang ibang pagpipilian ay opinyon, kaya subhetibo.",
    "source": "Obhetibo at Subhetibo (p. 1); Historical Background (p. 4)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Primaryang Batis",
    "questionType": "analysis",
    "question": "Kailangan ng mananaliksik ang orihinal na kopya ng batas na may pirma ng Pangulo. Paano dapat uriin ang batis na ito?",
    "choices": {
      "A": "Diyaryo o pahayagan, isang di nakasulat na batis",
      "B": "Editoryal, isang sekondaryang batis",
      "C": "Kuro-kuro, isang sekondaryang batis",
      "D": "Opisyal na dokumento, isang nakasulat na primaryang batis"
    },
    "correctAnswer": "D",
    "explanation": "Ang opisyal na dokumento ay orihinal na kopya ng batas na may pirma ng Pangulo, isang nakasulat na primaryang batis.",
    "source": "Nakasulat na Primaryang Batis (p. 2)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Voyage Across the Pacific",
    "questionType": "analysis",
    "question": "Bakit itinuturing na pinakamahirap na bahagi ng ekspedisyon ang paglalayag sa Pacific Ocean?",
    "choices": {
      "A": "Tatlong buwan at 20 araw silang walang sariwang pagkain, kaya marami ang nagkasakit at namatay",
      "B": "Natalo sila sa labanan sa Mactan dahil kabisado ng kalaban ang lugar",
      "C": "Nag-alsa ang apat na kapitan ng barko laban sa pamumuno ni Magellan",
      "D": "Nagkaroon ng butas ang barkong Trinidad kaya hindi na sila makapaglayag"
    },
    "correctAnswer": "A",
    "explanation": "Tinapay at bulok na tubig lang ang kinain nila nang 3 buwan at 20 araw. Namaga ang kanilang mga bagang, 25–30 ang nagkasakit at 19 ang namatay.",
    "source": "Voyage Across Pacific Ocean (p. 5)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Mutiny at San Julian",
    "questionType": "analysis",
    "question": "Ano ang ipinapakita ng Mutiny at San Julian noong Marso 31, 1520?",
    "choices": {
      "A": "May pagtutol ang ilang kapitan ng barko sa pamumuno ni Magellan",
      "B": "Natuklasan ang Strait of Magellan",
      "C": "Tinanggap ng mga katutubo ang Kristiyanismo",
      "D": "Nakipag-blood pact si Magellan sa mga raja ng Zubu"
    },
    "correctAnswer": "A",
    "explanation": "Nagplano ang apat na kapitan ng barko na mag-alsa laban kay Magellan, kaya may pagtutol sa kanyang pamumuno.",
    "source": "Mutiny at San Julian (p. 5)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Tugon ng mga Pilipino",
    "questionType": "analysis",
    "question": "Paano naiiba ang naging tugon ni Lapu-Lapu sa tugon ng mga pinuno ng Zubu sa pagdating ng mga Espanyol?",
    "choices": {
      "A": "Parehong nagpabinyag sina Lapu-Lapu at ang mga pinuno ng Zubu",
      "B": "Tumanggi si Lapu-Lapu na maging Kristiyano at nilabanan sila, habang nagpabinyag ang mga pinuno ng Zubu",
      "C": "Nakipag-blood pact si Lapu-Lapu, habang lumaban ang mga pinuno ng Zubu",
      "D": "Parehong tumanggi sa Kristiyanismo si Lapu-Lapu at ang mga pinuno ng Zubu"
    },
    "correctAnswer": "B",
    "explanation": "Nabinyagan ang mga taga-Zubu kasama ang kanilang mga pinuno. Tumanggi naman si Lapu-Lapu na maging Kristiyano, na humantong sa Battle of Mactan.",
    "source": "Response of Filipinos (p. 6); Pagsulat sa Customs of the Tagalogs (p. 8)"
  },
  {
    "subject": "GNED 04 - Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas",
    "topic": "Sekondaryang Batis",
    "questionType": "analysis",
    "question": "Bakit kapaki-pakinabang pa rin ang sekondaryang batis sa pananaliksik?",
    "choices": {
      "A": "Mas tiyak ito kaysa sa primaryang batis",
      "B": "Nakatutulong ito para makilala ng mananaliksik ang primaryang batis",
      "C": "Isinulat ito ng mismong saksi sa pangyayari",
      "D": "Lagi itong walang pagkiling"
    },
    "correctAnswer": "B",
    "explanation": "Ayon sa reviewer, nakatutulong ang sekondaryang batis para makilala ng mga mananaliksik ang primaryang batis.",
    "source": "Sekondaryang Batis (p. 2)"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Communication Process",
    "questionType": "knowledge",
    "question": "\"Communication\" comes from the Latin word \"communis.\" What does it mean?",
    "choices": {
      "A": "To know",
      "B": "To join together",
      "C": "To share",
      "D": "To take care"
    },
    "correctAnswer": "C",
    "explanation": "Communication comes from \"communis,\" which means \"to share.\"",
    "source": "I. Communication Process and Its Components"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Elements of Communication",
    "questionType": "knowledge",
    "question": "Which element of communication is the medium or pathway the sender uses to send the message?",
    "choices": {
      "A": "Context",
      "B": "Noise",
      "C": "Channel",
      "D": "Feedback"
    },
    "correctAnswer": "C",
    "explanation": "The channel is the medium or pathway used to transmit the message. Context is the setting, and noise is interference.",
    "source": "I. Elements of Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Nonverbal Communication",
    "questionType": "knowledge",
    "question": "Which non-linguistic element refers to the use of personal and social space?",
    "choices": {
      "A": "Haptics",
      "B": "Chronemics",
      "C": "Oculesics",
      "D": "Proxemics"
    },
    "correctAnswer": "D",
    "explanation": "Proxemics is the use of space. Haptics is touch, oculesics is eye behavior and chronemics is time.",
    "source": "I. Non-Linguistic Elements of Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Communication Models",
    "questionType": "knowledge",
    "question": "Which model is one-way and non-interactive, where the sender does not expect feedback?",
    "choices": {
      "A": "Interpersonal model",
      "B": "Linear model",
      "C": "Transactional model",
      "D": "High-context model"
    },
    "correctAnswer": "B",
    "explanation": "The linear model is one-way, like speeches, TV broadcasts and memos. The transactional model is two-way with immediate feedback.",
    "source": "I. Communication Models"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Levels of Communication",
    "questionType": "knowledge",
    "question": "Which level of communication happens within an individual and is often called self-talk?",
    "choices": {
      "A": "Intrapersonal communication",
      "B": "Small group communication",
      "C": "Interpersonal communication",
      "D": "Mass communication"
    },
    "correctAnswer": "A",
    "explanation": "Intrapersonal communication happens within the self, through thinking, reflecting and decision-making.",
    "source": "I. Levels of Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Varieties of English",
    "questionType": "knowledge",
    "question": "What is a lingua franca?",
    "choices": {
      "A": "Specialized vocabulary of a profession",
      "B": "A regional dialect with its own pronunciation",
      "C": "A common language used between people with different native languages",
      "D": "The formal language of the upper class"
    },
    "correctAnswer": "C",
    "explanation": "A lingua franca is a common medium of communication between speakers of different native languages.",
    "source": "III. Varieties of English"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Sociolect: Gender",
    "questionType": "knowledge",
    "question": "According to the reviewer, what characterizes women's language?",
    "choices": {
      "A": "Politeness, tag questions and hedges",
      "B": "Formal vocabulary and Received Pronunciation",
      "C": "Directness and assertiveness",
      "D": "Slang unique to a generation"
    },
    "correctAnswer": "A",
    "explanation": "Women's language uses politeness, tag questions and hedges. Directness and assertiveness describe men's language.",
    "source": "III. Societal Varieties – Factor 2: Gender"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Barriers to Intercultural Communication",
    "questionType": "knowledge",
    "question": "Which barrier means making generalized assumptions about people based on their cultural background?",
    "choices": {
      "A": "Stereotyping",
      "B": "Assumed similarity or differences",
      "C": "Ethnocentrism",
      "D": "Anxiety"
    },
    "correctAnswer": "A",
    "explanation": "Stereotyping is making generalized assumptions about people based on their culture. Ethnocentrism is viewing your own culture as superior.",
    "source": "II. Barriers to Intercultural Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Cross-cultural Characteristics",
    "questionType": "knowledge",
    "question": "Which time orientation sees time as a straight line, with tasks done one at a time?",
    "choices": {
      "A": "Collectivism",
      "B": "Monochronic",
      "C": "Polychronic",
      "D": "High context"
    },
    "correctAnswer": "B",
    "explanation": "Monochronic (spelled \"monochromic\" in the reviewer) time is linear, with one task at a time. Polychronic time is flexible, with many tasks at once.",
    "source": "II. Cross-cultural Characteristics – Time"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Principles of Communication",
    "questionType": "knowledge",
    "question": "Which principle states that communication reflects and affects relationships between people?",
    "choices": {
      "A": "Communication is relational",
      "B": "Communication is purposive",
      "C": "Communication is continuous",
      "D": "Communication is learned"
    },
    "correctAnswer": "A",
    "explanation": "\"Communication is relational\" means it reflects and affects relationships between people.",
    "source": "I. Principles of Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Elements of Communication",
    "questionType": "situational",
    "question": "During a lecture, Jana can't hear the professor because of drilling from construction outside. What type of noise is this?",
    "choices": {
      "A": "Semantic noise",
      "B": "Psychological noise",
      "C": "Physiological noise",
      "D": "Physical noise"
    },
    "correctAnswer": "D",
    "explanation": "Physical noise is an external disturbance like loud sounds.",
    "source": "I. Elements of Communication – Noise"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Elements of Communication",
    "questionType": "situational",
    "question": "Leo skipped lunch and is too hungry to focus on his groupmate's report. What type of noise is affecting him?",
    "choices": {
      "A": "Physical noise",
      "B": "Physiological noise",
      "C": "Psychological noise",
      "D": "Semantic noise"
    },
    "correctAnswer": "B",
    "explanation": "Physiological noise comes from physical conditions like hunger, headache or fatigue.",
    "source": "I. Elements of Communication – Noise"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Elements of Communication",
    "questionType": "situational",
    "question": "A freshman misunderstands a senior's instruction because the senior used IT terms he doesn't know. What type of noise is this?",
    "choices": {
      "A": "Physiological noise",
      "B": "Psychological noise",
      "C": "Physical noise",
      "D": "Semantic noise"
    },
    "correctAnswer": "D",
    "explanation": "Semantic noise is a misunderstanding caused by language or meaning.",
    "source": "I. Elements of Communication – Noise"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Communication Models",
    "questionType": "situational",
    "question": "Two groupmates hold a video call where both talk and react to each other right away. Which model fits?",
    "choices": {
      "A": "Mass communication model",
      "B": "Transactional model",
      "C": "Linear model",
      "D": "Intrapersonal model"
    },
    "correctAnswer": "B",
    "explanation": "The transactional model is two-way and real-time with immediate feedback, and it can happen through video calls.",
    "source": "I. Communication Models"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Levels of Communication",
    "questionType": "situational",
    "question": "Five students meet to plan their research project, and each member shares ideas toward their shared goal. Which level of communication is this?",
    "choices": {
      "A": "Public communication",
      "B": "Mass communication",
      "C": "Small group communication",
      "D": "Intrapersonal communication"
    },
    "correctAnswer": "C",
    "explanation": "Small group communication is a few people actively participating toward a common goal, like group work in school.",
    "source": "I. Levels of Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Levels of Communication",
    "questionType": "situational",
    "question": "The class valedictorian delivers a speech to hundreds of people at graduation. Which level of communication is this?",
    "choices": {
      "A": "Small group communication",
      "B": "Mass communication",
      "C": "Intrapersonal communication",
      "D": "Public communication"
    },
    "correctAnswer": "D",
    "explanation": "Public communication delivers a message to a large audience, such as graduation speeches.",
    "source": "I. Levels of Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Conflict Management",
    "questionType": "situational",
    "question": "Ana wants to watch a movie and Ben wants to go to the beach. They spend half the day at each, though neither gets their ideal plan. Which conflict style is this?",
    "choices": {
      "A": "Integrating style",
      "B": "Avoiding style",
      "C": "Compromise style",
      "D": "Obliging style"
    },
    "correctAnswer": "C",
    "explanation": "In the compromise style, both give up something to reach a middle ground that may not fully satisfy either.",
    "source": "II. Five Styles of Conflict Management"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Conflict Management",
    "questionType": "situational",
    "question": "Mia prefers another topic, but she gives up her choice and fully supports the leader's plan to keep the group moving. Which conflict style is she using?",
    "choices": {
      "A": "Integrating style",
      "B": "Obliging style",
      "C": "Dominating style",
      "D": "Compromise style"
    },
    "correctAnswer": "B",
    "explanation": "In the obliging style, one person gives up their preference to accommodate the other.",
    "source": "II. Five Styles of Conflict Management"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Intercultural Competence",
    "questionType": "situational",
    "question": "Working with a foreign partner, Carl often finds messages unclear, but he stays patient and keeps interacting anyway. Which characteristic is he showing?",
    "choices": {
      "A": "Motivation",
      "B": "Tolerance for ambiguity",
      "C": "Open-mindedness",
      "D": "Knowledge and skills"
    },
    "correctAnswer": "B",
    "explanation": "Tolerance for ambiguity is accepting uncertain situations and continuing to interact even when messages are not fully understood.",
    "source": "II. Characteristics of Intercultural Competence"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Registers",
    "questionType": "situational",
    "question": "A nurse writes in a patient's chart: \"BP stable; give meds stat.\" Which register is she using?",
    "choices": {
      "A": "Informal register",
      "B": "Technical register",
      "C": "Lower-class variety",
      "D": "Formal register"
    },
    "correctAnswer": "B",
    "explanation": "The technical register uses specialized vocabulary for a field, such as medical terms.",
    "source": "III. Situational Varieties (Registers)"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Nonverbal Communication",
    "questionType": "analysis",
    "question": "A classmate says, \"As long as my words are correct, my tone and gestures don't matter.\" Based on the reviewer, how should you respond?",
    "choices": {
      "A": "This is a misconception, because nonverbal cues can enhance, change or contradict the verbal message",
      "B": "This is wrong, because nonverbal cues are used only for greetings",
      "C": "This is correct, because verbal content always matters more than delivery",
      "D": "This is correct, because nonverbal cues matter only in high-context cultures"
    },
    "correctAnswer": "A",
    "explanation": "The reviewer calls it a common misconception that what is said matters more than how it is said. Nonverbal communication can enhance, modify or contradict verbal messages.",
    "source": "I. Nonverbal Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Cross-cultural Characteristics",
    "questionType": "analysis",
    "question": "Instead of saying \"no\" directly, Ria smiles and says, \"I'll try, but it might be hard,\" to protect her friend's feelings. What does this show?",
    "choices": {
      "A": "Low-context communication",
      "B": "Monochronic time",
      "C": "Individualism",
      "D": "High-context communication"
    },
    "correctAnswer": "D",
    "explanation": "High-context messages rely on emotions, nonverbal cues and indirect communication, with attention to others' feelings.",
    "source": "II. Cross-cultural Characteristics – Context"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Cross-cultural Characteristics",
    "questionType": "analysis",
    "question": "A student is praised for giving up personal recognition so the whole team gets credit. Which cultural value does this reflect?",
    "choices": {
      "A": "Individualism",
      "B": "Conflict as destructive",
      "C": "Collectivism",
      "D": "Polychronic time"
    },
    "correctAnswer": "C",
    "explanation": "Collectivism focuses on group benefit and the common good. Individualism values personal goals and recognition.",
    "source": "II. Cross-cultural Characteristics – Association"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Cross-cultural vs. Intercultural",
    "questionType": "analysis",
    "question": "A researcher compares how Filipinos and Americans greet people, without studying them interacting with each other. What kind of study is this?",
    "choices": {
      "A": "Global village",
      "B": "Intercultural communication",
      "C": "Cross-cultural communication",
      "D": "Ethnocentric bias"
    },
    "correctAnswer": "C",
    "explanation": "Cross-cultural communication compares styles across cultural groups. Intercultural communication studies how people from different cultures communicate with each other.",
    "source": "II. Cross-Cultural vs. Intercultural Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Cross-cultural Characteristics",
    "questionType": "analysis",
    "question": "A community discourages confrontation and punishes those involved in disputes to keep the peace. Which view of conflict is this?",
    "choices": {
      "A": "Integrating style",
      "B": "Conflict as destructive",
      "C": "Conflict as opportunity",
      "D": "Dominating style"
    },
    "correctAnswer": "B",
    "explanation": "Seeing conflict as destructive means confrontations are discouraged and disputes are disciplined. Seeing it as an opportunity treats conflict as normal and useful.",
    "source": "II. Cross-cultural Characteristics – Conflict"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Sociolect: Gender",
    "questionType": "analysis",
    "question": "Which sentence uses a hedge?",
    "choices": {
      "A": "\"I sort of feel we might need more time.\"",
      "B": "\"The report is done.\"",
      "C": "\"Finish the slides tonight.\"",
      "D": "\"The meeting went well, didn't it?\""
    },
    "correctAnswer": "A",
    "explanation": "A hedge softens a statement (\"sort of,\" \"might\"). The others are an imperative, a tag question and a direct statement.",
    "source": "III. Societal Varieties – Factor 2: Gender"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Registers",
    "questionType": "analysis",
    "question": "Ken writes his research paper using words like \"gonna\" and \"lit.\" What is the best feedback?",
    "choices": {
      "A": "Use the formal register, because academic papers need precise and impersonal language",
      "B": "Keep it, because the informal register is fine for academic papers",
      "C": "Switch to elderspeak to sound more mature",
      "D": "Use the lower-class variety to sound more natural"
    },
    "correctAnswer": "A",
    "explanation": "Academic papers belong to the formal register, which uses precise, sophisticated and impersonal language. \"Gonna\" and \"lit\" are informal.",
    "source": "III. Situational Varieties (Registers)"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Barriers to Intercultural Communication",
    "questionType": "analysis",
    "question": "Without asking, Joy assumes her exchange-student groupmate will react to criticism exactly the way she would. Which barrier is this?",
    "choices": {
      "A": "Incompatible communication modes",
      "B": "Ethnocentrism",
      "C": "Anxiety",
      "D": "Assumed similarity"
    },
    "correctAnswer": "D",
    "explanation": "Assumed similarity is believing others are very similar to yourself, which can cause misunderstanding.",
    "source": "II. Barriers to Intercultural Communication"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Intercultural Competence",
    "questionType": "analysis",
    "question": "In a multicultural organization, Paolo tries to understand members' feelings without giving up his own beliefs. Which communication skill does this show?",
    "choices": {
      "A": "Interaction management",
      "B": "Self-concept",
      "C": "Message skills",
      "D": "Social skills"
    },
    "correctAnswer": "D",
    "explanation": "Social skills are the ability to empathize with others while keeping your own sense of identity.",
    "source": "II. Communicative Techniques – Communication Skills"
  },
  {
    "subject": "GNED 05 - Purposive Communication",
    "topic": "Globalization",
    "questionType": "analysis",
    "question": "K-pop songs, memes and news spread worldwide within hours and create a shared global culture. Which concept best describes this?",
    "choices": {
      "A": "Global village",
      "B": "Ethnocentric bias",
      "C": "Cross-cultural communication",
      "D": "Sociolect"
    },
    "correctAnswer": "A",
    "explanation": "The global village is a highly connected world where cultures, ideas and media circulate globally and form a shared culture.",
    "source": "II. Globalization and Global Village"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Introduction to STS",
    "questionType": "knowledge",
    "question": "The word \"science\" comes from the Latin \"scientia.\" What does it mean?",
    "choices": {
      "A": "To know",
      "B": "Experiences",
      "C": "Art",
      "D": "Systematic treatment"
    },
    "correctAnswer": "A",
    "explanation": "\"Scientia\" means \"to know.\" Techne means art, technologia means systematic treatment, and empeirikos means experiences.",
    "source": "Introduction to STS: Science"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Historical Antecedents",
    "questionType": "knowledge",
    "question": "Who used the three-age system (Stone, Bronze, Iron) to classify objects in a museum?",
    "choices": {
      "A": "Christian Jürgensen Thomsen",
      "B": "Nicolaus Copernicus",
      "C": "Charles Babbage",
      "D": "Galileo Galilei"
    },
    "correctAnswer": "A",
    "explanation": "Christian Jürgensen Thomsen used the three-age system to classify museum objects.",
    "source": "Historical Antecedents of STS: Three-age System"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Stone Age",
    "questionType": "knowledge",
    "question": "Which period is the longest phase of human history?",
    "choices": {
      "A": "Bronze Age",
      "B": "Neolithic Period",
      "C": "Paleolithic Period",
      "D": "Mesolithic Period"
    },
    "correctAnswer": "C",
    "explanation": "The Paleolithic (Old Stone) Period is human history's longest phase, the age of hunter-gatherers.",
    "source": "The Old Stone: Paleolithic Period"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Scientific Revolution",
    "questionType": "knowledge",
    "question": "Who proposed the heliocentric model of the universe?",
    "choices": {
      "A": "Nicolaus Copernicus",
      "B": "Isaac Newton",
      "C": "Johannes Kepler",
      "D": "Galileo Galilei"
    },
    "correctAnswer": "A",
    "explanation": "Copernicus proposed the heliocentric model. Kepler described elliptical orbits.",
    "source": "Scientific Revolution"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Information Age",
    "questionType": "knowledge",
    "question": "What were the first books printed and copied using printing presses called?",
    "choices": {
      "A": "Caracoa",
      "B": "Incunabula",
      "C": "Analytical engines",
      "D": "Baybayin"
    },
    "correctAnswer": "B",
    "explanation": "Printed books from early presses were called incunabula, meaning cradle or birthplace.",
    "source": "Gutenberg Revolution"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Pre-colonial Philippines",
    "questionType": "knowledge",
    "question": "What is animism?",
    "choices": {
      "A": "The belief in one supreme God who created everything",
      "B": "The belief that science can explain all natural events",
      "C": "The belief that all objects, places and creatures have their own spiritual qualities",
      "D": "The belief that only humans have souls"
    },
    "correctAnswer": "C",
    "explanation": "Animism holds that all objects, places and creatures have distinctive spiritual qualities, and that the world is linked to spirits (diwata).",
    "source": "Pre-colonial Period: Culture and Traditions"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "American Regime",
    "questionType": "knowledge",
    "question": "Who were the American teachers who set up a new public school system and trained Filipino teachers in English?",
    "choices": {
      "A": "Panday",
      "B": "Illustrados",
      "C": "Gobernadorcillos",
      "D": "Thomasites"
    },
    "correctAnswer": "D",
    "explanation": "The Thomasites set up the public school system and trained Filipino teachers, using English as the medium.",
    "source": "American Regime: Education"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Spanish Regime",
    "questionType": "knowledge",
    "question": "According to the reviewer, which is the oldest existing university in Asia?",
    "choices": {
      "A": "Ateneo de Manila",
      "B": "Colegio de San Ildefonso",
      "C": "University of the Philippines",
      "D": "University of Santo Tomas (UST)"
    },
    "correctAnswer": "D",
    "explanation": "The reviewer lists UST, run by the Dominicans in Manila, as the oldest existing university in Asia.",
    "source": "Spanish Regime: Education"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Period Since Independence",
    "questionType": "knowledge",
    "question": "In what year did the NSTA become the Department of Science and Technology (DOST)?",
    "choices": {
      "A": "1917",
      "B": "1946",
      "C": "1987",
      "D": "1935"
    },
    "correctAnswer": "C",
    "explanation": "In 1987, the NSTA became a full cabinet-level department, the DOST.",
    "source": "Period Since Independence"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Spanish Regime",
    "questionType": "knowledge",
    "question": "In the galleon trade, what was brought back to Manila from Latin America?",
    "choices": {
      "A": "Porcelain jars",
      "B": "Abaca fiber",
      "C": "Mexican silver",
      "D": "Chinese silk"
    },
    "correctAnswer": "C",
    "explanation": "Galleons carried Chinese goods like silk and porcelain to Latin America and brought Mexican silver back to Manila.",
    "source": "Spanish Regime: Agriculture"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Scientific Method",
    "questionType": "situational",
    "question": "Lia notices that plants near the window grow taller, and she asks why. What is the next step in the scientific method?",
    "choices": {
      "A": "Communicate the results",
      "B": "Gather data",
      "C": "Form a hypothesis",
      "D": "Draw a conclusion"
    },
    "correctAnswer": "C",
    "explanation": "The scientific method goes Observe, Question, Hypothesis, then Plan and later steps.",
    "source": "Scientific Method"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Scientific Method",
    "questionType": "situational",
    "question": "A research team publishes its findings in a science journal. Which step of the scientific method is this?",
    "choices": {
      "A": "Communicate",
      "B": "Plan",
      "C": "Analyze data",
      "D": "Conclusion"
    },
    "correctAnswer": "A",
    "explanation": "The last step, Communicate, means reporting or publishing the results.",
    "source": "Scientific Method"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Nature of Science",
    "questionType": "situational",
    "question": "A classmate says a supplement works because she \"feels\" better after taking it. Based on the empirical nature of science, what should she do?",
    "choices": {
      "A": "Trust her feelings since they are personal experience",
      "B": "Ask friends whether they agree",
      "C": "Publish the claim right away",
      "D": "Test the claim through observation and experimentation"
    },
    "correctAnswer": "D",
    "explanation": "Empirical science relies on observation and experimentation, not opinions or feelings.",
    "source": "Key Insights: Empirical"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Stone Age",
    "questionType": "situational",
    "question": "Archaeologists dig up tiny, delicate stone tools made for specific uses. Which period are these tools most likely from?",
    "choices": {
      "A": "Paleolithic Period",
      "B": "Bronze Age",
      "C": "Mesolithic Period",
      "D": "Neolithic Period"
    },
    "correctAnswer": "C",
    "explanation": "The Mesolithic Period produced more complex, delicate tools for specific uses, such as microliths.",
    "source": "Middle Stone: Mesolithic Period"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Stone Age",
    "questionType": "situational",
    "question": "A community starts farming, builds permanent homes, and regularly uses pottery and ploughs. Which period does this describe?",
    "choices": {
      "A": "Paleolithic Period",
      "B": "Neolithic Period",
      "C": "Bronze Age",
      "D": "Mesolithic Period"
    },
    "correctAnswer": "B",
    "explanation": "The Neolithic Period brought permanent homes, food production, pottery, ploughs and the agricultural revolution.",
    "source": "New Stone: Neolithic Period"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Mesoamerican Civilization",
    "questionType": "situational",
    "question": "A market uses cocoa beans as the medium of trade. Which civilizations does this describe?",
    "choices": {
      "A": "Ancient Chinese",
      "B": "Incas",
      "C": "Medieval Europeans",
      "D": "Aztecs and Mayans"
    },
    "correctAnswer": "D",
    "explanation": "Among the Aztecs and Mayans, cocoa beans were the medium of trade.",
    "source": "Mesoamerican Civilization"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Pre-colonial Philippines",
    "questionType": "situational",
    "question": "A pre-colonial barangay produces goods only for its own families, not for profit. What kind of economy is this?",
    "choices": {
      "A": "Galleon trade",
      "B": "Subsistence economy",
      "C": "Free trade relations",
      "D": "Reduccion system"
    },
    "correctAnswer": "B",
    "explanation": "In a subsistence economy, goods are produced for oneself or one's family, not for profit.",
    "source": "Pre-colonial Period: Social Organization"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Spanish Regime",
    "questionType": "situational",
    "question": "Spanish authorities merge several scattered barangays into one larger community. Which system is this?",
    "choices": {
      "A": "Galleon trade",
      "B": "Reduccion system",
      "C": "Secularized public education",
      "D": "Missionary electrification"
    },
    "correctAnswer": "B",
    "explanation": "Under the reduccion system, barangays were combined into one bigger group.",
    "source": "Spanish Regime: Politics"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Commonwealth Period",
    "questionType": "situational",
    "question": "A remote barangay finally gets electricity through a National Power Corporation program. What is this program called?",
    "choices": {
      "A": "Missionary electrification",
      "B": "Secularized public education",
      "C": "Galleon trade",
      "D": "Reduccion system"
    },
    "correctAnswer": "A",
    "explanation": "The National Power Corporation aims to bring electricity to all rural areas through missionary electrification.",
    "source": "Commonwealth Period: National Power Corporation"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Technology",
    "questionType": "situational",
    "question": "Nico uses his understanding of circuits and his soldering skills to build a small fan. What does this show about technology?",
    "choices": {
      "A": "It is applied science that uses knowledge and skills to modify and control the world",
      "B": "It is a collection of personal opinions and feelings about nature",
      "C": "It is pure observation of nature with no practical purpose at all",
      "D": "It is a group of people who share common interests and traditions"
    },
    "correctAnswer": "A",
    "explanation": "Technology is applied science: scientific knowledge and practical skills used to modify and control the world. A group with common interests is a society.",
    "source": "Technology"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Stone Age",
    "questionType": "analysis",
    "question": "Why do researchers think Neanderthals may have had religious practices?",
    "choices": {
      "A": "Because they made the earliest cave paintings",
      "B": "Because they buried their dead and held death celebrations",
      "C": "Because they invented pottery and ploughs",
      "D": "Because they built the oldest known civilizations"
    },
    "correctAnswer": "B",
    "explanation": "The reviewer says Neanderthals seem capable of religious practice because of burials and death celebrations. Cave paintings came with Homo sapiens in the Upper Paleolithic.",
    "source": "Middle Paleolithic Period"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Pre-colonial Philippines",
    "questionType": "analysis",
    "question": "Why was technology more sophisticated in pre-colonial coastal settlements like Manila and Cebu than in mountain areas?",
    "choices": {
      "A": "They were exposed to foreign trade and cultural contacts",
      "B": "They depended mainly on hunting and gathering forest products",
      "C": "They were isolated from other communities",
      "D": "The Spanish built universities there first"
    },
    "correctAnswer": "A",
    "explanation": "Coastal groups were exposed to foreign trade and cultural contacts, which made their technology more sophisticated. Mountain groups were mainly hunters.",
    "source": "Pre-colonial Period: Settlement"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Medieval Ages",
    "questionType": "analysis",
    "question": "Which statement correctly compares medieval Europe and China?",
    "choices": {
      "A": "Europe's progress was slow and focused on warfare, while China developed gunpowder, mechanical clocks and seismographs",
      "B": "Both developed the Mayan solar calendar and sky-high cities",
      "C": "Europe had no universities, while China founded Oxford and Cambridge",
      "D": "China's progress was slow and focused on warfare, while Europe invented gunpowder and seismographs"
    },
    "correctAnswer": "A",
    "explanation": "Medieval European technology progressed slowly and focused on warfare. China produced gunpowder, guns, mechanical clocks, seismographs and early paper and printing.",
    "source": "History of Medieval Ages"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Scientific Revolution",
    "questionType": "analysis",
    "question": "Which scientist's work best explains why planets move in elliptical (oval) orbits?",
    "choices": {
      "A": "Galileo Galilei",
      "B": "Isaac Newton",
      "C": "Nicolaus Copernicus",
      "D": "Johannes Kepler"
    },
    "correctAnswer": "D",
    "explanation": "Kepler's law of planetary motion gives the elliptical description of orbits. Copernicus proposed the heliocentric model.",
    "source": "Scientific Revolution"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Scientific Revolution",
    "questionType": "analysis",
    "question": "When you push against a wall, you feel the wall push back on your hands. Which law explains this?",
    "choices": {
      "A": "Newton's Second Law of Motion",
      "B": "Newton's First Law of Motion",
      "C": "Newton's Third Law of Motion",
      "D": "Law of Universal Gravitation"
    },
    "correctAnswer": "C",
    "explanation": "Newton's Third Law is about action and reaction: your push (action) gets an equal push back (reaction).",
    "source": "Scientific Revolution: Newton's Laws"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "American Regime",
    "questionType": "analysis",
    "question": "Which best explains why science and technology progressed rapidly under the American regime?",
    "choices": {
      "A": "Higher education was open only to the illustrados, who led the research",
      "B": "Government support for public education, scholarships, research agencies and public services",
      "C": "Profits from the galleon trade were used to build science laboratories",
      "D": "Religious orders ran all the schools and taught mainly theology and law"
    },
    "correctAnswer": "B",
    "explanation": "The reviewer names four factors: government-supported public education, science and engineering scholarships, research agencies and science-based public services.",
    "source": "American Regime: Education"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Spanish Regime",
    "questionType": "analysis",
    "question": "Why was Spanish-era higher education not truly open to most Filipinos?",
    "choices": {
      "A": "Classes were taught only in English",
      "B": "It was free, so the schools were always full",
      "C": "All schools were outside Manila",
      "D": "Only the elite (illustrados) could attend these schools"
    },
    "correctAnswer": "D",
    "explanation": "Only the elites (illustrados), meaning European-born and local Spaniards, mestizos and a few pure Filipinos, had access.",
    "source": "Spanish Regime: Education"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Commonwealth Period",
    "questionType": "analysis",
    "question": "Why was economic self-reliance still not achieved during the Commonwealth Period?",
    "choices": {
      "A": "The National Economic Council was abolished",
      "B": "No Filipino had yet served as Chief Executive",
      "C": "The galleon trade had just started",
      "D": "The American government still controlled Philippine trade policies"
    },
    "correctAnswer": "D",
    "explanation": "The reviewer says self-reliance was not attained because the American government still controlled trade policies.",
    "source": "Commonwealth Period"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Information Age",
    "questionType": "analysis",
    "question": "What major change did the Gutenberg Revolution bring compared with the pre-Gutenberg world?",
    "choices": {
      "A": "Information could be shared only through oral stories",
      "B": "Books could be printed and copied, so information spread more easily to many people",
      "C": "Only cathedral schools were allowed to own books",
      "D": "Computers made information faster to upload and download"
    },
    "correctAnswer": "B",
    "explanation": "Before Gutenberg, spreading precise information to many people was impossible. Printing presses made books easy to copy and spread.",
    "source": "Pre-Gutenberg World and Gutenberg Revolution"
  },
  {
    "subject": "GNED 06 - Science, Technology, and Society",
    "topic": "Period Since Independence",
    "questionType": "analysis",
    "question": "DOST invites private companies to join national science and technology projects. Which DOST goal does this reflect?",
    "choices": {
      "A": "Classify museum objects into the Stone, Bronze and Iron Ages",
      "B": "Encourage greater private sector participation in science and technology",
      "C": "Revive the galleon trade between Manila and Latin America",
      "D": "Replace religious education with secularized public schooling"
    },
    "correctAnswer": "B",
    "explanation": "One of DOST's main goals is to encourage greater private sector participation in developing science and technology.",
    "source": "Period Since Independence: DOST"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Globalisasyon",
    "questionType": "knowledge",
    "question": "Ayon kina Prof. Dr. Martin Albrow at Dr. Elizabeth King, ano ang globalisasyon?",
    "choices": {
      "A": "Ang pagiging magkatulad ng lahat (homogeneity)",
      "B": "Ang pagpapalawak ng panlipunang relasyon at kamalayan sa iba't ibang panig ng mundo",
      "C": "Isang bagay na \"undertaken entirely\"",
      "D": "Lahat ng proseso kung saan ang mga tao sa mundo ay isinama sa iisang lipunan sa mundo"
    },
    "correctAnswer": "D",
    "explanation": "Ito ang depinisyon nina Albrow at King. Ang \"undertaken entirely\" ay mula sa Meydan Larousse, at ang huling pagpipilian ay paliwanag ni Manfred Steger.",
    "source": "Globalisasyon"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Proponent ng Pandaigdigang Ekonomiya",
    "questionType": "knowledge",
    "question": "Anong teorya ang inilahad ni Adam Smith sa Wealth of Nations (1776)?",
    "choices": {
      "A": "Keynesian Economics",
      "B": "Absolute Advantage",
      "C": "Comparative Advantage",
      "D": "Free Market Capitalism"
    },
    "correctAnswer": "B",
    "explanation": "Si Adam Smith ang nagpaliwanag ng Absolute Advantage. Kay David Ricardo ang Comparative Advantage, kay Keynes ang Keynesian Economics, at kay Friedman ang Free Market Capitalism.",
    "source": "Mga Proponent ng Pandaigdigang Ekonomiya"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "United Nations",
    "questionType": "knowledge",
    "question": "Kailan opisyal na naitatag ang United Nations?",
    "choices": {
      "A": "Enero 1, 1919",
      "B": "Oktubre 24, 1939",
      "C": "Oktubre 24, 1945",
      "D": "Hunyo 12, 1950"
    },
    "correctAnswer": "C",
    "explanation": "Ayon sa reviewer, opisyal na naitatag ang UN noong Oktubre 24, 1945.",
    "source": "United Nations: Kasaysayan ng UN"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "United Nations",
    "questionType": "knowledge",
    "question": "Sino ang nagmungkahi ng pangalang \"United Nations\"?",
    "choices": {
      "A": "Pangulong Franklin Roosevelt",
      "B": "Propesor Manfred Steger",
      "C": "Ekonomistang si Milton Friedman",
      "D": "Ekonomistang si Adam Smith"
    },
    "correctAnswer": "A",
    "explanation": "Iminungkahi ni Pangulong Franklin Roosevelt ang pangalan para sa mga bansang lumaban sa Axis Powers noong Ikalawang Digmaang Pandaigdig.",
    "source": "United Nations: Kasaysayan ng UN"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Pandaigdigang Pamamahala",
    "questionType": "knowledge",
    "question": "Anong uri ng organisasyon ang may mga miyembrong estado?",
    "choices": {
      "A": "Multinational Corporation (MNC)",
      "B": "IGO (International Governmental Organization)",
      "C": "Transnational Corporation (TNC)",
      "D": "INGO (International Non-Governmental Organization)"
    },
    "correctAnswer": "B",
    "explanation": "Ang IGO ay organisasyong ang mga miyembro ay mga estado. Ang INGO ay may miyembrong hindi estado, tulad ng pribadong grupo o indibidwal.",
    "source": "Mga Pangunahing Aktor sa Pandaigdigang Pamamahala"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Kasaysayan ng Globalisasyon",
    "questionType": "knowledge",
    "question": "Anong kasunduan ang naitatag sa Modern Period, pagkatapos ng World War 2?",
    "choices": {
      "A": "Wealth of Nations",
      "B": "Silk Road",
      "C": "Economic and Social Council (ECOSOC)",
      "D": "General Agreement on Tariffs and Trade (GATT)"
    },
    "correctAnswer": "D",
    "explanation": "Ayon sa reviewer, naitatag ang GATT sa Modern Period pagkatapos ng World War 2.",
    "source": "Kasaysayan ng Globalisasyon"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Global North at Global South",
    "questionType": "knowledge",
    "question": "Anong mga sukatan ang ginagamit sa pag-uuri ng mga bansa bilang Global North o Global South?",
    "choices": {
      "A": "GDP per capita at Human Development Index (HDI)",
      "B": "Bilang ng wikang ginagamit",
      "C": "Bilang ng sundalo at armas",
      "D": "Laki ng populasyon at teritoryo"
    },
    "correctAnswer": "A",
    "explanation": "Batay sa antas ng pag-unlad at yaman ang pag-uuri, gamit ang GDP per capita at HDI.",
    "source": "Ang Global North at Global South"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Konsepto ng Globalisasyon",
    "questionType": "knowledge",
    "question": "Aling konsepto ng globalisasyon ang pagpapalitan sa pagitan ng dalawang pre-constituted units, kung saan hindi nawawala ang basic identity ng isang bansa?",
    "choices": {
      "A": "Transformation",
      "B": "Transcendence",
      "C": "Homogenization",
      "D": "Transference"
    },
    "correctAnswer": "D",
    "explanation": "Sa transference, may palitan (politikal, ekonomikal o kultural) pero nananatili ang basic identity ng bansa.",
    "source": "Tatlong Mahalagang Konsepto ng Globalisasyon"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "United Nations",
    "questionType": "knowledge",
    "question": "Alin ang HINDI kabilang sa anim na punong sangay ng United Nations?",
    "choices": {
      "A": "Trusteeship Council",
      "B": "World Trade Organization (WTO)",
      "C": "International Court of Justice (ICJ)",
      "D": "Security Council"
    },
    "correctAnswer": "B",
    "explanation": "Ang anim na punong sangay ay Secretariat, General Assembly, Security Council, ECOSOC, ICJ at Trusteeship Council. Hiwalay na pandaigdigang organisasyon ang WTO.",
    "source": "United Nations: Mga Punong Sangay ng UN"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Proponent ng Pandaigdigang Ekonomiya",
    "questionType": "knowledge",
    "question": "Alin ang isa sa mga ideya ni Milton Friedman?",
    "choices": {
      "A": "Floating exchange rates",
      "B": "Pagsusuri sa pagsasamantala sa proletariat",
      "C": "Pagdaragdag ng gastos ng gobyerno tuwing krisis",
      "D": "Pagpapakadalubhasa sa produktong may pinakamababang opportunity cost"
    },
    "correctAnswer": "A",
    "explanation": "Kabilang sa ideya ni Friedman ang boluntaryong serbisyo militar, school vouchers at floating exchange rates. Kay Keynes ang paggasta ng gobyerno at kay Ricardo ang opportunity cost.",
    "source": "Mga Proponent: Milton Friedman"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Proponent ng Pandaigdigang Ekonomiya",
    "questionType": "situational",
    "question": "Mas mahusay at mas efficient ang Vietnam sa pagtatanim ng kape kaysa sa Korea, kaya kape ang ginagawa ng Vietnam at ipinapalit ito sa produkto ng Korea. Aling teorya ang ipinapakita?",
    "choices": {
      "A": "Keynesian Economics",
      "B": "Comparative Advantage ni David Ricardo",
      "C": "Absolute Advantage ni Adam Smith",
      "D": "Marxismo"
    },
    "correctAnswer": "C",
    "explanation": "Sa Absolute Advantage, gagawin ng bansa ang produktong kaya nitong likhain nang mas mahusay at mas efficient kaysa sa ibang bansa.",
    "source": "Mga Proponent: Adam Smith"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Proponent ng Pandaigdigang Ekonomiya",
    "questionType": "situational",
    "question": "Mas mahusay ang Bansa A sa paggawa ng dalawang produkto kaysa sa Bansa B, pero pinili nitong pagtuunan ang produktong may pinakamaliit na mawawala sa kanila. Aling teorya ito?",
    "choices": {
      "A": "Comparative Advantage ni David Ricardo",
      "B": "Absolute Advantage ni Adam Smith",
      "C": "Free Market Capitalism ni Milton Friedman",
      "D": "Nasyonalismo"
    },
    "correctAnswer": "A",
    "explanation": "Sa Comparative Advantage, nagpapakadalubhasa ang bansa sa produktong may pinakamababang opportunity cost, kahit mas mahusay ito sa dalawang produkto.",
    "source": "Mga Proponent: David Ricardo"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Proponent ng Pandaigdigang Ekonomiya",
    "questionType": "situational",
    "question": "Bumagal ang ekonomiya, kaya dinagdagan ng gobyerno ang paggasta at gumawa ito ng mga trabaho. Kaninong ideya ang sinusunod?",
    "choices": {
      "A": "John Maynard Keynes",
      "B": "Milton Friedman",
      "C": "Karl Marx",
      "D": "Adam Smith"
    },
    "correctAnswer": "A",
    "explanation": "Naniniwala si Keynes na hindi laging kayang ayusin ng pamilihan ang sarili nito, kaya kailangan ang interbensyon ng gobyerno: dagdag na paggasta, paglikha ng trabaho at pagbaba ng buwis.",
    "source": "Mga Proponent: John Maynard Keynes"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Ideolohiya ng Pandaigdigang Ekonomiya",
    "questionType": "situational",
    "question": "Naglunsad ang pamahalaan ng kampanyang \"Tangkilikin ang Sariling Atin\" at nagpataw ng mga patakarang proteksyonista. Anong ideolohiya ito?",
    "choices": {
      "A": "Neoliberalismo",
      "B": "Malayang Kalakalan",
      "C": "Marxismo",
      "D": "Nasyonalismo"
    },
    "correctAnswer": "D",
    "explanation": "Ipinagtatanggol ng nasyonalismo ang lokal na industriya sa paghikayat na tangkilikin ang sariling produkto, kadalasan kasama ang mga patakarang proteksyonista.",
    "source": "Mga Ideolohiya ng Pandaigdigang Ekonomiya"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Ideolohiya ng Pandaigdigang Ekonomiya",
    "questionType": "situational",
    "question": "Nagkasundo ang dalawang bansa na alisin ang taripa at quota sa pag-aangkat at pagluluwas ng produkto. Anong patakaran ito?",
    "choices": {
      "A": "Nasyonalismo (proteksyonismo)",
      "B": "Depedensya (World System Theory)",
      "C": "Malayang Kalakalan (Free Trade)",
      "D": "Marxismo (tunggalian ng uri)"
    },
    "correctAnswer": "C",
    "explanation": "Inaalis ng malayang kalakalan ang mga hadlang tulad ng taripa, quota o subsidiya para mapadali ang daloy ng kalakal.",
    "source": "Mga Ideolohiya: Malayang Kalakalan"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Aktor ng Pandaigdigang Ekonomiya",
    "questionType": "situational",
    "question": "May operasyon ang isang kumpanya sa maraming bansa, at may sariling desisyon ang bawat sangay nito (desentralisado). Anong uri ito ng korporasyon?",
    "choices": {
      "A": "IGO",
      "B": "Multinational Corporation (MNC)",
      "C": "INGO",
      "D": "Transnational Corporation (TNC)"
    },
    "correctAnswer": "B",
    "explanation": "Ang MNC ay may operasyon sa maraming bansa at kadalasang desentralisado. Ang TNC ay may sentralisadong pamamahala.",
    "source": "Mga Aktor ng Pandaigdigang Ekonomiya"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Pandaigdigang Pamamahala",
    "questionType": "situational",
    "question": "Isang pandaigdigang samahan ng mga pribadong grupo at indibidwal, hindi mga estado, ang tumutulong sa mga isyung pangkalikasan. Anong uri ito ng organisasyon?",
    "choices": {
      "A": "Transnational Corporation",
      "B": "IGO",
      "C": "Estado",
      "D": "INGO"
    },
    "correctAnswer": "D",
    "explanation": "Ang INGO ay may miyembrong hindi mga estado, kadalasang pribadong grupo o indibidwal.",
    "source": "Mga Pangunahing Aktor sa Pandaigdigang Pamamahala"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Epekto ng Pandaigdigang Ekonomiya",
    "questionType": "situational",
    "question": "Nagkaroon ng krisis pinansyal sa isang bansa, at mabilis itong umabot sa mga kasosyo nito sa kalakalan. Anong epekto ng pandaigdigang ekonomiya ito?",
    "choices": {
      "A": "Mas murang produkto",
      "B": "Pagkalat ng krisis pinansyal",
      "C": "Global na oportunidad",
      "D": "Inobasyon"
    },
    "correctAnswer": "B",
    "explanation": "Isa sa negatibong epekto ang madaling pagkalat ng krisis mula sa isang bansa papunta sa iba.",
    "source": "Mga Ambag at Epekto: Negatibong Epekto"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Konsepto ng Globalisasyon",
    "questionType": "situational",
    "question": "Pagkapasok ng dayuhang kumpanya, nabago ang mga patakaran at pagkakakilanlan ng lokal na industriya, at nabawasan ang kalayaan ng bansa sa pagpapasya. Aling konsepto ito?",
    "choices": {
      "A": "Transcendence",
      "B": "Transformation",
      "C": "Transference",
      "D": "Homogenization"
    },
    "correctAnswer": "B",
    "explanation": "Sa transformation, naaapektuhan ang buong sistema dahil nababago ang pagkakakilanlan o constructive rules ng mga yunit, at malaki ang epekto sa kalayaan ng bansa.",
    "source": "Tatlong Mahalagang Konsepto ng Globalisasyon"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Mabuting Epekto ng Globalisasyon",
    "questionType": "situational",
    "question": "Nakapag-invest ang isang Pilipinong negosyante sa isang kumpanya sa Vietnam. Anong mabuting epekto ng globalisasyon ito?",
    "choices": {
      "A": "Pagkasira ng kalikasan",
      "B": "Pagsasamantala sa manggagawa",
      "C": "Kakayahang makapag-invest sa ibang bansa",
      "D": "Hindi pantay na kita"
    },
    "correctAnswer": "C",
    "explanation": "Isa sa mga benepisyo ng globalisasyon ang kakayahang makapag-invest sa ibang bansa. Negatibong epekto ang iba.",
    "source": "Mabuting Epekto ng Globalisasyon"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Miskonsepsyon sa Globalisasyon",
    "questionType": "analysis",
    "question": "Sabi ng isang estudyante: \"Dahil sa globalisasyon, magiging magkakapareho na ang lahat ng kultura.\" Ano ang mali sa pahayag?",
    "choices": {
      "A": "Hindi naglalayon ang globalisasyon ng homogenization o pagiging magkatulad ng lahat",
      "B": "Mali ito dahil one-sided na proseso ang globalisasyon",
      "C": "Mali ito dahil ang kultura ay hindi aktor sa pandaigdigang pamamahala",
      "D": "Wala itong mali dahil homogenization ang layunin ng globalisasyon"
    },
    "correctAnswer": "A",
    "explanation": "Ayon sa reviewer, hindi naglalayon ng homogenization ang globalisasyon, hindi ito one-sided, at hindi nito sinisira ang lokal na pagkakakilanlan.",
    "source": "Miskonsepsyon sa Globalisasyon"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Pananaw sa Global North at South",
    "questionType": "analysis",
    "question": "Sabi ng isang tagapagsalita, mahirap ang Global South dahil sa tropikal na klima, mahinang pamamahala at kulang na imprastraktura, kaya kailangan nito ng FDI at teknolohiya mula sa Global North. Aling pananaw ito?",
    "choices": {
      "A": "Nasyonalismo",
      "B": "Depedensya (Wallerstein's World System Theory)",
      "C": "Marxismo",
      "D": "Neoliberalismo/Modernismo"
    },
    "correctAnswer": "D",
    "explanation": "Sa Neoliberalismo/Modernismo, hamong heograpikal, mahinang pamamahala at mababang teknolohiya ang dahilan, at ang Global North ang nagbibigay ng \"missing components\" tulad ng FDI at teknolohiya.",
    "source": "Pananaw sa Global North at South: Neoliberalismo/Modernismo"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Pananaw sa Global North at South",
    "questionType": "analysis",
    "question": "Sabi ng isang ekonomista, kolonyalismo ang pangunahing sanhi ng kahirapan sa Global South dahil lumikha ito ng hindi patas na istrukturang pandaigdig. Aling pananaw ito?",
    "choices": {
      "A": "Absolute Advantage ni Adam Smith",
      "B": "Malayang Kalakalan (Free Trade)",
      "C": "Depedensya (Wallerstein's World System Theory)",
      "D": "Neoliberalismo/Modernismo ng Global North"
    },
    "correctAnswer": "C",
    "explanation": "Ayon sa Depedensya, kolonyalismo ang pangunahing sanhi ng kahirapan dahil lumikha ito ng hindi patas na istrukturang pandaigdig.",
    "source": "Pananaw: Depedensya"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Pananaw sa Global North at South",
    "questionType": "analysis",
    "question": "Ayon sa World System Theory, ano ang papel ng Global South sa pandaigdigang dibisyon ng paggawa?",
    "choices": {
      "A": "Nagsusuplay ng kapital at teknolohiya",
      "B": "Nagbibigay ng raw materials at lakas-paggawa",
      "C": "Gumagawa ng mga patakaran ng IGO",
      "D": "Nagpapautang sa Global North"
    },
    "correctAnswer": "B",
    "explanation": "Ang Global North ang nagsusuplay ng kapital at teknolohiya, habang ang Global South ang nagbibigay ng raw materials at lakas-paggawa. Dahil dito, umaasa ang South sa North.",
    "source": "Pananaw: Depedensya"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Global North at Global South",
    "questionType": "analysis",
    "question": "Nasa Southern Hemisphere ang Australia. Saan ito kabilang, at bakit?",
    "choices": {
      "A": "Global South, dahil nasa Southern Hemisphere ito ng mundo",
      "B": "Wala sa dalawa, dahil hindi ito miyembro ng United Nations",
      "C": "Global South, dahil agraryo at nakadepende ang ekonomiya nito",
      "D": "Global North, dahil pag-unlad at yaman ang batayan, hindi lokasyon"
    },
    "correctAnswer": "D",
    "explanation": "Nakabatay ang pag-uuri sa pag-unlad at yaman (GDP at HDI). Kaya bahagi ng Global North ang Australia, New Zealand, Israel at South Africa kahit nasa Southern Hemisphere.",
    "source": "Ang Global North"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Ideolohiya ng Pandaigdigang Ekonomiya",
    "questionType": "analysis",
    "question": "Maliit ang sahod ng mga manggagawa sa isang pabrika habang malaki ang kita ng may-ari. Aling ideolohiya ang nagsusuri sa ganitong hindi pagkakapantay bilang nakaugat sa kapitalismo?",
    "choices": {
      "A": "Nasyonalismo",
      "B": "Marxismo",
      "C": "Keynesian Economics",
      "D": "Malayang Kalakalan"
    },
    "correctAnswer": "B",
    "explanation": "Sinusuri ng Marxismo ang hindi pagkakapantay-pantay bilang nakaugat sa kapitalismo, lalo na ang pagsasamantala ng bourgeoisie sa proletariat.",
    "source": "Mga Ideolohiya: Marxismo"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Aktor ng Pandaigdigang Ekonomiya",
    "questionType": "analysis",
    "question": "Ayon sa reviewer, ano ang pangunahing pagkakaiba ng TNC at MNC?",
    "choices": {
      "A": "Sentralisado ang pamamahala ng TNC, habang kadalasang desentralisado ang MNC",
      "B": "Mga estado ang miyembro ng MNC",
      "C": "Sa iisang bansa lang nagpapatakbo ang TNC",
      "D": "Desentralisado ang TNC, habang sentralisado ang MNC"
    },
    "correctAnswer": "A",
    "explanation": "Parehong nagpapatakbo sa maraming bansa ang dalawa. Sentralisado ang pamamahala ng TNC, habang kadalasang desentralisado ang MNC.",
    "source": "Mga Aktor ng Pandaigdigang Ekonomiya"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Epekto ng Pandaigdigang Ekonomiya",
    "questionType": "analysis",
    "question": "Inilipat ng isang kumpanya ang pabrika nito sa bansang may mas murang paggawa, at doon ay napakababa ng sahod ng mga manggagawa. Anong epekto ang ipinapakita?",
    "choices": {
      "A": "Paglikha ng trabaho na walang negatibong epekto",
      "B": "Paglipat ng teknolohiya",
      "C": "Pagsasamantala sa manggagawa",
      "D": "Mas mataas na kita para sa lahat"
    },
    "correctAnswer": "C",
    "explanation": "Isa sa negatibong epekto ang pagsasamantala sa manggagawa dahil sa paghahanap ng mas murang paggawa.",
    "source": "Mga Ambag at Epekto: Negatibong Epekto"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Konsepto ng Globalisasyon",
    "questionType": "analysis",
    "question": "Alin ang tamang paglalarawan sa pagkakaiba ng Transformation at Transcendence?",
    "choices": {
      "A": "Sa Transcendence, nababago hindi lang ang sistema at mga yunit kundi pati ang conditions of existence",
      "B": "Sa Transformation, nababago pati ang conditions of existence, pero hindi sa Transcendence",
      "C": "Pareho lang silang pagpapalitan ng produkto sa pagitan ng dalawang yunit",
      "D": "Sa Transformation, hindi nawawala ang basic identity ng bansa"
    },
    "correctAnswer": "A",
    "explanation": "Binabago ng Transformation ang sistema sa pagbabago ng pagkakakilanlan ng mga yunit. Binabago ng Transcendence ang sistema, ang mga yunit at pati ang conditions of existence. Transference ang nagpapanatili ng basic identity.",
    "source": "Tatlong Mahalagang Konsepto ng Globalisasyon"
  },
  {
    "subject": "GNED 07 - The Contemporary World",
    "topic": "Pandaigdigang Pamamahala",
    "questionType": "analysis",
    "question": "Pumirma ang ilang bansa sa isang kasunduan na bawasan ang polusyon, kaya binago nila ang sarili nilang mga patakaran. Anong konsepto ang ipinapakita?",
    "choices": {
      "A": "Transference",
      "B": "Absolute advantage",
      "C": "Pandaigdigang pamamahala",
      "D": "Nasyonalismo"
    },
    "correctAnswer": "C",
    "explanation": "Ang pandaigdigang pamamahala ay paraan ng pakikipag-ugnayan ng mga estado, kung saan gumagawa sila ng kasunduan para baguhin ang kanilang mga pag-uugali.",
    "source": "Globalisasyon at Pandaigdigang Pamamahala"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "knowledge",
    "question": "Who said, \"The unexamined life is not worth living\"?",
    "choices": {
      "A": "Plato",
      "B": "René Descartes",
      "C": "Socrates",
      "D": "Aristotle"
    },
    "correctAnswer": "C",
    "explanation": "Socrates, the founder of Western philosophy, said this and taught that knowing yourself means knowing the true self.",
    "source": "Lesson 1: Socrates"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "knowledge",
    "question": "Which philosopher said \"Cogito ergo sum\" (\"I think, therefore I am\")?",
    "choices": {
      "A": "René Descartes",
      "B": "Immanuel Kant",
      "C": "John Locke",
      "D": "David Hume"
    },
    "correctAnswer": "A",
    "explanation": "Descartes, the father of modern philosophy, based the existence of the self on thinking.",
    "source": "Lesson 1: René Descartes"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "knowledge",
    "question": "Who claimed there is no enduring self and that the self is a bundle of perceptions, impressions and experiences?",
    "choices": {
      "A": "David Hume",
      "B": "Immanuel Kant",
      "C": "Aristotle",
      "D": "René Descartes"
    },
    "correctAnswer": "A",
    "explanation": "Hume said no enduring self persists over time. The self is a bundle of perceptions and experiences.",
    "source": "Lesson 1: David Hume"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "knowledge",
    "question": "Who insisted that a person is a composite of body and soul that cannot be separated (hylomorphism)?",
    "choices": {
      "A": "St. Augustine",
      "B": "Aristotle",
      "C": "Patricia and Paul Churchland",
      "D": "Plato"
    },
    "correctAnswer": "B",
    "explanation": "Aristotle's hylomorphism says the soul is the form or structure of the body and cannot be separated from it.",
    "source": "Lesson 1: Aristotle"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Freud's Psychoanalytic Theory",
    "questionType": "knowledge",
    "question": "In Freud's theory, which part of the mind is the conscience that knows right from wrong?",
    "choices": {
      "A": "Ego",
      "B": "Id",
      "C": "Superego",
      "D": "Transcendental self"
    },
    "correctAnswer": "C",
    "explanation": "The superego is the conscience, shaped by upbringing. The id seeks immediate satisfaction and the ego is the decider.",
    "source": "Lesson 1: Sigmund Freud"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Sociological Perspective",
    "questionType": "knowledge",
    "question": "In George Herbert Mead's stages of self-development, which stage involves considering multiple roles at the same time?",
    "choices": {
      "A": "Preparatory stage",
      "B": "Game stage",
      "C": "Civilization stage",
      "D": "Play stage"
    },
    "correctAnswer": "B",
    "explanation": "The game stage considers multiple roles at once. The preparatory stage is imitation and the play stage is role-playing.",
    "source": "Lesson 2: Mead – Stages of Self-development"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "knowledge",
    "question": "Who is the founder of British empiricism?",
    "choices": {
      "A": "René Descartes",
      "B": "Thomas Hobbes",
      "C": "John Locke",
      "D": "Immanuel Kant"
    },
    "correctAnswer": "C",
    "explanation": "John Locke founded British empiricism, which holds that certainty comes through sensory experience.",
    "source": "Lesson 1: John Locke"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Psychological Perspective",
    "questionType": "knowledge",
    "question": "For Carl Rogers, what does self-actualization mean?",
    "choices": {
      "A": "Believing in your ability to succeed at a task",
      "B": "Satisfying the id's impulses right away",
      "C": "Bringing the real self and ideal self into congruence",
      "D": "Integrating archetypes with the personal unconscious"
    },
    "correctAnswer": "C",
    "explanation": "Rogers said distress happens when the real self and ideal self don't match. Self-actualization brings them into alignment.",
    "source": "Lesson 4: Carl Rogers"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Psychological Perspective",
    "questionType": "knowledge",
    "question": "In William James' theory, which self refers to our possessions, like clothes and devices?",
    "choices": {
      "A": "Social self",
      "B": "Spiritual self",
      "C": "Material self",
      "D": "Pure ego"
    },
    "correctAnswer": "C",
    "explanation": "The material self is our possessions. The social self comes from roles, the spiritual self from beliefs and values, and the pure ego is our sense of continuity.",
    "source": "Lesson 4: William James"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Psychological Perspective",
    "questionType": "knowledge",
    "question": "Which of the following is NOT one of the five traits in the Five-Factor Model?",
    "choices": {
      "A": "Openness",
      "B": "Conscientiousness",
      "C": "Self-efficacy",
      "D": "Neuroticism"
    },
    "correctAnswer": "C",
    "explanation": "The five traits are openness, conscientiousness, extraversion, agreeableness and neuroticism. Self-efficacy is Bandura's concept.",
    "source": "Lesson 4: Global Models of the Self"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Plato's Three Composites",
    "questionType": "situational",
    "question": "Kyle wants to keep gaming late at night, but he reminds himself that he has a 7 AM exam, so he sleeps early. Which part of the soul is guiding him?",
    "choices": {
      "A": "Shadows",
      "B": "Appetites",
      "C": "Rational",
      "D": "Spirited"
    },
    "correctAnswer": "C",
    "explanation": "The rational part is the true self that uses reason to decide what is truly good, like putting the exam first.",
    "source": "Lesson 1: Plato – The Three Composites"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Plato's Three Composites",
    "questionType": "situational",
    "question": "A classmate mocks your project in front of everyone. You feel angry, but you calmly and firmly defend your work instead of lashing out. Which part of the soul is at work?",
    "choices": {
      "A": "Spirited",
      "B": "Appetites",
      "C": "Id",
      "D": "Rational"
    },
    "correctAnswer": "A",
    "explanation": "The spirited part is the drive toward action. It acts as reason's ally and helps you stand up for yourself in a controlled way.",
    "source": "Lesson 1: Plato – The Three Composites"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Plato's Three Composites",
    "questionType": "situational",
    "question": "Even though she is already full, Mae keeps eating chips because they taste good. Which part of the soul is in control?",
    "choices": {
      "A": "Superego",
      "B": "Appetites",
      "C": "Rational",
      "D": "Spirited"
    },
    "correctAnswer": "B",
    "explanation": "The appetites are the irrational part of the soul tied to bodily pleasures.",
    "source": "Lesson 1: Plato – The Three Composites"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Locke's 3 Laws",
    "questionType": "situational",
    "question": "A student always obeys traffic regulations set by local authorities. Which of Locke's laws is he following?",
    "choices": {
      "A": "Civil Law",
      "B": "Hylomorphism",
      "C": "Divine Law",
      "D": "Law of Opinion"
    },
    "correctAnswer": "A",
    "explanation": "Civil law comes from people in authority, like traffic regulations. Divine law is set by God and the law of opinion is about virtues and vices.",
    "source": "Lesson 1: Locke's 3 Laws"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Sociological Perspective",
    "questionType": "situational",
    "question": "A toddler copies her mother sweeping the floor without understanding why. Which of Mead's stages is this?",
    "choices": {
      "A": "Civilization stage",
      "B": "Game stage",
      "C": "Play stage",
      "D": "Preparatory stage"
    },
    "correctAnswer": "D",
    "explanation": "The preparatory stage is marked by imitation.",
    "source": "Lesson 2: Mead – Stages of Self-development"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Sociological Perspective",
    "questionType": "situational",
    "question": "Jen learns a dance by watching a video closely, remembering the steps, practicing them, and staying motivated to perform. Which theory explains this?",
    "choices": {
      "A": "Hume's bundle theory of the self",
      "B": "Freud's Psychoanalytic Theory",
      "C": "Morgan's Theory of Social Evolution",
      "D": "Bandura's Social Learning Theory"
    },
    "correctAnswer": "D",
    "explanation": "Bandura's Social Learning Theory says learning happens through attention, retention, motoric reproduction and motivation.",
    "source": "Lesson 2: Albert Bandura & Social Learning Theory"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Psychological Perspective",
    "questionType": "situational",
    "question": "Ana believes she can pass Calculus, so she sets goals, makes a study plan, and adjusts when she struggles. Which concept does she show?",
    "choices": {
      "A": "Self-alienation",
      "B": "Self-efficacy",
      "C": "Hylomorphism",
      "D": "Repression"
    },
    "correctAnswer": "B",
    "explanation": "Self-efficacy is belief in your own ability to succeed. It makes a person proactive and resilient.",
    "source": "Lesson 4: Albert Bandura – The Self as Proactive and Agentic"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Psychological Perspective",
    "questionType": "situational",
    "question": "Paolo is quiet at home, loud with his barkada, and formal at his student org. Which concept describes this?",
    "choices": {
      "A": "Pure ego",
      "B": "Multiple selves",
      "C": "Transcendental self",
      "D": "Unified self"
    },
    "correctAnswer": "B",
    "explanation": "Multiple selves describes showing different sides of yourself depending on context, relationships or situations.",
    "source": "Lesson 4: Multiple Selves vs. Unified Self"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "situational",
    "question": "After months of practice, Lia can type fast without looking at the keyboard, as if her fingers just know. Whose view of the self fits best?",
    "choices": {
      "A": "René Descartes",
      "B": "Patricia and Paul Churchland",
      "C": "Gilbert Ryle",
      "D": "Maurice Merleau-Ponty"
    },
    "correctAnswer": "D",
    "explanation": "Merleau-Ponty saw the self as the body actively engaging with the world. Skills become second nature through embodied experience.",
    "source": "Lesson 1: Maurice Merleau-Ponty"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Anthropological Perspective",
    "questionType": "situational",
    "question": "An exchange student learns that Filipinos say \"po\" and \"opo\" and do \"mano\" to show respect. Which idea best explains this?",
    "choices": {
      "A": "Every culture has its own values, beliefs and practices that shape the self",
      "B": "Loss of connection with society causes self-alienation",
      "C": "The self is a composite of body and soul",
      "D": "Society develops from savagery to civilization"
    },
    "correctAnswer": "A",
    "explanation": "Under cultural relativism and the diversity of the self, every culture has unique practices, like paggalang, mano, po and opo.",
    "source": "Lesson 3: Cultural Relativism and the Diversity of the Self"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "analysis",
    "question": "Your classmate says, \"You know who someone is by watching how they act, not by searching for a hidden mind inside them.\" Whose view is this?",
    "choices": {
      "A": "St. Augustine",
      "B": "René Descartes",
      "C": "Plato",
      "D": "Gilbert Ryle"
    },
    "correctAnswer": "D",
    "explanation": "Ryle rejected the \"ghost in the machine.\" For him, the self is the sum of a person's visible behaviors, actions and habits.",
    "source": "Lesson 1: Gilbert Ryle"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "analysis",
    "question": "A neuroscience student argues that the self and feelings come only from brain activity, not from anything spiritual. Whose view is this?",
    "choices": {
      "A": "Maurice Merleau-Ponty",
      "B": "Plato",
      "C": "St. Augustine",
      "D": "Patricia and Paul Churchland"
    },
    "correctAnswer": "D",
    "explanation": "The Churchlands say the self, mind and consciousness come from neural processes. The mind is just the brain at work.",
    "source": "Lesson 1: Patricia and Paul Churchland"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "analysis",
    "question": "While watching a movie, your mind connects separate scenes into one meaningful story. According to Kant, which part of the self does this?",
    "choices": {
      "A": "Id",
      "B": "Material self",
      "C": "Empirical self",
      "D": "Transcendental self"
    },
    "correctAnswer": "D",
    "explanation": "Kant's transcendental self organizes thoughts and senses into a coherent understanding. The empirical self is what we experience daily.",
    "source": "Lesson 1: Immanuel Kant"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "analysis",
    "question": "According to St. Augustine, what does excessive love for physical objects lead to?",
    "choices": {
      "A": "Supreme love",
      "B": "Jealousy",
      "C": "Pride",
      "D": "Greed"
    },
    "correctAnswer": "D",
    "explanation": "Augustine said love for physical objects leads to greed, excessive love for others to jealousy, love for self to pride, and love for God is supreme.",
    "source": "Lesson 1: St. Augustine – The Role of Love"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Sociological Perspective",
    "questionType": "analysis",
    "question": "A factory worker doing the same task every day feels disconnected from society and starts making choices that don't reflect who he is. Which concept explains this?",
    "choices": {
      "A": "Jung's individuation",
      "B": "Karl Marx's self-alienation",
      "C": "Durkheim's collective representation",
      "D": "Bandura's self-efficacy"
    },
    "correctAnswer": "B",
    "explanation": "Marx described alienation as a loss of connection with society, leading to decisions that do not reflect who a person is.",
    "source": "Lesson 2: Karl Marx and Self-Alienation Theory"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Anthropological Perspective",
    "questionType": "analysis",
    "question": "A society has social hierarchies, cities and a centralized government. In Lewis Morgan's theory, which stage is this?",
    "choices": {
      "A": "Savagery",
      "B": "Civilization",
      "C": "Barbarism",
      "D": "Game stage"
    },
    "correctAnswer": "B",
    "explanation": "Civilization is marked by social hierarchies, urbanization and centralized government. Savagery is small nomadic groups, and barbarism adds agriculture and trade.",
    "source": "Lesson 3: Lewis Morgan – Theory of Social Evolution"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Sociological Perspective",
    "questionType": "analysis",
    "question": "Rina sees herself as creative, but her classmates see her as quiet. In Mead's terms, what is her \"Me\"?",
    "choices": {
      "A": "Seeing herself as creative",
      "B": "Being seen as quiet by her classmates",
      "C": "Her clothes and gadgets",
      "D": "Her repressed memories"
    },
    "correctAnswer": "B",
    "explanation": "For Mead, the \"I\" is how I see myself and the \"Me\" is how other people see me.",
    "source": "Lesson 2: \"I\" and \"ME\""
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Psychological Perspective",
    "questionType": "analysis",
    "question": "A psychologist studies how a person's unique experiences, culture and environment shape their personality. Which type of model is this?",
    "choices": {
      "A": "Differentiated model of the self",
      "B": "Plato's dualism",
      "C": "Unified self",
      "D": "Global model of the self"
    },
    "correctAnswer": "A",
    "explanation": "Differentiated models focus on individuality and how experiences, culture and environment shape personality. Global models look for shared traits and patterns.",
    "source": "Lesson 4: Global vs. Differentiated Models"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Philosophical Perspective",
    "questionType": "analysis",
    "question": "Based on Plato's dualism, why are things we perceive through the senses considered imperfect?",
    "choices": {
      "A": "They are only shadows, while the Forms are permanent, perfect and grasped by the intellect",
      "B": "Only sensory experience gives true knowledge, so they are never imperfect",
      "C": "The body and soul cannot be separated, so the senses are always flawed",
      "D": "They are Forms, which are always changing and are grasped by the senses"
    },
    "correctAnswer": "A",
    "explanation": "In Plato's dualism, shadows are imperfect and flawed, while Forms are permanent and perfect and can only be grasped by the intellect.",
    "source": "Lesson 1: Plato's Dualism"
  },
  {
    "subject": "GNED 08 - Understanding the Self",
    "topic": "Comparing Perspectives",
    "questionType": "analysis",
    "question": "Which statement correctly contrasts Descartes and George Herbert Mead?",
    "choices": {
      "A": "Descartes bases the self on thinking, while Mead sees the self as a social process formed through interaction",
      "B": "Both say the self develops in isolation",
      "C": "Descartes sees the self as a social process, while Mead bases it on thinking",
      "D": "Both say the self is only the physical body"
    },
    "correctAnswer": "A",
    "explanation": "Descartes grounded the self in cognition (\"I think, therefore I am\"). Mead said the self is a social process, not formed in isolation.",
    "source": "Lesson 1: René Descartes; Lesson 2: George Herbert Mead"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pinagmulan",
    "questionType": "knowledge",
    "question": "Sino ang tinaguriang \"Ama ng Saligang Batas ng 1935\" at pangunahing may-akda ng Senate Bill 438?",
    "choices": {
      "A": "Ramon Magsaysay",
      "B": "Senator Claro M. Recto",
      "C": "Trinidad Pardo de Tavera",
      "D": "Jose P. Laurel"
    },
    "correctAnswer": "B",
    "explanation": "Si Recto ang pangulo ng Constitutional Convention noong 1934–1935 at pangunahing may-akda ng Senate Bill 438.",
    "source": "Batas Rizal: Pinagmulan (p. 1)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pinagmulan",
    "questionType": "knowledge",
    "question": "Kailan ganap na ipinatupad ang R.A. 1425 sa buong Pilipinas?",
    "choices": {
      "A": "Hulyo 4, 1946",
      "B": "Agosto 16, 1956",
      "C": "Hunyo 12, 1956",
      "D": "Hunyo 19, 1956"
    },
    "correctAnswer": "B",
    "explanation": "Nilagdaan ito ni Pangulong Magsaysay at naging R.A. 1425 noong Hunyo 12, 1956, at ganap na ipinatupad noong Agosto 16, 1956.",
    "source": "Batas Rizal: Solusyon (p. 3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pagpapatupad",
    "questionType": "knowledge",
    "question": "Ayon sa Seksyon 5 ng R.A. 1425, magkano ang budget para sa paglilimbag at pamamahagi ng mga akda ni Rizal?",
    "choices": {
      "A": "300,000 pesos",
      "B": "100,000 pesos",
      "C": "500,000 pesos",
      "D": "1,000,000 pesos"
    },
    "correctAnswer": "A",
    "explanation": "Itinakda ng Seksyon 5 ang 300,000 pesos para sa paglilimbag at pamamahagi ng mga akda ni Rizal.",
    "source": "Seksyon 5 (p. 3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Pagkakakilanlan ni Jose Rizal",
    "questionType": "knowledge",
    "question": "Ang \"Rizal\" ay mula sa salitang Kastilang \"Ricial.\" Ano ang ibig sabihin nito?",
    "choices": {
      "A": "Kapistahan ng santo",
      "B": "Joseph the Dreamer",
      "C": "Pamilihan",
      "D": "Luntiang bukirin (greenfield)"
    },
    "correctAnswer": "D",
    "explanation": "Ang \"Ricial\" ay nangangahulugang luntiang bukirin o greenfield. \"Pamilihan\" naman ang ibig sabihin ng Mercado.",
    "source": "Pagkakakilanlan ni Jose Rizal (p. 4–5)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Pagkakakilanlan ni Jose Rizal",
    "questionType": "knowledge",
    "question": "Saan nagmula ang \"Realonda\" sa pangalan ni Rizal?",
    "choices": {
      "A": "Sa pangalan sa Bibliya",
      "B": "Sa santong si San Protacio",
      "C": "Sa kanyang ninang",
      "D": "Sa unang apelyido ng kanyang ina"
    },
    "correctAnswer": "C",
    "explanation": "Ang Realonda ay mula sa ninang ni Rizal. Ang Alonzo ang unang apelyido ng kanyang ina.",
    "source": "Pagkakakilanlan ni Jose Rizal (p. 5)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Edukasyon at Guro",
    "questionType": "knowledge",
    "question": "Sino ang unang tutor ni Rizal sa bahay?",
    "choices": {
      "A": "Leon Mondroy",
      "B": "Justiniano Aquino Cruz",
      "C": "Maestro Celestino",
      "D": "Lucas Padua"
    },
    "correctAnswer": "C",
    "explanation": "Si Maestro Celestino ang unang tutor, si Lucas Padua ang ikalawa, at si Leon Mondroy ang ikatlo. Si Justiniano Aquino Cruz ang guro sa Biñan.",
    "source": "Edukasyon at Guro (p. 5)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Komisyon sa Pagpili ng Bayani",
    "questionType": "knowledge",
    "question": "Sino ang Amerikanong taga-pangulo ng komisyon sa pagpili ng pambansang bayani?",
    "choices": {
      "A": "W. Morgan Shuster",
      "B": "Dean Worcester",
      "C": "Bernard Moses",
      "D": "Komisyoner Taft"
    },
    "correctAnswer": "D",
    "explanation": "Si Komisyoner Taft ang taga-pangulo. Mga kinatawang Amerikano sina Shuster, Moses, Worcester at Ide.",
    "source": "Komisyon sa Pagpili ng Bayani (p. 5)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Panlipunan at Pulitika",
    "questionType": "knowledge",
    "question": "Ano ang Claveria Decree?",
    "choices": {
      "A": "Ang sapilitang paggawa ng mga Polista",
      "B": "Ang batas na nag-uutos na ituro ang buhay ni Rizal",
      "C": "Ang kuta ng mga kawal na humuli kay Teodora Alonzo",
      "D": "Ang pagpilit sa mga Pilipino na kumuha ng apelyidong Espanyol"
    },
    "correctAnswer": "D",
    "explanation": "Pinilit ng Claveria Decree ang mga Pilipino na kumuha ng apelyidong Espanyol. Polo y Servicio ang sapilitang paggawa.",
    "source": "C. Panlipunan at Pulitika (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Social Class",
    "questionType": "knowledge",
    "question": "Ano ang tawag sa mga Espanyol na ipinanganak sa labas ng Espanya, tulad ng sa Pilipinas?",
    "choices": {
      "A": "Insulares",
      "B": "Principalia",
      "C": "Ilustrado",
      "D": "Peninsulares"
    },
    "correctAnswer": "A",
    "explanation": "Ang Insulares ay mga Espanyol na ipinanganak sa labas ng Espanya. Ang Peninsulares ay ipinanganak sa Espanya.",
    "source": "Kategorya VI: Social Class (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Pamilya at Kamag-anak ni Rizal",
    "questionType": "knowledge",
    "question": "Sino ang nag-iisang kapatid na lalaki ni Rizal na naging gabay niya?",
    "choices": {
      "A": "Jose Alberto",
      "B": "Padre Rufino Collantes",
      "C": "Tiyo Manuel",
      "D": "Paciano"
    },
    "correctAnswer": "D",
    "explanation": "Si Paciano ang nag-iisang kapatid na lalaki ni Jose at naging gabay niya. Tiyo ni Rizal si Jose Alberto.",
    "source": "Pamilya at Kamag-anak ni Rizal (p. 4)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Solusyon",
    "questionType": "situational",
    "question": "Tutol ang isang estudyanteng may ibang relihiyon na basahin ang orihinal na nobela ni Rizal. Ayon sa kompromiso ng batas, ano ang maaari niyang gawin?",
    "choices": {
      "A": "Dapat nang alisin ng paaralan ang kurso tungkol kay Rizal para sa lahat",
      "B": "Exempted na siya sa buong kurso tungkol sa buhay at gawa ni Rizal",
      "C": "Kailangan pa rin niyang basahin ang buong orihinal na nobela gaya ng iba",
      "D": "Hindi siya pipiliting basahin ang orihinal na nobela, pero mananatili ang kurso tungkol kay Rizal"
    },
    "correctAnswer": "D",
    "explanation": "Sa kompromiso, hindi sapilitang babasahin ng may ibang paniniwala ang orihinal na nobela, pero mananatili ang pag-aaral ng buhay at gawa ni Rizal.",
    "source": "Batas Rizal: Solusyon (p. 2–3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pagpapatupad",
    "questionType": "situational",
    "question": "Walang sapat na kopya ng Noli Me Tangere at El Filibusterismo ang silid-aklatan ng isang paaralan. Aling seksyon ng R.A. 1425 ang hindi nito nasusunod?",
    "choices": {
      "A": "Seksyon 2",
      "B": "Seksyon 6",
      "C": "Seksyon 4",
      "D": "Seksyon 3"
    },
    "correctAnswer": "A",
    "explanation": "Inaatasan ng Seksyon 2 ang mga paaralan na magkaroon ng sapat na kopya ng orihinal at edisyon ng dalawang nobela at iba pang gawa ni Rizal.",
    "source": "Seksyon 2 (p. 3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pagpapatupad",
    "questionType": "situational",
    "question": "Gumamit ang isang guro ng mga materyales na laban sa relihiyon sa pagtuturo ng kurso tungkol kay Rizal. Aling seksyon ang nilalabag niya?",
    "choices": {
      "A": "Seksyon 6",
      "B": "Seksyon 4",
      "C": "Seksyon 2",
      "D": "Seksyon 1"
    },
    "correctAnswer": "B",
    "explanation": "Hindi ipinagbabawal ng Seksyon 4 ang pagtuturo ng doktrina ng relihiyon, pero ipinagbabawal nito ang materyales na laban sa relihiyon sa kurso tungkol kay Rizal.",
    "source": "Seksyon 4 (p. 3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pagpapatupad",
    "questionType": "situational",
    "question": "Nakatanggap ang isang barangay ng libreng kopya ng mga akda ni Rizal na isinalin sa Tagalog. Aling seksyon ang nagtatakda nito?",
    "choices": {
      "A": "Seksyon 1",
      "B": "Seksyon 3",
      "C": "Seksyon 2",
      "D": "Seksyon 4"
    },
    "correctAnswer": "B",
    "explanation": "Sa Seksyon 3, isasalin ng Board of National Education ang mga akda ni Rizal, ililimbag nang mura, at ipamamahagi nang libre sa mga paaralan, barangay at munisipalidad.",
    "source": "Seksyon 3 (p. 3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Edukasyon at Guro",
    "questionType": "situational",
    "question": "Gumagawa ka ng timeline ng mga guro ni Rizal. Sino ang ilalagay mo bilang guro niya sa pagpipinta?",
    "choices": {
      "A": "Juancho Carreño",
      "B": "Justiniano Aquino Cruz",
      "C": "Lucas Padua",
      "D": "Maestro Celestino"
    },
    "correctAnswer": "A",
    "explanation": "Si Juancho Carreño ang guro ni Rizal sa pagpipinta.",
    "source": "Edukasyon at Guro (p. 5)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Mga Nakaimpluwensya sa Kabataan ni Rizal",
    "questionType": "situational",
    "question": "Ilalarawan mo sa ulat ang mga katangiang namana ni Rizal sa lahing Malay. Alin ang tama?",
    "choices": {
      "A": "Pagnanasang maglakbay at katapangan",
      "B": "Pagiging masinop, seryoso at mapagmahal sa bata",
      "C": "Pagiging elegante, maramdamin sa insulto at galante",
      "D": "Pagkakaroon ng takot sa Diyos"
    },
    "correctAnswer": "A",
    "explanation": "Mula sa lahing Malay ang pagnanasang maglakbay at katapangan. Sa Tsino ang pagiging masinop at seryoso, at sa Espanyol ang pagiging elegante.",
    "source": "Mga Nakaimpluwensya sa Kabataan ni Rizal (p. 5)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Panlipunan at Pulitika",
    "questionType": "situational",
    "question": "Noong panahon ng Espanyol, sapilitang pinagtrabaho ang isang lalaki sa pagtatayo ng tulay. Anong sistema ito?",
    "choices": {
      "A": "Principalia",
      "B": "Claveria Decree",
      "C": "Guardia Sibil de Peninsulares",
      "D": "Polo y Servicio"
    },
    "correctAnswer": "D",
    "explanation": "Ang Polo y Servicio ay sapilitang paggawa ng mga manggagawang tinatawag na Polista.",
    "source": "C. Panlipunan at Pulitika (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Social Class",
    "questionType": "situational",
    "question": "Isang Pilipinong nakapag-aral sa ibang bansa ang tinawag na \"The Enlightened One.\" Saang pangkat siya nabibilang?",
    "choices": {
      "A": "Ilustrado",
      "B": "Insulares",
      "C": "Principalia",
      "D": "Indio"
    },
    "correctAnswer": "A",
    "explanation": "Ang Ilustrado (\"The Enlightened Ones\") ay mga Pilipinong nakapag-aral sa ibang bansa.",
    "source": "Kategorya VI: Social Class (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Pagkakakilanlan ni Jose Rizal",
    "questionType": "situational",
    "question": "Ipinagdiriwang ng isang parokya ang kapistahan ni San Protacio. Anong petsa ito, at ano ang kaugnayan nito kay Rizal?",
    "choices": {
      "A": "Agosto 16; ito ang petsa ng pagpapatupad ng R.A. 1425",
      "B": "Hunyo 19; sa santong ito isinunod ang pangalang \"Protacio\" ni Rizal",
      "C": "Hunyo 19; dito nagmula ang apelyidong Mercado",
      "D": "Hunyo 12; ito ang petsa ng paglagda sa R.A. 1425"
    },
    "correctAnswer": "B",
    "explanation": "Isinunod ang pangalang Protacio sa santong si San Protacio, na ang kapistahan ay Hunyo 19.",
    "source": "Pagkakakilanlan ni Jose Rizal (p. 4)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Ang \"Evil Plan\"",
    "questionType": "situational",
    "question": "Ikinulong ang ina ni Rizal nang mahigit dalawang taon dahil sa maling bintang ng paglalason. Sino ang nagbintang?",
    "choices": {
      "A": "Soledad (Choleng)",
      "B": "Concepcion (Concha)",
      "C": "Teodora Formoso",
      "D": "Barbara Gonzales"
    },
    "correctAnswer": "C",
    "explanation": "Si Teodora Formoso, asawa ni Jose Alberto, ang nagbintang ng paglalason.",
    "source": "Pamilya at Kamag-anak (p. 4); Ang \"Evil Plan\" (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Komisyon sa Pagpili ng Bayani",
    "questionType": "analysis",
    "question": "Bakit hindi napili si Heneral Antonio Luna bilang pambansang bayani?",
    "choices": {
      "A": "Dahil namatay siya sa tuberculosis",
      "B": "Dahil hindi siya nakapag-aral sa ibang bansa",
      "C": "Dahil marahas ang kanyang pagkamatay sa kamay ng kapwa Pilipino",
      "D": "Dahil namatay siya sa malaria"
    },
    "correctAnswer": "C",
    "explanation": "Hindi napili si Luna dahil sa marahas niyang pagkamatay sa kamay ng kapwa Pilipino. Sa TB namatay sina del Pilar at Lopez Jaena, at sa malaria si Jacinto.",
    "source": "Mga Kandidatong Bayani (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Mga Kontrobersya",
    "questionType": "analysis",
    "question": "Bakit matinding tinutulan ng Simbahang Katoliko ang Senate Bill 438?",
    "choices": {
      "A": "Gusto nilang Ingles lamang ang gamiting wika sa pagtuturo ng mga nobela",
      "B": "Nangamba sila na masisira nito ang pananampalataya ng kabataan dahil may anti-Katolikong pahayag umano ang Noli at Fili",
      "C": "Wala raw sapat na guro na may kakayahang magturo ng kurso tungkol kay Rizal",
      "D": "Masyado raw mahal ang paglilimbag at pamamahagi ng mga nobela sa bansa"
    },
    "correctAnswer": "B",
    "explanation": "Nangamba ang Simbahan na masisira ang pananampalataya ng kabataan dahil naniniwala silang may anti-Katolikong pahayag sa Noli at Fili.",
    "source": "Mga Kontrobersya (p. 2)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Kalagayang Pampulitika",
    "questionType": "analysis",
    "question": "Bakit hindi pa ganap na malaya ang Pilipinas noong panahong ito kahit may sarili na itong pamahalaan?",
    "choices": {
      "A": "Wala pang Pilipinong naging pangulo ng sariling pamahalaan noon",
      "B": "Kontrolado pa rin ng U.S. ang ekonomiya, gaya ng sa Bell Trade Act at Parity Rights",
      "C": "Sinasakop pa rin ito ng Japan matapos ang Ikalawang Digmaang Pandaigdig",
      "D": "Ipinagbawal ng mga Amerikano ang pagtuturo ng kasaysayan sa paaralan"
    },
    "correctAnswer": "B",
    "explanation": "Ayon sa reviewer, patuloy ang impluwensya ng U.S. sa ekonomiya, halimbawa ang Bell Trade Act at Parity Rights.",
    "source": "Kalagayang Pampulitika (p. 1)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Kalagayang Pampulitika",
    "questionType": "analysis",
    "question": "Aling patakaran ang nagbigay sa mga Amerikano ng pantay na karapatan sa mga Pilipino na gamitin at limasin ang likas na yaman ng bansa?",
    "choices": {
      "A": "Parity Rights",
      "B": "Bell Trade Act",
      "C": "Claveria Decree",
      "D": "Polo y Servicio"
    },
    "correctAnswer": "A",
    "explanation": "Pantay na karapatan ang ibinigay ng Parity Rights sa Pilipino at Amerikano sa likas na yaman, na nauwi sa pang-aabuso. Tungkol naman sa pag-aangkat at murang pagbebenta ng produkto ang Bell Trade Act.",
    "source": "Kalagayang Pampulitika (p. 1)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Mga Kontrobersya",
    "questionType": "analysis",
    "question": "Alin sa mga argumento ang batay sa \"paglabag sa kalayaang pananampalataya\"?",
    "choices": {
      "A": "Masyadong mahal ang pagpapalimbag at pamamahagi ng mga nobela ni Rizal",
      "B": "Hindi pa raw kilala si Rizal ng karamihan sa mga kabataang Pilipino",
      "C": "Labag sa kalayaan ng estudyante ang sapilitang pagbabasa ng akdang salungat sa kanyang relihiyon",
      "D": "Walang sapat na kopya ng mga nobela sa mga silid-aklatan ng paaralan"
    },
    "correctAnswer": "C",
    "explanation": "Ayon sa argumentong ito, ang sapilitang pagbabasa ng akdang salungat sa relihiyon at paniniwala ay paglabag sa kalayaan ng estudyante.",
    "source": "Mga Kontrobersya: Paglabag sa Kalayaang Pananampalataya (p. 2)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Layunin ng Batas Rizal",
    "questionType": "analysis",
    "question": "Alin ang HINDI layunin ng R.A. 1425?",
    "choices": {
      "A": "Panatilihing buhay ang kasaysayan sa isip at puso ng kabataan",
      "B": "Palitan ang pagtuturo ng relihiyon sa mga paaralan",
      "C": "Hubugin ang moral na karakter at disiplina ng kabataan",
      "D": "Hubugin ang nasyonalismo at patriotismo ng kabataan"
    },
    "correctAnswer": "B",
    "explanation": "Kabilang sa mga layunin ang pagbibigay-karangalan sa mga bayani, paghubog ng nasyonalismo, pagpapanatili ng kasaysayan at paghubog ng moral na karakter. Nililinaw pa ng Seksyon 4 na hindi nito ipinagbabawal ang pagtuturo ng relihiyon.",
    "source": "Layunin (p. 2); Seksyon 4 (p. 3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pinagmulan",
    "questionType": "analysis",
    "question": "Alin ang tamang paghahambing ng papel nina Claro M. Recto at Jose P. Laurel sa Batas Rizal?",
    "choices": {
      "A": "Si Recto ang pangunahing may-akda, habang si Laurel, bilang chairman ng Committee on Education, ang sumuporta at nagtanggol sa panukala",
      "B": "Parehong tumutol sina Recto at Laurel sa panukalang batas dahil sa pagtutol ng Simbahan",
      "C": "Si Recto ang lumagda sa batas, habang si Laurel ang nagpatupad nito noong Agosto 1956",
      "D": "Si Laurel ang pangunahing may-akda, habang si Recto ang lumagda rito bilang pangulo ng bansa"
    },
    "correctAnswer": "A",
    "explanation": "Si Recto ang nagsulong at pangunahing may-akda. Sinuportahan at ipinagtanggol ito ni Laurel bilang chairman ng Committee on Education. Si Magsaysay ang lumagda.",
    "source": "Batas Rizal: Pinagmulan (p. 1–3)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Social Class",
    "questionType": "analysis",
    "question": "Isang Espanyol na ipinanganak sa Madrid at isang Espanyol na ipinanganak sa Maynila. Paano sila uuriin?",
    "choices": {
      "A": "Parehong Principalia",
      "B": "Insular ang ipinanganak sa Madrid, at Peninsular ang ipinanganak sa Maynila",
      "C": "Peninsular ang ipinanganak sa Madrid, at Insular ang ipinanganak sa Maynila",
      "D": "Parehong Ilustrado"
    },
    "correctAnswer": "C",
    "explanation": "Ang Peninsulares ay ipinanganak sa Espanya, at ang Insulares ay ipinanganak sa labas nito, tulad ng Pilipinas.",
    "source": "Kategorya VI: Social Class (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Komisyon sa Pagpili ng Bayani",
    "questionType": "analysis",
    "question": "Aling dalawang kandidatong bayani ang parehong namatay sa tuberculosis?",
    "choices": {
      "A": "Marcelo H. del Pilar at Antonio Luna",
      "B": "Emilio Jacinto at Jose Rizal",
      "C": "Marcelo H. del Pilar at Graciano Lopez Jaena",
      "D": "Antonio Luna at Emilio Jacinto"
    },
    "correctAnswer": "C",
    "explanation": "Sa tuberculosis namatay sina del Pilar at Lopez Jaena. Malaria ang ikinamatay ni Jacinto, marahas ang pagkamatay ni Luna, at binaril si Rizal sa Bagumbayan.",
    "source": "Mga Kandidatong Bayani (p. 6)"
  },
  {
    "subject": "GNED 09 - Life and Works of Rizal",
    "topic": "Batas Rizal: Pinagmulan",
    "questionType": "analysis",
    "question": "Batay sa kalagayang pangkultura noong panahong iyon, bakit mahalaga kay Recto na maituro ang buhay at gawa ni Rizal?",
    "choices": {
      "A": "Para suportahan ang Bell Trade Act at Parity Rights na ipinatupad noon",
      "B": "Para itaguyod ang kulturang Amerikano sa pananamit at pamumuhay ng mga kabataan",
      "C": "Para palitan ang pag-aaral ng relihiyon sa lahat ng paaralan at kolehiyo",
      "D": "Para itanim ang nasyonalismo at ipaalala ang sakripisyo ng mga bayani, habang laganap ang impluwensya ng mga mananakop"
    },
    "correctAnswer": "D",
    "explanation": "Laganap noon ang kulturang Amerikano. Layunin ni Recto na ipakilala si Rizal sa kabataan, ipaalala ang sakripisyo ng mga bayani, at itanim ang nasyonalismo.",
    "source": "Kalagayang Pang-kultura at Nagsulong na Maipatupad (p. 1)"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Legal Instruments",
    "questionType": "knowledge",
    "question": "Which law protects women and children from physical, psychological, sexual and economic abuse by partners or family members?",
    "choices": {
      "A": "RA 9262",
      "B": "RA 7877",
      "C": "RA 9710",
      "D": "RA 6725"
    },
    "correctAnswer": "A",
    "explanation": "RA 9262 is the Anti-Violence Against Women and Their Children Act of 2004, which provides protection orders and penalties for abusers.",
    "source": "Introduction: Legal Instruments"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Legal Instruments",
    "questionType": "knowledge",
    "question": "Which law is the Anti-Sexual Harassment Act of 1995?",
    "choices": {
      "A": "RA 7877",
      "B": "RA 9262",
      "C": "RA 8353",
      "D": "RA 7192"
    },
    "correctAnswer": "A",
    "explanation": "RA 7877, approved by President Fidel V. Ramos, prevents and punishes sexual harassment in workplaces, schools and training institutions.",
    "source": "Introduction: Legal Instruments"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Legal Instruments",
    "questionType": "knowledge",
    "question": "Which law is the Magna Carta for Women of 2009?",
    "choices": {
      "A": "RA 7192",
      "B": "RA 6725",
      "C": "RA 8353",
      "D": "RA 9710"
    },
    "correctAnswer": "D",
    "explanation": "RA 9710 promotes gender equality by guaranteeing women's rights in education, employment, health care and political participation.",
    "source": "Introduction: Legal Instruments"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Gender Role Theories",
    "questionType": "knowledge",
    "question": "Who first coined the term \"gender role\" in 1955?",
    "choices": {
      "A": "Judith Butler",
      "B": "Talcott Parsons",
      "C": "Robert Stoller",
      "D": "John Money"
    },
    "correctAnswer": "D",
    "explanation": "John Money coined \"gender role\" in 1955 and used it instead of \"sex role.\"",
    "source": "Lesson 3: Prevailing and Current Gender Perspective"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Society",
    "questionType": "knowledge",
    "question": "Who differentiated societies into four levels based on technology, communication and economy?",
    "choices": {
      "A": "Margaret Mead",
      "B": "Gerhard Lenski",
      "C": "John Money",
      "D": "Morton H. Fried and Elman Service"
    },
    "correctAnswer": "B",
    "explanation": "Lenski, an American sociologist, classified societies into four levels: hunters and gatherers, simple agricultural, advanced agricultural and industrial.",
    "source": "Lesson 1: Four Levels of Society"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Rationale of GAD",
    "questionType": "knowledge",
    "question": "Under the General Appropriations Act, at least how much of a government agency's budget should go to its GAD program?",
    "choices": {
      "A": "25%",
      "B": "5%",
      "C": "1%",
      "D": "10%"
    },
    "correctAnswer": "B",
    "explanation": "Under compliance, the GAA requires a GAD program with at least 5% of the budget.",
    "source": "Introduction: Rationale of GAD"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Legal Instruments",
    "questionType": "knowledge",
    "question": "Which provision of the Philippine Constitution recognizes the role of women in nation-building and ensures equality of women and men before the law?",
    "choices": {
      "A": "Article XIV, Section 2",
      "B": "Article II, Section 1",
      "C": "Article II, Section 14",
      "D": "Article III, Section 1"
    },
    "correctAnswer": "C",
    "explanation": "Article II, Section 14 is the Constitution's gender equality provision.",
    "source": "Introduction: Legal Instruments"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Powers of the State",
    "questionType": "knowledge",
    "question": "Which fundamental power lets the government make laws to protect public health, safety, morals and general welfare?",
    "choices": {
      "A": "Power of taxation",
      "B": "Sovereignty",
      "C": "Power of eminent domain",
      "D": "Police power"
    },
    "correctAnswer": "D",
    "explanation": "Police power is the authority to make laws protecting public health, safety, morals and general welfare.",
    "source": "Lesson 1: Fundamental Powers of a State"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "GAD Historical Background",
    "questionType": "knowledge",
    "question": "Where was the First World Conference for Women held?",
    "choices": {
      "A": "United States",
      "B": "Mexico",
      "C": "Japan",
      "D": "Philippines"
    },
    "correctAnswer": "B",
    "explanation": "The First World Conference for Women was held in Mexico, during the 70s–80s phase of GAD history.",
    "source": "Introduction: GAD Historical Background"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Forms of Sexism",
    "questionType": "knowledge",
    "question": "Which form of sexism holds both hostile and benevolent views at the same time?",
    "choices": {
      "A": "Benevolent sexism",
      "B": "Ambivalent sexism",
      "C": "Hostile sexism",
      "D": "Discrimination"
    },
    "correctAnswer": "B",
    "explanation": "Ambivalent sexism holds hostile (negative) and benevolent (positive but stereotypical) views simultaneously.",
    "source": "Introduction: Forms of Sexism"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Forms of Sexism",
    "questionType": "situational",
    "question": "A teacher assigns all decorating tasks to female students because \"girls are naturally caring and artistic.\" What does this show?",
    "choices": {
      "A": "Benevolent sexism",
      "B": "Gender sensitivity",
      "C": "Hostile sexism",
      "D": "Ambivalent sexism"
    },
    "correctAnswer": "A",
    "explanation": "Benevolent sexism is a positive but stereotypical view of women. It sounds kind, but it still limits people based on sex.",
    "source": "Introduction: Forms of Sexism"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Prejudice and Discrimination",
    "questionType": "situational",
    "question": "A company openly rejects a qualified applicant only because she is a woman. Which concept does this action show?",
    "choices": {
      "A": "Prejudice",
      "B": "Stereotype",
      "C": "Discrimination",
      "D": "Gender sensitivity"
    },
    "correctAnswer": "C",
    "explanation": "Discrimination is overt negative behavior toward a person based on group membership. Prejudice is only an attitude.",
    "source": "Introduction: Prejudice vs. Discrimination"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Legal Instruments",
    "questionType": "situational",
    "question": "A student receives repeated unwanted sexual advances from an instructor at school. Which law most directly addresses this?",
    "choices": {
      "A": "RA 9262",
      "B": "RA 8353",
      "C": "RA 7192",
      "D": "RA 7877"
    },
    "correctAnswer": "D",
    "explanation": "RA 7877 prevents and punishes sexual harassment in workplaces, schools and training institutions. RA 9262 covers abuse by partners or family members.",
    "source": "Introduction: Legal Instruments"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Powers of the State",
    "questionType": "situational",
    "question": "The government takes part of a private lot to build a public road and pays the owner fair compensation. Which power is this?",
    "choices": {
      "A": "Police power",
      "B": "Power of eminent domain",
      "C": "Power of taxation",
      "D": "Sovereignty"
    },
    "correctAnswer": "B",
    "explanation": "Eminent domain is the right to take private property for public use, with fair compensation.",
    "source": "Lesson 1: Fundamental Powers of a State"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Gender Socialization",
    "questionType": "situational",
    "question": "A boy is teased by classmates for playing with dolls because \"that's only for girls.\" Which agent of gender socialization is at work?",
    "choices": {
      "A": "Church/Religion",
      "B": "Parents/Family",
      "C": "Peers",
      "D": "Media"
    },
    "correctAnswer": "C",
    "explanation": "Peers tell a child which behaviors are or aren't appropriate for their gender.",
    "source": "Lesson 2: Agents of Gender Socialization"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Rationale of GAD",
    "questionType": "situational",
    "question": "A local government sets aside 5% of its budget for a GAD program because the General Appropriations Act requires it. Which rationale of GAD is this?",
    "choices": {
      "A": "Compliance",
      "B": "Obligation",
      "C": "Mainstreaming",
      "D": "Commitment"
    },
    "correctAnswer": "A",
    "explanation": "Compliance refers to the GAA requirement of a GAD program with at least 5% of the budget.",
    "source": "Introduction: Rationale of GAD"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Categories of Society",
    "questionType": "situational",
    "question": "A community has a stratified structure led by a chieftain. In Fried and Service's classification, what type of society is this?",
    "choices": {
      "A": "Tribal society",
      "B": "Hunter-gatherer band",
      "C": "Civilization",
      "D": "Chiefdom"
    },
    "correctAnswer": "D",
    "explanation": "Chiefdoms have stratified structures led by chieftains. Civilizations have complex hierarchies and institutional governments.",
    "source": "Lesson 1: Four Categories of Society"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Levels of Society",
    "questionType": "situational",
    "question": "A community uses machinery and advanced technology in production. In Lenski's levels, what kind of society is this?",
    "choices": {
      "A": "Simple agricultural",
      "B": "Industrial",
      "C": "Hunters and gatherers",
      "D": "Advanced agricultural"
    },
    "correctAnswer": "B",
    "explanation": "Industrial societies use machinery and advanced technology in production.",
    "source": "Lesson 1: Four Levels of Society"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Gender and Sexuality",
    "questionType": "situational",
    "question": "A classmate shares that their gender identity may change over time or in different settings. Which term from the reviewer describes this?",
    "choices": {
      "A": "Genderfluid",
      "B": "Intersex",
      "C": "Asexual",
      "D": "Heterosexual"
    },
    "correctAnswer": "A",
    "explanation": "Genderfluid describes individuals whose gender identity may change over time or in different contexts. Intersex refers to sex characteristics, not identity.",
    "source": "Lesson 2: Forms of Sexual Orientation and Gender Definitions"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Gender Socialization",
    "questionType": "situational",
    "question": "A cartoon series always shows mothers cooking and fathers going to work. Which agent of gender socialization is this?",
    "choices": {
      "A": "Church/Religion",
      "B": "Peers",
      "C": "Media",
      "D": "Teachers/School"
    },
    "correctAnswer": "C",
    "explanation": "Media teaches children what it means to be a boy or a girl and can reinforce gender stereotypes.",
    "source": "Lesson 2: Agents of Gender Socialization"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "WID, WAD and GAD",
    "questionType": "analysis",
    "question": "Which statement best describes how the GAD approach differs from WID and WAD?",
    "choices": {
      "A": "GAD focuses only on women's economic roles and their right to development",
      "B": "GAD was developed before WID and WAD as the very first development approach",
      "C": "GAD looks at how society assigns roles, responsibilities and expectations to both men and women",
      "D": "GAD rejects people-centered development in favor of economic growth alone"
    },
    "correctAnswer": "C",
    "explanation": "GAD was developed in the 1980s as an alternative to WID and WAD. It is not specifically about women but about how society assigns roles to both men and women.",
    "source": "Introduction: WID, WAD and GAD"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Gender vs. Sex",
    "questionType": "analysis",
    "question": "Which statement describes sex rather than gender?",
    "choices": {
      "A": "A person may define it for themselves",
      "B": "It is a social construction shaped by sociocultural influences",
      "C": "It may look different from one society to another",
      "D": "It is a biological distinction we inherit, and it remains unchanged"
    },
    "correctAnswer": "D",
    "explanation": "Sex is the biological distinction of male and female that we inherit. Gender is socially constructed and varies across societies.",
    "source": "Introduction: Gender vs. Sex"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Prejudice and Discrimination",
    "questionType": "analysis",
    "question": "What is the key difference between prejudice and discrimination?",
    "choices": {
      "A": "Prejudice is a behavior, while discrimination is only a feeling",
      "B": "Prejudice is an unreasonable attitude, while discrimination is an overt negative behavior",
      "C": "Both refer only to positive views of a group",
      "D": "Discrimination is a baseless assumption, while prejudice is a law"
    },
    "correctAnswer": "B",
    "explanation": "Prejudice is a set of unreasonable, usually unfavorable attitudes toward a group. Discrimination is overt negative behavior based on group membership.",
    "source": "Introduction: Prejudice vs. Discrimination"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Social Theories of Gender",
    "questionType": "analysis",
    "question": "A theorist argues that men fill instrumental roles and women fill expressive roles, which keeps society stable. Which theory is this?",
    "choices": {
      "A": "Conflict theory",
      "B": "Symbolic interactionist theory",
      "C": "Functionalist theory",
      "D": "Feminist theory"
    },
    "correctAnswer": "C",
    "explanation": "Functionalist theory says men fill instrumental roles and women expressive roles to promote social stability. Conflict theory focuses on how gender biases lead to inequality.",
    "source": "Lesson 3: Social Theories of Gender"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Gender Role Theories",
    "questionType": "analysis",
    "question": "A sociologist argues that gender is fluid, not dichotomous, and that people create gender, which in turn defines them. Whose view is this?",
    "choices": {
      "A": "Judith Butler",
      "B": "Sandra Lipsitz Bem",
      "C": "Talcott Parsons",
      "D": "Gerhard Lenski"
    },
    "correctAnswer": "A",
    "explanation": "Judith Butler (1990) said gender is fluid rather than dichotomous, and that people create gender, which then defines people.",
    "source": "Lesson 3: Theories on Gender Role"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Gender Role Theories",
    "questionType": "analysis",
    "question": "A child automatically sorts toys, colors and activities into \"for boys\" and \"for girls.\" Which theory best explains this?",
    "choices": {
      "A": "Parsons' nuclear family model",
      "B": "Butler's view of gender as fluid",
      "C": "Functionalist theory",
      "D": "Bem's gender schema theory"
    },
    "correctAnswer": "D",
    "explanation": "Bem's gender schema theory explains how people spontaneously sort attributes and behaviors into masculine and feminine categories.",
    "source": "Lesson 3: Theories on Gender Role"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Development Goals",
    "questionType": "analysis",
    "question": "Gender equality appears in both the Millennium Development Goals and the Sustainable Development Goals. Which goal numbers are these?",
    "choices": {
      "A": "MDG 3 and SDG 5",
      "B": "MDG 5 and SDG 3",
      "C": "MDG 1 and SDG 1",
      "D": "MDG 3 and SDG 10"
    },
    "correctAnswer": "A",
    "explanation": "MDG 3 is to promote gender equality and empower women, and SDG 5 is gender equality.",
    "source": "Introduction: Rationale of GAD – Commitment"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Social Construction of Gender",
    "questionType": "analysis",
    "question": "Why does the reviewer say gender is \"always in flux\"?",
    "choices": {
      "A": "Gender is biologically fixed at birth and cannot be changed by society",
      "B": "Gender is understood the same way in every culture and time period",
      "C": "Gender norms are learned through socialization and change over a lifetime and across time and place",
      "D": "Gender is inherited from parents, so it never changes over a lifetime"
    },
    "correctAnswer": "C",
    "explanation": "Gender norms are learned from birth through socialization, gender experiences evolve over a lifetime, and gender varies across time and place.",
    "source": "Lesson 3: Social Construction of Gender"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "GAD Mainstreaming",
    "questionType": "analysis",
    "question": "A planner says, \"Gender mainstreaming just means adding a women's component to our existing programs.\" Based on the reviewer, why is this wrong?",
    "choices": {
      "A": "It is wrong, because mainstreaming applies only to the private sector",
      "B": "Mainstreaming integrates gender into development planning in all sectors, not just adding a women's component",
      "C": "It is correct, because the UN defines mainstreaming that way",
      "D": "It is wrong, because mainstreaming excludes women from planning"
    },
    "correctAnswer": "B",
    "explanation": "The UN (2010) said gender mainstreaming is not about adding a \"woman's component\" to existing activities. It means integrating gender into development planning in all sectors.",
    "source": "Introduction: Fundamental Concepts; Lesson 3: GAD Mainstreaming in the Philippines"
  },
  {
    "subject": "GNED 10 - Gender and Society",
    "topic": "Elements of a State",
    "questionType": "analysis",
    "question": "A group has people, a defined territory and its own government, but another country controls all its laws and decisions. Which element of a state is it missing?",
    "choices": {
      "A": "Sovereignty",
      "B": "Government",
      "C": "Territory",
      "D": "People"
    },
    "correctAnswer": "A",
    "explanation": "Sovereignty is the supreme power to govern without interference from other countries. Without it, the group is not a full state.",
    "source": "Lesson 1: Four Elements of State"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pakikipaglaban para sa Wikang Filipino",
    "questionType": "knowledge",
    "question": "Sino ang lumagda sa CHED Memorandum Order (CMO) Blg. 20, S. 2013?",
    "choices": {
      "A": "Louis Allen",
      "B": "Patricia Licuanan",
      "C": "Keith Davis",
      "D": "Edward Tylor"
    },
    "correctAnswer": "B",
    "explanation": "Nilagdaan ni Patricia Licuanan ang CMO Blg. 20 noong 2013, na nag-alis sa Filipino sa college GE subjects.",
    "source": "1: Isyu – CMO Blg. 20, S. 2013"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pakikipaglaban para sa Wikang Filipino",
    "questionType": "knowledge",
    "question": "Ano ang Tanggol Wika?",
    "choices": {
      "A": "Panukalang batas na nagtatakda ng hindi bababa sa 9 units ng Filipino",
      "B": "Desisyon ng Korte Suprema noong 2019 na nagpatibay sa CMO Blg. 20",
      "C": "Samahang naglalayong gawing 12 units ang Filipino bilang core course",
      "D": "Alyansa ng mga guro mula sa iba't ibang unibersidad na nanawagang ibalik ang Filipino"
    },
    "correctAnswer": "D",
    "explanation": "Ang Tanggol Wika (2014) ay alyansa ng mga guro na nanawagang ibalik ang Filipino, rebisahin ang CMO 20, at isulong ang makabayang edukasyon.",
    "source": "1: Mga Organisasyong Lumaban"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pakikipaglaban para sa Wikang Filipino",
    "questionType": "knowledge",
    "question": "Ilang units ng Filipino ang layunin ng PSLLF na gawing mandatory core course?",
    "choices": {
      "A": "9 units",
      "B": "12 units",
      "C": "3 units",
      "D": "6 units"
    },
    "correctAnswer": "B",
    "explanation": "Layunin ng PSLLF na gawing mandatory core course ang Filipino (12 units). Ang 9 units ay mula sa Panukalang Batas 8954.",
    "source": "1: Mga Organisasyong Lumaban – PSLLF"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Kultura at Komunikasyon",
    "questionType": "knowledge",
    "question": "Ayon kay Edward Tylor, ano ang kultura?",
    "choices": {
      "A": "Kabuuan ng ugali, paniniwala at kaalaman",
      "B": "Pagkakaunawaan ng nagpapadala at tumatanggap",
      "C": "Pagpapasa ng impormasyon mula sa isa tungo sa iba",
      "D": "Paglikha ng unawaan sa pagitan ng mga tao"
    },
    "correctAnswer": "A",
    "explanation": "Para kay Tylor, ang kultura ay kabuuan ng ugali, paniniwala at kaalaman. Ang ibang pagpipilian ay depinisyon ng komunikasyon nina Allen, Davis at Keyton.",
    "source": "2: Kultura at Komunikasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Komunikasyong Pilipino",
    "questionType": "knowledge",
    "question": "Aling uri ng pahiwatig ang may kasamang puna?",
    "choices": {
      "A": "Paramdam",
      "B": "Papansin",
      "C": "Padaplis",
      "D": "Pasaring"
    },
    "correctAnswer": "D",
    "explanation": "Ang pasaring ay pahiwatig na may puna. Ang paramdam ay di-tuwirang signal, ang papansin ay naghahanap ng atensyon, at ang padaplis ay pahapyaw.",
    "source": "2: Mga Uri ng Pahiwatig"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Di-berbal na Komunikasyon",
    "questionType": "knowledge",
    "question": "Anong uri ng di-berbal na komunikasyon ang tumutukoy sa tono ng boses?",
    "choices": {
      "A": "Paralinggwistiko",
      "B": "Proksemika",
      "C": "Kinesika",
      "D": "Chronemics"
    },
    "correctAnswer": "A",
    "explanation": "Ang paralinggwistiko ay tono ng boses. Espasyo ang proksemika, galaw ng katawan ang kinesika, at oras ang chronemics.",
    "source": "2: Di-berbal na Komunikasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pagpili ng Batis",
    "questionType": "knowledge",
    "question": "Alin ang halimbawa ng hanguang tersyarya?",
    "choices": {
      "A": "Talaarawan",
      "B": "Iskolarling aklat",
      "C": "Datos mula sa eksperimento",
      "D": "Ensayklopidya"
    },
    "correctAnswer": "D",
    "explanation": "Naglalagom ng impormasyon ang hanguang tersyarya, tulad ng ensayklopidya. Primarya ang talaarawan at datos ng eksperimento, at sekondarya ang iskolarling aklat.",
    "source": "4: Pagpili ng Batis o Hanguan ng Impormasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Anyo ng Akademikong Sulatin",
    "questionType": "knowledge",
    "question": "Sa anong panauhan isinusulat ang bionote?",
    "choices": {
      "A": "Halo ng una at ikalawang panauhan",
      "B": "Ikatlong panauhan",
      "C": "Unang panauhan",
      "D": "Ikalawang panauhan"
    },
    "correctAnswer": "B",
    "explanation": "Maikli, direkta at nasa ikatlong panauhan ang bionote.",
    "source": "5: Bionote"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Sitwasyong Pangkomunikasyon",
    "questionType": "knowledge",
    "question": "Aling sitwasyong pangkomunikasyon ang nakatuon sa iisang tiyak na paksa lamang?",
    "choices": {
      "A": "Forum",
      "B": "Simposyum",
      "C": "Kongreso",
      "D": "Kumperensya"
    },
    "correctAnswer": "C",
    "explanation": "Isang tiyak na paksa lang ang tinatalakay sa kongreso. Pormal at maraming paksa ang kumperensya.",
    "source": "3: Forum, Simposyum, Kumperensya, Kongreso"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Antas ng Komunikasyon",
    "questionType": "knowledge",
    "question": "Ilan ang karaniwang miyembro sa pangkatang komunikasyon?",
    "choices": {
      "A": "Higit sa 50",
      "B": "2",
      "C": "3–15",
      "D": "1"
    },
    "correctAnswer": "C",
    "explanation": "Ang pangkatang komunikasyon ay karaniwang may 3–15 miyembro na may komong layunin.",
    "source": "3: Antas ng Komunikasyon – Pangkatang Komunikasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Komunikasyong Pilipino",
    "questionType": "situational",
    "question": "Sadyang nagpo-post si Mika ng malungkot na status para mapansin siya ng mga kaibigan. Anong uri ng pahiwatig ito?",
    "choices": {
      "A": "Padaplis",
      "B": "Papansin",
      "C": "Pasaring",
      "D": "Pabilin"
    },
    "correctAnswer": "B",
    "explanation": "Ang papansin ay pahiwatig na naghahanap ng atensyon.",
    "source": "2: Mga Uri ng Pahiwatig"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Elemento ng Komunikasyon",
    "questionType": "situational",
    "question": "Paulit-ulit na nawawala ang signal sa online class kaya hindi marinig ang guro. Anong uri ng sagabal ito?",
    "choices": {
      "A": "Sikolohikal",
      "B": "Teknolohikal",
      "C": "Pisikal",
      "D": "Semantiko"
    },
    "correctAnswer": "B",
    "explanation": "Ang teknolohikal na sagabal ay galing sa signal o internet.",
    "source": "2: Uri ng Sagabal"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Kultura at Komunikasyon",
    "questionType": "situational",
    "question": "Pinag-usapan ng buong pamilya kung saang kolehiyo mag-aaral si Ana bago siya nagpasya. Anong uri ng lipunan ang ipinapakita?",
    "choices": {
      "A": "Kolektibo",
      "B": "Indibidwalistiko",
      "C": "Low context",
      "D": "Pormal"
    },
    "correctAnswer": "A",
    "explanation": "Sa kolektibong lipunan, pamilya o grupo muna (\"tayo\" mindset) at group decision ang umiiral.",
    "source": "2: Uri ng Lipunan"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Sitwasyong Pangkomunikasyon",
    "questionType": "situational",
    "question": "Walong estudyante ang nakaupo nang pabilog kasama ang isang facilitator at isang tagatala para malayang magpalitan ng ideya. Anong sitwasyon ito?",
    "choices": {
      "A": "Kongreso sa isang tiyak na paksa",
      "B": "Asembliya ng buong organisasyon",
      "C": "Roundtable / Small Group Discussion",
      "D": "Lektyur ng isang eksperto"
    },
    "correctAnswer": "C",
    "explanation": "Ang roundtable ay maliit na grupo (hanggang 10), may facilitator, pabilog ang ayos, at may tagatala.",
    "source": "3: Roundtable / Small Group Discussion"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Sitwasyong Pangkomunikasyon",
    "questionType": "situational",
    "question": "Nagdaos ang isang kumpanya ng aktibidad na may lecture at sinundan ng hands-on na pagsasanay. Anong sitwasyon ito?",
    "choices": {
      "A": "Simposyum ng mga eksperto",
      "B": "Regular na pulong",
      "C": "Seminar-Worksyap",
      "D": "Forum sa isang isyu"
    },
    "correctAnswer": "C",
    "explanation": "Kombinasyon ng lecture at training ang seminar-worksyap.",
    "source": "3: Lektyur, Seminar at Worksyap"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pagsusuri ng Impormasyon",
    "questionType": "situational",
    "question": "May nakita kang viral na post na nagsasabing libre na ang lahat ng bayarin sa kolehiyo. Ayon sa 7 hakbang sa fact-checking, ano ang unang dapat gawin?",
    "choices": {
      "A": "Magbasa ng aklat tungkol dito",
      "B": "Humingi ng ebidensya",
      "C": "Kumonsulta agad sa eksperto",
      "D": "Maghanap sa deep web"
    },
    "correctAnswer": "B",
    "explanation": "Ang unang hakbang ay humingi ng ebidensya. Kasunod nito ang paghahanap sa ginawa ng ibang fact-checkers at iba pa.",
    "source": "4: 7 Hakbang sa Fact-Checking"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Anyo ng Akademikong Sulatin",
    "questionType": "situational",
    "question": "Sumulat si Jomar ng papel na naglalahad ng kanyang paninindigan sa jeepney modernization, may malinaw na argumento at ebidensya. Anong anyo ito?",
    "choices": {
      "A": "Abstrak",
      "B": "Posisyong papel",
      "C": "Bionote",
      "D": "Replektibong sanaysay"
    },
    "correctAnswer": "B",
    "explanation": "Naglalahad ng paninindigan sa isang isyu ang posisyong papel, gamit ang malinaw na argumento at ebidensya.",
    "source": "5: Posisyong Papel"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Anyo ng Akademikong Sulatin",
    "questionType": "situational",
    "question": "Humihingi ng pondo sa barangay ang isang grupo ng estudyante para sa clean-up drive. Naglagay sila ng rasyonal, layunin, pamamaraan, badyet at benepisyo. Anong anyo ito?",
    "choices": {
      "A": "Sintesis o buod",
      "B": "Talumpating panghikayat",
      "C": "Panukalang proyekto",
      "D": "Abstrak ng pananaliksik"
    },
    "correctAnswer": "C",
    "explanation": "Ang panukalang proyekto ay planong inihahain para maaprubahan, na may rasyonal, layunin, pamamaraan, badyet at benepisyo.",
    "source": "5: Panukalang Proyekto"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pag-uugnay-ugnay ng Impormasyon",
    "questionType": "situational",
    "question": "Gusto mong ipakita ang pagkakatulad at pagkakaiba ng dalawang paksa. Aling graphic organizer ang pinakaangkop?",
    "choices": {
      "A": "Timeline",
      "B": "Organizational Chart",
      "C": "Flowchart",
      "D": "Venn Diagram"
    },
    "correctAnswer": "D",
    "explanation": "Angkop ang Venn Diagram sa ugnayang pagkakatulad at pagkakaiba.",
    "source": "4: Pag-uugnay-ugnay ng Impormasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Di-berbal na Komunikasyon",
    "questionType": "situational",
    "question": "Sobrang lapit tumayo ng kausap mo kaya naiilang ka. Anong uri ng di-berbal na komunikasyon ang sangkot?",
    "choices": {
      "A": "Proksemika",
      "B": "Paralinggwistiko",
      "C": "Kinesika",
      "D": "Chronemics"
    },
    "correctAnswer": "A",
    "explanation": "Tungkol sa paggamit ng espasyo ang proksemika.",
    "source": "2: Di-berbal na Komunikasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pakikipaglaban para sa Wikang Filipino",
    "questionType": "analysis",
    "question": "Alin ang pangunahing argumento ng mga tumutol sa CMO Blg. 20?",
    "choices": {
      "A": "Sa kolehiyo nahuhubog ang intelektwalisasyon ng wika, at ayon sa 1987 Konstitusyon ay dapat paunlarin ang Filipino",
      "B": "Dapat ilipat ang lahat ng asignaturang Filipino sa Senior High dahil sa K-12",
      "C": "Pinagtibay na ito ng Korte Suprema kaya wala nang dapat pang tutulan dito",
      "D": "Sapat nang gamitin ang Filipino bilang midyum kahit hindi na hiwalay na asignatura"
    },
    "correctAnswer": "A",
    "explanation": "Ayon sa mga tumutol, sa kolehiyo nahuhubog ang intelektwalisasyon ng wika, at itinatakda ng 1987 Konstitusyon na dapat paunlarin ang Filipino.",
    "source": "1: Mga Organisasyong Lumaban"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pakikipaglaban para sa Wikang Filipino",
    "questionType": "analysis",
    "question": "Bakit hindi sapat na gamitin lang ang Filipino bilang midyum ng pagtuturo?",
    "choices": {
      "A": "Dahil hindi na ginagamit ang Filipino sa Senior High",
      "B": "Dahil mas mahalaga ang Ingles sa lahat ng asignatura",
      "C": "Dahil isang disiplina rin ang Filipino at tagapaglikha ng kaalamang maka-Pilipino",
      "D": "Dahil ipinagbawal ito ng 1987 Konstitusyon"
    },
    "correctAnswer": "C",
    "explanation": "Ayon sa reviewer, hindi lang midyum ng pagtuturo ang Filipino. Isa itong disiplina at tagapaglikha ng kaalamang maka-Pilipino.",
    "source": "1: Ang Filipino ay..."
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pagsusuri ng Batis",
    "questionType": "analysis",
    "question": "Alin ang pinakamapagkakatiwalaang sanggunian batay sa mga indikasyon ng reliability?",
    "choices": {
      "A": "Viral na post na walang nakasaad na awtor",
      "B": "Blog na walang petsa at walang sanggunian",
      "C": "Artikulong peer-reviewed mula sa reputableng tagalimbag, napapanahon at may bibliyograpiya",
      "D": "Website na walang kilalang sponsor at maraming mali sa gramatika"
    },
    "correctAnswer": "C",
    "explanation": "Kabilang sa indikasyon ng reliability ang reputableng tagalimbag, peer review, napapanahon, may bibliyograpiya at maayos ang pagkakasulat.",
    "source": "4: Pagsusuri ng Batis – Mga Indikasyon ng Reliability"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pagpili ng Batis",
    "questionType": "analysis",
    "question": "Ginamit ni Bea ang isang artikulo sa pahayagan bilang pangunahing ebidensya ng kanyang thesis. Ano ang pinakaangkop na puna?",
    "choices": {
      "A": "Tersyarya ang pahayagan kaya mahina itong ebidensya; mas mainam ang primarya o sekondarya",
      "B": "Mali siya, dahil bawal gumamit ng anumang nakalimbag na sanggunian",
      "C": "Tama siya, dahil tersyarya ang pinakamatibay na uri ng ebidensya sa thesis",
      "D": "Tama siya, dahil primaryang hanguan ang lahat ng artikulo sa pahayagan"
    },
    "correctAnswer": "A",
    "explanation": "Ayon sa reviewer, tersyarya ang pahayagan. Para ito sa pangkalahatang mambabasa at hindi gaanong mapagkakatiwalaan bilang ebidensya.",
    "source": "4: Hanguang Tersyarya"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pagbubuod ng Impormasyon",
    "questionType": "analysis",
    "question": "Alin ang katangian ng maayos na buod?",
    "choices": {
      "A": "Nakatuon sa argumento at hindi nagdadagdag ng sariling interpretasyon",
      "B": "Mas mahaba kaysa sa orihinal na teksto",
      "C": "Naglalagay ng sariling opinyon para mas kawili-wili",
      "D": "Binabago ang kahulugan para mas madaling basahin"
    },
    "correctAnswer": "A",
    "explanation": "Ang maayos na buod ay nakatuon sa argumento, hindi nagdadagdag ng interpretasyon, at hindi nagbabago ng kahulugan. Mas maikli rin ito kaysa sa orihinal.",
    "source": "4: Pagbubuod ng Impormasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Anyo ng Akademikong Sulatin",
    "questionType": "analysis",
    "question": "Pinagsama ni Leo ang mga ideya mula sa limang pag-aaral para makabuo ng bagong pananaw. Anong anyo ng akademikong sulatin ito?",
    "choices": {
      "A": "Sintesis",
      "B": "Replektibong sanaysay",
      "C": "Abstrak",
      "D": "Bionote"
    },
    "correctAnswer": "A",
    "explanation": "Pinagsasama ng sintesis ang ideya mula sa iba't ibang sanggunian para makabuo ng bagong kaalaman o pananaw. Ang abstrak ay buod ng iisang pananaliksik.",
    "source": "5: Sintesis / Buod"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Kultura at Komunikasyon",
    "questionType": "analysis",
    "question": "Sa halip na sabihing \"Hindi,\" sinabi ni Joy sa kaibigan, \"Pag-iisipan ko muna,\" para hindi ito masaktan. Anong uri ng kultura sa komunikasyon ang ipinapakita?",
    "choices": {
      "A": "Pormal na komunikasyon",
      "B": "Low context",
      "C": "Indibidwalistiko",
      "D": "High context"
    },
    "correctAnswer": "D",
    "explanation": "Di-tuwiran ang pagsasalita sa high context na kultura dahil mahalaga ang damdamin at pahiwatig. Ganito ang kulturang Pilipino.",
    "source": "2: Uri ng Kultura"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Kahalagahan ng Komunikasyon",
    "questionType": "analysis",
    "question": "Ayon sa reviewer, ang tagumpay ng EDSA 1986 ay halimbawa ng aling kahalagahan ng komunikasyon?",
    "choices": {
      "A": "Nag-uudyok ng panlipunang ugnayan",
      "B": "Humuhubog sa pananaw at identidad",
      "C": "Behikulo ng impormasyon at kaalamang kultural",
      "D": "Nagpapatibay ng kolektibong hangarin"
    },
    "correctAnswer": "D",
    "explanation": "Walang pagkakaisa kung walang komunikasyon. Ginamit ng reviewer ang EDSA 1986 bilang halimbawa ng pagpapatibay ng kolektibong hangarin.",
    "source": "3: Kahalagahan ng Komunikasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Antas ng Komunikasyon",
    "questionType": "analysis",
    "question": "Nagsalita ang isang kandidato sa harap ng daan-daang tao sa plaza, at kinabukasan ay ipinalabas ito sa TV sa buong bansa. Anong antas ang dalawang ito?",
    "choices": {
      "A": "Pangmadla ang talumpati sa plaza; pampubliko ang pagpapalabas sa TV",
      "B": "Parehong interpersonal",
      "C": "Parehong pangkatang komunikasyon",
      "D": "Pampubliko ang talumpati sa plaza; pangmadla ang pagpapalabas sa TV"
    },
    "correctAnswer": "D",
    "explanation": "Ang pampubliko ay may tagapagsalita at malaking audience. Ang pangmadla ang may pinakamalawak na saklaw at gumagamit ng tsanel tulad ng TV.",
    "source": "3: Antas ng Komunikasyon"
  },
  {
    "subject": "GNED 11 - Kontekstwalisadong Komunikasyon sa Filipino",
    "topic": "Pagpili ng Batis",
    "questionType": "analysis",
    "question": "Bakit kailangang mag-ingat sa paggamit ng hanguang elektroniko?",
    "choices": {
      "A": "Laging mas luma ang impormasyon sa internet",
      "B": "Walang gatekeepers sa internet, kaya hindi lahat ng impormasyon ay reliable",
      "C": "Peer-reviewed ang lahat ng sources sa internet",
      "D": "Bawal gamitin ang internet sa anumang pananaliksik"
    },
    "correctAnswer": "B",
    "explanation": "Walang gatekeepers ang hanguang elektroniko kaya hindi lahat ay reliable. Mapagkakatiwalaan lang ito kung galing sa akademikong database o reputableng tagapaglathala.",
    "source": "4: Hanguang Elektroniko"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Introduksyon sa Dalumat",
    "questionType": "knowledge",
    "question": "Ayon kay Panganiban (1973), ano ang dalumat?",
    "choices": {
      "A": "Literal na kahulugan ng salita batay sa diksyunaryo",
      "B": "Salitang bagong likha para sa bagong konsepto",
      "C": "Paglilirip o paghihiraya (very deep thought at abstract conception)",
      "D": "Patalinghagang salita na naglalarawan ng sitwasyon"
    },
    "correctAnswer": "C",
    "explanation": "Ayon kay Panganiban (1973), ang dalumat ay paglilirip o paghihiraya, katumbas ng very deep thought at abstract conception sa Ingles.",
    "source": "Introduksyon: Dalumat"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Introduksyon sa Dalumat",
    "questionType": "knowledge",
    "question": "Sino ang bumuo ng konseptong Pantayong Pananaw?",
    "choices": {
      "A": "Virgilio Almario",
      "B": "Zeus Salazar",
      "C": "Emerita S. Quito",
      "D": "Nuncio at Nucio"
    },
    "correctAnswer": "B",
    "explanation": "Binuo ni Zeus Salazar ang Pantayong Pananaw, ang pagtingin ng mga Pilipino sa kanilang sarili.",
    "source": "Introduksyon: Pantayong Pananaw"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Sawikaan",
    "questionType": "knowledge",
    "question": "Sino ang nagtaguyod ng Sawikaan na nagsimula noong 2004?",
    "choices": {
      "A": "Korte Suprema",
      "B": "Kumperensyang Ambagan",
      "C": "UP Sentro ng Wikang Filipino",
      "D": "Filipinas Institute of Translation (FIT)"
    },
    "correctAnswer": "D",
    "explanation": "Itinaguyod ng Filipinas Institute of Translation (FIT) ang Sawikaan, na nagsimula noong 2004.",
    "source": "Sawikaan"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "knowledge",
    "question": "Anong Salita ng Taon ang inilahad ni Jelson Capilos at tumalakay sa technological dehumanization?",
    "choices": {
      "A": "Miskol",
      "B": "Lobat",
      "C": "Jejemon",
      "D": "Selfie"
    },
    "correctAnswer": "B",
    "explanation": "Inilahad ni Capilos ang \"lobat\" (2006), mula sa low battery, at ang penomenang technological dehumanization.",
    "source": "Mga Salita ng Taon: Lobat"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "knowledge",
    "question": "Saan nagmula ang salitang \"tokhang\"?",
    "choices": {
      "A": "Sa Bisayang \"toktok\" (katok) at \"hangyo\" (pakiusap)",
      "B": "Sa Ingles na \"low battery\"",
      "C": "Sa Ingles na \"photobomb\"",
      "D": "Sa onomatopeya ng sirena ng ambulansya"
    },
    "correctAnswer": "A",
    "explanation": "Mula ang \"tokhang\" sa Bisayang toktok (katok) at hangyo (pakiusap). Inilahad ito ni Mark Angeles (2018).",
    "source": "Mga Salita ng Taon: Tokhang"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Neolohismo",
    "questionType": "knowledge",
    "question": "Ano ang neolohismo?",
    "choices": {
      "A": "Patalinghagang salita o idyoma",
      "B": "Salitang nilikha upang ipahayag ang isang bagong konsepto",
      "C": "Literal na kahulugan ng salita batay sa diksyunaryo",
      "D": "Kahulugang lampas sa talatinigan"
    },
    "correctAnswer": "B",
    "explanation": "Ang neolohismo (neo = bago, logos = salita) ay salitang nilikha para ipahayag ang bagong konsepto.",
    "source": "Pagsasalin: Neolohismo sa Pagdadalumat-Filipino"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Paano Ginagamit ang Dalumat",
    "questionType": "knowledge",
    "question": "Anong uri ng kahulugan ang nakabatay sa diksyunaryo at literal?",
    "choices": {
      "A": "Dalumat",
      "B": "Sawikain",
      "C": "Denotatibo",
      "D": "Konotatibo"
    },
    "correctAnswer": "C",
    "explanation": "Ang denotatibo ay literal at nakabatay sa diksyunaryo (talatinigan). Ang konotatibo ay lampas sa talatinigan.",
    "source": "Paano Ito Ginagamit: Denotatibo at Konotatibo"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Diksyonaryo sa Pagsasalin",
    "questionType": "knowledge",
    "question": "Anong uri ng diksyonaryo ang may tatlong wika at kadalasang tumbasan lang ng salita ang laman, walang kahulugan?",
    "choices": {
      "A": "Diksyonaryong bilinggwal",
      "B": "Diksyonaryong espesyalisado",
      "C": "Diksyonaryong trilinggwal",
      "D": "Diksyonaryong monolinggwal"
    },
    "correctAnswer": "C",
    "explanation": "Tatlong wika ang sangkot sa trilinggwal na diksyonaryo, at kadalasang tumbasan lang ng salita ang laman nito.",
    "source": "Sub-paksa sa Pagsasalin: Ang Diksyonaryo"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Tatlong Hakbang sa Pagdadalumat",
    "questionType": "knowledge",
    "question": "Ayon kay Nuncio (2004), ano ang unang hakbang sa pagdadalumat?",
    "choices": {
      "A": "Pagtukoy sa teorya o dalumat na gagamitin",
      "B": "Pagkalap ng datos ukol sa paksa",
      "C": "Pagpapaliwanag kung paano gagamitin ang teorya",
      "D": "Pagsasalin ng paksa sa wikang banyaga"
    },
    "correctAnswer": "A",
    "explanation": "Ang tatlong hakbang ay pagtukoy sa teorya, pagkalap ng datos, at pagpapaliwanag kung paano gagamitin ang teorya sa paksa.",
    "source": "Tatlong Hakbang sa Pagdadalumat"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Introduksyon sa Dalumat",
    "questionType": "knowledge",
    "question": "Aling konsepto nina Nuncio at Nucio ang gumagamit ng tawa bilang kritika sa kritikal na pagbasa ng isyu at tauhan sa lipunan?",
    "choices": {
      "A": "Sangandiwa",
      "B": "Pantawang Pananaw",
      "C": "Neolohismo",
      "D": "Pantayong Pananaw"
    },
    "correctAnswer": "B",
    "explanation": "Ang Pantawang Pananaw ay tawa bilang kritika. Ang Sangandiwa ay pagsasanga-sanga ng talastasang pangkalinangan.",
    "source": "Introduksyon: Pantawang Pananaw"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Sawikain",
    "questionType": "situational",
    "question": "Sinabi ni Lola na \"mabigat ang kamay\" ng kapitbahay para ilarawang tamad ito. Anong uri ng pahayag ang ginamit niya?",
    "choices": {
      "A": "Akronim",
      "B": "Sawikain",
      "C": "Neolohismo",
      "D": "Denotatibong kahulugan"
    },
    "correctAnswer": "B",
    "explanation": "Ang sawikain (idiom) ay di-tuwiran o patalinghagang salita na naglalarawan ng bagay, sitwasyon o pangyayari.",
    "source": "Sawikain"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Neolohismo",
    "questionType": "situational",
    "question": "Pagkatapos ng exam, sinabi ni Ken, \"Nganga ako sa exam,\" para ipakitang dismayado siya. Anong uri ng neolohismo ito?",
    "choices": {
      "A": "Paggamit ng pangngalang pantangi",
      "B": "Pagbuo ng akronim",
      "C": "Kombinasyon ng mga bahagi ng salita",
      "D": "Lumang salita, bagong kahulugan"
    },
    "correctAnswer": "D",
    "explanation": "Ang orihinal na kahulugan ng \"nganga\" ay pagbuga ng bibig. Bago nitong kahulugan ang pagkabigo o dismaya.",
    "source": "Neolohismo: Lumang Salita, Bagong Kahulugan"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Neolohismo",
    "questionType": "situational",
    "question": "Nag-imbento ang isang karinderya ng \"hotsilog\" mula sa hotdog, sinangag at itlog. Anong uri ng neolohismo ito?",
    "choices": {
      "A": "Lumang salita, bagong kahulugan",
      "B": "Paggamit ng pangngalang pantangi",
      "C": "Kombinasyon ng mga bahagi ng salita",
      "D": "Pagdadaglat"
    },
    "correctAnswer": "C",
    "explanation": "Kombinasyon ng bahagi ng mga salita ang \"hotsilog,\" katulad ng halimbawang tapsilog sa reviewer.",
    "source": "Neolohismo: Kombinasyon ng mga Bahagi ng Salita"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Neolohismo",
    "questionType": "situational",
    "question": "Tinawag ng isang kolumnista na \"Orwellian\" ang mahigpit na pamamahala ng isang lider. Anong uri ng neolohismo ito?",
    "choices": {
      "A": "Pagbuo ng akronim",
      "B": "Kombinasyon ng mga bahagi ng salita",
      "C": "Sawikain",
      "D": "Paggamit ng pangngalang pantangi"
    },
    "correctAnswer": "D",
    "explanation": "Ginagamit ang pangalan ng tao, lugar, organisasyon o bagay para ilarawan ang isang tao, pangyayari o sitwasyon. Halimbawa nito ang Orwellian.",
    "source": "Neolohismo: Paggamit ng Pangngalang Pantangi"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Proseso ng Pagsasalin",
    "questionType": "situational",
    "question": "Isinalin ng isang tagasalin ang Ingles na \"schedule\" bilang \"iskedyul.\" Aling hakbang sa pagsasalin ang ginamit niya?",
    "choices": {
      "A": "Panghihiram ng salita sa Ingles na binago ang baybay",
      "B": "Pagtutumbas ng salita mula sa wikang Tagalog",
      "C": "Paglikha ng bagong salita",
      "D": "Panghihiram ng salita sa Ingles na pinanatili ang baybay"
    },
    "correctAnswer": "A",
    "explanation": "Kabilang sa panghihiram sa Ingles ang pagbabago ng baybay, tulad ng schedule na naging iskedyul.",
    "source": "Pagsasalin: Apat na Hakbang sa Proseso ng Pagsasalin"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Diksyonaryo sa Pagsasalin",
    "questionType": "situational",
    "question": "Gumamit si Mara ng diksyunaryong Tagalog lang ang salita at kahulugan. Anong uri ng diksyonaryo ito?",
    "choices": {
      "A": "Diksyonaryong trilinggwal",
      "B": "Diksyonaryong monolinggwal",
      "C": "Diksyonaryong espesyalisado",
      "D": "Diksyonaryong bilinggwal"
    },
    "correctAnswer": "B",
    "explanation": "Isang wika lang ang sangkot sa monolinggwal na diksyonaryo, tulad ng Tagalog Dictionary.",
    "source": "Sub-paksa sa Pagsasalin: Ang Diksyonaryo"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Sawikaan",
    "questionType": "situational",
    "question": "Hindi nakasagot ang isang presenter sa Sawikaan sa mga tanong ng hurado sa mismong araw ng presentasyon. Aling kriterya ang maaaring magpababa sa kanyang marka?",
    "choices": {
      "A": "Paggamit ng pagdadaglat",
      "B": "Pagiging bagong imbentong salita",
      "C": "Pagiging patay na salitang muling binuhay",
      "D": "Pagsagot sa mga tanong sa mismong araw ng presentasyon"
    },
    "correctAnswer": "D",
    "explanation": "Kabilang sa kriterya ang husay ng presentasyon, bigat ng saliksik at patunay, at pagsagot sa mga tanong sa araw ng presentasyon. Ang ibang pagpipilian ay katangian ng salita, hindi kriterya.",
    "source": "Kriterya sa Pagpili ng Salita ng Taon"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salitang Kankanaey",
    "questionType": "situational",
    "question": "Sa isang bayan sa Cordillera, kusang nagtutulungan ang mga magsasaka sa pagtatanim. Anong salitang Kankanaey ang tumutukoy rito?",
    "choices": {
      "A": "Alluyun",
      "B": "Watwat",
      "C": "Dasadas",
      "D": "Beska"
    },
    "correctAnswer": "A",
    "explanation": "Ang alluyun ay bukal na palitan ng tulong ng mga magsasaka, katumbas ng bayanihan.",
    "source": "Mga Salitang Kankanaey"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salitang Kinaray-a",
    "questionType": "situational",
    "question": "Nakita ng isang magsasaka sa Antique na bitak-bitak na ang lupa dahil sa matinding tagtuyot. Anong salitang Kinaray-a ito?",
    "choices": {
      "A": "Wayang",
      "B": "Hamod",
      "C": "Bangag",
      "D": "Hanalon"
    },
    "correctAnswer": "C",
    "explanation": "Ang bangag ay bitak-bitak na lupa dahil sa tag-init o tagtuyot. Mabatong lupa ang hamod, at napakaitim at masustansyang lupa ang hanalon.",
    "source": "Mga Salitang Kinaray-a"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salitang Kinaray-a",
    "questionType": "situational",
    "question": "Isinasabog ng magsasaka ang binhi ng palay sa naararong lupa. Anong salitang Kinaray-a ang tumutukoy sa gawaing ito?",
    "choices": {
      "A": "Bungkag",
      "B": "Baliskad",
      "C": "Suka",
      "D": "Panggas"
    },
    "correctAnswer": "D",
    "explanation": "Ang panggas ay pagsasabog ng binhi ng palay sa naararong lupa. Unang proseso ng pag-aararo ang bungkag, at unang ani ang suka.",
    "source": "Mga Salitang Kinaray-a"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Filipino bilang Wika ng Karunungan",
    "questionType": "analysis",
    "question": "May nagsasabing hindi kayang maging wika ng karunungan ang Filipino. Ano ang tugon ni Virgilio Almario rito?",
    "choices": {
      "A": "Wala itong kinalaman sa 1987 Konstitusyon",
      "B": "Pakulo lamang ito ng mga maka-Ingles",
      "C": "Dapat Ingles na lang ang gamitin sa kolehiyo",
      "D": "Tama ito dahil kulang ang Filipino sa kultura"
    },
    "correctAnswer": "B",
    "explanation": "Sinabi ni Almario (1991) na pakulo lamang ng mga maka-Ingles ang paniniwalang ito, at kinatigan siya ni Zeus Salazar.",
    "source": "Introduksyon: Virgilio Almario at Zeus Salazar"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Dahilan sa Paggamit ng Filipino",
    "questionType": "analysis",
    "question": "\"Nasa mata rin ng mga Pilipino ang lente ng pagtatalakay.\" Aling dahilan ng paggamit ng Filipino sa pagdadalumat ang ipinapaliwanag nito?",
    "choices": {
      "A": "Mapaunlad ang kamalayang pambansa",
      "B": "Maitaguyod ang pambansang pagkakakilanlan at pagkakaisa",
      "C": "Malinang ang wikang pambansa",
      "D": "Mapalaganap ang mga salitang banyaga"
    },
    "correctAnswer": "A",
    "explanation": "Paliwanag ito sa dahilang mapaunlad ang kamalayang pambansa: Pilipino mismo ang tumitingin at tumatalakay sa paksa.",
    "source": "Dahilan kung Bakit Kailangang Gamitin ang Filipino sa Pagdadalumat"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Denotatibo at Konotatibo",
    "questionType": "analysis",
    "question": "Sa pangungusap na \"Luto ang resulta ng botohan,\" ano ang kahulugan ng \"luto\" at anong uri ito?",
    "choices": {
      "A": "Pagluluto ng pagkain; konotatibong kahulugan",
      "B": "Dayaan; denotatibong kahulugan",
      "C": "Dayaan; konotatibong kahulugan",
      "D": "Pagluluto ng pagkain; denotatibong kahulugan"
    },
    "correctAnswer": "C",
    "explanation": "Orihinal na kahulugan ng \"luto\" ang pagluluto ng pagkain. Ang bago at nakakabit na kahulugan nito ay dayaan, na konotatibo dahil lampas sa talatinigan.",
    "source": "Denotatibo at Konotatibo; Neolohismo: Lumang Salita, Bagong Kahulugan"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "analysis",
    "question": "Bakit naging makabuluhan ang salitang \"canvass\" na dinalumat ni Randy David noong 2004?",
    "choices": {
      "A": "Galing ito sa mga salitang Bisaya na nangangahulugang katok at pakiusap",
      "B": "Tumutukoy lamang ito sa telang ginagamit sa pagpipinta at pantapal na trapal",
      "C": "Naging uso ito dahil sa pagte-text na may limitasyong 160 characters",
      "D": "Iniugnay ito sa dayaan sa eleksyon 2004, kaya naging kahulugan nito ang instrumento ng korupsyon"
    },
    "correctAnswer": "D",
    "explanation": "Dinalumat ni David ang \"canvass\" sa tatlong kahulugan, kabilang ang instrumento ng korupsyon, at iniugnay ito sa dayaan noong eleksyon 2004.",
    "source": "Mga Salita ng Taon: Canvass"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "analysis",
    "question": "Anong isyu ang ipinapakita ng salitang \"fotobam\" na dinalumat ni Michael Charleston Chua?",
    "choices": {
      "A": "Ang tunggalian ng negosyo at pamanang kultural, tulad ng condo na itinayo sa likod ng dambana ni Rizal",
      "B": "Ang hindi namamalayang epekto ng makina sa buhay ng isang tao",
      "C": "Ang paggamit ng kinita sa ilegal na sugal sa pagpapalago ng negosyo",
      "D": "Ang bagong kultura ng pagte-text dahil sa limitasyon ng cellphone"
    },
    "correctAnswer": "A",
    "explanation": "Inilalarawan ng \"fotobam\" ang kontrobersya sa negosyo at pamanang kultural. Tinawag na \"pambansang photobomber\" ang Torre de Manila sa likod ng dambana ni Rizal.",
    "source": "Mga Salita ng Taon: Fotobam"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "analysis",
    "question": "Ayon sa pagdadalumat nina Jose Javier Reyes at Noel Ferrer, ano ang mas malalim na maipahihiwatig ng selfie?",
    "choices": {
      "A": "Maaari itong maging panawagang politikal at tanda ng indibidwalismo, narsisismo at konsumerismo",
      "B": "Ang bukal na palitan ng tulong ng mga magsasaka sa Cordillera",
      "C": "Ang pagkaubos ng enerhiya ng baterya at pagkawala ng gana ng tao",
      "D": "Ang tunog ng sirena na ginamit bilang metapora ng korupsyon"
    },
    "correctAnswer": "A",
    "explanation": "Bukod sa pagkuha ng sariling larawan, maaaring instrumento ang selfie ng panawagang politikal at pagpapahiwatig ng indibidwalismo, narsisismo at konsumerismo.",
    "source": "Mga Salita ng Taon: Selfie"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "analysis",
    "question": "Paano binigyang-bihis ni David Michael San Juan ang metapora ng \"wangwang\"?",
    "choices": {
      "A": "Bilang tunog lamang ng sirena ng ambulansya at pampatrol na kotse",
      "B": "Bilang simbolo ng bagong kultura ng pagte-text gamit ang cellphone",
      "C": "Bilang tawag sa pagkuha ng sariling larawan gamit ang mobile phone",
      "D": "Bilang pagkilos ng sambayanan para gisingin ang pamahalaan sa mga kakulangan at kahinaan nito"
    },
    "correctAnswer": "D",
    "explanation": "Ginamit ni Pnoy ang wangwang bilang metapora ng korupsyon. Binigyan ito ni San Juan ng kahulugang pagkilos ng sambayanan para gisingin ang pamahalaan.",
    "source": "Mga Salita ng Taon: Wangwang"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "analysis",
    "question": "Bakit naging kontrobersyal ang \"huweteng\" ayon sa pagdadalumat ni Roberto Añonuevo?",
    "choices": {
      "A": "Dahil ginamit lamang ito sa pagte-text at hindi sa totoong buhay",
      "B": "Napag-alamang may mga taga-gobyerno, na siya pang nagbabawal dito, ang namamahala sa ilegal na gawaing ito",
      "C": "Dahil galing ito sa wikang Ruso at hindi maintindihan ng karamihan",
      "D": "Dahil hindi ito kilala ng karaniwang Pilipino sa anumang aspekto ng buhay"
    },
    "correctAnswer": "B",
    "explanation": "Kontrobersyal ang huweteng dahil may mga taga-gobyernong nagbabawal dito pero sila mismo ang namumuno sa ilegal na gawain.",
    "source": "Mga Salita ng Taon: Huweteng"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Filipino bilang Wika ng Karunungan",
    "questionType": "analysis",
    "question": "Sinabi ng isang estudyante: \"Mas matalinong wika ang Ingles, kaya ito lang ang dapat gamitin sa pananaliksik.\" Batay sa reviewer, bakit mali ito?",
    "choices": {
      "A": "Tama ito, dahil walang sariling teorya at dalumat ang mga Pilipino",
      "B": "Tama ito, dahil Ingles ang itinakdang wikang pambansa ng 1987 Konstitusyon",
      "C": "Walang superyor o imperyor na wika, at kinikilala ng Konstitusyon ang Filipino bilang wika ng karunungan",
      "D": "Mali ito, dahil ipinagbabawal ang Ingles sa lahat ng uri ng pananaliksik"
    },
    "correctAnswer": "C",
    "explanation": "Ayon sa reviewer, walang superyor at imperyor na wika. Kinikilala ng 1987 Konstitusyon ang kakayahan ng Filipino na maging wika ng karunungan.",
    "source": "Introduksyon: 1987 Konstitusyon"
  },
  {
    "subject": "GNED 12 - Dalumat ng/sa Filipino",
    "topic": "Mga Salita ng Taon",
    "questionType": "analysis",
    "question": "Ayon sa reviewer, ano ang ugat ng pag-usbong ng \"jejemon\"?",
    "choices": {
      "A": "Ang umuusbong na kultura dala ng cellphone, lalo na ang pagte-text na may 160-character limit",
      "B": "Ang operasyon kontra-droga ng administrasyon ni dating Pangulong Duterte",
      "C": "Ang pagtatayo ng isang condominium sa likod ng dambana ni Rizal",
      "D": "Ang malawakang dayaan noong eleksyon 2004 sa pagitan ng mga kandidato"
    },
    "correctAnswer": "A",
    "explanation": "Ang jejemon (Rolando Tolentino, 2010) ay kumakatawan sa kulturang dala ng cellphone, isang paraan ng pakikipag-usap sa text dahil sa 160-character limit.",
    "source": "Mga Salita ng Taon: Jejemon"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "knowledge",
    "question": "Sino ang nagtatag ng teoryang Dekonstruksyon?",
    "choices": {
      "A": "Friedrich Engels",
      "B": "Derrida Jacques",
      "C": "Karl Marx",
      "D": "Mao Tse Tung"
    },
    "correctAnswer": "B",
    "explanation": "Itinatag ni Derrida Jacques, isang Pranses na pilosopo, ang Dekonstruksyon.",
    "source": "Mga Teoryang Pampanitikan: Dekonstruksyon"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "knowledge",
    "question": "Saan at kailan nagsimula ang Humanismo?",
    "choices": {
      "A": "Sa Pransya noong 1826",
      "B": "Sa US at Inglatera noong ika-20 siglo",
      "C": "Sa Italya noong Medyebal",
      "D": "Sa US noong 1930–1940"
    },
    "correctAnswer": "C",
    "explanation": "Nagsimula ang Humanismo sa Italya noong Medyebal at lumawak noong ika-15 siglo.",
    "source": "Mga Teoryang Pampanitikan: Humanismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "knowledge",
    "question": "Aling teorya ang nagsasabing \"Nauuna ang eksistens bago ang esens\"?",
    "choices": {
      "A": "Humanismo",
      "B": "Eksistensyalismo",
      "C": "Realismo",
      "D": "Naturalismo"
    },
    "correctAnswer": "B",
    "explanation": "Nakatuon ang Eksistensyalismo sa kongkretong buhay, kalayaan at pagpili ng indibidwal, at may responsibilidad ang bawat pagpili.",
    "source": "Mga Teoryang Pampanitikan: Eksistensyalismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Pagsusuri ng Kahirapan",
    "questionType": "knowledge",
    "question": "Ayon sa United Nations, ano ang absolut na kahirapan?",
    "choices": {
      "A": "Sukat ng kahirapan batay sa pera o halagang kailangan para sa pagkain, tahanan at damit",
      "B": "Sukat na may apat na dimensyon at 13 indikeytor",
      "C": "Kahinaan sa paggawa ng trabaho at mababang kalidad nito",
      "D": "Sukat ng kahirapan batay sa karaniwang antas ng pamumuhay sa isang lugar"
    },
    "correctAnswer": "A",
    "explanation": "Nakabatay ang absolut na kahirapan sa perang kailangan para sa pangunahing pangangailangan. Ang relatib ay nakabatay sa karaniwang antas ng pamumuhay sa lugar.",
    "source": "Pagsusuri ng Kahirapan sa Pilipinas: Ayon sa UN"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Pagsusuri ng Kahirapan",
    "questionType": "knowledge",
    "question": "Ilang indikeytor ang ginagamit ng Multi-Dimensional Poverty Index (MPI) ng PSA?",
    "choices": {
      "A": "10",
      "B": "4",
      "C": "17",
      "D": "13"
    },
    "correctAnswer": "D",
    "explanation": "May 4 na dimensyon at 13 indikeytor ang MPI ng PSA para tiyak na masukat ang antas ng kahirapan.",
    "source": "Pagsusuri ng Kahirapan sa Pilipinas: Ayon sa PSA"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Akdang Pampanitikan Hinggil sa Kahirapan",
    "questionType": "knowledge",
    "question": "Sino ang sumulat ng \"Kung Tuyo na ang Luha mo, Aking Bayan\"?",
    "choices": {
      "A": "Rogelio Sikat",
      "B": "Liwayway Arceo",
      "C": "Amado V. Hernandez",
      "D": "Fanny Garcia"
    },
    "correctAnswer": "C",
    "explanation": "Isinulat ni Amado V. Hernandez ang akdang ito, na kabilang sa mga babasahin hinggil sa kahirapan.",
    "source": "Mga Babasahin na Akdang Pampanitikan Hinggil sa Kahirapan"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Akdang Pampanitikan Hinggil sa Kahirapan",
    "questionType": "knowledge",
    "question": "Sino ang may-akda ng \"Sandaang Damit\"?",
    "choices": {
      "A": "Fanny Garcia",
      "B": "Nena Bondoc Ocampo",
      "C": "Luis G. Asuncion",
      "D": "Liwayway Arceo"
    },
    "correctAnswer": "A",
    "explanation": "Isinulat ni Fanny Garcia ang \"Sandaang Damit.\"",
    "source": "Mga Babasahin na Akdang Pampanitikan Hinggil sa Kahirapan"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "knowledge",
    "question": "Aling teorya ang gumagamit ng mga prinsipyong Griyego o Romano at lumaganap noong Renasimiyento sa Europa?",
    "choices": {
      "A": "Romantisismo",
      "B": "Klasismo",
      "C": "Imahismo",
      "D": "Humanismo"
    },
    "correctAnswer": "B",
    "explanation": "Gumagamit ang Klasismo ng mga prinsipyong Griyego o Romano sa sining at panitikan, at lumaganap ito noong Renasimiyento.",
    "source": "Mga Teoryang Pampanitikan: Klasismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Karapatang Pantao sa Pilipinas",
    "questionType": "knowledge",
    "question": "Ano ang tawag sa mga biktima ng paglabag sa karapatang pantao na hindi na nakita?",
    "choices": {
      "A": "Hamletting",
      "B": "Desaparesidos",
      "C": "Stateless people",
      "D": "Salvaging"
    },
    "correctAnswer": "B",
    "explanation": "Ayon sa tala ng Task Force Detainees of the Philippines, tinatawag na desaparesidos ang mga biktimang hindi na nakita.",
    "source": "Karapatang Pantao sa Pilipinas"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "knowledge",
    "question": "Aling teorya ang unang ginamit noong 1826 sa Pransya at nagpapakita ng tunay na karanasan ng tao at lipunan?",
    "choices": {
      "A": "Realismo",
      "B": "Klasismo",
      "C": "Naturalismo",
      "D": "Romantisismo"
    },
    "correctAnswer": "A",
    "explanation": "Unang ginamit ang Realismo noong 1826 sa Pransya. Ipinapakita nito ang tunay na karanasan ng tao at lipunan at itinatakwil ang ideal na pananaw.",
    "source": "Mga Teoryang Pampanitikan: Realismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "situational",
    "question": "Sinuri ni Ana ang isang maikling kuwento batay sa papel ng mga babae bilang tauhan, manunulat at mambabasa. Anong teorya ang ginamit niya?",
    "choices": {
      "A": "Marxismo",
      "B": "Klasismo",
      "C": "Imahismo",
      "D": "Feminismo"
    },
    "correctAnswer": "D",
    "explanation": "Sinusuri ng Feminismo ang panitikan mula sa pananaw ng feminista, kasama ang papel ng babae bilang mambabasa, manunulat at tauhan.",
    "source": "Mga Teoryang Pampanitikan: Feminismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "situational",
    "question": "Sabi ng isang kritiko, walang iisang kahulugan ang isang tula at ang mambabasa ang sentro sa pagbibigay ng kahulugan. Anong teorya ito?",
    "choices": {
      "A": "Klasismo",
      "B": "Realismo",
      "C": "Dekonstruksyon",
      "D": "Humanismo"
    },
    "correctAnswer": "C",
    "explanation": "Hinahamon ng Dekonstruksyon ang ideyang iisa lang ang kahulugan ng teksto. Pabago-bago ang lenggwahe at ang mambabasa ang sentro.",
    "source": "Mga Teoryang Pampanitikan: Dekonstruksyon"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "situational",
    "question": "Sinuri ang isang nobela tungkol sa magsasaka at panginoong maylupa na nakatuon sa pagkakaiba ng uri at pakikibaka para sa hustisya. Anong teorya ang angkop?",
    "choices": {
      "A": "Marxismo",
      "B": "Imahismo",
      "C": "Eksistensyalismo",
      "D": "Klasismo"
    },
    "correctAnswer": "A",
    "explanation": "Nakatuon ang Marxismo sa ugnayan ng lipunan, ekonomiya at pulitika, sa pagkakaiba ng uri, at sa pakikibaka para sa hustisya.",
    "source": "Mga Teoryang Pampanitikan: Marxismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "situational",
    "question": "Sumulat si Leo ng tulang gumagamit ng tumpak at karaniwang salita at malayang berso. Anong teorya ang makikita rito?",
    "choices": {
      "A": "Klasismo",
      "B": "Imahismo",
      "C": "Romantisismo",
      "D": "Naturalismo"
    },
    "correctAnswer": "B",
    "explanation": "Binibigyang-diin ng Imahismo ang tumpak na pagpili ng salita, kalayaan sa anyo, karaniwang salita at malayang berso.",
    "source": "Mga Teoryang Pampanitikan: Imahismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "situational",
    "question": "Sa pagsusuri ng isang dula, tiningnan ni Mia ang pagkatao ng tauhan, ang kanyang mga pagpapahalaga, at kung paano niya nilutas ang problema. Anong teorya ito?",
    "choices": {
      "A": "Feminismo",
      "B": "Naturalismo",
      "C": "Dekonstruksyon",
      "D": "Humanismo"
    },
    "correctAnswer": "D",
    "explanation": "Itinuturing ng Humanismo na rasyonal at may dignidad ang tao. Tinitingnan nito ang pagkatao, tema, pagpapahalaga at paraan ng paglutas ng problema.",
    "source": "Mga Teoryang Pampanitikan: Humanismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "situational",
    "question": "Sa isang maikling kuwento, pumili ang tauhan ng sariling landas sa buhay at tinanggap niya ang responsibilidad sa kahihinatnan nito. Anong teorya ang angkop sa pagsusuri?",
    "choices": {
      "A": "Eksistensyalismo",
      "B": "Naturalismo",
      "C": "Imahismo",
      "D": "Klasismo"
    },
    "correctAnswer": "A",
    "explanation": "Nakatuon ang Eksistensyalismo sa kalayaan at pagpili ng indibidwal, na laging may kasamang responsibilidad.",
    "source": "Mga Teoryang Pampanitikan: Eksistensyalismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Pagsusuri ng Kahirapan",
    "questionType": "situational",
    "question": "May sapat na pagkain ang isang pamilya, pero mas mababa ang kanilang pamumuhay kaysa sa karaniwang antas sa kanilang lugar. Anong uri ng kahirapan ito ayon sa UN?",
    "choices": {
      "A": "Absolut na kahirapan",
      "B": "Multi-Dimensional Poverty Index",
      "C": "Kawalan ng industriyalisasyon",
      "D": "Relatib na kahirapan"
    },
    "correctAnswer": "D",
    "explanation": "Nakabatay ang relatib na kahirapan sa ekonomikong kalagayan ng lugar: mahirap ang tao kung mas mababa ang pamumuhay niya kaysa sa karaniwan doon.",
    "source": "Pagsusuri ng Kahirapan sa Pilipinas: Ayon sa UN"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Pagsusuri ng Kahirapan",
    "questionType": "situational",
    "question": "Sinusukat ng isang ahensya ang kahirapan batay sa edukasyon, kalusugan at nutrisyon, pabahay/tubig/sanitasyon, at pagtrabaho. Aling panukat ito?",
    "choices": {
      "A": "Absolut na kahirapan ng UN",
      "B": "Rights-based approach ng Komisyon ng mga Makamahihirap",
      "C": "Sanhi ng kahirapan ayon sa ADB",
      "D": "Multi-Dimensional Poverty Index ng PSA"
    },
    "correctAnswer": "D",
    "explanation": "Gumagamit ang PSA ng MPI na may apat na dimensyong ito at 13 indikeytor.",
    "source": "Pagsusuri ng Kahirapan sa Pilipinas: Ayon sa PSA"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mungkahi Laban sa Kahirapan",
    "questionType": "situational",
    "question": "Nagmungkahi ang isang alkalde na isama ang mga mamamayan sa pagbuo at pagpapatupad ng mga reporma laban sa kahirapan. Aling mungkahi ng Komisyon ng mga Makamahihirap ang sinusunod niya?",
    "choices": {
      "A": "Isagawa ang mga reporma kasama ang mas mataas na partisipasyon ng mga mamamayan",
      "B": "Bawasan ang mga programa para sa mahihirap",
      "C": "Isulong ang interes ng dayuhang mamumuhunan kaysa sa mahihirap",
      "D": "Umasa nang lubos sa puwersa ng merkado"
    },
    "correctAnswer": "A",
    "explanation": "Ikalimang mungkahi ng Komisyon ang pagsasagawa ng reporma kasama ang mas mataas na partisipasyon ng mamamayan. Ang ibang pagpipilian ay mga sanhi o salungat sa mungkahi.",
    "source": "Mga Mungkahi para Labanan ang Kahirapan"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Akdang Pampanitikan Hinggil sa Kahirapan",
    "questionType": "situational",
    "question": "Para sa ulat mo tungkol sa panitikan hinggil sa kahirapan, aling akda ni Liwayway Arceo ang babasahin mo?",
    "choices": {
      "A": "Tata Selo",
      "B": "Iskwater",
      "C": "Uhaw ang Tigang na Lupa",
      "D": "Isang Dipang Langit"
    },
    "correctAnswer": "C",
    "explanation": "Isinulat ni Liwayway Arceo ang \"Uhaw ang Tigang na Lupa.\" Kay Amado V. Hernandez ang \"Isang Dipang Langit,\" kay Rogelio Sikat ang \"Tata Selo,\" at kay Luis G. Asuncion ang \"Iskwater.\"",
    "source": "Mga Babasahin na Akdang Pampanitikan Hinggil sa Kahirapan"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "analysis",
    "question": "Inilalarawan ng isang kuwento ang buhay gamit ang siyentipikong pananaw, walang supernatural, at walang paghuhusga sa tauhan. Aling teorya ang pinakaangkop?",
    "choices": {
      "A": "Humanismo",
      "B": "Realismo",
      "C": "Naturalismo",
      "D": "Romantisismo"
    },
    "correctAnswer": "C",
    "explanation": "Iniuugnay ng Naturalismo ang siyentipikong pamamaraan sa pilosopiya, hindi naniniwala sa supernatural, at ipinapakita ang buhay nang walang paghuhusga. Inihahambing ito sa realismo pero mas siyentipiko ang lente.",
    "source": "Mga Teoryang Pampanitikan: Naturalismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "analysis",
    "question": "Sinuri ang isang nobela kasama ang lipunan, kasaysayan at kulturang pinagmulan nito upang makita ang mga isyung panlipunan. Aling teorya ito?",
    "choices": {
      "A": "Klasismo",
      "B": "Eksistensyalismo",
      "C": "Pananaw Sosyolohikal",
      "D": "Imahismo"
    },
    "correctAnswer": "C",
    "explanation": "Nakatuon ang Pananaw Sosyolohikal sa isyung panlipunan at sinusuri hindi lang ang akda kundi pati ang lipunan, kasaysayan at kultura.",
    "source": "Mga Teoryang Pampanitikan: Pananaw Sosyolohikal"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Sanhi ng Kahirapan",
    "questionType": "analysis",
    "question": "Alin ang sanhi ng kahirapan ayon sa Asian Development Bank (2009)?",
    "choices": {
      "A": "Mga repormang nakatuon sa merkado mula noong 1980s",
      "B": "Pagsusulong sa interes ng dayuhang mamumuhunan kaysa sa mahihirap",
      "C": "Paggamit ng rights-based at social development approach",
      "D": "Mabilis na pagdami ng tao"
    },
    "correctAnswer": "D",
    "explanation": "Kabilang sa sanhi ayon sa ADB ang mabilis na pagdami ng tao. Ayon naman sa NAPC ang reporma sa merkado at interes ng dayuhan, at mungkahi ng Komisyon ang rights-based approach.",
    "source": "Mga Sanhi ng Kahirapan sa Pilipinas: Ayon sa ADB"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "analysis",
    "question": "Hinihikayat ng isang tula ang pagtatatag ng ganap na bagong kultura sa halip na ipagtanggol ang mga lokal na halaga. Anong uri ng Romantisismo ito?",
    "choices": {
      "A": "Tradisyonal",
      "B": "Rebolusyonaryo",
      "C": "Relihiyoso",
      "D": "Klasiko"
    },
    "correctAnswer": "B",
    "explanation": "May dalawang uri ang Romantisismo: Tradisyonal, na nagsusulong ng lokal na halaga, at Rebolusyonaryo, na nagtatatag ng bagong kultura.",
    "source": "Mga Teoryang Pampanitikan: Romantisismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Pagsusuri ng Kahirapan",
    "questionType": "analysis",
    "question": "Hindi kayang bumili ng Pamilya A ng sapat na pagkain at damit. May pagkain naman ang Pamilya B, pero mas mababa ang pamumuhay nito kaysa sa karaniwan sa kanilang lugar. Paano sila uuriin ayon sa UN?",
    "choices": {
      "A": "Parehong absolut na kahirapan",
      "B": "Relatib ang Pamilya A; absolut ang Pamilya B",
      "C": "Parehong relatib na kahirapan",
      "D": "Absolut na kahirapan ang Pamilya A; relatib na kahirapan ang Pamilya B"
    },
    "correctAnswer": "D",
    "explanation": "Hindi natutugunan ng Pamilya A ang pangunahing pangangailangan, kaya absolut. Mas mababa lang sa karaniwang antas ng lugar ang Pamilya B, kaya relatib.",
    "source": "Pagsusuri ng Kahirapan sa Pilipinas: Ayon sa UN"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Paglabag sa Karapatang Pantao",
    "questionType": "analysis",
    "question": "Ayon sa reviewer, paano nagagamit ang midya sa paglabag sa karapatang pantao?",
    "choices": {
      "A": "Ginagamit ito para baguhin ang katotohanan, linlangin ang tao, at gawing normal ang pang-aabuso",
      "B": "Ginagamit ito para ipasara ang mga paaralang Lumad sa Mindanao",
      "C": "Ginagamit ito para tuluyang pigilan ang lahat ng uri ng protesta sa bansa",
      "D": "Ginagamit ito para sukatin ang antas ng kahirapan ng mga pamilya"
    },
    "correctAnswer": "A",
    "explanation": "Isa sa mga paraan ng paglabag ang paggamit ng midya para baguhin ang katotohanan, linlangin ang tao at gawing normal ang pang-aabuso.",
    "source": "Mga Paraan ng Paglabag sa Karapatang Pantao"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Karapatang Pantao sa Buong Mundo",
    "questionType": "analysis",
    "question": "Ano ang ibig sabihin ng pagturing sa mga Rohingya Muslim sa Myanmar bilang \"stateless people\"?",
    "choices": {
      "A": "Malaya silang lumipat sa alinmang bansa",
      "B": "Wala silang bansang kumikilala sa kanila, kaya sila ay pinagbabantaan, sinasaktan at inaalipin",
      "C": "Ikinulong sila dahil sa pagsalungat sa pamahalaan ng Eritrea",
      "D": "Sila ang namumuno sa pamahalaan ng Myanmar"
    },
    "correctAnswer": "B",
    "explanation": "Itinuturing na stateless o walang bansa ang mga Rohingya. Pinagbabantaan, sinasaktan at inaalipin sila, at hindi inaamin ng gobyerno ng Myanmar ang mga pang-aabuso.",
    "source": "Karapatang Pantao sa Buong Mundo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "analysis",
    "question": "Ayon kay Mao Tse Tung, na binanggit sa Marxismo, paano dapat simulan ang pag-aaral ng sining at panitikan?",
    "choices": {
      "A": "Simulan sa damdamin at imahinasyon ng manunulat",
      "B": "Simulan sa mga katotohanan at itugma sa kasalukuyang sitwasyon ng sining at panitikan",
      "C": "Simulan sa paniniwalang walang iisang kahulugan ang teksto",
      "D": "Simulan sa mga prinsipyong Griyego at Romano"
    },
    "correctAnswer": "B",
    "explanation": "Ayon kay Mao, dapat simulan ang pag-aaral sa mga katotohanan at itugma ito sa kasalukuyang sitwasyon ng sining at panitikan.",
    "source": "Mga Teoryang Pampanitikan: Marxismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Teoryang Pampanitikan",
    "questionType": "analysis",
    "question": "Kung Humanismo ang gagamitin sa pagsusuri ng isang akda, alin ang HINDI pangunahing binibigyang-pansin?",
    "choices": {
      "A": "Ang paraan ng paglutas ng tauhan sa kanyang problema",
      "B": "Ang mga pagpapahalaga at tema ng akda",
      "C": "Ang pagkakaiba ng uri ng tao at pakikibaka ng mga manggagawa para sa hustisya",
      "D": "Ang pagkatao at dignidad ng tauhan"
    },
    "correctAnswer": "C",
    "explanation": "Tinitingnan ng Humanismo ang pagkatao ng tauhan, tema, pagpapahalaga, impluwensya at paraan ng paglutas ng problema. Sa Marxismo nabibilang ang pagkakaiba ng uri at pakikibaka para sa hustisya.",
    "source": "Mga Teoryang Pampanitikan: Humanismo; Marxismo"
  },
  {
    "subject": "GNED 14 - Panitikang Panlipunan",
    "topic": "Mga Sanhi ng Kahirapan",
    "questionType": "analysis",
    "question": "Lumago ang ekonomiya pero hindi bumaba ang kahirapan. Alin sa mga sanhi ayon sa NAPC (2017) ang pinakaakmang paliwanag?",
    "choices": {
      "A": "Hindi nakabatay sa matibay na pundasyon ang mabilis na paglago ng ekonomiya",
      "B": "Masyadong malakas ang agrikultura at industriya",
      "C": "Masyadong marami ang programa para sa mahihirap",
      "D": "Masyadong mabagal ang pagdami ng tao"
    },
    "correctAnswer": "A",
    "explanation": "Ayon sa NAPC, hindi nakabatay sa matibay na pundasyon ang mabilis na paglago ng ekonomiya, kaya hindi ito nakatulong nang husto sa mahihirap.",
    "source": "Mga Sanhi ng Kahirapan sa Pilipinas: Ayon sa NAPC"
  }
];
