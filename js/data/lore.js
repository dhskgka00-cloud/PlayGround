// ============================================================
//  Quests, achievements, endings, and the playable prologue.
// ============================================================

export const QUESTS = {
  main_1: {
    name: 'A Dying Light', type: 'main', level: 1,
    giver: 'Mara, the Lanternkeeper',
    summary: 'The Last Lantern is guttering. Mara believes the three Sigils beneath the surface can buy the world one more dawn.',
    objectives: [
      'Speak with Mara at the Last Lantern',
      'Reach Hollowmere and find Father Corin',
    ],
    reward: { xp: 120, gold: 30 },
  },
  main_2: {
    name: 'The Hollow Bell', type: 'main', level: 3,
    giver: 'Sister Elowen',
    summary: 'A plague house still breathes in Hollowmere. Elowen wants it burned. Corin wants the children inside saved. There is no clean answer.',
    objectives: [
      'Enter the plague house or burn it',
      'Decide the fate of the Hollowmere survivors',
      'Travel to Cinder Keep',
    ],
    reward: { xp: 260, gold: 70 },
  },
  main_3: {
    name: 'The Ashen Crown', type: 'main', level: 6,
    giver: 'Ser Kael',
    summary: 'The Ashen Warden guards the first Sigil in Cinder Keep. Ser Kael, the last knight of the keep, has his own claim on the Warden\'s death.',
    objectives: [
      'Find Ser Kael inside Cinder Keep',
      'Defeat the Ashen Warden',
      'Claim the Ash Sigil',
    ],
    reward: { xp: 600, gold: 160, item: 'greater_tonic' },
  },
  main_4: {
    name: 'The Veiled Sun', type: 'main', level: 9,
    giver: 'Seeress Elyra',
    summary: 'The Temple of the Veiled Sun holds the second Sigil. Its seer offers a ritual that will open your third eye — for a price.',
    objectives: [
      'Enter the Temple of the Veiled Sun',
      'Hear Seeress Elyra\'s offer',
      'Claim the Moon Sigil',
    ],
    reward: { xp: 850, gold: 220 },
  },
  main_5: {
    name: 'The Forgotten King', type: 'main', level: 11,
    giver: 'The Forgotten King',
    summary: 'Beneath the Mourning Caves, a dead kingdom still keeps its throne. The third Sigil is set into the King\'s crown — and the King is still awake.',
    objectives: [
      'Descend through the Mourning Caves',
      'Enter the Forgotten Kingdom',
      'Take the Sun Sigil from the King',
    ],
    reward: { xp: 1200, gold: 320 },
  },
  main_6: {
    name: 'Descent into the Unnamed', type: 'main', level: 13,
    giver: 'Mara, the Lanternkeeper',
    summary: 'Three Sigils burn in your pack. The rift at the Last Lantern can be opened. Whatever waits below has been waiting for you specifically.',
    objectives: [
      'Return to the Last Lantern with all three Sigils',
      'Open the Abyss rift',
    ],
    reward: { xp: 600, gold: 200 },
  },
  main_7: {
    name: 'The Cathedral of the Unnamed', type: 'main', level: 15,
    giver: 'The Scribe',
    summary: 'The first floor of the Abyss is a drowned cathedral-city. Three Penitent Candles can force its altar to open a way back to the surface. Escape restores both Ember Lives.',
    objectives: [
      'Find the Cathedral of the Unnamed',
      'Light the three Penitent Candles',
      'Perform the Rite of Return at the altar',
    ],
    reward: { xp: 1500, gold: 400 },
  },
  main_8: {
    name: 'The Eye of the World', type: 'main', level: 20,
    giver: 'The Scribe',
    summary: 'The second floor has no door back. Find the three Truths of the world, break the Herald, and face Ignit at the bottom of everything.',
    objectives: [
      'Enter the second floor of the Abyss',
      'Discover the three World Truths',
      'Defeat the Herald of the Eye',
      'Face Ignit, the Eye of Calamity',
    ],
    reward: { xp: 4000, gold: 1000 },
  },
  side_embers: {
    name: 'Embers for the Lantern', type: 'side', level: 2,
    giver: 'Mara, the Lanternkeeper',
    summary: 'Mara needs three Ember Blossoms to keep the Last Lantern burning while you are gone.',
    objectives: ['Gather 3 Ember Blossoms', 'Return to Mara'],
    reward: { xp: 220, gold: 60, item: 'greater_tonic', flask: 1 },
  },
  side_locket: {
    name: 'A Knight\'s Small Sin', type: 'side', level: 7,
    giver: 'Ser Kael',
    summary: 'Kael lost a tin locket somewhere in Cinder Keep. He will not say whose face is inside.',
    objectives: ['Search Cinder Keep for the locket', 'Return it to Ser Kael — or keep it'],
    reward: { xp: 400, gold: 100, item: 'oath_ring' },
  },
  side_grave: {
    name: 'The Grave Lantern', type: 'side', level: 6,
    giver: 'Father Corin',
    summary: 'Corin wants the Grave Lantern from the Ashen Wood. He says it will let him hear his congregation one last time.',
    objectives: ['Claim the Grave Lantern from its rare guardian', 'Bring it to Father Corin'],
    reward: { xp: 350, gold: 80, item: 'saint_tears' },
  },
  side_nyx: {
    name: 'A Blade for a Name', type: 'side', level: 5,
    giver: 'Nyx',
    summary: 'Nyx will trade a rare weapon for the antler of the Hollow Stag. She refuses to explain why she wants it.',
    objectives: ['Hunt the Hollow Stag', 'Bring its antler to Nyx'],
    reward: { xp: 300, gold: 120, item: 'widows_grin' },
  },
  side_scribe: {
    name: 'The Missing Page', type: 'side', level: 16,
    giver: 'The Scribe',
    summary: 'A page has been torn from the Scribe\'s book. It is somewhere in the drowned cathedral. So is the thing that tore it out.',
    objectives: ['Find the Page of the Unnamed', 'Return it to the Scribe'],
    reward: { xp: 900, gold: 250, item: 'third_eye_amulet' },
  },
  side_truths: {
    name: 'The Three World Truths', type: 'side', level: 20,
    giver: 'The Scribe',
    summary: 'Three obelisks on the second floor remember what the world was before Ignit dreamt it. Reading all three may change what is possible at the end.',
    objectives: ['Read the Truth of Salt', 'Read the Truth of Bone', 'Read the Truth of Names'],
    reward: { xp: 2000, gold: 600 },
  },
};

export const ACHIEVEMENTS = {
  first_blood:   { name: 'First Blood', desc: 'Kill your first creature.', icon: '🩸' },
  no_clean_hands:{ name: 'No Clean Hands', desc: 'Make a choice in Hollowmere that cannot be undone.', icon: '🕯' },
  stag_slayer:   { name: 'The Hollow Hunt', desc: 'Slay the Hollow Stag.', icon: '🦌' },
  keeper:        { name: 'Crownbreaker', desc: 'Defeat the Ashen Warden.', icon: '👑' },
  veiled:        { name: 'The Veiled Sun', desc: 'Claim the Moon Sigil.', icon: '☾' },
  kingmaker:     { name: 'Kingmaker', desc: 'Decide the Forgotten King\'s fate.', icon: '⚱' },
  first_descent: { name: 'First Descent', desc: 'Enter the Abyss for the first time.', icon: '🕳' },
  escapee:       { name: 'The Rite of Return', desc: 'Escape the first floor through the cathedral.', icon: '⛪' },
  two_lives:     { name: 'Embers Rekindled', desc: 'Have both Ember Lives restored by the cathedral.', icon: '🕯' },
  truthseeker:   { name: 'Truthseeker', desc: 'Read all three World Truths.', icon: '📜' },
  herald:        { name: 'The Polite Apocalypse', desc: 'Defeat the Herald of the Eye.', icon: '👁' },
  godslayer:     { name: 'Godslayer', desc: 'Defeat Ignit, the Eye of Calamity.', icon: '☠' },
  calamity:      { name: 'Calamity Breaker', desc: 'Defeat an Abyssal Calamity.', icon: '🌌' },
  collector:     { name: 'Relic Hunter', desc: 'Equip an item of Legendary or Mythic rarity.', icon: '💎' },
  level_20:      { name: 'The Long Pilgrimage', desc: 'Reach level 20.', icon: '⬆' },
  max_level:     { name: 'The Last Step', desc: 'Reach level 60. There is nothing left to become.', icon: '✹' },
  merciful:      { name: 'A Small Mercy', desc: 'Spare a named enemy.', icon: '🕊' },
  negotiator:    { name: 'Words Are Blades', desc: 'Pay your way past a monster instead of killing it.', icon: '🗣' },
  survivor:      { name: 'The Abyss Remembers', desc: 'Survive a fight with less than 10% health remaining.', icon: '🫀' },
  heretic:       { name: 'Heretic', desc: 'Refuse the Seeress\'s ritual.', icon: '✝' },
  ritualist:     { name: 'Third Eye Open', desc: 'Accept the Seeress\'s ritual.', icon: '👁' },
};

// ------------------------------------------------------------------
//  Dialogue is stored here as branching nodes. Effects are declarative
//  and executed by the game. Conditions are checked before display.
// ------------------------------------------------------------------
export const DIALOGUES = {
  intro: {
    speaker: 'Mara, the Lanternkeeper', portrait: 'mara', tone: 'narration',
    start: 'a',
    nodes: {
      a: {
        text: 'The sky died three winters ago. Not the sun — the sky itself, the thing behind it. People still look up. Hope is a stubborn animal.',
        choices: [
          { text: 'Who are you?', next: 'b' },
          { text: 'Why am I here?', next: 'c' },
          { text: 'Say nothing.', next: 'd' },
        ],
      },
      b: {
        text: 'I keep the Last Lantern. When it goes out, the Abyss will have nothing left to fear. And you, pilgrim, are carrying two embers. That makes you useful. Or doomed.',
        choices: [
          { text: 'Useful is better than doomed.', next: 'e', effect: { rel: { mara: 1 } } },
          { text: 'I am not a tool.', next: 'e', effect: { rel: { mara: -1 } } },
        ],
      },
      c: {
        text: 'Because the Abyss is eating the world from below. Three Sigils can open its throat. You will go down, and you will either close it or become part of it. I am sorry. I would go myself if I had any life left to spend.',
        choices: [
          { text: 'Then I will spend mine.', next: 'e', effect: { rel: { mara: 2 }, flag: 'vowed' } },
          { text: 'What happens if I refuse?', next: 'f' },
        ],
      },
      d: {
        text: 'Silence. Good. The last one who spoke in this shrine is still on the floor, technically. I will take that as a yes.',
        choices: [{ text: 'Continue.', next: 'e' }],
      },
      f: {
        text: 'Then the Lantern goes out, the sky finishes dying, and everything you have ever loved becomes a dream Ignit has while it sleeps. Refusing is also a choice. It just isn\'t a good one.',
        choices: [
          { text: 'Fine. I will go.', next: 'e' },
          { text: 'I need time.', next: 'e' },
        ],
      },
      e: {
        text: 'Take this. It is not much, but it is yours. Two Ember Lives. Spend them wisely — or the Abyss will spend them for you.',
        choices: [{
          text: 'Take the embers.',
          next: null,
          effect: { startQuest: 'main_1', give: ['ember_tonic', 'ember_tonic', 'ash_bread'], flag: 'intro_done', toast: 'TWO EMBER LIVES. Do not waste them.' },
        }],
      },
    },
  },

  mara_hub: {
    speaker: 'Mara, the Lanternkeeper', portrait: 'mara',
    start: 'root',
    nodes: {
      root: {
        text: 'The Lantern still burns. Barely. What do you need, pilgrim?',
        choices: [
          { text: 'Rest at the Lantern.', next: null, effect: { rest: true } },
          { text: 'What do you know of the Abyss?', next: 'abyss' },
          { text: 'About the Ember Blossoms...', next: 'embers', cond: { questActive: 'side_embers' } },
          { text: 'I have all three Sigils.', next: 'sigils', cond: { allSigils: true, notFlag: 'abyss_entered' } },
          { text: 'Tell me about the world.', next: 'lore' },
          { text: 'Leave.', next: null },
        ],
      },
      abyss: {
        text: 'The Abyss has two floors. The first is a drowned cathedral-city, full of things that used to be people. The second is where Ignit sleeps. No one has come back from the second floor. The first floor, at least, has a door. Find the Cathedral of the Unnamed. Light its three candles. Pay the altar\'s price.',
        choices: [{ text: 'What price?', next: 'price' }, { text: 'I understand.', next: 'root' }],
      },
      price: {
        text: 'A name. A memory. Something true. The cathedral does not care what it is, only that you mean it. If you die below, there is no price to pay. There is only the end.',
        choices: [{ text: 'Then I will not die.', next: 'root', effect: { rel: { mara: 1 } } }],
      },
      embers: {
        text: 'Three Ember Blossoms. They grow where something burned. The Ashen Wood is full of them, if you look near the old pyres.',
        choices: [{ text: 'I will find them.', next: 'root' }],
      },
      sigils: {
        text: 'Then the rift can be opened. But hear me: the first floor is a test. The second is a verdict. Do not descend until you have made peace with what you are.',
        choices: [
          { text: 'Open the rift.', next: null, effect: { openRift: true } },
          { text: 'Not yet.', next: 'root' },
        ],
      },
      lore: {
        text: 'Before the sky, there was a sea of eyes. One of them opened, and the world happened. The Ixian Gods are what the eye dreamed. Ignit is the last one still dreaming. Kill it and the dream ends. Perhaps everything ends. Perhaps only the nightmare does.',
        choices: [{ text: '...', next: 'root' }],
      },
    },
  },

  elowen: {
    speaker: 'Sister Elowen', portrait: 'elowen',
    start: 'root',
    nodes: {
      root: {
        text: 'You came through the wood. That means you saw the pyres. Good. I need someone with a strong stomach.',
        choices: [
          { text: 'What is happening here?', next: 'plague' },
          { text: 'You look exhausted.', next: 'kind', effect: { rel: { elowen: 1 } } },
          { text: 'I am looking for Father Corin.', next: 'corin' },
          { text: 'Leave.', next: null },
        ],
      },
      plague: {
        text: 'The plague house at the north end still breathes. Six children inside, maybe more. They are not children anymore. Corin wants to save them. I want to burn it. The village is watching to see which of us you agree with.',
        choices: [
          { text: 'Burn it. Mercy is sometimes fire.', next: 'burn', effect: { rel: { elowen: 2, corin: -2 } } },
          { text: 'I will go inside and save who I can.', next: 'save', effect: { rel: { elowen: -1, corin: 2 } } },
          { text: 'I need to think.', next: 'root' },
        ],
      },
      burn: {
        text: 'Good. Do it yourself. I will not pretend my hands are clean. The ward is at the north end. When the smoke rises, the village will have chosen its kind of mercy.',
        choices: [{ text: 'It will be done.', next: null, effect: { setFlag: 'el_choice_burn', quest: 'main_2', startFight: 'sister_of_ash' } }],
      },
      save: {
        text: 'Then take this. My last vial of saint\'s tears. Do not waste it on yourself. And when you come out — if you come out — I will not say I told you so.',
        choices: [{ text: 'Thank you.', next: null, effect: { setFlag: 'el_choice_save', quest: 'main_2', give: ['saint_tears'], startFight: 'plaguebearer' } }],
      },
      kind: {
        text: 'Exhausted is a luxury. The dead do not get tired. But thank you.',
        choices: [{ text: 'What is happening here?', next: 'plague' }, { text: 'Leave.', next: null }],
      },
      corin: {
        text: 'He is at the chapel, pretending to pray. He has been pretending for three days. Go easy on him. He is the only one here who still believes the sky might come back.',
        choices: [{ text: 'I will find him.', next: null, effect: { flag: 'met_elowen' } }],
      },
    },
  },

  corin: {
    speaker: 'Father Corin', portrait: 'corin',
    start: 'root',
    nodes: {
      root: {
        text: 'You have the smell of the wood on you. Ash and old rain. Tell me — did Elowen send you to burn my children?',
        choices: [
          { text: 'She did.', next: 'hard', effect: { rel: { corin: -1 } } },
          { text: 'No one sends me.', next: 'neutral' },
          { text: 'Tell me about the Grave Lantern.', next: 'lantern', cond: { notFlag: 'side_grave_done' } },
          { text: 'Leave.', next: null },
        ],
      },
      hard: {
        text: 'Of course. She has always been fond of clean solutions. Fire is very clean. It leaves nothing to bury.',
        choices: [{ text: 'What do you want me to do?', next: 'choice' }],
      },
      neutral: {
        text: 'Then perhaps there is hope for you. Hope is a small thing. It fits in a pocket. It is easy to lose.',
        choices: [{ text: 'What do you want me to do?', next: 'choice' }],
      },
      choice: {
        text: 'Go into the plague house. If there is anything left of those children, bring it out. If there is not — come back and tell me. I will believe you. I have to.',
        choices: [
          { text: 'I will go in.', next: null, effect: { rel: { corin: 2 }, flag: 'corin_asked', quest: 'main_2' } },
          { text: 'I will burn it.', next: null, effect: { rel: { corin: -3 }, flag: 'corin_burn' } },
        ],
      },
      lantern: {
        text: 'There is a Grave Lantern in the Ashen Wood. A rare thing, carried by a dead light. Bring it to me and I will hear my congregation one last time. Then I will stop pretending to pray.',
        choices: [{ text: 'I will find it.', next: null, effect: { startQuest: 'side_grave' } }, { text: 'Later.', next: 'root' }],
      },
    },
  },

  nyx: {
    speaker: 'Nyx', portrait: 'nyx',
    start: 'root',
    nodes: {
      root: {
        text: 'You look like someone who has not decided what they are willing to lose yet. I sell things that help with that. And I buy things that shouldn\'t be sold.',
        choices: [
          { text: 'Show me your wares.', next: null, effect: { shop: true } },
          { text: 'Who are you?', next: 'who' },
          { text: 'About the Hollow Stag...', next: 'stag', cond: { questActive: 'side_nyx' } },
          { text: 'Leave.', next: null },
        ],
      },
      who: {
        text: 'A woman who has been to the first floor of the Abyss and come back. I left something down there. I am not going to tell you what. I am going to sell you the means to find it for me.',
        choices: [
          { text: 'What did you leave?', next: 'left', effect: { rel: { nyx: 1 } } },
          { text: 'I do not work for free.', next: 'left' },
        ],
      },
      left: {
        text: 'A name. Mine. If you find it in the cathedral, bring it back and I will owe you a debt that might save your life. Now — buy something, or stop wasting my time.',
        choices: [{ text: 'Show me your wares.', next: null, effect: { shop: true } }],
      },
      stag: {
        text: 'The Hollow Stag. Big antlers. Sad eyes. Kill it and bring me one antler. I will give you a blade that has never missed a heart. Do not ask why I want it.',
        choices: [{ text: 'Consider it done.', next: null }, { text: 'Why?', next: 'why' }],
      },
      why: {
        text: 'Because the antler still knows the way back to the place I came from. That is all you get.',
        choices: [{ text: 'Fine.', next: null }],
      },
    },
  },

  kael: {
    speaker: 'Ser Kael', portrait: 'kael',
    start: 'root',
    nodes: {
      root: {
        text: 'Another pilgrim. The Warden has killed eleven of you. I have counted. I am very tired of counting.',
        choices: [
          { text: 'Who is the Warden?', next: 'warden' },
          { text: 'Help me kill him.', next: 'help' },
          { text: 'About the locket...', next: 'locket', cond: { hasItem: 'sister_locket', notFlag: 'side_locket_done' } },
          { text: 'Leave.', next: null },
        ],
      },
      warden: {
        text: 'The last knight of Cinder Keep. He burned his own name in the gate fire to keep the Abyss shut. It worked. It also made him into the thing that guards the key. I served under him. I am not sure I stopped.',
        choices: [{ text: 'Did he choose it?', next: 'chose' }],
      },
      chose: {
        text: 'He chose it every day. That is the worst part. He is not a monster. He is a man who kept a promise long after the promise stopped making sense. If you kill him, do it cleanly.',
        choices: [{ text: 'I will.', next: 'root', effect: { rel: { kael: 1 } } }],
      },
      help: {
        text: 'I can open the gate to his hall. I will not fight beside you — not yet. But if you live, come back. We will talk about what comes next.',
        choices: [{ text: 'Open the gate.', next: null, effect: { flag: 'warden_gate_open', quest: 'main_3' } }],
      },
      locket: {
        text: 'You found it. Give it here. ...No. Keep it. There is nothing in it but a girl who thought I was brave. I would rather you carry her than I.',
        choices: [
          { text: 'I will keep her safe.', next: null, effect: { rel: { kael: 2 }, setFlag: 'locket_kept', questComplete: 'side_locket' } },
          { text: 'You should have it.', next: null, effect: { rel: { kael: 1 }, setFlag: 'locket_returned', questComplete: 'side_locket' } },
        ],
      },
    },
  },

  elyra: {
    speaker: 'Seeress Elyra', portrait: 'elyra',
    start: 'root',
    nodes: {
      root: {
        text: 'You carry a Sigil\'s shape in your future. I can see it behind your eyes, blooming like a bruise. The Moon Sigil is below, but the way is guarded by a bride who was stood up by the sun.',
        choices: [
          { text: 'Tell me about the ritual.', next: 'ritual' },
          { text: 'What is below the temple?', next: 'below' },
          { text: 'I do not trust seers.', next: 'distrust', effect: { rel: { elyra: -1 } } },
          { text: 'Leave.', next: null },
        ],
      },
      ritual: {
        text: 'I can open your third eye. You will see the weak points in things, the seams where the world is stitched. It will cost you something you cannot name until it is gone. Most people choose luck. It is the cheapest thing to lose.',
        choices: [
          { text: 'Open my eye.', next: 'accept', effect: { flag: 'ritual_accepted', rel: { elyra: 2 }, insight: 2 } },
          { text: 'No. I need all of myself.', next: 'refuse', effect: { flag: 'ritual_refused', rel: { elyra: -1 } } },
        ],
      },
      accept: {
        text: 'Then hold still. This will not hurt. That is not a comfort. ...There. You will not thank me. You will not even know what I took. But the Bride will recognize you now. She may even let you pass.',
        choices: [{ text: 'What did you take?', next: 'took' }],
      },
      took: {
        text: 'The memory of your first wound. The one that taught you to flinch. You will be braver now. You will also be a little less careful. Go.',
        choices: [{ text: '...', next: null, effect: { openBride: true } }],
      },
      refuse: {
        text: 'Then the Bride will have her wedding. Kill her, if you can. She has been waiting a very long time for someone to object.',
        choices: [{ text: 'I will.', next: null, effect: { flag: 'bride_fight', rel: { elyra: -1 } } }],
      },
      below: {
        text: 'A drowned garden. A bride with no groom. A sun that never rose. The Moon Sigil is in her chest. I would take it for you, but I am not entirely here.',
        choices: [{ text: 'What do you mean?', next: 'not_here' }],
      },
      not_here: {
        text: 'I died eleven years ago. You are speaking to a very good habit.',
        choices: [{ text: '...', next: 'root' }],
      },
      distrust: {
        text: 'Good. Trust is a door. I am trying to teach you to keep yours closed.',
        choices: [{ text: 'Then help me anyway.', next: 'ritual' }],
      },
    },
  },

  king: {
    speaker: 'The Forgotten King', portrait: 'king',
    start: 'root',
    nodes: {
      root: {
        text: 'Another one. Kneel or do not. The throne does not care. It has been a very long time since anyone was foolish enough to visit.',
        choices: [
          { text: 'I need the Sun Sigil.', next: 'sigil' },
          { text: 'What happened to your kingdom?', next: 'kingdom' },
          { text: 'You are dead.', next: 'dead' },
          { text: 'Leave.', next: null },
        ],
      },
      sigil: {
        text: 'It is in my crown. Everything I was is in my crown. Take it and I am nothing. Leave it and the Abyss eats the world. I have had a long time to think about this. I am still thinking.',
        choices: [
          { text: 'Give it to me. I will end Ignit.', next: 'give' },
          { text: 'I will free you from the throne.', next: 'free' },
          { text: 'I will take it from your corpse.', next: 'fight' },
        ],
      },
      give: {
        text: 'A promise. How novel. I had forgotten the shape of one. Take the crown. But know this — the Abyss is not a place. It is a mouth. You are not going down into it. You are going down into what it is eating.',
        choices: [{ text: 'Then I will make it choke.', next: null, effect: { setFlag: 'king_bargain', give: ['sun_sigil'], rel: { king: 1 }, questComplete: 'main_5' } }],
      },
      free: {
        text: 'You would break the throne? Then I will walk again. I do not know what I will be. The last time I was free, I was a worse man than this. But I will give you the Sigil, and I will remember your name.',
        choices: [{ text: 'Walk, then.', next: null, effect: { setFlag: 'king_freed', give: ['sun_sigil'], rel: { king: 3 }, questComplete: 'main_5', achievement: 'kingmaker' } }],
      },
      fight: {
        text: 'Yes. That is the honest answer. Come, then. Let us see if the crown still remembers how to bite.',
        choices: [{ text: 'Draw your blade.', next: null, effect: { setFlag: 'king_fight', startFight: 'forgotten_king' } }],
      },
      kingdom: {
        text: 'It was called Veyra. We built it on the bones of something that was already dead. We thought that was architecture. It was a meal. My kingdom was a table setting.',
        choices: [{ text: 'And Ignit?', next: 'ignit' }],
      },
      ignit: {
        text: 'Ignit is the eye that dreamed us. It does not hate us. It is not even cruel. It is simply looking at us, and its attention is a furnace. The only mercy it knows is to close.',
        choices: [{ text: 'Then I will close it.', next: 'root' }],
      },
      dead: {
        text: 'Yes. But I am also still here. The two are not as exclusive as you might hope.',
        choices: [{ text: '...', next: 'root' }],
      },
    },
  },

  scribe: {
    speaker: 'The Scribe', portrait: 'scribe',
    start: 'root',
    nodes: {
      root: {
        text: 'You are not dead. How embarrassing for the Abyss. Sit. Do not sit. I am writing either way.',
        choices: [
          { text: 'Who are you?', next: 'who' },
          { text: 'How do I escape the first floor?', next: 'escape' },
          { text: 'What is on the second floor?', next: 'second' },
          { text: 'About the missing page...', next: 'page', cond: { questActive: 'side_scribe' } },
          { text: 'Leave.', next: null },
        ],
      },
      who: {
        text: 'A scribe. I record the names of everything the Abyss eats. It is a long list. Yours is not on it yet. I find that interesting.',
        choices: [
          { text: 'Will you help me?', next: 'help', effect: { rel: { scribe: 1 } } },
          { text: 'Can it be killed?', next: 'kill' },
        ],
      },
      help: {
        text: 'Help is a strong word. I will tell you what I know. The cathedral has three candles. The altar wants a name. If you have nothing to give, give it mine. It is not the name I was born with. It is the only one I have left.',
        choices: [{ text: 'Why would you do that?', next: 'why' }],
      },
      why: {
        text: 'Because I have been writing the same sentence for four hundred years, and I would like to finish it. Do not make this sentimental. It is mostly professional curiosity.',
        choices: [{ text: 'I will remember you.', next: 'root', effect: { rel: { scribe: 2 }, flag: 'scribe_offer' } }],
      },
      escape: {
        text: 'Light the three Penitent Candles. One in the eastern chapel, one beneath the bell, one in the flooded reliquary. Then the altar will wake. It will ask for something true. Choose carefully. The cathedral remembers what you give it.',
        choices: [{ text: 'What does it want?', next: 'price' }],
      },
      price: {
        text: 'A name. A memory. A lie that you believe. Anything that costs you. That is the trick of it — the price is not measured in gold.',
        choices: [{ text: 'I understand.', next: 'root', effect: { flag: 'cathedral_hint' } }],
      },
      second: {
        text: 'The eye of the world. No door back. Three truths, three lies, one god. If you go down there, do not expect to return. No one has. I have written the endings of better people than you.',
        choices: [{ text: 'Then write a new one.', next: 'root', effect: { rel: { scribe: 1 } } }],
      },
      kill: {
        text: 'Anything can be killed. That is the only thing the world is truly equal about. Whether it stays dead is another matter.',
        choices: [{ text: '...', next: 'root' }],
      },
      page: {
        text: 'My page. You found it. Give it here. ...No. Read it first. I want to watch your face.',
        choices: [
          { text: 'Read the page.', next: 'read', effect: { flag: 'scribe_page_read', questComplete: 'side_scribe' } },
          { text: 'Keep it.', next: null, effect: { rel: { scribe: -2 }, setFlag: 'scribe_page_kept' } },
        ],
      },
      read: {
        text: 'The page is blank. Then, slowly, a name appears: yours. Beneath it, the words "did not survive the second floor". The Scribe is smiling. "That is not a prophecy," he says. "It is a first draft."',
        choices: [{ text: '...', next: null }],
      },
    },
  },

  altar: {
    speaker: 'The Altar of the Unnamed', portrait: 'altar',
    start: 'root',
    nodes: {
      root: {
        text: 'Three candles burn. The cathedral exhales. A voice comes from everywhere and nowhere: A NAME. A MEMORY. A TRUTH. GIVE.',
        choices: [
          { text: 'Give your true name.', next: 'name', cond: { notFlag: 'altar_name' } },
          { text: 'Give the memory of someone you love.', next: 'memory' },
          { text: 'Give the Scribe\'s name.', next: 'scribe', cond: { flag: 'scribe_offer' } },
          { text: 'Refuse.', next: null },
        ],
      },
      name: {
        text: 'You speak your name into the dark. Something writes it down. You feel lighter. Not in a good way. The cathedral doors open, and the surface light pours in.',
        choices: [{ text: 'Return to the surface.', next: null, effect: { cathedralEscape: 'name' } }],
      },
      memory: {
        text: 'You offer the memory of a face. You cannot remember whose. The cathedral takes it gently, the way a thief takes a ring from a sleeping hand. The doors open.',
        choices: [{ text: 'Return to the surface.', next: null, effect: { cathedralEscape: 'memory' } }],
      },
      scribe: {
        text: 'You speak the Scribe\'s name. Far below, a pen stops. The cathedral doors open. You do not know what you have done. You will.',
        choices: [{ text: 'Return to the surface.', next: null, effect: { cathedralEscape: 'scribe', rel: { scribe: -5 }, setFlag: 'scribe_sacrificed' } }],
      },
    },
  },

  ignit: {
    speaker: 'Ignit, the Eye of Calamity', portrait: 'ignit', tone: 'god',
    start: 'root',
    nodes: {
      root: {
        text: 'YOU ARE SMALL. I HAVE SEEN EVERY VERSION OF YOU. IN MOST OF THEM, YOU KNEEL. IN THE REST, YOU ARE DELICIOUS.',
        choices: [
          { text: 'What are you?', next: 'what' },
          { text: 'I have come to end you.', next: 'end' },
          { text: 'What do you want?', next: 'want' },
          { text: 'Offer yourself to the Eye.', next: 'kneel', cond: { notFlag: 'truths_all' } },
        ],
      },
      what: {
        text: 'I AM THE FIRST DREAM. I AM THE EYE THAT OPENED SO THE DARK WOULD HAVE SOMETHING TO LOOK AT. YOUR WORLD IS AN AFTERIMAGE. YOU ARE A BEAUTIFUL LITTLE SQUINT.',
        choices: [{ text: 'Then I am also a knife.', next: 'root' }],
      },
      end: {
        text: 'NO. YOU HAVE COME TO BE ENDED. THAT IS DIFFERENT. I HAVE BEEN ALONE FOR SO LONG THAT I HAVE STARTED TO MISTAKE HUNGER FOR COMPANY. SHOW ME WHAT YOU ARE.',
        choices: [{ text: 'Begin the fight.', next: null, effect: { startIgnit: true } }],
      },
      want: {
        text: 'TO CLOSE. TO BE FINISHED. TO STOP SEEING. BUT NOT BY YOU. NOT YET. FIRST, SHOW ME THAT YOU ARE WORTH THE EFFORT OF NOTICING.',
        choices: [{ text: 'Begin the fight.', next: null, effect: { startIgnit: true } }, { text: 'Wait.', next: 'root' }],
      },
      kneel: {
        text: 'YES. SMALL AND TIRED AND READY. TAKE MY HAND. BECOME THE NEXT EYE. YOU WILL NEVER BE ALONE AGAIN. YOU WILL NEVER BE YOURSELF AGAIN. IT IS A GOOD TRADE.',
        choices: [
          { text: 'Take the Eye.', next: null, effect: { ending: 'usurp' } },
          { text: 'No. I will fight.', next: 'end', effect: { flag: 'refused_ignit' } },
        ],
      },
    },
  },

  ending: {
    speaker: 'The End of Abyss', portrait: 'none',
    start: 'root',
    nodes: {
      root: {
        text: 'The Eye closes. For the first time in the history of the world, there is a silence that does not belong to anything.',
        choices: [{ text: '...', next: null }],
      },
    },
  },
};

export const STORY_ENDING = {
  dawn: {
    title: 'DAWN WITHOUT EYES',
    subtitle: 'Ending I — The World, Unwatched',
    text: [
      'You drive the last blade into the Eye. It does not scream. It simply stops looking.',
      'Above you, the sky peels open like a wound finally allowed to heal. Light pours through — not a sun, not a god, just the ordinary, terrible brightness of a world that no longer has an audience.',
      'The Abyss folds in on itself. You climb out with no lives left, no sigils, no name that anyone remembers. The trees are green. That is enough.',
      'Somewhere in Hollowmere, a bell rings once. No one knows why. No one needs to.',
    ],
    color: '#e8c987',
  },
  seal: {
    title: 'THE SEALED VIGIL',
    subtitle: 'Ending II — The Door That Was a Person',
    text: [
      'The three Sigils burn in your hand. You press them into the Eye and speak the old word — the one the cathedral taught you, the one that tastes like iron.',
      'Ignit closes. Not dead. Sealed. The world can breathe again, but it will always be holding its breath.',
      'You stay at the threshold, one hand on the eye, one life left, keeping watch. Mara said every life matters. Yours matters most of all because you will never spend it.',
      'Years pass. Pilgrims come. You turn them back. You are the door now. You are very tired. You are still here.',
    ],
    color: '#9dc1e8',
  },
  usurp: {
    title: 'THE NEW GOD',
    subtitle: 'Ending III — The Eye That Was a Person',
    text: [
      'You take the Eye. It is warm. It is heavier than a world and lighter than a name.',
      'The Abyss kneels. The surface kneels. Everything that has ever hurt you becomes a small, distant shape you can choose not to see.',
      'For a while, you are merciful. For a while, you are just. Then the centuries fold over one another, and mercy becomes a memory, and memory becomes a dream, and the dream begins to hunger.',
      'Somewhere far below, a new pilgrim opens their eyes. You watch them. You cannot help it. You have such beautiful teeth.',
    ],
    color: '#ec4f9a',
  },
  unmade: {
    title: 'THE UNMADE DAWN',
    subtitle: 'Ending IV — The Dream Chooses to Wake',
    text: [
      'You speak the three Truths aloud. Salt. Bone. Names. The world shivers like a page about to turn.',
      'Ignit does not die. It is not killed. It is understood. The Eye was never a god — it was the first lonely thing, dreaming company into being. You offer it something better than worship.',
      'You offer it an ending. It takes your hand.',
      'The world unravels gently, thread by thread, and something new begins in the space where it was. The sky is not a lid. The dead are not food. The Abyss is only a word.',
      'In the last second before everything changes, you hear a thousand voices say your name. None of them are afraid.',
    ],
    color: '#e8dca0',
  },
  hollow: {
    title: 'THE HOLLOW END',
    subtitle: 'Ending V — Nothing Was Left',
    text: [
      'You win. The Eye closes. The Sigils shatter. The world is saved.',
      'But you have spent everything: every memory, every name, every face. The surface is bright and kind and completely unfamiliar.',
      'You walk through Hollowmere. A woman with tired eyes calls you by a name. You do not answer.',
      'You are alive. That is the horror. You are alive, and there is no one left inside you to notice.',
    ],
    color: '#9d9588',
  },
};
