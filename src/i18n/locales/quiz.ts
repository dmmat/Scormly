import type { LocaleTable } from '../types'

// UI strings for the quiz block.
const quiz: LocaleTable = {
  en: {
    passingScore: 'Passing score, %',
    showAnswers: 'Show correct answers',
    showAnswersHelp: 'After submitting, reveal which answers were right and any feedback. Off shows only the score.',
    requireCorrect: 'Require correct answers',
    requireCorrectHelp: 'Learners can\'t move on until all their answers are correct. They can try again as many times as they need.',
    questionN: 'Question {n}',

    typeSingle: 'Single answer',
    typeMultiple: 'Multiple answers',
    typeMatching: 'Matching',
    typeSequence: 'Put in order',
    typeFillBlanks: 'Fill in the blanks',
    typeSingleDesc: 'One correct option',
    typeMultipleDesc: 'Several correct options',
    typeMatchingDesc: 'Pair items with answers, or sort them into categories',
    typeSequenceDesc: 'Arrange the steps in the right order',
    typeFillBlanksDesc: 'Type or pick the missing words',
    questionType: 'Question type',

    promptLabel: 'Question',
    promptPlaceholder: 'Question text…',

    feedbackCorrect: 'If the answer is correct',
    feedbackIncorrect: 'If the answer is wrong',
    questionFeedbackPlaceholder: 'Explanation shown after answering (optional)',

    optionPlaceholder: 'Option text',
    optionFeedbackPlaceholder: 'Feedback',
    pairLeftPlaceholder: 'Left',
    pairRightPlaceholder: 'Right',

    addOption: '+ Option',
    addPair: '+ Pair',
    addQuestion: '+ Add question',

    removeQuestion: 'Remove question',
    removeOption: 'Remove option',
    removePair: 'Remove pair',
    correctOption: 'Correct option',
  },
  uk: {
    passingScore: 'Прохідний бал, %',
    showAnswers: 'Показувати правильні відповіді',
    showAnswersHelp: 'Після відповіді показувати, що правильно, і фідбек. Якщо вимкнено, лише бал.',
    requireCorrect: 'Вимагати правильні відповіді',
    requireCorrectHelp: 'Студент не зможе рухатися далі, доки всі відповіді не будуть правильними. Пробувати можна скільки завгодно разів.',
    questionN: 'Питання {n}',

    typeSingle: 'Одна відповідь',
    typeMultiple: 'Декілька відповідей',
    typeMatching: 'Відповідність',
    typeSequence: 'Упорядкувати',
    typeFillBlanks: 'Заповнити пропуски',
    typeSingleDesc: 'Один правильний варіант',
    typeMultipleDesc: 'Кілька правильних варіантів',
    typeMatchingDesc: 'Поєднати пари або розсортувати за категоріями',
    typeSequenceDesc: 'Розставити кроки в правильному порядку',
    typeFillBlanksDesc: 'Вписати чи обрати пропущені слова',
    questionType: 'Тип питання',

    promptLabel: 'Питання',
    promptPlaceholder: 'Текст питання…',

    feedbackCorrect: 'Якщо відповідь правильна',
    feedbackIncorrect: 'Якщо відповідь неправильна',
    questionFeedbackPlaceholder: 'Пояснення після відповіді (необов’язково)',

    optionPlaceholder: 'Текст варіанта',
    optionFeedbackPlaceholder: 'Фідбек',
    pairLeftPlaceholder: 'Ліворуч',
    pairRightPlaceholder: 'Праворуч',

    addOption: '+ Варіант',
    addPair: '+ Пара',
    addQuestion: '+ Додати питання',

    removeQuestion: 'Видалити питання',
    removeOption: 'Видалити варіант',
    removePair: 'Видалити пару',
    correctOption: 'Правильний варіант',
  },
  fr: {
    passingScore: 'Score de réussite, %',
    showAnswers: 'Afficher les bonnes réponses',
    showAnswersHelp: 'Après validation, indique quelles réponses étaient justes et affiche le feedback. Désactivé : seul le score est affiché.',
    requireCorrect: 'Exiger les bonnes réponses',
    requireCorrectHelp: 'L’apprenant ne peut pas continuer tant que toutes ses réponses ne sont pas correctes. Il peut réessayer autant de fois que nécessaire.',
    questionN: 'Question {n}',

    typeSingle: 'Réponse unique',
    typeMultiple: 'Réponses multiples',
    typeMatching: 'Association',
    typeSequence: 'Remettre dans l’ordre',
    typeFillBlanks: 'Texte à trous',
    typeSingleDesc: 'Une seule bonne option',
    typeMultipleDesc: 'Plusieurs bonnes options',
    typeMatchingDesc: 'Associer des éléments à leurs réponses, ou les classer par catégories',
    typeSequenceDesc: 'Remettre les étapes dans le bon ordre',
    typeFillBlanksDesc: 'Saisir ou choisir les mots manquants',
    questionType: 'Type de question',

    promptLabel: 'Question',
    promptPlaceholder: 'Texte de la question…',

    feedbackCorrect: 'Si la réponse est correcte',
    feedbackIncorrect: 'Si la réponse est fausse',
    questionFeedbackPlaceholder: 'Explication affichée après la réponse (facultatif)',

    optionPlaceholder: 'Texte de l’option',
    optionFeedbackPlaceholder: 'Feedback',
    pairLeftPlaceholder: 'Gauche',
    pairRightPlaceholder: 'Droite',

    addOption: '+ Option',
    addPair: '+ Paire',
    addQuestion: '+ Ajouter une question',

    removeQuestion: 'Supprimer la question',
    removeOption: 'Supprimer l’option',
    removePair: 'Supprimer la paire',
    correctOption: 'Bonne option',
  },
  es: {
    passingScore: 'Puntuación mínima, %',
    showAnswers: 'Mostrar las respuestas correctas',
    showAnswersHelp: 'Tras enviar, muestra qué respuestas eran correctas y la retroalimentación. Si está desactivado, solo se muestra la puntuación.',
    requireCorrect: 'Exigir respuestas correctas',
    requireCorrectHelp: 'El alumno no puede continuar hasta que todas sus respuestas sean correctas. Puede intentarlo tantas veces como necesite.',
    questionN: 'Pregunta {n}',

    typeSingle: 'Respuesta única',
    typeMultiple: 'Respuestas múltiples',
    typeMatching: 'Emparejar',
    typeSequence: 'Poner en orden',
    typeFillBlanks: 'Rellenar huecos',
    typeSingleDesc: 'Una sola opción correcta',
    typeMultipleDesc: 'Varias opciones correctas',
    typeMatchingDesc: 'Emparejar elementos con sus respuestas o clasificarlos en categorías',
    typeSequenceDesc: 'Colocar los pasos en el orden correcto',
    typeFillBlanksDesc: 'Escribir o elegir las palabras que faltan',
    questionType: 'Tipo de pregunta',

    promptLabel: 'Pregunta',
    promptPlaceholder: 'Texto de la pregunta…',

    feedbackCorrect: 'Si la respuesta es correcta',
    feedbackIncorrect: 'Si la respuesta es incorrecta',
    questionFeedbackPlaceholder: 'Explicación que se muestra tras responder (opcional)',

    optionPlaceholder: 'Texto de la opción',
    optionFeedbackPlaceholder: 'Retroalimentación',
    pairLeftPlaceholder: 'Izquierda',
    pairRightPlaceholder: 'Derecha',

    addOption: '+ Opción',
    addPair: '+ Par',
    addQuestion: '+ Añadir pregunta',

    removeQuestion: 'Quitar pregunta',
    removeOption: 'Quitar opción',
    removePair: 'Quitar par',
    correctOption: 'Opción correcta',
  },
  de: {
    passingScore: 'Bestehensgrenze, %',
    showAnswers: 'Richtige Antworten anzeigen',
    showAnswersHelp: 'Zeigt nach dem Absenden, welche Antworten richtig waren, samt Feedback. Ist die Option aus, wird nur das Ergebnis angezeigt.',
    requireCorrect: 'Richtige Antworten verlangen',
    requireCorrectHelp: 'Die Lernenden können erst weitermachen, wenn alle Antworten richtig sind. Sie können es beliebig oft erneut versuchen.',
    questionN: 'Frage {n}',

    typeSingle: 'Einzelantwort',
    typeMultiple: 'Mehrfachantwort',
    typeMatching: 'Zuordnen',
    typeSequence: 'In Reihenfolge bringen',
    typeFillBlanks: 'Lückentext',
    typeSingleDesc: 'Eine richtige Option',
    typeMultipleDesc: 'Mehrere richtige Optionen',
    typeMatchingDesc: 'Elemente Antworten zuordnen oder in Kategorien sortieren',
    typeSequenceDesc: 'Die Schritte in die richtige Reihenfolge bringen',
    typeFillBlanksDesc: 'Fehlende Wörter eingeben oder auswählen',
    questionType: 'Fragetyp',

    promptLabel: 'Frage',
    promptPlaceholder: 'Fragetext…',

    feedbackCorrect: 'Wenn die Antwort richtig ist',
    feedbackIncorrect: 'Wenn die Antwort falsch ist',
    questionFeedbackPlaceholder: 'Erklärung, die nach der Antwort angezeigt wird (optional)',

    optionPlaceholder: 'Text der Option',
    optionFeedbackPlaceholder: 'Feedback',
    pairLeftPlaceholder: 'Links',
    pairRightPlaceholder: 'Rechts',

    addOption: '+ Option',
    addPair: '+ Paar',
    addQuestion: '+ Frage hinzufügen',

    removeQuestion: 'Frage entfernen',
    removeOption: 'Option entfernen',
    removePair: 'Paar entfernen',
    correctOption: 'Richtige Option',
  },
}

export default quiz
