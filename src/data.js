// Waitematā FC Training — session templates and drill library
// Official session content is structured from the NZ Football junior curriculum (5th–12th grade).
// These are read-only templates; coaches can duplicate them into their own saved sessions.
//
// TODO — Sporty integration: future options include external link, iframe/embed, SSO, or API
// support once the club's Sporty CMS exposes session data. Architecture is portable.

export const BLOCK_TYPES = [
  { id: 'warmup',    label: 'Warm-up',           color: '#F59E0B' },
  { id: 'technical', label: 'Technical Drill',    color: '#3B82F6' },
  { id: 'skill',     label: 'Skill Practice',     color: '#8B5CF6' },
  { id: 'game',      label: 'Game-Based Activity',color: '#10B981' },
  { id: 'ssg',       label: 'Small-Sided Game',   color: '#EA4443' },
  { id: 'cooldown',  label: 'Cool Down',          color: '#6B7280' },
];

export const OFFICIAL_SESSIONS = [
  // ── 5th/6th Grade ────────────────────────────────────────────
  {
    id: 'wfc-56-1', title: 'Ball Mastery Fun', grade: '5-6',
    duration: 45, official: true,
    objective: 'Get comfortable with the ball — rolling, stopping, and dribbling with both feet.',
    equipment: ['Balls (1 per player)', 'Cones'],
    blocks: [
      {
        id: 'b1', type: 'warmup', name: 'Free Play', duration: 10,
        setup: 'Players have a ball each in a 15×15m area. No rules — just explore.',
        coachingPoints: ['Let them play freely', 'Encourage creativity', 'Praise effort not outcome'],
        equipment: ['Balls', 'Cones'], players: 'All', notes: '',
      },
      {
        id: 'b2', type: 'technical', name: 'Sole Rolls', duration: 10,
        setup: 'Players in own space with a ball. Roll ball side to side using the sole of each foot alternately.',
        coachingPoints: ['Light touch — don\'t push too hard', 'Alternate feet every roll', 'Stay balanced and low'],
        equipment: ['Balls'], players: 'All', notes: '',
      },
      {
        id: 'b3', type: 'skill', name: 'Dribble the Island', duration: 10,
        setup: 'Set 6–8 cones as an island. Players dribble around the outside without touching cones.',
        coachingPoints: ['Keep ball close to feet', 'Use both feet', 'Look up, not at the ball'],
        equipment: ['Balls', 'Cones'], players: 'All', notes: '',
      },
      {
        id: 'b4', type: 'ssg', name: 'Castle Game', duration: 15,
        setup: 'Set up cone "castles" (3 cones stacked) around the area. Players knock down castles by kicking the ball.',
        coachingPoints: ['Kick with laces for power', 'Aim before kicking', 'Have fun — celebrate every knock-down!'],
        equipment: ['Balls', 'Cones'], players: 'All', notes: '',
      },
    ],
  },
  {
    id: 'wfc-56-2', title: 'Kicking & First Touch', grade: '5-6',
    duration: 45, official: true,
    objective: 'Develop kicking technique with laces and stopping the ball with the sole.',
    equipment: ['Balls (1 per player)', 'Cones'],
    blocks: [
      {
        id: 'b1', type: 'warmup', name: 'Follow the Leader', duration: 10,
        setup: 'Coach leads players through fun movement — jogging, hopping, skipping, changing direction. Add ball when ready.',
        coachingPoints: ['Keep energy high', 'Make it silly and fun', 'Add a ball: dribble and copy coach direction'],
        equipment: [], players: 'All', notes: '',
      },
      {
        id: 'b2', type: 'technical', name: 'Kicking Targets', duration: 10,
        setup: 'Set up cone targets 5m away. Players kick at targets with laces from a standing ball.',
        coachingPoints: ['Plant foot beside the ball', 'Strike through centre with laces', 'Follow through toward target'],
        equipment: ['Balls', 'Cones'], players: 'All', notes: '',
      },
      {
        id: 'b3', type: 'skill', name: 'Stop the Ball', duration: 10,
        setup: 'Coach rolls a ball to each player who stops it with the sole of their foot — soft touch.',
        coachingPoints: ['Soft sole on top of the ball', 'Don\'t let it run away', 'Ready position — stay alert'],
        equipment: ['Balls'], players: 'All', notes: '',
      },
      {
        id: 'b4', type: 'ssg', name: '1v1 Dribble Gates', duration: 15,
        setup: 'Set up pairs of cones as gates (2m wide) around the area. Players in pairs — score by dribbling through any gate.',
        coachingPoints: ['Head up to see the gates', 'Use a move to beat your partner', 'Celebrate — high five after goals!'],
        equipment: ['Balls', 'Cones'], players: '2+', notes: '',
      },
    ],
  },
  // ── 7th/8th Grade ────────────────────────────────────────────
  {
    id: 'wfc-78-1', title: 'Passing & Moving', grade: '7-8',
    duration: 60, official: true,
    objective: 'Introduce accurate passing with the inside of the foot and movement after the pass.',
    equipment: ['Balls', 'Cones', 'Bibs'],
    blocks: [
      {
        id: 'b1', type: 'warmup', name: 'Warm-up Tag', duration: 10,
        setup: '20×20m area. 2–3 taggers with bibs. Tagged players do 5 toe taps to rejoin.',
        coachingPoints: ['Keep moving — find space', 'Change direction to escape', 'Taggers: work together'],
        equipment: ['Bibs'], players: '8–16', notes: '',
      },
      {
        id: 'b2', type: 'technical', name: 'Pass & Follow', duration: 15,
        setup: 'Players in pairs 8m apart. Pass with inside of foot, then immediately follow the pass to partner\'s cone.',
        coachingPoints: ['Inside of foot — lock the ankle', 'Follow your pass every time', 'Firm pass on the ground'],
        equipment: ['Balls', 'Cones'], players: '2+', notes: '',
      },
      {
        id: 'b3', type: 'skill', name: 'Gate Passing', duration: 15,
        setup: 'Set 5–6 cone gates (3m wide) across 25×25m area. Pairs score a point by passing through a gate.',
        coachingPoints: ['Aim for the middle of the gate', 'Move to a new gate after each pass', 'Call for the ball — communicate'],
        equipment: ['Balls', 'Cones'], players: '2+', notes: '',
      },
      {
        id: 'b4', type: 'ssg', name: '4v4 Possession', duration: 20,
        setup: '25×25m area. 4v4. Score a point by completing 5 consecutive passes — count out loud.',
        coachingPoints: ['Move to support the ball carrier', 'Look before you receive', 'Keep it calm — no panic passes'],
        equipment: ['Balls', 'Cones', 'Bibs'], players: '8', notes: '',
      },
    ],
  },
  {
    id: 'wfc-78-2', title: 'Dribbling & 1v1', grade: '7-8',
    duration: 60, official: true,
    objective: 'Develop dribbling confidence and basic 1v1 moves.',
    equipment: ['Balls', 'Cones', 'Bibs'],
    blocks: [
      {
        id: 'b1', type: 'warmup', name: 'Ball Tag', duration: 10,
        setup: '20×20m area with a ball each. 2–3 taggers also have a ball. Tag by touching another player\'s ball with your ball.',
        coachingPoints: ['Keep ball close while evading', 'Change direction quickly', 'Shield your ball with your body'],
        equipment: ['Balls', 'Bibs'], players: '8–16', notes: '',
      },
      {
        id: 'b2', type: 'technical', name: 'Moves Library', duration: 15,
        setup: 'Players in own space with a ball. Coach demonstrates one move at a time: Step Over, Cut Inside, Stop & Go.',
        coachingPoints: ['Slow technique first — get it right before going fast', 'Practice both directions', 'Use the move — don\'t just run around defenders'],
        equipment: ['Balls'], players: 'All', notes: '',
      },
      {
        id: 'b3', type: 'skill', name: '1v1 Channels', duration: 15,
        setup: 'Narrow channels 4m wide × 12m long. Attacker starts with ball at one end. Defender starts at far end. Attacker tries to beat defender and cross end line.',
        coachingPoints: ['Attacker: use a move — commit to it', 'Defender: stay on your feet, don\'t dive in', 'Swap roles each round'],
        equipment: ['Balls', 'Cones'], players: '2+', notes: '',
      },
      {
        id: 'b4', type: 'ssg', name: '4v4 Dribble Goals', duration: 20,
        setup: '30×25m area. Score by dribbling through the opponent\'s end line (no goalkeepers). Defender must be behind their own half-way line to start.',
        coachingPoints: ['Look for space to dribble into', 'Support your teammates', 'Defend as a unit — don\'t all chase'],
        equipment: ['Balls', 'Cones', 'Bibs'], players: '8', notes: '',
      },
    ],
  },
  // ── 9th–12th Grade ───────────────────────────────────────────
  {
    id: 'wfc-912-1', title: 'Possession & Pressing', grade: '9-12',
    duration: 75, official: true,
    objective: 'Maintain possession under pressure and understand pressing as a team.',
    equipment: ['Balls', 'Cones', 'Bibs', 'Goals or markers'],
    blocks: [
      {
        id: 'b1', type: 'warmup', name: 'Rondo 4v1', duration: 12,
        setup: '8×8m square. 4 players on outside, 1 in the middle. Keep ball away from middle player. Rotate after 5 touches lost.',
        coachingPoints: ['Move to create passing angles', 'Quick one/two touch', 'Call for the ball — communicate'],
        equipment: ['Balls', 'Cones'], players: '5', notes: '',
      },
      {
        id: 'b2', type: 'technical', name: 'Receiving & Turning', duration: 15,
        setup: 'Groups of 3 in a line. Middle player receives from one end, turns, plays to the other. Defender added for pressure once comfortable.',
        coachingPoints: ['Scan before the ball arrives', 'Open your body on first touch', 'Choose: inside turn or outside turn based on pressure'],
        equipment: ['Balls', 'Cones'], players: '3+', notes: '',
      },
      {
        id: 'b3', type: 'skill', name: 'Possession 5v2', duration: 15,
        setup: '12×12m square. 5 keepers vs 2 pressers. Pressers aim to win ball or force it out of the area.',
        coachingPoints: ['Keepers: play the easy pass — don\'t force it', 'Switch the point of attack quickly', 'Pressers: work in pairs, press the angle'],
        equipment: ['Balls', 'Cones', 'Bibs'], players: '7', notes: '',
      },
      {
        id: 'b4', type: 'game', name: 'Pressing Triggers', duration: 13,
        setup: '30×25m area. 5v5. Agree on a pressing trigger (e.g. ball played back to GK). Press as a unit when trigger occurs.',
        coachingPoints: ['Identify the trigger together before starting', 'Press as a unit — not alone', 'Force play one direction'],
        equipment: ['Balls', 'Cones', 'Bibs'], players: '10+', notes: '',
      },
      {
        id: 'b5', type: 'ssg', name: '7v7 Pressing Game', duration: 15,
        setup: 'Half pitch. 7v7. Bonus point awarded if team wins possession in opponent\'s half.',
        coachingPoints: ['Reward pressing with points', 'Transition quickly when possession changes', 'Stay organised — press together or not at all'],
        equipment: ['Balls', 'Cones', 'Bibs', 'Goals'], players: '14', notes: '',
      },
      {
        id: 'b6', type: 'cooldown', name: 'Cool Down & Review', duration: 5,
        setup: 'Players jog slowly then stretch as a group. Coach asks: "What was our pressing trigger today?"',
        coachingPoints: ['Quad, hamstring, calf stretches', 'Positive reinforcement', 'Preview next session theme'],
        equipment: [], players: 'All', notes: '',
      },
    ],
  },
  {
    id: 'wfc-912-2', title: 'Attacking Combinations', grade: '9-12',
    duration: 75, official: true,
    objective: 'Develop combination play — 1-2s, overlaps, crossing, and finishing.',
    equipment: ['Balls', 'Cones', 'Bibs', 'Goals'],
    blocks: [
      {
        id: 'b1', type: 'warmup', name: 'Passing Patterns', duration: 12,
        setup: 'Groups of 5 in a Y-shape (cones). Pass and follow the ball around the pattern. Build speed.',
        coachingPoints: ['Weight of pass — firm and on the ground', 'Time your run', 'Eye contact with receiver before passing'],
        equipment: ['Balls', 'Cones'], players: '5', notes: '',
      },
      {
        id: 'b2', type: 'technical', name: '1-2 Combination', duration: 15,
        setup: 'Player A passes to Player B and overlaps. B lays off first-time for A\'s run. A shoots or continues.',
        coachingPoints: ['Timing of the run — not too early', 'Lay-off must be clean and into the run', 'First-time finish if possible'],
        equipment: ['Balls', 'Cones', 'Goals'], players: '3+', notes: '',
      },
      {
        id: 'b3', type: 'skill', name: 'Crossing & Finishing', duration: 15,
        setup: 'Wingers serve crosses from wide areas. Two strikers make near-post and far-post runs. Rotate roles every 5 crosses.',
        coachingPoints: ['Crosser: deliver early — before the defender closes', 'Near-post striker: attack the near post', 'Far-post striker: attack the back post', 'Attack the ball — don\'t wait for it'],
        equipment: ['Balls', 'Cones', 'Goals'], players: '4+', notes: '',
      },
      {
        id: 'b4', type: 'game', name: 'Attack vs Defence', duration: 13,
        setup: '6 attackers vs 4 defenders + GK. Attackers build from own half. When possession changes, attackers become defenders immediately.',
        coachingPoints: ['Attacking: spread wide to stretch defence', 'Defending: stay compact and organised', 'Transition: react immediately when possession changes'],
        equipment: ['Balls', 'Cones', 'Bibs', 'Goals'], players: '11', notes: '',
      },
      {
        id: 'b5', type: 'ssg', name: '7v7 Combination Rules', duration: 15,
        setup: 'Half pitch. 7v7. A goal scored after a 1-2 combination counts double.',
        coachingPoints: ['Encourage combination play in the final third', 'Don\'t force it — take the shot if it\'s on', 'Celebrate combination goals loudly'],
        equipment: ['Balls', 'Cones', 'Bibs', 'Goals'], players: '14', notes: '',
      },
      {
        id: 'b6', type: 'cooldown', name: 'Cool Down & Review', duration: 5,
        setup: 'Players jog then stretch. Coach asks one player to demonstrate the 1-2 they used in the game.',
        coachingPoints: ['Hip flexor, hamstring, quad stretches', 'Ask: "What made the combinations work today?"', 'Positive close — name specific moments'],
        equipment: [], players: 'All', notes: '',
      },
    ],
  },
  {
    id: 'wfc-912-3', title: 'Defending Principles', grade: '9-12',
    duration: 75, official: true,
    objective: 'Teach delay, cover, and balance as a connected defensive unit.',
    equipment: ['Balls', 'Cones', 'Bibs', 'Goals'],
    blocks: [
      {
        id: 'b1', type: 'warmup', name: 'Transition Rondo', duration: 12,
        setup: '3v3 rondo in 12×12m. When the pressing pair wins the ball, they immediately become the keepers.',
        coachingPoints: ['First defender: close down immediately on losing possession', 'Second defender: cover behind first', 'React to transitions — no standing still'],
        equipment: ['Balls', 'Cones', 'Bibs'], players: '6', notes: '',
      },
      {
        id: 'b2', type: 'technical', name: 'Jockeying & Body Shape', duration: 15,
        setup: 'In pairs. Attacker walks slowly forward. Defender jockeys backwards for 8m keeping side-on stance, forcing attacker toward touchline.',
        coachingPoints: ['Stay side-on — never square to the attacker', 'Weight on balls of feet, stay low', 'Force onto their weaker foot'],
        equipment: ['Balls', 'Cones'], players: '2+', notes: '',
      },
      {
        id: 'b3', type: 'skill', name: '1v1 Defending Channels', duration: 15,
        setup: 'Channels 4m wide × 15m long. Attacker starts with ball. Defender 3m away. Attacker tries to beat defender and cross end line.',
        coachingPoints: ['Delay the attacker — buy time for cover to arrive', 'Force them wide toward the line', 'Tackle only when certain — timing is everything'],
        equipment: ['Balls', 'Cones'], players: '2+', notes: '',
      },
      {
        id: 'b4', type: 'game', name: '3v2 Defending Patterns', duration: 13,
        setup: '3 attackers vs 2 defenders in 20×15m with small goals. Defenders must communicate and show delay/cover shape.',
        coachingPoints: ['Cover: second defender positions behind first at angle', 'Balance: if ball goes wide, adjust to block switch', 'Communicate: "Hold", "Push", "Press"'],
        equipment: ['Balls', 'Cones', 'Bibs'], players: '5', notes: '',
      },
      {
        id: 'b5', type: 'ssg', name: '7v7 Defensive Scoring', duration: 15,
        setup: 'Half pitch. 7v7. Team earns a bonus point if they complete 5 passes after winning possession.',
        coachingPoints: ['Win the ball as a unit', 'Once won — quick transition, play forward', 'Reward defensive organisation with goals'],
        equipment: ['Balls', 'Cones', 'Bibs', 'Goals'], players: '14', notes: '',
      },
      {
        id: 'b6', type: 'cooldown', name: 'Cool Down & Review', duration: 5,
        setup: 'Players stretch as a group. Coach asks: "What are the 3 principles of defending we worked on today?"',
        coachingPoints: ['Answer: Delay, Cover, Balance', 'Quad, hamstring, calf stretches', 'Positive close'],
        equipment: [], players: 'All', notes: '',
      },
    ],
  },
];

export const DRILLS = [
  // Ball Mastery
  {
    id: 'dr-1', category: 'ball-mastery', name: 'Toe Taps',
    grades: ['5-6', '7-8'], duration: 5, players: 'Any',
    setup: 'Players stand over a stationary ball. Alternate tapping the top of the ball rapidly with each foot.',
    coachingPoints: ['Light quick taps', 'Stay balanced over the ball', 'Build speed gradually'],
    equipment: ['Balls'],
  },
  {
    id: 'dr-2', category: 'ball-mastery', name: 'Sole Rolls',
    grades: ['5-6', '7-8'], duration: 5, players: 'Any',
    setup: 'Roll ball side to side using the sole of the right foot, then left. Then alternate.',
    coachingPoints: ['Soft touch — don\'t push too hard', 'Alternate feet', 'Control the speed'],
    equipment: ['Balls'],
  },
  {
    id: 'dr-3', category: 'ball-mastery', name: 'Around the World',
    grades: ['5-6', '7-8'], duration: 5, players: 'Any',
    setup: 'Use inside and outside of each foot to move the ball in a full 360° circle around the feet.',
    coachingPoints: ['Stay tight to the ball', 'Touch every part of the ball', 'Build speed once comfortable'],
    equipment: ['Balls'],
  },
  // Passing
  {
    id: 'dr-4', category: 'passing', name: 'Two-Touch Pairs',
    grades: ['7-8', '9-12'], duration: 10, players: '2',
    setup: 'Pairs 8–10m apart. Player 1 passes firmly. Player 2 controls with first touch and passes back with second.',
    coachingPoints: ['Inside of foot for accuracy', 'Control touch away from body', 'Firm pass — keep it on the ground'],
    equipment: ['Balls', 'Cones'],
  },
  {
    id: 'dr-5', category: 'passing', name: 'Pass & Move Triangle',
    grades: ['7-8', '9-12'], duration: 10, players: '3',
    setup: 'Three cones in a triangle ~8m apart. Pass and run to a different corner after each pass.',
    coachingPoints: ['Move after every pass — every time', 'Inside of foot', 'Communicate before you pass'],
    equipment: ['Balls', 'Cones'],
  },
  {
    id: 'dr-6', category: 'passing', name: 'Wall Pass (1-2)',
    grades: ['9-12'], duration: 10, players: '2+',
    setup: 'Player A passes to Player B and sprints past. B lays it first-time into A\'s path. Repeat.',
    coachingPoints: ['Time the sprint — don\'t go too early', 'Lay-off must be clean', 'Receiver A: arrive at pace'],
    equipment: ['Balls', 'Cones'],
  },
  // First Touch
  {
    id: 'dr-7', category: 'first-touch', name: 'Cushion Control',
    grades: ['5-6', '7-8', '9-12'], duration: 8, players: '2',
    setup: 'Player 1 rolls or passes firmly at various angles. Player 2 cushions the ball to a stop.',
    coachingPoints: ['Relax the foot on contact', 'Direct first touch away from pressure', 'Head up after controlling'],
    equipment: ['Balls'],
  },
  {
    id: 'dr-8', category: 'first-touch', name: 'Turn on the Ball',
    grades: ['7-8', '9-12'], duration: 10, players: '2',
    setup: 'Player 1 passes from behind. Player 2 checks away, receives into feet, turns 180° and plays forward.',
    coachingPoints: ['Scan before the ball arrives', 'Open body on first touch', 'Choose inside or outside turn based on where pressure is'],
    equipment: ['Balls', 'Cones'],
  },
  // Dribbling
  {
    id: 'dr-9', category: 'dribbling', name: 'Cone Weave',
    grades: ['5-6', '7-8', '9-12'], duration: 8, players: 'Any',
    setup: 'Set 6 cones in a line, 1m apart. Players weave through using alternate feet.',
    coachingPoints: ['Inside foot on one side, outside on the other', 'Stay low and balanced', 'Sprint on the straight after the last cone'],
    equipment: ['Balls', 'Cones'],
  },
  {
    id: 'dr-10', category: 'dribbling', name: 'Step Over',
    grades: ['7-8', '9-12'], duration: 8, players: 'Any',
    setup: 'Players in own space. Step over the ball with one foot, then push it away with the outside of the other foot.',
    coachingPoints: ['Commit to the move — sell the fake', 'Explosive first step after', 'Practice both directions'],
    equipment: ['Balls'],
  },
  {
    id: 'dr-11', category: 'dribbling', name: 'Inside Cut',
    grades: ['7-8', '9-12'], duration: 8, players: 'Any',
    setup: 'Dribble forward, plant outside foot firmly, cut ball sharply across body with inside of other foot.',
    coachingPoints: ['Plant foot firm — don\'t slip', 'Sharp cut — not slow', 'Accelerate away after the cut'],
    equipment: ['Balls'],
  },
  {
    id: 'dr-12', category: 'dribbling', name: 'Stop & Go',
    grades: ['5-6', '7-8'], duration: 8, players: 'Any',
    setup: 'Players dribble freely around area. On coach\'s signal: sole trap to stop, then explode forward again.',
    coachingPoints: ['Sole firmly on ball to stop', 'Explosive first touch when restarting', 'Change of pace is the key'],
    equipment: ['Balls'],
  },
  // Defending
  {
    id: 'dr-13', category: 'defending', name: 'Jockeying',
    grades: ['9-12'], duration: 10, players: '2',
    setup: 'Attacker dribbles slowly forward. Defender backtracks, staying side-on, forcing attacker one direction.',
    coachingPoints: ['Stay side-on — not square', 'Weight forward on balls of feet', 'Don\'t dive in — be patient'],
    equipment: ['Balls', 'Cones'],
  },
  {
    id: 'dr-14', category: 'defending', name: '1v1 Defending',
    grades: ['9-12'], duration: 10, players: '2',
    setup: 'Attacker 10m from defender. Attacker tries to score. Defender tries to delay or win the ball.',
    coachingPoints: ['Close quickly — slow down when 1m away', 'Force onto weaker foot', 'Tackle when attacker\'s head is down'],
    equipment: ['Balls', 'Cones'],
  },
  {
    id: 'dr-15', category: 'defending', name: 'Pressing Pairs',
    grades: ['9-12'], duration: 10, players: '4+',
    setup: 'Two defenders press a passing pair in a 15×10m area. Adjust angles to cut off passing lanes.',
    coachingPoints: ['Press together — one forces, one covers the pass', 'Angle your run to cut off the easy option', 'Communicate constantly'],
    equipment: ['Balls', 'Cones', 'Bibs'],
  },
  // Finishing
  {
    id: 'dr-16', category: 'finishing', name: 'Shooting Technique',
    grades: ['7-8', '9-12'], duration: 10, players: 'Any',
    setup: 'Ball placed 12m from goal. Player runs up and shoots with laces. Focus on technique first, power second.',
    coachingPoints: ['Plant foot beside the ball', 'Strike through the middle of the ball', 'Follow through toward the target'],
    equipment: ['Balls', 'Goals'],
  },
  {
    id: 'dr-17', category: 'finishing', name: 'First-Time Finishing',
    grades: ['9-12'], duration: 10, players: '2+',
    setup: 'Server plays ball across the box at various heights. Striker times the run and finishes first-time.',
    coachingPoints: ['Time the run — arrive as the ball arrives', 'Keep head over the ball to keep shot low', 'Follow through low'],
    equipment: ['Balls', 'Goals', 'Cones'],
  },
  {
    id: 'dr-18', category: 'finishing', name: 'Turn & Shoot',
    grades: ['9-12'], duration: 10, players: '2+',
    setup: 'Player checks away from goal, receives to feet from server, turns, shoots within 2 touches.',
    coachingPoints: ['First touch away from pressure and into space', 'Head up after turning to see goal', 'Strike early — goalkeepers hate quick shots'],
    equipment: ['Balls', 'Goals', 'Cones'],
  },
  // Possession
  {
    id: 'dr-19', category: 'possession', name: 'Rondo 4v1',
    grades: ['7-8', '9-12'], duration: 10, players: '5',
    setup: '8×8m square. 4 keep ball from 1 in middle. Swap when middle player wins or after 5 turnovers.',
    coachingPoints: ['Create a passing triangle around the ball', 'Quick one/two touch', 'Move to give angle — never stand still'],
    equipment: ['Balls', 'Cones', 'Bibs'],
  },
  {
    id: 'dr-20', category: 'possession', name: 'Rondo 4v2',
    grades: ['9-12'], duration: 10, players: '6',
    setup: '10×10m square. 4 keep ball from 2 pressers. Swap pair after 5 turnovers.',
    coachingPoints: ['Switch the point of attack quickly', 'Receive and turn if no pressure', 'Calm under pressure — play the simple pass'],
    equipment: ['Balls', 'Cones', 'Bibs'],
  },
  // Small-Sided Games
  {
    id: 'dr-21', category: 'small-sided', name: '4v4 No Goalkeeper',
    grades: ['5-6', '7-8'], duration: 15, players: '8',
    setup: '30×25m area. Goals are 3m wide cone gates at each end. No goalkeepers — free play.',
    coachingPoints: ['Attack immediately after winning possession', 'Everyone defends, everyone attacks', 'Let the game do the coaching — intervene sparingly'],
    equipment: ['Balls', 'Cones', 'Bibs'],
  },
  {
    id: 'dr-22', category: 'small-sided', name: '3v3 Target Players',
    grades: ['7-8', '9-12'], duration: 15, players: '8',
    setup: 'Each team has a target player standing on the opponent\'s end line. Score by passing to target.',
    coachingPoints: ['Play forward when possible', 'Support the target player with forward runs', 'Transition quickly when possession changes'],
    equipment: ['Balls', 'Cones', 'Bibs'],
  },
  // Goalkeeper
  {
    id: 'dr-23', category: 'goalkeeper', name: 'Shot Stopping Basics',
    grades: ['7-8', '9-12'], duration: 10, players: '2',
    setup: 'GK in goal. Server strikes from 12–15m at various heights and angles. GK focuses on set position and clean handling.',
    coachingPoints: ['Set position: slight crouch, weight forward', 'Watch the ball all the way onto hands', 'W-shape hands for shots above the waist'],
    equipment: ['Balls', 'Goals'],
  },
  {
    id: 'dr-24', category: 'goalkeeper', name: 'GK Distribution',
    grades: ['7-8', '9-12'], duration: 8, players: '2+',
    setup: 'GK practices rolling (underarm for short) and overarm throw (for distance) to targets at different distances.',
    coachingPoints: ['Roll for short passes — more accurate', 'Overarm throw for distance — step into it', 'Look before releasing — don\'t give the ball away'],
    equipment: ['Balls', 'Cones'],
  },
];
