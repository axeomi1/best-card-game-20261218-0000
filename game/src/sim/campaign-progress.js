import { RIVALS } from '../data/rivals-index.js';
// Campaign state: rung, carried hull, drafted charms, score. Saved between visits.
export function newCampaign(archetype){ return {archetypeId:archetype.id,rung:0,hp:32,maxHp:32,
  charms:[archetype.startingCharm],score:0,wins:0}; }
export function currentRival(c){ return RIVALS[Math.min(c.rung,RIVALS.length-1)]; }
export function campaignDone(c){ return c.rung>=RIVALS.length; }
export function saveCampaign(c){ try{ localStorage.setItem('tidewrack-campaign',JSON.stringify(c)); }catch(e){} }
export function loadCampaign(){ try{ return JSON.parse(localStorage.getItem('tidewrack-campaign')); }catch(e){ return null; } }
