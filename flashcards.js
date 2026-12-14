/* =====================================================================
   FLASHCARDS: your cards live here (and only here).

   To add a card, copy one block from { to }, paste it at the end of the
   list, put a comma after the block before it, and change the text.

   Each card has:
     topic     the group it belongs to (cards with the same topic are put
               together under one button on the Flashcards page)
     front     the question side
     back      the answer side
     image     (optional) a picture on the front, e.g. 'img/lateral.jpg'
     front_th  (optional) Thai text for the front
     back_th   (optional) Thai text for the back
               If a Thai part is missing, the English text is shown instead.

   Text in quotes can use simple HTML such as <b>bold</b> or <br> for a new line.
   If your text contains an apostrophe ('), either use "double quotes"
   around it or write \' (for example: 'Broca\'s area').

   Example of a finished card:
   {
     topic: 'Lobes',
     front: 'Which lobe holds the primary visual cortex?',
     back:  'Occipital lobe, along the calcarine sulcus.',
     image: 'img/medial.jpg',
     front_th: 'Primary visual cortex อยู่ในสมองกลีบใด',
     back_th:  'Occipital lobe ตามแนว calcarine sulcus',
   },
   ===================================================================== */
window.FLASHCARDS = [
  {
    topic: 'Topic 1',
    front: 'Question 1 goes here',
    back:  'Answer 1 goes here',
  },
  {
    topic: 'Topic 1',
    front: 'Question 2 goes here',
    back:  'Answer 2 goes here',
  },
  {
    topic: 'Topic 2',
    front: 'Question 3 goes here (this one has a picture)',
    back:  'Answer 3 goes here',
    image: 'img/lateral.jpg',
  },
];
