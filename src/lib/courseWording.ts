import { PLAYER_LANGUAGES, type Course, type PlayerLanguage } from '../types/course'
import type { Language } from '../i18n/types'

// What the learner's buttons and messages call the package when the author
// renames it (settings.courseLabel): a course built as one lesson of a bigger
// course in the LMS reads "Start lesson", not "Start course".
//
// The word goes into the phrases as typed, so each language uses it only where
// one form fits: after a verb ("Start …"), which is the form the settings ask
// for (with its article in French, Spanish, Italian and Portuguese). A phrase
// that would need another case, a preposition merged with the article or an
// agreeing participle is worded without the word instead. {c} is the word,
// {C} the word with a capital first letter. Lessons inside it can be renamed
// too (settings.lessonLabel / lessonsLabel: "Part 2 of 5", "Parts").
//
// The player has no copy of this table: an export embeds the finished phrases
// (courseWording) in course-data.js.

export type PlayerLang = (typeof PLAYER_LANGUAGES)[number]

/** Player string keys that name the package. */
export type CourseKey =
  | 'startCourse' | 'continueCourse' | 'exitCourse' | 'courseComplete'
  | 'courseCompleteText' | 'courseIncomplete' | 'courseIncompleteText'
  | 'courseFailed' | 'courseFailedText' | 'review' | 'courseHome'
  /** The in-app preview's end screen: no window to close there. */
  | 'courseCompleteShort'
/** Keys that name one lesson ("Lesson 2 of 5"). */
export type LessonKey =
  | 'progress' | 'lessonAnnounce' | 'unitLesson' | 'dottedLesson' | 'lessonOnly' | 'nextLesson' | 'empty'
/** Keys that name several ("Lessons", "4 lessons"). */
export type LessonsKey =
  | 'lessonsMenu' | 'lessonsCount' | 'unfinishedLessons' | 'retakeLessons' | 'lessonNav' | 'courseFailedText'
export type WordingKey = CourseKey | LessonKey | LessonsKey

interface Wording {
  /** The default word, in the form the phrases need (the field's placeholder). */
  course: string
  /** Words to offer; the first one is the example shown for an empty field. */
  suggestions: string[]
  phrases: Partial<Record<CourseKey, string>>
  /** The same for a lesson: {l} / {L} one, {ls} / {LS} several, both as they
   *  stand before a number or alone ("Part 2 of 5", "Parts"). */
  lesson: {
    one: string
    many: string
    /** [one, many] pairs to offer. */
    suggestions: [string, string][]
    onePhrases: Record<LessonKey, string>
    manyPhrases: Record<LessonsKey, string>
  }
}

export const COURSE_WORDING: Record<PlayerLang, Wording> = {
  en: {
    course: 'course',
    suggestions: ['lesson', 'module', 'training'],
    phrases: {
      startCourse: 'Start {c}',
      continueCourse: 'Continue {c}',
      exitCourse: 'Exit {c}',
      courseComplete: '{C} complete',
      courseCompleteText: 'You have reached the end of the {c}. You can close this window.',
      courseCompleteShort: 'You have reached the end of the {c}.',
      courseIncomplete: 'The {c} is not complete yet',
      courseIncompleteText: 'Some activities still need your answer. Finish them to complete the {c}. Your progress is saved.',
      courseFailed: 'The {c} is not passed yet',
      review: 'Review the {c}',
      courseHome: '{C} home',
    },
    lesson: {
      one: 'lesson',
      many: 'lessons',
      suggestions: [['part', 'parts'], ['topic', 'topics'], ['chapter', 'chapters']],
      onePhrases: {
        progress: '{L} {n} of {total}',
        lessonAnnounce: '{L} {n} of {total}: {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Next {l}',
        empty: 'This {l} has no content yet.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{n} {ls}',
        unfinishedLessons: 'Unfinished {ls}',
        retakeLessons: '{LS} with tests to retake',
        lessonNav: 'Navigation',
        courseFailedText: 'You need {p}% to pass. Retake the tests listed below. Your progress is saved.',
      },
    },
  },
  uk: {
    course: 'курс',
    suggestions: ['урок', 'модуль', 'тренінг'],
    phrases: {
      startCourse: 'Почати {c}',
      continueCourse: 'Продовжити {c}',
      exitCourse: 'Вийти',
      courseComplete: '{C} завершено',
      courseCompleteText: 'Ви пройшли {c} до кінця. Це вікно можна закрити.',
      courseCompleteShort: 'Ви пройшли {c} до кінця.',
      courseIncomplete: '{C} ще не завершено',
      courseIncompleteText: 'Деякі завдання ще чекають на вашу відповідь. Виконайте їх, щоб завершити {c}. Ваш прогрес збережено.',
      courseFailed: '{C} ще не складено',
      review: 'Переглянути {c}',
      courseHome: 'На початок',
    },
    lesson: {
      one: 'урок',
      many: 'уроки',
      suggestions: [['частина', 'частини'], ['тема', 'теми'], ['заняття', 'заняття']],
      onePhrases: {
        progress: '{L} {n} з {total}',
        lessonAnnounce: '{L} {n} з {total}: {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Далі',
        empty: 'Тут ще немає контенту.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{LS}: {n}',
        unfinishedLessons: 'Ще не завершено',
        retakeLessons: 'Тести для перескладання',
        lessonNav: 'Навігація',
        courseFailedText: 'Щоб скласти, потрібно {p}%. Перескладіть тести зі списку нижче. Ваш прогрес збережено.',
      },
    },
  },
  es: {
    course: 'el curso',
    suggestions: ['la lección', 'el módulo', 'la formación'],
    phrases: {
      startCourse: 'Empezar {c}',
      continueCourse: 'Continuar {c}',
      exitCourse: 'Salir',
      courseComplete: 'Has completado {c}',
      courseCompleteText: 'Has llegado al final. Ya puedes cerrar esta ventana.',
      courseCompleteShort: 'Has llegado al final.',
      courseIncomplete: 'Aún no has completado {c}',
      courseIncompleteText: 'Algunas actividades todavía esperan tu respuesta. Complétalas para terminar {c}; tu progreso se ha guardado.',
      courseFailed: 'Todavía no has aprobado {c}',
      review: 'Repasar {c}',
      courseHome: 'Inicio',
    },
    lesson: {
      one: 'lección',
      many: 'lecciones',
      suggestions: [['parte', 'partes'], ['tema', 'temas'], ['capítulo', 'capítulos']],
      onePhrases: {
        progress: '{L} {n} de {total}',
        lessonAnnounce: '{L} {n} de {total}: {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Siguiente',
        empty: 'Aquí todavía no hay contenido.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{LS}: {n}',
        unfinishedLessons: 'Sin terminar',
        retakeLessons: 'Pruebas por repetir',
        lessonNav: 'Navegación',
        courseFailedText: 'Necesitas un {p} % para aprobar. Repite las pruebas de la lista; tu progreso se ha guardado.',
      },
    },
  },
  fr: {
    course: 'le cours',
    suggestions: ['la leçon', 'le module', 'la formation'],
    phrases: {
      startCourse: 'Commencer {c}',
      continueCourse: 'Reprendre {c}',
      exitCourse: 'Quitter {c}',
      courseComplete: 'Vous avez terminé {c}',
      courseCompleteText: 'Vous avez tout parcouru. Vous pouvez fermer cette fenêtre.',
      courseCompleteShort: 'Vous avez tout parcouru.',
      courseIncomplete: 'Vous n’avez pas encore terminé {c}',
      courseIncompleteText: 'Certaines activités attendent encore votre réponse. Terminez-les pour achever {c}. Votre progression est enregistrée.',
      courseFailed: 'Vous n’avez pas encore validé {c}',
      courseFailedText: 'Il faut {p} % pour valider {c}. Repassez les tests de ces leçons. Votre progression est enregistrée.',
      review: 'Revoir {c}',
      courseHome: 'Accueil',
    },
    lesson: {
      one: 'leçon',
      many: 'leçons',
      suggestions: [['partie', 'parties'], ['thème', 'thèmes'], ['chapitre', 'chapitres']],
      onePhrases: {
        progress: '{L} {n} sur {total}',
        lessonAnnounce: '{L} {n} sur {total} : {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Suivant',
        empty: 'Il n’y a pas encore de contenu ici.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{LS} : {n}',
        unfinishedLessons: 'À terminer',
        retakeLessons: 'Tests à repasser',
        lessonNav: 'Navigation',
        courseFailedText: 'Il faut {p} % pour réussir. Repassez les tests ci-dessous. Votre progression est enregistrée.',
      },
    },
  },
  de: {
    course: 'Kurs',
    suggestions: ['Lektion', 'Modul', 'Schulung'],
    phrases: {
      startCourse: '{C} starten',
      continueCourse: '{C} fortsetzen',
      exitCourse: '{C} verlassen',
      courseComplete: '{C} abgeschlossen',
      courseCompleteText: 'Sie haben das Ende erreicht. Sie können dieses Fenster jetzt schließen.',
      courseCompleteShort: 'Sie haben das Ende erreicht.',
      courseIncomplete: '{C} noch nicht abgeschlossen',
      courseIncompleteText: 'Einige Aufgaben warten noch auf Ihre Antwort. Erledigen Sie sie, um alles abzuschließen – Ihr Fortschritt ist gespeichert.',
      courseFailed: '{C} noch nicht bestanden',
      review: '{C} noch einmal ansehen',
      courseHome: 'Startseite',
    },
    lesson: {
      one: 'Lektion',
      many: 'Lektionen',
      suggestions: [['Teil', 'Teile'], ['Thema', 'Themen'], ['Kapitel', 'Kapitel']],
      onePhrases: {
        progress: '{L} {n} von {total}',
        lessonAnnounce: '{L} {n} von {total}: {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Weiter',
        empty: 'Hier gibt es noch keinen Inhalt.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{LS}: {n}',
        unfinishedLessons: 'Noch nicht abgeschlossen',
        retakeLessons: 'Tests zum Wiederholen',
        lessonNav: 'Navigation',
        courseFailedText: 'Zum Bestehen benötigen Sie {p} %. Wiederholen Sie die unten aufgeführten Tests – Ihr Fortschritt ist gespeichert.',
      },
    },
  },
  it: {
    course: 'il corso',
    suggestions: ['la lezione', 'il modulo', 'la formazione'],
    phrases: {
      startCourse: 'Inizia {c}',
      continueCourse: 'Continua {c}',
      exitCourse: 'Esci',
      courseComplete: 'Hai completato {c}',
      courseCompleteText: 'Hai raggiunto la fine. Ora puoi chiudere questa finestra.',
      courseCompleteShort: 'Hai raggiunto la fine.',
      courseIncomplete: 'Non hai ancora completato {c}',
      courseIncompleteText: 'Alcune attività attendono ancora la tua risposta. Completale per terminare {c}: i tuoi progressi sono salvati.',
      courseFailed: 'Non hai ancora superato {c}',
      review: 'Rivedi {c}',
      courseHome: 'Pagina iniziale',
    },
    lesson: {
      one: 'lezione',
      many: 'lezioni',
      suggestions: [['parte', 'parti'], ['argomento', 'argomenti'], ['capitolo', 'capitoli']],
      onePhrases: {
        progress: '{L} {n} di {total}',
        lessonAnnounce: '{L} {n} di {total}: {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Avanti',
        empty: 'Qui non ci sono ancora contenuti.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{LS}: {n}',
        unfinishedLessons: 'Da completare',
        retakeLessons: 'Test da ripetere',
        lessonNav: 'Navigazione',
        courseFailedText: 'Per superarlo serve il {p}%. Ripeti i test elencati qui sotto: i tuoi progressi sono salvati.',
      },
    },
  },
  nl: {
    course: 'cursus',
    suggestions: ['les', 'module', 'training'],
    phrases: {
      startCourse: '{C} starten',
      continueCourse: '{C} hervatten',
      exitCourse: '{C} verlaten',
      courseComplete: '{C} afgerond',
      courseCompleteText: 'Je hebt het einde bereikt. Je kunt dit venster nu sluiten.',
      courseCompleteShort: 'Je hebt het einde bereikt.',
      courseIncomplete: '{C} nog niet afgerond',
      courseIncompleteText: 'Sommige opdrachten wachten nog op je antwoord. Rond ze af om alles te voltooien; je voortgang is opgeslagen.',
      courseFailed: 'Je bent nog niet geslaagd',
      review: '{C} nog eens bekijken',
      courseHome: 'Startpagina',
    },
    lesson: {
      one: 'les',
      many: 'lessen',
      suggestions: [['deel', 'delen'], ['onderwerp', 'onderwerpen'], ['hoofdstuk', 'hoofdstukken']],
      onePhrases: {
        progress: '{L} {n} van {total}',
        lessonAnnounce: '{L} {n} van {total}: {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Volgende',
        empty: 'Hier staat nog geen inhoud.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{LS}: {n}',
        unfinishedLessons: 'Nog niet afgerond',
        retakeLessons: 'Toetsen om opnieuw te maken',
        lessonNav: 'Navigatie',
        courseFailedText: 'Je hebt {p}% nodig om te slagen. Maak de onderstaande toetsen opnieuw; je voortgang is opgeslagen.',
      },
    },
  },
  pt: {
    course: 'o curso',
    suggestions: ['a lição', 'o módulo', 'o treinamento'],
    phrases: {
      startCourse: 'Iniciar {c}',
      continueCourse: 'Continuar {c}',
      exitCourse: 'Sair',
      courseComplete: 'Você concluiu {c}',
      courseCompleteText: 'Você chegou ao fim. Já pode fechar esta janela.',
      courseCompleteShort: 'Você chegou ao fim.',
      courseIncomplete: 'Você ainda não concluiu {c}',
      courseIncompleteText: 'Algumas atividades ainda aguardam sua resposta. Conclua-as para terminar {c}. Seu progresso está salvo.',
      review: 'Revisar {c}',
      courseHome: 'Início',
    },
    lesson: {
      one: 'lição',
      many: 'lições',
      suggestions: [['parte', 'partes'], ['tópico', 'tópicos'], ['capítulo', 'capítulos']],
      onePhrases: {
        progress: '{L} {n} de {total}',
        lessonAnnounce: '{L} {n} de {total}: {title}',
        unitLesson: '{unit} {u} · {L} {n}',
        dottedLesson: '{L} {u}.{n}',
        lessonOnly: '{L} {n}',
        nextLesson: 'Próximo',
        empty: 'Ainda não há conteúdo aqui.',
      },
      manyPhrases: {
        lessonsMenu: '{LS}',
        lessonsCount: '{LS}: {n}',
        unfinishedLessons: 'A concluir',
        retakeLessons: 'Testes para refazer',
        lessonNav: 'Navegação',
        courseFailedText: 'São necessários {p}% para a aprovação. Refaça os testes listados abaixo. Seu progresso está salvo.',
      },
    },
  },
}

/** The author's words; '' where the usual one stays. */
export interface WordingWords {
  course: string
  lesson: string
  lessons: string
}

export function wordingWords(course: Pick<Course, 'settings'>): WordingWords {
  const s = course.settings
  return {
    course: s?.courseLabel?.trim() ?? '',
    lesson: s?.lessonLabel?.trim() ?? '',
    lessons: s?.lessonsLabel?.trim() ?? '',
  }
}

const capital = (word: string) => word.charAt(0).toLocaleUpperCase() + word.slice(1)

function fill(template: string, words: WordingWords): string {
  const values: Record<string, string> = {
    '{c}': words.course, '{C}': capital(words.course),
    '{l}': words.lesson, '{L}': capital(words.lesson),
    '{ls}': words.lessons, '{LS}': capital(words.lessons),
  }
  return template.replace(/\{(?:c|C|l|L|ls|LS)\}/g, (m) => values[m])
}

/**
 * One language's phrases with the words in place: only those of the words
 * that are set. A phrase about several lessons wins over the course's one
 * for the same key (it names neither).
 */
export function wordingFor(lang: PlayerLang, words: Partial<WordingWords>): Partial<Record<WordingKey, string>> {
  const w: WordingWords = { course: '', lesson: '', lessons: '', ...words }
  const table = COURSE_WORDING[lang]
  const templates: Partial<Record<WordingKey, string>> = {
    ...(w.course && table.phrases),
    ...(w.lesson && table.lesson.onePhrases),
    ...(w.lessons && table.lesson.manyPhrases),
  }
  const out: Partial<Record<WordingKey, string>> = {}
  for (const [key, template] of Object.entries(templates)) out[key as WordingKey] = fill(template, w)
  return out
}

/**
 * The language the editor shows these phrases in: the player language the
 * author fixed, else the app's own (every app language is a player language).
 */
export function wordingLanguage(setting: PlayerLanguage | undefined, appLang: Language): PlayerLang {
  if (setting && setting !== 'auto') return setting
  return (PLAYER_LANGUAGES as readonly string[]).includes(appLang) ? (appLang as PlayerLang) : 'en'
}

/**
 * For an export: every player language's phrases (the player picks its
 * language at launch), without the preview-only one. Undefined = no renaming.
 */
export function playerWording(course: Pick<Course, 'settings'>): Record<string, Record<string, string>> | undefined {
  const words = wordingWords(course)
  if (!words.course && !words.lesson && !words.lessons) return undefined
  const out: Record<string, Record<string, string>> = {}
  for (const lang of PLAYER_LANGUAGES) {
    const { courseCompleteShort: _preview, ...phrases } = wordingFor(lang, words)
    out[lang] = phrases
  }
  return out
}
