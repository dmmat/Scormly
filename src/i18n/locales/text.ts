import type { LocaleTable } from '../types'

// UI strings for text blocks (heading, paragraph, list, note).
const text: LocaleTable = {
  en: {
    // Heading
    headingPlaceholder: 'Heading',
    eyebrowPlaceholder: 'Line above (optional)',
    subtitlePlaceholder: 'Subtitle (optional)',
    // Buttons that add an optional field (it isn't shown empty, so selecting a
    // block never moves its text)
    addEyebrow: 'Line above',
    addSubtitle: 'Subtitle',
    addNoteTitle: 'Label',
    noteTitleStyle: 'Label style',
    noteTitle_label: 'Small',
    noteTitle_semibold: 'Semi-bold',
    noteTitle_strong: 'Bold',
    noteTitle_heading: 'Title',
    addAuthor: 'Author',
    addRole: 'Role',
    headingLevel: 'Heading level {level}',

    // Paragraph
    bold: 'Bold',
    italic: 'Italic',
    paragraphPlaceholder: 'Enter text…',

    // List
    bulleted: 'Bulleted',
    numbered: 'Numbered',
    listItemPlaceholder: 'List item',
    removeItem: 'Remove item',
    addItem: 'Add item',

    // Note
    noteKind: 'Type',
    noteIcon: 'Icon',
    noteColor: 'Color',
    noteColor_type: 'The type’s color',
    noteColor_custom: 'Your own color',
    noteTitlePlaceholder: 'Label (optional)',
    note: 'Note',
    tip: 'Tip',
    success: 'Success',
    warning: 'Warning',
    paragraphStyle: 'Style',
    para_normal: 'Normal',
    para_lead: 'Lead',
    para_dropcap: 'Drop cap',
    para_columns: 'Flowing columns',
    notePlaceholder: 'Note text',
    warningPlaceholder: 'Warning text',
  },
  uk: {
    // Heading
    headingPlaceholder: 'Заголовок',
    eyebrowPlaceholder: 'Рядок над заголовком (необов’язково)',
    subtitlePlaceholder: 'Підзаголовок (необов’язково)',
    // Buttons that add an optional field (it isn't shown empty, so selecting a
    // block never moves its text)
    addEyebrow: 'Рядок над',
    addSubtitle: 'Підзаголовок',
    addNoteTitle: 'Напис зверху',
    noteTitleStyle: 'Стиль напису',
    noteTitle_label: 'Малий',
    noteTitle_semibold: 'Напівжирний',
    noteTitle_strong: 'Жирний',
    noteTitle_heading: 'Заголовок',
    addAuthor: 'Автор',
    addRole: 'Посада',
    headingLevel: 'Рівень заголовка {level}',

    // Paragraph
    bold: 'Жирний',
    italic: 'Курсив',
    paragraphPlaceholder: 'Введіть текст…',

    // List
    bulleted: 'Маркований',
    numbered: 'Нумерований',
    listItemPlaceholder: 'Пункт списку',
    removeItem: 'Видалити пункт',
    addItem: 'Додати пункт',

    // Note
    noteKind: 'Тип',
    noteIcon: 'Іконка',
    noteColor: 'Колір',
    noteColor_type: 'Колір типу',
    noteColor_custom: 'Свій колір',
    noteTitlePlaceholder: 'Напис зверху (необов’язково)',
    note: 'Примітка',
    tip: 'Порада',
    success: 'Успіх',
    warning: 'Попередження',
    paragraphStyle: 'Стиль',
    para_normal: 'Звичайний',
    para_lead: 'Лід',
    para_dropcap: 'Буквиця',
    para_columns: 'Текст у колонках',
    notePlaceholder: 'Текст примітки',
    warningPlaceholder: 'Текст попередження',
  },
  fr: {
    // Heading
    headingPlaceholder: 'Titre',
    eyebrowPlaceholder: 'Surtitre (facultatif)',
    subtitlePlaceholder: 'Sous-titre (facultatif)',
    // Buttons that add an optional field (it isn't shown empty, so selecting a
    // block never moves its text)
    addEyebrow: 'Ligne au-dessus',
    addSubtitle: 'Sous-titre',
    addNoteTitle: 'Libellé',
    noteTitleStyle: 'Style du libellé',
    noteTitle_label: 'Petit',
    noteTitle_semibold: 'Demi-gras',
    noteTitle_strong: 'Gras',
    noteTitle_heading: 'Titre',
    addAuthor: 'Auteur',
    addRole: 'Fonction',
    headingLevel: 'Titre de niveau {level}',

    // Paragraph
    bold: 'Gras',
    italic: 'Italique',
    paragraphPlaceholder: 'Saisissez du texte…',

    // List
    bulleted: 'À puces',
    numbered: 'Numérotée',
    listItemPlaceholder: 'Élément de liste',
    removeItem: 'Supprimer l’élément',
    addItem: 'Ajouter un élément',

    // Note
    noteKind: 'Type',
    noteIcon: 'Icône',
    noteColor: 'Couleur',
    noteColor_type: 'Couleur du type',
    noteColor_custom: 'Votre couleur',
    noteTitlePlaceholder: 'Libellé (facultatif)',
    note: 'Note',
    tip: 'Conseil',
    success: 'Succès',
    warning: 'Avertissement',
    paragraphStyle: 'Style',
    para_normal: 'Normal',
    para_lead: 'Chapô',
    para_dropcap: 'Lettrine',
    para_columns: 'Texte en colonnes',
    notePlaceholder: 'Texte de la note',
    warningPlaceholder: 'Texte de l’avertissement',
  },
  es: {
    // Heading
    headingPlaceholder: 'Título',
    eyebrowPlaceholder: 'Antetítulo (opcional)',
    subtitlePlaceholder: 'Subtítulo (opcional)',
    // Buttons that add an optional field (it isn't shown empty, so selecting a
    // block never moves its text)
    addEyebrow: 'Línea encima',
    addSubtitle: 'Subtítulo',
    addNoteTitle: 'Etiqueta',
    noteTitleStyle: 'Estilo de la etiqueta',
    noteTitle_label: 'Pequeña',
    noteTitle_semibold: 'Seminegrita',
    noteTitle_strong: 'Negrita',
    noteTitle_heading: 'Título',
    addAuthor: 'Autor',
    addRole: 'Cargo',
    headingLevel: 'Título de nivel {level}',

    // Paragraph
    bold: 'Negrita',
    italic: 'Cursiva',
    paragraphPlaceholder: 'Escribe el texto…',

    // List
    bulleted: 'Con viñetas',
    numbered: 'Numerada',
    listItemPlaceholder: 'Elemento de la lista',
    removeItem: 'Quitar elemento',
    addItem: 'Añadir elemento',

    // Note
    noteKind: 'Tipo',
    noteIcon: 'Icono',
    noteColor: 'Color',
    noteColor_type: 'Color del tipo',
    noteColor_custom: 'Tu propio color',
    noteTitlePlaceholder: 'Etiqueta (opcional)',
    note: 'Nota',
    tip: 'Consejo',
    success: 'Éxito',
    warning: 'Advertencia',
    paragraphStyle: 'Estilo',
    para_normal: 'Normal',
    para_lead: 'Entradilla',
    para_dropcap: 'Letra capital',
    para_columns: 'Texto en columnas',
    notePlaceholder: 'Texto de la nota',
    warningPlaceholder: 'Texto de la advertencia',
  },
  de: {
    // Heading
    headingPlaceholder: 'Überschrift',
    eyebrowPlaceholder: 'Dachzeile (optional)',
    subtitlePlaceholder: 'Untertitel (optional)',
    // Buttons that add an optional field (it isn't shown empty, so selecting a
    // block never moves its text)
    addEyebrow: 'Zeile darüber',
    addSubtitle: 'Untertitel',
    addNoteTitle: 'Label',
    noteTitleStyle: 'Label-Stil',
    noteTitle_label: 'Klein',
    noteTitle_semibold: 'Halbfett',
    noteTitle_strong: 'Fett',
    noteTitle_heading: 'Titel',
    addAuthor: 'Autor',
    addRole: 'Rolle',
    headingLevel: 'Überschrift Ebene {level}',

    // Paragraph
    bold: 'Fett',
    italic: 'Kursiv',
    paragraphPlaceholder: 'Text eingeben…',

    // List
    bulleted: 'Aufzählung',
    numbered: 'Nummeriert',
    listItemPlaceholder: 'Listenpunkt',
    removeItem: 'Punkt entfernen',
    addItem: 'Punkt hinzufügen',

    // Note
    noteKind: 'Typ',
    noteIcon: 'Symbol',
    noteColor: 'Farbe',
    noteColor_type: 'Farbe des Typs',
    noteColor_custom: 'Eigene Farbe',
    noteTitlePlaceholder: 'Label (optional)',
    note: 'Hinweis',
    tip: 'Tipp',
    success: 'Erfolg',
    warning: 'Warnung',
    paragraphStyle: 'Stil',
    para_normal: 'Normal',
    para_lead: 'Einleitung',
    para_dropcap: 'Initiale',
    para_columns: 'Fließende Spalten',
    notePlaceholder: 'Text des Hinweises',
    warningPlaceholder: 'Text der Warnung',
  },
}

export default text
