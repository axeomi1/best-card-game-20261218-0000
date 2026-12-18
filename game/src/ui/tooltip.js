import { GLOSSARY } from '../data/glossary.js';
// Glossary tooltip text for HUD terms.
export function tip(term){ return GLOSSARY[term]||term; }
export function termSpan(term){ return `<span class="term" title="${tip(term)}">${term}</span>`; }
