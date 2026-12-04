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
    id: '2026-12-preview-devices',
    items: {
      en: [
        'Phone and tablet preview: the new switch at the top of the preview shows the course on a phone or a tablet drawn in the middle of the screen, laid out exactly as learners see it on that screen size. Navigation, the lessons menu and exercises work inside it, comments stay beside it, and your choice is remembered.',
        'Courses read better on phones: the slider’s buttons sit under the picture instead of on it, sorting exercises put the list under each item, and Previous / Next in the preview header become arrows.',
        'Fixes: a quiz or exercise answered all correctly no longer offers “Try again”, and the text under a heading now runs the full width like other text instead of a narrow column. In the editor a wide or full-width block now sits inside its selection frame. A panel made of several blocks with the same background comes in as one piece, without a white line between its parts, and the color picker of notes, cards and tables opens next to its button. A drop cap on a short paragraph stays inside its block. Another lesson opens in the editor at its top, not where you were in the previous one.',
        'Editing no longer moves your text: a selected block’s settings and the formatting toolbar float above it instead of pushing the content down, and optional fields (a heading’s line above and subtitle, a note’s label, a quote’s author and role) appear only once you add them with their “+” button.',
        'Dividers have their own group in the Add block menu, each style shown as it looks, so one click adds the one you want. New styles: double line, accent bar and arrow.',
      ],
      uk: [
        'Перегляд на телефоні й планшеті: новий перемикач угорі перегляду показує курс на телефоні чи планшеті, намальованому посередині екрана, з тим самим розташуванням, яке студенти бачать на такому екрані. Навігація, меню уроків і вправи працюють і там, коментарі лишаються поруч, а вибір запам’ятовується.',
        'Курси зручніші на телефоні: кнопки слайдера стоять під картинкою, а не на ній, у сортуванні список стоїть під кожним елементом, а «Назад» / «Далі» в шапці перегляду стають стрілками.',
        'Виправлення: після повністю правильної відповіді на квіз чи вправу кнопки «Спробувати ще раз» більше немає, а текст під заголовком тепер іде на всю ширину, як інший текст, а не вузькою колонкою. У редакторі широкий блок і блок на всю ширину тепер повністю всередині своєї рамки виділення. Панель із кількох блоків з однаковим фоном з’являється цілком, без білої смуги між частинами, а вибір кольору в примітках, картках і таблицях відкривається біля своєї кнопки. Буквиця в короткому абзаці більше не виходить за межі блоку. Інший урок відкривається в редакторі з початку, а не там, де ви були в попередньому.',
        'Редагування більше не зсуває текст: налаштування виділеного блоку й панель форматування висять над ним, а не штовхають вміст униз, а необов’язкові поля (рядок над заголовком і підзаголовок, напис зверху в примітці, автор і посада в цитаті) з’являються, лише коли ви додаєте їх кнопкою «+».',
        'Розділювачі мають власну групу в меню «Додати блок», де кожен стиль показано таким, як він виглядає, тож потрібний додається одним кліком. Нові стилі: подвійна лінія, акцентна смужка і стрілка.',
      ],
      fr: [
        'Aperçu sur téléphone et tablette : le nouveau sélecteur en haut de l’aperçu affiche le cours sur un téléphone ou une tablette dessinés au milieu de l’écran, avec la mise en page exacte que les apprenants voient sur cette taille d’écran. La navigation, le menu des leçons et les exercices y fonctionnent, les commentaires restent à côté et votre choix est mémorisé.',
        'Les cours se lisent mieux sur téléphone : les boutons du carrousel sont sous l’image et non dessus, dans les exercices de tri la liste passe sous chaque élément, et Précédent / Suivant deviennent des flèches dans l’en-tête de l’aperçu.',
        'Corrections : un quiz ou un exercice entièrement réussi ne propose plus « Réessayer », et le texte sous un titre occupe désormais toute la largeur comme le reste du texte, au lieu d’une colonne étroite. Dans l’éditeur, un bloc large ou pleine largeur tient désormais dans son cadre de sélection. Un panneau fait de plusieurs blocs au même fond apparaît d’un seul tenant, sans ligne blanche entre ses parties, et le choix de couleur des notes, cartes et tableaux s’ouvre à côté de son bouton. Une lettrine dans un paragraphe court reste dans son bloc. Une autre leçon s’ouvre dans l’éditeur en haut, et non là où vous étiez dans la précédente.',
        'Modifier ne déplace plus votre texte : les réglages du bloc sélectionné et la barre de mise en forme flottent au-dessus au lieu de pousser le contenu, et les champs facultatifs (ligne au-dessus et sous-titre d’un titre, libellé d’une note, auteur et fonction d’une citation) n’apparaissent qu’une fois ajoutés avec leur bouton « + ».',
        'Les séparateurs ont leur propre groupe dans le menu Ajouter un bloc, chaque style montré tel qu’il apparaît : un clic ajoute celui qu’il vous faut. Nouveaux styles : double trait, barre d’accent et flèche.',
      ],
      es: [
        'Vista previa en teléfono y tableta: el nuevo selector en la parte superior de la vista previa muestra el curso en un teléfono o una tableta dibujados en el centro de la pantalla, con el diseño exacto que ven los alumnos en ese tamaño de pantalla. La navegación, el menú de lecciones y los ejercicios funcionan dentro, los comentarios quedan al lado y tu elección se recuerda.',
        'Los cursos se leen mejor en el teléfono: los botones del carrusel están bajo la imagen y no encima, en los ejercicios de clasificación la lista pasa debajo de cada elemento, y Anterior / Siguiente se convierten en flechas en la cabecera de la vista previa.',
        'Correcciones: un cuestionario o ejercicio respondido todo bien ya no ofrece «Intentar de nuevo», y el texto bajo un título ahora ocupa todo el ancho como el resto del texto, en lugar de una columna estrecha. En el editor, un bloque ancho o a todo el ancho ahora queda dentro de su marco de selección. Un panel de varios bloques con el mismo fondo aparece de una pieza, sin línea blanca entre sus partes, y el selector de color de notas, tarjetas y tablas se abre junto a su botón. Una letra capital en un párrafo corto se queda dentro de su bloque. Otra lección se abre en el editor desde arriba, no donde estabas en la anterior.',
        'Editar ya no mueve el texto: los ajustes del bloque seleccionado y la barra de formato flotan encima en lugar de empujar el contenido, y los campos opcionales (línea encima y subtítulo de un título, etiqueta de una nota, autor y cargo de una cita) solo aparecen al añadirlos con su botón «+».',
        'Los separadores tienen su propio grupo en el menú Añadir bloque, cada estilo mostrado tal como se ve, así que el que necesitas se añade con un clic. Nuevos estilos: línea doble, barra de acento y flecha.',
      ],
      de: [
        'Vorschau auf Smartphone und Tablet: Der neue Umschalter oben in der Vorschau zeigt den Kurs auf einem Smartphone oder Tablet in der Mitte des Bildschirms, genau so angeordnet, wie Lernende ihn auf dieser Bildschirmgröße sehen. Navigation, Lektionsmenü und Übungen funktionieren darin, Kommentare bleiben daneben, und Ihre Auswahl wird gespeichert.',
        'Kurse lesen sich auf dem Smartphone besser: Die Schaltflächen des Karussells liegen unter dem Bild statt darauf, in Sortierübungen steht die Liste unter jedem Eintrag, und Zurück / Weiter werden im Kopf der Vorschau zu Pfeilen.',
        'Korrekturen: Ein komplett richtig beantwortetes Quiz oder eine Übung bietet kein „Erneut versuchen“ mehr an, und der Text unter einer Überschrift nutzt jetzt wie anderer Text die volle Breite statt einer schmalen Spalte. Im Editor liegt ein breiter oder seitenbreiter Block jetzt innerhalb seines Auswahlrahmens. Ein Feld aus mehreren Blöcken mit gleichem Hintergrund erscheint in einem Stück, ohne weiße Linie zwischen den Teilen, und die Farbauswahl von Hinweisen, Karten und Tabellen öffnet sich neben ihrer Schaltfläche. Eine Initiale in einem kurzen Absatz bleibt in ihrem Block. Eine andere Lektion öffnet sich im Editor oben, nicht dort, wo Sie in der vorherigen waren.',
        'Bearbeiten verschiebt den Text nicht mehr: Die Einstellungen des gewählten Blocks und die Formatleiste schweben darüber, statt den Inhalt nach unten zu schieben, und optionale Felder (Zeile über und Untertitel einer Überschrift, Label eines Hinweises, Autor und Rolle eines Zitats) erscheinen erst, wenn Sie sie mit ihrer „+“-Schaltfläche hinzufügen.',
        'Trenner haben eine eigene Gruppe im Menü „Block hinzufügen“, jeder Stil so gezeigt, wie er aussieht, sodass der passende mit einem Klick eingefügt ist. Neue Stile: Doppellinie, Akzentbalken und Pfeil.',
      ],
    },
  },
  {
    id: '2026-12-require-correct',
    items: {
      en: [
        'Quiz, Sort / order and Fill in the blanks can require the right answers: tick “Require correct answers” and learners can’t move on until everything is correct. They can try again as often as they need, and a hint tells them what to do.',
      ],
      uk: [
        'Квіз, «Сортування» і «Заповніть пропуски» можуть вимагати правильних відповідей: увімкніть «Вимагати правильні відповіді», і студент не піде далі, доки все не буде правильно. Пробувати можна скільки завгодно, а підказка пояснює, що робити.',
      ],
      fr: [
        'Quiz, Classement / ordre et Texte à trous peuvent exiger les bonnes réponses : cochez « Exiger les bonnes réponses » et l’apprenant ne peut pas avancer tant que tout n’est pas juste. Il peut réessayer autant qu’il le faut, et un message lui indique quoi faire.',
      ],
      es: [
        'Cuestionario, Ordenar / clasificar y Rellenar huecos pueden exigir las respuestas correctas: marca «Exigir respuestas correctas» y el alumno no avanza hasta que todo esté bien. Puede intentarlo tantas veces como necesite y un aviso le indica qué hacer.',
      ],
      de: [
        'Quiz, Sortieren / Ordnen und Lückentext können richtige Antworten verlangen: Aktivieren Sie „Richtige Antworten verlangen“, dann geht es erst weiter, wenn alles stimmt. Die Lernenden können es beliebig oft versuchen, und ein Hinweis sagt ihnen, was zu tun ist.',
      ],
    },
  },
  {
    id: '2026-12-padding-preview-gates',
    items: {
      en: [
        'Custom padding: in a block’s style menu, choose “Custom” under Padding and set the space above and below the block in pixels (0–160), with a slider or by typing the number.',
        'Preview works like the exported course: Next and the next-lesson card wait until required videos are watched (drag a video to the end to go on) and locked Continue buttons are passed. A hint under the video says what to do.',
      ],
      uk: [
        'Власні відступи: у меню стилю блоку виберіть «Власні» у «Відступах» і задайте відступ зверху й знизу в пікселях (0–160) повзунком або числом.',
        'Перегляд працює як експортований курс: «Далі» і картка наступного уроку чекають, поки обов’язкові відео переглянуті (щоб іти далі, перетягніть відео в кінець) і заблоковані кнопки «Продовжити» пройдені. Під відео з’являється підказка.',
      ],
      fr: [
        'Espacement personnalisé : dans le menu de style d’un bloc, choisissez « Perso » sous Espacement et réglez l’espace au-dessus et au-dessous du bloc en pixels (0 à 160), au curseur ou en tapant la valeur.',
        'L’aperçu fonctionne comme le cours exporté : Suivant et la carte de la leçon suivante attendent que les vidéos obligatoires soient vues (faites glisser la vidéo jusqu’à la fin pour avancer) et que les boutons Continuer verrouillés soient franchis. Un message sous la vidéo l’indique.',
      ],
      es: [
        'Espaciado propio: en el menú de estilo de un bloque, elige «Propio» en Espaciado y ajusta el espacio encima y debajo del bloque en píxeles (0 a 160) con el control deslizante o escribiendo el número.',
        'La vista previa funciona como el curso exportado: Siguiente y la tarjeta de la próxima lección esperan a que se vean los videos obligatorios (arrastra el video hasta el final para avanzar) y a que se superen los botones Continuar bloqueados. Un aviso bajo el video lo indica.',
      ],
      de: [
        'Eigener Innenabstand: Wählen Sie im Stilmenü eines Blocks unter Innenabstand „Eigene“ und stellen Sie den Abstand über und unter dem Block in Pixeln (0–160) per Schieberegler oder Zahleneingabe ein.',
        'Die Vorschau verhält sich wie der exportierte Kurs: Weiter und die Karte zur nächsten Lektion warten, bis Pflichtvideos angesehen (ziehen Sie das Video ans Ende, um weiterzukommen) und gesperrte Weiter-Schaltflächen passiert sind. Ein Hinweis unter dem Video sagt, was zu tun ist.',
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
        'El alumno ve los títulos de las unidades en el menú de lecciones, en la portada y en el índice del curso. Elige cómo se numeran las lecciones (“Unidad 2 · Lección 1”, “Lección 2.1” o de forma continua) y cómo se llama una unidad (por ejemplo “Módulo”) en Ajustes del proyecto → Experiencia del alumno.',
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
