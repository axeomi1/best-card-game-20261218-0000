// Endings for campaign, endless and seeded runs.
export const ENDINGS = {
 campaignWin:'The Admiral salutes and sinks, satisfied. The harbour is yours until the next tide.',
 campaignLose:'The tide goes out without you. The rivals keep the harbour, and your hat.',
 endless:(n)=>`The tide took you at rival ${n}. The gulls will tell the story wrong, but fondly.`,
 seeded:(score,par)=> score>=par ? `Par beaten: ${score} against ${par}. The harbour board chalks your name in gold.` : `${score} against par ${par}. The board chalks your name in pencil.`,
 quickWin:'One duel, one winner, one very smug walk down the pier.',
 quickLose:'The pier is long, and everyone saw that.',
};
