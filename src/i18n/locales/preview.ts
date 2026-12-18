import type { LocaleTable } from '../types'

// Learner preview (read-only course view) strings.
const preview: LocaleTable = {
  en: {
    title: 'Preview',
    open: 'Preview',
    close: 'Close preview',
    prev: 'Previous',
    next: 'Next',
    progress: 'Lesson {n} of {total}',
    empty: 'This lesson has no content yet.',
    finish: 'Finish',
    courseComplete: 'Course complete',
    courseCompleteText: 'You have reached the end of the course.',
    review: 'Review the course',
    watchToContinue: 'Watch the video to continue.',
    answerToContinue: 'Answer correctly to continue.',
    // Screen the preview shows the course on (author tool)
    device: 'Screen',
    device_desktop: 'Desktop',
    device_tablet: 'Tablet',
    device_phone: 'Phone',

    // Quiz
    submit: 'Submit answer',
    submitAll: 'Submit answers',
    retry: 'Try again',
    correct: 'Correct',
    incorrect: 'Incorrect',
    selectAnswer: 'Select an answer',
    yourScore: 'Your score: {score}%',
    passed: 'Passed',
    failed: 'Not passed',
    // Author shortcut on quizzes (preview window only)
    autoTest: 'Complete the test',
    autoTestHint: 'Preview only: answers the questions and submits, so you can check the result.',
    autoPass: 'Passed',
    autoFail: 'Not passed',
    autoPassOff: 'This test can’t be passed. Check its correct answers.',
    autoFailOff: 'This test can’t be failed. Check its passing score.',

    // Scenario
    restart: 'Restart',
    end: 'The end',

    // Flashcards
    flipHint: 'Click to flip',
  },
  uk: {
    title: 'Перегляд',
    open: 'Перегляд',
    close: 'Закрити перегляд',
    prev: 'Назад',
    next: 'Далі',
    progress: 'Урок {n} з {total}',
    empty: 'У цьому уроці ще немає контенту.',
    finish: 'Завершити',
    courseComplete: 'Курс завершено',
    courseCompleteText: 'Ви пройшли курс до кінця.',
    review: 'Переглянути курс',
    watchToContinue: 'Перегляньте відео, щоб продовжити.',
    answerToContinue: 'Відповідайте правильно, щоб продовжити.',
    // Screen the preview shows the course on (author tool)
    device: 'Екран',
    device_desktop: 'Комп’ютер',
    device_tablet: 'Планшет',
    device_phone: 'Телефон',

    // Quiz
    submit: 'Відповісти',
    submitAll: 'Надіслати відповіді',
    retry: 'Спробувати ще раз',
    correct: 'Правильно',
    incorrect: 'Неправильно',
    selectAnswer: 'Оберіть відповідь',
    yourScore: 'Ваш результат: {score}%',
    passed: 'Складено',
    failed: 'Не складено',
    // Author shortcut on quizzes (preview window only)
    autoTest: 'Пройти тест',
    autoTestHint: 'Лише в перегляді: відповідає на запитання й надсилає тест, щоб перевірити результат.',
    autoPass: 'Успішно',
    autoFail: 'Неуспішно',
    autoPassOff: 'Цей тест неможливо скласти. Перевірте правильні відповіді.',
    autoFailOff: 'Цей тест неможливо не скласти. Перевірте прохідний бал.',

    // Scenario
    restart: 'Спочатку',
    end: 'Кінець',

    // Flashcards
    flipHint: 'Клікніть, щоб перевернути',
  },
  fr: {
    title: 'Aperçu',
    open: 'Aperçu',
    close: 'Fermer l’aperçu',
    prev: 'Précédent',
    next: 'Suivant',
    progress: 'Leçon {n} sur {total}',
    empty: 'Cette leçon n’a pas encore de contenu.',
    finish: 'Terminer',
    courseComplete: 'Cours terminé',
    courseCompleteText: 'Vous avez atteint la fin du cours.',
    review: 'Revoir le cours',
    watchToContinue: 'Regardez la vidéo pour continuer.',
    answerToContinue: 'Répondez correctement pour continuer.',
    // Screen the preview shows the course on (author tool)
    device: 'Écran',
    device_desktop: 'Ordinateur',
    device_tablet: 'Tablette',
    device_phone: 'Téléphone',

    // Quiz
    submit: 'Valider la réponse',
    submitAll: 'Valider les réponses',
    retry: 'Réessayer',
    correct: 'Correct',
    incorrect: 'Incorrect',
    selectAnswer: 'Sélectionnez une réponse',
    yourScore: 'Votre score : {score} %',
    passed: 'Réussi',
    failed: 'Non réussi',
    // Author shortcut on quizzes (preview window only)
    autoTest: 'Passer le test',
    autoTestHint: 'Aperçu uniquement : répond aux questions et les valide, pour que vous puissiez vérifier le résultat.',
    autoPass: 'Réussi',
    autoFail: 'Non réussi',
    autoPassOff: 'Ce test ne peut pas être réussi. Vérifiez ses bonnes réponses.',
    autoFailOff: 'Ce test ne peut pas être raté. Vérifiez son score de réussite.',

    // Scenario
    restart: 'Recommencer',
    end: 'Fin',

    // Flashcards
    flipHint: 'Cliquez pour retourner',
  },
  es: {
    title: 'Vista previa',
    open: 'Vista previa',
    close: 'Cerrar la vista previa',
    prev: 'Anterior',
    next: 'Siguiente',
    progress: 'Lección {n} de {total}',
    empty: 'Esta lección aún no tiene contenido.',
    finish: 'Finalizar',
    courseComplete: 'Curso completado',
    courseCompleteText: 'Has llegado al final del curso.',
    review: 'Repasar el curso',
    watchToContinue: 'Mira el video para continuar.',
    answerToContinue: 'Responde correctamente para continuar.',
    // Screen the preview shows the course on (author tool)
    device: 'Pantalla',
    device_desktop: 'Escritorio',
    device_tablet: 'Tableta',
    device_phone: 'Teléfono',

    // Quiz
    submit: 'Enviar respuesta',
    submitAll: 'Enviar respuestas',
    retry: 'Intentar de nuevo',
    correct: 'Correcto',
    incorrect: 'Incorrecto',
    selectAnswer: 'Selecciona una respuesta',
    yourScore: 'Tu puntuación: {score} %',
    passed: 'Aprobado',
    failed: 'No aprobado',
    // Author shortcut on quizzes (preview window only)
    autoTest: 'Completar la prueba',
    autoTestHint: 'Solo en la vista previa: responde las preguntas y las envía, para que puedas comprobar el resultado.',
    autoPass: 'Aprobado',
    autoFail: 'No aprobado',
    autoPassOff: 'Esta prueba no se puede aprobar. Revisa sus respuestas correctas.',
    autoFailOff: 'Esta prueba no se puede suspender. Revisa su puntuación mínima.',

    // Scenario
    restart: 'Reiniciar',
    end: 'Fin',

    // Flashcards
    flipHint: 'Haz clic para girar',
  },
  ar: {
    title: 'معاينة',
    open: 'معاينة',
    close: 'إغلاق المعاينة',
    prev: 'السابق',
    next: 'التالي',
    progress: 'الدرس {n} من {total}',
    empty: 'لا يوجد محتوى لهذا الدرس بعد.',
    finish: 'إنهاء',
    courseComplete: 'اكتملت الدورة',
    courseCompleteText: 'وصلت إلى نهاية الدورة.',
    review: 'مراجعة الدورة',
    watchToContinue: 'شاهد الفيديو للمتابعة.',
    answerToContinue: 'أجب بشكل صحيح للمتابعة.',
    device: 'الشاشة',
    device_desktop: 'حاسوب',
    device_tablet: 'جهاز لوحي',
    device_phone: 'هاتف',
    submit: 'إرسال الإجابة',
    submitAll: 'إرسال الإجابات',
    retry: 'حاول مجددًا',
    correct: 'صحيح',
    incorrect: 'خطأ',
    selectAnswer: 'اختر إجابة',
    yourScore: 'درجتك {score}٪',
    passed: 'ناجح',
    failed: 'لم تنجح',
    autoTest: 'إكمال الاختبار',
    autoTestHint: 'للمعاينة فقط، يجيب عن الأسئلة ويرسلها للتحقق من النتيجة.',
    autoPass: 'ناجح',
    autoFail: 'لم تنجح',
    autoPassOff: 'يستحيل اجتياز الاختبار. راجع الإجابات الصحيحة.',
    autoFailOff: 'يستحيل الرسوب. راجع درجة النجاح.',
    restart: 'إعادة البدء',
    end: 'النهاية',
    flipHint: 'انقر للقلب',
  },
  de: {
    title: 'Vorschau',
    open: 'Vorschau',
    close: 'Vorschau schließen',
    prev: 'Zurück',
    next: 'Weiter',
    progress: 'Lektion {n} von {total}',
    empty: 'Diese Lektion hat noch keinen Inhalt.',
    finish: 'Beenden',
    courseComplete: 'Kurs abgeschlossen',
    courseCompleteText: 'Sie haben das Ende des Kurses erreicht.',
    review: 'Kurs wiederholen',
    watchToContinue: 'Sehen Sie sich das Video an, um fortzufahren.',
    answerToContinue: 'Antworten Sie richtig, um fortzufahren.',
    // Screen the preview shows the course on (author tool)
    device: 'Bildschirm',
    device_desktop: 'Desktop',
    device_tablet: 'Tablet',
    device_phone: 'Smartphone',

    // Quiz
    submit: 'Antwort abgeben',
    submitAll: 'Antworten abgeben',
    retry: 'Erneut versuchen',
    correct: 'Richtig',
    incorrect: 'Falsch',
    selectAnswer: 'Wählen Sie eine Antwort',
    yourScore: 'Ihr Ergebnis: {score} %',
    passed: 'Bestanden',
    failed: 'Nicht bestanden',
    // Author shortcut on quizzes (preview window only)
    autoTest: 'Test absolvieren',
    autoTestHint: 'Nur in der Vorschau: beantwortet die Fragen und gibt sie ab, damit Sie das Ergebnis prüfen können.',
    autoPass: 'Bestanden',
    autoFail: 'Nicht bestanden',
    autoPassOff: 'Dieser Test kann nicht bestanden werden – prüfen Sie die richtigen Antworten.',
    autoFailOff: 'In diesem Test kann man nicht durchfallen – prüfen Sie die Bestehensgrenze.',

    // Scenario
    restart: 'Neu starten',
    end: 'Ende',

    // Flashcards
    flipHint: 'Zum Umdrehen klicken',
  },
}

export default preview
