import type { HardDungeonEntry, WalkthroughStop } from '../types/guide';

export interface MiasmaStreamRow {
  connection: string;
  year1: string;
  year2: string;
  year3: string;
  year4: string;
  note: string;
}

export const MIASMA_STREAM_ROTATION: MiasmaStreamRow[] = [
  {
    connection: 'Tipa Peninsula ↔ Iron Mine Downs',
    year1: 'Water',
    year2: 'Fire',
    year3: 'Wind',
    year4: 'Earth',
    note: 'Repeats every 4 years; Unknown Element crosses any stream.',
  },
  {
    connection: 'Iron Mine Downs ↔ Vale of Alfitaria',
    year1: 'Earth',
    year2: 'Water',
    year3: 'Fire',
    year4: 'Wind',
    note: 'Repeats every 4 years.',
  },
  {
    connection: 'Vale of Alfitaria ↔ Veo Lu',
    year1: 'Wind',
    year2: 'Earth',
    year3: 'Water',
    year4: 'Fire',
    note: 'Repeats every 4 years.',
  },
  {
    connection: 'Fields of Fum ↔ Rebena Plains',
    year1: 'Fire',
    year2: 'Wind',
    year3: 'Earth',
    year4: 'Water',
    note: 'Repeats every 4 years.',
  },
  {
    connection: 'Rebena Plains ↔ The Abyss',
    year1: 'Unknown',
    year2: 'Unknown',
    year3: 'Unknown',
    year4: 'Unknown',
    note: 'Permanent Unknown (Mystery) Element barrier unlocked Year 5+ in Lynari Desert.',
  },
];

export const CHALICE_FOUNTAINS: { element: string; dungeons: string }[] = [
  { element: 'Water', dungeons: 'River Belle Path · Mushroom Forest · Moschet Manor' },
  { element: 'Wind', dungeons: 'River Belle Path · Tida · Selepation Cave' },
  { element: 'Fire', dungeons: 'Mine of Cathuriges · Goblin Wall · Moschet Manor' },
  { element: 'Earth', dungeons: 'Goblin Wall · Tida · Lynari Desert' },
  { element: 'Unknown (?)', dungeons: 'Lynari Desert only (5-spell sequence; crosses every stream)' },
];

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    id: 'wt-01-river-belle',
    order: 1,
    yearId: 'year1',
    yearLabel: 'Year 1',
    title: 'River Belle Path',
    regionAndStream: 'Tipa Peninsula',
    hotspots: 'Water · Wind',
    cutoffWarning:
      'Before your first trip, make four Tipa characters: one Alchemist, one Blacksmith, one Tailor, and one Merchant. You cannot change a character’s tribe or family trade once you create them. Switch to each of the four characters and speak to their own father before the end of Year 1.',
    editionDelta: {
      remastered:
        'Your map shows nearby chests and monsters on screen. For Novice Caravan, finish Stiltzkin’s tutorial on the road. If you want to share scrolls, materials, food, or Gil between your characters, talk to Storage Mog just past Tipa’s entrance bridge.',
      gcn2003:
        'In co-op, map, monster, and chest information is split across the Game Boy Advance screens. You need at least two Game Boy Advance systems and Link Cables to move items between your eight Tipa characters.',
    },
    summary:
      'The Crystal Chalice keeps the poisonous miasma out of the circle around it. Carry it with you and collect Myrrh from trees after boss fights: three drops fill it and bring your caravan back to Tipa for the new year.',
    steps: [
      'Tipa family trades decide what your father can offer you. The Alchemist gives you scrolls (recipes for gear), the Blacksmith makes weapons and armor, the Tailor makes accessories, and the Merchant sells materials.',
      'Use Set Out to switch between your four characters in Tipa. Speak to each character’s father until he repeats himself or offers his goods. Do this at the start of each year so the trade can improve the following year. Your Alchemist gets no scroll in Year 1, but needs this visit to earn one in Year 2.',
      'Check behind Tipa’s village Crystal for Stamp #19. On the road, finish Stiltzkin’s tutorial, then check the cave halfway down the slope in Port Tipa for Stamp #7.',
      'At the dungeon entrance, read your Bonus Condition, such as opening treasure chests. Follow it during the run to earn Bonus Points; a higher score can give you better rewards after the boss, but it does not guarantee a specific item.',
      'Take the left bank. Pick up the Phoenix Down from the first Goblin and Fire Magicite from the Hedgehog Pie. Magicite is a stone that gives you a spell for this dungeon. Add it to your Command List, hold the action button to aim the targeting ring, and release to cast.',
      'Spell Fusion combines spells. Solo, put two Fire spells side by side in the Command List and fuse them to make Fira. With a partner, overlap your targeting rings and release within about a third of a second of each other for Fira; changing the timing can change the spell.',
      'Bring the first north gate’s crescent key from the Goblin to its pedestal. Before crossing, follow the water south to the Water Hot Spot and open the Cure chest. Set the Chalice on the Hot Spot to give it Water. A Miasma Stream blocks the road unless the Chalice matches its element; Water gets you into Iron Mine Downs this year. Check the scroll chest along the left bank, too.',
      'Cross the first bridge and lure the Goblins and Chieftain away from the “Lots of Monsters” fork one at a time. Set aside the second key and open the southeast scroll chest. Follow the river downstream to the Wind Hot Spot, but keep the Chalice on Water. For the optional drawbridge, hold both pressure plates on each side. If you’re alone, park the Chalice on one plate and stand on the other.',
      'From the Wind Hot Spot, take the uphill branch away from the river. Defeat the Mu and Hedgehog Pie at the chest, then take the Artifact (such as Silver Spectacles). Artifacts boost your stats or give you new abilities during the run; after the boss, you can choose one to keep on this character. Check the boulder behind the chest for Stamp #22, then return to the second gate and use the Goblin’s key.',
      'Past Gate 2, defeat the Mu ambush and check both uphill branches for scrolls. Cross the broken bridge west and turn upriver for Life Magicite, which lets you revive a fallen ally. The Mu farther downriver drops the key to Gate 3, a shortcut back to the entrance.',
      'Follow the west bank north past the Goblins and Mus. At the sign, take the left dead end for the last scroll chest. Cross the bridge east to the second Water Hot Spot, then turn left and follow the river to Giant Crab. After beating it, take your first Myrrh drop and choose one Artifact to keep. Leave the Chalice on Water to cross into Iron Mine Downs.',
      'Moogle Mail arrives after a Myrrh drop. On your Alchemist, read the letters but do not reply to family or send gifts. Talk only to the father in Tipa each year; if your family bond reaches its limit too soon, the next scroll rank can stall.',
      'This first version of the dungeon is called Cycle 1. You can run it again while its tree is dry. After you get four Myrrh drops from other dungeons, the tree refills and this dungeon moves to Cycle 2. Do the same after its second drop to reach Cycle 3. Higher cycles change enemies, paths, and rewards, and you can never go back to a lower one.',
    ],
    pickups: [
      {
        id: 'ms-22',
        name: 'Moogle Stamp #22 — River Belle Path',
        location: 'Past first key gate, southeast shore then up the bluff behind a rock and chest',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Giant Crab',
      'Goblin',
      'Goblin Chieftain',
      'Goblin Mage',
      'Mu',
      'Hedgehog Pie',
      'Stone Hedgehog',
      'Dark Hedgehog',
      'Griffin',
    ],
    boss: {
      name: 'Giant Crab',
      climateAndMog: 'Mog does fine at this temperature. In solo play, paint Mog red at a nest so he casts Fire to help you fuse Fira.',
      keyAttacks: 'Claw swipes, leaping slam, Slow bubbles, and Thunder spells.',
      recommendedFusion: 'Fira (Fire×2) with Cure; Thunder is ineffective against the crab.',
      strategy: [
        'Defeat the Mu first and again if it comes back. Run sideways to dodge the Slow bubbles that follow you.',
        'Move to the crab’s side while it casts Thunder and hit it with Fire or a Focus Attack. Hold the attack button to charge a Focus Attack, then aim and release. Give the crab more room when it starts casting wider Thunder spells.',
        'When playing alone on Cycle 1, aim for at least 149 Bonus Points for a chance at the best set of rewards.',
      ],
      notableArtifacts: 'Moogle Pocket (+1 Command Slot), Earth Pendant on later cycles, and early stat Artifacts.',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-02-mushroom-forest',
    order: 2,
    yearId: 'year1',
    yearLabel: 'Year 1',
    title: 'Mushroom Forest',
    regionAndStream: 'Iron Mine Downs · Year 1 Water Stream (Tipa Peninsula ↔ Iron Mine Downs)',
    hotspots: 'Water',
    summary:
      'Bounce on the big mushrooms to reach higher paths. Keep the Chalice on Water until you reach the mine, and look for Earth Pendant if you want an extra heart.',
    steps: [
      'Go left from the entrance, defeat the Carrion Worm for Cure, and check the chest just south of the path. Ignore the low platform on your first visit. In Cycle 2, a new mushroom lets you reach its chests.',
      'Take the Hell Plant side of the fork. Explore the Gremlin side as well if you want more loot. Use Fire against the poison-spitting Hell Plants and Blizzard against the Gremlins. Clear removes Poison and Slow.',
      'Bounce up to the upper ledge on the first big mushroom. Fuse two different elements, such as Fire and Blizzard, to make Gravity and bring the flying Ahriman down. Check its chest, head south to the first Water Hot Spot, then continue east past the mushroom that leads back to the entrance.',
      'Go around the fork to flank the Hell Plant, then hug the southern edge east for the Ahriman chest. Continue northeast for the chest behind the Hedgehog Pie and second Ahriman. The isolated southern platform here is a Cycle 3 detour.',
      'Pass the next Water Hot Spot and the Hell Plant. Take the spring cap east to the isolated northeast ledge, open the Artifact chest and examine the mushrooms beside it for Stamp #8. Bounce back to the main path.',
      'Clear the last Hell Plants and Gremlin, slot Fire, Cure and Clear, then head north to fight Malboro for Myrrh Drop #2. Return toward Marr’s Pass to forge any upgrades before entering Cathuriges.',
    ],
    pickups: [
      {
        id: 'ms-08',
        name: 'Moogle Stamp #8 — Mushroom Forest',
        location: 'Northeast near boss path, past jump-mushroom platform beside a lone chest',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Malboro',
      'Hell Plant',
      'Stone Plant',
      'Ochu',
      'Gremlin',
      'Ahriman',
      'Ice Ahriman',
      'Tiny Worm',
      'Carrion Worm',
      'Hedgehog Pie',
    ],
    boss: {
      name: 'Malboro',
      climateAndMog: 'Mog does fine at this temperature. Paint him red if you want help casting Fira.',
      keyAttacks: 'Bad Breath, tentacle attacks, and a pull that brings you closer. Hell Plants join the fight; in Cycle 3, watch for Stone Plants and Blizzaga.',
      recommendedFusion: 'Use Fira (two Fire spells) or Flamestrike (fuse Fire with an unequipped weapon). Bring Clear.',
      strategy: [
        'Use Fire on the Hell Plants before they pin you in place. Use weapon attacks on Cycle 3’s Stone Plants instead.',
        'Move sideways out of Bad Breath and cure Poison or Slow with Clear. When Malboro sucks you in, charge an attack: the pull itself does no damage.',
        'Use Fire or Fira on Malboro and save Cure for a clear opening.',
      ],
      notableArtifacts: 'Earth Pendant (+1 Heart, Cycle 1), Moogle Pocket (+1 Command Slot).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-03-cathuriges',
    order: 3,
    yearId: 'year1',
    yearLabel: 'Year 1',
    title: 'Mine of Cathuriges',
    regionAndStream: 'Iron Mine Downs · Year 1 Water Stream (Tipa Peninsula ↔ Iron Mine Downs)',
    hotspots: 'Fire',
    cutoffWarning:
      'Before taking your third Myrrh drop, make sure each of your four trade characters has spoken to their father in Tipa this year. The next drop ends Year 1, so this is your last chance to make those visits on time.',
    summary:
      'Stop at Marr’s Pass before heading to the mine. Its one Moogle Stamp finishes Set 5 on its own, and the Blacksmith can make gear from your scrolls and materials.',
    steps: [
      'In Marr’s Pass, check under the stairs west of the Blacksmith for Stamp #13 (completes Set 5) and forge a weapon or shield if needed. In Cathuriges, trim Mog short if you plan to explore and use the Fire Hot Spot in the room left of the starting track before leaving Area 1.',
      'Area 1, initial rail: Strike the cart, follow it to the planks by the Orc and hit it again to break the first barricade. Loot the northeast chest in the open room before moving the cart onwards. On Cycles 2–3 also check the stairs off the Fire Hot Spot room.',
      'Rail switch #1: Step on the north plate beside the fork, then strike the cart toward the north barricade. Follow it through the tunnel, hitting it along the track whenever it stops. Defeat the Orcs at the Clear chest and take out the Ogre before working the second switch.',
      'Rail switch #2: At the next pair of plates, select north again and hit the cart through the last barricade. If you send the cart down the wrong track it returns to the start. In Cycles 2–3, check the southwest passage for two scroll chests before moving on.',
      'Area 2: Leave the rails. Sweep southwest for Life, east for Cure, and behind the central Fire Bomb for the gil chest. In Cycles 2–3, climb the stairs to the catwalk treasure. Defeat the northern Ogre and place its crescent key at the gate to Area 3.',
      'Area 3: Follow the suspended track north over three platforms. Open the Clear chest on the first and check the Artifact chest on the second; follow the southwest rail from there to Stamp #2. Backtrack to the second platform, continue north past the casting Orc and check the final Artifact chest on the right before entering Orc King’s arena.',
      'After the fight, take your third Myrrh drop and return to Tipa for Year 2. The streams change elements each year. If you leave the Chalice on Fire from the mine, you’ll be ready to cross into Iron Mine Downs again next year.',
    ],
    pickups: [
      {
        id: 'ms-02',
        name: 'Moogle Stamp #2 — Mine of Cathuriges',
        location: 'Final area, southwest minecart rail path past the second platform',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Orc King',
      'Orc',
      'Orc Mage',
      'Ogre',
      'Bomb',
      'Ice Bomb',
      'Thunder Bomb',
      'Bat',
      'Cockatrice',
      'Wraith',
    ],
    boss: {
      name: 'Orc King',
      climateAndMog:
        'Trim Mog’s fur short for the warm mine. Paint him red (Fire) if you want help casting Fira or fusing Holy (Fire→Life).',
      keyAttacks:
        'Overhead blow, spinning swing, Fire spells, Orcs that keep joining the fight, and permanent Haste on both the King and his Orcs in Cycles 2–3.',
      recommendedFusion:
        'Fira (two Fire spells) for the Fire-weak Orcs and King, or Holy (Element→Life) and Focus Attacks on the King; bring Cure.',
      strategy: [
        'Clear the Orcs quickly with Fire or Fira so they can’t interrupt your spells or attack from behind (Orcs are weak to Fire, not Blizzard, and fight under permanent Haste in Cycles 2–3).',
        'Back away during the spin and watch his faster recovery under Cycle 2–3 Haste. Hit the King with Holy, Fire, or Focus Attacks when he gets dizzy or stops to cast. If he starts glowing near the end of the fight, run far away before he explodes.',
        'On a Cycle 3 return trip, aim for at least 146 Bonus Points when playing alone. That gives you a chance to choose Ultimate Pocket after winning.',
      ],
      notableArtifacts: 'Earth Pendant, Moogle Pocket, and Ultimate Pocket (Cycle 3 top reward pool).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-04-goblin-wall',
    order: 4,
    yearId: 'year2',
    yearLabel: 'Year 2',
    title: 'Goblin Wall',
    regionAndStream: 'Tipa Peninsula · Open from Year 2, before the Fire Stream',
    hotspots: 'Fire · Earth',
    cutoffWarning:
      'Claim Iron Armor before the third Myrrh drop of Year 2. Switch to your Alchemist in Tipa and talk to their father again after he gives you Gil. From here on, collect the current scroll before advancing the year: once the next rank replaces it, you cannot go back for it.',
    summary:
      'Goblin Wall opens north of Tipa in Year 2. Use its Fire Hot Spot before crossing into Iron Mine Downs if you left the mine without setting Fire. You only need three Myrrh drops this year, so you can choose among the four dungeons once they’re open.',
    steps: [
      'At the start of Year 2, switch through your four trade characters and visit each one’s father in Tipa. The Alchemist should reach Rank 1 and hand you Iron Armor on the second talk. Keep this routine every year. After Myrrh drops, leave family letters unanswered on your Alchemist and save gifts for other characters’ families.',
      'At Goblin Wall’s entrance, defeat the Goblin and Flan ahead and the Mage and Bat on the right. Climb the western ramp; keep Fire Magicite ready for the Flans and Goblins.',
      'Area 1 west: Pass the Earth Hot Spot on the upper ledge and clear the two branches to the west. Strike the glowing skulls from above and descend to loot the cells below. Hit both switches on the upper-left ledge, then explore the rear-left of the connected tunnel for Stamp #4.',
      'Area 1 east: Return to the Earth Hot Spot, go east and strike the skulls along the descent. The lower skull releases the chest in the far-right entry-floor cell. Backtrack for it, then use the tunnel just above that switch to reach Area 2. Rock-filled cells open on later cycles, not by repeated hits.',
      'Area 2: Climb to the skull row. The outside switches release chest cells; the two middle switches open the lower passage across the gap. Collect the lone cell chest on this side, then go back down and cross the tunnel. Use Blizzard on the Electric Jellyfish; Thunder is ineffective against it.',
      'Crossing to the west side: Hit the skulls near the tunnel mouth for the Fire Hot Spot and shortcut. Continue west, then turn uphill at the crossroads and follow the summit east. The Chieftain’s group drops the key for the iris door. Loot the chest further east before using the gate.',
      'In the arena, defeat the Goblins on your side of the bone gate and put their two keys on the pedestals before engaging Goblin King. Keep Fire for the stream out of Tipa; change to Water in Mushroom Forest before crossing the next stream to Alfitaria.',
    ],
    pickups: [
      {
        id: 'ms-04',
        name: 'Moogle Stamp #4 — Goblin Wall',
        location: 'Area 1, hit both switches/skulls on upper-left ledge to open lower tunnel; rear-left inside',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Goblin King',
      'Goblin',
      'Goblin Chieftain',
      'Goblin Mage',
      'Bat',
      'Flan',
      'Electric Jellyfish',
      'Cerberus',
      'Ghost',
    ],
    boss: {
      name: 'Goblin King',
      climateAndMog: 'Temperate stone fortress; keep Cure and Clear ready against status magic.',
      keyAttacks: 'Teleport, staff swipe, Thunder spells, poison cloud, and Goblin reinforcements.',
      recommendedFusion: 'Use quick Focus Attacks or Holy. To make Holy alone, put Fire, Blizzard, or Thunder before Life in the Command List and fuse them. In the opposite order you get Slow. Bring Cure and Clear.',
      strategy: [
        'Open the bone gate with the two Goblin keys, then thin any reinforcements before they hem you in.',
        'Follow the light from the teleport and charge a Focus Attack where the boss will reappear. Break off when he starts casting over your position.',
      ],
      notableArtifacts: 'Moogle Pocket and Earth Pendant are possible chest Artifacts.',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-05-tida',
    order: 5,
    yearId: 'year2',
    yearLabel: 'Year 2',
    title: 'Tida',
    regionAndStream: 'Vale of Alfitaria · Year 2 Water Stream (Iron Mine Downs ↔ Vale of Alfitaria)',
    hotspots: 'Wind · Earth',
    cutoffWarning:
      'Get Shiny Shard in Tida on Cycle 1 or 2. After taking Tida’s second Myrrh drop, don’t take four more drops elsewhere until you have it. The shard stops dropping here when Tida reaches Cycle 3; outside Tida, it only comes from rare caravan events.',
    summary:
      'Use the Water Hot Spot in Mushroom Forest before crossing to the Vale of Alfitaria. Stop in Alfitaria for Stamp #15 and gear, then head to Tida. You can reach the western bank of the Jegon River for its stamp when the ferry starts in Year 3.',
    steps: [
      'Keep Mog’s fur long. From the entrance take the west chest for a Phoenix Down and the short north branch for Clear; then follow the long east alley for Fire from the Gremlin and Cure from the Carrion Worm.',
      'Area 1, lower alleys: Cross the narrow land bridge and descend the ramp. A Bomb drops the first key. Burn the vines off the southwest pedestal with Fire, open the gate, clear the Skeletons and take the two chests. Leave the room and continue southeast to the Earth Hot Spot and two more chests; examine the ruined house for Stamp #3.',
      'Area 1, north exit: Backtrack to the ramp and go north to the next locked gate. Defeat the Worms and Bomb for the second key, but check the eastern dead end for the chest behind the Skeletons before entering Area 2.',
      'Area 2, Earth Hot Spot: Burn the left membranes for a chest; the middle branch is an enemy dead end. Use the right-hand membrane for the maze. Fire barriers grow back, so bring Mog and the Chalice through before they close.',
      'Area 2, residential alleys: Keep to the right wall for the full chest route. Take the key from one of the two Bombs, burn the pedestal vines, and loot both chests beyond the gate. Back on the right wall, burn through the next membranes for a far-end Artifact chest. Hugging the left wall instead skips these treasures and reaches the field faster.',
      'Cross the Hell Plant field to the northwest bridge. Before crossing, burn the south membrane for one scroll chest and take the branch to the left for another. Cross the bridge, get the final key from a Carrion Worm, burn the vines off the pedestal, and open Armstrong’s gate. Set the Chalice to Earth before leaving Tida if you’re heading to Veo Lu next.',
      'If this is your fifth Myrrh drop and River Belle Path was your first, that tree is ready again. Return to River Belle Path to see Cycle 2: expect stronger enemies and new loot. Replaying a dungeon while its tree is still dry lets you look for gear without advancing the year.',
    ],
    pickups: [
      {
        id: 'ms-03',
        name: 'Moogle Stamp #3 — Tida',
        location: 'Area 1, ruined house in the southeast clearing by the Earth Hot Spot and two chests',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Armstrong',
      'Skeleton',
      'Skeleton Mage',
      'Carrion Worm',
      'Hell Plant',
      'Stone Plant',
      'Magic Plant',
      'Gremlin',
      'Bomb',
      'Abaddon',
    ],
    boss: {
      name: 'Armstrong',
      climateAndMog: 'Cold ruined village — Long fur on Mog! Paint Mog Red (Fire) for easy Fira fusions.',
      keyAttacks: 'Needle volleys, ice cannon, charges and Skeleton Mage adds.',
      recommendedFusion: 'Fira (Fire×2), Firaga (Fire×3), or Flamestrike (Fire + weapon).',
      strategy: [
        'Take down the Skeleton Mages first so you can circle Armstrong freely.',
        'Use Fira or Firaga when it pauses to aim the cannon. Stay off its front line during volleys and approach from the side after it charges past.',
      ],
      notableArtifacts: 'Chocobo Pocket (+1 Command Slot) and Moon Pendant.',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-06-moschet-manor',
    order: 6,
    yearId: 'year2',
    yearLabel: 'Year 2',
    title: 'Moschet Manor',
    regionAndStream: 'Vale of Alfitaria · Year 2 Water Stream (Supplies Fire & Water Hotspots)',
    hotspots: 'Fire · Water',
    summary:
      'Moschet Manor is another place to collect Myrrh in Year 2. To start the boss fight, open the doors with your tribe’s crest and defeat the Tonberry Chefs inside.',
    steps: [
      'Pick up Life from the left entrance chest and check the right side for Cure. Each door plate cycles through the four tribes. Stand on it when your character’s crest is shown; use the matching plate inside to reopen the door on the way out.',
      'Start at the southwest door: Check Maggie’s bedroom for a scroll chest and the Water Hot Spot, then cross to the southeast storeroom for the Gremlin, the first Chef and its chest. Use two different elements to ground the courtyard Gargoyles with Gravity; Coeurls can drop Chocobo Pocket.',
      'Work clockwise up the east wing. Defeat the three Chefs in the kitchen, then look behind the furniture in the northeast parlor for the hidden Chef. Check that room’s chest and Fire Hot Spot.',
      'Cross to the north room and clear its two Chefs and Gargoyles. In the northwest library, defeat the two Chefs and check the Artifact chest; the books around the room give optional lore.',
      'Finish in the west dining room: Open the Artifact chest and examine beneath the table for Stamp #1. Clear the remaining Chef only once you are ready; leaving the final room after all ten Chefs are down starts the fight in the courtyard.',
    ],
    pickups: [
      {
        id: 'ms-01',
        name: 'Moogle Stamp #1 — Moschet Manor',
        location: 'Middle door of the west wing, underneath the dining-room table',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Gigas Lord & Maggie',
      'Tonberry Chef',
      'Gargoyle',
      'Coeurl',
      'Gremlin',
      'Ochu',
    ],
    boss: {
      name: 'Gigas Lord & Maggie',
      climateAndMog: 'Temperate; keep Cure and Clear handy for the courtyard fight.',
      keyAttacks: 'Gigas Lord’s strikes, jumping stomp and ice breath; Maggie’s Slowga and later-cycle Stop.',
      recommendedFusion: 'Fira or Holy (Element→Life) on Gigas Lord, or use Focus Attacks.',
      strategy: [
        'When Maggie joins, damage her until she retreats. Refocus on Gigas Lord while she is away; deal with her again if she returns.',
        'Stay out of the jumping stomp. Sidestep the ice breath and punish its recovery with Fire or a Focus Attack.',
      ],
      notableArtifacts: 'Chocobo Pocket and Earth Pendant can come from Coeurls or the clear reward set.',
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-07-veo-lu-sluice',
    order: 7,
    yearId: 'year2',
    yearLabel: 'Year 2',
    title: 'Veo Lu Sluice',
    regionAndStream: 'Veo Lu · Year 2 Earth Stream (Vale of Alfitaria ↔ Veo Lu)',
    summary:
      'Cross the Year 2 stream to Veo Lu with the Chalice set to Earth. Check the hollow tree behind the crates in Shella for Stamp #14, then use the pumps to open the sluice gates.',
    steps: [
      'Leave Mog’s fur long. Check the chest west of the entrance for a Phoenix Down. At the first fork take the north spur to the switch: set the Chalice on it, take the key from the spout to the southeast, then bring the Chalice over if the miasma makes you drop the key. Take the key to the south gate.',
      'After Gate 1, take the west chest among the trees and the east chest at the dead end. At the next pump you can open a shortcut toward the boss. For the fuller route, continue southeast along the pool to the chest guarded by the Toad, Lizardman and Ice Bomb; then return west and use the next pump and key to cross the outer sluice.',
      'On the way to the boss, defeat the Flan, Lizardmen, and Griffin. Keep the Chalice with you and use the east switch to raise the final key. Carry it west to the boss door. Before entering, follow the north path around the reservoir and examine the cliff on the right for Stamp #11.',
      'Defeat Golem, take the Myrrh, and pick one reward. The Blizzard Ring can drop from Griffins or show up in the boss rewards. A Magicite Ring is a permanent Artifact: once you keep the Blizzard Ring, you can add Blizzard to your Command List in any dungeon and fuse it like the spell from a Magicite stone.',
    ],
    pickups: [
      {
        id: 'ms-11',
        name: 'Moogle Stamp #11 — Veo Lu Sluice',
        location: 'Follow the north path from the boss door around the reservoir, then check the cliff on the right',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Golem',
      'Water Flan',
      'Gigan Toad',
      'Ice Bomb',
      'Griffin',
      'Lizardman',
      'Lizard Mage',
    ],
    boss: {
      name: 'Golem',
      climateAndMog: 'Cold waterways; leave Mog’s fur long.',
      keyAttacks: 'Rocket punches, Slow gas, freezing beam and spinning pink laser; Water Flan adds.',
      recommendedFusion: 'Fire for Water Flans, Holy (Element→Life) or Focus Attacks for Golem, plus Cure and Clear.',
      strategy: [
        'Clear the Water Flans first and when they return, so they cannot Slow you while Golem winds up.',
        'Fight from outside the close-range gas, sidestep the rocket punch and back off when it starts spinning its pink laser.',
      ],
      notableArtifacts: 'Blizzard Ring (Griffins or clear reward), Star Pendant (clear reward).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-08-selepation-cave',
    order: 8,
    yearId: 'year3',
    yearLabel: 'Year 3',
    title: 'Selepation Cave',
    regionAndStream: 'Plains of Fum · Year 3 ferry across the Jegon River',
    hotspots: 'Wind',
    summary:
      'The Jegon River ferry can take you to the Plains of Fum in Year 3. Visit Fields of Fum before heading to Selepation Cave, where glowing stones open gates and lifts lead to hidden chests.',
    steps: [
      'Before leaving Tipa in Year 3, use each of your four trade characters to talk to their father. On your Alchemist, talk again after getting Gil to claim Warrior’s Weapon at Rank 2. Keep skipping replies to Alchemist family letters.',
      'Take the Jegon ferry. Check the trail past the sign on the west bank for Stamp #21, then follow the eastern wall in Fields of Fum for Stamp #20. Leave Mog’s fur long for the cave.',
      'Area 1 ground floor: Sweep the east branch for Magicite before returning west. Check the chest up the far-west stairs, then open the nearby gate by hitting both glowing stones together with a single swing or Focus Attack. In co-op, coordinate simultaneous hits if there is an extra stone.',
      'Beyond the first rock gate, check the stair alcove behind the Blazer Beetle for a scroll chest. Open the second gate the same way and clear the two Beetles on the west passage to Area 2.',
      'Area 2 west: From the first crossroads follow the west and north branch for its Artifact chest. Return to the fork and go east for the scroll chest, then double back into the south passage to return to Area 1’s upper level.',
      'Upper Area 1: Ride the first elevator down, check north for a chest and ride back up. Ride the next lift down for the guarded Artifact chest north and scroll chest south. Bring the Chalice onto each lift. Back upstairs, take the southwest platform for two chests and examine the planks at the stairs for Stamp #10.',
      'Ride the eastern lift down and take the east passage back into Area 2. Go northeast up the stairs past the Sahagin pools; check the far north chest before turning west. Clear the group at the final gate, hit its glowing stones together, and slot Cure and Clear before entering Cave Worm’s arena.',
    ],
    pickups: [
      {
        id: 'ms-10',
        name: 'Moogle Stamp #10 — Selepation Cave',
        location: 'Area 1 elevated center (re-entered via Area 2’s south exit), down the wooden stairs',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Cave Worm',
      'Gigas',
      'Electric Jellyfish',
      'Blazer Beetle',
      'Cockatrice',
      'Killer Bee',
      'Sonic Bat',
      'Sahagin',
      'Lizardman',
      'Lizard Captain',
    ],
    boss: {
      name: 'Cave Worm',
      climateAndMog: 'Cold cavern; leave Mog’s fur long.',
      keyAttacks: 'Sand breath, suction, Slow bubble, close sweep and jumping shockwave; Electric Jellyfish adds.',
      recommendedFusion: 'Blizzara for Jellyfish only. Use Focus Attacks or ranged Fire on the Blizzard-resistant worm.',
      strategy: [
        'Take out the Electric Jellyfish first. The worm’s suction does not damage you, so use it to charge an attack, then step away before the follow-up.',
        'Stay off the front of its sand breath and retreat when it jumps. Heal at the back of the arena, beyond its short-range attacks.',
      ],
      notableArtifacts: 'Thunder Ring (dungeon chest or clear reward), Chocobo Pocket (Cycle 1), Ring of Protection (Cycle 3 top reward pool).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-09-daemons-court',
    order: 9,
    yearId: 'year3',
    yearLabel: 'Year 3',
    title: 'Daemon’s Court',
    regionAndStream: 'Plains of Fum · Year 3 ferry across the Jegon River',
    cutoffWarning:
      'Open the scroll chest by the north side of the arena for Eyewear Techniques in Cycle 1 or 2. If you take a second Myrrh drop here without the scroll, return before taking four more drops elsewhere. When this tree refills a second time, Daemon’s Court is permanently in Cycle 3 and that chest gives Designer Glasses instead.',
    summary:
      'Go from Fields of Fum to Daemon’s Court. Find the two Lizardmen carrying keys, check the scroll chest, and break the wooden bridge if you want to reach a hidden path in Conall Curach later.',
    steps: [
      'Start with the Magicite chest east of the entrance. Take the stairs to the west catwalk for Cure, then the stairs on the other side of the boss gate for Life. Put an element before Life to make Holy for Wraiths. Blizzard controls the Lizardman groups, and the catapults let you hit groups before closing in.',
      'On the east side of the arena, check the raised walkway and the ground beside the wooden platform. Loot the scroll chest near the north side of the arena scaffolding for Eyewear Techniques in Cycles 1–2, then circle behind the arena and examine under the wooden walkways for Stamp #9.',
      'Sweep the west, north and east ramparts for their chests, including both ends of the east wing and the two chests on the north wall. Look for two fast, gold-marked Lizardmen along the ramparts or east of the canal; their positions can vary. Cross the canal on the south stone bridge, not the north wooden bridge.',
      'Optional Conall Curach shortcut: Kill the Fire Bomb on the eastern wooden bridge and let its explosion break the bridge. Exit to the world map and do it again on a second visit. The debris creates a path to the Selkie graves and two chests in Conall Curach.',
      'Carry both crescent keys to the pedestals at the arena door. Finish checking chests for Eyewear Techniques before entering on Cycle 1 or 2. On Cycle 3, Aegis can appear among the best boss rewards; aim for at least 161 Bonus Points in solo play.',
    ],
    pickups: [
      {
        id: 'ms-09',
        name: 'Moogle Stamp #9 — Daemon’s Court',
        location: 'Path wrapping left around boss arena, underneath the wooden walkways/scaffolding',
        category: 'stamp',
      },
      {
        id: 'pk-cycle2-scrolls',
        name: 'Cycle 1–2 Scrolls: Eyewear Techniques & Eternal Armor (Eternal Mail)',
        location: 'Daemon’s Court and Conall Curach treasure chests — get both before their respective dungeons reach Cycle 3',
        missable: true,
        category: 'scroll',
      },
    ],
    inlineEnemies: [
      'Lizardman King',
      'Lizard Skirmisher',
      'Lizard Soldier',
      'Lizard Warrior',
      'Lizard Wizard',
      'Coeurl',
      'Bomb',
      'Killer Bee',
      'Wraith',
    ],
    boss: {
      name: 'Lizardman King',
      climateAndMog: 'Temperate stone keep; paint Mog Blue (Blizzard) for Freeze openings.',
      keyAttacks: 'Forward thrust, close spin and ranged volleys, with Coeurls and a Lizardman Warrior.',
      recommendedFusion: 'Holy (Element→Life) or Focus Attacks; use Blizzard on ordinary Lizardmen.',
      strategy: [
        'Defeat the Coeurls first. Leave the Lizardman Warrior alive if you want it to trigger the arena’s sawblade switches; the blades can hit the boss as well as you.',
        'Move sideways on a thrust or volley and keep out of the close spin. Counter from the flank or cast Holy from range.',
      ],
      notableArtifacts: 'Chocobo Pocket, Moon Pendant and Aegis (Cycle 3 top reward pool).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-10-kilanda',
    order: 10,
    yearId: 'year4',
    yearLabel: 'Year 4',
    title: 'Mount Kilanda',
    regionAndStream: 'Kilanda Island · Boat from Port Tipa (or Leuda ferry route)',
    summary:
      'Sail to Mount Kilanda to explore the volcano. Catch the Goblins carrying swords before they reach the boss to make the fight easier.',
    steps: [
      'Start Year 4 in Tipa. After three years of visits, the Blacksmith, Tailor, and Merchant can reach Lv. 3. Check the Merchant for Dark Sphere and Ultimite. Speak to the Alchemist’s father again after the allowance to collect the Rank 3 scroll, Flame Craft.',
      'Take Tristan’s Kilanda ferry from Year 4 and trim Mog short. At the landing, open the chest to the left for Magicite. At the first fork, go east past Lava Ahrimans and a Lamia for two chests. Return to the main path and take the long west spur by the first water jar for two more.',
      'Return to the first jar and toss it into the glowing fire pit to raise a bridge. Cross and defeat the Blazer Beetles for Blizzard and Thunder. Go east to the chest by the cave and examine the cave for Stamp #12. Then carry the next jar to its pit northwest of the nest to raise another bridge to Area 2.',
      'Area 2: Immediately intercept the sword-carrying Goblins running uphill (near the entrance and along the eastern slope; up to three can carry spare swords depending on cycle). Every carrier stopped removes a replacement sword from Iron Giant. Clear Coeurls and Ogres one at a time and check the branches around the central bridge for the three chests. An Ogre may drop the Fire Ring; the upper chest is a Kilanda Sulfur target on return visits.',
      'Proceed north to the last jar and pit and cross to one of the northern entrances to the boss arena. Slot healing before crossing; if you find Kilanda Sulfur, take it back to Tristan for a ferry discount.',
    ],
    pickups: [
      {
        id: 'ms-12',
        name: 'Moogle Stamp #12 — Mount Kilanda',
        location: 'Area 1 northeast section, beside a treasure chest east of the first water-jar area',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Iron Giant',
      'Lava Mu',
      'Lava Ahriman',
      'Blazer Beetle',
      'Ogre',
      'Coeurl',
      'Lamia',
      'Goblin Mage',
    ],
    boss: {
      name: 'Iron Giant',
      climateAndMog: 'Hot volcano — Short fur on Mog! Paint Mog Blue (Blizzard) or Green (Thunder).',
      keyAttacks: 'Horizontal slash, overhead cleave, energy wave, and (after its last sword breaks) tackles and Thunder shockwaves.',
      recommendedFusion: 'Holy (Element→Life) or ranged Focus Attacks, with Cure.',
      strategy: [
        'Clear the Goblin Mages, then step aside when the Giant raises its sword and counter after the swing. Fewer sword carriers reaching the arena means it runs out of replacements sooner.',
        'Arena water jars thrown into fire pits vent damaging steam. Keep out of the steam path yourself and watch for the bare-handed tackle once the swords are gone.',
      ],
      notableArtifacts: 'Fire Ring (Ogres or clear reward), Star Pendant and later-cycle Sun Pendant.',
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-11-conall-curach',
    order: 11,
    yearId: 'year4',
    yearLabel: 'Year 4',
    title: 'Conall Curach',
    regionAndStream: 'Rebena Plains · Year 4 Water Stream (Fields of Fum ↔ Rebena Plains)',
    cutoffWarning:
      'Look for Eternal Armor, the scroll that makes Eternal Mail, in the armor-scroll chests on Cycle 1 or 2. If you take Conall Curach’s second Myrrh drop without it, come back before taking four more drops elsewhere. It stops appearing here in Cycle 3. Lynari Desert on Cycle 1 or 2 is the only other story dungeon with this scroll.',
    summary:
      'Pick up Life and an elemental spell to fuse Holy. You’ll need it to make the Dragon Zombie and other ghosts vulnerable. Check the De Nam letters as you travel if you’re following his story.',
    steps: [
      'If you haven’t visited Tipa in Year 4 yet, speak to your four trade fathers and claim Flame Craft from the Alchemist at Rank 3. The Merchant sells Dark Sphere and Ultimite at Lv. 3.',
      'Set the Chalice to Water before crossing from the Plains of Fum to Rebena Plains. Leave Mog’s fur long. To follow the Missing Princess, start in Alfitaria. The later visit to Marr’s Pass needs to be in an odd-numbered year.',
      'Area 1: Hug the right edge past Snow Mu to the Ice Bombs and Phoenix Down chest. Follow the coast north to the plank fork, then turn left. In the open marsh check the two southern scroll chests, then the chests northeast and north of the southwest one. Exit northwest. Pick up Life and an element for Holy so the later Ghosts cannot stall the run.',
      'Area 2: Go right at the first fork (left is a Toad and tablet detour). At the second fork, the left branch crosses the log bridge only if you broke the wooden bridge in Daemon’s Court twice; check the chest beside the logs and the one beyond the graveyard fight. Return and take the right fork to continue.',
      'Take the right-side Artifact chest at the next fork, then go left. At the first south branch, check the chest and examine behind the lone tree for Stamp #6. Return, check the chest beside the junction and sweep both the sinking-island crossing and its north loop for treasure. Do not linger on the sinking platform.',
      'At the last Area 2 fork, take the long west reed path for the scroll chest and the Artifact beyond the Abaddons (ground them with Gravity). Return and exit east. Keep checking the armor-scroll chests on both maps for Eternal Armor while it is still Cycle 1–2.',
      'Area 3: After the first Behemoth, sweep the left branches for Phoenix Down and the scroll behind the Magic Plant. At the large Behemoth clearing, check the left pier, right shore and dead-tree chests. Use Holy on Ghosts and Dark Flans. Cross the little island to the sinking platform, check the last Phoenix Down chest on the right, then follow the north path to Dragon Zombie.',
    ],
    pickups: [
      {
        id: 'ms-06',
        name: 'Moogle Stamp #6 — Conall Curach',
        location: 'Area 2, northeast path then first turn south to dead end behind a lone tree',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Dragon Zombie',
      'Behemoth',
      'Abaddon',
      'Sahagin',
      'Sahagin Lord',
      'Stone Sahagin',
      'Dark Flan',
      'Ghost',
      'Gigan Toad',
      'Magic Plant',
      'Snow Mu',
      'Ice Bomb',
      'Thunder Bomb',
    ],
    boss: {
      name: 'Dragon Zombie',
      climateAndMog: 'Cold swamp — Long fur on Mog! Paint Mog Red (Fire) to pair with Life for Holy or Fira.',
      keyAttacks:
        'Poison Breath, a Petrifying Eye Beam, and sweeping attacks from off the planks, with Stone Sahagins interrupting you on the narrow walkways.',
      recommendedFusion:
        'Holy (Element→Life) to make Dragon Zombie solid, then Fire or Fira (it is weak to Fire once solid and immune to Gravity); bring Cure and Clear.',
      strategy: [
        'Clear the Stone Sahagin adds with melee attacks so you can move freely between the platforms. Cast Holy on the ghostly dragon first—Gravity does not work on it—then follow up with Fire, Fira, or melee while it is solid.',
        'Keep moving across the planks so Poison Breath and its Petrifying Eye Beam miss you; remove Poison with Clear and heal from the far end of a platform when it pulls away.',
      ],
      notableArtifacts: 'Cure Ring (dungeon chest or clear reward), Star Pendant, and Cycle 3 Life Ring and Tome of Ultima (top clear set).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-12-rebena-te-ra',
    order: 12,
    yearId: 'year4',
    yearLabel: 'Year 4',
    title: 'Rebena Te Ra',
    regionAndStream: 'Rebena Plains · Year 4 Water Stream (Fields of Fum ↔ Rebena Plains)',
    cutoffWarning:
      'Collector note (Cycles 1–2): Open Rebena Te Ra’s armor-scroll chests for Eternal Sallet (Eternal Helm for Yukes) before this dungeon reaches Cycle 3. It disappears from Rebena Te Ra in Cycle 3 (one older guide lists it in Cycle 3 Conall Curach or Daemon’s Court, so grab it here early to be safe).',
    summary:
      'Use your weight, spells, and even enemy attacks to open the locks in Rebena Te Ra. Bring Holy for the Lich. On Cycle 3, aim for at least 233 Bonus Points in solo play for a chance at Ribbon.',
    steps: [
      'Area 1: Leave Mog’s fur long. Attack suspicious paired chests near the entrance to expose Mimics; the real chests give you Life and elemental Magicite. Fuse an element before Life to make Holy for the Ghosts. Find the Vampire Bat in the northwest corner of the southwest ruins (cast Holy and Gravity to bring it down) and take its crescent key.',
      'Use that key on the northeast gate first for the full chest route. Inside, take the path southwest alongside the pyramid for an Artifact and the second key. Carry it back to the western gate; hold one pressure plate with the Chalice and stand on the other. Check the Life chest behind the barrier, then take the west northbound passage into Area 2.',
      'Area 2 west: Take the first chest, hit the blue orb with Blizzard and the red orb beyond it with Fire, and strike each orb with your weapon after its shield drops. Loot the Cerberus room. Disable the twin Fire/Blizzard orbs together: split casts in co-op, or solo land a slow -ga cast on one and a quick opposite-element cast on the other, then strike both before they reset.',
      'Take the chest left of the double gate. Cast through the next barrier at the white orb and find the real chest among the Mimics. Return to the double gate, cast Thunder on the east orb, and finish it with a weapon strike. For the center branch’s scroll chest, enter Area 2 via Area 1’s center passage and check the left alcove. Let the Skeleton Mages hit you with Blizzard on the blue panel, then with Fire on the red one.',
      'Area 2 east: At the north key gate, detour east and let the nearby Skeleton Mage hit you with Thunder while on the purple panel. At the four-panel gate, remove gear that prevents burning, let the Fire Skeleton ignite you, and run across all four panels before the burn ends. Keep the caster alive until the gate opens; check the chest just right of the gate.',
      'Moving-wall puzzle: Ride the left block up to reach the wall controls, lower the right wall and check the chest across it. The crescent key is high on the right. In co-op have one player operate the lift while another stands on the right block. Solo, leave the Chalice on the top Up switch; use the lower controls to send the wall down, then run around onto the right block before the Chalice raises it again. Retrieve the Chalice and carry the key back to the central north gate for Stamp #16 and its Artifact chest.',
      'Go south from the four-panel gate. Let the Skeleton Mages hit you with Blizzard on the left exit panel and Fire on the right one. Return to Area 1 and go downstairs to press the shortcut plate. Go back up and cross the rubble onto the pyramid roof. Step on the roof plate to open the boss door below.',
      'Before the boss, descend the left pyramid stairs for the upper chest and cast at the white orb there to open the lower side passage. Double back via the shortcut stairs for the final chest. Return to the entrance, go north to the pyramid door, and bring Holy, Cure and an elemental spell for the Lich’s shield orbs.',
    ],
    pickups: [
      {
        id: 'ms-16',
        name: 'Moogle Stamp #16 — Rebena Te Ra',
        location: 'Area 2, right of the north gate after using the moving wall to retrieve its key beyond the four fire panels',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Lich',
      'Vampire Bat',
      'Gargoyle',
      'Nightmare',
      'Ghost',
      'Wraith',
      'Cerberus',
      'Skeleton',
      'Skeleton Mage',
      'Mimic',
    ],
    boss: {
      name: 'Lich',
      climateAndMog: 'Cold ruins — Long fur on Mog! Mandatory Holy setup (Element→Life).',
      keyAttacks: 'Shield powered by two arena orbs, electrical storm, falling rock, and Skeleton adds.',
      recommendedFusion:
        'Elemental spells only for the 2 shield orbs (Lich itself is immune to Fire, Blizzard, and Thunder), then Holy (Element→Life, not Life→Element), an optional 1st-hit Gravity cast, and Cure.',
      strategy: [
        'Clear the Skeleton, then cast elemental magic at both arena orbs to disable the barrier. Holy will not bypass that shield, and Fire, Blizzard, and Thunder cannot hurt Lich itself.',
        'Once the shield drops, cast Holy to make Lich solid, optionally land a first Gravity cast to strip a large chunk of health, and finish with Focus Attacks or more Holy. If the shield comes back, disable the orbs again and back away when you see the electrical halo.',
      ],
      notableArtifacts: 'Gobbie Pocket, Sun Pendant and Ribbon (Cycle 3 top reward pool).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-13-lynari-desert',
    order: 13,
    yearId: 'year5',
    yearLabel: 'Year 5+',
    title: 'Lynari Desert — Unknown Element Puzzle',
    regionAndStream: 'Lynari Peninsula · Boat from Leuda (Year 5+)',
    hotspots: 'Earth',
    summary:
      'Use five spells in the right order to reveal the Unknown Hot Spot in Lynari Desert. Set the Chalice on it to gain the Unknown Element, which lets you cross any Miasma Stream, including the one into the Abyss.',
    steps: [
      'Return to Tipa at the start of Year 5. Talk to the Alchemist’s father twice and get Clockwork at Rank 4. In each later year, visit him before heading out and collect that year’s scroll after the allowance. Keep skipping replies to family letters on this character. See Tribes & Trades for all 13 years; the dates assume your rank went up each year.',
      'Take Tristan’s Year 5 ferry to Lynari Isle and visit Leuda first. Trim Mog’s fur short and check behind the northwest purple tent for Stamp #23. In the desert, pick up elemental Magicite from the Scorpions near the entrance sandfall and Cure from the Lamia by the first quicksand pit.',
      '1 — Thunder: Pass the first quicksand pit and work north beyond the Zu. Check the isolated chest and the one southeast of it. Pass the three rocks for now and cast Thunder on the larger cactus north of them; the camera confirms the hit.',
      '2 — Gravity: Follow the north boundary east to the ruined tent. Fuse two different elements and cast Gravity on the tent.',
      '3 — Fire: Follow the eastern boundary south past two sandfalls and a Zu to the mushroom-shaped rock near a quicksand pit. Cast Fire and check the nearby chest.',
      '4 — Blizzard: Return to the three rocks just southeast of the cactus. Cast Blizzard on the smallest, then the middle, then the largest rock; wait for the confirmation.',
      '5 — Holy: Head south toward the entrance. Keep to the west edge past the pit and look for the flower that bloomed near the bones. A Scorpion to the south can drop Life. Fuse an element before Life to make Holy, cast it on the flower, and place the Chalice on the Unknown Hot Spot. Do not switch it back to Earth on the way out.',
      'Northwest chest loop: Follow the west edge north to the chest near a sand pit, then turn southwest at the next branch. By the Earth Hot Spot, take the east chest behind the Lamias, then follow the west branch south and break the plants outside the little cave. Open the Artifact chest and examine behind it for Stamp #5.',
      'Area 1 quicksand route: The northwest pit by the chest sends you to the southeast loot pocket. Open its chest and the guarded chest south of it, then use the pit to the west to return near the mushroom rock. The far southeast pit near that rock is the exit to Area 2.',
      'Area 2: Head north past Sand Sahagins and the Chimera. Check the northwest scroll chest first, then take the northeast branch through breakable plants. Strike the cactus south of the Hot Spot for an Artifact. Continue north, sweep west for the next chest and the second breakable cactus, then return to the fork and break the north barrier to Area 3.',
      'Area 3: Follow the rim east past the huge boss basin to the dead-end cactus. Break it for a chance at Cactus Flower on a return visit; bring it to Tristan for a ferry discount if it drops. Backtrack to the basin, descend and clear successive Scorpion waves to drain the sand and expose Antlion.',
      'After the fight, collect Myrrh and choose one Artifact. Return via Leuda to Port Tipa. The Jegon River dries up in Year 5 even if you cleared Veo Lu Sluice earlier. To restart the ferry before Year 8, use Unknown to reach the sluice and revive all six wilted Pumpflowers with Life (Raise), not weapon hits. Take the eight newly exposed chests before restoring the water.',
      'Pumpflowers 1–3: From the sluice entrance, go south, then take the north branch west into the exposed upper basin. Open its chests and cast Life on the first plant. Return to the upper path and go west, then south to the first key switch. Revive the second plant there, raise the key, and open the south gate. Go downstairs to the next dry basin; open its chests and revive the plant on the east side.',
      'Pumpflowers 4–6: Go back upstairs and head west to the next pedestal. Revive the plant just south of it on the left. Continue south, then west to revive the fifth plant near the far gate. Use its key, then follow the left edge north to the last plant. When all six are alive, the ferry returns. You don’t need to fight Golem or collect another Myrrh drop.',
    ],
    pickups: [
      {
        id: 'ms-05',
        name: 'Moogle Stamp #5 — Lynari Desert',
        location: 'Area 1, northwest near Earth Hot Spot, south into cave behind a treasure chest',
        category: 'stamp',
      },
    ],
    inlineEnemies: [
      'Antlion',
      'Scorpion',
      'Electric Scorpion',
      'Rock Scorpion',
      'Cactuar',
      'Chimera',
      'Zu',
      'Lamia',
      'Sand Sahagin',
      'Skeleton Mage',
    ],
    boss: {
      name: 'Antlion',
      climateAndMog:
        'Hot desert — Short fur on Mog! Paint Mog Blue (Blizzard) to help clear Scorpion adds with Blizzara.',
      keyAttacks: 'Frontal pincers, petrifying sand breath, a close shockwave, and late twin beams; Scorpion adds.',
      recommendedFusion:
        'Holy (Element→Life) and an optional 1st-hit Gravity cast on Antlion (it is immune to Thunder), plus Blizzara/Blizzaga to clear its Scorpion adds cleanly; bring Cure and a Phoenix Down.',
      strategy: [
        'Clear the Scorpion adds cleanly with Blizzara or Blizzaga and avoid standing in front of Antlion, especially when it inhales for sand breath.',
        'Do not waste Thunder—Antlion is immune to it. Open with an optional 1st-hit Gravity cast if you have two elements, then punish from the side with Holy or Focus Attacks. Step back for its pincer shockwave and stay off its front line when the twin beams start.',
      ],
      notableArtifacts: 'Gobbie Pocket and Sun Pendant (+1 Heart).',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-14-mount-vellenge',
    order: 14,
    yearId: 'year5',
    yearLabel: 'Year 5+',
    title: 'Mount Vellenge — Endgame Finale',
    spoilerTitle: 'The Abyss & Final Region',
    regionAndStream: 'The Abyss · Unknown Element required',
    cutoffWarning:
      'When your Alchemist reaches Rank 11 (Year 12 at the earliest), talk to their father again after the allowance. Check that Ring of Invincibility is in your inventory before taking the year’s third Myrrh drop. You lose this only copy of the Force Ring recipe forever if you reach Rank 12 first. At Rank 12 (Year 13 at the earliest), make the same visit to claim the only Greatest Weapon scroll.',
    editionDelta: {
      remastered:
        'The ending earns Caravan of Legend on PS4. Reload your save to finish stamps, Artifacts, and any remaining Alchemist scrolls.',
      gcn2003:
        'After the ending, reload your save to finish the 73 Artifacts, 23 Moogle Stamps for Blazin’ Caravans, and any remaining Alchemist scrolls.',
    },
    summary:
      'Cross into the Abyss with the Unknown Element. Stop at [[SPOILER:Hidden Sanctuary|Mag Mell]] for Stamp #17, then find Stamp #18 in [[SPOILER:The Final Mountain|Mount Vellenge]] before the final fights.',
    steps: [
      'Save on the world map before crossing the Unknown Stream from Rebena Plains. On the far side, stop at [[SPOILER:Hidden Sanctuary|Mag Mell]]: take the west branch at the first junction and check north behind the cocoon dome for Stamp #17. Check your Alchemist rank back in Tipa before advancing any more years.',
      'Before entering [[SPOILER:The Final Mountain|Mount Vellenge]], leave Mog’s fur long and stock Cure, Phoenix Downs and useful food. Bring elemental Rings if you have them so you can fuse Holy and Gravity early. This dungeon stays in Cycle 1 and has no Myrrh Tree: the chests are for temporary help, not a retained Artifact after the clear.',
      'Area 1: Head west from the landing. Get Life from the Chimera and Cure from the Shade (use Holy). At the first boulder, detour southeast for the Artifact chest behind a Death Knight and Shade. Break boulders with weapon hits, not magic; ground the Sphere with Gravity and pick up Clear from the Shade at the next branch.',
      'Follow the southern route past the next boulder; check the chest on the north spur and the chest guarded by the Death Knight and Shade at the junction if you need more temporary stats. Break the eastern obstruction, turn south past the Chimera, then keep to the west wall past the Shades and Death Knight. Smash the boulder at the west exit and enter Area 2.',
      'Area 2: Heal before approaching the purple crystals: they shut down the Chalice aura nearby. Destroy them with your weapon, using ranged Focus Attacks if available. Loot the chest by the second crystal after dealing with the Tonberry, then fork east under the land bridge and examine the right wall for Stamp #18.',
      'Return to the southwest trail for the chest at the next crystal. Pass the final Tentacles, break any crystal on your approach, and heal before the southeast arena entrance. Beat [[SPOILER:Endgame Boss|Meteor Parasite]] to reach [[SPOILER:Final Arena|Nest of Memories]]. There is no town resupply between the finale fights; make sure Phoenix Downs stay slotted.',
      'In [[SPOILER:Final Arena|Nest of Memories]], speak to [[SPOILER:Final Avatar|Mio]], defeat the first Minions, and use the diary to answer the memory questions. Cross the recollection door five times; wrong answers lead to more Minion fights. Mog does not accompany you here, so rely on your own spells, food and revives.',
      'Defeat [[SPOILER:True Final Boss|Raem]], then approach the blue orb to start the [[SPOILER:Final Phase|Memiroa]] fight. Cast Cure on Memory Bubbles to get special Magicite you can use once. Save it for when the upper body comes down. Finish the downed boss to reach the ending.',
    ],
    pickups: [
      {
        id: 'ms-18',
        name: 'Moogle Stamp #18 — [[SPOILER:The Final Mountain|Mount Vellenge]]',
        location: 'Area 2 (via Area 1 west exit), fork east underneath the land bridge',
        category: 'stamp',
      },
      {
        id: 'pk-alch-r11-force-ring',
        name: 'Alchemist Rank 11 Scroll — Ring of Invincibility (Force Ring)',
        location: 'Tipa Alchemist Father (Year 12 / Rank 11) — craft at Lv. 3 Tailor with Orichalcum + Dark Sphere',
        missable: true,
        category: 'scroll',
      },
      {
        id: 'pk-alch-r12-greatest-weapon',
        name: 'Alchemist Rank 12 Scroll — Greatest Weapon (Ultima Weapon)',
        location: 'Tipa Alchemist Father (Year 13 / Rank 12) — craft at Lv. 3 Blacksmith with Ultimite + Orichalcum',
        missable: true,
        category: 'scroll',
      },
    ],
    inlineEnemies: [
      'Meteor Parasite',
      'Raem',
      'Memiroa',
      'Death Knight',
      'Shade',
      'Sphere',
      'Tentacle',
      'Tonberry',
      'Chimera',
      'Minion',
    ],
    boss: {
      name: 'Meteor Parasite / Raem / Memiroa',
      spoilerAlias: 'Three-Stage Endgame Gauntlet',
      climateAndMog:
        'Cold inside [[SPOILER:The Final Mountain|Mount Vellenge]] (Long fur on Mog). Inside [[SPOILER:Final Arena|Nest of Memories]], you fight without Mog, so permanent Cure/Life/Element Rings are hugely valuable.',
      keyAttacks:
        '[[SPOILER:Endgame Boss|Meteor Parasite]]: Tentacles, the pink ground blast, laser and projectile spread. [[SPOILER:True Final Boss|Raem]]: Tracking elemental bubbles and ground lasers. [[SPOILER:Final Phase|Memiroa]]: Projectile patterns and beams from the upper body.',
      recommendedFusion: 'Cure (preferably the Ring), Clear, elemental spells and ranged Focus Attacks; keep Phoenix Downs slotted.',
      strategy: [
        'Against [[SPOILER:Endgame Boss|Meteor Parasite]], clear one tentacle and attack from that flank. In its second form, use the gap between the dirt mounds and move on the pink ground tell. In the last form, keep moving through the projectile spread and reopen a flank when the tentacle respawns.',
        'Against [[SPOILER:True Final Boss|Raem]], clear the first pair of Minions, then stick to one flank so you only draw the nearer one as they return. Sidestep the slow bubbles and stay close enough to move behind the laser’s impact area.',
        'Against [[SPOILER:Final Phase|Memiroa]], cast Cure on Memory Bubbles before they are eaten. Damage the lower mouth until the upper body descends, then use the stored Memory Magicite for powerful spells, healing or a chance at invincibility.',
      ],
      notableArtifacts: 'You do not take home an Artifact from this clear.',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-15-hard-dungeons-overview',
    order: 15,
    yearId: 'postgame',
    yearLabel: 'After the Ending',
    title: 'Remastered Hard Mode Dungeons',
    regionAndStream: 'World map · Remastered only',
    cutoffWarning:
      'Decide who will wear the gear before you craft it. You can’t move crafted weapons, armor, or accessories between your eight Tipa characters. Put the scroll, materials, and Gil in Storage Mog first, then switch to the character who will use them and have that character craft the gear.',
    summary:
      'After the credits in Remastered, load your clear save to unlock Hard Mode: tougher versions of 13 familiar dungeons with stronger enemies and new rewards. Choose them from the world map to play alone, or check the day’s online rooms to play with others.',
    steps: [
      'The online dungeon list changes by day, with all 13 available Friday through Sunday. You can enter any of the 13 from the world map alone on any day. Keep Unknown on the Chalice so every stream is open. There is no Hard Mode version of [[SPOILER:The Final Mountain|Mount Vellenge]].',
      'Make gear with +2 resistance to protect against each dungeon’s worst attacks. Start with Beginnings Armor or Guard for Thunder +2 (Falling Leaves Path) and Empty Armor or Guard for Fire +2 (Toadstool Forest). Get Ice +2 from Noble Armor or Guard (Oblivion Village) and Curse +2 from Copycat Moogle or Kupo Guard (Dinner Party). Then get Stop +2 from Silver Armor or Guard (Frozen Sluice), Poison +2 from Palladium Armor or Guard (Pale Cave), and Petrify +2 from Cursed Robe or Guard (Afternoon Fort).',
      'You keep regular crafting materials from chests, ice barriers, and enemies. After the boss, choose one reward from up to eight slots: up to four Artifacts or Crystals found on the run and four choices from the boss. Stardust Rod, Royal Crown, Futsu no Mitama, Gravity Ring, Holy Ring, and four Lilty Memory Crystals (Rolf Wood, Knocfelna, Alan Gyle, and Donny Myrce) can appear in dungeon chests. The sixth new Artifact, Meteor Ring, is a boss reward instead.',
      'Get Ultimate Weapon scrolls as boss rewards, then take them to the Marr’s Pass Blacksmith with the materials and 65,000 Gil per weapon. For Clavats, Miasma Pit offers Twilight Weapon for Lunathorn and Dawn Weapon for Blaze Nova. For Yukes, Misty Mount Kilanda offers Smoldering Weapon for Queen Rouge, Gelid Weapon for Frost Magia, and Storm Weapon for Evil Keraunos.',
      'For Lilties, Moonlit Desert offers Sealed Weapon for Laevatein and Aurora Weapon for Daybreak. For Selkies, Foggy Swamp offers Garden Weapon for Faerie Tail and Paradise Weapon for Evergreen. Making any one of the nine weapons earns A New Power on PS4.',
      'There are 18 Memory Crystals to find here: four in chests, seven from The Goblin Festival’s boss rewards, and seven from Rainy Ruins’ boss rewards. Wear Curse +2 and Poison +2 for The Goblin Festival, then swap from Poison +2 to Petrify +2 for Goblin Lord. The boss offers a different set of Crystals based on your score and luck. Choose one per clear.',
      'For Rainy Ruins, wear Stop +2 and Slow +2. Bring a way to cast Gravity as soon as you enter, such as the Gravity Ring from Moonlit Desert or Misty Mount Kilanda. Bring Holy for Testament. Beating Testament earns Caravan of Great Might on PS4. Aim for high Bonus Points for a chance at Table D and Meteor Ring. Collect the seven Memory Crystals across different reward sets, including Table A for Sol Racht.',
    ],
    pickups: [],
    inlineEnemies: [
      'Giant Crab (Hard Mode)',
      'Great Malboro',
      'Orc Lord',
      'Goblin Lord',
      'Rottenheim',
      'Jack Moschet & Maggie',
      'Ice Golem',
      'Abyss Worm',
      'Lizard Queen',
      'Red Giant',
      'Green Dragon',
      'Antlion (Hard Mode)',
      'Testament',
      'White Mu',
      'Purple Ochu',
      'Red Gigas',
      'Purple Lamia',
      'Gold Behemoth',
      'Flower Cactuar',
      'Gigantuar',
      'Toxic Bomb',
      'White Bat',
      'Ghost Tonberry',
    ],
    storyModeEssential: false,
    editionOnly: 'remastered',
  },
];

export const HARD_MODE_DUNGEONS: HardDungeonEntry[] = [
  {
    id: 'hd-01',
    name: 'Falling Leaves Path',
    baseCounterpart: 'River Belle Path',
    boss: 'Giant Crab (Hard Mode)',
    recommendedResistances: 'Thunder +2 (main level) · Stop +2 (boss, if possible)',
    routeSteps: [
      'Open the 2 signpost chests for Raise and Cure, then take the left bank; prioritize Goblin spellcasters in each trio before killing the Mu at Gate 1 for the crescent key.',
      'Cross the bridge to Gate 2: freeze the Griffin + Goblin trio with Blizzara/Blizzaga, chase down fleeing White (Milky) Mus on the side hills for White Fur, and unlock Gate 2.',
      'Cross the broken bridge west for the riverside chest, skip Gate 3 (shortcut back to start), sweep the left dead-end chest at the upper signpost, and cross east then north to Giant Crab.',
      'Boss: Giant Crab is immune to Thunder and casts arena-wide Thundaga below 50% HP—tank with Thunder +2 / Stop +2 and burn it with Firaga.',
    ],
    chestAndEnemyDrops:
      'Chests: Stream Water, Hard Driftwood, Mythril, Orichalcum (chance). White Mus: White Fur (also in completion pool). Griffins: Griffin’s Wing.',
    dungeonArtifacts:
      'Rare base-game dungeon artifacts only (chance from chests, including Buckler; no Remastered-exclusive artifact).',
    completionPool:
      'Beginnings Weapon scroll (Chronicle weapons), Beginnings Armor scroll (Chronicle Mail, +2 Thunder Res), Beginnings Guard scroll (Chronicle guard gear, +2 Thunder Res), or White Fur (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-02',
    name: 'Toadstool Forest',
    baseCounterpart: 'Mushroom Forest',
    boss: 'Great Malboro',
    recommendedResistances: 'Fire +2 (main level) · Slow +2 & Poison +2 helpful (Ochus & boss)',
    routeSteps: [
      'Grab Raise and Cure from the right dead-end chests, then head west and paralyze Lizardman trios (caster/melee/javelin) and Magic Plants with Thundara.',
      'Touch the 4 Red-capped buff mushrooms along the trail (Haste west, STR north before the first bounce-cap pair, DEF down the southeast mushroom stairs, and MAG after bouncing back up) while ignoring the return-to-start bounce cap.',
      'Hop the final north spring cap for the Ochu chest, clear the Fire Bombs and Lizardmen to the west, and bring Fire + Clear + Phoenix Down into Great Malboro.',
      'Boss: Roast the 2 Ochu minions first with Fira/Firaga, use Great Malboro’s harmless vacuum inhalation to unload damage, and strafe sideways before ground spikes or breath.',
    ],
    chestAndEnemyDrops: 'Chests: Chipped Gear, Blaze Mushroom, Hollow Onyx, Mythril, Orichalcum (chance).',
    dungeonArtifacts:
      'Rare base-game dungeon artifacts only (chance from chests, including Buckler; no Remastered-exclusive artifact).',
    completionPool:
      'Empty Weapon scroll (Vanitas weapons), Empty Armor scroll (Vanitas Mail, +2 Fire Res), Empty Guard scroll (Vanitas guard gear, +2 Fire Res), or Blaze Mushroom (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-03',
    name: 'Miasma Pit',
    baseCounterpart: 'Mine of Cathuriges',
    boss: 'Orc Lord',
    recommendedResistances: 'Poison +2 · Petrify +2 (main level & boss)',
    routeSteps: [
      'Equip Petrify +2 (Heretical gear from Afternoon Fort) and Poison +2 (Dragon/Palladium gear from Pale Cave) before entering so Cockatrices and Toxic Bombs cannot lock you down.',
      'Area 1: Hit the minecart through Barricade #1 (grab Cure/Raise chests and the west upstairs catwalk Artifact chest), stand on Switch #1’s north plate to smash Barricade #2, fuse Haste (Life→Cure→Cure), hunt Ogres from range, and stand on Switch #2’s north plate to smash into Area 2.',
      'Area 2 & 3: Climb Area 2’s east and west stairs immediately to rain Haste-boosted -ga spells onto Cockatrices, Orcs, and the key-holding Ogre/Toxic Bomb from safety above; in Area 3 check the Platform 1 east chest, Platform 2 left-walkway chest, and pre-boss east Ogre chest (end-of-level Stardust Rod spot).',
      'Boss: Keep mid-range under Haste with -ga spells to bait Meteor casts, and sprint to the far corners when Orc Lord glows gold at ~15–20% HP to self-destruct.',
    ],
    chestAndEnemyDrops:
      'Ogres: Scarletite and Adamantite (chance; one guide reports Orcs for Scarletite). Chests: Golden Feather, Hard Shell, Adamantite, Electrum (chance).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Stardust Rod (MAG +4, Area 3 final-platform east spur chest), Holy Ring (MAG +1, Area 2 east catwalk chest), plus rare base artifacts including Cure Ring and Ultimate Pocket.',
    completionPool:
      'Clavat scrolls: Twilight Weapon (Lunathorn), Dawn Weapon (Blaze Nova), Lustrous Bird (Glorious Bird), or Golden Feather (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals:
      'Rolf Wood (Lilty ♂) — chance-based dungeon Artifact chest pickup in Area 1’s west catwalk room (not guaranteed every clear; competes for your single end-screen pick).',
  },
  {
    id: 'hd-04',
    name: 'The Goblin Festival',
    baseCounterpart: 'Goblin Wall',
    boss: 'Goblin Lord',
    recommendedResistances: 'Curse +2 · Poison +2 (main level) → Curse +2 · Petrify +2 (boss)',
    routeSteps: [
      'Open the Raise chest beside the opening Cerberus to fuse Holy immediately (mandatory for Dark Flans, Ghosts, Wraiths, and Shades), and pair with Blizzara/Thundara crowd stuns.',
      'Area 1: Climb the west hill to 3F, strike the summit and south skulls to unseal lower bone-cell chests, then head east past Cerberus and hit the skull above Tunnel B to enter Area 2.',
      'Area 2: Climb the north ramp and hit the middle 2 skulls to cross the lower gap west; strike the 2 blue skulls, loot the south tunnel chest, climb the top ridge to hit skulls #1, #3, and the final pair, then loop via Area 2 2F east back into Area 1 for the lone skull chest before slaying the summit Cerberus for the boss key.',
      'Boss: Defeat 6 Shades in the entry pen for the 2 bone-gate keys, swap to Curse +2 and Petrify +2 so Goblin Lord’s staff melee does zero damage, and stay glued to him across teleports.',
    ],
    chestAndEnemyDrops: 'Chests: Adamantite, Electrum (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts only (chance from chests, e.g., Aegis, Tome of Ultima; no Remastered-exclusive artifact).',
    completionPool:
      'Random completion reward pool across 2 score-weighted pools (Pool A: Amidatty, Hana Kohl, Jake, Tristan; Pool B: Amidatty, Fiona, Gurdy, Leuts Royce — 1 chosen per clear, NEVER all 7 in one run).',
    memoryCrystals:
      '7 random completion awards (multiple clears required): Gurdy, Leuts Royce, Amidatty, Fiona (Selkie), Jake, Tristan, Hana Kohl.',
  },
  {
    id: 'hd-05',
    name: 'Oblivion Village',
    baseCounterpart: 'Tida',
    boss: 'Rottenheim',
    recommendedResistances: 'Ice +2 · Poison +2',
    routeSteps: [
      'Strike glowing pink memory orbs to briefly rewind time into sepia and restore empty chests—always clear surrounding Skeleton trios first and open BOTH nearby chests before picking up items.',
      'Area 1: Hit the entrance orb for Raise/Cure, clear the north time-orb chests, cross the narrow natural bridge to get the southwest gate key from a Carrion Worm (burn altar vines with Fire) for two time-orb puzzles, then take the north exit key and sweep the east dead-end orb chests.',
      'Area 2: Burn the northwest membrane + time-orb simultaneously with Fira, then hug the right-wall maze (Ice Bomb key gate → inner time-orb → far-right membrane time-orb) and loot the pre-bridge south orb chest before killing the boss-gate Carrion Worm.',
      'Boss: Burn the 2 respawning Carrion Worm adds first, tank Rottenheim’s instant icy vortex with Ice +2, sidestep its shoulder needle barrage, and alternate Fira/Firaga with melee.',
    ],
    chestAndEnemyDrops: 'Chests: Damascus Steel, Diamond, White Coral, Mythril, Orichalcum (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts only (chance from time-orb chests; no Remastered-exclusive artifact).',
    completionPool:
      'Noble Weapon scroll (Acies weapons), Noble Armor scroll (Acies Mail, +2 Ice Res), Noble Guard scroll (Acies guard gear, +2 Ice Res), or Diamond (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-06',
    name: 'Dinner Party',
    baseCounterpart: 'Moschet Manor',
    boss: 'Jack Moschet & Maggie',
    recommendedResistances: 'Curse +2 · Ice +2',
    routeSteps: [
      'There are no regular enemies before the boss: open all 12 courtyard chests first to stock 2 copies of every Magicite type.',
      'Step on the tribe-crest switch outside the southwest door (the only open manor room) to loot Maggie’s Artifact/Material chests, and hit Maggie several times for bonus Material drops.',
      'Exit back into the courtyard with Curse +2 and Ice +2 equipped to trigger Jack Moschet.',
      'Boss: Phase 1’s 3 Ghost Tonberries and Phase 2’s Curse/Holyga-casting Maggie CANNOT be killed—ignore them completely, sprint outside Jack’s purple Ground Pound ring, and punish his slow Ice Breath with melee combos/Focus Attacks.',
    ],
    chestAndEnemyDrops: 'Chests & Maggie hits: Moonstone, White Veil, Electrum, Tiny Crystal (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts in Maggie’s room chests (no Remastered-exclusive artifact).',
    completionPool:
      'Copycat Moogle scroll (Pom-Pom Cloak, +2 Curse Res), Kupo Guard scroll (Moogle guard gear, +2 Curse Res), Moonstone, or White Veil (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-07',
    name: 'Frozen Sluice',
    baseCounterpart: 'Veo Lu Sluice',
    boss: 'Ice Golem',
    recommendedResistances: 'Ice +2 (main level) → Slow +2 (boss, if possible)',
    routeSteps: [
      'Leave Mog’s fur long and equip Ice +2 (Acies/Noble gear). Grab Cure at the entrance and Fire/Raise from the west Mu ambush to fuse Fira/Firaga.',
      'Cast Fire spells 3× on ice barriers to melt them (drops Stone Marker and Electrum; old drought basins stay frozen shut), and defeat the north Frost Bomb for Gate 1’s key.',
      'Past Gate 1, melt east detours to hunt Red Gigas for Time Shards and Artifacts, claim the second key from the west Skeleton squad (or third gate squad), melt north to the boss gate, and sweep the north reservoir Red Gigas + final chest before entering.',
      'Boss: Burn down the 2 Red Gigas adds first with Fira/Firaga, stay outside Ice Golem’s freezing laser and Slow gas, and pause movement to let its straight-line Fist Missiles whiff.',
    ],
    chestAndEnemyDrops:
      'Melting ice barriers: Stone Marker, Electrum (chance). Chests: Time Shard, Electrum (chance). Red Gigas: Time Shard and rare base Artifacts (chance).',
    dungeonArtifacts:
      'Rare base-game dungeon artifacts from chests and Red Gigas (e.g., Chicken Knife, Dark Matter, Heavy Armband, Ogrekiller, Rat’s Tail, Twisted Headband, Wonder Wand; no Remastered-exclusive artifact).',
    completionPool:
      'Silver Armor scroll (Valkyrie Mail, +2 Stop Res), Silver Guard scroll (Valkyrie guard gear, +2 Stop Res), Time Shard, or Stone Marker (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-08',
    name: 'Pale Cave',
    baseCounterpart: 'Selepation Cave',
    boss: 'Abyss Worm',
    recommendedResistances: 'Thunder +2 · Ice +2',
    routeSteps: [
      'Leave Mog’s fur long and wear Thunder +2 + Ice +2. Open the entrance Cure/Raise chests, kill the west Gigas for Blizzard to fuse Blizzara, and hit both glowing rocks simultaneously with a lunging Focus Attack across Gates 1 & 2 into Area 2 West.',
      'Sweep Area 2 West’s 4 chests (freezing Goblin squads and Electric Jellyfish with Blizzara), then take the south exit to Area 1’s 2nd floor.',
      'Ride Lift #1 down for the north chest, Lift #2 down for 3 chests (north/south Artifacts + southeast item), grab the 2 chests on the southwest platform, then ride Lift #3 down and head east into Area 2 East for the far-north chest and dual-rock boss gate.',
      'Boss: Freeze/kill the 3 Electric Jellyfish immediately with Blizzara, then hug the right wall to dodge Abyss Worm’s crimson breath and Slow Bubbles—burst with Focus Attacks or Fira during its harmless vacuum pull.',
    ],
    chestAndEnemyDrops: 'Chests: Dragon Scale, Dragon Eye, Electrum, Flower Seed (chance). Purple Gigas: Gigas Claw (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts only (chance from chests; no Remastered-exclusive artifact).',
    completionPool:
      'Palladium Armor scroll (Dragon Mail, +2 Poison Res), Palladium Guard scroll (Dragon guard gear, +2 Poison Res), Dragon Scale, or Dragon Eye (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-09',
    name: 'Afternoon Fort',
    baseCounterpart: 'Daemon’s Court',
    boss: 'Lizard Queen',
    recommendedResistances: 'Any +2 elemental defense (Fire most common) → Fire +2 (boss)',
    routeSteps: [
      'Equip +2 elemental defense (Fire +2 preferred against Firaga-casting Lizardman Mages and Purple Lamias), grab the entrance Cure/Raise chests, and stun Lizardman squads with Thundara.',
      'Right Key: Cross the east bridge, climb the rampart stairs past the Fire Bomb, and slay the northern Behemoth on the eastern rampart (Thundara stuns Behemoths) for Crescent Key #1.',
      'Left Key & Lamia Hunt: Climb the western rampart stairs past the Lamia and Lizardman trio to slay the western Behemoth for Crescent Key #2, then hunt all remaining Purple Lamias along the northern ramparts for Star Shards and Artifacts.',
      'Boss: Clear the 2 non-respawning Coeurls and stun respawning Firaga Lamias with Thundara; sidestep Lizard Queen’s lethal left-arm gauntlet impale and chip safely with 1–2 hit combos.',
    ],
    chestAndEnemyDrops:
      'Purple Lamias: Star Shard and rare base Artifacts (chance). Chests: Electrum, Black Slab (chance).',
    dungeonArtifacts:
      'Rare base-game dungeon artifacts from chests and Purple Lamias (e.g., Chicken Knife, Dark Matter, Giant’s Glove, Gold Hairpin, Rat’s Tail, Red Slippers, Twisted Headband; no Remastered-exclusive artifact).',
    completionPool:
      'Cursed Robe scroll (Heretical Robe, +2 Petrify Res), Cursed Guard scroll (Heretical guard gear, +2 Petrify Res), Star Shard, or Black Slab (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-10',
    name: 'Misty Mount Kilanda',
    baseCounterpart: 'Mount Kilanda',
    boss: 'Red Giant',
    recommendedResistances: 'Thunder +2',
    routeSteps: [
      'Trim Mog short and wear Thunder +2. Open the 2 dock chests (Raise/Cure), defeat the first Yellow Goblin group for Blizzard, and fuse Haste + Blizzara to freeze Goblins, Lava Mus, and Behemoths.',
      'Area 1: Loot the east Lamia/Thunder Bomb chest and the 2 west-spur Artifact chests, toss the water pot into the glowing pit to cross the bridge for the east cave chest, then take the westernmost passage into Area 2.',
      'Area 2: Cast Haste immediately and strike all 3 sword-carrying Goblins (1st at west entry, 2nd mid-slope northeast, 3rd at eastern boss entrance) so Red Giant gets zero spare swords, then clear the 3 Gold Behemoths and 3 central chests.',
      'Boss: Freeze the Behemoth minion and hit Red Giant simultaneously with Haste + Blizzara; stay close to avoid ranged blade whirlwinds and punish slow bare-handed tackles after his lone sword breaks.',
    ],
    chestAndEnemyDrops:
      'Chests: Abyss Eye, Electrum, Kilanda Sulfur (chance). Gold Behemoths: Regal Horn and Adamantite (chance).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Gravity Ring (MAG +1, Area 1 west-spur chest), Royal Crown (DEF +3, Area 2 northeast chest by the eastern boss entrance), plus rare base artifacts including Fire Ring and Sun Pendant.',
    completionPool:
      'Yuke scrolls: Smoldering Weapon (Queen Rouge), Gelid Weapon (Frost Magia), Storm Weapon (Evil Keraunos), or Lustrous Sallet (Glorious Helm) (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals:
      'Knocfelna (Lilty ♂) — chance-based dungeon Artifact chest pickup on Area 2’s northwest side path (not guaranteed every clear; competes for your single end-screen pick).',
  },
  {
    id: 'hd-11',
    name: 'Foggy Swamp',
    baseCounterpart: 'Conall Curach',
    boss: 'Green Dragon',
    recommendedResistances: 'Fire +2 (main level) → Poison +2 · Petrify +2 (boss)',
    routeSteps: [
      'Leave Mog’s fur long and wear Fire +2 (plus Poison +2 if possible) for the swamp; grab the entrance Cure chest, get Raise/Thunder from the first Red Lizardman squad, and run Haste + Thundara + Food.',
      'Area 1: Cross the west reed planks into the open marsh and sweep all 4 chests (southwest → west Purple Ochu → northeast → north) while hunting Purple Ochus for Rainbow Stones; exit northwest.',
      'Area 2 & 3: Take Fork #1 left for an Artifact chest, Fork #2 left across the Daemon’s Court log bridge for another Ochu, Fork #4 north for Materials, and the pre-Area-3 long west/south U-path chest (Futsu-no-Mitama spot). In Area 3, hug the left coastline past the Ochu for the final Artifact chest.',
      'Boss: Swap to Poison +2 and Petrify +2! Green Dragon is solid (no Holy needed) and weak to Fire—stay past the plank midpoint when it closes in, cast Haste, and follow up with Fira.',
    ],
    chestAndEnemyDrops:
      'Chests: Hope Shard, Adamantite, Electrum, Angel’s Tear, Devil’s Claw, Jade, Remedy, Ruby (chance). Purple Ochus: Rainbow Stone plus 5 base scrolls — Angel Kit, Daemon Kit, Soul of the Dragon, Tome of Sorcery, and Zeal Kit (chance).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Futsu-no-Mitama (STR +7, Area 2 long southern reed-path chest), Holy Ring (MAG +1, Area 2 first left-fork chest), plus rare base artifacts including Blizzard Ring and Life Ring.',
    completionPool:
      'Selkie scrolls: Garden Weapon (Faerie Tail), Paradise Weapon (Evergreen), Lustrous Belt (Glorious Belt), or Rainbow Stone (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals:
      'Donny Myrce (Lilty ♂) — chance-based dungeon Artifact chest pickup in Area 1’s southwest swamp corner by the Ochu (not guaranteed every clear; competes for your single end-screen pick).',
  },
  {
    id: 'hd-12',
    name: 'Moonlit Desert',
    baseCounterpart: 'Lynari Desert',
    boss: 'Antlion (Hard Mode)',
    recommendedResistances: 'Ice +2',
    routeSteps: [
      'Trim Mog short and wear Ice +2 against Blizzaga-casting Gigantuars and swift Flower Cactuars; grab Cure at the start, get Raise/Cure/Fire at Quicksand Pit A’s Skeletons, and fuse Haste + Fira.',
      'Area 1: Sweep northwest past Pit B’s Gigantuar and Flower Cactuar to the north and west-ribcage cave chests, ride Pit B to the southeast Artifact chest, ride Pit C back for its north Artifact chest, hunt remaining Flower Cactuars, then jump into Pit D.',
      'Area 2 & 3: Loot both cactus-adjacent chests in Area 2 (southeast spur and west spur) before pushing northeast to Area 3; detour east past the boss pit to the dead-end chest before entering the pit.',
      'Boss: Clear 3 Cactuar waves (3 Tiny → 3 regular → 3 Gigantuar) with Haste + Fira to drain the sand, roast the Flower Cactuar assistant first, and stay off Antlion’s front arc.',
    ],
    chestAndEnemyDrops:
      'Flower Cactuars: Gold Needle, Adamantite (chance). Gigantuars: Remastered-new Zen Crafting scroll (crafts Yuke-only Wiseman’s Soul at Shella for 50,000 Gil with Dweomer Spore + 2× Abyss Eye + Gold Needle), plus 5 base scrolls — Designer Goggles, Fashion Kit, Designer Glasses (one guide lists Healing Kit), Secrets of Speed, and Secrets of Wisdom. Chests: Electrum, Dusk Sand, Pressed Flower, Remedy, Tiny Crystal, White Silk (chance).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Gravity Ring (MAG +1, Area 1 west cave chest), plus rare base artifacts including Thunder Ring.',
    completionPool:
      'Lilty scrolls: Sealed Weapon (Laevatein), Aurora Weapon (Daybreak), Lustrous Gloves (Glorious Gauntlets), or Dusk Sand (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals:
      'Alan Gyle (Lilty ♂) — chance-based dungeon Artifact chest pickup on Area 2’s southwest cactus spur (not guaranteed every clear; competes for your single end-screen pick).',
  },
  {
    id: 'hd-13',
    name: 'Rainy Ruins',
    baseCounterpart: 'Rebena Te Ra',
    boss: 'Testament',
    recommendedResistances:
      'Stop +2 · Slow +2 (main level) + pre-existing Gravity source (e.g., Gravity Ring); swap to matching +2 elemental resistance during Testament’s -aga spells',
    routeSteps: [
      'Mandatory prep: Equip Stop +2 (Valkyrie/Silver gear) and Slow +2, and bring a pre-existing Gravity source (e.g., Gravity Ring) to ground 4-unit Flying Squads (kill White Bat → Mosquito → Dark Ahriman → Tiny Abaddon). Watch for randomized Mimics beside nearly every chest.',
      'Area 1: Ground the northwest ruined-district White Bat for Key #1, carry it to the northeast gate for Key #2 + an Artifact chest, unlock the west gate, weight the 2 plates with Chalice + player, and enter Area 2 West.',
      'Area 2: Clear Blizzard → Fire → simultaneous double-orb locks (Firaga + Blizzard + 2 melee hits) → north white-orb Artifact chest → east Thunder orb. Take Thunder damage on the east panel, get burned across all 4 Fire panels, use the Chalice Up-switch timer on the moving wall to grab Key #3 on the upper-right ledge for the central north gate, then exit southeast via Blizzard (left) + Fire (right) panels.',
      'Boss (Testament): Open the west stairs plate, step on the pyramid roof plate, and cast Holy on the upper-left white orb to unlock the final southwest Artifact chest before entering the pyramid. Freeze or paralyze the Death Knight, hit both arena orbs with magic to drop Testament’s shield, cast Holy to make it solid, swap into +2 elemental resistance for the two -aga spells it favors, and aim for high Bonus Points for Table D.',
    ],
    chestAndEnemyDrops: 'Chests: Electrum, Adamantite (chance; watch for Mimics!).',
    dungeonArtifacts:
      'Rare base-game dungeon artifacts only in chests (e.g., Ribbon, Masamune, Save the Queen). Meteor Ring is NOT a dungeon chest pickup!',
    completionPool:
      'One random score-tiered table (A–D) appears when you clear the dungeon; choose one reward. Table A: Hurdy, Sol Racht, Leonamiel, Bal Dat. Table B: Hurdy, Black Knight, Leonamiel, Bal Dat. Table C: Lulie, Black Knight, Leonamiel, Princess Fiona (two guides—Japanese Game8 and Guide Strats—list Lulie in slot 1, while English Game8 lists Hurdy). High-score Table D: Meteor Ring (MAG +1, permanent Meteor), Lulie, Leonamiel, Princess Fiona (higher Bonus Points improve your odds, with no fixed point cutoff published).',
    memoryCrystals:
      'Seven crystals across Tables A–D: Hurdy, Black Knight, Leonamiel, Bal Dat, Lulie, Princess Fiona (Clavat), and Sol Racht (Table A only). Repeat clears for different tables.',
  },
];
