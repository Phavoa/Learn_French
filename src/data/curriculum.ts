export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2';

export type ProgressStatus =
  | 'Not started'
  | 'Introduced'
  | 'Practising'
  | 'Developing'
  | 'Mastered'
  | 'Requires revision';

export interface LessonDay {
  day: number;
  title: string;
  stage: number;
  stageTitle: string;
  month: number;
  monthTitle: string;
  week: number;
  weekTitle: string;
  cefr: CefrLevel;
  grammarFocus?: string;
}

export interface GrammarItem {
  id: string;
  cefr: CefrLevel;
  topic: string;
}

export interface VocabTopic {
  id: number;
  cefr: CefrLevel;
  topic: string;
}

export interface VocabCard {
  id: string;
  french: string;
  english: string;
  gender?: string;
  pronunciation?: string;
  example: string;
  collocations?: string;
  cefr: CefrLevel;
  dateIntroduced: string;
  status: ProgressStatus;
}

export interface DailyBlock {
  id: string;
  label: string;
  minutes: number;
  description: string;
}

export const STATUS_OPTIONS: ProgressStatus[] = [
  'Not started',
  'Introduced',
  'Practising',
  'Developing',
  'Mastered',
  'Requires revision',
];

export const DAILY_TIMETABLE: DailyBlock[] = [
  { id: 'vocab', label: 'Vocabulary & spaced revision', minutes: 15, description: 'Anki / flashcards with example sentences & gender.' },
  { id: 'grammar', label: 'Grammar & language instruction', minutes: 25, description: 'Core concept, rules, exceptions, and examples.' },
  { id: 'listening', label: 'Listening (Compréhension orale)', minutes: 25, description: 'TV5MONDE, RFI Français facile, or InnerFrench.' },
  { id: 'speaking', label: 'Speaking (Expression orale)', minutes: 25, description: 'Compulsory daily speaking: aloud, shadowing, or dialogue.' },
  { id: 'reading_writing', label: 'Reading & writing', minutes: 20, description: 'Level-appropriate passage + short written production.' },
  { id: 'review', label: 'Review & learning journal', minutes: 10, description: 'Log mistakes, update mastery status, and plan next day.' },
];

export const SEVEN_DAY_CYCLE = [
  { day: 'Monday', role: 'Introduce the week’s topic and grammar' },
  { day: 'Tuesday', role: 'Develop vocabulary and listening' },
  { day: 'Wednesday', role: 'Grammar application and sentence construction' },
  { day: 'Thursday', role: 'Speaking and conversation' },
  { day: 'Friday', role: 'Reading and writing' },
  { day: 'Saturday', role: 'Integrated practical application' },
  { day: 'Sunday', role: 'Revision, testing and progress recording' },
];

export const CEFR_STAGES = [
  { stage: 'Foundation', period: 'Month 1', target: 'A1 foundations', cefr: 'A1' as CefrLevel },
  { stage: 'Elementary', period: 'Month 2', target: 'A1', cefr: 'A1' as CefrLevel },
  { stage: 'Elementary independence', period: 'Months 3–4', target: 'A2', cefr: 'A2' as CefrLevel },
  { stage: 'Intermediate', period: 'Months 5–6', target: 'Developing B1', cefr: 'B1' as CefrLevel },
  { stage: 'Independent intermediate', period: 'Months 7–8', target: 'B1', cefr: 'B1' as CefrLevel },
  { stage: 'Upper intermediate', period: 'Months 9–10', target: 'Developing B2', cefr: 'B2' as CefrLevel },
  { stage: 'B2 consolidation', period: 'Months 11–12', target: 'B2 assessment readiness', cefr: 'B2' as CefrLevel },
];

export const LESSON_TEMPLATE_STEPS = [
  '1. Lesson identification (Day, Week, Month, CEFR, objectives)',
  '2. Prerequisite revision (previous material & vocabulary recall)',
  '3. Main instruction (rules, exceptions, examples)',
  '4. Vocabulary (French, English, gender, pronunciation, example)',
  '5. Guided practice (fill-in-the-gap, translation, sentence construction)',
  '6. Listening (first listen without transcript, second for details)',
  '7. Speaking (pronunciation, Q&A, guided dialogue, independent production)',
  '8. Reading (level-appropriate passage & comprehension questions)',
  '9. Writing (short written assignment & correction)',
  '10. Lesson assessment (objective questions & practical production)',
  '11. Homework (revision, vocabulary, listening, speaking, writing)',
  '12. Lesson completion record (mastery, weaknesses, next lesson)',
];

export const GRAMMAR_CHECKLIST: GrammarItem[] = [
  // A1
  { id: 'g-a1-1', cefr: 'A1', topic: 'Subject pronouns' },
  { id: 'g-a1-2', cefr: 'A1', topic: 'Être and avoir' },
  { id: 'g-a1-3', cefr: 'A1', topic: 'Present tense' },
  { id: 'g-a1-4', cefr: 'A1', topic: 'Regular -ER verbs' },
  { id: 'g-a1-5', cefr: 'A1', topic: 'Common irregular verbs' },
  { id: 'g-a1-6', cefr: 'A1', topic: 'Definite and indefinite articles' },
  { id: 'g-a1-7', cefr: 'A1', topic: 'Gender and number' },
  { id: 'g-a1-8', cefr: 'A1', topic: 'Adjective agreement' },
  { id: 'g-a1-9', cefr: 'A1', topic: 'Basic negation' },
  { id: 'g-a1-10', cefr: 'A1', topic: 'Basic questions' },
  { id: 'g-a1-11', cefr: 'A1', topic: 'Possessive adjectives' },
  { id: 'g-a1-12', cefr: 'A1', topic: 'Basic prepositions' },
  { id: 'g-a1-13', cefr: 'A1', topic: 'Basic sentence construction' },
  // A2
  { id: 'g-a2-1', cefr: 'A2', topic: 'Regular -IR and -RE verbs' },
  { id: 'g-a2-2', cefr: 'A2', topic: 'Reflexive verbs' },
  { id: 'g-a2-3', cefr: 'A2', topic: 'Passé composé with avoir and être' },
  { id: 'g-a2-4', cefr: 'A2', topic: 'Past participle agreement' },
  { id: 'g-a2-5', cefr: 'A2', topic: 'Imparfait' },
  { id: 'g-a2-6', cefr: 'A2', topic: 'Futur proche' },
  { id: 'g-a2-7', cefr: 'A2', topic: 'Futur simple' },
  { id: 'g-a2-8', cefr: 'A2', topic: 'Imperative' },
  { id: 'g-a2-9', cefr: 'A2', topic: 'Partitive articles' },
  { id: 'g-a2-10', cefr: 'A2', topic: 'Comparative and superlative' },
  { id: 'g-a2-11', cefr: 'A2', topic: 'Demonstrative adjectives' },
  { id: 'g-a2-12', cefr: 'A2', topic: 'Direct and indirect object pronouns' },
  { id: 'g-a2-13', cefr: 'A2', topic: 'Basic relative pronouns' },
  { id: 'g-a2-14', cefr: 'A2', topic: 'Common conjunctions' },
  // B1
  { id: 'g-b1-1', cefr: 'B1', topic: 'Passé composé versus imparfait' },
  { id: 'g-b1-2', cefr: 'B1', topic: 'Plus-que-parfait' },
  { id: 'g-b1-3', cefr: 'B1', topic: 'Conditionnel présent' },
  { id: 'g-b1-4', cefr: 'B1', topic: 'Si clauses' },
  { id: 'g-b1-5', cefr: 'B1', topic: 'Subjonctif présent' },
  { id: 'g-b1-6', cefr: 'B1', topic: 'Relative pronouns including dont' },
  { id: 'g-b1-7', cefr: 'B1', topic: 'Pronouns en and y' },
  { id: 'g-b1-8', cefr: 'B1', topic: 'Passive voice' },
  { id: 'g-b1-9', cefr: 'B1', topic: 'Reported speech' },
  { id: 'g-b1-10', cefr: 'B1', topic: 'Advanced negation' },
  { id: 'g-b1-11', cefr: 'B1', topic: 'Complex connectors' },
  { id: 'g-b1-12', cefr: 'B1', topic: 'Pronoun order and combinations' },
  // B2
  { id: 'g-b2-1', cefr: 'B2', topic: 'Conditionnel passé' },
  { id: 'g-b2-2', cefr: 'B2', topic: 'Advanced subjunctive structures' },
  { id: 'g-b2-3', cefr: 'B2', topic: 'Complex hypothetical constructions' },
  { id: 'g-b2-4', cefr: 'B2', topic: 'Advanced relative clauses' },
  { id: 'g-b2-5', cefr: 'B2', topic: 'Advanced passive constructions' },
  { id: 'g-b2-6', cefr: 'B2', topic: 'Reported speech and tense relationships' },
  { id: 'g-b2-7', cefr: 'B2', topic: 'Nominalisation' },
  { id: 'g-b2-8', cefr: 'B2', topic: 'Complex sentence structures' },
  { id: 'g-b2-9', cefr: 'B2', topic: 'Nuanced modality and uncertainty' },
  { id: 'g-b2-10', cefr: 'B2', topic: 'Advanced connectors' },
  { id: 'g-b2-11', cefr: 'B2', topic: 'Register and stylistic variation' },
];

export const VOCAB_TOPICS: VocabTopic[] = [
  // A1
  { id: 1, cefr: 'A1', topic: 'Alphabet and pronunciation' },
  { id: 2, cefr: 'A1', topic: 'Greetings' },
  { id: 3, cefr: 'A1', topic: 'Personal information' },
  { id: 4, cefr: 'A1', topic: 'Countries and nationalities' },
  { id: 5, cefr: 'A1', topic: 'Numbers and dates' },
  { id: 6, cefr: 'A1', topic: 'Family' },
  { id: 7, cefr: 'A1', topic: 'Physical appearance' },
  { id: 8, cefr: 'A1', topic: 'Personality' },
  { id: 9, cefr: 'A1', topic: 'Hobbies' },
  { id: 10, cefr: 'A1', topic: 'Food and drink' },
  { id: 11, cefr: 'A1', topic: 'Home and accommodation' },
  { id: 12, cefr: 'A1', topic: 'Daily objects' },
  { id: 13, cefr: 'A1', topic: 'Days and time' },
  { id: 14, cefr: 'A1', topic: 'Basic professions' },
  // A2
  { id: 15, cefr: 'A2', topic: 'Daily routines' },
  { id: 16, cefr: 'A2', topic: 'Workplace' },
  { id: 17, cefr: 'A2', topic: 'Transport' },
  { id: 18, cefr: 'A2', topic: 'Shopping' },
  { id: 19, cefr: 'A2', topic: 'Clothing' },
  { id: 20, cefr: 'A2', topic: 'Health' },
  { id: 21, cefr: 'A2', topic: 'Travel' },
  { id: 22, cefr: 'A2', topic: 'Accommodation and reservations' },
  { id: 23, cefr: 'A2', topic: 'Weather' },
  { id: 24, cefr: 'A2', topic: 'Directions' },
  { id: 25, cefr: 'A2', topic: 'Personal experiences' },
  { id: 26, cefr: 'A2', topic: 'Leisure activities' },
  { id: 27, cefr: 'A2', topic: 'Education' },
  { id: 28, cefr: 'A2', topic: 'Relationships' },
  // B1
  { id: 29, cefr: 'B1', topic: 'Employment and careers' },
  { id: 30, cefr: 'B1', topic: 'Technology' },
  { id: 31, cefr: 'B1', topic: 'Internet and communication' },
  { id: 32, cefr: 'B1', topic: 'Education systems' },
  { id: 33, cefr: 'B1', topic: 'Environment' },
  { id: 34, cefr: 'B1', topic: 'News and media' },
  { id: 35, cefr: 'B1', topic: 'Culture and entertainment' },
  { id: 36, cefr: 'B1', topic: 'Society' },
  { id: 37, cefr: 'B1', topic: 'Health systems' },
  { id: 38, cefr: 'B1', topic: 'Personal development' },
  { id: 39, cefr: 'B1', topic: 'Social relationships' },
  { id: 40, cefr: 'B1', topic: 'Professional communication' },
  // B2
  { id: 41, cefr: 'B2', topic: 'Economics and finance' },
  { id: 42, cefr: 'B2', topic: 'Politics and governance' },
  { id: 43, cefr: 'B2', topic: 'Public policy' },
  { id: 44, cefr: 'B2', topic: 'Social inequalities' },
  { id: 45, cefr: 'B2', topic: 'Science and innovation' },
  { id: 46, cefr: 'B2', topic: 'Climate and sustainability' },
  { id: 47, cefr: 'B2', topic: 'Advanced media vocabulary' },
  { id: 48, cefr: 'B2', topic: 'Academic vocabulary' },
  { id: 49, cefr: 'B2', topic: 'Abstract concepts' },
  { id: 50, cefr: 'B2', topic: 'Argumentation and debate' },
  { id: 51, cefr: 'B2', topic: 'Idiomatic expressions' },
  { id: 52, cefr: 'B2', topic: 'Advanced collocations and nuanced expressions' },
];

export const STARTER_FLASHCARDS: VocabCard[] = [
  {
    id: 'vc-1',
    french: 'Bonjour',
    english: 'Hello / Good morning',
    pronunciation: 'bohn-zhoor',
    example: 'Bonjour ! Comment allez-vous ?',
    collocations: 'dire bonjour à quelqu’un',
    cefr: 'A1',
    dateIntroduced: 'Day 8',
    status: 'Introduced',
  },
  {
    id: 'vc-2',
    french: 'Je m’appelle...',
    english: 'My name is...',
    pronunciation: 'zhuh mah-pel',
    example: 'Je m’appelle Claire et j’habite à Lyon.',
    collocations: 's’appeler',
    cefr: 'A1',
    dateIntroduced: 'Day 10',
    status: 'Introduced',
  },
  {
    id: 'vc-3',
    french: 'la maison',
    english: 'the house / home',
    gender: 'feminine (f.)',
    pronunciation: 'lah meh-zohn',
    example: 'La maison est grande et lumineuse.',
    collocations: 'à la maison, rentrer à la maison',
    cefr: 'A1',
    dateIntroduced: 'Day 52',
    status: 'Not started',
  },
  {
    id: 'vc-4',
    french: 'cependant',
    english: 'however / nevertheless',
    pronunciation: 'suh-pahn-dahn',
    example: 'Il pleut ; cependant, nous sortons quand même.',
    collocations: 'cependant, il faut noter que...',
    cefr: 'B1',
    dateIntroduced: 'Day 155',
    status: 'Not started',
  },
];

interface WeekDef {
  stage: number;
  stageTitle: string;
  month: number;
  monthTitle: string;
  week: number;
  weekTitle: string;
  cefr: CefrLevel;
  grammarFocus?: string;
  lessons: [number, string][];
}

const WEEK_DEFS: WeekDef[] = [
  // STAGE 1 — A1 FOUNDATION
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 1, monthTitle: 'Month 1 — Introduction to French',
    week: 1, weekTitle: 'Week 1 — French sounds, alphabet and pronunciation', cefr: 'A1',
    grammarFocus: 'Sound recognition and spelling',
    lessons: [
      [1, 'Introduction to French: language structure, alphabet and vowels'],
      [2, 'French consonants and letter pronunciation'],
      [3, 'French accents: é, è, ê, ë, à, ù and ç'],
      [4, 'Silent letters, final consonants and pronunciation patterns'],
      [5, 'Nasal vowels and common sound combinations'],
      [6, 'Listening, repetition, dictation and pronunciation practice'],
      [7, 'Assessment: alphabet, sounds, reading aloud and listening recognition'],
    ],
  },
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 1, monthTitle: 'Month 1 — Introduction to French',
    week: 2, weekTitle: 'Week 2 — Greetings and introductions', cefr: 'A1',
    grammarFocus: 'Subject pronouns and the verb être',
    lessons: [
      [8, 'Greetings: bonjour, bonsoir, salut and au revoir'],
      [9, 'Formal and informal greetings: tu versus vous'],
      [10, 'Introducing yourself and saying your name'],
      [11, 'Subject pronouns: je, tu, il, elle, nous, vous, ils, elles'],
      [12, 'Être: conjugation and practical application'],
      [13, 'Asking and answering basic introductory questions'],
      [14, 'Assessment: perform a short introductory conversation'],
    ],
  },
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 1, monthTitle: 'Month 1 — Introduction to French',
    week: 3, weekTitle: 'Week 3 — Personal information', cefr: 'A1',
    grammarFocus: 'Avoir, numbers, articles and basic questions',
    lessons: [
      [15, 'Avoir: meaning, conjugation and usage'],
      [16, 'Numbers, age and telephone numbers'],
      [17, 'Countries, nationalities and origins'],
      [18, 'Definite and indefinite articles: le, la, les, un, une, des'],
      [19, 'Asking questions with qui, où, comment, quand and pourquoi'],
      [20, 'Giving personal information in a dialogue'],
      [21, 'Assessment: personal information interview'],
    ],
  },
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 1, monthTitle: 'Month 1 — Introduction to French',
    week: 4, weekTitle: 'Week 4 — Building simple sentences', cefr: 'A1',
    grammarFocus: 'Regular -ER verbs, negation and adjective agreement',
    lessons: [
      [22, 'French sentence structure and basic word order'],
      [23, 'Present tense of regular -ER verbs'],
      [24, 'Negation with ne...pas'],
      [25, 'Adjectives, masculine/feminine and singular/plural agreement'],
      [26, 'Days, months, dates and calendar expressions'],
      [27, 'Constructing and speaking complete introductory sentences'],
      [28, 'Monthly assessment: integrated A1 foundation test'],
      [29, 'Correct errors from the monthly assessment'],
      [30, 'Consolidate pronunciation, grammar and introductory communication'],
    ],
  },
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 2, monthTitle: 'Month 2 — Everyday Communication',
    week: 5, weekTitle: 'Week 5 — Family and relationships', cefr: 'A1',
    grammarFocus: 'Possessive adjectives and plural nouns',
    lessons: [
      [31, 'Family vocabulary'],
      [32, 'Describing family members'],
      [33, 'Possessive adjectives: mon, ma, mes, ton, ta, tes'],
      [34, 'Describing physical appearance'],
      [35, 'Personality and character adjectives'],
      [36, 'Reading and writing a family description'],
      [37, 'Assessment: introduce and describe your family'],
    ],
  },
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 2, monthTitle: 'Month 2 — Everyday Communication',
    week: 6, weekTitle: 'Week 6 — Hobbies and interests', cefr: 'A1',
    grammarFocus: 'Present-tense regular verbs and common irregular verbs',
    lessons: [
      [38, 'Sports, hobbies and leisure vocabulary'],
      [39, 'Talking about preferences: aimer, adorer, préférer, détester'],
      [40, 'Common -IR verbs'],
      [41, 'Common -RE verbs'],
      [42, 'Faire and aller in everyday expressions'],
      [43, 'Discussing interests and free time'],
      [44, 'Assessment: conversation about hobbies'],
    ],
  },
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 2, monthTitle: 'Month 2 — Everyday Communication',
    week: 7, weekTitle: 'Week 7 — Food, meals and shopping', cefr: 'A1',
    grammarFocus: 'Partitive articles, quantities and common food expressions',
    lessons: [
      [45, 'Food and drink vocabulary'],
      [46, 'Meals and eating habits'],
      [47, 'Partitive articles: du, de la, de l’, des'],
      [48, 'Ordering food and drinks'],
      [49, 'Quantities, prices and shopping expressions'],
      [50, 'Restaurant dialogue and food preferences'],
      [51, 'Assessment: simulate ordering food in a restaurant'],
    ],
  },
  {
    stage: 1, stageTitle: 'Stage 1 — A1 Foundation', month: 2, monthTitle: 'Month 2 — Everyday Communication',
    week: 8, weekTitle: 'Week 8 — Home and accommodation', cefr: 'A1',
    grammarFocus: 'Prepositions of place and descriptive adjectives',
    lessons: [
      [52, 'Rooms and parts of a house'],
      [53, 'Furniture and household objects'],
      [54, 'Describing where objects are located'],
      [55, 'Prepositions: sur, sous, devant, derrière, entre, à côté de'],
      [56, 'Describing accommodation'],
      [57, 'Writing and presenting a description of your home'],
      [58, 'Monthly assessment: A1 everyday communication'],
      [59, 'Correct weaknesses and revise vocabulary'],
      [60, 'Complete an introductory A1 speaking and writing assessment'],
    ],
  },

  // STAGE 2 — A2 ELEMENTARY INDEPENDENCE
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 3, monthTitle: 'Month 3 — Daily Life and Practical Situations',
    week: 9, weekTitle: 'Week 9 — Daily routines', cefr: 'A2',
    grammarFocus: 'Reflexive verbs and time expressions',
    lessons: [
      [61, 'Daily routine vocabulary'],
      [62, 'Telling the time and describing schedules'],
      [63, 'Reflexive verbs: se lever, se laver, s’habiller'],
      [64, 'Conjugating reflexive verbs'],
      [65, 'Frequency expressions: souvent, toujours, parfois, rarement'],
      [66, 'Describing your complete daily routine'],
      [67, 'Assessment: speak about a typical day'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 3, monthTitle: 'Month 3 — Daily Life and Practical Situations',
    week: 10, weekTitle: 'Week 10 — Work and professional life', cefr: 'A2',
    grammarFocus: 'Present tense consolidation and irregular verbs',
    lessons: [
      [68, 'Jobs, professions and workplaces'],
      [69, 'Describing your profession'],
      [70, 'Common irregular verbs: pouvoir, vouloir, devoir'],
      [71, 'Savoir and connaître'],
      [72, 'Discussing responsibilities and activities'],
      [73, 'Professional introductions and workplace dialogues'],
      [74, 'Assessment: describe your work and professional routine'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 3, monthTitle: 'Month 3 — Daily Life and Practical Situations',
    week: 11, weekTitle: 'Week 11 — Shopping and transport', cefr: 'A2',
    grammarFocus: 'Demonstrative adjectives and comparisons',
    lessons: [
      [75, 'Shopping vocabulary and common transactions'],
      [76, 'Clothing, sizes and colours'],
      [77, 'Demonstrative adjectives: ce, cet, cette, ces'],
      [78, 'Public transport and travel vocabulary'],
      [79, 'Comparatives: plus...que, moins...que, aussi...que'],
      [80, 'Asking for directions and buying tickets'],
      [81, 'Assessment: practical shopping and transport conversations'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 3, monthTitle: 'Month 3 — Daily Life and Practical Situations',
    week: 12, weekTitle: 'Week 12 — Health and appointments', cefr: 'A2',
    grammarFocus: 'Imperative and expressions of obligation',
    lessons: [
      [82, 'Body parts and basic health vocabulary'],
      [83, 'Describing symptoms'],
      [84, 'Visiting a doctor and making appointments'],
      [85, 'Imperative: affirmative and negative commands'],
      [86, 'Obligation and necessity: il faut, devoir'],
      [87, 'Role-play: patient and healthcare professional'],
      [88, 'Assessment: practical health conversation'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 4, monthTitle: 'Month 4 — Experiences and Future Plans',
    week: 13, weekTitle: 'Week 13 — Travel and directions', cefr: 'A2',
    grammarFocus: 'Prepositions and travel expressions',
    lessons: [
      [89, 'Countries, cities and geographical vocabulary'],
      [90, 'Transport and travel arrangements'],
      [91, 'Asking for and giving directions'],
      [92, 'Prepositions with countries and cities'],
      [93, 'Hotels, reservations and accommodation'],
      [94, 'Planning a journey in French'],
      [95, 'Assessment: complete travel scenario'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 4, monthTitle: 'Month 4 — Experiences and Future Plans',
    week: 14, weekTitle: 'Week 14 — Talking about the past I', cefr: 'A2',
    grammarFocus: 'Passé composé with avoir',
    lessons: [
      [96, 'Introduction to the French past tense'],
      [97, 'Formation of passé composé with avoir'],
      [98, 'Past participles of regular verbs'],
      [99, 'Common irregular past participles'],
      [100, 'Negation and questions in passé composé'],
      [101, 'Describing what you did yesterday'],
      [102, 'Assessment: narrate completed events'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 4, monthTitle: 'Month 4 — Experiences and Future Plans',
    week: 15, weekTitle: 'Week 15 — Talking about the past II', cefr: 'A2',
    grammarFocus: 'Passé composé with être and agreement',
    lessons: [
      [103, 'Passé composé with être'],
      [104, 'Agreement of past participles'],
      [105, 'Common movement verbs'],
      [106, 'Reflexive verbs in passé composé'],
      [107, 'Combining past-tense structures'],
      [108, 'Narrating a journey or important event'],
      [109, 'Assessment: past-tense conversation and writing'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 4, monthTitle: 'Month 4 — Experiences and Future Plans',
    week: 16, weekTitle: 'Week 16 — Memories and descriptions', cefr: 'A2',
    grammarFocus: 'Imparfait introduction',
    lessons: [
      [110, 'Childhood and memory vocabulary'],
      [111, 'Formation of imparfait'],
      [112, 'Imparfait conjugation and common uses'],
      [113, 'Describing past habits and situations'],
      [114, 'Imparfait versus passé composé introduction'],
      [115, 'Writing a short personal memory'],
      [116, 'Assessment: describe an experience from the past'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 5, monthTitle: 'Month 5 — Future, Comparisons & Pronouns',
    week: 17, weekTitle: 'Week 17 — Future plans', cefr: 'A2',
    grammarFocus: 'Futur proche and futur simple',
    lessons: [
      [117, 'Making plans and arrangements'],
      [118, 'Futur proche'],
      [119, 'Futur simple formation'],
      [120, 'Irregular future stems'],
      [121, 'Talking about intentions and predictions'],
      [122, 'Discussing personal and professional goals'],
      [123, 'Assessment: past, present and future conversation'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 5, monthTitle: 'Month 5 — Future, Comparisons & Pronouns',
    week: 18, weekTitle: 'Week 18 — Comparisons and descriptions', cefr: 'A2',
    grammarFocus: 'Comparatives, superlatives and adjective placement',
    lessons: [
      [124, 'Describing cities and environments'],
      [125, 'Comparing people and places'],
      [126, 'Superlatives: le plus, le moins'],
      [127, 'Adjective position and meaning changes'],
      [128, 'Intensifiers and descriptive expressions'],
      [129, 'Writing a comparison of two places'],
      [130, 'Assessment: descriptive speaking and writing'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 5, monthTitle: 'Month 5 — Future, Comparisons & Pronouns',
    week: 19, weekTitle: 'Week 19 — Pronouns and everyday communication', cefr: 'A2',
    grammarFocus: 'Direct and indirect object pronouns',
    lessons: [
      [131, 'Direct object pronouns: me, te, le, la, nous, vous, les'],
      [132, 'Indirect object pronouns: lui, leur and others'],
      [133, 'Position of object pronouns'],
      [134, 'Pronouns in affirmative and negative sentences'],
      [135, 'Common everyday expressions using pronouns'],
      [136, 'Practical dialogues incorporating object pronouns'],
      [137, 'Assessment: pronoun application'],
    ],
  },
  {
    stage: 2, stageTitle: 'Stage 2 — A2 Elementary Independence', month: 5, monthTitle: 'Month 5 — Future, Comparisons & Pronouns',
    week: 20, weekTitle: 'Week 20 — A2 consolidation', cefr: 'A2',
    grammarFocus: 'Integration of A2 structures',
    lessons: [
      [138, 'Review of present tense and irregular verbs'],
      [139, 'Review of passé composé and imparfait'],
      [140, 'Review of future tenses'],
      [141, 'Review of pronouns and negation'],
      [142, 'Listening and reading assessment'],
      [143, 'Speaking and writing assessment'],
      [144, 'Full A2 milestone assessment'],
      [145, 'Analyse assessment results'],
      [146, 'Revise weak grammar areas'],
      [147, 'Vocabulary consolidation'],
      [148, 'Listening and pronunciation correction'],
      [149, 'Speaking and writing correction'],
      [150, 'A2 readiness reassessment'],
    ],
  },

  // STAGE 3 — B1 INTERMEDIATE COMMUNICATION
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 6, monthTitle: 'Month 6 — Expressing Yourself',
    week: 21, weekTitle: 'Week 21 — Expressing opinions', cefr: 'B1',
    grammarFocus: 'Opinion structures and complex connectors',
    lessons: [
      [151, 'Expressing personal opinions'],
      [152, 'Agreeing and disagreeing'],
      [153, 'Giving reasons and explanations'],
      [154, 'Connectors: parce que, puisque, donc, pourtant'],
      [155, 'Contrasting ideas: cependant, toutefois, tandis que'],
      [156, 'Speaking exercise: defend a personal opinion'],
      [157, 'Assessment: structured opinion presentation'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 6, monthTitle: 'Month 6 — Expressing Yourself',
    week: 22, weekTitle: 'Week 22 — Relative pronouns', cefr: 'B1',
    grammarFocus: 'Qui, que, où and dont',
    lessons: [
      [158, 'Introduction to relative clauses'],
      [159, 'Using qui'],
      [160, 'Using que'],
      [161, 'Using où'],
      [162, 'Introduction to dont'],
      [163, 'Combining sentences using relative pronouns'],
      [164, 'Assessment: descriptions using relative clauses'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 6, monthTitle: 'Month 6 — Expressing Yourself',
    week: 23, weekTitle: 'Week 23 — Conditional and hypothetical situations', cefr: 'B1',
    grammarFocus: 'Conditionnel présent and si clauses',
    lessons: [
      [165, 'Introduction to conditional meaning'],
      [166, 'Formation of conditionnel présent'],
      [167, 'Irregular conditional stems'],
      [168, 'Polite requests and suggestions'],
      [169, 'Si + imparfait and conditionnel'],
      [170, 'Discussing hypothetical situations'],
      [171, 'Assessment: hypothetical conversation'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 6, monthTitle: 'Month 6 — Expressing Yourself',
    week: 24, weekTitle: 'Week 24 — Education and society', cefr: 'B1',
    grammarFocus: 'Paragraph construction and argument organisation',
    lessons: [
      [172, 'Education and learning vocabulary'],
      [173, 'Discussing social experiences'],
      [174, 'Describing advantages and disadvantages'],
      [175, 'Building organised paragraphs'],
      [176, 'Giving examples and supporting arguments'],
      [177, 'Writing a structured opinion text'],
      [178, 'Assessment: reading and written argument'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 7, monthTitle: 'Month 7 — Professional and Social French',
    week: 25, weekTitle: 'Week 25 — Employment and careers', cefr: 'B1',
    grammarFocus: 'Formal language and passive voice introduction',
    lessons: [
      [179, 'Professional vocabulary'],
      [180, 'Job applications and interviews'],
      [181, 'CV and career-related language'],
      [182, 'Passive voice introduction'],
      [183, 'Formal versus informal registers'],
      [184, 'Simulated professional interview'],
      [185, 'Assessment: professional communication'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 7, monthTitle: 'Month 7 — Professional and Social French',
    week: 26, weekTitle: 'Week 26 — Technology and digital life', cefr: 'B1',
    grammarFocus: 'Reported speech introduction',
    lessons: [
      [186, 'Technology and internet vocabulary'],
      [187, 'Describing devices and software'],
      [188, 'Explaining technical problems'],
      [189, 'Introduction to reported speech'],
      [190, 'Reporting what someone said'],
      [191, 'Discussing benefits and disadvantages of technology'],
      [192, 'Assessment: technology discussion'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 7, monthTitle: 'Month 7 — Professional and Social French',
    week: 27, weekTitle: 'Week 27 — Environment and society', cefr: 'B1',
    grammarFocus: 'Cause, consequence and purpose',
    lessons: [
      [193, 'Environmental vocabulary'],
      [194, 'Climate and environmental challenges'],
      [195, 'Cause-and-effect expressions'],
      [196, 'Expressing purpose and intention'],
      [197, 'Discussing possible solutions'],
      [198, 'Writing an environmental opinion text'],
      [199, 'Assessment: environmental discussion'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 7, monthTitle: 'Month 7 — Professional and Social French',
    week: 28, weekTitle: 'Week 28 — Health and lifestyle', cefr: 'B1',
    grammarFocus: 'Subjunctive introduction',
    lessons: [
      [200, 'Lifestyle and wellbeing vocabulary'],
      [201, 'Discussing habits and lifestyle choices'],
      [202, 'Introduction to subjonctif présent'],
      [203, 'Il faut que and expressions of necessity'],
      [204, 'Expressing feelings and preferences'],
      [205, 'Discussing health and social issues'],
      [206, 'Assessment: structured conversation'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 8, monthTitle: 'Month 8 — Independent Intermediate French',
    week: 29, weekTitle: 'Week 29 — News and current affairs', cefr: 'B1',
    grammarFocus: 'Passive voice and information reporting',
    lessons: [
      [207, 'News vocabulary'],
      [208, 'Understanding news headlines'],
      [209, 'Listening to short news reports'],
      [210, 'Passive voice application'],
      [211, 'Reporting information'],
      [212, 'Summarising a news story'],
      [213, 'Assessment: discuss a current event'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 8, monthTitle: 'Month 8 — Independent Intermediate French',
    week: 30, weekTitle: 'Week 30 — Culture and media', cefr: 'B1',
    grammarFocus: 'Complex sentence construction',
    lessons: [
      [214, 'French cultural vocabulary'],
      [215, 'Film, television and music'],
      [216, 'Describing artistic experiences'],
      [217, 'Comparing cultural perspectives'],
      [218, 'Understanding interviews and reviews'],
      [219, 'Writing a film or book review'],
      [220, 'Assessment: cultural discussion'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 8, monthTitle: 'Month 8 — Independent Intermediate French',
    week: 31, weekTitle: 'Week 31 — Narration and storytelling', cefr: 'B1',
    grammarFocus: 'Advanced use of past tenses',
    lessons: [
      [221, 'Structuring a story'],
      [222, 'Passé composé and imparfait refinement'],
      [223, 'Plus-que-parfait introduction'],
      [224, 'Sequencing events'],
      [225, 'Expressing reactions and consequences'],
      [226, 'Telling a detailed personal story'],
      [227, 'Assessment: spoken and written narration'],
    ],
  },
  {
    stage: 3, stageTitle: 'Stage 3 — B1 Intermediate Communication', month: 8, monthTitle: 'Month 8 — Independent Intermediate French',
    week: 32, weekTitle: 'Week 32 — B1 consolidation', cefr: 'B1',
    grammarFocus: 'B1 diagnostic and consolidation',
    lessons: [
      [228, 'B1 grammar review'],
      [229, 'B1 vocabulary and expressions'],
      [230, 'Listening comprehension assessment'],
      [231, 'Reading comprehension assessment'],
      [232, 'Writing assessment'],
      [233, 'Speaking assessment'],
      [234, 'Full B1 diagnostic examination'],
      [235, 'Analyse B1 results'],
      [236, 'Correct grammar weaknesses'],
      [237, 'Listening and pronunciation revision'],
      [238, 'Speaking fluency practice'],
      [239, 'Reading and writing revision'],
      [240, 'B1 readiness reassessment'],
    ],
  },

  // STAGE 4 — B2 UPPER INTERMEDIATE
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 9, monthTitle: 'Month 9 — Complex Ideas and Advanced Expression',
    week: 33, weekTitle: 'Week 33 — Advanced argumentation', cefr: 'B2',
    lessons: [
      [241, 'Structure of a strong argument'],
      [242, 'Supporting and challenging claims'],
      [243, 'Concession and contrast'],
      [244, 'Advanced argumentative connectors'],
      [245, 'Developing examples and evidence'],
      [246, 'Participating in a structured debate'],
      [247, 'Assessment: defend an argument'],
    ],
  },
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 9, monthTitle: 'Month 9 — Complex Ideas and Advanced Expression',
    week: 34, weekTitle: 'Week 34 — Economy and finance', cefr: 'B2',
    grammarFocus: 'Advanced hypothetical structures',
    lessons: [
      [248, 'Economic and financial vocabulary'],
      [249, 'Employment, income and cost of living'],
      [250, 'Discussing economic developments'],
      [251, 'Conditionnel passé'],
      [252, 'Advanced si clauses'],
      [253, 'Discussing economic advantages and disadvantages'],
      [254, 'Assessment: economic discussion'],
    ],
  },
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 9, monthTitle: 'Month 9 — Complex Ideas and Advanced Expression',
    week: 35, weekTitle: 'Week 35 — Public policy and social issues', cefr: 'B2',
    grammarFocus: 'Advanced subjunctive and concession',
    lessons: [
      [255, 'Government and public policy vocabulary'],
      [256, 'Social inequalities and public services'],
      [257, 'Advanced subjunctive structures'],
      [258, 'Concession and opposition'],
      [259, 'Evaluating different viewpoints'],
      [260, 'Writing a structured policy argument'],
      [261, 'Assessment: social issue debate'],
    ],
  },
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 9, monthTitle: 'Month 9 — Complex Ideas and Advanced Expression',
    week: 36, weekTitle: 'Week 36 — Science and technology', cefr: 'B2',
    grammarFocus: 'Complex explanations and advanced relative structures',
    lessons: [
      [262, 'Scientific vocabulary'],
      [263, 'Innovation and research'],
      [264, 'Explaining technical processes'],
      [265, 'Complex relative clauses'],
      [266, 'Cause, consequence and implication'],
      [267, 'Explaining a complex topic to another person'],
      [268, 'Assessment: technical presentation'],
    ],
  },
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 10, monthTitle: 'Month 10 — Academic and Professional French',
    week: 37, weekTitle: 'Week 37 — Health and society', cefr: 'B2',
    lessons: [
      [269, 'Healthcare systems and public health'],
      [270, 'Social health issues'],
      [271, 'Analysing arguments and evidence'],
      [272, 'Advanced expression of uncertainty'],
      [273, 'Nuance and qualification'],
      [274, 'Structured discussion on healthcare'],
      [275, 'Assessment: oral argument'],
    ],
  },
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 10, monthTitle: 'Month 10 — Academic and Professional French',
    week: 38, weekTitle: 'Week 38 — Politics and public debate', cefr: 'B2',
    lessons: [
      [276, 'Political and civic vocabulary'],
      [277, 'Institutions and governance'],
      [278, 'Expressing political and social arguments neutrally'],
      [279, 'Analysing opposing viewpoints'],
      [280, 'Advanced debate and rebuttal'],
      [281, 'Writing an argumentative text'],
      [282, 'Assessment: debate and writing'],
    ],
  },
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 10, monthTitle: 'Month 10 — Academic and Professional French',
    week: 39, weekTitle: 'Week 39 — Critical reading and synthesis', cefr: 'B2',
    lessons: [
      [283, 'Reading longer articles'],
      [284, 'Identifying central arguments'],
      [285, 'Recognising tone and author intention'],
      [286, 'Identifying implied meaning'],
      [287, 'Summarising complex information'],
      [288, 'Comparing multiple viewpoints'],
      [289, 'Assessment: critical reading and synthesis'],
    ],
  },
  {
    stage: 4, stageTitle: 'Stage 4 — B2 Upper Intermediate', month: 10, monthTitle: 'Month 10 — Academic and Professional French',
    week: 40, weekTitle: 'Week 40 — B2 diagnostic and consolidation', cefr: 'B2',
    lessons: [
      [290, 'B2 grammar review'],
      [291, 'Advanced vocabulary and collocations'],
      [292, 'Listening to authentic discussions'],
      [293, 'Reading complex articles'],
      [294, 'Timed writing practice'],
      [295, 'Extended oral argument'],
      [296, 'Full B2 diagnostic assessment'],
      [297, 'Analyse the B2 diagnostic'],
      [298, 'Correct major grammar and vocabulary weaknesses'],
      [299, 'Speaking and listening refinement'],
      [300, 'B2 progress reassessment'],
    ],
  },

  // STAGE 5 — EXAMINATION READINESS
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 11, monthTitle: 'Month 11 — Advanced Skill Consolidation',
    week: 41, weekTitle: 'Week 41 — Advanced writing', cefr: 'B2',
    lessons: [
      [301, 'Structure of formal written arguments'],
      [302, 'Writing introductions and conclusions'],
      [303, 'Developing arguments and examples'],
      [304, 'Using advanced connectors'],
      [305, 'Register, tone and formal language'],
      [306, 'Writing a timed argumentative essay'],
      [307, 'Assessment: written production'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 11, monthTitle: 'Month 11 — Advanced Skill Consolidation',
    week: 42, weekTitle: 'Week 42 — Advanced listening', cefr: 'B2',
    lessons: [
      [308, 'Understanding different French speaking speeds'],
      [309, 'Recognising connected speech'],
      [310, 'Understanding interviews'],
      [311, 'Understanding news and reports'],
      [312, 'Identifying implicit information'],
      [313, 'Taking notes while listening'],
      [314, 'Assessment: extended listening comprehension'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 11, monthTitle: 'Month 11 — Advanced Skill Consolidation',
    week: 43, weekTitle: 'Week 43 — Advanced speaking', cefr: 'B2',
    lessons: [
      [315, 'Speaking fluently without excessive pauses'],
      [316, 'Organising spoken arguments'],
      [317, 'Defending opinions under questioning'],
      [318, 'Comparing alternative viewpoints'],
      [319, 'Handling interruptions and follow-up questions'],
      [320, 'Delivering a structured oral presentation'],
      [321, 'Assessment: extended speaking task'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 11, monthTitle: 'Month 11 — Advanced Skill Consolidation',
    week: 44, weekTitle: 'Week 44 — Advanced reading', cefr: 'B2',
    lessons: [
      [322, 'Reading editorials'],
      [323, 'Understanding reports'],
      [324, 'Inferring meaning from context'],
      [325, 'Recognising rhetorical techniques'],
      [326, 'Comparing information from different texts'],
      [327, 'Timed reading exercises'],
      [328, 'Assessment: reading comprehension'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 12, monthTitle: 'Month 12 — Final B2 Preparation',
    week: 45, weekTitle: 'Week 45 — Examination listening', cefr: 'B2',
    lessons: [
      [329, 'Listening examination strategies'],
      [330, 'Short audio comprehension'],
      [331, 'Long audio comprehension'],
      [332, 'Recognising key details and distractors'],
      [333, 'Understanding speakers’ intentions'],
      [334, 'Timed listening simulation'],
      [335, 'Assessment and correction'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 12, monthTitle: 'Month 12 — Final B2 Preparation',
    week: 46, weekTitle: 'Week 46 — Examination reading', cefr: 'B2',
    lessons: [
      [336, 'Reading examination strategies'],
      [337, 'Understanding short informational texts'],
      [338, 'Analysing longer articles'],
      [339, 'Vocabulary inference'],
      [340, 'Identifying arguments and implied meaning'],
      [341, 'Timed reading simulation'],
      [342, 'Assessment and correction'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 12, monthTitle: 'Month 12 — Final B2 Preparation',
    week: 47, weekTitle: 'Week 47 — Examination writing', cefr: 'B2',
    lessons: [
      [343, 'Understanding the selected examination’s writing tasks'],
      [344, 'Planning written responses'],
      [345, 'Writing coherent introductions'],
      [346, 'Developing detailed arguments'],
      [347, 'Writing conclusions and recommendations'],
      [348, 'Timed writing simulation'],
      [349, 'Assessment and correction'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 12, monthTitle: 'Month 12 — Final B2 Preparation',
    week: 48, weekTitle: 'Week 48 — Examination speaking', cefr: 'B2',
    lessons: [
      [350, 'Understanding the selected examination’s oral tasks'],
      [351, 'Introducing and explaining a subject'],
      [352, 'Presenting opinions and arguments'],
      [353, 'Defending arguments under questioning'],
      [354, 'Handling difficult follow-up questions'],
      [355, 'Timed oral simulation'],
      [356, 'Assessment and correction'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 12, monthTitle: 'Month 12 — Final B2 Preparation',
    week: 49, weekTitle: 'Week 49 — First complete examination simulation', cefr: 'B2',
    lessons: [
      [357, 'Listening mock examination'],
      [358, 'Reading mock examination'],
      [359, 'Writing mock examination'],
      [360, 'Speaking mock examination'],
      [361, 'Review of all examination results'],
      [362, 'Correct major weaknesses'],
      [363, 'Consolidation and rest-balanced revision'],
    ],
  },
  {
    stage: 5, stageTitle: 'Stage 5 — Examination Readiness', month: 12, monthTitle: 'Month 12 — Final B2 Preparation',
    week: 50, weekTitle: 'Week 50 — Final performance improvement', cefr: 'B2',
    lessons: [
      [364, 'Targeted listening and reading revision'],
      [365, 'Final overall proficiency assessment and programme review'],
    ],
  },
];

export const CURRICULUM_DAYS: LessonDay[] = WEEK_DEFS.flatMap((w) =>
  w.lessons.map(([day, title]) => ({
    day,
    title,
    stage: w.stage,
    stageTitle: w.stageTitle,
    month: w.month,
    monthTitle: w.monthTitle,
    week: w.week,
    weekTitle: w.weekTitle,
    cefr: w.cefr,
    grammarFocus: w.grammarFocus,
  }))
);
