// dialogue.js — every line in Pantai Senja, and Pak Tua's memory.
// Pak Tua remembers what you gave him and what you asked: his lines change
// with the flags, so talking to him twice is never the same conversation.

const LINES = {
  intro: ['Budi', 'The sun is going down. The boats come home at nightfall — and the old lighthouse is dark.'],
  pakTuaFirst: ['Pak Tua', 'Budi! The lamp-keeper is sick, and the lighthouse is dark. If the boats cannot see the light, they cannot find the bay.'],
  pakTuaShell: ['Pak Tua', 'Take my lucky shell, boy. The fish seller at the stall collects shiny shells — she will trade you lamp oil for it.'],
  pakTuaAfterShell: ['Pak Tua', 'You still have my lucky shell? The fish seller is waiting at her stall. Oil, boy — the lamp needs oil.'],
  pakTuaAfterOil: ['Pak Tua', 'Oil! Good, good. Now climb the lighthouse with your rope and light the lamp before nightfall. I will watch the bay from here.'],
  pakTuaAfterWin: ['Pak Tua', 'Look at that beam, Budi! Every boat is coming home because of you. Your father will be proud tonight.'],
  stallNoShell: ['Fish seller', 'Fresh fish! Oil? Aye, I have lamp oil — but I only trade it for something shiny. Bring me a shiny shell.'],
  stallTrade: ['Fish seller', 'Oh, a lucky shell! A fair trade, boy. Here — a full jar of lamp oil. Fill that lamp and light it!'],
  stallAfterOil: ['Fish seller', 'The oil is yours now, Budi. Do not spill a drop — the boats are counting on that light.'],
  boatFirst: ['Budi', "Father's boat, waiting on the sand. He sailed out before dawn. If the lighthouse stays dark, he will not find his way home."],
  boatClue: ['Budi', 'Something glints under the nets... a shiny shell! No — wait. Pak Tua said his lucky shell is the one the seller wants. I should ask him.'],
  boatAfterOil: ['Budi', 'The boats are out there on the horizon, waiting for the light. I must hurry to the lighthouse.'],
  lighthouseEmpty: ['Budi', 'The lighthouse door is locked with rust... no — it opens. But the lamp upstairs is empty. I need oil first.'],
  lighthouseFull: ['Budi', 'I tie my rope to the rail and climb, hand over hand, up the winding stair. The lamp room smells of old oil and sea wind.'],
  ropeCoil: ['Budi', 'My rope, coiled neat by the wall. It held my weight all the way up — a good rope never lets you down.'],
  lampEmpty: ['Budi', 'The great lamp is cold and empty. Without oil it cannot burn, and without fire the boats are lost.'],
  lampFull: ['Budi', 'The great lamp, full of oil at last. One spark from the flint and it will burn bright over the whole bay.'],
  lampLight: ['Budi', 'I pour in the oil, strike the flint... and the great lamp catches! Light floods the room and spills out over the bay!'],
  lampLit: ['Budi', 'The lamp burns bright and steady. Its beam sweeps the dark water, calling every boat home.'],
  windowDark: ['Budi', 'Through the round window the bay is dark. Tiny lights bob far out at sea — the boats, waiting for a sign.'],
  windowLit: ['Budi', 'There! One by one the boats turn toward the light, sails full, lanterns swinging. They are coming home!'],
  win: ['Budi', 'The boats are home! The lighthouse shines, the bay is safe, and Father waves from the dock.'],
  useRopeOnDoor: ['Budi', 'I loop my rope around the door handle and pull — the old door groans open. Up we go!'],
  useLampOnLamp: ['Budi', 'I hold my brass lamp close to the great lamp... no, the great lamp needs its own oil first.'],
  needOilFirst: ['Budi', 'The lamp upstairs is still empty. Oil first — the fish seller trades it for a shiny shell.'],
  walkOnly: ['Budi', 'I walk the warm sand, past the huts and the palms, toward the sound of the sea.'],
};

function pakTuaLine(state) {
  const f = state.flags;
  if (f.lampLit) return LINES.pakTuaAfterWin;
  if (f.oilTraded) return LINES.pakTuaAfterOil;
  if (f.hasShell) return LINES.pakTuaAfterShell;
  return LINES.pakTuaFirst;
}
