// Tide-grid cards (v2) — six harbour cards built for the 3x3 board: cheap
// claims, corner guards, and line-finishers across all four currents.
export const TIDEWRACK_CARDS = [
  {
    id: 'brine-quay-claim',
    name: 'Quay Claim',
    suit: 'brine',
    kind: 'strike',
    cost: 0,
    power: 2,
    rank: 2,
    text: 'Strike 2. Free — claim a tide cell and start a line.',
    flavor: 'Chalk on the quay stones. Mine, says the tide.'
  },
  {
    id: 'coral-reef-post',
    name: 'Reef Post',
    suit: 'coral',
    kind: 'guard',
    cost: 1,
    power: 6,
    rank: 5,
    text: 'Gain 6 guard. A corner cell holds the whole row.',
    flavor: 'Drive the post deep. The reef does the arguing.'
  },
  {
    id: 'gull-cross-current',
    name: 'Cross Current',
    suit: 'gull',
    kind: 'draw',
    cost: 1,
    power: 2,
    rank: 6,
    text: 'Draw 2 cards. Diagonals pay the patient.',
    flavor: 'The gulls cut corners the harbour cannot.'
  },
  {
    id: 'deep-channel-hex',
    name: 'Channel Hex',
    suit: 'deep',
    kind: 'hex',
    cost: 1,
    power: 4,
    rank: 7,
    text: 'Weaken the shown intent by 4. Block their line, break their plan.',
    flavor: 'Something below the channel is holding its breath.'
  },
  {
    id: 'coral-line-breaker',
    name: 'Line Breaker',
    suit: 'coral',
    kind: 'strike',
    cost: 2,
    power: 8,
    rank: 9,
    text: 'Strike 8. Finish a tide line with it for +6 more.',
    flavor: 'Three stones, one wave, no survivors.'
  },
  {
    id: 'brine-harbour-mend',
    name: 'Harbour Mend',
    suit: 'brine',
    kind: 'mend',
    cost: 2,
    power: 7,
    rank: 8,
    text: 'Mend 7 hull. The grid remembers who held it.',
    flavor: 'Tar, oakum, and a song the ferryman taught you.'
  }
];
