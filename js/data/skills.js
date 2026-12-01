// ============================================================
//  Skill trees. Three branches per class, four vows per branch.
//  Every node is a real, engine-applied modifier.
// ============================================================

export const SKILL_TREES = {
  warrior: {
    branches: [
      { name: 'Bloodlust', icon: '🩸', desc: 'The wound is a door.' },
      { name: 'Ironhide', icon: '⛨', desc: 'Pain is only information.' },
      { name: 'Warlord', icon: '⚔', desc: 'Every corpse is a stepping stone.' },
    ],
    nodes: [
      { id: 'w_b1', name: 'Bloodletting', branch: 0, tier: 1, level: 1, cost: 1, icon: '🩸', desc: '+12% attack damage.', effects: { atkPct: .12 } },
      { id: 'w_b2', name: 'Crimson Wake', branch: 0, tier: 2, level: 4, cost: 1, req: 'w_b1', icon: '🩸', desc: 'Attacks have a 20% chance to inflict bleeding.', effects: { bleedChance: .2 } },
      { id: 'w_b3', name: 'Taste of Ruin', branch: 0, tier: 3, level: 8, cost: 1, req: 'w_b2', icon: '🩸', desc: 'Heal for 8% of damage dealt.', effects: { lifesteal: .08 } },
      { id: 'w_b4', name: 'The Red Hour', branch: 0, tier: 4, level: 14, cost: 1, req: 'w_b3', icon: '🩸', desc: '+35% critical damage. Wrath burns hotter.', effects: { critDmg: .35, resourceGain: .2 } },
      { id: 'w_i1', name: 'Thick Hide', branch: 1, tier: 1, level: 1, cost: 1, icon: '⛨', desc: '+12% maximum health.', effects: { hpPct: .12 } },
      { id: 'w_i2', name: 'Scar Tissue', branch: 1, tier: 2, level: 4, cost: 1, req: 'w_i1', icon: '⛨', desc: 'Reduce all incoming damage by 7%.', effects: { dmgReduce: .07 } },
      { id: 'w_i3', name: 'Unbowed', branch: 1, tier: 3, level: 8, cost: 1, req: 'w_i2', icon: '⛨', desc: '+8% maximum health and 8% dodge.', effects: { hpPct: .08, dodge: .08 } },
      { id: 'w_i4', name: 'Last Breath', branch: 1, tier: 4, level: 14, cost: 1, req: 'w_i3', icon: '⛨', desc: 'Once per 90s, survive a fatal blow at 1 HP.', effects: { secondWind: 1 } },
      { id: 'w_l1', name: 'Footwork', branch: 2, tier: 1, level: 1, cost: 1, icon: '⚔', desc: '+8% movement speed.', effects: { movePct: .08 } },
      { id: 'w_l2', name: 'Momentum', branch: 2, tier: 2, level: 4, cost: 1, req: 'w_l1', icon: '⚔', desc: 'Reduce ability cooldowns by 10%.', effects: { cdr: .1 } },
      { id: 'w_l3', name: 'Butcher', branch: 2, tier: 3, level: 8, cost: 1, req: 'w_l2', icon: '⚔', desc: '+18% damage to enemies below 35% health.', effects: { execute: .18 } },
      { id: 'w_l4', name: 'Warlord', branch: 2, tier: 4, level: 14, cost: 1, req: 'w_l3', icon: '⚔', desc: '+18% attack and +12% attack speed.', effects: { atkPct: .18, attackSpeed: .12 } },
    ],
  },
  knight: {
    branches: [
      { name: 'Bulwark', icon: '🛡', desc: 'The wall does not negotiate.' },
      { name: 'Radiance', icon: '✧', desc: 'Some light still answers.' },
      { name: 'Vow', icon: '☩', desc: 'A promise outlives the promised.' },
    ],
    nodes: [
      { id: 'k_b1', name: 'Bulwark', branch: 0, tier: 1, level: 1, cost: 1, icon: '🛡', desc: '+15% armor and +8% maximum health.', effects: { defPct: .15, hpPct: .08 } },
      { id: 'k_b2', name: 'Counterweight', branch: 0, tier: 2, level: 4, cost: 1, req: 'k_b1', icon: '🛡', desc: 'Reflect 12% of blocked damage.', effects: { reflect: .12 } },
      { id: 'k_b3', name: 'Immovable', branch: 0, tier: 3, level: 8, cost: 1, req: 'k_b2', icon: '🛡', desc: 'Reduce all damage by 10%.', effects: { dmgReduce: .1 } },
      { id: 'k_b4', name: 'Gate of Dawn', branch: 0, tier: 4, level: 14, cost: 1, icon: '🛡', desc: 'Aegis also heals you for 20% of maximum health.', effects: { aegisHeal: .2 } },
      { id: 'k_r1', name: 'Candlelight', branch: 1, tier: 1, level: 1, cost: 1, icon: '✧', desc: '+14% holy damage and +8% maximum mana.', effects: { lightPct: .14, mpPct: .08 } },
      { id: 'k_r2', name: 'Sunbound', branch: 1, tier: 2, level: 4, cost: 1, req: 'k_r1', icon: '✧', desc: 'Holy Lance pierces +2 enemies and burns.', effects: { lanceUp: 1 } },
      { id: 'k_r3', name: 'Dawnbreak', branch: 1, tier: 3, level: 8, cost: 1, req: 'k_r2', icon: '✧', desc: '+20% ability damage.', effects: { spellPct: .2 } },
      { id: 'k_r4', name: 'Radiant Martyr', branch: 1, tier: 4, level: 14, cost: 1, req: 'k_r3', icon: '✧', desc: 'At low health, holy damage is doubled.', effects: { martyr: 1 } },
      { id: 'k_v1', name: 'Steadfast', branch: 2, tier: 1, level: 1, cost: 1, icon: '☩', desc: 'Healing received is 20% more effective.', effects: { healPct: .2 } },
      { id: 'k_v2', name: 'Shared Burden', branch: 2, tier: 2, level: 4, cost: 1, req: 'k_v1', icon: '☩', desc: 'Gain 10% of maximum health as a damage shield after a kill.', effects: { killShield: .1 } },
      { id: 'k_v3', name: 'Oathkeeper', branch: 2, tier: 3, level: 8, cost: 1, req: 'k_v2', icon: '☩', desc: 'Cooldowns reduced by 12%.', effects: { cdr: .12 } },
      { id: 'k_v4', name: 'The Last Vow', branch: 2, tier: 4, level: 14, cost: 1, req: 'k_v3', icon: '☩', desc: 'Unbroken lasts 2.5s longer and cleanses all curses.', effects: { unbrokenPlus: 1 } },
    ],
  },
  mage: {
    branches: [
      { name: 'Pyromancy', icon: '◉', desc: 'Fire remembers everything.' },
      { name: 'Frost', icon: '❄', desc: 'Stillness is a kind of mercy.' },
      { name: 'Void', icon: '◎', desc: 'The spaces between are hungry.' },
    ],
    nodes: [
      { id: 'm_p1', name: 'Cinder Study', branch: 0, tier: 1, level: 1, cost: 1, icon: '◉', desc: '+16% fire damage.', effects: { firePct: .16 } },
      { id: 'm_p2', name: 'Kindling', branch: 0, tier: 2, level: 4, cost: 1, req: 'm_p1', icon: '◉', desc: 'Burning deals 30% more damage and lasts longer.', effects: { burnUp: .3 } },
      { id: 'm_p3', name: 'Solar Debt', branch: 0, tier: 3, level: 8, cost: 1, req: 'm_p2', icon: '◉', desc: '+18% spell damage.', effects: { spellPct: .18 } },
      { id: 'm_p4', name: 'Second Sun', branch: 0, tier: 4, level: 14, cost: 1, req: 'm_p3', icon: '◉', desc: 'Starfall calls two additional stars.', effects: { extraMeteors: 2 } },
      { id: 'm_f1', name: 'Cold Logic', branch: 1, tier: 1, level: 1, cost: 1, icon: '❄', desc: '+14% frost damage. Chilled enemies take +10% damage.', effects: { frostPct: .14, chillAmp: .1 } },
      { id: 'm_f2', name: 'Glass Ward', branch: 1, tier: 2, level: 4, cost: 1, req: 'm_f1', icon: '❄', desc: 'Gain a shield when Frost Nova is cast.', effects: { frostShield: .15 } },
      { id: 'm_f3', name: 'Absolute Zero', branch: 1, tier: 3, level: 8, cost: 1, req: 'm_f2', icon: '❄', desc: 'Frost Nova freezes instead of slowing.', effects: { freeze: 1 } },
      { id: 'm_f4', name: 'Winter Court', branch: 1, tier: 4, level: 14, cost: 1, req: 'm_f3', icon: '❄', desc: '+20% maximum mana and 2 mana regeneration.', effects: { mpPct: .2, mpRegen: 2 } },
      { id: 'm_v1', name: 'Hollow Equation', branch: 2, tier: 1, level: 1, cost: 1, icon: '◎', desc: '+12% void damage and +8% mana.', effects: { voidPct: .12, mpPct: .08 } },
      { id: 'm_v2', name: 'Event Horizon', branch: 2, tier: 2, level: 4, cost: 1, req: 'm_v1', icon: '◎', desc: 'Void Rift is wider and pulls harder.', effects: { riftUp: 1 } },
      { id: 'm_v3', name: 'Entropy', branch: 2, tier: 3, level: 8, cost: 1, req: 'm_v2', icon: '◎', desc: 'Spells have a 15% chance to cost no mana.', effects: { freeCast: .15 } },
      { id: 'm_v4', name: 'Unwritten', branch: 2, tier: 4, level: 14, cost: 1, req: 'm_v3', icon: '◎', desc: 'Cooldowns reduced by 18%.', effects: { cdr: .18 } },
    ],
  },
  assassin: {
    branches: [
      { name: 'Venom', icon: '☠', desc: 'Patience, distilled.' },
      { name: 'Shadow', icon: '➶', desc: 'Be where the knife is not.' },
      { name: 'Butcher', icon: '⌖', desc: 'A body is a lock with one key.' },
    ],
    nodes: [
      { id: 'a_v1', name: 'Toxin Craft', branch: 0, tier: 1, level: 1, cost: 1, icon: '☠', desc: '+35% poison damage and +15% poison chance.', effects: { poisonPct: .35, poisonChance: .15 } },
      { id: 'a_v2', name: 'Creeping Rot', branch: 0, tier: 2, level: 4, cost: 1, req: 'a_v1', icon: '☠', desc: 'Poison stacks an additional time.', effects: { poisonStacks: 1 } },
      { id: 'a_v3', name: 'Corpse Bloom', branch: 0, tier: 3, level: 8, cost: 1, req: 'a_v2', icon: '☠', desc: 'Poisoned enemies explode on death.', effects: { corpseBurst: 1 } },
      { id: 'a_v4', name: 'Fatal Dose', branch: 0, tier: 4, level: 14, cost: 1, req: 'a_v3', icon: '☠', desc: 'Poison can critically strike.', effects: { poisonCrit: 1 } },
      { id: 'a_s1', name: 'Soft Step', branch: 1, tier: 1, level: 1, cost: 1, icon: '➶', desc: '+12% movement speed and +6% dodge.', effects: { movePct: .12, dodge: .06 } },
      { id: 'a_s2', name: 'Backstab', branch: 1, tier: 2, level: 4, cost: 1, req: 'a_s1', icon: '➶', desc: '+35% damage from behind.', effects: { backstab: .35 } },
      { id: 'a_s3', name: 'Umbral Veil', branch: 1, tier: 3, level: 8, cost: 1, req: 'a_s2', icon: '➶', desc: 'After a dodge, gain 1.2s of invisibility.', effects: { dodgeStealth: 1 } },
      { id: 'a_s4', name: 'Quiet Debt', branch: 1, tier: 4, level: 14, cost: 1, req: 'a_s3', icon: '➶', desc: 'Shadow Step resets on kill.', effects: { stepReset: 1 } },
      { id: 'a_b1', name: 'Cruelty', branch: 2, tier: 1, level: 1, cost: 1, icon: '⌖', desc: '+10% critical chance.', effects: { crit: .1 } },
      { id: 'a_b2', name: 'Open Vein', branch: 2, tier: 2, level: 4, cost: 1, req: 'a_b1', icon: '⌖', desc: '+30% critical damage.', effects: { critDmg: .3 } },
      { id: 'a_b3', name: 'Perfect Cut', branch: 2, tier: 3, level: 8, cost: 1, req: 'a_b2', icon: '⌖', desc: 'Critical hits have a 20% chance to instantly execute non-bosses below 18% HP.', effects: { critExecute: .2 } },
      { id: 'a_b4', name: 'The Quiet Debt', branch: 2, tier: 4, level: 14, cost: 1, req: 'a_b3', icon: '⌖', desc: '+20% attack and +15% critical chance.', effects: { atkPct: .2, crit: .15 } },
    ],
  },
  cleric: {
    branches: [
      { name: 'Mercy', icon: '✚', desc: 'Tend the wound you made.' },
      { name: 'Wrath', icon: '☀', desc: 'Light burns when denied.' },
      { name: 'Faith', icon: '☩', desc: 'Something is listening.' },
    ],
    nodes: [
      { id: 'c_m1', name: 'Gentle Hands', branch: 0, tier: 1, level: 1, cost: 1, icon: '✚', desc: '+25% healing done and received.', effects: { healPct: .25 } },
      { id: 'c_m2', name: 'Shared Mercy', branch: 0, tier: 2, level: 4, cost: 1, req: 'c_m1', icon: '✚', desc: 'Mend cleanses bleeding and poison.', effects: { mendCleanse: 1 } },
      { id: 'c_m3', name: 'Reliquary', branch: 0, tier: 3, level: 8, cost: 1, req: 'c_m2', icon: '✚', desc: 'Your flask restores 35% more health.', effects: { potionBoost: .35 } },
      { id: 'c_m4', name: 'Saint of Small Things', branch: 0, tier: 4, level: 14, cost: 1, req: 'c_m3', icon: '✚', desc: 'Mend also shields for 20% of the heal.', effects: { mendShield: .2 } },
      { id: 'c_w1', name: 'Cinder Sermon', branch: 1, tier: 1, level: 1, cost: 1, icon: '☀', desc: '+16% holy damage.', effects: { lightPct: .16 } },
      { id: 'c_w2', name: 'Retribution', branch: 1, tier: 2, level: 4, cost: 1, req: 'c_w1', icon: '☀', desc: 'Reflect 15% of damage taken.', effects: { reflect: .15 } },
      { id: 'c_w3', name: 'Zealotry', branch: 1, tier: 3, level: 8, cost: 1, req: 'c_w2', icon: '☀', desc: '+16% spell damage and +8% attack.', effects: { spellPct: .16, atkPct: .08 } },
      { id: 'c_w4', name: 'Judgment Day', branch: 1, tier: 4, level: 14, cost: 1, req: 'c_w3', icon: '☀', desc: 'Judgment strikes twice.', effects: { doubleJudgment: 1 } },
      { id: 'c_f1', name: 'Litany', branch: 2, tier: 1, level: 1, cost: 1, icon: '☩', desc: '+10% maximum mana and 3 mana regeneration.', effects: { mpPct: .1, mpRegen: 3 } },
      { id: 'c_f2', name: 'Sanctuary', branch: 2, tier: 2, level: 4, cost: 1, req: 'c_f1', icon: '☩', desc: 'Sanctuary lasts 3s longer and is larger.', effects: { sanctuaryUp: 1 } },
      { id: 'c_f3', name: 'Unshaken', branch: 2, tier: 3, level: 8, cost: 1, req: 'c_f2', icon: '☩', desc: 'Reduce all damage by 8%.', effects: { dmgReduce: .08 } },
      { id: 'c_f4', name: 'The Hollow Hymn', branch: 2, tier: 4, level: 14, cost: 1, req: 'c_f3', icon: '☩', desc: 'Upon taking fatal damage, restore 35% health once per 120s.', effects: { secondWind: .35 } },
    ],
  },
};

export const ALL_SKILL_NODES = Object.fromEntries(
  Object.values(SKILL_TREES).flatMap(t => t.nodes.map(n => [n.id, n]))
);
