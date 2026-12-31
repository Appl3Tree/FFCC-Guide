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
    regionAndStream: 'Tipa Peninsula · Open (No Miasma Stream Barrier)',
    hotspots: 'Water · Wind',
    cutoffWarning:
      'Day 1 Town Setup: Before departing Tipa, create characters covering all 4 mandatory production trades (Alchemist, Blacksmith, Tailor, Merchant). Family Trade and Tribe choices are permanent, and you must speak to every father once per year to reach Lv. 3 shops by Year 4 and Alchemist Ranks 11–12 by Years 12–13.',
    editionDelta: {
      remastered:
        'Remastered displays map, chest, and monster overlays directly on-screen without a GBA, and adds Storage Mog just past Tipa’s entrance bridge for sharing scrolls, materials, food, and Gil.',
      gcn2003:
        'GameCube splits map/radar/chest intel across GBA Link Cable screens in co-op, and requires 2+ GBAs to transfer items between your 8 Tipa characters.',
    },
    summary:
      'Your caravan’s inaugural Myrrh run along Tipa Peninsula’s riverbanks. Complete Stiltzkin’s field tutorial for Novice Caravan, grab Tipa’s hidden village stamp and Port Tipa’s cave nest, and collect your first permanent Artifact and Moogle Stamp.',
    steps: [
      'In Tipa, create your main adventurer and three other residents covering Alchemist, Blacksmith, Tailor, and Merchant. Speak to each father with his character and check behind the village Crystal for Stamp #19. Complete Stiltzkin’s world-map tutorial, then check Port Tipa’s slope cave for Stamp #7.',
      'Entrance: Take the left bank. Pick up the Phoenix Down from the first Goblin and Fire from the Hedgehog Pie. The Goblin at the first north gate drops a crescent key; carry it to the pedestal. Before crossing, follow the water south of the gate to attune to Water and open the Cure chest. Check the early scroll chest on the left-bank detour as well.',
      'Across the first bridge: Lure the Goblins and Chieftain away from the “Lots of Monsters” fork one at a time. Set aside the second key and open the southeast scroll chest. Follow the river downstream to the Wind Hot Spot. The two halves of the optional entrance drawbridge each need both pressure plates held; solo, use the Chalice on one plate and stand on the other. Keep Water for the Year 1 stream.',
      'Stamp detour: From the Wind Hot Spot, take the uphill branch away from the river. Clear the Mu and Hedgehog Pie at the chest, take the Artifact (such as Silver Spectacles), and examine the boulder behind it for Stamp #22. Return to the second gate and use the Goblin’s key.',
      'Past Gate 2: Defeat the Mu ambush, then check both uphill branches for scrolls. Cross the broken bridge west and turn upriver for Life Magicite. The Mu further downriver drops the key to Gate 3, but that is only a shortcut back toward the entrance.',
      'Follow the west bank north through the last Goblin and Mu groups. At the sign, take the left dead end for a final scroll chest, then cross the bridge east to the second Water Hot Spot. Turn left and head upriver to Giant Crab. After the clear, choose one Artifact to keep; then use Water to cross into Iron Mine Downs.',
    ],
    pickups: [
      {
        id: 'ms-22',
        name: 'Moogle Stamp #22 — River Belle Path',
        location: 'Past first key gate, southeast shore then up the bluff behind a rock and chest',
        category: 'stamp',
      },
    ],
    inlineEnemies: ['Giant Crab'],
    boss: {
      name: 'Giant Crab',
      climateAndMog: 'Temperate; paint Mog red for Fire fusion support.',
      keyAttacks: 'Claw swipes, leaping slam, Slow bubbles, and Thunder spells.',
      recommendedFusion: 'Fira (Fire×2) with Cure; Thunder is ineffective against the crab.',
      strategy: [
        'Kill the Mu add first and again if it returns. Move across the boss’s front, rather than straight away, to lose the tracking bubbles.',
        'Flank the crab while it casts Thunder and counter with Fire or a Focus Attack. Give its later wide Thunder casts more room.',
        'For the top Cycle 1 solo reward set, aim for 149+ Bonus Points; an eligible set is not a guaranteed roll.',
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
      'Follow the spring-cap route through Iron Mine Downs’ forest. Bring back one Artifact, such as Earth Pendant if offered, and leave the Chalice on Water until you reach the mine.',
    steps: [
      'From the entrance go left, defeat the Carrion Worm for Cure and check the chest just south of the path. The first low platform is inaccessible in Cycle 1; a new mushroom opens its chest branch in Cycle 2.',
      'Take the Hell Plant side of the fork, then sweep the Gremlin side if farming. Use Fire on poison-spitting Hell Plants and Blizzard on Slow-inflicting Gremlins. Keep Clear handy for either ailment.',
      'Ride the first spring cap to the upper ledge. Ground the Ahriman with Gravity if you can and check the chest beside it. Head south to the first Water Hot Spot, then east past the shortcut mushroom back to the entrance; do not bounce down unless you mean to leave.',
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
    inlineEnemies: ['Malboro'],
    boss: {
      name: 'Malboro',
      climateAndMog: 'Temperate forest; paint Mog Red (Fire) to fuse Fira quickly.',
      keyAttacks: 'Bad Breath and other status attacks, tentacles, inhaling pull, and Hell Plant adds.',
      recommendedFusion: 'Fira (Fire×2) or Flamestrike (Fire + unequipped weapon), plus Clear.',
      strategy: [
        'Use Fire on the Hell Plant adds before they pin you in place. Later-cycle Stone Plants need physical attacks instead.',
        'Move sideways out of Bad Breath and cure Poison or Slow with Clear. The inhaling pull itself does not damage you; use it to prepare a counterattack.',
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
      'End-of-Year 1 Mandatory Check: Taking Myrrh Drop #3 returns you to Tipa and advances the calendar to Year 2. Verify all 4 mandatory production trades (Alchemist, Blacksmith, Tailor, Merchant) exist and talk to every father before leaving Tipa in Year 2 so Alchemist Rank 1 (Iron Armor) triggers on schedule!',
    summary:
      'Cross the Year 1 Water Miasma Stream into Iron Mine Downs and visit Marr’s Pass (grabbing its 1-stamp Moogle Nest ms-13 for an instant Stamp Set 5 reward) before delving into the minecart rails of Cathuriges.',
    steps: [
      'In Marr’s Pass, check under the stairs west of the Blacksmith for Stamp #13 (completes Set 5) and forge a weapon or shield if needed. In Cathuriges, trim Mog short if you plan to explore and use the Fire Hot Spot in the room left of the starting track before leaving Area 1.',
      'Area 1, initial rail: Strike the cart, follow it to the planks by the Orc and hit it again to break the first barricade. Loot the northeast chest in the open room before moving the cart onwards. On Cycles 2–3 also check the stairs off the Fire Hot Spot room.',
      'Rail switch #1: Step on the north plate beside the fork, then strike the cart toward the north barricade. Follow it through the tunnel, hitting it along the track whenever it stops. Defeat the Orcs at the Clear chest and take out the Ogre before working the second switch.',
      'Rail switch #2: At the next pair of plates, select north again and hit the cart through the last barricade. If you send the cart down the wrong track it returns to the start. In Cycles 2–3, check the southwest passage for two scroll chests before moving on.',
      'Area 2: Leave the rails. Sweep southwest for Life, east for Cure, and behind the central Fire Bomb for the gil chest. In Cycles 2–3, climb the stairs to the catwalk treasure. Defeat the northern Ogre and place its crescent key at the gate to Area 3.',
      'Area 3: Follow the suspended track north over three platforms. Open the Clear chest on the first and check the Artifact chest on the second; follow the southwest rail from there to Stamp #2. Backtrack to the second platform, continue north past the casting Orc and check the final Artifact chest on the right before entering Orc King’s arena.',
      'With Fire already set for Year 2, take Myrrh Drop #3 after the fight. The third drop returns the caravan to Tipa; speak to the four production fathers before heading back out.',
    ],
    pickups: [
      {
        id: 'ms-02',
        name: 'Moogle Stamp #2 — Mine of Cathuriges',
        location: 'Final area, southwest minecart rail path past the second platform',
        category: 'stamp',
      },
    ],
    inlineEnemies: ['Orc King'],
    boss: {
      name: 'Orc King',
      climateAndMog: 'Warm mine interior (Short fur helps on long runs); paint Mog Blue (Blizzard) for Freeze setups.',
      keyAttacks: 'Overhead blow, spinning swing, Fire spells, and recurring Orc reinforcements.',
      recommendedFusion: 'Blizzara for crowd control; Cure and Focus Attacks for the boss.',
      strategy: [
        'Thin the Orc reinforcements so they do not interrupt casts or flank you.',
        'Stay out of the spin and counter while the King is dizzy or winding up a spell. If he starts glowing for self-destruct, move well out of range.',
        'For Ultimate Pocket in Cycle 3, aim for the top bonus-point reward bracket and select it on a clear when offered.',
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
    summary:
      'Goblin Wall opens north of Tipa in Year 2. Its Fire Hot Spot lets you enter Iron Mine Downs if you did not set Fire at Cathuriges.',
    steps: [
      'Talk to the four production fathers in Tipa (Alchemist Rank 1: Iron Armor). At Goblin Wall’s entrance, clear the Goblin and Flan ahead and the Mage and Bat on the right. Climb the western ramp; keep Fire for the Flans and Goblins.',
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
    inlineEnemies: ['Goblin King'],
    boss: {
      name: 'Goblin King',
      climateAndMog: 'Temperate stone fortress; keep Cure and Clear ready against status magic.',
      keyAttacks: 'Teleport, staff swipe, Thunder spells, poison cloud, and Goblin reinforcements.',
      recommendedFusion: 'Quick Focus Attacks or Holy (Element→Life), with Cure and Clear.',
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
      'Cycle 1–2 Loot Note: Tida’s Shiny Shard is restricted to Cycles 1–2 (aside from rare caravan events). Grab it before advancing Tida to Cycle 3. Keep Mog’s fur Long for Tida’s cold ruins.',
    summary:
      'Retune to Water in Mushroom Forest to reach the Vale of Alfitaria. Visit Alfitaria for Stamp #15 and gear services, then enter abandoned Tida. The west-bank Jegon River stamp waits until the ferry crosses in Year 3.',
    steps: [
      'Keep Mog’s fur long. From the entrance take the west chest for a Phoenix Down and the short north branch for Clear; then follow the long east alley for Fire from the Gremlin and Cure from the Carrion Worm.',
      'Area 1, lower alleys: Cross the narrow land bridge and descend the ramp. A Bomb drops the first key. Burn the vines off the southwest pedestal with Fire, open the gate, clear the Skeletons and take the two chests. Leave the room and continue southeast to the Earth Hot Spot and two more chests; examine the ruined house for Stamp #3.',
      'Area 1, north exit: Backtrack to the ramp and go north to the next locked gate. Defeat the Worms and Bomb for the second key, but check the eastern dead end for the chest behind the Skeletons before entering Area 2.',
      'Area 2, Earth Hot Spot: Burn the left membranes for a chest; the middle branch is an enemy dead end. Use the right-hand membrane for the maze. Fire barriers grow back, so bring Mog and the Chalice through before they close.',
      'Area 2, residential alleys: Keep to the right wall for the full chest route. Take the key from one of the two Bombs, burn the pedestal vines, and loot both chests beyond the gate. Back on the right wall, burn through the next membranes for a far-end Artifact chest. Hugging the left wall instead skips these treasures and reaches the field faster.',
      'Cross the Hell Plant field to the northwest bridge. Before crossing, burn the south membrane for one scroll chest and check the branch to the left for another. Cross the bridge, get the final key from a Carrion Worm, clear the pedestal vines and open Armstrong’s gate. Use Earth for the Year 2 stream to Veo Lu before finishing the run.',
    ],
    pickups: [
      {
        id: 'ms-03',
        name: 'Moogle Stamp #3 — Tida',
        location: 'Area 1, ruined house in the southeast clearing by the Earth Hot Spot and two chests',
        category: 'stamp',
      },
    ],
    inlineEnemies: ['Armstrong'],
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
      'A Year 2 alternative for the Myrrh quota, with a stamp and Fire and Water Hot Spots. The manor doors use rotating tribe crests, not keys. Clear the Tonberry Chefs to start the courtyard boss fight.',
    steps: [
      'Pick up Life from the left entrance chest and check the right side for Cure. Each door plate cycles through the four tribes. Stand on it when your character’s crest is shown; use the matching plate inside to reopen the door on the way out.',
      'Start at the southwest door: Check Maggie’s bedroom for a scroll chest and the Water Hot Spot, then cross to the southeast storeroom for the Gremlin, the first Chef and its chest. Use two different elements to ground the courtyard Gargoyles with Gravity; Coeurls can drop Chocobo Pocket.',
      'Work clockwise up the east wing: Clear the kitchen (three Chefs), then search behind the furniture in the northeast parlor for the hidden Chef. Check that room’s chest and Fire Hot Spot. Neither Hot Spot is the Unknown Element.',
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
    inlineEnemies: ['Gigas Lord & Maggie'],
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
    hotspots: 'None',
    summary:
      'Cross the Year 2 Earth Stream to Veo Lu and visit Shella for Stamp #14. Follow the full-water gate route on your first run. A clear now does not prevent the Year 5 drought; return then to revive the Pumpflowers or wait until Year 8 for the river to refill.',
    steps: [
      'Leave Mog’s fur long. Check the chest west of the entrance for a Phoenix Down. At the first fork take the north spur to the switch: set the Chalice on it, take the key from the spout to the southeast, then bring the Chalice over if the miasma makes you drop the key. Take the key to the south gate.',
      'After Gate 1, take the west chest among the trees and the east chest at the dead end. At the next pump you can open a shortcut toward the boss. For the fuller route, continue southeast along the pool to the chest guarded by the Toad, Lizardman and Ice Bomb; then return west and use the next pump and key to cross the outer sluice.',
      'At the boss approach, clear the Flan, Lizardmen and Griffin. Use the eastern switch to raise the last key, bring it west to the boss-door pedestal, and keep the Chalice with you when fetching it. Before entering, take the north path around the reservoir and examine the right cliff for Stamp #11. The Griffins are a source for the Blizzard Ring.',
      'Defeat Golem for Myrrh and choose an Artifact if offered. The water will still disappear at the start of Year 5. During the drought, collect the newly exposed basin chests before restoring the water, and use Life (Raise) on the six wilted Pumpflowers, not weapon strikes.',
      'Drought route, Pumpflowers 1–3: From the entrance go south, then follow the north branch west to the exposed upper basin. Loot it and revive the plant inside (#1). Return to the upper path and go west then south to the first key switch; revive its plant (#2), raise the key and use the south gate. Take the stairs into the next dry basin to loot it and revive the plant on its east side (#3).',
      'Drought route, Pumpflowers 4–6: Climb back up and go west to the next pedestal; its plant is just south on the left (#4). Continue south and then west to the far gate, revive its plant (#5) and use its key. Follow the left edge north to the last wilted plant (#6), then use the last switch if continuing to Golem. Restoring all six brings back the Jegon ferry; earning another Myrrh Drop is not required.',
    ],
    pickups: [
      {
        id: 'ms-11',
        name: 'Moogle Stamp #11 — Veo Lu Sluice',
        location: 'Follow the north path from the boss door around the reservoir, then check the cliff on the right',
        category: 'stamp',
      },
    ],
    inlineEnemies: ['Golem'],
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
      'Take the Jegon River ferry to the Fields of Fum (grabbing town stamp ms-20 along the east perimeter wall) and descend into Selepation Cave’s switch-operated elevator caverns.',
    steps: [
      'Talk to the production families in Tipa (Alchemist Rank 2: Warrior’s Weapon). Take the Jegon ferry in Year 3, check the west bank for Stamp #21, and visit Fields of Fum for Stamp #20. Leave Mog’s fur long.',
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
    inlineEnemies: ['Cave Worm'],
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
    hotspots: 'None',
    cutoffWarning:
      'Get Eyewear Techniques in Daemon’s Court while it is still in Cycle 1 or 2. When Myrrh regrows after the second harvest, the dungeon advances to Cycle 3 and the chest’s scroll changes to Designer Glasses. Finish farming before collecting four more drops elsewhere; local cycles never go back down.',
    summary:
      'From Fields of Fum, sweep the ramparts and courtyard for the two roaming key carriers, a Cycle 1–2 scroll, and the bridge detour that opens treasure in Conall Curach.',
    steps: [
      'Start with the Magicite chest east of the entrance. Take the stairs to the west catwalk for Cure, then the stairs on the other side of the boss gate for Life. Put an element before Life to make Holy for Wraiths. Blizzard controls the Lizardman groups, and the catapults let you hit groups before closing in.',
      'On the east side of the arena, check the raised walkway and the ground beside the wooden platform. Loot the scroll chest near the north side of the arena scaffolding for Eyewear Techniques in Cycles 1–2, then circle behind the arena and examine under the wooden walkways for Stamp #9.',
      'Sweep the west, north and east ramparts for their chests, including both ends of the east wing and the two chests on the north wall. Look for two fast, gold-marked Lizardmen along the ramparts or east of the canal; their positions can vary. Cross the canal on the south stone bridge, not the north wooden bridge.',
      'Optional Conall Curach shortcut: Kill the Fire Bomb on the eastern wooden bridge and let its explosion break the bridge. Exit to the world map and do it again on a second visit. The debris creates a path to the Selkie graves and two chests in Conall Curach.',
      'Carry both crescent keys back to the pedestals at the central arena door. Finish the chest route and pick up the Cycle 1–2 scroll before entering; Aegis is a top-bracket clear reward on Cycle 3, not guaranteed loot.',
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
    inlineEnemies: ['Lizardman King'],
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
    hotspots: 'None (Volcanic Climate — Trim Mog’s Fur Short!)',
    summary:
      'Sail to the volcanic island of Mount Kilanda. Talk to all Tipa fathers at the start of Year 4 first—Blacksmith, Tailor, and Merchant hit Lv. 3 this year, and Alchemist Rank 3 awards Flame Armor!',
    steps: [
      'Start Year 4 in Tipa by talking to all 4 production fathers: Blacksmith, Tailor, and Merchant reach Lv. 3 (unlocking Dark Sphere & Ultimite in the shop!), and Alchemist Dad grants Flame Armor (Rank 3).',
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
    inlineEnemies: ['Iron Giant'],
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
    hotspots: 'None (Cold Swamp — Long Fur on Mog!)',
    cutoffWarning:
      'Get the Eternal Armor scroll (crafts Eternal Mail) from the armor-scroll chests in Cycle 1 or 2. Check for it before leaving the dungeon and before harvesting four more drops elsewhere after Conall Curach’s second harvest. Its Cycle 3 chest pool no longer contains it (Lynari Desert Cycles 1–2 is the only other base dungeon fallback).',
    summary:
      'Trudge through the eerie misty bog of Conall Curach. Pack Life + Element Magicite (or Holy Ring in Remastered postgame) to break Dragon Zombie’s undead defenses and watch for De Nam’s letter chain.',
    steps: [
      'Attune to Water before the Year 4 ferry route through the Plains of Fum into Rebena Plains. Leave Mog’s fur long. For the Missing Princess chain, start in Alfitaria; the later Marr’s Pass encounter is on an odd year.',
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
    inlineEnemies: ['Dragon Zombie'],
    boss: {
      name: 'Dragon Zombie',
      climateAndMog: 'Cold swamp — Long fur on Mog! Paint Mog Red (Fire) to pair with Life for Holy or Fira.',
      keyAttacks: 'Breath and sweeping attacks from off the planks, with Stone Sahagins interrupting you on the narrow walkways.',
      recommendedFusion: 'Holy (Element→Life) for the Dragon Zombie; Cure and Clear for the party.',
      strategy: [
        'Kill the Stone Sahagin adds so you can move between the platforms. Cast Holy on the spectral dragon instead of chasing it with melee attacks.',
        'Keep moving across the planks to avoid its line attacks; heal from the far end of a platform when it pulls away.',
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
    hotspots: 'None (Cold Ruins — Long Fur on Mog!)',
    summary:
      'Rebena Te Ra uses three different locks: weighted plates, elemental spell orbs, and panels triggered by taking matching damage. Bring Holy for the Lich and look for Ribbon in the Cycle 3 top reward set.',
    steps: [
      'Area 1: Attack suspicious paired chests near the entrance to expose Mimics; the real chests supply Life and elemental Magicite. Put an element before Life for Holy against the Ghosts. In the southwest ruins, find the Sonic Bat at the northwest corner and take its crescent key.',
      'Use that key on the northeast gate first for the full chest route. Inside, take the path southwest alongside the pyramid for an Artifact and the second key. Carry it back to the western gate; hold one pressure plate with the Chalice and stand on the other. Check the Life chest behind the barrier, then take the west northbound passage into Area 2.',
      'Area 2 west: Take the first chest, hit the blue orb with Blizzard and the red orb beyond it with Fire, and strike each orb with your weapon after its shield drops. Loot the Cerberus room. Disable the twin Fire/Blizzard orbs together: split casts in co-op, or solo land a slow -ga cast on one and a quick opposite-element cast on the other, then strike both before they reset.',
      'Take the chest left of the double gate. Cast through the next barrier at the white orb, identify the real chest among the Mimics, then return to the double gate and disable the east orb with Thunder and a strike. For the center branch’s scroll chest, enter Area 2 from Area 1’s center passage and take the left alcove first; proceed by letting the Skeleton Mages hit you on the blue Blizzard panel, then the red Fire panel.',
      'Area 2 east: At the north key gate, detour east and let the nearby Skeleton Mage hit you with Thunder while on the purple panel. At the four-panel gate, remove gear that prevents burning, let the Fire Skeleton ignite you, and run across all four panels before the burn ends. Keep the caster alive until the gate opens; check the chest just right of the gate.',
      'Moving-wall puzzle: Ride the left block up to reach the wall controls, lower the right wall and check the chest across it. The crescent key is high on the right. In co-op have one player operate the lift while another stands on the right block. Solo, leave the Chalice on the top Up switch; use the lower controls to send the wall down, then run around onto the right block before the Chalice raises it again. Retrieve the Chalice and carry the key back to the central north gate for Stamp #16 and its Artifact chest.',
      'Exit circuit: Back at the four-panel gate, go south. Let the Skeleton Mages trigger the two exit panels with Blizzard on the left and Fire on the right. Return to Area 1, step on the shortcut plate down the stairs, then go back up and cross the rubble to the pyramid roof. Step on the roof plate to open the arena at its base.',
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
    inlineEnemies: ['Lich'],
    boss: {
      name: 'Lich',
      climateAndMog: 'Cold ruins — Long fur on Mog! Mandatory Holy setup (Element→Life).',
      keyAttacks: 'Shield powered by two arena orbs, electrical storm, falling rock and Skeleton adds.',
      recommendedFusion: 'Holy (Element→Life, not Life→Element), one elemental spell or ring, and Cure.',
      strategy: [
        'Clear the Skeleton, then cast elemental magic at both arena orbs to disable the barrier. Holy will not bypass that shield.',
        'Once the shield is down, cast Holy to make the Lich corporeal and follow with Focus Attacks or more Holy. If the shield returns, disable the orbs again; retreat when the electrical halo appears.',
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
    hotspots: 'Earth · Unknown (Mystery / Holy) Element — Crosses EVERY Miasma Stream',
    summary:
      'Sail from Leuda (grabbing town stamp ms-23 behind the purple tent) into the scorching dunes of Lynari Desert to perform the mandatory 5-spell Unknown Element sequence that unlocks the Abyss.',
    steps: [
      'Take Tristan’s Year 5 ferry to Lynari Isle and visit Leuda first: trim Mog short and check behind the northwest purple tent for Stamp #23. In the desert, pick up elemental Magicite from the Scorpions near the entrance sandfall and Cure from the Lamia by the first quicksand pit.',
      '1 — Thunder: Pass the first quicksand pit and work north beyond the Zu. Check the isolated chest and the one southeast of it. Pass the three rocks for now and cast Thunder on the larger cactus north of them; the camera confirms the hit.',
      '2 — Gravity: Follow the north boundary east to the ruined tent. Fuse two different elements and cast Gravity on the tent.',
      '3 — Fire: Follow the eastern boundary south past two sandfalls and a Zu to the mushroom-shaped rock near a quicksand pit. Cast Fire and check the nearby chest.',
      '4 — Blizzard: Return to the three rocks just southeast of the cactus. Cast Blizzard on the smallest, then the middle, then the largest rock; wait for the confirmation.',
      '5 — Holy: Head south toward the entrance, keeping to the west edge past the pit. Look for the newly bloomed flower near the bones; a Scorpion south of it can supply Life. Cast Holy (Element → Life, not Life → Element) on the flower and place the Chalice on the Unknown Hot Spot. Do not overwrite that attunement at the Earth Hot Spot; Unknown crosses every stream.',
      'Northwest chest loop: Follow the west edge north to the chest near a sand pit, then turn southwest at the next branch. By the Earth Hot Spot, take the east chest behind the Lamias, then follow the west branch south and break the plants outside the little cave. Open the Artifact chest and examine behind it for Stamp #5.',
      'Area 1 quicksand route: The northwest pit by the chest sends you to the southeast loot pocket. Open its chest and the guarded chest south of it, then use the pit to the west to return near the mushroom rock. The far southeast pit near that rock is the exit to Area 2.',
      'Area 2: Head north past Sand Sahagins and the Chimera. Check the northwest scroll chest first, then take the northeast branch through breakable plants. Strike the cactus south of the Hot Spot for an Artifact. Continue north, sweep west for the next chest and the second breakable cactus, then return to the fork and break the north barrier to Area 3.',
      'Area 3: Follow the rim east past the huge boss basin to the dead-end cactus. Break it for a chance at Cactus Flower on a return visit; bring it to Tristan for a ferry discount if it drops. Backtrack to the basin, descend and clear successive Scorpion waves to drain the sand and expose Antlion.',
      'After the fight, collect Myrrh and choose one offered Artifact. Return via Leuda to Port Tipa. If the Jegon ferry is stopped, use Unknown to reach Veo Lu Sluice and revive its six Pumpflowers before taking the ferry toward the final region.',
    ],
    pickups: [
      {
        id: 'ms-05',
        name: 'Moogle Stamp #5 — Lynari Desert',
        location: 'Area 1, northwest near Earth Hot Spot, south into cave behind a treasure chest',
        category: 'stamp',
      },
    ],
    inlineEnemies: ['Antlion'],
    boss: {
      name: 'Antlion',
      climateAndMog: 'Hot desert — Short fur on Mog! Paint Mog Blue (Blizzard) for Freeze.',
      keyAttacks: 'Frontal pincers, petrifying sand breath, a close shockwave and late twin beams; Scorpion adds.',
      recommendedFusion: 'Blizzard spells or Focus Attacks from the side, with Cure and a Phoenix Down.',
      strategy: [
        'Clear the Scorpion adds and avoid the front of the Antlion, especially when it inhales for sand breath.',
        'Step out when it drives its pincers down for a shockwave, then return to the flank to attack. Do not stay in front when its twin beams start.',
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
    regionAndStream: 'The Abyss · Unknown Element Stream Only (No Myrrh Tree · Cycle 1 Permanent)',
    hotspots: 'None (No Myrrh Tree — Always Cycle 1)',
    cutoffWarning:
      'PERMANENT ALCHEMIST RANK 11 & 12 CUTOFF! Talk to your Tipa Alchemist father once per year up to Year 12 (Rank 11: Ring of Invincibility → Force Ring at Lv. 3 Tailor) and Year 13 (Rank 12: Greatest Weapon → Ultima Weapon at Lv. 3 Blacksmith). Advancing to Rank 12 without claiming Rank 11 permanently destroys Ring of Invincibility on that save!',
    editionDelta: {
      remastered:
        'Clearing [[SPOILER:The Final Mountain|Mount Vellenge]] unlocks all 13 Postgame Hard Mode Dungeons (plus 6 new Artifacts, 9 Ultimate Weapons, and 18 postgame Memory Crystals). You can reload afterward to finish Stamps, Artifacts, and Alchemist Years 12–13.',
      gcn2003:
        'Clearing [[SPOILER:The Final Mountain|Mount Vellenge]] completes the original GameCube story (no postgame Hard Mode dungeons). Reload your save to finish 73 Artifacts, 23 Blazin’ Caravans stamps, and Alchemist Rank 11–12 scrolls.',
    },
    summary:
      'Cross the Abyss with the Unknown Element, visit [[SPOILER:Hidden Sanctuary|Mag Mell]] for Stamp #17, collect the final dungeon stamp (Stamp #18) inside [[SPOILER:The Final Mountain|Mount Vellenge]], and face the three-stage endgame gauntlet for Caravan of Legend.',
    steps: [
      'Save on the world map before crossing the Unknown Stream from Rebena Plains. On the far side, stop at [[SPOILER:Hidden Sanctuary|Mag Mell]]: take the west branch at the first junction and check north behind the cocoon dome for Stamp #17. Check your Alchemist rank back in Tipa before advancing any more years.',
      'Before entering [[SPOILER:The Final Mountain|Mount Vellenge]], leave Mog’s fur long and stock Cure, Phoenix Downs and useful food. Bring elemental Rings if you have them so you can fuse Holy and Gravity early. This dungeon stays in Cycle 1 and has no Myrrh Tree: the chests are for temporary help, not a retained Artifact after the clear.',
      'Area 1: Head west from the landing. Get Life from the Chimera and Cure from the Shade (use Holy). At the first boulder, detour southeast for the Artifact chest behind a Death Knight and Shade. Break boulders with weapon hits, not magic; ground the Sphere with Gravity and pick up Clear from the Shade at the next branch.',
      'Follow the southern route past the next boulder; check the chest on the north spur and the chest guarded by the Death Knight and Shade at the junction if you need more temporary stats. Break the eastern obstruction, turn south past the Chimera, then keep to the west wall past the Shades and Death Knight. Smash the boulder at the west exit and enter Area 2.',
      'Area 2: Heal before approaching the purple crystals: they shut down the Chalice aura nearby. Destroy them with your weapon, using ranged Focus Attacks if available. Loot the chest by the second crystal after dealing with the Tonberry, then fork east under the land bridge and examine the right wall for Stamp #18.',
      'Return to the southwest trail for the chest at the next crystal. Pass the final Tentacles, break any crystal on your approach, and heal before the southeast arena entrance. Beat [[SPOILER:Endgame Boss|Meteor Parasite]] to reach [[SPOILER:Final Arena|Nest of Memories]]. There is no town resupply between the finale fights; make sure Phoenix Downs stay slotted.',
      'In [[SPOILER:Final Arena|Nest of Memories]], speak to [[SPOILER:Final Avatar|Mio]], defeat the first Minions, and use the diary to answer the memory questions. Cross the recollection door five times; wrong answers lead to more Minion fights. Mog does not accompany you here, so rely on your own spells, food and revives.',
      'Defeat [[SPOILER:True Final Boss|Raem]], then approach the blue orb to start the [[SPOILER:Final Phase|Memiroa]] fight. Cast Cure on Memory Bubbles to get special single-use Magicite; save it for the vulnerable upper body. Finish the downed boss to trigger the ending. In Remastered, return to the world map to start the high-difficulty dungeons.',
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
    inlineEnemies: ['Meteor Parasite', 'Raem', 'Memiroa'],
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
      notableArtifacts: 'No permanent Artifact choice. In Remastered the story clear earns Caravan of Legend and unlocks the high-difficulty dungeons.',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-15-hard-dungeons-overview',
    order: 15,
    yearId: 'postgame',
    yearLabel: 'Postgame',
    title: '13 Postgame Hard Mode Dungeons & Rainy Ruins',
    regionAndStream: 'All 13 Remastered High-Difficulty Portals ([[SPOILER:The Final Mountain|Mount Vellenge]] has no Hard Mode)',
    hotspots: 'Unknown Element grants instant access to all 13 Hard Mode portals',
    cutoffWarning:
      'Storage Mog Crafting Rule: Crafted Weapons, Armor, and Accessories CANNOT be transferred between your 8 Tipa characters! Transfer Hard Mode Scrolls, Materials, and Gil via Storage Mog first, then forge on the character who will equip them.',
    editionDelta: {
      remastered:
        'Unlocks after clearing the ending: 13 renamed High-Difficulty portals (multiplayer rooms rotate by weekday with all 13 open Fri–Sun; solo players enter any unlocked portal on the world map), 6 new Artifacts (5 chance-based dungeon Artifact chest pickups + Meteor Ring from Rainy Ruins’ high-score completion pool), 9 Ultimate Weapons (Marr’s Pass Blacksmith, 65,000 Gil each), and 18 postgame Memory Crystals (4 dungeon Artifact chest pickups + 7 random Goblin Festival + 7 random Rainy Ruins completion rewards).',
      gcn2003:
        'Remastered Edition exclusive — the 2003/2004 GameCube version has no postgame Hard Mode dungeons.',
    },
    summary:
      'Use the 13 individual High-Difficulty dungeon cards below to build +2 status-resistance gear in order without confusing chance-based chest/enemy drops, dungeon Artifact pickups, and end-of-level completion reward pools. You keep all regular Crafting Materials found during a run, plus ONE item chosen from the 8-slot end-of-dungeon selection screen (up to 4 dungeon Artifacts/Crystals + 4 boss completion rewards).',
    steps: [
      'Build your +2 resistance ladder first: Falling Leaves Path (Beginnings Armor/Guard = Thunder +2), Toadstool Forest (Empty Armor/Guard = Fire +2), Oblivion Village (Noble Armor/Guard = Ice +2), Dinner Party (Copycat Moogle/Kupo Guard = Curse +2), Frozen Sluice (Silver Armor/Guard = Stop +2), Pale Cave (Palladium Armor/Guard = Poison +2), and Afternoon Fort (Cursed Robe/Guard = Petrify +2).',
      'Separate item sources when farming: Regular crafting materials found in chests, ice barriers, or monster drops are kept immediately; Stardust Rod, Royal Crown, Futsu-no-Mitama, Gravity Ring, Holy Ring, and the 4 Lilty Memory Crystals (Rolf Wood, Knocfelna, Alan Gyle, Donny Myrce) are chance-based dungeon Artifact chest pickups that compete with the 4 boss completion slots for your single end-of-level pick.',
      'Farm your Tribe’s Ultimate Weapon completion-pool scrolls (forged at Marr’s Pass Blacksmith, 65,000 Gil each, for A New Power): Clavat → Miasma Pit (Twilight/Dawn Weapon → Lunathorn / Blaze Nova); Yuke → Misty Mount Kilanda (Smoldering/Gelid/Storm Weapon → Queen Rouge / Frost Magia / Evil Keraunos); Lilty → Moonlit Desert (Sealed/Aurora Weapon → Laevatein / Daybreak); Selkie → Foggy Swamp (Garden/Paradise Weapon → Faerie Tail / Evergreen).',
      'Farm The Goblin Festival across multiple clears for its 7 random completion-pool Memory Crystals (pack Curse +2 / Poison +2 in the dungeon and Curse +2 / Petrify +2 for Goblin Lord; you pick 1 reward per clear, never all 7 in one run).',
      'Before entering Rainy Ruins, equip Stop +2 and Slow +2 AND bring a pre-existing Gravity source (such as Gravity Ring from Moonlit Desert or Misty Mount Kilanda) plus Holy for Testament. Defeat Testament for Caravan of Great Might, then repeat high-score clears to roll Meteor Ring (a high-score/luck completion pool outcome — not a dungeon chest!) and the final 7 Memory Crystals.',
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
      'Chests: Stream Water, Hard Driftwood (chance). White Mus: White Fur (also in completion pool).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts only (chance from chests; no Remastered-exclusive artifact).',
    completionPool:
      'Beginnings Weapon scroll, Beginnings Armor scroll (+2 Thunder Res), Beginnings Guard scroll (+2 Thunder Res), or White Fur (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-02',
    name: 'Toadstool Forest',
    baseCounterpart: 'Mushroom Forest',
    boss: 'Great Malboro',
    recommendedResistances: 'Fire +2 (main level) · Slow +2 (boss, if possible)',
    routeSteps: [
      'Grab Raise and Cure from the right dead-end chests, then head west and paralyze Lizardman trios (caster/melee/javelin) and Magic Plants with Thundara.',
      'Touch the 4 Red-capped buff mushrooms along the trail (Haste west, STR north before the first bounce-cap pair, DEF down the southeast mushroom stairs, and MAG after bouncing back up) while ignoring the return-to-start bounce cap.',
      'Hop the final north spring cap for the Ochu chest, clear the Fire Bombs and Lizardmen to the west, and bring Fire + Clear + Phoenix Down into Great Malboro.',
      'Boss: Roast the 2 Ochu minions first with Fira/Firaga, use Great Malboro’s harmless vacuum inhalation to unload damage, and strafe sideways before ground spikes or breath.',
    ],
    chestAndEnemyDrops: 'Chests: Chipped Gear, Blaze Mushroom, Hollow Onyx (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts only (chance from chests; no Remastered-exclusive artifact).',
    completionPool:
      'Empty Weapon scroll, Empty Armor scroll (+2 Fire Res), Empty Guard scroll (+2 Fire Res), or Blaze Mushroom (fixed 4-slot completion set; pick 1 at end screen).',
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
      'Orcs: Scarletite (chance). Ogres: Adamantite/Scarletite (chance). Chests: Golden Feather, Electrum (chance).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Stardust Rod (MAG +4, Area 3 final-platform east spur chest), Holy Ring (MAG +1, Area 2 east catwalk chest), plus rare base artifacts.',
    completionPool:
      'Clavat scrolls: Twilight Weapon (Lunathorn), Dawn Weapon (Blaze Nova), Lustrous Bird, or Golden Feather (fixed 4-slot completion set; pick 1 at end screen).',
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
    chestAndEnemyDrops: 'Chests: Damascus Steel, Diamond, White Coral (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts only (chance from time-orb chests; no Remastered-exclusive artifact).',
    completionPool:
      'Noble Weapon scroll, Noble Armor scroll (+2 Ice Res), Noble Guard scroll (+2 Ice Res), or Diamond (fixed 4-slot completion set; pick 1 at end screen).',
    memoryCrystals: 'None',
  },
  {
    id: 'hd-06',
    name: 'Dinner Party',
    baseCounterpart: 'Moschet Manor',
    boss: 'Jack Moschet & Maggie',
    recommendedResistances: 'Curse +2 · Ice +2',
    routeSteps: [
      'No trash fights precede the boss: open all 12 courtyard chests first to stock 2 copies of every Magicite type.',
      'Step on the tribe-crest switch outside the southwest door (the only open manor room) to loot Maggie’s Artifact/Material chests, and hit Maggie several times for bonus Material drops.',
      'Exit back into the courtyard with Curse +2 and Ice +2 equipped to trigger Jack Moschet.',
      'Boss: Phase 1’s 3 Ghost Tonberries and Phase 2’s Curse/Holyga-casting Maggie CANNOT be killed—ignore them completely, sprint outside Jack’s purple Ground Pound ring, and punish his slow Ice Breath with melee combos/Focus Attacks.',
    ],
    chestAndEnemyDrops: 'Chests & Maggie hits: Moonstone, White Veil, Electrum (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts in Maggie’s room chests (no Remastered-exclusive artifact).',
    completionPool:
      'Copycat Moogle scroll (+2 Curse Res), Kupo Guard scroll (+2 Curse Res), Moonstone, or White Veil (fixed 4-slot completion set; pick 1 at end screen).',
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
      'Melting ice barriers: Stone Marker, Electrum (chance). Chests: Electrum. Red Gigas: Time Shard (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts from chests & Red Gigas (no Remastered-exclusive artifact).',
    completionPool:
      'Silver Armor scroll (+2 Stop Res), Silver Guard scroll (+2 Stop Res), Time Shard, or Stone Marker (fixed 4-slot completion set; pick 1 at end screen).',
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
    chestAndEnemyDrops: 'Chests: Dragon Scale, Electrum (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts only (chance from chests; no Remastered-exclusive artifact).',
    completionPool:
      'Palladium Armor scroll (+2 Poison Res), Palladium Guard scroll (+2 Poison Res), Dragon Scale, or Dragon Eye (fixed 4-slot completion set; pick 1 at end screen).',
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
      'Purple Lamias: Star Shard (chance). Chests: Electrum, Black Slab (chance).',
    dungeonArtifacts: 'Rare base-game dungeon artifacts from chests & Purple Lamias (no Remastered-exclusive artifact).',
    completionPool:
      'Cursed Robe scroll (+2 Petrify Res), Cursed Guard scroll (+2 Petrify Res — Heretical anti-Stone gear), Star Shard, or Black Slab (fixed 4-slot completion set; pick 1 at end screen).',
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
      'Chests: Abyss Eye, Electrum (chance). Gold Behemoths: Regal Horn (chance).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Gravity Ring (MAG +1, Area 1 west-spur chest), Royal Crown (DEF +3, Area 2 northeast chest by the eastern boss entrance), plus rare base artifacts.',
    completionPool:
      'Yuke scrolls: Smoldering Weapon (Queen Rouge), Gelid Weapon (Frost Magia), Storm Weapon (Evil Keraunos), or Lustrous Sallet (fixed 4-slot completion set; pick 1 at end screen).',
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
      'Boss: Swap to Poison +2 and Petrify +2! Green Dragon is corporeal (NO Holy needed) and weak to Fire—stay past the plank midpoint when it closes in and cast Haste + Fira.',
    ],
    chestAndEnemyDrops:
      'Chests: Hope Shard, Adamantite (chance). Purple Ochus: Rainbow Stone (chance; plus base kit scrolls).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Futsu-no-Mitama (STR +7, Area 2 long southern reed-path chest), Holy Ring (MAG +1, Area 2 first left-fork chest), plus rare base artifacts.',
    completionPool:
      'Selkie scrolls: Garden Weapon (Faerie Tail), Paradise Weapon (Evergreen), Lustrous Belt, or Rainbow Stone (fixed 4-slot completion set; pick 1 at end screen).',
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
      'Flower Cactuars: Gold Needle, Adamantite (chance). Chests: Electrum, Dusk Sand (chance).',
    dungeonArtifacts:
      'Chance-based dungeon chest pickups (NOT guaranteed per clear): Gravity Ring (MAG +1, Area 1 west cave chest), plus rare base artifacts.',
    completionPool:
      'Lilty scrolls: Sealed Weapon (Laevatein), Aurora Weapon (Daybreak), Lustrous Gloves, or Dusk Sand (fixed 4-slot completion set; pick 1 at end screen).',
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
      'Boss (Testament): Open the west stairs plate, step on the pyramid roof plate, and cast Holy on the upper-left white orb to unlock the final southwest Artifact chest before entering the pyramid. Freeze/paralyze the Death Knight, hit both arena orbs with magic to drop Testament’s shield, cast Holy to turn it corporeal, swap into +2 elemental resist for the two -aga spells it favors, and push high Bonus Points for Table D.',
    ],
    chestAndEnemyDrops: 'Chests: Electrum, Adamantite (chance; watch for Mimics!).',
    dungeonArtifacts:
      'Rare base-game dungeon artifacts only in chests (e.g., Ribbon, Masamune, Save the Queen). Meteor Ring is NOT a dungeon chest pickup!',
    completionPool:
      'Random score-tiered completion pool (Tables A–D; pick 1 per clear): Meteor Ring (MAG +1, permanent Meteor — high-score/luck Table D outcome; no exact point threshold verified) + 7 Memory Crystals (Sol Racht appears on lower-score Table A; Lulie, Princess Fiona, and Meteor Ring sit in top Table D).',
    memoryCrystals:
      '7 random completion awards across Tables A–D (multiple clears required across score tiers): Hurdy, Black Knight, Leonamiel, Bal Dat, Lulie, Princess Fiona (Clavat), Sol Racht.',
  },
];
