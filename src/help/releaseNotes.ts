import type { Language } from '../i18n/types'

// Builder release notes for the "What's new" dialog, newest first. Add an
// entry when shipping user-visible changes; the id doubles as the "seen" marker
// (a new id lights up the Help badge once for returning authors).
export interface Release {
  id: string
  /** YYYY-MM-DD; omitted while the release is still in progress. */
  date?: string
  items: Record<Language, string[]>
}

export const RELEASES: Release[] = [
  {
    id: '2026-12-22-finish',
    date: '2026-12-22',
    items: {
      en: [
        'Finish can now exit the course right away: Project settings → Learner experience → “When the learner clicks Finish”. The progress is saved and the session in the LMS ends without the extra Exit click. After exiting, the course no longer says the window can be closed when the LMS doesn’t allow it.',
      ],
      uk: [
        'Кнопка «Завершити» тепер може одразу виходити з курсу: Налаштування проєкту → Досвід студента → «Коли студент натискає „Завершити“». Прогрес зберігається, а сесія в LMS завершується без зайвого кліку на «Вийти з курсу». Після виходу курс більше не пише, що вікно можна закрити, якщо LMS цього не дозволяє.',
      ],
      fr: [
        'Terminer peut désormais quitter le cours aussitôt : Paramètres du projet → Expérience de l’apprenant → « Quand l’apprenant clique sur Terminer ». La progression est enregistrée et la session dans le LMS se termine sans clic supplémentaire. Après la sortie, le cours n’indique plus que la fenêtre peut être fermée quand le LMS ne le permet pas.',
      ],
      es: [
        'Finalizar ahora puede salir del curso de inmediato: Configuración del proyecto → Experiencia del alumno → «Cuando el alumno hace clic en Finalizar». El progreso se guarda y la sesión en el LMS termina sin un clic adicional. Tras salir, el curso ya no dice que se puede cerrar la ventana cuando el LMS no lo permite.',
      ],
      de: [
        '„Abschließen“ kann den Kurs jetzt sofort beenden: Projekteinstellungen → Lernerlebnis → „Wenn Lernende auf ‚Abschließen‘ klicken“. Der Fortschritt wird gespeichert und die Sitzung im LMS endet ohne weiteren Klick. Danach steht im Kurs nicht mehr, dass das Fenster geschlossen werden kann, wenn das LMS das nicht zulässt.',
      ],
    },
  },
  {
    id: '2026-12-22',
    date: '2026-12-22',
    items: {
      en: [
        'Cover page: choose where the start button sits, under the title or after the content (“Start button” above the cover page), so learners read the introduction first.',
        'Preview: with linear navigation, lessons not reached yet are now locked in the lesson menu, on the cover page and in the course outline, as in the exported course. To check a later lesson, open it in the editor and start the preview from there.',
        'The lesson menu opens smoothly in the preview and in the exported course. With the lesson list turned off, the cover page no longer shows the number of lessons either.',
      ],
      uk: [
        'Титульна сторінка: виберіть, де стоїть кнопка старту, під заголовком чи після вмісту («Кнопка старту» над титульною сторінкою), щоб учні спершу прочитали вступ.',
        'Попередній перегляд: з лінійною навігацією ще не відкриті уроки тепер заблоковані в меню уроків, на титульній сторінці та у змісті курсу, як і в експортованому курсі. Щоб перевірити пізніший урок, відкрийте його в редакторі й запустіть перегляд звідти.',
        'Меню уроків відкривається плавно в попередньому перегляді та в експортованому курсі. Якщо список уроків вимкнено, титульна сторінка більше не показує і їхню кількість.',
      ],
      fr: [
        'Page de couverture : choisissez la place du bouton de démarrage, sous le titre ou après le contenu (« Bouton de démarrage » au-dessus de la page), pour que l’introduction soit lue d’abord.',
        'Aperçu : avec la navigation linéaire, les leçons pas encore atteintes sont désormais verrouillées dans le menu, sur la page de couverture et dans le sommaire, comme dans le cours exporté. Pour vérifier une leçon plus loin, ouvrez-la dans l’éditeur et lancez l’aperçu depuis celle-ci.',
        'Le menu des leçons s’ouvre de façon fluide dans l’aperçu et dans le cours exporté. Si la liste des leçons est désactivée, la page de couverture n’affiche plus non plus leur nombre.',
      ],
      es: [
        'Portada: elige dónde va el botón de inicio, bajo el título o tras el contenido («Botón de inicio» sobre la portada), para que los alumnos lean antes la introducción.',
        'Vista previa: con la navegación lineal, las lecciones aún no alcanzadas ahora están bloqueadas en el menú, en la portada y en el índice del curso, como en el curso exportado. Para revisar una lección posterior, ábrela en el editor e inicia la vista previa desde ella.',
        'El menú de lecciones se abre con fluidez en la vista previa y en el curso exportado. Si la lista de lecciones está desactivada, la portada tampoco muestra ya su número.',
      ],
      de: [
        'Titelseite: Wählen Sie, wo die Startschaltfläche steht, unter dem Titel oder nach dem Inhalt („Startschaltfläche“ über der Titelseite), damit Lernende zuerst die Einführung lesen.',
        'Vorschau: Bei linearer Navigation sind noch nicht erreichte Lektionen jetzt im Lektionsmenü, auf der Titelseite und in der Kursübersicht gesperrt, wie im exportierten Kurs. Um eine spätere Lektion zu prüfen, öffnen Sie sie im Editor und starten Sie die Vorschau von dort.',
        'Das Lektionsmenü öffnet sich in der Vorschau und im exportierten Kurs flüssig. Ist die Lektionsliste ausgeschaltet, zeigt die Titelseite auch ihre Anzahl nicht mehr.',
      ],
    },
  },
  {
    id: '2026-12-18',
    date: '2026-12-18',
    items: {
      en: [
        'Quiz: single and multiple choice questions now show their options in a random order, new on every attempt. Turn off “Shuffle answer options” on the quiz if an option depends on its place, like “All of the above”.',
        'Callout: the label above the text can now be bold. Select the callout and choose “Semi-bold” or “Bold” (both stay in capitals), or “Title”, under “Label style”.',
      ],
      uk: [
        'Квіз: питання типів «Одна відповідь» і «Декілька відповідей» тепер показують варіанти у випадковому порядку, новому за кожної спроби. Вимкніть «Перемішувати варіанти відповідей» у квізі, якщо варіант залежить від свого місця, як-от «Усе перелічене вище».',
        'Акцент: напис над текстом тепер може бути жирним. Виберіть блок і в полі «Стиль напису» оберіть «Напівжирний» чи «Жирний» (обидва лишаються великими літерами) або «Заголовок».',
      ],
      fr: [
        'Quiz : les questions à choix unique ou multiple affichent désormais leurs options dans un ordre aléatoire, nouveau à chaque tentative. Désactivez « Mélanger les options de réponse » dans le quiz si une option dépend de sa place, comme « Toutes les réponses ci-dessus ».',
        'Encadré : le libellé au-dessus du texte peut désormais être en gras. Sélectionnez l’encadré et choisissez « Demi-gras » ou « Gras » (tous deux restent en capitales), ou « Titre », dans « Style du libellé ».',
      ],
      es: [
        'Cuestionario: las preguntas de respuesta única o múltiple ahora muestran sus opciones en orden aleatorio, nuevo en cada intento. Desactiva «Mezclar las opciones de respuesta» en el cuestionario si una opción depende de su posición, como «Todas las anteriores».',
        'Nota destacada: la etiqueta sobre el texto ahora puede ir en negrita. Selecciona el bloque y elige «Seminegrita» o «Negrita» (ambas siguen en mayúsculas), o «Título», en «Estilo de la etiqueta».',
      ],
      de: [
        'Quiz: Fragen mit einer oder mehreren Antworten zeigen ihre Optionen jetzt in zufälliger Reihenfolge, bei jedem Versuch neu. Schalten Sie im Quiz „Antwortoptionen mischen“ aus, wenn eine Option von ihrer Position abhängt, etwa „Alle oben genannten“.',
        'Hinweisbox: Das Label über dem Text kann jetzt fett sein. Wählen Sie die Hinweisbox aus und wählen Sie unter „Label-Stil“ die Option „Halbfett“ oder „Fett“ (beide bleiben in Großbuchstaben) oder „Titel“.',
      ],
    },
  },
  {
    id: '2026-12-17-spacing',
    date: '2026-12-17',
    items: {
      en: [
        'Spacing for the whole course: Project settings → Appearance → Spacing sets the standard block padding, the line spacing and the space between paragraphs, list items, or a heading and its subtitle, with a sample lesson that shows the result. Blocks whose padding you set yourself keep it.',
        'Text spacing for one block: the block style menu of text blocks sets its own line and paragraph spacing, or the exact space between its parts in pixels.',
        'The exported course now looks exactly like the editor and the preview: the same heading sizes, the same space between paragraphs of one text block (the export used to add a gap), between list items and around lists on a background, the same flashcard grid and fill-in-the-blanks lines. A Widget’s page now lines up with the other blocks and keeps the same gap to them.',
      ],
      uk: [
        'Відступи для всього курсу: Налаштування проєкту → Вигляд → Відступи й інтервали задають стандартні відступи блоків, інтервал між рядками та простір між абзацами, пунктами списку або заголовком і підзаголовком, а зразок уроку одразу показує результат. Блоки, яким ви задали відступи самі, їх зберігають.',
        'Інтервали тексту для окремого блоку: у меню стилю текстових блоків можна задати власні інтервали між рядками й абзацами або точний відступ між частинами блоку в пікселях.',
        'Експортований курс тепер виглядає так само, як редактор і перегляд: однакові розміри заголовків, однаковий простір між абзацами одного текстового блоку (експорт додавав проміжок), між пунктами списку й навколо списків на фоні, однакова сітка флеш-карток і рядки «Заповніть пропуски». Сторінка у віджеті тепер вирівняна з іншими блоками й має такий самий відступ до них.',
      ],
      fr: [
        'Espacements pour tout le cours : Paramètres du projet → Apparence → Espacements définit la marge standard des blocs, l’interligne et l’espace entre paragraphes, éléments de liste ou un titre et son sous-titre, avec une leçon d’exemple qui montre le résultat. Les blocs dont vous avez réglé la marge la gardent.',
        'Espacement du texte d’un bloc : le menu de style des blocs de texte règle leur propre interligne et espace entre paragraphes, ou l’espace exact entre leurs parties en pixels.',
        'Le cours exporté ressemble désormais exactement à l’éditeur et à l’aperçu : mêmes tailles de titres, même espace entre les paragraphes d’un bloc de texte (l’export ajoutait un écart), entre les éléments de liste et autour des listes sur un fond, même grille de cartes mémoire et mêmes lignes de texte à trous. La page d’un widget s’aligne désormais sur les autres blocs, avec le même écart.',
      ],
      es: [
        'Espaciado para todo el curso: Configuración del proyecto → Apariencia → Espaciado define el margen estándar de los bloques, el interlineado y el espacio entre párrafos, elementos de lista o un título y su subtítulo, con una lección de ejemplo que muestra el resultado. Los bloques cuyo margen ajustaste tú lo conservan.',
        'Espaciado del texto de un bloque: el menú de estilo de los bloques de texto ajusta su propio interlineado y espacio entre párrafos, o el espacio exacto entre sus partes en píxeles.',
        'El curso exportado ahora se ve igual que el editor y la vista previa: los mismos tamaños de títulos, el mismo espacio entre los párrafos de un bloque de texto (la exportación añadía un hueco), entre los elementos de lista y alrededor de las listas sobre un fondo, la misma cuadrícula de tarjetas y las mismas líneas de rellenar huecos. La página de un widget ahora se alinea con los demás bloques y guarda el mismo espacio.',
      ],
      de: [
        'Abstände für den ganzen Kurs: Projekteinstellungen → Darstellung → Abstände legt den Standard-Innenabstand der Blöcke, den Zeilenabstand und den Abstand zwischen Absätzen, Listenpunkten oder einer Überschrift und ihrem Untertitel fest, mit einer Beispiellektion, die das Ergebnis zeigt. Blöcke, deren Innenabstand du selbst gesetzt hast, behalten ihn.',
        'Textabstände für einen Block: Das Stilmenü von Textblöcken setzt eigene Zeilen- und Absatzabstände oder den genauen Abstand zwischen ihren Teilen in Pixeln.',
        'Der exportierte Kurs sieht jetzt genau wie Editor und Vorschau aus: gleiche Überschriftengrößen, gleicher Abstand zwischen den Absätzen eines Textblocks (der Export fügte eine Lücke ein), zwischen Listenpunkten und um Listen auf einem Hintergrund, gleiches Karteikartenraster und gleiche Zeilen im Lückentext. Die Seite eines Widgets steht jetzt bündig mit den anderen Blöcken, im gleichen Abstand.',
      ],
    },
  },
  {
    id: '2026-12-17',
    date: '2026-12-17',
    items: {
      en: [
        '“Show feedback” is now its own switch on the quiz, Sort / order and Fill in the blanks, next to “Show correct answers”. Turn the answers off and keep the feedback on to give learners your explanation without the answer, so trying again still makes sense.',
      ],
      uk: [
        '«Показувати фідбек» тепер окремий перемикач у квізі, «Сортуванні» та «Заповніть пропуски», поруч із «Показувати правильні відповіді». Вимкніть відповіді й залиште фідбек, щоб учень отримав ваше пояснення без готової відповіді і повторна спроба мала сенс.',
      ],
      fr: [
        '« Afficher le feedback » est désormais un réglage à part dans le quiz, Classement / ordre et Texte à trous, à côté de « Afficher les bonnes réponses ». Désactivez les réponses et gardez le feedback pour donner votre explication sans la réponse : réessayer garde tout son sens.',
      ],
      es: [
        '«Mostrar la retroalimentación» es ahora una opción aparte en el cuestionario, Ordenar / clasificar y Rellenar huecos, junto a «Mostrar las respuestas correctas». Desactiva las respuestas y deja la retroalimentación para dar tu explicación sin la respuesta, y que volver a intentarlo tenga sentido.',
      ],
      de: [
        '„Feedback anzeigen“ ist jetzt eine eigene Option im Quiz, bei Sortieren / Ordnen und im Lückentext, neben „Richtige Antworten anzeigen“. Schalten Sie die Antworten aus und lassen Sie das Feedback an: Lernende erhalten Ihre Erklärung ohne die Lösung, und ein neuer Versuch bleibt sinnvoll.',
      ],
    },
  },
  {
    id: '2026-12-16',
    date: '2026-12-16',
    items: {
      en: [
        'Lesson title style: the “Title style” button above a lesson’s title sets one look for every lesson in the course: plain, an accent bar under or beside it, a color panel, or a color or light band across the page. Choose the alignment and size, and whether the lesson number shows above the title.',
        'Explanations for every question: each quiz question, Sort / order and Fill in the blanks can show one text when the answer is correct and another when it is wrong. Both are optional.',
        'While a course is exported, a window shows the progress and holds the editor until it is done. Export is much faster on courses with large videos: media that is already compressed goes into the package as it is. In Chrome and Edge a course with a lot of media (from 200 MB) asks where to save the package and writes it straight to that file, so large courses no longer run out of memory.',
        'Fixes: a Continue button in the middle of a lesson no longer clears the answers and results above it; the completion screen agrees with the LMS when the score equals the passing score exactly; export works in a tab that stayed open while Scormly was updated; full-width blocks fit the phone preview at large text sizes.',
      ],
      uk: [
        'Стиль заголовка уроку: кнопка «Стиль заголовка» над назвою уроку задає один вигляд для всіх уроків курсу: звичайний, акцентна риска під назвою чи збоку, кольорова панель, кольорова або світла смуга на всю ширину сторінки. Можна вибрати вирівнювання й розмір і вирішити, чи показувати номер уроку над назвою.',
        'Пояснення до кожного питання: кожне питання квізу, «Сортування» і «Заповніть пропуски» можуть показувати один текст, коли відповідь правильна, і інший, коли неправильна. Обидва необов’язкові.',
        'Під час експорту вікно показує прогрес і блокує редактор, доки пакет не буде готовий. Експорт став набагато швидшим на курсах із великими відео: уже стиснені медіафайли кладуться в пакет як є. У Chrome та Edge курс із великим обсягом медіа (від 200 МБ) питає, куди зберегти пакет, і пише його одразу в цей файл, тож великим курсам більше не бракує пам’яті.',
        'Виправлення: кнопка «Продовжити» посеред уроку більше не скидає відповіді й результати над нею; екран завершення збігається з LMS, коли бал точно дорівнює прохідному; експорт працює у вкладці, яка лишалася відкритою під час оновлення Scormly; блоки на всю ширину вміщаються в перегляді на телефоні з великим текстом.',
      ],
      fr: [
        'Style du titre de la leçon : le bouton « Style du titre » au-dessus du titre d’une leçon définit une même apparence pour toutes les leçons du cours : simple, barre d’accent dessous ou sur le côté, panneau coloré, bandeau coloré ou clair sur toute la largeur de la page. Choisissez l’alignement et la taille, et si le numéro de la leçon s’affiche au-dessus du titre.',
        'Des explications pour chaque question : chaque question de quiz, Classement / ordre et Texte à trous peuvent afficher un texte quand la réponse est correcte et un autre quand elle est fausse. Les deux sont facultatifs.',
        'Pendant l’export, une fenêtre affiche la progression et bloque l’éditeur jusqu’à la fin. L’export est bien plus rapide pour les cours avec de grosses vidéos : les médias déjà compressés sont ajoutés tels quels au paquet. Dans Chrome et Edge, un cours avec beaucoup de médias (à partir de 200 Mo) demande où enregistrer le paquet et l’écrit directement dans ce fichier : les gros cours ne manquent plus de mémoire.',
        'Corrections : un bouton Continuer au milieu d’une leçon n’efface plus les réponses et les résultats au-dessus ; l’écran de fin concorde avec le LMS quand le score est exactement égal au score de réussite ; l’export fonctionne dans un onglet resté ouvert pendant une mise à jour de Scormly ; les blocs pleine largeur tiennent dans l’aperçu téléphone avec un grand texte.',
      ],
      es: [
        'Estilo del título de la lección: el botón «Estilo del título» sobre el título de una lección define un mismo aspecto para todas las lecciones del curso: sencillo, barra de acento debajo o al lado, panel de color, franja de color o clara a todo el ancho de la página. Elige la alineación y el tamaño, y si el número de la lección se muestra sobre el título.',
        'Explicaciones para cada pregunta: cada pregunta del cuestionario, Ordenar / clasificar y Rellenar huecos pueden mostrar un texto cuando la respuesta es correcta y otro cuando es incorrecta. Ambos son opcionales.',
        'Durante la exportación, una ventana muestra el progreso y bloquea el editor hasta que termina. La exportación es mucho más rápida en cursos con videos grandes: los archivos multimedia ya comprimidos se añaden al paquete tal cual. En Chrome y Edge, un curso con muchos archivos multimedia (desde 200 MB) pregunta dónde guardar el paquete y lo escribe directamente en ese archivo, así los cursos grandes ya no se quedan sin memoria.',
        'Correcciones: un botón Continuar en medio de una lección ya no borra las respuestas y los resultados de arriba; la pantalla final coincide con el LMS cuando la puntuación es exactamente la de aprobado; la exportación funciona en una pestaña que quedó abierta mientras Scormly se actualizaba; los bloques a todo el ancho caben en la vista previa de teléfono con texto grande.',
      ],
      de: [
        'Stil des Lektionstitels: Die Schaltfläche „Titelstil“ über dem Titel einer Lektion legt ein Aussehen für alle Lektionen des Kurses fest: schlicht, Akzentbalken darunter oder daneben, Farbfläche, Farbband oder helles Band über die ganze Seitenbreite. Ausrichtung und Größe sind wählbar, ebenso, ob die Lektionsnummer über dem Titel steht.',
        'Erklärungen für jede Frage: Jede Quizfrage, Sortieren / Ordnen und Lückentext können einen Text zeigen, wenn die Antwort richtig ist, und einen anderen, wenn sie falsch ist. Beide sind optional.',
        'Während des Exports zeigt ein Fenster den Fortschritt und sperrt den Editor, bis das Paket fertig ist. Der Export ist bei Kursen mit großen Videos deutlich schneller: Bereits komprimierte Medien kommen unverändert ins Paket. In Chrome und Edge fragt ein Kurs mit vielen Medien (ab 200 MB), wo das Paket gespeichert werden soll, und schreibt es direkt in diese Datei: Großen Kursen geht der Speicher nicht mehr aus.',
        'Korrekturen: Eine Weiter-Schaltfläche mitten in der Lektion löscht die Antworten und Ergebnisse darüber nicht mehr; der Abschlussbildschirm stimmt mit dem LMS überein, wenn die Punktzahl genau der Bestehensgrenze entspricht; der Export funktioniert in einem Tab, der während eines Scormly-Updates geöffnet blieb; Blöcke in voller Breite passen bei großer Schrift in die Smartphone-Vorschau.',
      ],
    },
  },
  {
    id: '2026-12-04',
    date: '2026-12-04',
    items: {
      en: [
        'Phone and tablet preview: a switch at the top of the preview shows the course on a phone or a tablet, laid out as learners see it on that screen.',
        'Editing never moves your text: a selected block’s settings and the formatting toolbar float above it, and optional fields (line above, subtitle, label, author, role) appear with their “+” button.',
        'Dividers have their own group in the Add block menu, each style drawn and added in one click. New styles: double line, accent bar and arrow.',
        'Quiz, Sort / order and Fill in the blanks can require the right answers before learners move on; answered all correctly, they no longer offer “Try again”.',
        'Custom padding: Padding → Custom sets the space above and below a block in pixels.',
        'The preview works like the exported course: Next waits for required videos and locked Continue buttons.',
        'Fixes: courses read better on phones (slider buttons, sorting lists), a heading’s subtitle runs full width, wide blocks fit their selection frame, panels with one background come in as one piece, color pickers open at their button, a drop cap stays inside a short paragraph, and another lesson opens at its top.',
      ],
      uk: [
        'Перегляд на телефоні й планшеті: перемикач угорі перегляду показує курс на телефоні чи планшеті так, як його бачать студенти на такому екрані.',
        'Редагування більше не зсуває текст: налаштування виділеного блоку й панель форматування висять над ним, а необов’язкові поля (рядок над заголовком, підзаголовок, напис зверху, автор, посада) додаються кнопкою «+».',
        'Розділювачі мають власну групу в меню «Додати блок»: кожен стиль намальовано, і він додається одним кліком. Нові стилі: подвійна лінія, акцентна смужка і стрілка.',
        'Квіз, «Сортування» і «Заповніть пропуски» можуть вимагати правильних відповідей, перш ніж студент піде далі; після повністю правильної відповіді кнопки «Спробувати ще раз» немає.',
        'Власні відступи: «Відступи» → «Власні» задає простір над і під блоком у пікселях.',
        'Перегляд працює як експортований курс: «Далі» чекає на обов’язкові відео й заблоковані кнопки «Продовжити».',
        'Виправлення: курси зручніші на телефоні (кнопки слайдера, списки сортування), підзаголовок іде на всю ширину, широкі блоки вміщаються в рамку виділення, панель з однаковим фоном з’являється цілком, вибір кольору відкривається біля кнопки, буквиця не виходить за межі короткого абзацу, а інший урок відкривається з початку.',
      ],
      fr: [
        'Aperçu sur téléphone et tablette : un sélecteur en haut de l’aperçu montre le cours sur un téléphone ou une tablette, tel que les apprenants le voient sur cet écran.',
        'Modifier ne déplace plus votre texte : les réglages du bloc sélectionné et la barre de mise en forme flottent au-dessus, et les champs facultatifs (ligne au-dessus, sous-titre, libellé, auteur, fonction) s’ajoutent avec leur bouton « + ».',
        'Les séparateurs ont leur propre groupe dans le menu Ajouter un bloc, chaque style dessiné et ajouté en un clic. Nouveaux styles : double trait, barre d’accent et flèche.',
        'Quiz, Classement / ordre et Texte à trous peuvent exiger les bonnes réponses avant d’avancer ; entièrement réussis, ils ne proposent plus « Réessayer ».',
        'Espacement personnalisé : Espacement → Perso règle l’espace au-dessus et au-dessous d’un bloc en pixels.',
        'L’aperçu fonctionne comme le cours exporté : Suivant attend les vidéos obligatoires et les boutons Continuer verrouillés.',
        'Corrections : meilleure lecture sur téléphone (boutons du carrousel, listes de tri), le sous-titre d’un titre occupe toute la largeur, les blocs larges tiennent dans leur cadre de sélection, un panneau au même fond apparaît d’un seul tenant, le choix de couleur s’ouvre près de son bouton, une lettrine reste dans un paragraphe court, et une autre leçon s’ouvre en haut.',
      ],
      es: [
        'Vista previa en teléfono y tableta: un selector en la parte superior de la vista previa muestra el curso en un teléfono o una tableta tal como lo ven los alumnos en esa pantalla.',
        'Editar ya no mueve el texto: los ajustes del bloque seleccionado y la barra de formato flotan encima, y los campos opcionales (línea encima, subtítulo, etiqueta, autor, cargo) se añaden con su botón «+».',
        'Los separadores tienen su propio grupo en el menú Añadir bloque, cada estilo dibujado y añadido con un clic. Nuevos estilos: línea doble, barra de acento y flecha.',
        'Cuestionario, Ordenar / clasificar y Rellenar huecos pueden exigir las respuestas correctas antes de avanzar; con todo bien, ya no ofrecen «Intentar de nuevo».',
        'Espaciado propio: Espaciado → Propio ajusta el espacio encima y debajo de un bloque en píxeles.',
        'La vista previa funciona como el curso exportado: Siguiente espera a los videos obligatorios y a los botones Continuar bloqueados.',
        'Correcciones: mejor lectura en el teléfono (botones del carrusel, listas para ordenar), el subtítulo de un título ocupa todo el ancho, los bloques anchos caben en su marco de selección, un panel con el mismo fondo aparece de una pieza, el selector de color se abre junto a su botón, la letra capital no sale de un párrafo corto y otra lección se abre desde arriba.',
      ],
      de: [
        'Vorschau auf Smartphone und Tablet: Ein Umschalter oben in der Vorschau zeigt den Kurs auf einem Smartphone oder Tablet so, wie Lernende ihn auf diesem Bildschirm sehen.',
        'Bearbeiten verschiebt den Text nicht mehr: Die Einstellungen des gewählten Blocks und die Formatleiste schweben darüber, und optionale Felder (Zeile darüber, Untertitel, Label, Autor, Rolle) kommen mit ihrer „+“-Schaltfläche dazu.',
        'Trenner haben eine eigene Gruppe im Menü „Block hinzufügen“, jeder Stil gezeichnet und mit einem Klick eingefügt. Neue Stile: Doppellinie, Akzentbalken und Pfeil.',
        'Quiz, Sortieren / Ordnen und Lückentext können richtige Antworten verlangen, bevor es weitergeht; komplett richtig beantwortet, bieten sie kein „Erneut versuchen“ mehr an.',
        'Eigener Innenabstand: Innenabstand → Eigene legt den Abstand über und unter einem Block in Pixeln fest.',
        'Die Vorschau verhält sich wie der exportierte Kurs: Weiter wartet auf Pflichtvideos und gesperrte Weiter-Schaltflächen.',
        'Korrekturen: besser lesbar auf dem Smartphone (Karussell-Schaltflächen, Sortierlisten), der Untertitel einer Überschrift nutzt die volle Breite, breite Blöcke passen in ihren Auswahlrahmen, ein Panel mit gleichem Hintergrund erscheint in einem Stück, die Farbauswahl öffnet sich an ihrer Schaltfläche, eine Initiale bleibt in einem kurzen Absatz, und eine andere Lektion öffnet sich oben.',
      ],
    },
  },
  {
    id: '2026-11-19-cards-tables',
    date: '2026-11-19',
    items: {
      en: [
        'New Cards block: tiles with a label, a title and text, as a grid or as a ruled list. Number them, put titles on a strip, give any card its own color.',
        'Tables: four designs, a header color, highlighted rows, bold in cells (Ctrl+B) and paste straight from Excel or Google Sheets. A table can also be shown as comparison cards, one per column.',
        'Headings can open a section with a small line above and a subtitle. Notes take a label, can hide the icon, and their text can be bold or hold a link.',
        'Themes have a second color for details (labels, numbers, headers), and cards, labels, notes and table headers can take a color of your own.',
        'Text: a paste keeps only bold, italic, underline, links and lists, without foreign colors and fonts. In cards and notes the formatting bar floats above the text.',
        'Fixes: widgets fit their height without a stray scrollbar, “Compact” brings a block closer to its neighbours, and a project that won’t open offers to choose its folder again.',
      ],
      uk: [
        'Новий блок «Картки»: плитки з позначкою, назвою і текстом, сіткою або списком із лініями. Їх можна пронумерувати, винести назву на смугу й дати будь-якій картці свій колір.',
        'Таблиці: чотири дизайни, колір шапки, виділені рядки, жирний у клітинках (Ctrl+B) і вставка прямо з Excel чи Google Sheets. Таблицю можна показати й картками порівняння, по одній на стовпець.',
        'Заголовок може відкривати розділ: малий рядок над ним і підзаголовок. Примітка має напис зверху, іконку можна вимкнути, а текст може бути жирним чи з посиланням.',
        'У тем з’явився другий колір для деталей (позначки, номери, шапки), а карткам, позначкам, приміткам і шапкам таблиць можна задати свій колір.',
        'Текст: під час вставки лишаються тільки жирний, курсив, підкреслення, посилання й списки, без чужих кольорів і шрифтів. У картках і примітках панель форматування плаває над текстом.',
        'Виправлення: віджети підбирають висоту без зайвої прокрутки, «Щільно» наближає блок до сусідніх, а проєкт, який не відкривається, пропонує вибрати папку ще раз.',
      ],
      fr: [
        'Nouveau bloc Cartes : des tuiles avec étiquette, titre et texte, en grille ou en liste à filets. Numérotez-les, placez les titres sur un bandeau, donnez à une carte sa propre couleur.',
        'Tableaux : quatre styles, couleur d’en-tête, lignes mises en évidence, gras dans les cellules (Ctrl+B) et collage direct depuis Excel ou Google Sheets. Un tableau peut aussi s’afficher en cartes comparatives, une par colonne.',
        'Un titre peut ouvrir une section avec un surtitre et un sous-titre. Les notes acceptent un libellé, peuvent masquer l’icône, et leur texte peut être en gras ou contenir un lien.',
        'Les thèmes ont une seconde couleur pour les détails (étiquettes, numéros, en-têtes), et les cartes, étiquettes, notes et en-têtes de tableau peuvent prendre votre propre couleur.',
        'Texte : un collage ne garde que le gras, l’italique, le souligné, les liens et les listes, sans couleurs ni polices étrangères. Dans les cartes et les notes, la barre de mise en forme flotte au-dessus du texte.',
        'Correctifs : les widgets s’ajustent en hauteur sans barre de défilement, « Compact » rapproche un bloc de ses voisins, et un projet qui ne s’ouvre pas propose de choisir à nouveau son dossier.',
      ],
      es: [
        'Nuevo bloque Tarjetas: fichas con etiqueta, título y texto, en cuadrícula o como lista con líneas. Numéralas, pon los títulos en una franja y da a cualquier tarjeta su propio color.',
        'Tablas: cuatro diseños, color del encabezado, filas destacadas, negrita en las celdas (Ctrl+B) y pegado directo desde Excel o Google Sheets. Una tabla también puede mostrarse como tarjetas comparativas, una por columna.',
        'Un título puede abrir una sección con un antetítulo y un subtítulo. Las notas admiten una etiqueta, pueden ocultar el icono y su texto puede ir en negrita o llevar un enlace.',
        'Los temas tienen un segundo color para los detalles (etiquetas, números, encabezados), y las tarjetas, etiquetas, notas y encabezados de tabla pueden usar un color propio.',
        'Texto: al pegar solo se conservan negrita, cursiva, subrayado, enlaces y listas, sin colores ni fuentes ajenos. En tarjetas y notas la barra de formato flota sobre el texto.',
        'Correcciones: los widgets ajustan su altura sin barra de desplazamiento, “Compacto” acerca un bloque a sus vecinos, y un proyecto que no se abre ofrece elegir su carpeta de nuevo.',
      ],
      de: [
        'Neuer Block Karten: Kacheln mit Label, Titel und Text, als Raster oder als Liste mit Linien. Nummerieren Sie sie, setzen Sie Titel auf einen Streifen, geben Sie jeder Karte eine eigene Farbe.',
        'Tabellen: vier Designs, Kopfzeilenfarbe, hervorgehobene Zeilen, Fett in Zellen (Strg+B) und Einfügen direkt aus Excel oder Google Sheets. Eine Tabelle lässt sich auch als Vergleichskarten zeigen, eine pro Spalte.',
        'Überschriften können einen Abschnitt mit Dachzeile und Untertitel eröffnen. Hinweise erhalten ein Label, das Symbol lässt sich ausblenden, und der Text kann fett sein oder einen Link enthalten.',
        'Designs haben eine zweite Farbe für Details (Labels, Nummern, Kopfzeilen), und Karten, Labels, Hinweise und Tabellenköpfe können eine eigene Farbe bekommen.',
        'Text: Beim Einfügen bleiben nur Fett, Kursiv, Unterstrichen, Links und Listen, ohne fremde Farben und Schriften. In Karten und Hinweisen schwebt die Formatleiste über dem Text.',
        'Korrekturen: Widgets passen ihre Höhe ohne Bildlaufleiste an, „Kompakt“ rückt einen Block näher an seine Nachbarn, und ein Projekt, das sich nicht öffnet, bietet an, den Ordner erneut zu wählen.',
      ],
    },
  },
  {
    id: '2026-11-17-units-pages',
    date: '2026-11-17',
    items: {
      en: [
        'Units: group lessons into units (modules, sections) with “+ Add unit” under the lessons list. Drag lessons between units or use the folder button on a lesson; units can be renamed, reordered and removed (their lessons stay).',
        'The learner sees the unit titles in the lesson menu, on the cover page and in the course outline. Pick how lessons are numbered (“Unit 2 · Lesson 1”, “Lesson 2.1” or straight through the course) and what a unit is called (for example “Module”) in Project settings → Learner experience.',
        'Lesson pages: turn on “Start a new page” in a Continue block (or add the “New page” style) to split a long lesson into pages. The learner sees one page at a time with “Page 2 of 3” above the title; Next and Previous move between pages, and the place is kept when the course is resumed.',
      ],
      uk: [
        'Розділи: групуйте уроки в розділи (модулі, частини) кнопкою «+ Додати розділ» під списком уроків. Перетягуйте уроки між розділами або скористайтеся кнопкою з папкою на уроці; розділи можна перейменовувати, переставляти й видаляти (їхні уроки залишаються).',
        'Студент бачить назви розділів у меню уроків, на обкладинці та в блоці «Зміст курсу». Оберіть нумерацію уроків («Розділ 2 · Урок 1», «Урок 2.1» чи наскрізну) і слово для розділу (наприклад, «Модуль») у Налаштуваннях проєкту → Досвід студента.',
        'Сторінки уроку: увімкніть «Почати нову сторінку» в блоці «Продовжити» (або додайте стиль «Нова сторінка»), щоб розбити довгий урок на сторінки. Студент бачить одну сторінку за раз із підписом «Сторінка 2 з 3» над назвою; «Далі» й «Назад» гортають сторінки, а місце зберігається, коли курс відкривають знову.',
      ],
      fr: [
        'Unités : regroupez les leçons en unités (modules, sections) avec « + Ajouter une unité » sous la liste des leçons. Glissez les leçons d’une unité à l’autre ou utilisez le bouton dossier d’une leçon ; les unités peuvent être renommées, réordonnées et supprimées (leurs leçons restent).',
        'L’apprenant voit les titres des unités dans le menu des leçons, sur la page de couverture et dans le sommaire du cours. Choisissez la numérotation des leçons (« Unité 2 · Leçon 1 », « Leçon 2.1 » ou continue sur tout le cours) et le nom d’une unité (par ex. « Module ») dans Paramètres du projet → Expérience de l’apprenant.',
        'Pages de leçon : activez « Commencer une nouvelle page » dans un bloc Continuer (ou ajoutez le style « Nouvelle page ») pour découper une longue leçon en pages. L’apprenant voit une page à la fois avec « Page 2 sur 3 » au-dessus du titre ; Suivant et Précédent passent d’une page à l’autre, et la position est conservée à la reprise du cours.',
      ],
      es: [
        'Unidades: agrupa las lecciones en unidades (módulos, secciones) con “+ Añadir unidad” bajo la lista de lecciones. Arrastra las lecciones entre unidades o usa el botón de carpeta de una lección; las unidades se pueden renombrar, reordenar y eliminar (sus lecciones se conservan).',
        'El alumno ve los títulos de las unidades en el menú de lecciones, en la portada y en el índice del curso. Elige cómo se numeran las lecciones (“Unidad 2 · Lección 1”, “Lección 2.1” o de forma continua) y cómo se llama una unidad (por ejemplo “Módulo”) en Configuración del proyecto → Experiencia del alumno.',
        'Páginas de lección: activa “Empezar una página nueva” en un bloque Continuar (o añade el estilo “Página nueva”) para dividir una lección larga en páginas. El alumno ve una página cada vez con “Página 2 de 3” sobre el título; Siguiente y Anterior pasan de página, y la posición se guarda al reanudar el curso.',
      ],
      de: [
        'Einheiten: Gruppieren Sie Lektionen mit „+ Einheit hinzufügen“ unter der Lektionsliste in Einheiten (Module, Abschnitte). Ziehen Sie Lektionen zwischen Einheiten oder nutzen Sie die Ordner-Schaltfläche einer Lektion; Einheiten lassen sich umbenennen, umsortieren und löschen (ihre Lektionen bleiben).',
        'Lernende sehen die Titel der Einheiten im Lektionsmenü, auf der Startseite und in der Kursübersicht. Unter Projekteinstellungen → Lernerlebnis wählen Sie die Nummerierung – „Einheit 2 · Lektion 1“, „Lektion 2.1“ oder durchgehend – und die Bezeichnung einer Einheit (zum Beispiel „Modul“).',
        'Lektionsseiten: Aktivieren Sie „Neue Seite beginnen“ in einem Weiter-Block (oder fügen Sie den Stil „Neue Seite“ hinzu), um eine lange Lektion in Seiten zu teilen. Lernende sehen jeweils eine Seite mit „Seite 2 von 3“ über dem Titel; Weiter und Zurück blättern zwischen den Seiten, und die Position bleibt beim Fortsetzen des Kurses erhalten.',
      ],
    },
  },
  {
    id: '2026-11-13-characters',
    date: '2026-11-13',
    items: {
      en: [
        'A built-in library of illustrated characters (eight people, three emotions each), learner avatars and ten office backgrounds: in a dialogue scenario press “Choose from library” instead of hunting for pictures.',
        'New scenario layout, “Scene”: a background, a large character and the answers in one numbered speech bubble. The sample course shows it.',
        'A setup wizard for scenarios walks you through the look, the character, the place and the first exchange. It stays open until you press Cancel or Create.',
        'A line without answers now offers “Restart” in every scenario layout, and a scenario you are not editing looks just like it does for the learner.',
      ],
      uk: [
        'Вбудована бібліотека ілюстрованих персонажів (вісім людей, по три емоції), аватари учня та десять офісних фонів: у сценарії натисніть «Обрати з бібліотеки» замість пошуку картинок.',
        'Новий вигляд сценарію «Сцена»: фон, персонаж великим планом і відповіді в одній нумерованій хмаринці діалогу. Його показує приклад курсу.',
        'Майстер налаштування сценарію веде крок за кроком: вигляд, персонаж, місце й перша репліка. Він лишається відкритим, доки ви не натиснете «Скасувати» чи «Створити».',
        'Репліка без відповідей тепер пропонує «Спочатку» в усіх виглядах сценарію, а сценарій, який ви не редагуєте, виглядає так само, як для учня.',
      ],
      fr: [
        'Une bibliothèque intégrée de personnages illustrés (huit personnes, trois émotions chacune), d’avatars d’apprenant et de dix arrière-plans de bureau : dans un scénario de dialogue, cliquez sur « Choisir dans la bibliothèque » au lieu de chercher des images.',
        'Nouvelle disposition de scénario, « Scène » : un arrière-plan, un grand personnage et les réponses dans une seule bulle numérotée. Le cours d’exemple la présente.',
        'Un assistant de configuration guide la création d’un scénario : aspect, personnage, lieu et premier échange. Il reste ouvert jusqu’à ce que vous cliquiez sur Annuler ou Créer.',
        'Une réplique sans réponses propose désormais « Recommencer » dans toutes les dispositions de scénario, et un scénario que vous ne modifiez pas s’affiche comme chez l’apprenant.',
      ],
      es: [
        'Una biblioteca integrada de personajes ilustrados (ocho personas, tres emociones cada una), avatares del alumno y diez fondos de oficina: en un escenario de diálogo pulsa “Elegir de la biblioteca” en lugar de buscar imágenes.',
        'Nueva disposición de escenario, “Escena”: un fondo, un personaje grande y las respuestas en un único globo numerado. El curso de ejemplo la muestra.',
        'Un asistente de configuración te guía por el aspecto, el personaje, el lugar y el primer intercambio de un escenario. Se mantiene abierto hasta que pulses Cancelar o Crear.',
        'Una frase sin respuestas ahora ofrece “Empezar de nuevo” en todas las disposiciones de escenario, y un escenario que no estás editando se ve igual que para el alumno.',
      ],
      de: [
        'Eine eingebaute Bibliothek mit illustrierten Figuren (acht Personen, je drei Emotionen), Avataren für Lernende und zehn Büro-Hintergründen: In einem Dialogszenario genügt „Aus der Bibliothek wählen“, statt Bilder zu suchen.',
        'Neues Szenario-Layout „Szene“: ein Hintergrund, eine große Figur und die Antworten in einer nummerierten Sprechblase. Der Beispielkurs zeigt es.',
        'Ein Einrichtungsassistent führt durch Aussehen, Figur, Ort und den ersten Austausch eines Szenarios. Er bleibt offen, bis Sie auf Abbrechen oder Erstellen klicken.',
        'Eine Äußerung ohne Antworten bietet jetzt in jedem Szenario-Layout „Neu starten“ an, und ein Szenario, das Sie nicht bearbeiten, sieht aus wie für die Lernenden.',
      ],
    },
  },
  {
    id: '2026-11-13',
    date: '2026-11-13',
    items: {
      en: ['New interface language: German. The builder and the site (scormly.app/de) now speak English, Ukrainian, French, Spanish and German; pick the language in the top bar.'],
      uk: ['Нова мова інтерфейсу: німецька. Конструктор і сайт (scormly.app/de) тепер доступні англійською, українською, французькою, іспанською та німецькою; мову можна вибрати у верхній панелі.'],
      fr: ['Nouvelle langue d’interface : l’allemand. Le constructeur et le site (scormly.app/de) existent désormais en anglais, ukrainien, français, espagnol et allemand ; choisissez la langue dans la barre du haut.'],
      es: ['Nuevo idioma de la interfaz: alemán. El constructor y el sitio (scormly.app/de) ya están en inglés, ucraniano, francés, español y alemán; elige el idioma en la barra superior.'],
      de: ['Neue Oberflächensprache: Deutsch. Der Builder und die Website (scormly.app/de) sprechen jetzt Englisch, Ukrainisch, Französisch, Spanisch und Deutsch; die Sprache wählen Sie in der oberen Leiste.'],
    },
  },
  {
    id: '2026-11-12',
    date: '2026-11-12',
    items: {
      en: [
        'The builder and the site now speak French and Spanish: pick the language in the top bar.',
        'Shorter addresses: scormly.app/app for the builder, scormly.app/demo for the sample course. Old links still work.',
        'The site has an address for each language: scormly.app/uk, scormly.app/fr and scormly.app/es.',
        'The builder fits small screens better: the top bar stays on one line, long headings wrap.',
        'A tab-only project shows an amber “!” by its name instead of a banner, and leaving it offers to download the .zip first.',
        'The tour now covers review comments.',
      ],
      uk: [
        'Конструктор і сайт тепер доступні французькою та іспанською: мову можна вибрати у верхній панелі.',
        'Коротші адреси: scormly.app/app для конструктора, scormly.app/demo для прикладу курсу. Старі посилання працюють.',
        'Сайт має окрему адресу для кожної мови: scormly.app/uk, scormly.app/fr і scormly.app/es.',
        'Конструктор зручніший на малих екранах: верхня панель в один рядок, довгі заголовки переносяться.',
        'Проєкт лише у вкладці позначено жовтим «!» біля назви замість смуги, а перед виходом пропонується завантажити .zip.',
        'У турі з’явився крок про коментарі.',
      ],
      fr: [
        'L’éditeur et le site sont désormais disponibles en français et en espagnol : choisissez la langue dans la barre supérieure.',
        'Adresses plus courtes : scormly.app/app pour l’éditeur, scormly.app/demo pour le cours d’exemple. Les anciens liens fonctionnent toujours.',
        'Le site a une adresse pour chaque langue : scormly.app/uk, scormly.app/fr et scormly.app/es.',
        'L’éditeur s’adapte mieux aux petits écrans : la barre supérieure tient sur une seule ligne, les titres longs passent à la ligne.',
        'Un projet qui n’existe que dans l’onglet affiche un « ! » orange à côté de son nom au lieu d’un bandeau, et Scormly propose de télécharger le .zip avant de le quitter.',
        'La visite guidée présente désormais les commentaires de relecture.',
      ],
      es: [
        'El editor y el sitio ya están disponibles en español y en francés: elige el idioma en la barra superior.',
        'Direcciones más cortas: scormly.app/app para el editor y scormly.app/demo para el curso de ejemplo. Los enlaces antiguos siguen funcionando.',
        'El sitio tiene una dirección para cada idioma: scormly.app/uk, scormly.app/fr y scormly.app/es.',
        'El editor se adapta mejor a las pantallas pequeñas: la barra superior se mantiene en una sola línea y los títulos largos pasan a la línea siguiente.',
        'Un proyecto que solo existe en la pestaña muestra un “!” ámbar junto a su nombre en lugar de un aviso, y al salir se ofrece descargar antes el .zip.',
        'El recorrido ahora incluye los comentarios de revisión.',
      ],
      de: [
        'Der Builder und die Website sprechen jetzt auch Deutsch: Die Sprache wählen Sie in der oberen Leiste.',
        'Kürzere Adressen: scormly.app/app für den Builder, scormly.app/demo für den Beispielkurs. Alte Links funktionieren weiterhin.',
        'Die Website hat für jede Sprache eine eigene Adresse: scormly.app/uk, scormly.app/fr, scormly.app/es und scormly.app/de.',
        'Der Builder passt besser auf kleine Bildschirme: Die obere Leiste bleibt einzeilig, lange Überschriften werden umgebrochen.',
        'Ein Projekt, das nur im Tab existiert, zeigt statt eines Banners ein oranges „!“ neben seinem Namen, und beim Verlassen wird angeboten, zuerst die .zip herunterzuladen.',
        'Die Tour behandelt jetzt auch Review-Kommentare.',
      ],
    },
  },
  {
    // Bumped from '2026-11-09' when review comments joined this release, so
    // authors who saw its first items get the badge again.
    id: '2026-11-09-review',
    date: '2026-11-09',
    items: {
      en: [
        'Review comments: comment on any block, reply and resolve, in the editor or in Preview, while you go through the course as a learner. For colleagues, or as notes to yourself for later. No accounts: just type your name, or pick one of the people who have commented.',
        'Comments are kept in the project’s own comments.json file, travel in the project .zip and never reach the exported course. When a reviewer’s .zip comes back, their comments are added to yours, or bring in only the comments and keep your course as it is.',
        'New Widget block: write your own HTML, CSS and JavaScript, or upload an .html page or a .zip site, for widgets, simulations, calculators and mini-games. It plays in the exported course too.',
        'Widget pages match your course: the theme color, button shape and fonts, plus ready-made classes for buttons, cards, fields and feedback. Turn course styles off for a page with its own design.',
        '“Copy instructions for AI” in the block: paste them into a chat assistant with what you need, and the page it writes drops straight in. AGENTS.md in every project explains it too.',
        'The sample course has a “Link detective” widget: spot who really owns a web address. A live example of what the Widget block can do.',
        'Preview: “Complete the test” → Passed / Not passed answers and submits a test in one click, so you can check the result screen and what comes after it without answering by hand.',
      ],
      uk: [
        'Рецензування: коментуйте будь-який блок, відповідайте й позначайте вирішеним у редакторі або в перегляді, поки проходите курс як слухач. Для колег або собі на потім. Без облікових записів: просто вкажіть ім’я чи виберіть когось із тих, хто вже коментував.',
        'Коментарі зберігаються в окремому файлі проєкту comments.json, їдуть разом із .zip проєкту й ніколи не потрапляють в експортований курс. Коли .zip повертається від рецензента, його коментарі додаються до ваших, або можна забрати лише коментарі, а курс лишити як є.',
        'Новий блок «Віджет»: пишіть власний HTML, CSS і JavaScript або завантажуйте сторінку .html чи сайт у .zip для віджетів, симуляцій, калькуляторів і міні-ігор. Працює й в експортованому курсі.',
        'Сторінки в блоці «Віджет» виглядають як курс: колір теми, форма кнопок і шрифти, а ще готові класи для кнопок, карток, полів і відгуків. Для сторінки з власним дизайном стилі курсу можна вимкнути.',
        '«Скопіювати інструкцію для AI» в блоці: вставте її в чат-асистента разом з описом того, що потрібно, і написана ним сторінка одразу підійде. Те саме пояснює AGENTS.md у кожному проєкті.',
        'У прикладі курсу з’явився віджет «Детектив посилань»: визначте, кому насправді належить адреса сайту. Це живий приклад того, що вміє блок «Віджет».',
        'Перегляд: «Пройти тест» → «Успішно» / «Неуспішно» одним кліком відповідає на тест і надсилає його, щоб перевірити екран результату й те, що йде далі, без ручних відповідей.',
      ],
      fr: [
        'Commentaires de relecture : commentez n’importe quel bloc, répondez et résolvez, dans l’éditeur ou dans l’aperçu, pendant que vous parcourez le cours comme un apprenant. Pour vos collègues, ou comme notes pour vous-même. Pas de compte : saisissez simplement votre nom, ou choisissez celui d’une personne qui a déjà commenté.',
        'Les commentaires sont conservés dans le fichier comments.json du projet, voyagent dans le .zip du projet et n’apparaissent jamais dans le cours exporté. Quand le .zip d’un relecteur vous revient, ses commentaires s’ajoutent aux vôtres, ou importez uniquement les commentaires et gardez votre cours tel quel.',
        'Nouveau bloc Widget : écrivez votre propre HTML, CSS et JavaScript, ou importez une page .html ou un site en .zip, pour des widgets, des simulations, des calculateurs et des mini-jeux. Il fonctionne aussi dans le cours exporté.',
        'Les pages du Widget s’accordent à votre cours : couleur du thème, forme des boutons et polices, plus des classes prêtes à l’emploi pour les boutons, les cartes, les champs et le feedback. Désactivez les styles du cours pour une page qui a son propre design.',
        '« Copier les instructions pour l’IA » dans le bloc : collez-les dans un assistant conversationnel avec votre demande, et la page qu’il écrit s’intègre directement. Le fichier AGENTS.md de chaque projet l’explique aussi.',
        'Le cours d’exemple contient un widget « Détective de liens » : repérez à qui appartient vraiment une adresse web : un exemple concret de ce que permet le bloc Widget.',
        'Aperçu : « Passer le test » → Réussi / Non réussi répond à un test et le valide en un clic, pour vérifier l’écran de résultat et la suite sans répondre à la main.',
      ],
      es: [
        'Comentarios de revisión: comenta cualquier bloque, responde y resuelve, en el editor o en la vista previa, mientras recorres el curso como un alumno. Para tus colegas o como notas para ti. Sin cuentas: basta con escribir tu nombre o elegir el de alguien que ya haya comentado.',
        'Los comentarios se guardan en el archivo comments.json del propio proyecto, viajan en el .zip del proyecto y nunca llegan al curso exportado. Cuando vuelve el .zip de un revisor, sus comentarios se añaden a los tuyos; o importa solo los comentarios y deja tu curso como está.',
        'Nuevo bloque Widget: escribe tu propio HTML, CSS y JavaScript, o sube una página .html o un sitio en .zip, para widgets, simulaciones, calculadoras y minijuegos. También funciona en el curso exportado.',
        'Las páginas del Widget combinan con tu curso: el color del tema, la forma de los botones y las fuentes, además de clases listas para usar para botones, tarjetas, campos y retroalimentación. Desactiva los estilos del curso si la página tiene su propio diseño.',
        '“Copiar instrucciones para la IA” en el bloque: pégalas en un asistente de chat junto con lo que necesitas, y la página que escriba encajará directamente. El AGENTS.md de cada proyecto también lo explica.',
        'El curso de ejemplo incluye el widget “Detective de enlaces”: descubre a quién pertenece realmente una dirección web. Es un ejemplo real de lo que puede hacer el bloque Widget.',
        'Vista previa: “Completar la prueba” → Aprobado / No aprobado responde y envía una prueba con un clic, para que revises la pantalla de resultados y lo que viene después sin responder a mano.',
      ],
      de: [
        'Review-Kommentare: Kommentieren Sie jeden Block, antworten Sie und markieren Sie Kommentare als erledigt, im Editor oder in der Vorschau, während Sie den Kurs als Lernende durchgehen. Für Kolleginnen und Kollegen oder als Notizen für später an sich selbst. Keine Konten: Geben Sie einfach Ihren Namen ein oder wählen Sie jemanden, der bereits kommentiert hat.',
        'Kommentare liegen in der eigenen Datei comments.json des Projekts, reisen in der Projekt-.zip mit und gelangen nie in den exportierten Kurs. Kommt die .zip eines Reviewers zurück, werden seine Kommentare zu Ihren hinzugefügt, oder Sie übernehmen nur die Kommentare und behalten Ihren Kurs, wie er ist.',
        'Neuer Widget-Block: Schreiben Sie eigenes HTML, CSS und JavaScript oder laden Sie eine .html-Seite oder eine Website als .zip hoch, für Widgets, Simulationen, Rechner und Minispiele. Er funktioniert auch im exportierten Kurs.',
        'Widget-Seiten passen zu Ihrem Kurs: Themenfarbe, Button-Form und Schriften, dazu fertige Klassen für Buttons, Karten, Felder und Feedback. Schalten Sie die Kursstile für eine Seite mit eigenem Design aus.',
        '„KI-Anweisungen kopieren“ im Block: Fügen Sie sie mit Ihrem Anliegen in einen Chat-Assistenten ein, und die Seite, die er schreibt, lässt sich direkt einsetzen. Die AGENTS.md in jedem Projekt erklärt es ebenfalls.',
        'Der Beispielkurs enthält ein Widget „Link-Detektiv“: Finden Sie heraus, wem eine Webadresse wirklich gehört: ein lebendiges Beispiel dafür, was der Widget-Block kann.',
        'Vorschau: „Test abschließen“ → Bestanden / Nicht bestanden beantwortet und sendet einen Test mit einem Klick ab, damit Sie den Ergebnisbildschirm und alles danach prüfen können, ohne von Hand zu antworten.',
      ],
    },
  },
  {
    id: '2026-10-26',
    date: '2026-10-26',
    items: {
      en: [
        'Save a course as a .zip and open it in any browser. It’s easy to share with colleagues or hand to an AI assistant. Courses can also live in this browser and survive reloads.',
        'New blocks: process diagram, step-by-step guide, comparison, before / after slider and reflection.',
        'Tables and links in text, plus shortcuts like Ctrl+B and Ctrl+K.',
        'Continue reveals the next part of a lesson; your own theme colors; more reliable LMS results.',
      ],
      uk: [
        'Зберігайте курс як .zip і відкривайте в будь-якому браузері: зручно ділитися з колегами чи передати ШІ-асистентові. Курси також можна тримати в браузері, і вони переживуть оновлення сторінки.',
        'Нові блоки: схема процесу, покрокова інструкція, порівняння, слайдер «до / після» та рефлексія.',
        'Таблиці й посилання в тексті та гарячі клавіші на кшталт Ctrl+B і Ctrl+K.',
        '«Продовжити» відкриває наступну частину уроку; власні кольори теми; надійніші результати в LMS.',
      ],
      fr: [
        'Enregistrez un cours au format .zip et ouvrez-le dans n’importe quel navigateur : pratique pour le partager avec des collègues ou le confier à un assistant IA. Les cours peuvent aussi rester dans ce navigateur et survivre aux rechargements.',
        'Nouveaux blocs : schéma de processus, guide pas à pas, comparaison, curseur avant / après et réflexion.',
        'Tableaux et liens dans le texte, et des raccourcis comme Ctrl+B et Ctrl+K.',
        'Continuer révèle la suite d’une leçon ; vos propres couleurs de thème ; des résultats plus fiables dans le LMS.',
      ],
      es: [
        'Guarda un curso como .zip y ábrelo en cualquier navegador: fácil de compartir con colegas o de pasar a un asistente de IA. Los cursos también pueden vivir en este navegador y se conservan al recargar.',
        'Nuevos bloques: diagrama de proceso, guía paso a paso, comparación, control deslizante antes / después y reflexión.',
        'Tablas y enlaces en el texto, además de atajos como Ctrl+B y Ctrl+K.',
        'Continuar revela la siguiente parte de una lección; tus propios colores de tema; resultados más fiables en el LMS.',
      ],
      de: [
        'Speichern Sie einen Kurs als .zip und öffnen Sie ihn in jedem Browser: leicht mit Kolleginnen und Kollegen zu teilen oder an einen KI-Assistenten zu übergeben. Kurse können auch in diesem Browser liegen und bleiben nach dem Neuladen erhalten.',
        'Neue Blöcke: Prozessdiagramm, Schritt-für-Schritt-Anleitung, Vergleich, Vorher-nachher-Regler und Reflexion.',
        'Tabellen und Links im Text sowie Kurzbefehle wie Strg+B und Strg+K.',
        '„Weiter“ blendet den nächsten Teil einer Lektion ein; eigene Themenfarben; zuverlässigere LMS-Ergebnisse.',
      ],
    },
  },
  {
    id: '2026-10-07',
    date: '2026-10-07',
    items: {
      en: [
        'Block styles: theme or photo backgrounds, padding and width, plus ready-made blocks.',
        'A cover page before the first lesson, with your own text and media.',
        'Quizzes mix every question type, now with ordering and fill in the blanks, under one Submit.',
        'New blocks and options: columns, carousel, image & text, attachments, quote styles, table width.',
      ],
      uk: [
        'Стилі блоків: фон із теми чи фото, відступи й ширина, а також готові блоки.',
        'Титульна сторінка перед першим уроком із вашим текстом і медіа.',
        'Квіз поєднує всі типи питань, тепер і впорядкування та пропуски, з однією кнопкою відповіді.',
        'Нові блоки й опції: колонки, карусель, фото й текст, вкладення, стилі цитат, ширина таблиці.',
      ],
      fr: [
        'Styles de bloc : arrière-plans aux couleurs du thème ou en photo, espacement et largeur, plus des blocs prêts à l’emploi.',
        'Une page de couverture avant la première leçon, avec vos propres textes et médias.',
        'Les quiz mélangent tous les types de questions, désormais avec la mise en ordre et le texte à trous, sous un seul bouton de validation.',
        'Nouveaux blocs et options : colonnes, carrousel, image et texte, pièces jointes, styles de citation, largeur des tableaux.',
      ],
      es: [
        'Estilos de bloque: fondos del tema o con foto, espaciado y ancho, además de bloques prediseñados.',
        'Una portada antes de la primera lección, con tu propio texto y multimedia.',
        'Los cuestionarios combinan todos los tipos de pregunta, ahora también ordenar y rellenar huecos, con un único botón de envío.',
        'Nuevos bloques y opciones: columnas, carrusel, imagen y texto, archivos adjuntos, estilos de cita, ancho de tabla.',
      ],
      de: [
        'Blockstile: Hintergründe aus Theme oder Foto, Innenabstand und Breite sowie fertige Blöcke.',
        'Eine Titelseite vor der ersten Lektion, mit eigenem Text und Medien.',
        'Quizze mischen alle Fragetypen, jetzt auch Sortieren und Lückentext, unter einem gemeinsamen Absenden.',
        'Neue Blöcke und Optionen: Spalten, Karussell, Bild & Text, Anhänge, Zitatstile, Tabellenbreite.',
      ],
    },
  },
  {
    id: '2026-10-06-2',
    date: '2026-10-06',
    items: {
      en: [
        'More reliable LMS tracking: resume, time spent and pass/fail reach the LMS more reliably, and a passed course stays passed.',
        'Stricter SCORM and cmi5 conformance, with the official schema files included for older LMSes.',
        'An honest completion screen: it says when the course isn’t complete or passed yet and links to the lessons to finish or retake.',
        'Player buttons follow the course language, and a new “Exit course” button returns to the LMS.',
      ],
      uk: [
        'Надійніше відстеження в LMS: місце зупинки, час і результат доходять до LMS надійніше, а складений курс лишається складеним.',
        'Суворіша відповідність SCORM і cmi5, а для старіших LMS у пакети додано офіційні файли схем.',
        'Чесний фінальний екран: повідомляє, якщо курс ще не завершено чи не складено, і дає посилання на уроки, які треба пройти чи перескласти.',
        'Кнопки плеєра говорять мовою курсу, а нова кнопка «Вийти з курсу» повертає до LMS.',
      ],
      fr: [
        'Suivi LMS plus fiable : la reprise, le temps passé et la réussite ou l’échec parviennent mieux au LMS, et un cours réussi le reste.',
        'Conformité SCORM et cmi5 plus stricte, avec les fichiers de schéma officiels inclus pour les LMS plus anciens.',
        'Un écran de fin honnête : il indique quand le cours n’est pas encore terminé ou réussi et renvoie vers les leçons à terminer ou à repasser.',
        'Les boutons du lecteur suivent la langue du cours, et un nouveau bouton « Quitter le cours » ramène au LMS.',
      ],
      es: [
        'Seguimiento más fiable en el LMS: la reanudación, el tiempo dedicado y el aprobado o suspenso llegan al LMS con más fiabilidad, y un curso aprobado sigue aprobado.',
        'Conformidad más estricta con SCORM y cmi5, con los archivos de esquema oficiales incluidos para los LMS más antiguos.',
        'Una pantalla final honesta: indica cuándo el curso aún no está completado o aprobado y enlaza a las lecciones que hay que terminar o repetir.',
        'Los botones del reproductor siguen el idioma del curso, y un nuevo botón “Salir del curso” vuelve al LMS.',
      ],
      de: [
        'Zuverlässigeres LMS-Tracking: Fortsetzen, Lernzeit und Bestanden/Nicht bestanden erreichen das LMS zuverlässiger, und ein bestandener Kurs bleibt bestanden.',
        'Strengere SCORM- und cmi5-Konformität, mit den offiziellen Schemadateien für ältere LMS.',
        'Ein ehrlicher Abschlussbildschirm: Er sagt, wenn der Kurs noch nicht abgeschlossen oder bestanden ist, und verlinkt auf die Lektionen, die noch zu beenden oder zu wiederholen sind.',
        'Die Player-Schaltflächen folgen der Kurssprache, und eine neue Schaltfläche „Kurs beenden“ führt zurück ins LMS.',
      ],
    },
  },
  {
    id: '2026-09-30',
    date: '2026-09-30',
    items: {
      en: [
        'Five new themes, including a hacker-style Terminal; exports now match each theme’s shapes.',
        'Accessible courses: a learner accessibility menu, full keyboard and screen-reader support, AA contrast.',
        'Captions and transcripts for video and audio, decorative images and a content language.',
        'The pre-export check flags accessibility gaps such as missing alt text or captions.',
      ],
      uk: [
        'П’ять нових тем, зокрема хакерська Terminal; експорт повторює форму кнопок і карток теми.',
        'Доступні курси: меню доступності для слухача, повна підтримка клавіатури й зчитувачів екрана, контраст AA.',
        'Субтитри й розшифровки для відео та аудіо, декоративні зображення і мова контенту.',
        'Перевірка перед експортом знаходить прогалини доступності, як-от відсутні alt-тексти чи субтитри.',
      ],
      fr: [
        'Cinq nouveaux thèmes, dont Terminal au style hacker ; les exports reprennent désormais les formes de chaque thème.',
        'Des cours accessibles : menu d’accessibilité pour l’apprenant, prise en charge complète du clavier et des lecteurs d’écran, contraste AA.',
        'Sous-titres et transcriptions pour la vidéo et l’audio, images décoratives et langue du contenu.',
        'La vérification avant export signale les lacunes d’accessibilité, comme un texte alternatif ou des sous-titres manquants.',
      ],
      es: [
        'Cinco temas nuevos, incluido Terminal, de estilo hacker; las exportaciones ahora respetan las formas de cada tema.',
        'Cursos accesibles: menú de accesibilidad para el alumno, compatibilidad total con teclado y lectores de pantalla, contraste AA.',
        'Subtítulos y transcripciones para video y audio, imágenes decorativas e idioma del contenido.',
        'La comprobación previa a la exportación señala carencias de accesibilidad, como textos alternativos o subtítulos que faltan.',
      ],
      de: [
        'Fünf neue Themes, darunter ein Terminal im Hacker-Stil; Exporte übernehmen jetzt die Formen jedes Themes.',
        'Barrierefreie Kurse: ein Barrierefreiheitsmenü für Lernende, volle Tastatur- und Screenreader-Unterstützung, AA-Kontrast.',
        'Untertitel und Transkripte für Video und Audio, dekorative Bilder und eine Inhaltssprache.',
        'Die Prüfung vor dem Export weist auf Barrierefreiheitslücken wie fehlenden Alternativtext oder fehlende Untertitel hin.',
      ],
    },
  },
  {
    id: '2026-09-29',
    date: '2026-09-29',
    items: {
      en: [
        'New blocks: image hotspots, timeline, and scored sort / order and fill-in-the-blanks exercises.',
        'A Help menu with a guided tour, Q&A and release notes; keyboard shortcuts everywhere.',
        'Insert a block anywhere, undo deletes from the notification, and a course check before export.',
        'Tabbed project settings with player language, lesson progress and a custom finish message.',
      ],
      uk: [
        'Нові блоки: hotspots на зображенні, таймлайн і оцінювані вправи на сортування та заповнення пропусків.',
        'Меню «Довідка» з туром, питаннями й відповідями та списком змін; гарячі клавіші всюди.',
        'Вставлення блоку будь-де, скасування видалення зі сповіщення й перевірка курсу перед експортом.',
        'Налаштування проєкту з вкладками: мова плеєра, прогрес уроків і власний текст фінального екрана.',
      ],
      fr: [
        'Nouveaux blocs : zones cliquables sur image, chronologie, et exercices notés de classement / mise en ordre et de texte à trous.',
        'Un menu Aide avec une visite guidée, des questions-réponses et les nouveautés ; des raccourcis clavier partout.',
        'Insérez un bloc n’importe où, annulez une suppression depuis la notification, et vérifiez le cours avant l’export.',
        'Paramètres du projet organisés en onglets, avec la langue du lecteur, la progression des leçons et un message de fin personnalisé.',
      ],
      es: [
        'Nuevos bloques: zonas interactivas en imagen, línea de tiempo y ejercicios puntuados de clasificar / ordenar y de rellenar huecos.',
        'Un menú Ayuda con un recorrido guiado, preguntas y respuestas y las novedades; atajos de teclado en todas partes.',
        'Inserta un bloque en cualquier lugar, deshaz una eliminación desde la notificación y comprueba el curso antes de exportarlo.',
        'Configuración del proyecto en pestañas, con el idioma del reproductor, el progreso de las lecciones y un mensaje final personalizado.',
      ],
      de: [
        'Neue Blöcke: Bild-Hotspots, Zeitleiste sowie bewertete Sortier- und Lückentext-Übungen.',
        'Ein Hilfemenü mit geführter Tour, Fragen & Antworten und Versionshinweisen; Tastenkürzel überall.',
        'Blöcke überall einfügen, Löschen über die Benachrichtigung rückgängig machen und eine Kursprüfung vor dem Export.',
        'Projekteinstellungen mit Registerkarten, mit Player-Sprache, Lektionsfortschritt und eigener Abschlussnachricht.',
      ],
    },
  },
  {
    id: '2026-05-23',
    date: '2026-05-23',
    items: {
      en: [
        'cmi5 (xAPI) export next to SCORM 2004 and 1.2.',
        'Course outline block, chat layout for dialogue scenarios, required video watching and step-by-step navigation.',
        'Richer LMS reporting: per-quiz objectives, detailed question interactions, learner name and language.',
        'Download a project as a .zip to share it.',
      ],
      uk: [
        'Експорт cmi5 (xAPI) поруч із SCORM 2004 і 1.2.',
        'Блок «Зміст курсу», чат-вигляд для діалогових сценаріїв, обов’язковий перегляд відео й покрокова навігація.',
        'Детальніші звіти в LMS: цілі для кожного тесту, докладні відповіді на питання, ім’я та мова слухача.',
        'Завантаження проєкту як .zip, щоб поділитися ним.',
      ],
      fr: [
        'Export cmi5 (xAPI) en plus de SCORM 2004 et 1.2.',
        'Bloc Sommaire du cours, présentation en chat pour les scénarios de dialogue, visionnage obligatoire des vidéos et navigation pas à pas.',
        'Des rapports LMS plus riches : objectifs par quiz, interactions détaillées par question, nom et langue de l’apprenant.',
        'Téléchargez un projet au format .zip pour le partager.',
      ],
      es: [
        'Exportación cmi5 (xAPI) junto a SCORM 2004 y 1.2.',
        'Bloque Índice del curso, diseño de chat para los escenarios de diálogo, visualización obligatoria de videos y navegación paso a paso.',
        'Informes más completos en el LMS: objetivos por cuestionario, interacciones detalladas por pregunta, nombre e idioma del alumno.',
        'Descarga un proyecto como .zip para compartirlo.',
      ],
      de: [
        'cmi5-(xAPI-)Export neben SCORM 2004 und 1.2.',
        'Block „Kursübersicht“, Chat-Layout für Dialogszenarien, verpflichtendes Ansehen von Videos und Schritt-für-Schritt-Navigation.',
        'Umfangreicheres LMS-Reporting: Ziele pro Quiz, detaillierte Fragen-Interaktionen, Name und Sprache der Lernenden.',
        'Ein Projekt als .zip herunterladen, um es zu teilen.',
      ],
    },
  },
]

export const LATEST_RELEASE = RELEASES[0].id
