// Brine current — draw, tempo and cheap chains. The tide always collects:
// brine cards cost little, refill the hand, and reward playing three in a row.
export const BRINE_CARDS = [
  {
    id: 'brine-skimmer',
    name: 'Skimmer Wake',
    suit: 'brine',
    kind: 'strike',
    cost: 0,
    power: 3,
    rank: 1,
    text: 'Strike 3. Free — start a chain with it.',
    flavor: 'First ripple, then the whole harbour leans in.'
  },
  {
    id: 'brine-bucket-line',
    name: 'Bucket Line',
    suit: 'brine',
    kind: 'draw',
    cost: 1,
    power: 2,
    rank: 2,
    text: 'Draw 2 cards.',
    flavor: 'Pass it on, pass it on — nobody asks whose bucket.'
  },
  {
    id: 'brine-salt-slap',
    name: 'Salt Slap',
    suit: 'brine',
    kind: 'strike',
    cost: 1,
    power: 5,
    rank: 3,
    text: 'Strike 5.',
    flavor: 'It stings worse than the insult that came with it.'
  },
  {
    id: 'brine-foam-step',
    name: 'Foam Step',
    suit: 'brine',
    kind: 'guard',
    cost: 1,
    power: 5,
    rank: 4,
    text: 'Gain 5 guard.',
    flavor: 'Stand where the wave already finished arguing.'
  },
  {
    id: 'brine-tide-ledger',
    name: 'Tide Ledger',
    suit: 'brine',
    kind: 'draw',
    cost: 2,
    power: 3,
    rank: 5,
    text: 'Draw 3 cards.',
    flavor: 'Every debt the sea owes you, written in wet ink.'
  },
  {
    id: 'brine-crosscurrent',
    name: 'Crosscurrent Jab',
    suit: 'brine',
    kind: 'strike',
    cost: 2,
    power: 7,
    rank: 6,
    text: 'Strike 7.',
    flavor: 'It arrives from the side you were not watching.'
  },
  {
    id: 'brine-harbour-rinse',
    name: 'Harbour Rinse',
    suit: 'brine',
    kind: 'mend',
    cost: 1,
    power: 4,
    rank: 7,
    text: 'Mend 4 hull.',
    flavor: 'Cold water, clean wound, no questions asked.'
  },
  {
    id: 'brine-drag-net',
    name: 'Drag Net',
    suit: 'brine',
    kind: 'hex',
    cost: 1,
    power: 3,
    rank: 8,
    text: 'Weaken the shown intent by 3.',
    flavor: 'Whatever they were winding up is now full of kelp.'
  },
  {
    id: 'brine-spring-flood',
    name: 'Spring Flood',
    suit: 'brine',
    kind: 'strike',
    cost: 3,
    power: 11,
    rank: 9,
    text: 'Strike 11.',
    flavor: 'Twice a year the pier belongs to the water. Today counts.'
  },
  {
    id: 'brine-eddy-wall',
    name: 'Eddy Wall',
    suit: 'brine',
    kind: 'guard',
    cost: 2,
    power: 8,
    rank: 10,
    text: 'Gain 8 guard.',
    flavor: 'A whirlpool is just a wall that learned to spin.'
  },
  {
    id: 'brine-bailer-song',
    name: 'Bailer Song',
    suit: 'brine',
    kind: 'mend',
    cost: 2,
    power: 7,
    rank: 11,
    text: 'Mend 7 hull.',
    flavor: 'Sing on the throw, breathe on the scoop. Hulls mend to rhythm.'
  },
  {
    id: 'brine-collectors-tide',
    name: "Collector's Tide",
    suit: 'brine',
    kind: 'strike',
    cost: 2,
    power: 8,
    rank: 12,
    text: 'Strike 8. The tide always collects.',
    flavor: 'You borrowed calm all duel. The bill just came due.'
  }
];
