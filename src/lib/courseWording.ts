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
// {C} the word with a capital first letter.
//
// The player has no copy of this table: an export embeds the finished phrases
// (courseWording) in course-data.js.

export type PlayerLang = (typeof PLAYER_LANGUAGES)[number]

/** Player string keys that name the package. */
export type WordingKey =
  | 'startCourse' | 'continueCourse' | 'exitCourse' | 'courseComplete'
  | 'courseCompleteText' | 'courseIncomplete' | 'courseIncompleteText'
  | 'courseFailed' | 'courseFailedText' | 'review' | 'courseHome'
  /** The in-app preview's end screen: no window to close there. */
  | 'courseCompleteShort'

interface Wording {
  /** The default word, in the form the phrases need (the field's placeholder). */
  course: string
  /** Words to offer; the first one is the example shown for an empty field. */
  suggestions: string[]
  phrases: Partial<Record<WordingKey, string>>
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
  },
}

/** The author's word for the package, or '' when it is just a course. */
export function courseLabel(course: Pick<Course, 'settings'>): string {
  return course.settings?.courseLabel?.trim() ?? ''
}

function fill(template: string, word: string): string {
  const capital = word.charAt(0).toLocaleUpperCase() + word.slice(1)
  return template.split('{c}').join(word).split('{C}').join(capital)
}

/** One language's phrases with the word in place. */
export function wordingFor(lang: PlayerLang, word: string): Partial<Record<WordingKey, string>> {
  const out: Partial<Record<WordingKey, string>> = {}
  for (const [key, template] of Object.entries(COURSE_WORDING[lang].phrases)) {
    out[key as WordingKey] = fill(template, word)
  }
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
  const word = courseLabel(course)
  if (!word) return undefined
  const out: Record<string, Record<string, string>> = {}
  for (const lang of PLAYER_LANGUAGES) {
    const { courseCompleteShort: _preview, ...phrases } = wordingFor(lang, word)
    out[lang] = phrases
  }
  return out
}
