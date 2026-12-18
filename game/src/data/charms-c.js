// Harbour charms, third tray (v2) — tide-grid relics for the draft pool.
// Same contract: an id the campaign can hold, a hook the sim checks, true text.
export const CHARMS_C = [
  {
    id: 'harbour-chart',
    name: 'Harbour Chart',
    icon: '🗺️',
    hook: 'gridGuard',
    text: 'Claiming a corner tide cell grants +2 guard.'
  },
  {
    id: 'tide-stone',
    name: 'Tide Stone',
    icon: '🪨',
    hook: 'gridBonus',
    text: 'Completing a tide line grants +3 extra power.'
  },
  {
    id: 'ferry-token',
    name: 'Ferry Token',
    icon: '🪙',
    hook: 'gridDraw',
    text: 'Completing a tide line draws 1 extra card.'
  }
];
