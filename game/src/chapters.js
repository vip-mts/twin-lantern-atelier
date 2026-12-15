// The six chapters: painter, time budget, and every difference as a
// named spot the player can click on either twin.

import { paintHarbour, paintMarket } from './scenes-harbor-market.js';
import { paintGlasshouse, paintObservatory } from './scenes-garden-peak.js';
import { paintLibrary, paintReef } from './scenes-library-reef.js';

const d = (id, x, y, r, label) => ({ id, x, y, r, label });

export const CHAPTERS = [
  {
    id: 'harbour', title: 'Dawn Harbour', place: 'Chapter 1 · easy warm-up',
    time: 210, hints: 3, paint: paintHarbour, accent: '#2e7d8c',
    blurb: 'Gulls, pennants and one very patient harbour cat.',
    diffs: [
      d('gull', 322, 66, 32, 'A gull has flown off'),
      d('lamp', 498, 72, 36, 'The lighthouse lamp is lit'),
      d('hull', 128, 310, 54, 'The big boat changed colour'),
      d('flag', 340, 260, 32, 'A mast flag changed colour'),
      d('buoy', 429, 330, 30, 'The buoy light changed'),
      d('basket', 146, 372, 36, 'The fish basket is gone'),
      d('sign', 274, 330, 38, 'The pier sign was repainted'),
      d('pennant', 388, 326, 30, 'One pennant is missing'),
    ],
  },
  {
    id: 'market', title: 'Lantern Night Market', place: 'Chapter 2 · gentle',
    time: 200, hints: 3, paint: paintMarket, accent: '#c94f8e',
    blurb: 'Fruit, sweets and plants under a string of lanterns.',
    diffs: [
      d('star', 330, 52, 30, 'A star blinked out'),
      d('window', 129, 178, 32, 'A rooftop window lit up'),
      d('lantern', 248, 176, 34, 'One lantern is missing'),
      d('awning', 230, 198, 36, 'The middle awning changed colour'),
      d('sign', 298, 222, 30, 'The stall sign says something new'),
      d('bell', 160, 316, 30, "The cat lost its collar bell"),
      d('pumpkin', 217, 342, 32, 'A pumpkin appeared on the crate'),
      d('collar', 494, 362, 34, 'The dog gained a collar'),
    ],
  },
  {
    id: 'glasshouse', title: 'The Glasshouse', place: 'Chapter 3 · medium',
    time: 190, hints: 3, paint: paintGlasshouse, accent: '#3f9e5e',
    blurb: 'Butterflies, a fountain frog and too many apples.',
    diffs: [
      d('frog', 338, 338, 32, 'The fountain frog hopped away'),
      d('bloom', 146, 312, 36, 'The pot blooms changed colour'),
      d('apples', 196, 282, 42, 'Two apples were picked'),
      d('butterfly', 150, 196, 34, 'A butterfly changed colour'),
      d('third', 310, 168, 30, 'One butterfly is missing'),
      d('book', 81, 386, 34, 'A book appeared on the bench'),
      d('can', 466, 398, 38, 'The watering can changed colour'),
      d('sign', 153, 386, 36, 'The garden sign was swapped'),
    ],
  },
  {
    id: 'observatory', title: 'Observatory Peak', place: 'Chapter 4 · medium',
    time: 180, hints: 3, paint: paintObservatory, accent: '#40618c',
    blurb: 'Aurora, a raised telescope and a waving snowman.',
    diffs: [
      d('star', 330, 96, 32, 'A bright star appeared'),
      d('telescope', 348, 176, 48, 'The telescope was raised'),
      d('window', 428, 288, 32, 'An observatory window went dark'),
      d('smoke', 156, 208, 38, 'The chimney smoke stopped'),
      d('door', 116, 318, 34, 'The cottage door changed colour'),
      d('pine', 452, 322, 38, 'A small pine is missing'),
      d('arm', 178, 344, 36, 'The snowman raised its arm'),
      d('sign', 230, 296, 38, 'The peak sign was repainted'),
    ],
  },
  {
    id: 'library', title: 'The Lamplit Library', place: 'Chapter 5 · hard · 10 to find',
    time: 210, hints: 3, paint: paintLibrary, accent: '#8e3b52',
    blurb: 'Ten quiet changes among the books and one scholarly cat.',
    diffs: [
      d('star', 252, 70, 30, 'The window star vanished'),
      d('curtain', 237, 122, 38, 'The curtains changed colour'),
      d('book', 96, 146, 36, 'A book is missing from the shelf'),
      d('glasses', 168, 294, 32, 'The cat put on spectacles'),
      d('shade', 252, 238, 38, 'The lamp shade changed colour'),
      d('steam', 330, 260, 34, 'The teapot stopped steaming'),
      d('globestar', 470, 240, 32, 'A star appeared over the globe'),
      d('plant', 228, 348, 36, 'The plant by the chair is gone'),
      d('stack', 518, 352, 38, 'The book stack grew taller'),
      d('word', 280, 222, 36, 'The wall word changed'),
    ],
  },
  {
    id: 'reef', title: 'Coral Reef Cove', place: 'Chapter 6 · hard finale',
    time: 180, hints: 3, paint: paintReef, accent: '#1f8ea8',
    blurb: 'A turtle, a bow-wearing octopus and spilled gold.',
    diffs: [
      d('coral', 500, 316, 44, 'The tall coral changed colour'),
      d('flower', 392, 116, 32, 'A flower appeared on the turtle'),
      d('fishcolour', 268, 92, 38, 'A fish changed colour'),
      d('fishgone', 330, 210, 34, 'One fish swam away'),
      d('bow', 240, 310, 34, 'The octopus gained a bow'),
      d('coins', 162, 410, 36, 'The spilled coins are gone'),
      d('starfish', 64, 402, 32, 'The starfish changed colour'),
      d('bubbles', 156, 196, 42, 'Some bubbles popped'),
    ],
  },
];
