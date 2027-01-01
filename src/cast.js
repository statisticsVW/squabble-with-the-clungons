// The cast, the menu and every line of dialogue. facts: [footnote, pie chart, witness, glossary], two of each.
const ROWS = ['Polite', 'Pedantic', 'Poetic', 'Petty'];
const COLS = ['Footnote', 'Pie chart', 'Witness', 'Glossary'];
const OPENERS = [
  ['With the greatest respect:', 'Do forgive me.', 'If I may:'],
  ['Strictly speaking:', 'For the record:', 'Point of order.'],
  ['O, hear me:', 'Softly, like dusk:', 'As the moon well knows:'],
  ['Wow. Okay.', 'Since you need it spelled out:', 'Cute.']
];
const MENU = [
  { name: 'Amuse-bouche', who: ['mumblin'] },
  { name: 'Soup or salad', who: ['ladle', 'crouton'] },
  { name: 'The main', who: ['wheel'] },
  { name: 'Cheese or pudding', who: ['committee', 'count'] },
  { name: 'The bill', who: ['auntie'] }
];
const CAST = {
  mumblin: {
    name: 'Mumblin', dish: 'One olive', sore: 3, habit: 'none', block: 0, fog: 11,
    tell: 'A junior clungon. Plays more or less anywhere.',
    claim: 'An olive is a shy egg. Please don’t look it up.',
    facts: [['Olives are drupes, like cherries and peaches.', 'People have been farming olives for thousands of years.'],
      ['An olive has one stone. An egg has zero.', 'Shells on this plate: none. Yolks: also none.'],
      ['I have stood under an olive tree. There were no hens in it.', 'A hen has seen the olive and denies everything.'],
      ['The word “oil” traces back to the Greek for olive.', '“Drupe” is in the dictionary. “Shy egg” isn’t.']],
    back: ['It’s just not ready to hatch.', 'That’s what a shy egg would want you to think.', 'I sat on one for a week. We bonded.', 'Who told you? Was it the egg?', 'Mm. No. Small, round, quiet. Egg.'],
    wins: 'The egg and I are very happy.', loses: 'Fine. But I’m still sitting on it.'
  },
  ladle: {
    name: 'Dame Ladle', dish: 'The soup', sore: 1, habit: 'fruit', block: .3, fog: 4,
    tell: 'Goes straight for the fruit.',
    claim: 'Soup is weather that came indoors. And no numbers, they give me hives.',
    facts: [['The word “restaurant” first meant a restorative broth.', 'Cooking pots go back about twenty thousand years.'],
      ['Chance of rain tonight: some. Chance of minestrone falling: zero.', 'Spoons issued for the last thunderstorm: none.'],
      ['The waiter brought it on a tray. Nobody has ever trayed a fog.', 'My umbrella sat through lunch and noticed nothing.'],
      ['“Soup” is a cousin of “sop”, the bread you dunk in it.', '“Forecast” has never once meant “starter”.']],
    back: ['Then why does it steam? Clouds, darling.', 'I once had a bisque with a cold front.', 'Gazpacho is simply winter, explained badly.', 'My hat is a tureen. I think I’d know.', 'I felt a drop. That was a crouton of hail.'],
    wins: 'Brighter later, with a chance of bread.', loses: 'The outlook is poor. I’ll take my hat and go.'
  },
  crouton: {
    name: 'Sir Crouton', dish: 'The salad', sore: 2, habit: 'cling', block: .35, fog: 4,
    tell: 'Clings to your facts. Plays right beside them.',
    claim: 'A salad is a hedge that lost a fight. I was there. Nobody else saw.',
    facts: [['The Caesar salad is named for a restaurateur in Tijuana, not an emperor.', 'Some hedges are centuries old. Lettuce rarely sees Thursday.'],
      ['Iceberg lettuce is about 96 percent water. Hedges are mostly hedge.', 'Hedges in this bowl: zero. I counted twice.'],
      ['I’ve met a hedge. It had a wren in it and no dressing.', 'The gardener looked in the bowl and said, “That’s a radish.”'],
      ['“Salad” comes from the Latin for salt.', '“Crouton” comes from the French for crust. You are, technically, toast.']],
    back: ['You should have seen the hedge.', 'This radish has a scar. Ask it.', 'I was knighted for this. By a shrub.', 'Dressing is what you put on a wound.', 'Tongs, sir, are a weapon.'],
    wins: 'Another victory for the hedge wars.', loses: 'I am a small square man and I am leaving.'
  },
  wheel: {
    name: 'The Wheelwright', dish: 'The main', sore: 0, habit: 'wheel', block: .45, fog: 3,
    tell: 'Reinvents the wheel: after exchanges 3 and 5, the outer ring turns one square clockwise.',
    claim: 'I invented the wheel. Last Tuesday. It’s square. Let’s not dig up the past.',
    facts: [['Potters were spinning wheels more than five thousand years ago.', 'A wooden wheel found in Slovenia is over five thousand years old.'],
      ['Corners on a wheel: zero. Corners on yours: four.', 'Divide a wheel’s rim by its width and you get pi. Yours gives four.'],
      ['I came here by forklift. I know a wheel when I ride one.', 'I have been dropped by professionals, and they all had wheels.'],
      ['“Reinvent” already has “invent” in it. You’re late twice.', '“Cycle” comes from the Greek for wheel. The Greeks were before Tuesday.']],
    back: ['Mine doesn’t roll away. That’s a feature.', 'Round is just square with no ambition.', 'I’m now working on the second corner of fire.', 'Each corner is a place to rest.', 'Let’s take this offline and give it a spin.'],
    wins: 'Tomorrow I unveil the stairs. They’re flat.', loses: 'Back to the drawing board. Which I also invented.'
  },
  committee: {
    name: 'The Committee', dish: 'The cheese', sore: 3, habit: 'double', block: .1, fog: 7,
    tell: 'Forms a subcommittee: plays twice on exchange 4.',
    claim: 'Cheese is milk that took a vote. We have yet to agree what any words mean.',
    facts: [['Cheese residue turns up in pottery around seven thousand years old.', 'It takes rennet or acid. Nobody has to second the motion.'],
      ['Milk is about 87 percent water. That isn’t a quorum.', 'A kilo of hard cheese takes roughly ten liters of milk and zero meetings.'],
      ['I was stacked beside a Gouda for a month. It never voted.', 'The cow was in the building and was not consulted.'],
      ['“Cheese” comes from the Latin “caseus”. It was not carried unanimously.', '“Committee” has two m’s, two t’s, two e’s and no conclusion.']],
    back: ['We’ll take that as a comment, not a question.', 'All in favor? Two to one. The coat abstains.', 'Could we table that? We are at a table.', 'The brie has been promoted.', 'Let’s circle back to circling back.'],
    wins: 'Carried. Minutes to follow. Hours, possibly.', loses: 'We’d like it noted that we didn’t note it.'
  },
  count: {
    name: 'Count Erfact', dish: 'The pudding', sore: 1, habit: 'flip', block: .35, fog: 5,
    tell: 'Preys on lonely facts: on exchange 4 he turns one that has no fact beside it.',
    claim: 'Pudding is the past tense of pie. Keep your charts away from it.',
    facts: [['Early puddings were often savory, and boiled in a casing like a sausage.', 'Black pudding is a sausage, and it’s still very much in the present.'],
      ['This is a pie chart. Note that it has not become a pudding.', 'Pies on the table: zero. Puddings: one. Tenses: none.'],
      ['I’ve carried both across a parking lot. Only one of them wobbles.', 'The pastry chef heard that and had to sit down.'],
      ['“Pudding” is a noun. It has never had a yesterday.', 'The past tense of pie is “gone”.']],
    back: ['I pie, I pudding, I have pudden.', 'I vant to suck your point.', 'In my castle, custard is a verb.', 'Time flies. Bats also fly. Therefore, dessert.', 'I have been wrong for six hundred years. Experience!'],
    wins: 'You have been thoroughly pudden.', loses: 'I shall turn into a bat and sulk.'
  },
  auntie: {
    name: 'Auntie Thesis', dish: 'The bill', sore: 2, habit: 'mirror', block: 1, fog: .6,
    tell: 'The opposite of everything: likes to take the square directly opposite yours.',
    claim: 'Whatever you’re about to say, the opposite. And I simply adore a witness.',
    facts: [['An antithesis needs a thesis first. So I was right before you got here.', 'A bill is a list of things that happened. We call those facts.'],
      ['Two and two make four. Take all the time you need.', 'Share of this table that is a table: all of it.'],
      ['The waiter saw everything, and writes things down for a living.', 'Mumblin is under the table, and Mumblin agrees with me.'],
      ['“Fact” comes from the Latin for a thing done. This is done.', '“Clungon” isn’t in the dictionary. I checked, out of kindness.']],
    back: ['No. And also, yes, which is a no.', 'I disagree with what I’m about to say.', 'Up is down, dear. Mind the ceiling.', 'I’ve never contradicted anyone, and I’ll do it again.', 'You’re entirely right, which is where you went wrong.'],
    wins: 'You lost, dear. Which, naturally, means you won. But it doesn’t.', loses: 'I agree with you. Oh, that was horrible.'
  }
};
// Pallets get upcycled. How far depends on how many squabbles you win.
const RANKS = [
  ['Kindling', 'The clungons took every course. Outside, someone is looking for firewood.'],
  ['Doorstop', 'One squabble won. You can hold a door, and a grudge.'],
  ['Coffee Table', 'Two squabbles won. People will put their feet on you, but with respect.'],
  ['Sideboard', 'Three squabbles won. The facts held, and so did your drawers.'],
  ['Grand Piano', 'Four squabbles won. Nobody knows how a pallet became a piano. They applaud anyway.'],
  ['Pallet of Utmost Magnimity', 'All five won. The clungons have conceded everything, including the olive.']
];
const TONES = ['Gracious', 'Insufferable', 'Lyrical', 'Petty'];
