/* The rooms' phone app (29 Dec 2026). This file is public, so it has no children's names, photos, passcodes or file addresses in it, and
   it never should. Everything about a room comes from the Google script, once it has accepted the room's passcode. */

/* ---------- the lists on the forms (the same words as the portal's) ---------- */
const OB_HAND = [["S", "Not yet established (swaps hands)"], ["M", "Swaps hands depending on where they are working"], ["C", "Right-handed"], ["C", "Left-handed"]];
const OB_FOCUS = [["S", "Reluctant to start (needed encouragement)"], ["S", 'Said "I can\'t" (needed reassurance to try)'], ["M", "Sought reassurance at each step"],
  ["M", "Needed a break and came back to finish"], ["M", "Rushed or missed details"], ["M", "Chatty or moving in seat but finished"], ["C", "Happily joined the activity"],
  ["C", "Focused and finished in one sitting"], ["C", "Kept trying when it was tricky"], ["C", "Positive self-talk after a mistake"], ["C", "Proud of their work and shared it"]];
const OB_FOLLOW = [["S", "Unable to follow instructions this time"], ["S", "Needed each step shown"], ["M", "Went ahead before understanding the step"], ["M", "Needed extra verbal prompts"],
  ["M", "Prompted to slow down or stay on task"], ["M", "Followed one-step instructions"], ["C", "Followed multi-step instructions independently"]];
const OB_SRC = {
  pencil: { name: "Pencil grasp", icon: "✎", file: "Pencil Grasp Observations", cols: [
    // (no Activity section (18 Oct): the activity goes in General comments as context; the sheet's Activity column is left blank)
    { c: "D", k: "hand", label: "Hand preference", codes: ["3.2"], opts: OB_HAND },
    { c: "E", k: "grasp", label: "Pencil grasp", codes: ["3.2"], multi: true, opts: [["S", "Fisted (palmar) grasp"], ["S", "Four-finger grasp"], ["M", "Working towards tripod (needs grasp support)"], ["M", "Tripod grasp but reverts when tired"], ["C", "Consistent tripod grasp"], ["N", "Holds pencil too high or too low"]] },
    { c: "F", k: "strength", label: "Hand strength and control", codes: ["3.2"], multi: true, opts: [["S", "Faint or light marks"], ["S", "Hand wobble or shake"], ["S", "Hands tired quickly"], ["M", "Heavy pressure"], ["M", "Sweeping or uncontrolled marks"], ["C", "Clear marks with good control"]] },
    { c: "G", k: "letters", label: "Forming letters", codes: ["5.3", "5.4"], multi: true, opts: [["S", "Recognises own name"], ["S", "Forms first letter of name only"], ["S", "Letters do not yet resemble name"], ["M", "Writes name using name card"], ["M", "Some letters backwards or mirrored"], ["M", "Capital letters only"], ["M", "Large letter formation"], ["M", "Legible name using name card"], ["C", "Writes name independently (no name card)"], ["C", "Experimenting with letters beyond own name"]] },
    { c: "H", k: "focus", label: "Focus and mindset", codes: ["4.1", "1.2"], multi: true, opts: OB_FOCUS },
    { c: "I", k: "support", label: "Moments of support", sub: "educator", multi: true, opts: [["C", "No support needed"], ["N", "Hand-over-hand support"], ["N", "Grasp aid or crocodile fingers prompt"], ["N", "Dot outlines to trace"], ["N", "Modelled letter formation"], ["N", "Supported with an unfamiliar letter"], ["N", "Prompted on letter order or place in name"], ["N", "Worked on upper and lower case"], ["N", "Task shortened or simplified"]] },
    { c: "J", k: "follow", label: "Following instructions", codes: ["4.2", "5.1"], multi: true, opts: OB_FOLLOW }],
    text: { c: "K", label: "General comments" }, educator: "L" },
  scissor: { name: "Scissor grasp", icon: "✂", file: "Scissor Grasp Observations", cols: [
    // (no Activity section: as Pencil grasp)
    { c: "D", k: "hand", label: "Hand preference", codes: ["3.2"], opts: OB_HAND },
    { c: "E", k: "grasp", label: "Scissor grasp", codes: ["3.2"], opts: [["S", "Not yet opening and closing scissors"], ["S", "Uses two hands or a fisted hold"], ["M", "Needs help placing fingers in the handles"], ["M", "Holds scissors upside down or sideways"], ["M", "Correct grasp with reminders"], ["C", "Correct grasp with thumb on top"]] },
    { c: "F", k: "control", label: "Cutting control", codes: ["3.2"], multi: true, opts: [["S", "Snips only"], ["S", "Shaky or hesitant cuts"], ["S", "Needed adult support throughout"], ["M", "Cuts along straight lines"], ["M", "Wanders off curved or angled lines"], ["M", "Closes scissors fully each cut (choppy edges)"], ["C", "Cuts curved lines with control"], ["C", "Cuts angles and corners with control"], ["C", "Cuts out simple shapes"]] },
    { c: "G", k: "helper", label: "Helper hand", codes: ["3.2", "4.2"], multi: true, opts: [["S", "Paper rests on the table"], ["M", "Holds paper but does not turn it"], ["M", "Turns paper with prompting"], ["C", "Turns paper and moves hands together independently"]] },
    { c: "H", k: "focus", label: "Focus and mindset", codes: ["4.1", "1.2"], multi: true, opts: OB_FOCUS },
    { c: "I", k: "support", label: "Moments of support", sub: "educator", multi: true, opts: [["C", "No support needed"], ["N", "Hand-over-hand support"], ["N", "Shown how to hold scissors"], ["N", "Helped choose suitable scissors (left-handed or spring-loaded)"], ["N", "Helped hold paper"], ["N", "Supported to move paper and scissors together"], ["N", "Guided turning paper for curves and corners"], ["N", "Task shortened or simplified"]] },
    { c: "J", k: "follow", label: "Following instructions", codes: ["4.2", "5.1"], multi: true, opts: OB_FOLLOW }],
    text: { c: "K", label: "General comments" }, educator: "L" },
  group: { name: "Group time", icon: "◯", file: "Group time Observations", cols: [
    { c: "C", k: "supports", label: "Supports used", sub: "educator", multi: true, opts: [["C", "None needed"], ["N", "Set spot"], ["N", "Sitting away from a peer"], ["N", "Sitting with an educator"], ["N", "Egg chair"], ["N", "Weighted cushion"], ["N", "Fidget toy"], ["N", "Comfort item or chart"], ["N", "Verbal prompts"], ["N", "Movement break"]] },
    { c: "D", k: "joining", label: "Joining in", codes: ["2.1", "1.4"], opts: [["S", "Often reluctant to join"], ["M", "Reluctant to join at times"], ["M", "Joins from the edge of the group"], ["M", "Part of the group"], ["C", "Actively participating"]] },
    { c: "E", k: "sharing", label: "Sharing ideas", codes: ["5.1"], multi: true, opts: [["S", "Does not yet share ideas"], ["M", "Shares when asked directly"], ["M", "Copies others' answers"], ["M", "Calls out answers"], ["C", "Puts hand up and waits to share"], ["C", "Asks questions of others"]] },
    { c: "F", k: "focus", label: "Focus and attention", codes: ["4.1"], multi: true, opts: [["S", "Needs support to refocus"], ["M", "Distracted by peers"], ["M", "Distracted by objects or clothing"], ["M", "Loses focus partway through"], ["C", "Focused for most of group time"], ["C", "Attentive throughout"]] },
    { c: "G", k: "impact", label: "Impact on others", codes: ["1.4", "2.3"], multi: true, opts: [["N", "Distracts others"], ["N", "Talks to peers during group time"], ["C", "Settled alongside peers"]] },
    { c: "H", k: "body", label: "Body and movement", codes: ["3.2", "3.1"], multi: true, opts: [["S", "Moves about the space"], ["M", "Fidgets often"], ["M", "Needs reminders to sit"], ["N", "Sits in W position"], ["C", "Sits still and settled"]] },
    { c: "I", k: "recall", label: "Recall and understanding", codes: ["5.2", "4.3"], opts: [["S", "Not yet recalling content"], ["M", "Recalls with specific questions"], ["C", "Recalls key details independently"]] }],
    text: { c: "J", label: "General observation" }, educator: "K" },
  general: { name: "General observation", icon: "✍", file: "General Observations" },   // (the Doc for the observation's year: OB_DOCS)
  // (3 Nov) General knowledge: Term 3 only, one per child per year, to support transition reports. A tick for each thing the child
  // knows; each option's words are its column heading in the "Term 3 - <year>" tab, where the sender ticks it (never unticks)
  knowledge: { name: "General knowledge", icon: "★", file: "General Knowledge Observations", term: 3, cols: [
    { k: "colours", label: "Colours", codes: ["5.4", "4.3"], multi: true, opts: ["Red", "Orange", "Yellow", "Light green", "Dark green", "Light blue", "Blue", "Purple", "Pink", "Brown", "Grey", "Black", "White"].map(x => ["", x]) },
    { k: "shapes", label: "Shapes", codes: ["4.2", "5.4"], multi: true, opts: ["Square", "Circle", "Triangle", "Rectangle", "Star", "Hexagon", "Diamond", "Oval"].map(x => ["", x]) },
    { k: "symbols", label: "Numbers: symbol recognition", codes: ["5.4"], multi: true, opts: ["6", "3", "4", "7", "9", "8", "2", "1", "5", "0"].map(x => ["", x]) },
    { k: "amounts", label: "Numbers: value", codes: ["4.2", "5.4"], multi: true, opts: ["1 dot", "2 dots", "3 dots", "4 dots", "5 dots", "6 dots", "7 dots", "8 dots", "9 dots", "10 dots"].map(x => ["", x]) },
    { k: "maths", label: "Maths language and concepts", codes: ["4.2", "5.1"], multi: true, opts: ["Higher", "Lower", "Under", "Over", "Through", "Around", "More", "Less", "Long", "Short", "Big", "Small", "Holds more", "Holds less", "Heavy", "Light", "Area", "Volume", "Capacity"].map(x => ["", x]) },
    { k: "beyond", label: "Beyond 10", codes: ["5.4", "4.2"], multi: true, opts: ["Symbol recognition 10+", "Number value 10+"].map(x => ["", x]) }],
    text: { label: "General comments" } },
};
const OB_CODES = [["1", "Identity", [["1.1", "Safe, secure"], ["1.2", "Agency, resilience"], ["1.3", "Identity, self-worth"], ["1.4", "Care, empathy, respect"]]],
  ["2", "Community", [["2.1", "Belonging, participation"], ["2.2", "Diversity"], ["2.3", "Fairness"], ["2.4", "Environment"]]],
  ["3", "Wellbeing", [["3.1", "Emotional"], ["3.2", "Physical"], ["3.3", "Health and safety"]]],
  ["4", "Learning", [["4.1", "Dispositions"], ["4.2", "Thinking skills"], ["4.3", "Transfer"], ["4.4", "Resources"]]],
  ["5", "Communication", [["5.1", "Interacting"], ["5.2", "Texts"], ["5.3", "Expressing ideas"], ["5.4", "Symbols"], ["5.5", "Digital"]]]];
const OB_ALLCODES = OB_CODES.flatMap(o => o[2].map(c => c[0]));
const OB_TAGS = [["Strength", "C"], ["Working on", "M"], ["Needs support", "S"]];
const OB_SUB_LOOK = {"1.1":["Safe, secure and supported",["Settles with familiar educators; manages routines and transitions (drop-off, pack-away) smoothly","Shares ideas about their family and culture; tells stories about home","Goes to trusted adults for comfort or help, and to share achievements","Joins in play, explores the room confidently and says how they feel"]],"1.2":["Autonomy, interdependence, resilience, agency",["Starts their own exploration, makes choices and is open to new challenges","Keeps going when a first attempt fails; copes with the unexpected; takes considered risks","Self-regulates and self-soothes; negotiates and shares; stands up for themselves appropriately","Cooperates in routines and works with others"]],"1.3":["Confident self-identity, positive self-worth",["Shows pride in their efforts and achievements, and shares them","Explores roles and identities in pretend play","Shares family, culture and home language; positive image of self and family","Feels accepted in the group; sees themselves as a learner"]],"1.4":["Interacts with care, empathy and respect",["Interested in other children; joins or starts group play","Helps and comforts others; names feelings in self and others","Takes turns and waits; listens to others' views; respects differences","Recognises safe and unsafe situations; seeks help from trusted adults"]],"2.1":["Connected to groups and communities; rights and responsibilities",["Sees themselves as part of family, room and community groups","Cooperates and negotiates roles in play; includes and helps others to join","Gives opinions and contributes to decisions; shows a sense of belonging","Begins to use sustainable practices"]],"2.2":["Responds to diversity with respect",["Shows respect for others; curious about other cultures, families and traditions","Notices similarities and differences between people and responds positively","Listens to others' ideas; plays inclusively; takes part in cultural celebrations"]],"2.3":["Aware of fairness",["Understands rules, expectations and the rights of others","Notices when someone is left out or treated unfairly and responds with kindness","Takes part in negotiating decisions; shows empathy for those treated unfairly"]],"2.4":["Socially responsible; respects the environment",["Explores nature through play; cares for plants, animals and living things","Respects natural and built environments, e.g. packing away and caring for resources","Notices weather and seasons; aware of the impact people have on the environment"]],"3.1":["Social, emotional and mental wellbeing",["Trusts others; stays open to support when upset or frustrated","Communicates needs and feelings; shares humour and happiness","Accepts challenges and copes with frustration; growing self-regulation","Uses positive self-talk; recognises emotions in self and others; makes friendships"]],"3.2":["Physical learning and wellbeing",["Gross motor: climbing, balance, coordination, core strength, moving safely in space","Fine motor: uses tools and equipment with increasing skill (pencils, scissors)","Moves to music, dance and drama"]],"3.3":["Mental and physical health; personal safety",["Recognises and communicates body needs (hunger, thirst, rest)","Growing independence in hygiene and self-care (toileting, handwashing, sunscreen, hat)","Shows care for their own and others' safety; uses calming strategies","Body autonomy and consent; tells a trusted adult when upset"]],"4.1":["Growth mindset and learning dispositions",["Curious and enthusiastic; wonders and asks questions","Follows interests with concentration; starts play from their own ideas","Persists when a task is hard; positive self-talk after a setback (“That's ok!”)","Creative and imaginative; takes up others' ideas to build new learning"]],"4.2":["Thinking skills: problem solving, inquiry, experimentation",["Trial and error; cause and effect; investigates problems they set themselves","Makes predictions; uses patterns; asks questions and experiments","Represents mathematical ideas"]],"4.3":["Transfers and adapts learning across contexts",["Pretend and symbolic play that draws on real life","Copies and practises others' actions, straight away or later","Makes connections between experiences; reuses a strategy that worked in a new situation"]],"4.4":["Resources own learning through people, place, technologies and materials",["Learns with a range of people; uses their senses to explore materials","Builds, takes apart, invents and constructs with natural and made materials","Explores tools, media and technologies; revises an idea from feedback","Retells or creates stories with materials"]],"5.1":["Verbal and non-verbal interaction",["Enjoys conversations; conveys messages with purpose and confidence","Contributes ideas in small and large groups; recounts events","Listens to and follows simple directions; shows they are listening","Takes turns in conversation; uses number and size words"]],"5.2":["Engages with texts and gains meaning",["Responds to stories, rhymes and songs with comments, actions and questions","Takes on literacy and numeracy roles in play","Early literacy: sounds, letter–sound links, concepts of print","Retells stories in sequence"]],"5.3":["Expresses ideas and makes meaning using a range of media",["Uses language, sound, gesture and movement in pretend play to create roles and scripts","Art, drawing, painting, music and dance to express ideas","Uses images and letter-like marks to convey meaning; reading and writing in play"]],"5.4":["Symbols and pattern systems",["Uses symbols in play; notices patterns in routines and time","Links spoken, written and visual representations","Sorts, orders and compares; names colours and shapes","Mark-making and letter formation, e.g. writing their name"]],"5.5":["Digital technologies and media",["Notices technologies in everyday life; uses real or pretend technology in play","Simple device skills, e.g. taking a photo or using basic icons","Uses digital media creatively and with others"]]};
const OB_LETTER = { S: ["With Support", "Needs an adult's help or support to do this."], M: ["Mostly Independent", "Does this mostly on their own, with some prompts or help."],
  C: ["Confident", "Does this on their own, consistently."], N: ["Educator note", "Not a rating: records support given or something to note."] };
const OB_KNOW_LOOK = {
  colours: { "Red": ["#d10000", "#fff"], "Orange": ["#ff9900", "#1f2421"], "Yellow": ["#ffff00", "#1f2421"], "Light green": ["#34a853", "#1f2421"], "Dark green": ["#0b7a40", "#fff"], "Light blue": ["#46bdc6", "#1f2421"],
    "Blue": ["#1155cc", "#fff"], "Purple": ["#9900ff", "#fff"], "Pink": ["#ff00ff", "#1f2421"], "Brown": ["#9c6b2e", "#fff"], "Grey": ["#999999", "#1f2421"], "Black": ["#000000", "#fff"], "White": ["#ffffff", "#1f2421"] },
  shapes: { "Square": '<rect x="6" y="6" width="28" height="28" fill="#0a0" stroke="#000" stroke-width="1.5"/>', "Circle": '<circle cx="20" cy="20" r="15" fill="#66b366" stroke="#000" stroke-width="2"/>',
    "Triangle": '<path d="M20 5L35 33H5z" fill="#c62c33"/>', "Rectangle": '<rect x="3" y="11" width="34" height="18" fill="#ff00aa" stroke="#000" stroke-width="1.5"/>',
    "Star": '<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f1d100" stroke="#000" stroke-width="1"/>', "Hexagon": '<path d="M20 3l15 8.5v17L20 37 5 28.5v-17z" fill="#2266ff"/>',
    "Diamond": '<path d="M20 3l13 17-13 17L7 20z" fill="#ff9900" stroke="#000" stroke-width="1.5"/>', "Oval": '<ellipse cx="20" cy="20" rx="11" ry="16" fill="#2aa6e0"/>' } };
const PB_O = 'stroke="#3d3a33" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const PB_ART = [
  ["feel", "Feelings", "Emotions, kindness, friendships", `<circle cx="24" cy="30" r="15" fill="#f6c95c" ${PB_O}/><circle cx="19" cy="27" r="1.8" fill="#3d3a33"/><circle cx="29" cy="27" r="1.8" fill="#3d3a33"/><path d="M18 34 q6 6 12 0" fill="none" ${PB_O}/> <circle cx="44" cy="38" r="13" fill="#8fb8de" ${PB_O}/><circle cx="40" cy="36" r="1.6" fill="#3d3a33"/><circle cx="48" cy="36" r="1.6" fill="#3d3a33"/><path d="M39 44 q5 -4 10 0" fill="none" ${PB_O}/><path d="M50 40 q1 3 0 5" fill="none" stroke="#5a8fc4" stroke-width="2" stroke-linecap="round"/>`],
  ["grow", "Growing up", "Me, my body, baby to big kid", `<rect x="8" y="10" width="12" height="46" rx="3" fill="#f1e2c4" ${PB_O}/><path d="M8 20h5M8 28h7M8 36h5M8 44h7" ${PB_O}/> <circle cx="34" cy="38" r="5" fill="#f2c7a5" ${PB_O}/><path d="M30 56v-8q4-3 8 0v8" fill="#9cc58c" ${PB_O}/> <circle cx="48" cy="22" r="6" fill="#e9b893" ${PB_O}/><path d="M43 56v-26q5-4 10 0v26" fill="#e7a07e" ${PB_O}/><path d="M26 30 q6 -10 16 -12" fill="none" stroke="#8a8274" stroke-width="1.6" stroke-dasharray="2 3" stroke-linecap="round"/>`],
  ["family", "Families", "Who lives in my house", `<path d="M10 30 L32 12 L54 30" fill="none" ${PB_O}/><path d="M15 27v27h34V27" fill="#f3d9b5" ${PB_O}/><path d="M32 47 c-9 -6 -9 -14 -3 -14 c2 0 3 2 3 3 c0 -1 1 -3 3 -3 c6 0 6 8 -3 14z" fill="#e07a7a" ${PB_O}/>`],
  ["dino", "Dinosaurs", "Fossils, long ago, big and small", `<path d="M22 44 v12 h6 v-12 M40 44 v12 h6 v-12" fill="#6fa65e" ${PB_O}/> <path d="M3 44 Q12 40 18 34 Q28 24 38 30 Q42 22 43 14 Q43 7 50 7 Q58 7 58 13 Q58 18 51 18 Q49 24 50 36 Q51 46 42 48 Q32 50 20 47 Q10 47 3 44 Z" fill="#8cbf7a" ${PB_O}/> <circle cx="52" cy="12" r="1.7" fill="#3d3a33"/><path d="M54 15.5 q2 0 3 -1" fill="none" stroke="#3d3a33" stroke-width="1.4" stroke-linecap="round"/> <circle cx="26" cy="36" r="2.6" fill="#5e9a55"/><circle cx="33" cy="33" r="2.2" fill="#5e9a55"/><circle cx="31" cy="41" r="2" fill="#5e9a55"/><path d="M27 47 Q36 50 45 46" fill="none" stroke="#bfe0a8" stroke-width="2" stroke-linecap="round"/>`],
  ["plant", "Growing plants", "Seeds, gardens, veggie patch", `<path d="M18 40h28l-4 16H22z" fill="#d98b5f" ${PB_O}/><path d="M16 36h32v6H16z" fill="#c4744a" ${PB_O}/><path d="M32 36V22" ${PB_O}/><path d="M32 26 q-12 0 -14 -12 q12 0 14 12z" fill="#9cc58c" ${PB_O}/><path d="M32 22 q10 -2 14 -12 q-12 -1 -14 12z" fill="#6aa65e" ${PB_O}/>`],
  ["bug", "Minibeasts", "Bugs, worms, garden creatures", `<ellipse cx="32" cy="36" rx="17" ry="16" fill="#e0574f" ${PB_O}/><path d="M32 20v32" ${PB_O}/><circle cx="32" cy="19" r="8" fill="#3d3a33"/><path d="M27 13 q-4 -6 -8 -6 M37 13 q4 -6 8 -6" fill="none" ${PB_O}/> <circle cx="24" cy="32" r="3" fill="#3d3a33"/><circle cx="40" cy="32" r="3" fill="#3d3a33"/><circle cx="25" cy="43" r="2.6" fill="#3d3a33"/><circle cx="39" cy="43" r="2.6" fill="#3d3a33"/>`],
  ["fly", "Life cycles", "Caterpillars and butterflies", `<path d="M32 20 q-14 -14 -22 -6 q-6 8 6 16 q-10 6 -4 14 q8 6 20 -10z" fill="#f2a65a" ${PB_O}/><path d="M32 20 q14 -14 22 -6 q6 8 -6 16 q10 6 4 14 q-8 6 -20 -10z" fill="#b48ad1" ${PB_O}/> <rect x="29.5" y="16" width="5" height="34" rx="2.5" fill="#3d3a33"/><path d="M31 16 q-3 -6 -7 -8 M33 16 q3 -6 7 -8" fill="none" ${PB_O}/><circle cx="18" cy="20" r="3" fill="#fff7e0"/><circle cx="46" cy="20" r="3" fill="#fff7e0"/>`],
  ["chick", "Hatching eggs", "Chickens, eggs, baby animals", `<circle cx="32" cy="28" r="13" fill="#f7d65c" ${PB_O}/><circle cx="28" cy="25" r="1.8" fill="#3d3a33"/><path d="M33 28 l6 2 l-6 2z" fill="#f2994a" ${PB_O}/> <path d="M14 38 l6 -4 l5 5 l7 -6 l7 6 l5 -5 l6 4 v4 q0 14 -18 14 q-18 0 -18 -14z" fill="#f6efe0" ${PB_O}/>`],
  ["roo", "Australian animals", "Koalas, kangaroos, wombats", `<circle cx="16" cy="20" r="9" fill="#a9a39a" ${PB_O}/><circle cx="48" cy="20" r="9" fill="#a9a39a" ${PB_O}/><circle cx="16" cy="20" r="4" fill="#efe6da"/><circle cx="48" cy="20" r="4" fill="#efe6da"/> <circle cx="32" cy="34" r="18" fill="#bdb7ad" ${PB_O}/><ellipse cx="32" cy="38" rx="5" ry="7" fill="#3d3a33"/><circle cx="24" cy="30" r="2" fill="#3d3a33"/><circle cx="40" cy="30" r="2" fill="#3d3a33"/>`],
  ["bird", "Birds", "Nests, feathers, backyard birds", `<path d="M10 46 q22 14 44 0 q-2 8 -22 10 q-20 -2 -22 -10z" fill="#b98b5a" ${PB_O}/><path d="M12 46 q20 6 40 0" fill="none" stroke="#8a6338" stroke-width="2"/> <path d="M20 40 q0 -16 14 -18 q10 -1 12 8 l8 2 l-8 3 q-2 6 -8 5 z" fill="#6fa8d6" ${PB_O}/><circle cx="40" cy="28" r="1.8" fill="#3d3a33"/><path d="M26 34 q6 -6 12 0" fill="none" stroke="#3f78ad" stroke-width="2" stroke-linecap="round"/>`],
  ["sea", "The ocean", "Sea creatures, beach, rock pools", `<path d="M8 50 q6 -6 12 0 t12 0 t12 0 t12 0 v8 H8z" fill="#7cb7d9" ${PB_O}/><path d="M14 30 q12 -12 26 0 q-14 12 -26 0z" fill="#f2a65a" ${PB_O}/><path d="M40 30 l10 -7 v14z" fill="#f2a65a" ${PB_O}/><circle cx="21" cy="28" r="1.8" fill="#3d3a33"/> <circle cx="48" cy="14" r="2.5" fill="none" stroke="#7cb7d9" stroke-width="2"/><circle cx="53" cy="8" r="1.6" fill="none" stroke="#7cb7d9" stroke-width="1.6"/>`],
  ["water", "Water", "Floating, sinking, rain, puddles", `<path d="M32 8 q16 20 16 32 a16 16 0 0 1 -32 0 q0 -12 16 -32z" fill="#8fc3e6" ${PB_O}/><path d="M24 40 q0 8 8 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
  ["sky", "Weather", "Sun, rain, wind, seasons", `<circle cx="22" cy="22" r="10" fill="#f7c948" ${PB_O}/><path d="M22 6v-2M8 22h-3M12 12l-2-2M32 12l2-2" ${PB_O}/> <path d="M20 44 q-8 0 -8 -7 q0 -7 8 -7 q2 -9 12 -9 q10 0 12 9 q8 0 8 7 q0 7 -8 7z" fill="#eef1f3" ${PB_O}/><path d="M24 50l-2 6M34 50l-2 6M44 50l-2 6" stroke="#5a8fc4" stroke-width="2.4" stroke-linecap="round"/>`],
  ["space", "Space", "Planets, the moon, stars", `<circle cx="30" cy="34" r="15" fill="#e7a07e" ${PB_O}/><ellipse cx="30" cy="34" rx="26" ry="7" fill="none" stroke="#7a6f92" stroke-width="3" transform="rotate(-18 30 34)"/><path d="M24 28 q4 -3 8 0" fill="none" stroke="#c97a5a" stroke-width="2" stroke-linecap="round"/> <path d="M50 8 l2 5 l5 1 l-4 3 l1 5 l-4 -3 l-4 3 l1 -5 l-4 -3 l5 -1z" fill="#f7d65c" ${PB_O}/>`],
  ["light", "Light and shadow", "Torches, shadows, day and night", `<path d="M10 22h20v14H10z" fill="#7a6f92" ${PB_O}/><path d="M30 20 l6 -4 v26 l-6 -4z" fill="#a99bc4" ${PB_O}/><path d="M36 18 L58 6 V52 L36 40z" fill="#f7e9a6" opacity=".8"/><path d="M46 40 q2 -10 8 -10 q-2 6 2 10 z" fill="#3d3a33" opacity=".75"/>`],
  ["build", "Building", "Blocks, construction, bridges", `<rect x="8" y="40" width="20" height="16" rx="2" fill="#e0574f" ${PB_O}/><rect x="30" y="40" width="20" height="16" rx="2" fill="#6fa8d6" ${PB_O}/><rect x="18" y="24" width="22" height="16" rx="2" fill="#f7c948" ${PB_O}/><path d="M22 24 L29 10 L36 24z" fill="#9cc58c" ${PB_O}/>`],
  ["bus", "Transport", "Cars, trains, how we get around", `<rect x="6" y="16" width="52" height="30" rx="7" fill="#f7c948" ${PB_O}/><rect x="12" y="21" width="11" height="10" rx="2" fill="#dceefa" ${PB_O}/><rect x="27" y="21" width="11" height="10" rx="2" fill="#dceefa" ${PB_O}/><rect x="42" y="21" width="10" height="10" rx="2" fill="#dceefa" ${PB_O}/> <circle cx="18" cy="47" r="6" fill="#3d3a33"/><circle cx="46" cy="47" r="6" fill="#3d3a33"/><circle cx="18" cy="47" r="2" fill="#bbb"/><circle cx="46" cy="47" r="2" fill="#bbb"/>`],
  ["help", "Community helpers", "Firefighters, doctors, police", `<path d="M10 42 q0 -26 22 -26 q22 0 22 26z" fill="#e0574f" ${PB_O}/><path d="M6 42h52v6H6z" fill="#c4433c" ${PB_O}/><path d="M32 16v26" stroke="#c4433c" stroke-width="3"/><path d="M26 26h12v10H26z" fill="#f7c948" ${PB_O}/>`],
  ["earth", "Caring for our world", "Recycling, sustainability, nature", `<circle cx="32" cy="32" r="22" fill="#8fc3e6" ${PB_O}/><path d="M18 22 q6 -4 10 0 q4 6 -2 10 q-6 2 -4 10 q-6 -4 -6 -12z M38 14 q8 2 10 10 q-6 0 -8 6 q-6 -2 -4 -8 q-2 -6 2 -8z M36 40 q6 -2 10 2 q-2 8 -10 10 q-2 -6 0 -12z" fill="#8cbf7a" stroke="#5e9a55" stroke-width="1.6" stroke-linejoin="round"/>`],
  ["leaf", "Country and culture", "First Nations perspectives, the land we're on", `<path d="M14 52 q-4 -26 22 -40 q8 22 -6 34 q-8 6 -16 6z" fill="#9ab88a" ${PB_O}/><path d="M14 52 q8 -16 20 -34" fill="none" stroke="#5e7d4f" stroke-width="2" stroke-linecap="round"/> <path d="M30 54 q6 -18 26 -22 q0 18 -16 24 q-6 2 -10 -2z" fill="#b9c99a" ${PB_O}/><path d="M32 54 q10 -12 22 -20" fill="none" stroke="#7a9060" stroke-width="2" stroke-linecap="round"/>`],
  ["food", "Food and cooking", "Healthy eating, baking, where food comes from", `<path d="M8 32h48q0 22 -24 22q-24 0 -24 -22z" fill="#f3d9b5" ${PB_O}/><circle cx="22" cy="28" r="6" fill="#e0574f" ${PB_O}/><circle cx="34" cy="26" r="7" fill="#8cbf7a" ${PB_O}/><circle cx="45" cy="29" r="5" fill="#f2a65a" ${PB_O}/><path d="M22 22 q1 -4 4 -5" fill="none" stroke="#5e9a55" stroke-width="2" stroke-linecap="round"/>`],
  ["body", "Healthy bodies", "Teeth, hand washing, staying well", `<path d="M18 14 q6 -4 14 0 q8 -4 14 0 q6 6 2 20 q-2 10 -4 18 q-2 4 -4 0 l-4 -14 q-4 -4 -8 0 l-4 14 q-2 4 -4 0 q-2 -8 -4 -18 q-4 -14 2 -20z" fill="#fbfaf6" ${PB_O}/><path d="M22 20 q4 -2 8 0" fill="none" stroke="#c9c3b6" stroke-width="2" stroke-linecap="round"/> <path d="M48 10 l2 4 l4 1 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -1z" fill="#8fc3e6"/>`],
  ["art", "Art and making", "Painting, clay, creating", `<path d="M32 8 q24 0 24 22 q0 10 -10 8 q-6 -1 -6 5 q0 8 -8 9 q-24 2 -24 -20 q0 -24 24 -24z" fill="#f3d9b5" ${PB_O}/><circle cx="22" cy="22" r="4" fill="#e0574f"/><circle cx="34" cy="17" r="4" fill="#f7c948"/><circle cx="45" cy="23" r="4" fill="#6fa8d6"/><circle cx="20" cy="35" r="4" fill="#8cbf7a"/><circle cx="31" cy="38" r="3.5" fill="#fbfaf6" ${PB_O}/>`],
  ["music", "Music and movement", "Instruments, songs, dance", `<ellipse cx="32" cy="22" rx="20" ry="7" fill="#f6efe0" ${PB_O}/><path d="M12 22v20q0 7 20 7q20 0 20 -7V22" fill="#e0574f" ${PB_O}/><path d="M12 30 l10 12 l10 -12 l10 12 l10 -12" fill="none" stroke="#f7c948" stroke-width="2.4" stroke-linejoin="round"/> <path d="M40 12 L54 4 M24 12 L10 4" ${PB_O}/><circle cx="55" cy="4" r="2.6" fill="#b98b5a" ${PB_O}/><circle cx="9" cy="4" r="2.6" fill="#b98b5a" ${PB_O}/>`],
  ["paint", "Painting", "Brushes, easels, colour mixing", `<path d="M8 50 q10 -10 20 -2 t22 -4" fill="none" stroke="#6fa8d6" stroke-width="6" stroke-linecap="round"/><path d="M8 50 q10 -10 20 -2" fill="none" stroke="#e0574f" stroke-width="6" stroke-linecap="round"/> <path d="M50 6 L56 12 L34 36 L28 30z" fill="#c98a5a" ${PB_O}/><path d="M28 30 L34 36 L31 39 L25 33z" fill="#c9c3b6" ${PB_O}/><path d="M25 33 L31 39 q-4 8 -12 8 q0 -8 6 -16z" fill="#f7c948" ${PB_O}/>`],
  ["cut", "Cutting and sticking", "Scissors, glue, paper", `<path d="M24 38 L48 8 L52 12 L30 40z" fill="#c9c3b6" ${PB_O}/><path d="M40 38 L16 8 L12 12 L34 40z" fill="#dcd6ca" ${PB_O}/><circle cx="32" cy="33" r="2" fill="#3d3a33"/> <circle cx="22" cy="48" r="7" fill="none" stroke="#e0574f" stroke-width="4"/><circle cx="42" cy="48" r="7" fill="none" stroke="#e0574f" stroke-width="4"/>`],
  ["glue", "Collage", "Paper scraps, natural materials, textures", `<rect x="8" y="30" width="20" height="16" rx="2" fill="#f7c948" ${PB_O} transform="rotate(-12 18 38)"/><rect x="22" y="36" width="20" height="16" rx="2" fill="#8cbf7a" ${PB_O} transform="rotate(8 32 44)"/><circle cx="16" cy="52" r="5" fill="#e0574f" ${PB_O}/> <rect x="40" y="16" width="12" height="32" rx="3" fill="#b48ad1" ${PB_O}/><rect x="40" y="8" width="12" height="9" rx="2" fill="#f6efe0" ${PB_O}/><path d="M43 26h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`],
  ["clay", "Clay and playdough", "Squishing, rolling, sculpting", `<path d="M10 50 q0 -10 10 -10 q4 -8 12 -4 q10 -4 14 6 q8 2 8 8z" fill="#f2a65a" ${PB_O}/><circle cx="22" cy="44" r="1.6" fill="#c9762e"/><circle cx="36" cy="42" r="1.6" fill="#c9762e"/> <rect x="14" y="14" width="34" height="10" rx="5" fill="#d9a066" ${PB_O} transform="rotate(-15 31 19)"/><path d="M6 24 l8 -2 M48 12 l8 -2" stroke="#8a6338" stroke-width="4" stroke-linecap="round"/>`],
  ["beads", "Threading and weaving", "Beads, yarn, sewing", `<path d="M6 16 q14 30 28 18 t24 14" fill="none" stroke="#8a8274" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="26" r="5" fill="#e0574f" ${PB_O}/><circle cx="21" cy="34" r="5" fill="#f7c948" ${PB_O}/> <rect x="27" y="29" width="10" height="10" rx="2" fill="#6fa8d6" ${PB_O}/><circle cx="44" cy="36" r="5" fill="#8cbf7a" ${PB_O}/><circle cx="53" cy="44" r="5" fill="#b48ad1" ${PB_O}/>`],
  ["book", "Books and stories", "Favourite stories, retelling, authors", `<path d="M32 18 q-10 -6 -24 -4 v34 q14 -2 24 4z" fill="#fbfaf6" ${PB_O}/><path d="M32 18 q10 -6 24 -4 v34 q-14 -2 -24 4z" fill="#f3d9b5" ${PB_O}/><path d="M32 18v34" ${PB_O}/> <path d="M13 24 q8 -1 14 2 M13 31 q8 -1 14 2 M37 26 q6 -3 14 -2 M37 33 q6 -3 14 -2" fill="none" stroke="#c9c3b6" stroke-width="2" stroke-linecap="round"/><path d="M47 4 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1z" fill="#f7c948" ${PB_O}/>`],
  ["count", "Numbers and counting", "Counting, sorting, measuring", `<rect x="6" y="34" width="18" height="18" rx="3" fill="#e0574f" ${PB_O}/><rect x="24" y="22" width="18" height="18" rx="3" fill="#f7c948" ${PB_O}/><rect x="40" y="36" width="18" height="18" rx="3" fill="#6fa8d6" ${PB_O}/> <text x="15" y="48" text-anchor="middle" font-family="Montserrat, Arial" font-weight="800" font-size="13" fill="#fff">1</text><text x="33" y="36" text-anchor="middle" font-family="Montserrat, Arial" font-weight="800" font-size="13" fill="#5a330c">2</text><text x="49" y="50" text-anchor="middle" font-family="Montserrat, Arial" font-weight="800" font-size="13" fill="#fff">3</text>`],
  ["shapes", "Shapes and patterns", "Shapes around us, repeating patterns", `<circle cx="20" cy="40" r="13" fill="#e0574f" ${PB_O}/><path d="M32 8 L48 34 H16z" fill="#f7c948" ${PB_O}/><rect x="34" y="34" width="22" height="22" rx="2" fill="#6fa8d6" ${PB_O}/>`],
  ["rainbow", "Rainbows and colour", "Mixing colours, light, rainbows", `<path d="M8 46 a24 24 0 0 1 48 0" fill="none" stroke="#e0574f" stroke-width="5"/><path d="M13 46 a19 19 0 0 1 38 0" fill="none" stroke="#f2a65a" stroke-width="5"/><path d="M18 46 a14 14 0 0 1 28 0" fill="none" stroke="#f7c948" stroke-width="5"/><path d="M23 46 a9 9 0 0 1 18 0" fill="none" stroke="#8cbf7a" stroke-width="5"/> <path d="M2 50 q0 -6 6 -6 q2 -5 8 -3 q5 0 5 5 q4 0 4 4z" fill="#fff" ${PB_O}/><path d="M39 50 q0 -6 6 -6 q2 -5 8 -3 q5 0 5 5 q4 0 4 4z" fill="#fff" ${PB_O}/>`],
  ["party", "Celebrations", "Birthdays, festivals, special days", `<path d="M4 12 q28 14 56 0" fill="none" ${PB_O}/><path d="M10 15 l4 12 l5 -10z" fill="#e0574f" ${PB_O}/><path d="M24 19 l3 12 l6 -11z" fill="#f7c948" ${PB_O}/><path d="M38 20 l4 11 l4 -12z" fill="#6fa8d6" ${PB_O}/><path d="M50 16 l3 11 l5 -13z" fill="#8cbf7a" ${PB_O}/> <ellipse cx="30" cy="44" rx="9" ry="11" fill="#b48ad1" ${PB_O}/><path d="M30 55 l-2 3 h4z" fill="#b48ad1" ${PB_O}/><path d="M30 58 q4 3 0 6" fill="none" stroke="#8a8274" stroke-width="1.6"/><path d="M26 38 q2 -3 5 -3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`],
  ["pets", "Pets", "Caring for animals, our own pets", `<ellipse cx="14" cy="28" rx="7" ry="13" fill="#8a6338" ${PB_O} transform="rotate(20 14 28)"/><ellipse cx="50" cy="28" rx="7" ry="13" fill="#8a6338" ${PB_O} transform="rotate(-20 50 28)"/> <circle cx="32" cy="32" r="18" fill="#d9a066" ${PB_O}/><ellipse cx="32" cy="42" rx="9" ry="7" fill="#f3d9b5"/><circle cx="25" cy="29" r="2.2" fill="#3d3a33"/><circle cx="39" cy="29" r="2.2" fill="#3d3a33"/><ellipse cx="32" cy="38" rx="4" ry="3" fill="#3d3a33"/><path d="M28 44 q4 3 8 0" fill="none" ${PB_O}/>`],
  ["farm", "Farm animals", "Cows, pigs, sheep, where milk comes from", `<path d="M14 20 l2 -12 l10 8z M50 20 l-2 -12 l-10 8z" fill="#f2a6b8" ${PB_O}/><circle cx="32" cy="34" r="20" fill="#f7c1cc" ${PB_O}/> <ellipse cx="32" cy="40" rx="10" ry="7" fill="#f2a6b8" ${PB_O}/><ellipse cx="28" cy="40" rx="2" ry="3" fill="#a0456a"/><ellipse cx="36" cy="40" rx="2" ry="3" fill="#a0456a"/><circle cx="24" cy="28" r="2.2" fill="#3d3a33"/><circle cx="40" cy="28" r="2.2" fill="#3d3a33"/>`],
  ["tree", "Trees and seasons", "Autumn leaves, the changing year", `<rect x="28" y="36" width="8" height="22" rx="2" fill="#8a6338" ${PB_O}/><circle cx="32" cy="24" r="18" fill="#8cbf7a" ${PB_O}/><path d="M32 6 a18 18 0 0 1 0 36z" fill="#f2a65a"/><circle cx="32" cy="24" r="18" fill="none" ${PB_O}/> <path d="M50 46 q6 2 6 8 q-6 0 -8 -6z" fill="#e0574f" ${PB_O}/><path d="M8 50 q-2 6 3 8 q2 -5 -3 -8z" fill="#f7c948" ${PB_O}/>`],
  ["sand", "Sand and digging", "Sandpit, mud, holes and tunnels", `<path d="M4 58 q14 -14 28 -10 q14 -6 28 10z" fill="#f1d9a0" ${PB_O}/><path d="M14 22 h22 l-4 24 h-14z" fill="#e0574f" ${PB_O}/><path d="M14 22 q11 -12 22 0" fill="none" ${PB_O}/> <path d="M54 8 L44 34" ${PB_O}/><path d="M40 32 l8 3 l-2 10 q-6 1 -9 -4z" fill="#6fa8d6" ${PB_O}/>`],
  ["night", "Day and night", "The moon, sleep, nocturnal animals", `<path d="M38 8 a22 22 0 1 0 18 34 a18 18 0 1 1 -18 -34z" fill="#f4ecc8" ${PB_O}/><path d="M12 12 l1.5 3.5 l3.5 1 l-3 2 l1 3.5 l-3 -2 l-3 2 l1 -3.5 l-3 -2 l3.5 -1z" fill="#f7d65c"/> <path d="M50 52 h6 l-6 6 h6 M44 44 h4 l-4 4 h4" fill="none" stroke="#7a6f92" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],
];
const PB_ART_GROUPS = [["Me and people", ["feel", "grow", "family", "help", "party"]], ["Animals and nature", ["dino", "plant", "bug", "fly", "chick", "roo", "bird", "sea", "pets", "farm", "tree"]],
  ["The world around us", ["water", "sky", "space", "light", "night", "build", "bus", "earth", "leaf", "sand"]], ["Learning and everyday life", ["food", "body", "book", "count", "shapes"]],
  ["Arts and craft", ["art", "paint", "cut", "glue", "clay", "beads", "rainbow", "music"]]];

/* ---------- this phone's sign-in ----------
   The passcode is sent once. The script sends back a signed pass for that room, which is what this phone keeps and sends each time. */
const CFG = window.APP_CONFIG || {}, PREVIEW = /[?&]preview\b/.test(location.search);   // (?preview: made-up children, for the portal's Rooms tab)
const phone = { get(k) { if (PREVIEW) return null; try { return JSON.parse(localStorage.getItem("roomapp." + k)); } catch (e) { return null; } },
  set(k, v) { if (PREVIEW) return; try { if (v == null) localStorage.removeItem("roomapp." + k); else localStorage.setItem("roomapp." + k, JSON.stringify(v)); } catch (e) {} } };
let ME = phone.get("signin"), roomKey = ME && ME.room ? ME.room.key : "";   // ME: { token, room: { key, name, leaf } }

/* ---------- asking the Google script ----------
   Every request goes as plain text (so the browser needs no extra permission check), with nothing private in the web address.
   lastFail says why the last one didn't work: "net" (no signal), "slow", "busy" or "google". */
let lastFail = "";
function failed(code, words) { lastFail = code; const e = new Error(words || "Couldn't reach Google just now."); e.code = code; return e; }
async function post(body, wait) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), wait); let j;
  try { const r = await fetch(CFG.script, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), signal: stop.signal, credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer" }); j = await r.json(); }
  catch (e) { throw navigator.onLine === false ? failed("net", "No signal just now.") : stop.signal.aborted ? failed("slow", "Google is taking too long to answer.") : failed("google"); }
  finally { clearTimeout(timer); }
  if (!j || j.ok !== true) throw failed((j && j.code) || "google", j && j.say);
  lastFail = ""; return j.r;
}
async function call(fn, ...args) {
  if (PREVIEW) return window.PREVIEW_CALL(fn, args);
  if (!ME) throw failed("pass");
  const token = ME.token;
  try { return await post({ token, fn, args }, /^upload/.test(fn) ? 90000 : 60000); }
  catch (e) { if (e.code === "pass" && ME && ME.token === token) signedOut(); throw e; }
}
/* ---------- kept on this phone: only what's needed (unsent entries, half-written ones, today's list, the last educator) ----------
   Each room has its own, so changing room never sends one room's entries to another. A copy is also held in memory while the app is
   open, for when the phone won't let the app keep anything (22 Oct) */
const mem = {}; let cantKeep = false;
const store = { at: k => "roomapp." + roomKey + "." + k,
  get(k, d) { const n = store.at(k); if (!PREVIEW && !(n in mem)) try { const v = localStorage.getItem(n); if (v) return JSON.parse(v); } catch (e) {} return n in mem ? JSON.parse(mem[n]) : d; },
  set(k, v) { const n = store.at(k), s = JSON.stringify(v); if (PREVIEW) { mem[n] = s; return; } try { localStorage.setItem(n, s); delete mem[n]; } catch (e) { mem[n] = s; cantKeep = true; } } };
// photos picked but not saved yet are too big for that small store, so they go in the phone's bigger one, by name
const pix = { db: null, has: new Set(),
  open() { return pix.db || (pix.db = new Promise((ok, no) => { const r = indexedDB.open("roomapp", 1); r.onupgradeneeded = () => r.result.createObjectStore("pics"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); })); },
  async run(how, go) { const db = await pix.open(); return new Promise((ok, no) => { const t = db.transaction("pics", how), r = go(t.objectStore("pics")); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); },
  keep(list) { if (PREVIEW) return; (list || []).forEach(p => { const n = store.at(p.name); if (!p.data || pix.has.has(n)) return; pix.has.add(n); pix.run("readwrite", s => s.put(p.data, n)).catch(() => { pix.has.delete(n); cantKeep = true; }); }); },
  async load(list) { const out = []; for (const p of list || []) { if (p.data) { out.push(p); continue; } let data = null; try { data = await pix.run("readonly", s => s.get(store.at(p.name))); } catch (e) {} if (data) out.push({ name: p.name, data }); } return out; },
  // the ones no half-written entry is using any more
  async tidy() { if (PREVIEW) return; try { const pre = store.at(""), used = new Set(Object.values(drafts()).flatMap(d => ((d.f || {}).pics || []).map(p => store.at(p.name))));
    for (const n of await pix.run("readonly", s => s.getAllKeys())) if (n.startsWith(pre) && !used.has(n)) { await pix.run("readwrite", s => s.delete(n)); pix.has.delete(n); } } catch (e) {} } };
const el = (tag, attrs, ...kids) => { const n = document.createElement(tag); Object.entries(attrs || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k === "class") n.className = v; else if (k === "text") n.textContent = v; else if (k.startsWith("on")) n[k] = v; else n.setAttribute(k, v === true ? "" : v); }); kids.flat().forEach(k => k != null && k !== false && n.append(k)); return n; };
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const dm = s => s.slice(8, 10) + "/" + s.slice(5, 7);
const list = v => Array.isArray(v) ? v : v ? [v] : [];
const uid = () => "ob" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const app = document.getElementById("app");
let S = null, view = { name: "home" }, termKey = null, sending = false, saving = false;
function say(t) { const m = el("div", { class: "msg", text: t }); document.body.append(m); setTimeout(() => m.remove(), 2800); }
function sheet(title, meta, ...kids) { const bg = el("div", { class: "sheet-bg", onclick: e => { if (e.target === bg) bg.remove(); } }), s = el("div", { class: "sheet", role: "dialog" }, el("h3", { text: title }), meta ? el("div", { class: "meta", text: meta }) : null, ...kids); bg.append(s); document.body.append(bg); return bg; }
// a yes / no question in a sheet (in the app's own style)
function ask(title, meta, yes, onYes, no, onNo) {
  const bg = sheet(title, meta, el("div", { class: "foot", style: "position:static;padding:10px 0 0" },
    el("button", { class: "btn", text: no || "Keep it", onclick: () => { bg.remove(); if (onNo) onNo(); } }), el("button", { class: "btn dark", text: yes, onclick: () => { bg.remove(); onYes(); } })));
}
const tip = () => el("div", { class: "tip", text: "🎤 Tip: tap the microphone on the keyboard to speak instead of typing." });
const now = () => iso(new Date()), clock = d => d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0");

/* ---------- a new form: the educator and date carry over (the date only for the rest of today) ---------- */
function newForm(src, more) {
  const rem = store.get("date", null), d = rem && rem.on === now() ? rem.d : now();
  return Object.assign({ source: src, children: [], date: d, educator: store.get("educator", ""), values: {}, text: "", code: "", tag: "", step: 0, open: {} }, more || {});
}

/* ---------- half-written work: everything is kept on the phone until it's saved or discarded, photos included (29 Dec) ----------
   One of each kind can be waiting: an observation or Children's voice entry ("main"), and one each of the others in OWN. */
// children's voice forms (20 Oct): each has its own colour, as on the portal's tab
const VC = { vmoment: { kind: "moment", name: "Incidental moment", icon: "✦", colour: "#b5701e", pre: "cm" },
  vdisc: { kind: "discussion", name: "Group discussion", icon: "💬", colour: "#3d7a3a", pre: "cd" },
  vphoto: { kind: "photo", name: "Photo moment", icon: "📷", colour: "#3b6ea5", pre: "cp" } };
const MAIN = ["pick", "steps", "group", "general", "vmoment", "vdisc", "vphoto", "know"];
const OWN = { pentry: d => "📖 " + (d.p ? d.p.title : "Project") + " · " + PK[d.f.kind][1], pnew: d => "📖 New project" + (d.f.title.trim() ? " · " + d.f.title.trim() : ""),
  bwrite: d => d.f.reply ? "↩ Reply to " + (d.f.reply.by || "a message") : "📋 Message for " + (BDAYS.find(b => b[0] === d.f.day) || ["", "the board"])[1], ideanew: d => "💡 Idea" + (d.f.title.trim() ? " · " + d.f.title.trim() : ""),
  rwrite: d => "✎ Reflection · week of " + wkShort(d.f.week), spnew: () => "🏐 Sport note", fixnew: d => "🔧 Something to fix" + (d.f.text.trim() ? " · " + d.f.text.trim().slice(0, 40) : "") };
const slotOf = name => MAIN.includes(name) ? "main" : OWN[name] ? name : "";
const drafts = () => store.get("drafts", {}) || {};
// is there anything in this form worth keeping?
function working(name, f) {
  if (!f) return false; if (f.half) return true;
  if (OWN[name]) return ["title", "notes", "src", "text", "began"].some(k => typeof f[k] === "string" && f[k].trim()) || (f.pics || []).length > 0 || (f.images || []).length > 0 || Object.values(f.said && typeof f.said === "object" ? f.said : {}).some(v => String(v || "").trim());
  return VC[name] ? hasWork(f) : f.children.length > 0;
}
function keepDraft() {
  const slot = slotOf(view.name), f = view.f; if (!slot || !f || !S || saving || f.saving) return;
  const D = drafts();
  if (!working(view.name, f)) { if (!D[slot]) return; delete D[slot]; }
  else { f.startedAt = f.startedAt || { on: now(), time: clock(new Date()) };
    const k = Object.assign({}, f, { sharePics: [], failed: "" }); if (f.pics) { k.pics = f.pics.map(p => ({ name: p.name })); pix.keep(f.pics); }
    D[slot] = Object.assign({ view: view.name, src: view.src, f: k }, view.p ? { p: view.p } : {}); }
  store.set("drafts", D);
}
// (anything typed, picked or ticked in a form is kept as it happens, not only when the screen changes)
["input", "change"].forEach(n => document.addEventListener(n, () => keepDraft()));
addEventListener("pagehide", () => keepDraft());
const getDraft = slot => { const d = drafts()[slot || "main"]; return d && d.f && slotOf(d.view) ? d : null; };
const allDrafts = () => ["main", ...Object.keys(OWN)].map(getDraft).filter(Boolean);
function dropDraft(slot) { slot = slot || slotOf(view.name) || "main"; const D = drafts(); if (D[slot]) { delete D[slot]; store.set("drafts", D); pix.tidy(); } }
const draftName = d => { if (OWN[d.view]) return OWN[d.view](d); const info = OB_SRC[d.src] || VC[d.view], kids = d.f.children.length ? d.f.children : d.f.child ? [d.f.child] : [];
  return info.icon + " " + (d.f.editId ? "Changes to " : "") + info.name + (kids.length ? " · " + (kids.length > 2 ? kids.length + " children" : kids.join(", ")) : ""); };
const draftWhen = d => { const s = d.f.startedAt || { on: now(), time: "" }; return s.on === now() ? s.time : dm(s.on); };
// before starting something new: carry on with the unfinished one of that kind, or let it go
function startNew(go, slot) {
  const d = getDraft(slot); if (!d) { go(); return; }
  ask("You have one unfinished", draftName(d) + " · started " + draftWhen(d), "Discard it and start new", () => { dropDraft(slot || "main"); go(); }, "Carry on with it", () => resume(d));
}
async function resume(d) {
  const f = d.f, n = (f.pics || []).length; delete f.saving; f.failed = ""; f.fresh = false; if (f.pics) f.pics = await pix.load(f.pics);
  view = Object.assign({ name: d.view, src: d.src, f }, d.p ? { p: d.p } : {}); draw(); reopen(f);
  if (n && f.pics.length < n) say(n - f.pics.length === 1 ? "One photo couldn't be kept. Please add it again." : "Some photos couldn't be kept. Please add them again.");
}
// Cancel asks first if anything's been written. ‹ Back just leaves, and it's kept
const drop = back => { const slot = slotOf(view.name), out = () => { dropDraft(slot); back(); }; if (working(view.name, view.f)) ask("Discard this?", "What you've filled in will be lost.", "Discard", out); else out(); };
const away = back => { keepDraft(); if (getDraft(slotOf(view.name))) say("Kept on this phone. Carry on with it from Home."); back(); };
/* words typed in a panel (a question, what a child said, the box for each child) that haven't been added to the form yet are kept too:
   f.half = { w: which panel, id: the line being changed, child, text } or { w, together, kids } */
function halfway(f, bg, what, read, now2) {
  const put = () => { f.half = Object.assign({}, what, read()); keepDraft(); };
  bg.addEventListener("input", put); if (now2) put();
  const gone = bg.remove.bind(bg); bg.remove = () => { delete f.half; gone(); keepDraft(); };
}
function reopen(f) {
  const h = f.half; if (!h || !VC[view.name]) return; delete f.half; const t = h.id ? (f.thread || []).find(o => o._id === h.id) : null;
  if (h.w === "q") askQuestion(f, t, h.text); else if (h.w === "ed") eduVoice(f, t, h.text); else if (h.w === "said") saidWhat(f, t, h.child, h.text); else if (h.w === "mg") momentGroup(f, h); else if (h.w === "tg") threadGroup(f, h);
}
// leaving a form on purpose: ask first if anything's been filled in
function hasWork(f) { return !!(f.text && f.text.trim()) || !!f.code || Object.values(f.values || {}).some(v => list(v).length) || Object.values(f.rows || {}).some(r => r.text.trim() || Object.values(r.values).some(v => list(v).length))
  || ["topic", "summary", "notes", "context", "session", "tags", "follow"].some(k => typeof f[k] === "string" && f[k].trim()) || (typeof f.said === "string" ? !!f.said.trim() : (f.said || []).some(s => s.text && s.text.trim()))
  || (f.pics || []).length > 0 || (f.thread || []).some(t => t.text && t.text.trim()); }
function cancel() {
  const f = view.f, slot = slotOf(view.name), out = () => { dropDraft(slot); view = { name: "home" }; draw(); };
  if (f && hasWork(f)) ask(f.editId ? "Stop without saving the changes?" : VC[view.name] ? "Discard this " + VC[view.name].name.toLowerCase() + "?" : "Discard this observation?", f.editId ? "What's already saved stays as it was." : "What you've filled in will be lost.", f.editId ? "Stop" : "Discard", out); else out();
}

/* ---------- terms ---------- */
function termOf(d) {
  const t = (S.settings.terms || {})[d.slice(0, 4)];
  if (t && t.every(p => p && p[0] && p[1])) { for (let i = 0; i < 4; i++) if (d >= t[i][0] && d <= t[i][1]) return d.slice(0, 4) + "-" + (i + 1);
    for (let i = 0; i < 4; i++) if (d < t[i][0]) return d.slice(0, 4) + "-" + (i + 1); return (+d.slice(0, 4) + 1) + "-1"; }
  return null;
}
const termName = k => "Term " + k.split("-")[1] + " · " + k.split("-")[0];
const kidsFor = y => (S.kids[y] && S.kids[y].length ? S.kids[y] : S.kids[Object.keys(S.kids).sort().pop()] || []);
/* ---------- the day's children (22 Oct): only those booked in on the form's date (Student Permissions' days) ----------
   A child with no days set always shows; a weekend, or a day nobody's booked, shows everyone; "Show everyone" covers a
   swapped or extra day. Anyone already picked stays in the list. */
const WEEKDAY = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], DAYNAME = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday" };
const dayOf = date => WEEKDAY[new Date(date + "T00:00").getDay()];
function onDay(k, date) { const d = ((S.days || {})[date.slice(0, 4)] || {})[k], wd = dayOf(date); return !d || !d.length || !DAYNAME[wd] || d.includes(wd); }
function dayKids(kids, f) {
  if (f.everyone) return kids;
  const picked = new Set([...(f.children || []), f.child].filter(Boolean)), shown = kids.filter(k => onDay(k, f.date) || picked.has(k));
  return shown.length ? shown : kids;
}
// the line under the children: who's showing, and the switch between the day's children and everyone
function dayNote(kids, f) {
  const wd = dayOf(f.date), shown = dayKids(kids, f).length; if (!DAYNAME[wd] || (!f.everyone && shown === kids.length)) return null;
  return el("div", { class: "daynote" }, f.everyone ? "Showing everyone · " : "Showing the " + shown + " booked in on " + DAYNAME[wd] + " · ",
    el("button", { class: "link", text: f.everyone ? "Only " + DAYNAME[wd] + "'s children" : "Show everyone", onclick: () => { f.everyone = !f.everyone; draw(); } }));
}

/* ---------- what exists this term: the PC's observations, the inbox, and anything still on this phone ---------- */
function entriesFor(k) {
  const [y, t] = k.split("-"), seen = new Map();
  const add = e => { if (e.year === y && String(e.term) === t && !seen.has(e.id)) seen.set(e.id, e); };
  // (the phone's own copy first, so a change still waiting to send counts over the older one)
  store.get("pending", []).forEach(e => add({ id: e._id, source: e.source, children: e.children, year: e.year, term: e.term, code: e.code, keys: Object.keys(e.values || {}).filter(x => list(e.values[x]).length) }));
  S.inbox.forEach(add); S.seen.forEach(add);
  return [...seen.values()];
}
function codesOf(e) {
  if (e.source === "general") return e.code ? e.code.split(", ") : [];
  const out = new Set(); (OB_SRC[e.source].cols || []).forEach(c => { if (c.codes && (e.keys || []).includes(c.k)) c.codes.forEach(x => out.add(x)); }); return [...out];
}

/* ---------- screens ---------- */
function draw() {
  if (!S) { if (!ME && !PREVIEW) gate(); return; }                    // (signed out, or the room isn't here yet)
  app.replaceChildren();
  if (view.name === "home" || view.name === "board") questNow = null;   // (18 Nov: a quest started from @Messages shows on its forms until home again)
  ({ home, pick, steps, group, general, saved, left, vmoment, vdisc, vphoto, pentry, pnew, know, bwrite, board, kid, sport, spnew, cklist, ckopen, ideanew, refl, rwrite, fix, fixnew, sun })[view.name]();
  if (questNow && view.name !== "saved") { const b = app.querySelector(".body"); if (b) b.prepend(questBanner()); }
  if (view.f && view.f.failed) { const foot = app.querySelector(":scope > .foot"), again = RETRY[view.name]; if (foot && again) foot.prepend(el("div", { class: "failed", role: "alert" }, el("span", { text: view.f.failed }), el("button", { class: "btn dark", text: "Try again", onclick: () => { view.f.failed = ""; again(view.f); } }))); }
  keepDraft();
  const at = view.name + "|" + (view.f ? view.f.step : "");   // (back to the top only when moving to another screen or section)
  if (draw.at !== at) window.scrollTo(0, 0); draw.at = at;
}
// a save that couldn't finish because its photos didn't go: Try again does the same save (the photos that made it aren't sent twice)
const RETRY = { vphoto: f => saveVoiceForm(f), pentry: f => saveProjForm(f), pnew: f => saveProjForm(f), ideanew: f => saveIdea(f) };
const photosFailed = () => (lastFail === "net" ? "No signal just now, so the photos couldn't go." : "Google couldn't save the photos just now.") + " It's all still here on this phone.";
// what this room's app shows: chosen on the Rooms tab of the main portal (S.room.off lists what's turned off)
const on = k => !(((S || {}).room || {}).off || []).includes(k);
const tabOn = t => t === "obs" ? ["pencil", "scissor", "group", "general", "knowledge"].some(on) : t === "voice" ? ["vmoment", "vdisc", "vphoto"].some(on) : on("proj");
const SHEETS = () => ["pencil", "scissor", "group"].filter(on);     // (the ones every child needs once a term)
// the home screen's header: the room's own leaf and name, a line under it, and the tabs
const LEAVES = ["maple", "gum", "oak", "willow", "blossom", "elm"];
const roomLeaf = leaf => el("img", { src: "leaves/" + (LEAVES.includes(leaf) ? leaf : "maple") + ".webp", alt: "", width: "42", height: "42" });
/* the buttons' icons (22 Oct, icon mock-up style 1): one line-drawn set, white on each kind's coloured circle, all on the same
   24 × 24 grid so they match: pencil, scissors, a child with a speech bubble (Group time), a notebook (General), sparkles
   (Moment), two speech bubbles (Discussion) and a camera (Photo) */
const ICONS = {
  ck: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 12l3 3 6-6.5"/>',
  idea: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>',
  refl: '<path d="M4 19.5V5a2 2 0 012-2h12v16H6a2 2 0 00-2 2z"/><path d="M8 7h6M8 11h6"/>',
  pencil: '<path d="M5 19l1-4L16 5l3 3L9 18z"/><path d="M14 7l3 3"/><path d="M4 21h7"/>',
  scissor: '<circle cx="6.5" cy="6.5" r="2.8"/><circle cx="6.5" cy="17.5" r="2.8"/><path d="M8.6 8.4L20 18M8.6 15.6L20 6"/>',
  group: '<circle cx="8" cy="10.5" r="2.6"/><path d="M3.5 20c0-3 2-5 4.5-5s4.5 2 4.5 5z"/><path d="M13.5 3.5h6.5a1.6 1.6 0 011.6 1.6v4a1.6 1.6 0 01-1.6 1.6h-2.6l-2.6 2.2v-2.2h-1.3a1.6 1.6 0 01-1.6-1.6v-4a1.6 1.6 0 011.6-1.6z"/>',
  general: '<path d="M6 3h10.5a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 01-1.5 1.5H6z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/><path d="M4 6h2M4 10h2M4 14h2M4 18h2"/>',
  vmoment: '<path d="M10 3l1.7 4.9L16.6 9.6l-4.9 1.7L10 16.2l-1.7-4.9-4.9-1.7 4.9-1.7z"/><path d="M18 13.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  vdisc: '<path d="M3.5 4.5h10a1.6 1.6 0 011.6 1.6v5a1.6 1.6 0 01-1.6 1.6H8.5L5 15.5v-2.8H3.5a1.6 1.6 0 01-1.6-1.6v-5a1.6 1.6 0 011.6-1.6z"/><path d="M17.2 9.5h3a1.6 1.6 0 011.6 1.6v5a1.6 1.6 0 01-1.6 1.6H19v2.6l-3.2-2.6h-4.3a1.6 1.6 0 01-1.6-1.6v-1.4"/>',
  vphoto: '<path d="M4 7.5h3l1.8-2.5h6.4L17 7.5h3a1.5 1.5 0 011.5 1.5v9a1.5 1.5 0 01-1.5 1.5H4A1.5 1.5 0 012.5 18V9A1.5 1.5 0 014 7.5z"/><circle cx="12" cy="13" r="3.4"/>',
  knowledge: '<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.5l-5.2 2.8 1-5.8L3.5 9.4l5.9-.8z"/>'   /* (3 Nov) a star: General knowledge */
};
function lineIcon(key) { const i = el("i", { class: "li" }); i.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[key] + "</svg>"; return i; }
const obIcon = src => lineIcon(src);
function hero(sub, tabs) {
  const brand = el("div", { class: "brand" }); brand.append(roomLeaf(S.room.leaf), S.room.name.toUpperCase());
  const hills = el("span", { class: "hills" });   // (the cream's rolling edge over the painting)
  hills.innerHTML = '<svg viewBox="0 0 280 26" preserveAspectRatio="none" width="100%" height="26" aria-hidden="true"><path d="M0 0H280V10C255 22 235 22 210 13S165 2 140 9 95 24 70 16 25 4 0 12Z" fill="#ece8e0"/></svg>';
  return el("div", { class: "hero" }, el("div", { class: "captop" }, brand), el("div", { class: "capart" + (sub.length ? "" : " nosub") }, hills, sub.length ? el("div", { class: "sub" }, sub) : null, todayLine(), tabs));
}
/* the form screens' header (22 Oct, mock-up "cream header, painted buttons bar"): cream, with the title in green beside the
   kind's round line icon, then a thin strip of the garden painting with the rolling edge (clipped, so no line shows above it) */
const KINDCOL = { ck: "#6b7a1f", idea: "#b4401c", refl: "#4a4f8a", pencil: "#9a7a2e", scissor: "#c8662e", group: "#2f5d7a", general: "#155129", knowledge: "#0d6b60", vmoment: "#b5701e", vdisc: "#3d7a3a", vphoto: "#3b6ea5" };
function bar(title, back, sub) {
  const key = ICONS[view.src] ? view.src : ICONS[view.name] ? view.name : null;
  const t = String(title).replace(/^[^A-Za-z0-9]+/, "");          // (the old symbol in front of the title gives way to the drawn icon)
  const strip = el("div", { class: "strip" }); strip.innerHTML = '<svg viewBox="0 0 280 26" preserveAspectRatio="none" width="100%" height="22" aria-hidden="true"><path d="M0 0H280V10C255 22 235 22 210 13S165 2 140 9 95 24 70 16 25 4 0 12Z" fill="#ece8e0"/></svg>';
  const icon = key ? lineIcon(key) : null; if (icon) icon.style.setProperty("--vc", KINDCOL[key]);
  return el("div", { class: "bar" }, el("div", { class: "barin" }, back ? el("button", { class: "back", onclick: back, text: "‹ Back" }) : null,
    el("h1", {}, icon, el("span", { text: t })), sub ? el("div", { class: "sub" }, sub) : null), strip);
}
// everything waiting on this phone, sent now. true when nothing's left
let trying = false;
const sendAll = () => Promise.all([sendPending(), sendVoice(), sendProj(), sendBoard(), sendExtras()]).then(r => r.every(Boolean));
async function tryAgain() {
  if (trying) return; trying = true; draw(); let ok = false; try { ok = await sendAll(); } finally { trying = false; }
  if (ok && view.name === "saved") view.queued = false;
  if (["home", "saved"].includes(view.name)) draw(); if (!S) return;
  say(ok ? "Sent ✓" : lastFail === "net" ? "Still no signal. It's safe on this phone." : "Google still can't take it. It's safe on this phone, and it'll keep trying.");
}
function syncPill() {
  const p = store.get("pending", []).length + store.get("vpending", []).length + store.get("ppending", []).length + store.get("bpending", []).length + store.get("xpending", []).length;
  if (p && cantKeep) return el("span", { class: "pill bad", text: p + " waiting. Keep the app open until " + (p === 1 ? "it's" : "they're") + " sent" });   // (this phone won't let the app keep things)
  return p ? sending || trying ? el("span", { class: "pill wait", text: "Sending…" }) : el("button", { class: "pill wait tryb", onclick: () => tryAgain(), "aria-label": p + " waiting on this phone. Try again now" }, p + " waiting on this phone · ", el("u", { text: "Try again" })) : el("span", { class: "pill ok", text: "✓ Nothing waiting on this phone" });
}

function home() {
  const keys = Object.keys(S.settings.terms || {}).sort().flatMap(y => [1, 2, 3, 4].map(t => y + "-" + t));
  const sel = el("select", { "aria-label": "Term", onchange: () => { termKey = sel.value; draw(); } }, ...keys.map(k => el("option", { value: k, text: termName(k), selected: k === termKey })));
  const es = entriesFor(termKey), kids = kidsFor(termKey.split("-")[0]);
  const still = src => kids.filter(k => !es.some(e => e.source === src && e.children.includes(k))).length;
  const go = src => () => startNew(() => { view = { name: "pick", src, f: newForm(src) }; draw(); });
  const today = store.get("today", []).filter(x => x.date === now()), pend = new Set(store.get("pending", []).map(e => e._id)), ds = allDrafts();
  // the end-of-term nudge: the last 2 weeks of the term that's on now
  let nudge = null; const cur = termOf(now());
  if (cur === termKey) { const [y, t] = cur.split("-"), end = (((S.settings.terms || {})[y] || [])[t - 1] || [])[1];
    const days = end ? Math.round((new Date(end) - new Date(now())) / 864e5) : -1;
    if (days >= 0 && days <= 14) nudge = el("button", { class: "banner", onclick: () => { view = { name: "left" }; draw(); } },
      el("b", { text: days === 0 ? "Last day of Term " + t : days + (days === 1 ? " day" : " days") + " left in Term " + t }),
      el("span", { class: "m", text: SHEETS().length ? "Still to observe: " + SHEETS().map(s => OB_SRC[s].name + " " + still(s)).join(" · ") + ". Tap to see who." : "General observations this term: " + es.filter(e => e.source === "general").length + ". Tap to see who's had one." })); }
  // three tabs: Observations, Children's voice (20 Oct) and Projects (3 Nov); the phone remembers which was open. The
  // Communication board was a fourth tab (4 Nov) and is now in the Toolkit under every tab (13 Nov)
  let mode = store.get("mode", "obs"); if (!["obs", "voice", "proj"].includes(mode)) mode = "obs"; if (!tabOn(mode)) mode = ["obs", "voice", "proj"].find(tabOn) || "none";
  const tabs = el("div", { class: "modes three", role: "tablist" }, ...[["obs", "✎ Obs"], ["voice", "💬 Voice"], ["proj", "📖 Projects"]].filter(t => tabOn(t[0])).map(([k, label]) =>
    el("button", { class: k === mode ? "on" : "", role: "tab", "aria-selected": String(k === mode), text: label, onclick: () => { store.set("mode", k); draw(); } })));
  const unfinished = ds.map(d => el("div", { class: "banner", style: "cursor:default" }, el("b", { text: "Unfinished: " + draftName(d) }), el("span", { class: "m", text: "Started " + draftWhen(d) + ". It's kept on this phone until you save or discard it." }),
      el("div", { class: "acts" }, el("button", { class: "btn", text: "Discard", onclick: () => ask("Discard this?", draftName(d), "Discard", () => { dropDraft(slotOf(d.view)); draw(); }) }),
        el("button", { class: "btn dark", text: "Carry on ›", onclick: () => resume(d) }))));
  const vpend = new Set(store.get("vpending", []).map(w => w.item._id));
  // the bottom (22 Oct, mock-up "rolling edge"): the garden painting carries on below the buttons to the bottom of the screen,
  // with the waiting note at its top (where "Saved on this phone today" was) and today's entries as warm grey pills, two lines each
  const SHORT = { moment: "✦ Moment", discussion: "💬 Discussion", photo: "📷 Photo" };
  const ppend = new Set(store.get("ppending", []).map(w => w.item._id)), bpend = new Set(store.get("bpending", []).map(w => w.id));
  const bottom = m => { const tab = x => x.board ? "board" : x.proj ? "proj" : x.voice ? "voice" : "obs", mine = today.filter(x => tab(x) === m), waiting = x => x.board ? bpend.has(x.id) : x.proj ? ppend.has(x.id) : x.voice ? vpend.has(x.id) : pend.has(x.id);
    return el("div", { class: "artbottom" }, syncPill(),
      ...(mine.length ? mine.slice().reverse().map(x => { const here = waiting(x), canChange = here || x.where !== "pc";
        return el(canChange ? "button" : "div", { class: "row tp" + (canChange ? " tap" : ""), onclick: canChange ? () => (x.board ? bmanage(x) : x.proj ? pmanage(x) : manage(x)) : null, "aria-label": canChange ? x.who + (x.proj || x.board ? ": delete" : ": edit or delete") : null },
          el("div", { class: "grow" }, el("b", { text: x.who }), el("span", { class: "m", text: (x.voice && SHORT[x.vkind] ? SHORT[x.vkind] : x.kind) + " · " + x.time + (x.edited ? " · edited" : "") })),
          el("span", { class: "pill " + (here ? "wait" : "ok"), text: here ? "On this phone" : x.where === "pc" ? (x.board ? "✓ On the board" : "✓ On the PC") : "✓ Saved" }), canChange ? el("span", { class: "ch", text: "›" }) : null); })
        : [el("p", { class: "nothing", text: m === "board" ? "Nothing posted from this phone yet today." : "Nothing saved on this phone yet today." })]),
      mine.some(x => waiting(x) || x.where !== "pc") ? el("div", { class: "tip", text: m === "board" ? "Tap one to delete it, until it's on the board." : m === "proj" ? "Tap one to delete it, until the PC has it." : "Tap one to edit or delete it, until the PC has it." }) : null,
      el("button", { class: "swap", text: S.room.name + " · Change room", onclick: changeRoom })); };
  if (mode === "none") { app.append(hero([], null), el("div", { class: "body homebody" }, unfinished, el("div", { class: "tkhead first", text: "Toolkit" }), el("p", { class: "m", text: "Use the buttons along the bottom." }), moreRow()), bottom("obs")); return; }
  if (mode === "voice") {
    app.append(hero([], tabs), el("div", { class: "body homebody" }, unfinished, el("div", { class: "tkhead first", text: "Children's voice" }), ...voiceHome(), moreRow()), bottom("voice"));
    return;
  }
  if (mode === "proj") {
    app.append(hero([projYearSel()], tabs), el("div", { class: "body homebody" }, unfinished, el("div", { class: "tkhead first", text: "Project book" }), projHome(), moreRow()), bottom("proj"));
    return;
  }
  // the four kinds, styled like the Children's voice buttons: a coloured edge and a round coloured icon (20 Oct)
  const OBC = { pencil: "#9a7a2e", scissor: "#c8662e", group: "#2f5d7a", general: "#155129", knowledge: "#0d6b60" };
  const t3 = termKey.split("-")[1] === "3";   // (3 Nov) General knowledge: Term 3 only, once per child
  app.append(hero([sel], tabs), el("div", { class: "body homebody" }, unfinished, nudge, el("div", { class: "tkhead first", text: "Observe" }),
    el("div", { class: "vtwo obs" }, ...["pencil", "scissor", "group", "general"].filter(on).map(src => el("button", { class: "vbig", style: "--vc:" + OBC[src], onclick: go(src) }, obIcon(src),
      el("span", {}, OB_SRC[src].name, el("small", { text: src === "general" ? es.filter(e => e.source === "general").length + " this term" : still(src) + " still to observe" }))))),
      t3 && on("knowledge") ? el("button", { class: "vbig kbig", style: "--vc:" + OBC.knowledge, onclick: go("knowledge") }, obIcon("knowledge"), el("span", {}, OB_SRC.knowledge.name, el("small", { text: still("knowledge") + " still to do · Term 3 only" }))) : null), moreRow(),
    bottom("obs"));
}

/* ---------- the outcome ring (21 Oct, as the portal's General picker) ----------
   An outcome counts once a child has a general observation this term with one of its sub-headings (eg: "4.1" is Outcome 4),
   group ones included. On the phone this counts what's in the portal's data and on the phone; entries typed straight into
   the Google Doc aren't seen here. */
const RING = ["#ea9999", "#9fc5e8", "#b6d7a8", "#b4a7d6", "#f9cb9c"], RING_EMPTY = "#ddd6c9";
function outcomesOf(es) {
  const by = {}; es.filter(e => e.source === "general").forEach(e => (e.code || "").split(",").map(c => c.trim().charAt(0)).filter(n => /[1-5]/.test(n))
    .forEach(n => e.children.forEach(k => (by[k] = by[k] || new Set()).add(+n))));
  return k => by[k] || new Set();
}
function ring(have, inner) {
  const c = 22, r = 19, pt = a => (c + r * Math.cos(a * Math.PI / 180)).toFixed(2) + " " + (c + r * Math.sin(a * Math.PI / 180)).toFixed(2);
  const arcs = [0, 1, 2, 3, 4].map(i => '<path d="M' + pt(-90 + i * 72 + 6) + " A" + r + " " + r + " 0 0 1 " + pt(-90 + (i + 1) * 72 - 6) + '" fill="none" stroke="' + (have.has(i + 1) ? RING[i] : RING_EMPTY) + '" stroke-width="5.5" stroke-linecap="round"/>').join("");
  const s = el("span", { class: "ring" }); s.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true">' + arcs + "</svg>"; s.append(inner); return s;
}
const ringKey = () => el("div", { class: "ringkey" }, el("span", { text: "Ring:" }), ...OB_CODES.map(([n, name], i) => el("span", {}, el("i", { style: "background:" + RING[i] }), n + " " + name)));
function ringInfo(k, have) {
  const got = OB_CODES.filter(([n]) => have.has(+n));
  sheet(k + ": " + got.length + " of 5 outcomes", got.length ? got.map(o => o[1]).join(", ") + " so far this term." : "Nothing yet this term.",
    got.length === 5 ? el("p", { class: "all5", text: "✓ All 5 outcomes covered" }) : null,
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn dark", text: "OK", onclick: e => e.target.closest(".sheet-bg").remove() })));
}
function pick() {
  const f = view.f, src = view.src, many = !["pencil", "scissor", "knowledge"].includes(src);
  const tk = termOf(f.date) || termKey, es = entriesFor(tk), allKids = kidsFor(tk.split("-")[0]), kids = dayKids(allKids, f);
  const count = k => es.filter(e => e.source === src && e.children.includes(k)).length;
  const general = src === "general", have = general ? outcomesOf(es) : null;
  const pickKid = k => { if (many) f.children = f.children.includes(k) ? f.children.filter(x => x !== k) : [...f.children, k]; else f.children = [k]; draw(); };
  const tile = k => {
    // (a plain name button, as in the discussion mock-up A, 22 Oct; General keeps its ring tiles)
    if (!general) return el("button", { class: "t nb" + (f.children.includes(k) ? " on" : ""), "data-name": k, "aria-pressed": String(f.children.includes(k)), onclick: () => pickKid(k) }, k);
    // General (21 Oct, as the portal): the first letter inside a ring of the 5 outcomes, each arc coloured once the child has it this term
    const h = have(k), b = el("button", { class: "t gt" + (f.children.includes(k) ? " on" : ""), "aria-pressed": String(f.children.includes(k)), "aria-label": k + ", " + h.size + " of 5 outcomes this term" },
      ring(h, el("span", { class: "p", text: k.charAt(0) })), el("span", { class: "nm", text: k }), h.size === 5 ? el("small", { class: "all5", text: "✓ all 5" }) : null);
    // press and hold: which outcomes so far (a tap still picks the child)
    let timer = null, held = false;
    b.onpointerdown = () => { held = false; timer = setTimeout(() => { held = true; ringInfo(k, h); }, 500); };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(timer);
    b.oncontextmenu = e => e.preventDefault();
    b.onclick = () => { if (held) { held = false; return; } pickKid(k); };
    return b; };
  // General: one list, fewest outcomes covered first (ties keep the class list's order); the others: who still needs one first, the rest folded away
  const az = kids.slice().sort((a, b) => a.localeCompare(b));
  const todo = general ? kids.map((k, i) => [k, have(k).size, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]) : az.filter(k => !count(k)), done = general ? [] : az.filter(k => count(k));
  const date = el("input", { type: "date", value: f.date, onchange: () => { f.date = date.value || f.date; store.set("date", { d: f.date, on: now() }); draw(); } });
  const ed = el("select", { onchange: () => { f.educator = ed.value; store.set("educator", ed.value); draw(); } }, el("option", { value: "", text: "Choose…" }), ...S.settings.staff.map(s => el("option", { value: s, text: s, selected: s === f.educator })));
  const ready = f.children.length && f.educator;
  app.append(bar(OB_SRC[src].icon + " " + (f.editId ? "Edit · " : "") + OB_SRC[src].name, () => { view = { name: "home" }; draw(); }, [el("span", { text: termName(tk) })]),
    el("div", { class: "body" }, el("div", { class: "band" },
      general ? null : el("div", { class: "sec", text: src === "group" ? "Children at group time" : "Child" }),
      general ? null : el("div", { class: "m", text: "Still to observe in " + termName(tk) + " · " + todo.length }),
      todo.length ? el("div", { class: "tiles" }, ...todo.map(tile)) : el("p", { class: "m", text: "Everyone has one this term." }),
      general ? ringKey() : null,
      general ? el("div", { class: "tip", text: "Tap more than one child for a group. Press and hold a child to see their outcomes so far." }) : null,
      done.length ? el("details", { open: done.some(k => f.children.includes(k)) }, el("summary", { text: "▸ Already observed in " + termName(tk) + " · " + done.length }), el("div", { class: "tiles" }, ...done.map(tile))) : null,
      dayNote(allKids, f),
      el("div", { class: "two" }, el("label", { class: "fld" }, el("span", { text: "Date" }), date), el("label", { class: "fld" }, el("span", { text: "Educator" }), ed)),
      f.date !== now() ? el("div", { class: "note", text: "This date isn't today (" + dm(now()) + "). It's kept from your last observation: change it above if needed." }) : null,
      !many && f.children[0] && count(f.children[0]) && !f.editId ? el("div", { class: "note", text: f.children[0] + " already has one this term: this will be added to it." }) : null)),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: cancel }),
      el("button", { class: "btn dark", text: "Next ›", disabled: !ready, onclick: () => { f.termKey = tk; view = { name: src === "general" ? "general" : src === "group" ? "group" : src === "knowledge" ? "know" : "steps", src, f }; draw(); } })));
}

// the meaning of an S / M / C / N letter (tap it)
function letterInfo(L, codes) { const m = OB_LETTER[L]; if (!m) return;
  sheet(L + " · " + m[0], m[1], L === "N" ? null : el("p", { class: "m", text: "Points towards a “" + m[0] + "” rating" + (codes && codes.length ? " for " + codes.join(", ") : "") + " in the report. The educator decides the final rating." }),
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn dark", text: "OK", onclick: e => e.target.closest(".sheet-bg").remove() }))); }
function optRow(c, opts, label, L, cur, onPick) {
  const on = cur.includes(label);
  return el("div", { class: "opt" + (on ? " on" : "") + (c.multi ? "" : " one"), role: c.multi ? "checkbox" : "radio", "aria-checked": String(on), tabindex: "0", onclick: () => onPick(label) },
    el("span", { class: "bx" }), L ? el("button", { class: "L " + L, text: L, "aria-label": L + ": " + OB_LETTER[L][0], onclick: e => { e.stopPropagation(); letterInfo(L, c.codes); } }) : null, el("span", { text: label }));
}
/* (3 Nov) General knowledge: a tile for each thing on the paper sheet (the real colours, the shapes, the numbers in the sheet's
   mixed order, the dot cards and the maths words); tap each one the child knows. One per child per year: a child who already has
   one is added to on the PC, and the sheet only ever gains ticks */
function know() {
  const f = view.f, Sx = OB_SRC.knowledge, L = OB_KNOW_LOOK, has = (c, o) => list(f.values[c.k]).includes(o);
  const flip = (c, o) => { const v = list(f.values[c.k]), nv = has(c, o) ? v.filter(x => x !== o) : [...v, o]; f.values[c.k] = c.opts.map(x => x[1]).filter(x => nv.includes(x)); draw(); };
  const face = (c, o) => {
    if (c.k === "colours") { const [bg, fg] = L.colours[o] || ["#fff", "#1f2421"]; return [el("span", { class: "ksw" + (o === "White" ? " w" : ""), style: "background:" + bg + ";color:" + fg, text: o })]; }
    if (c.k === "shapes") { const s2 = el("span", { class: "kshape" }); s2.innerHTML = '<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">' + (L.shapes[o] || "") + "</svg>"; return [s2, el("small", { text: o })]; }
    if (c.k === "symbols") return [el("span", { class: "knum", text: o })];
    if (c.k === "amounts") { const n = parseInt(o, 10), d = el("span", { class: "kdots", "aria-hidden": "true" }); for (let i = 0; i < n; i++) d.append(el("i")); return [d]; }
    return [el("span", { text: o })]; };
  const total = Sx.cols.reduce((n, c) => n + c.opts.length, 0), got = Sx.cols.reduce((n, c) => n + list(f.values[c.k]).length, 0);
  const ta = el("textarea", { placeholder: "Anything to add for the transition report (optional)", oninput: () => { f.text = ta.value; keepDraft(); } }); ta.value = f.text || "";
  app.append(bar(Sx.icon + " " + (f.editId ? "Edit · " : "") + f.children[0], () => { view = { name: "pick", src: "knowledge", f }; draw(); }, [el("span", { text: Sx.name }), el("span", { text: "tap each thing " + f.children[0] + " knows" })]),
    el("div", { class: "body kform" }, ...Sx.cols.map(c => el("div", { class: "ksec k-" + c.k }, el("div", { class: "sec" }, c.label, el("span", { class: "kn", text: list(f.values[c.k]).length + " / " + c.opts.length })),
      el("div", { class: "kgrid" }, ...c.opts.map(([, o]) => el("button", { class: "kt" + (has(c, o) ? " on" : ""), "aria-pressed": String(has(c, o)), "aria-label": o, onclick: () => flip(c, o) }, ...face(c, o)))))),
      el("label", { class: "fld" }, el("span", { text: Sx.text.label + " (optional)" }), ta), tip(),
      el("div", { class: "kcount", text: got + " of " + total + " known · it can be added to later this term" })),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Back", onclick: () => { view = { name: "pick", src: "knowledge", f }; draw(); } }),
      el("button", { class: "btn dark", text: f.editId ? "Save changes" : "Save", onclick: () => saveForm(f) })));
}
function steps() {
  const f = view.f, Sx = OB_SRC[view.src], secs = [...Sx.cols, { text: true, label: Sx.text.label }], st = secs[f.step];
  const back = () => { if (f.step > 0) { f.step--; draw(); } else { view = { name: "pick", src: view.src, f }; draw(); } };
  const opts = c => c.opts;
  const body = el("div", { class: "body" }, el("div", { class: "steps" }, ...secs.map((s, i) => el("span", { class: i < f.step ? "d" : i === f.step ? "n" : "" }))));
  if (st.text) {
    const ta = el("textarea", { placeholder: "Optional: context within the activity", oninput: () => { f.text = ta.value; keepDraft(); } }); ta.value = f.text;
    body.append(el("div", { class: "q" }, el("h2", { text: st.label }), el("div", { class: "meta", text: "optional" }), ta), tip());
  } else {
    const c = st, cur = list(f.values[c.k]);
    body.append(el("div", { class: "q" }, el("h2", { text: c.label }), el("div", { class: "meta", text: [c.codes ? c.codes.join(", ") : c.sub || "", c.multi ? "choose any" : "choose one", "tap a letter for its meaning"].filter(Boolean).join(" · ") }),
      ...(opts(c).length ? opts(c).map(([L, label]) => optRow(c, opts(c), label, L, cur, lab => {
        let v = list(f.values[c.k]);
        if (c.multi) { v = v.includes(lab) ? v.filter(x => x !== lab) : [...v, lab]; v = c.opts.map(o => o[1]).filter(o => v.includes(o)); f.values[c.k] = v; draw(); }
        else { f.values[c.k] = [lab]; f.step++; draw(); } })) : [])));
  }
  const last = f.step === secs.length - 1;
  app.append(bar(Sx.icon + " " + (f.editId ? "Edit · " : "") + f.children[0], back, [el("span", { text: Sx.name }), el("span", { text: "Section " + (f.step + 1) + " of " + secs.length })]), body,
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Back", onclick: back }),
      last ? el("button", { class: "btn dark", text: f.editId ? "Save changes" : "Save", onclick: () => saveForm(f) })
        : el("button", { class: "btn dark", text: st.text || list(f.values[st.k]).length ? "Next ›" : "Skip ›", onclick: () => { f.step++; draw(); } })));
}

function group() {
  const f = view.f, Sx = OB_SRC.group; f.rows = f.rows || {}; f.openKid = f.openKid || f.children[0];
  const body = el("div", { class: "body" });
  f.children.forEach(k => {
    const r = f.rows[k] = f.rows[k] || { values: {}, text: "" }, n = Sx.cols.filter(c => list(r.values[c.k]).length).length + (r.text.trim() ? 1 : 0), open = f.openKid === k;
    const card = el("div", { class: "kid" }, el("button", { class: "h", onclick: () => { f.openKid = open ? null : k; draw(); } }, el("span", { class: "p", text: k.charAt(0) }), k, el("small", { text: n ? n + " answered" : open ? "" : "tap to fill in ▾" })));
    if (open) {
      Sx.cols.forEach(c => { const v = list(r.values[c.k]);
        card.append(el("button", { class: "r", onclick: () => chooser(c, r, k) }, el("span", { text: c.label }), el("span", { class: "v" }, ...(v.length ? v.map(x => el("span", { class: "tag t" + ((c.opts.find(o => o[1] === x) || ["N"])[0]), text: x })) : [el("span", { class: "ch", text: "choose ▾" })])))); });
      const ta = el("textarea", { placeholder: "General observation for " + k + " (optional)", oninput: () => { r.text = ta.value; keepDraft(); } }); ta.value = r.text; card.append(ta);
    }
    body.append(card);
  });
  body.append(tip());
  app.append(bar("◯ " + (f.editId ? "Edit · " : "") + "Group time", () => { view = { name: "pick", src: "group", f }; draw(); }, [el("span", { text: f.children.length + (f.children.length === 1 ? " child · " : " children · ") + f.educator })]), body,
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: cancel }), el("button", { class: "btn dark", text: f.editId ? "Save changes" : "Save all", onclick: () => saveGroup(f) })));
}
function chooser(c, r, k) {
  const bg = sheet(c.label + " · " + k, (c.codes ? c.codes.join(", ") + " · " : "") + (c.multi ? "choose any" : "choose one"));
  const box = el("div"); bg.querySelector(".sheet").append(box, el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn dark", text: "Done", onclick: () => { bg.remove(); draw(); } })));
  const fill = () => box.replaceChildren(...c.opts.map(([L, label]) => optRow(c, c.opts, label, L, list(r.values[c.k]), lab => {
    let v = list(r.values[c.k]); if (c.multi) { v = v.includes(lab) ? v.filter(x => x !== lab) : [...v, lab]; v = c.opts.map(o => o[1]).filter(o => v.includes(o)); } else v = v.includes(lab) ? [] : [lab];
    r.values[c.k] = v; if (c.multi) fill(); else { bg.remove(); draw(); } })));
  fill();
}

function general() {
  const f = view.f, tk = f.termKey, es = entriesFor(tk);
  const have = new Set(); if (f.children.length === 1) es.filter(e => e.children.includes(f.children[0])).forEach(e => codesOf(e).forEach(c => have.add(c)));
  const picked = f.code ? f.code.split(", ") : [];
  const colour = { 1: ["#ea9999", "#f4cccc", "#e6a3a3"], 2: ["#9fc5e8", "#cfe2f3", "#a9cbea"], 3: ["#b6d7a8", "#d9ead3", "#b9d8ad"], 4: ["#b4a7d6", "#d9d2e9", "#baaedb"], 5: ["#f9cb9c", "#fce5cd", "#f6c99a"] };
  f.openOutcome = f.openOutcome || (picked[0] ? picked[0][0] : "1");
  const body = el("div", { class: "body" }, el("div", { class: "sec", text: "Sub-heading · pick one or more from one outcome" }));
  OB_CODES.forEach(([n, name, subs]) => {
    const [head, light, strong] = colour[n], open = f.openOutcome === n;
    const box = el("div", { class: "oc" }, el("button", { style: "background:" + head, onclick: () => { f.openOutcome = open ? "" : n; draw(); } }, n + ". " + name + (picked[0] && picked[0][0] === n ? " · " + picked.length + " picked" : "") + (open ? " ▾" : " ▸")));
    if (open) subs.forEach(([c, label]) => { const on = picked.includes(c), gap = f.children.length === 1 && !have.has(c);
      box.append(el("div", { class: "sub" + (on ? " on" : "") + (gap ? " gap" : ""), style: "background:" + (on ? strong : light) },
        el("button", { class: "pick", style: "background:transparent", "aria-pressed": String(on), text: c + " " + label, onclick: () => {
          let v = picked.slice(); if (v.length && v[0][0] !== c[0]) v = [c]; else v = v.includes(c) ? v.filter(x => x !== c) : [...v, c];
          f.code = OB_ALLCODES.filter(x => v.includes(x)).join(", "); draw(); } }),
        el("button", { class: "info", style: "background:transparent", text: "ⓘ", "aria-label": "What " + c + " looks for", onclick: () => { const L = OB_SUB_LOOK[c];
          sheet(c + " " + L[0], gap ? "Nothing for this sub-heading yet this term." : "Look for, eg:", el("ul", {}, ...L[1].map(x => el("li", { text: x }))), el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn dark", text: "OK", onclick: e => e.target.closest(".sheet-bg").remove() }))); } }))); });
    body.append(box);
  });
  const seg = el("div", { class: "seg" }, ...OB_TAGS.map(([t, L]) => el("button", { class: "t" + L + (f.tag === t ? " on" : ""), "aria-pressed": String(f.tag === t), text: t, onclick: () => { f.tag = f.tag === t ? "" : t; draw(); } })));
  const ta = el("textarea", { placeholder: "What the child did or said … and what it shows", oninput: () => { f.text = ta.value; save.disabled = !(f.code && f.text.trim()); keepDraft(); } }); ta.value = f.text;
  const save = el("button", { class: "btn dark", text: f.editId ? "Save changes" : "Save", disabled: !(f.code && f.text.trim()), onclick: () => saveForm(f) });
  body.append(el("div", { class: "sec", text: "How it shows · recommended" }), seg, el("div", { class: "sec", text: "What the child did or said … and what it shows" }), ta, tip(),
    f.children.length === 1 ? el("div", { class: "m", text: "An orange edge marks sub-headings " + f.children[0] + " has nothing for yet this term. Tap ⓘ for what each looks for." }) : null);
  app.append(bar("✍ " + (f.editId ? "Edit · " : "") + (f.children.length > 1 ? "Group · " + f.children.length + " children" : f.children[0]), () => { view = { name: "pick", src: "general", f }; draw(); }, [el("span", { text: termName(tk) + " · " + f.educator })]), body,
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: cancel }), save));
}

function saved() {
  const v = view;
  // (22 Oct) the painting fills the screen, with everything in a cream card on top
  app.append(el("div", { class: "savedart" }, el("div", { class: "card" }, el("div", { class: "done" }, el("div", { class: "tick", text: "✓" }), el("b", { text: v.title }), el("p", { class: "m", text: v.detail })),
    v.queued ? el("div", { class: "row", style: "background:var(--warnbg)" }, el("div", { class: "grow" }, el("b", { text: lastFail === "net" ? "Not sent yet: no signal" : "Not sent yet: Google didn't answer" }), el("span", { class: "m", text: "What you wrote is safe on this phone. It sends by itself " + (lastFail === "net" ? "when you're back online" : "when Google answers") + ", or try now." })),
      el("button", { class: "btn dark", style: "flex:none;min-width:96px", disabled: trying, text: trying ? "Trying…" : "Try again", onclick: () => tryAgain() })) : null,
    v.share ? el("div", { class: "sec", text: "Share to Instagram" }) : null,
    v.share ? el("button", { class: "insta story", onclick: () => shareInsta(v.share, "story") }, el("i", { text: "◎" }), el("span", {}, "Share as an Instagram Story", el("small", { text: "Just the photos" }))) : null,
    v.share ? el("button", { class: "insta post", onclick: () => shareInsta(v.share, "post") }, el("i", { text: "▦" }), el("span", {}, "Share as a Post", el("small", { text: "Photos, what was said and the notes" }))) : null,
    v.again ? el("div", { style: "text-align:center" }, el("button", { class: "link", text: "Another " + OB_SRC[v.again.source].name.toLowerCase() + " for " + v.again.children.join(", "),
      onclick: () => { view = { name: "pick", src: v.again.source, f: newForm(v.again.source, { children: v.again.children.slice(), date: v.again.date, educator: v.again.educator }) }; draw(); } })) : null)),
    el("div", { class: "foot" }, el("button", { class: "btn", text: v.board ? "‹ The board" : "Home", onclick: () => { view = { name: v.board ? "board" : "home" }; draw(); } }),
      // the quickest way through a table of children: same kind, date and educator, next child
      v.next ? el("button", { class: "btn dark", text: "Next child ›", onclick: () => { view = { name: "pick", src: v.next.source, f: newForm(v.next.source, { date: v.next.date, educator: v.next.educator }) }; draw(); } }) : null,
      v.vnext ? el("button", { class: "btn dark", text: "Another " + { vmoment: "moment", vdisc: "discussion", vphoto: "photo moment" }[v.vnext] + " ›", onclick: () => startVoice(v.vnext) }) : null,
      v.pnext ? el("button", { class: "btn dark", text: v.pnext.first ? "Add the first entry ›" : "Add more ›", onclick: () => startProj(v.pnext.p) }) : null));
}

/* ---------- who's left this term: every child, a mark for each kind (tap a gap to start one) ---------- */
function left() {
  const tk = termKey, es = entriesFor(tk), kids = kidsFor(tk.split("-")[0]).slice().sort((a, b) => a.localeCompare(b)), srcs = [...SHEETS(), ...(on("general") ? ["general"] : [])];
  const n = (k, src) => es.filter(e => e.source === src && e.children.includes(k)).length;
  const gaps = SHEETS().map(src => OB_SRC[src].name + " " + kids.filter(k => !n(k, src)).length).join(" · ");
  const start = (src, k) => startNew(() => { view = { name: "pick", src, f: newForm(src, { children: [k] }) }; draw(); });
  app.append(bar("Who's left", () => { view = { name: "home" }; draw(); }, [el("span", { text: termName(tk) })]), el("div", { class: "body" },
    el("div", { class: "m", text: (gaps ? "Still to observe: " + gaps + ". " : "") + (on("general") ? "The number under ✍ is each child's general observations. " : "") + "Tap a box to start one for that child." }),
    el("div", { class: "lt n" + srcs.length + "s" }, el("div", { class: "lr lh" }, el("span", { text: "Child" }), ...srcs.map(s => el("span", { text: OB_SRC[s].icon, title: OB_SRC[s].name }))),
      ...kids.map(k => el("div", { class: "lr" }, el("b", { text: k }), ...srcs.map(src => { const c = n(k, src), gen = src === "general";
        return el("button", { class: "lc " + (gen ? "n" + Math.min(c, 2) : c ? "y" : "x"), text: gen ? String(c) : c ? "✓" : "",
          "aria-label": OB_SRC[src].name + " for " + k + ": " + (gen ? c + " this term" : c ? "done" : "still to do"), onclick: () => start(src, k) }); }))))));
}

/* ---------- editing or deleting one saved today, until the PC has it ---------- */
function manage(x) {
  const bg = sheet(x.who, x.kind + " · saved " + x.time, el("div", { class: "foot", style: "position:static;padding:10px 0 0;flex-wrap:wrap" },
    el("button", { class: "btn", text: "Delete", onclick: () => { bg.remove(); ask(x.voice ? "Delete this?" : "Delete this observation?", x.who + " · " + x.kind + (x.vkind === "photo" ? " (and its photos)" : ""), "Delete", () => x.voice ? deleteVoiceSaved(x) : deleteSaved(x), "Keep it"); } }),
    el("button", { class: "btn dark", text: "Edit", onclick: () => { bg.remove(); x.voice ? editVoiceSaved(x) : editSaved(x); } })),
    el("p", { class: "tip", text: "You can change it here until the PC portal picks it up (usually within a minute or two when the PC is on). After that, change it on the PC." }));
}
const markPc = id => { const t = store.get("today", []); t.forEach(x => { if (x.id === id) x.where = "pc"; }); store.set("today", t); };
async function editSaved(x) {
  let e = store.get("pending", []).find(p => p._id === x.id);
  if (!e) { try { e = await call("getObservation", x.id); } catch (err) { say("Couldn't reach Google just now. Try again when there's a signal."); return; }
    if (!e) { markPc(x.id); draw(); say("The PC already has this one, so change it there."); return; } }
  startNew(() => {
    const f = newForm(e.source, { children: e.children.slice(), date: e.date, educator: e.educator, values: JSON.parse(JSON.stringify(e.values || {})), text: e.text || "", code: e.code || "", tag: e.tag || "", termKey: e.year + "-" + e.term, editId: e._id });
    if (e.source === "group") { f.rows = { [e.children[0]]: { values: f.values, text: f.text } }; f.openKid = e.children[0]; }
    view = { name: e.source === "general" ? "general" : e.source === "group" ? "group" : e.source === "knowledge" ? "know" : "steps", src: e.source, f }; draw();
  });
}
async function deleteSaved(x) {
  const pend = store.get("pending", []), here = pend.find(p => p._id === x.id);
  const gone = () => { store.set("today", store.get("today", []).filter(t => t.id !== x.id)); S.inbox = S.inbox.filter(e => e.id !== x.id); draw(); say("Deleted."); };
  if (here && !here.replace) { store.set("pending", pend.filter(p => p._id !== x.id)); gone(); return; }     // (never left the phone)
  let r; try { r = await call("deleteObservation", x.id); } catch (err) { say("Couldn't reach Google just now. Try again when there's a signal."); return; }
  store.set("pending", store.get("pending", []).filter(p => p._id !== x.id));
  if (r === "deleted") gone(); else { markPc(x.id); draw(); say("The PC already has this one, so delete it there."); }
}

/* ---------- children's voice (20 Oct): group discussions, incidental moments and photo moments ----------
   Each saves as { kind, item } in the portal's data.voice shape, into the Children's voice inbox (kept on the phone until
   there's a signal, like observations). Photos are shrunk on the phone and go straight into the room's own media folder › Children's voice. */
const vuid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function newVoice(name, more) {
  const rem = store.get("date", null), base = { kind: VC[name].kind, date: rem && rem.on === now() ? rem.d : now(), educator: store.get("educator", ""), children: [], fresh: true };
  const by = { vmoment: { child: "", text: "", context: "", follow: "" },
    vdisc: { session: "", topic: "", summary: "", thread: [], dstep: 1, askDetails: true, follow: "", followOld: [], tags: "" },
    vphoto: { images: [], pics: [], said: "", notes: "", follow: "" } }[name];
  return Object.assign(base, { projects: [] }, by, more || {});
}
/* (30 Nov) a Children's voice post can go into Project book projects too: pick none, one or more of the ongoing projects (as on the
   Projects tab). The ids go in the inbox file beside kind and item ({ kind, item, projects }); the portal adds the post to each one
   it has (a discussion with all its answers) and skips any it doesn't */
function vprojects(f) {
  const y = String(f.date || now()).slice(0, 4), list = projects().filter(p => /^pj[A-Za-z0-9_-]{2,60}$/.test(p.id) && (p.year || y) === y);
  if (!list.length) return null;
  f.projects = (f.projects || []).filter(id => list.some(p => p.id === id));
  return el("div", { class: "fld" }, el("span", { text: "Add to a project (optional)" }),
    el("div", { class: "vprojs" }, ...list.map(p => { const on = f.projects.includes(p.id);
      return el("button", { class: "vproj" + (on ? " on" : ""), style: "--pc:" + (p.colour || "#3d7a3a"), "aria-pressed": String(on),
        onclick: e => { e.preventDefault(); f.projects = on ? f.projects.filter(x => x !== p.id) : [...f.projects, p.id]; keepDraft(); draw(); } }, el("i", { text: on ? "✓" : "" }), p.title || "Project"); })),
    f.projects.length ? el("div", { class: "tip", text: "It'll show in " + (f.projects.length === 1 ? "that project" : "those " + f.projects.length + " projects") + " on the portal's Project book too." }) : null);
}
const startVoice = name => startNew(() => { view = { name, src: name, f: newVoice(name) }; draw(); });
function voiceHome() {
  const big = name => { const v = VC[name], about = { vmoment: "Something a child said in play, at lunch, outside… one line, then speak it", vdisc: "A question or topic you talked about together", vphoto: "Take or choose a photo, then add what was said" }[name];
    return el("button", { class: "vbig" + (name === "vmoment" ? " first" : ""), style: "--vc:" + v.colour, onclick: () => startVoice(name) }, lineIcon(name), el("span", {}, v.name, el("small", { text: about }))); };
  return [on("vmoment") ? big("vmoment") : null, el("div", { class: "vtwo" }, ...["vdisc", "vphoto"].filter(on).map(big))];
}
// the date and educator (both remembered, as on the observation forms)
function dateEd(f) {
  const date = el("input", { type: "date", value: f.date, onchange: () => { f.date = date.value || f.date; store.set("date", { d: f.date, on: now() }); draw(); } });
  const ed = el("select", { onchange: () => { f.educator = ed.value; store.set("educator", ed.value); keepDraft(); } }, el("option", { value: "", text: "Choose…" }), ...S.settings.staff.map(s => el("option", { value: s, text: s, selected: s === f.educator })));
  if (f.educator && !S.settings.staff.includes(f.educator)) ed.append(el("option", { value: f.educator, text: f.educator, selected: true }));
  return [el("div", { class: "two" }, el("label", { class: "fld" }, el("span", { text: "Date" }), date), el("label", { class: "fld" }, el("span", { text: "Educator" }), ed)),
    f.date !== now() ? el("div", { class: "note", text: "This date isn't today (" + dm(now()) + ")." }) : null];
}
// children by tapping their names: one (with "Group / several") for a moment; for a photo moment any number, or
// "Whole class" as a tag of its own (22 Oct: it's saved as children: ["Whole class"], not every name)
const WHOLE = "Whole class";
function kidTiles(f, one, onGroup) {
  const all = kidsFor(f.date.slice(0, 4)).slice().sort((a, b) => a.localeCompare(b)), kids = dayKids(all, f);
  const on = k => one ? f.child === k : f.children.includes(k);
  const tile = (k, label, mark) => el("button", { class: "t nb" + (on(k) ? " on" : "") + (label ? " tag" : ""), "data-name": label || k, "aria-pressed": String(on(k)), onclick: () => {
      if (one && k === "Group" && onGroup && f.child !== "Group") { onGroup(); return; }          // (opens the window: a box for each child)
      if (one && k === "Group" && f.group) { f.text = ""; f.group = null; }                        // (back to one child: the group's words go)
      if (one) f.child = f.child === k ? "" : k;
      else if (k === WHOLE) f.children = on(k) ? [] : [WHOLE];
      else f.children = on(k) ? f.children.filter(x => x !== k) : [...f.children.filter(x => x !== WHOLE), k];
      draw(); } },
    label ? (mark || "★") + " " + label : k);
  // while "Group / several" or "Whole class" is picked, the children's own tiles are hidden (tap it again to bring them back, 22 Oct)
  const group = one ? f.child === "Group" : f.children.includes(WHOLE);
  return el("div", { class: "kidbox" }, el("div", { class: "tiles" }, one ? tile("Group", "Group / several", "★") : tile(WHOLE, "Whole class", "★"), ...(group ? [] : kids.map(k => tile(k)))),
    group ? el("div", { class: "daynote", text: "Tap " + (one ? "Group / several" : "Whole class") + " again to pick children instead." }) : dayNote(all, f));
}
const vfield = (label, input, hint) => el("label", { class: "fld" }, el("span", { text: label }), input, hint || null);
const vtext = (f, k, ph, rows) => { const t = el(rows ? "textarea" : "input", Object.assign({ placeholder: ph, oninput: () => { f[k] = t.value; keepDraft(); } }, rows ? { rows: String(rows), style: "min-height:" + (rows * 26) + "px" } : { type: "text" })); t.value = f[k] || ""; return t; };
function vbar(f) { const v = VC[view.name]; return bar(v.icon + " " + (f.editId ? "Edit · " : "") + v.name, () => { view = { name: "home" }; draw(); }, [el("span", { text: "Children's voice" })]); }
const vfoot = (f, label) => el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: cancel }), el("button", { class: "btn dark vsave", text: f.saving ? "Saving…" : f.editId ? "Save changes" : label || "Save", disabled: !!f.saving, onclick: () => saveVoiceForm(f) }));

/* "Group / several" (23 Oct, mock-up "a box for each child"): a window listing the day's children, each with their own box, plus a
   "Together" box for something the group said as one. Only the boxes with words in them count: a child left blank is skipped,
   so nothing is posted for them. Done waits until at least one box has words. */
function groupWindow(f, title, sub, initial, onDone) {
  const all = kidsFor(f.date.slice(0, 4)).slice().sort((a, b) => a.localeCompare(b)), vals = Object.assign({}, initial.kids || {});
  let together = initial.together || "";
  const list = el("div", { class: "gwlist" }), count = el("div", { class: "gwcount" }), done = el("button", { class: "btn dark", text: "Done ✓" });
  const filled = () => all.filter(k => (vals[k] || "").trim());
  const recount = () => { const n = filled(), t = together.trim();
    count.textContent = n.length ? n.length + (n.length === 1 ? " child" : " children") + " will be saved: " + n.join(", ") + (t ? " (and the group)" : "") : t ? "The group's words will be saved" : "Type at least one child's words";
    done.disabled = !n.length && !t; };
  const row = (name, label, mark, value, set) => { const ta = el("textarea", { rows: "1", "aria-label": label + ": what they said", placeholder: name ? "" : "Something the group said as one (optional)",
      oninput: () => { set(ta.value); r.classList.toggle("filled", !!ta.value.trim()); grow(ta); recount(); } }); ta.value = value || "";
    const r = el("div", { class: "gwrow" + ((value || "").trim() ? " filled" : "") + (name ? "" : " all") }, el("span", { class: "gwname" }, el("span", { class: "av", text: mark }), label), ta); return r; };
  const draw2 = () => { const day = f.everyone ? all : all.filter(k => onDay(k, f.date) || (vals[k] || "").trim()), shown = day.length ? day : all;
    list.replaceChildren(...[row(null, "Together", "★", together, v => { together = v; }), ...shown.map(k => row(k, k, k.charAt(0), vals[k], v => { vals[k] = v; })),
      DAYNAME[dayOf(f.date)] && (shown.length < all.length || f.everyone) ? el("div", { class: "daynote" }, f.everyone ? "Showing everyone · " : DAYNAME[dayOf(f.date)] + "'s children · ",
        el("button", { class: "link", text: f.everyone ? "Only " + DAYNAME[dayOf(f.date)] + "'s" : "Show everyone", onclick: () => { f.everyone = !f.everyone; draw2(); } })) : null].filter(Boolean));
    list.querySelectorAll("textarea").forEach(grow); recount(); };
  // (only asks when something was typed or changed here: words brought in from the form aren't lost by cancelling)
  const leave = () => { const n = filled().length, t = together.trim(), was = initial.kids || {};
    const changed = initial.half || t !== (initial.together || "").trim() || all.some(k => (vals[k] || "").trim() !== (was[k] || "").trim());
    leaveWords(changed && !!(n || t), () => bg.remove(), [n ? n + (n === 1 ? " child's words" : " children's words") : "", t ? "the group's words" : ""].filter(Boolean).join(" and ") + " will be lost."); };
  const bg = sheet(title, sub, list, el("div", { class: "gwfoot" }, count, el("div", { class: "foot", style: "position:static;padding:8px 0 0" }, el("button", { class: "btn", text: "Cancel", onclick: leave }), done)));
  bg.classList.add("full"); bg.onclick = null;   // (1 Dec: only Cancel or Done closes it)
  halfway(f, bg, { w: initial.w }, () => ({ together, kids: Object.assign({}, vals) }), !!initial.half);
  done.onclick = () => { bg.remove(); onDone(together.trim(), filled().map(k => [k, vals[k].trim()])); keepDraft(); };
  draw2();
}
function grow(ta) { ta.style.height = "auto"; ta.style.height = Math.max(ta.scrollHeight, 44) + "px"; }   // (a box grows with what's typed)
const groupText = g => [g.together ? "Group: “" + g.together + "”" : "", ...Object.entries(g.kids || {}).filter(([, v]) => (v || "").trim()).map(([k, v]) => k + ": “" + v.trim() + "”")].filter(Boolean).join("\n");
// an incidental moment from several children stays one moment, with each child's words in it
function momentGroup(f, half) {
  groupWindow(f, "What did each child say?", (f.context.trim() ? f.context.trim() + " · " : "") + "leave anyone blank to skip them", half ? { w: "mg", half: true, together: half.together, kids: half.kids } : Object.assign({ w: "mg" }, f.group || { together: f.text, kids: {} }),
    (together, entries) => { f.child = "Group"; f.group = { together, kids: Object.fromEntries(entries) }; f.text = groupText(f.group); draw(); });
}
function vmoment() {           // the quickest: what they said first (the keyboard's microphone is right there), then who and where
  const f = view.f, said = vtext(f, "text", "What did they say?", 3), grp = f.child === "Group" && f.group;
  // a group: what each child said, in place of the one box, with Change to open the window again
  const groupCard = grp ? el("div", { class: "gcard" }, ...[f.group.together ? ["★ Together", f.group.together] : null, ...Object.entries(f.group.kids).map(([k, v]) => [k, v])].filter(Boolean)
      .map(([k, v]) => el("div", { class: "gline" }, el("b", { text: k }), el("span", { text: v }))), el("button", { class: "link", text: "Change what each child said", onclick: () => momentGroup(f) })) : null;
  app.append(vbar(f), el("div", { class: "body vform", style: "--vc:" + VC.vmoment.colour },
    grp ? el("div", { class: "fld" }, el("span", { text: "What they said" }), groupCard) : vfield("What they said", said, tip()), el("div", { class: "sec", text: "Who said it" }), kidTiles(f, true, () => momentGroup(f)),
    vfield("Where / what was happening", vtext(f, "context", "eg: Sandpit, digging a tunnel")), vfield("Follow-up idea (optional)", vtext(f, "follow", "Where we could take this")), vprojects(f), ...dateEd(f)), vfoot(f));
  if (f.fresh && !grp) { f.fresh = false; said.focus(); }
}
/* a group discussion as a conversation (22 Oct, mock-up C2): step 1 is the conversation (the educator's questions and the
   children's answers, in the order they happened), with the date, educator, session and topic in a small strip; step 2
   wraps up with the summary, follow-up ideas and tags. No "who joined in": a discussion is the whole group. */
function discDetails(f) {
  const date = el("input", { type: "date", value: f.date, onchange: () => { f.date = date.value || f.date; store.set("date", { d: f.date, on: now() }); keepDraft(); } });
  const ed = el("select", { "aria-label": "Educator", onchange: () => { f.educator = ed.value; store.set("educator", ed.value); keepDraft(); } }, el("option", { value: "", text: "Choose…" }), ...S.settings.staff.map(s => el("option", { value: s, text: s, selected: s === f.educator })));
  if (f.educator && !S.settings.staff.includes(f.educator)) ed.append(el("option", { value: f.educator, text: f.educator, selected: true }));
  const bg = sheet("Discussion details", null, el("div", { class: "two" }, el("label", { class: "fld" }, el("span", { text: "Date" }), date), el("label", { class: "fld" }, el("span", { text: "Educator" }), ed)),
    vfield("Session", vtext(f, "session", "eg: Morning group time")), vfield("Topic", vtext(f, "topic", "eg: Ants and rain"), el("div", { class: "tip", text: "The discussion's title. Leave it empty to use the first question." })),
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn dark", text: "Done", onclick: () => { bg.remove(); draw(); } })));
  bg.onclick = e => { if (e.target === bg) { bg.remove(); draw(); } };
}
function discBar(f) { return bar("💬 " + (f.editId ? "Edit · " : "") + "Group discussion", () => { view = { name: "home" }; draw(); }, [el("span", { text: "Children's voice" })]); }
/* idea A (22 Oct): one thing at a time, for anyone not confident with phones. The conversation is just for reading; adding a
   question or what a child said opens a big, simple panel (who said it as big name buttons, then a big box to type or speak).
   Tap any bubble to change or remove it. Named steps, one details card, plain words, fingertip-sized buttons. */
const discStepper = n => el("div", { class: "stepper" }, ...[[1, "Conversation"], [2, "Wrap up"]].map(([i, t]) => el("span", { class: n === i ? "on" : "" }, el("i", { text: String(i) }), t)));
const discTitle = f => f.topic.trim() || ((f.thread || []).find(t => t.q && t.text.trim()) || {}).text || "Group discussion";
const lastQ = f => [...(f.thread || [])].reverse().find(t => t.q && t.text.trim());
const whoName = c => c === "Group" ? "Group / several" : c || "Someone";
// a panel near the top of the screen, so the keyboard doesn't cover it
// (1 Dec) a panel for writing in only closes with its own buttons: a tap on the background (easy to do by mistake) does nothing
function topSheet(title, meta, ...kids) { const bg = sheet(title, meta, ...kids); bg.classList.add("top"); bg.onclick = null; return bg; }
// (1 Dec) leaving a panel with words typed in it asks first ("Keep writing" goes back to it)
function leaveWords(typed, gone, what) {
  if (!typed) { gone(); return; }
  ask("Discard what you've typed?", what || "It hasn't been added yet.", "Discard", gone, "Keep writing");
}
const snip = t => "\u201C" + (t.length > 80 ? t.slice(0, 80) + "\u2026" : t) + "\u201D will be lost.";
function bigBox(value, ph, label) { const ta = el("textarea", { class: "bigbox", rows: "3", placeholder: ph, "aria-label": label }); ta.value = value || ""; return ta; }
const micTip = () => el("div", { class: "mic" }, el("i", { text: "🎤" }), "Tap the microphone on the keyboard to speak instead of typing.");
// ask (or change) a question
function askQuestion(f, t, half) {
  const ta = bigBox(half != null ? half : t ? t.text : "", "eg: Who are our grandparents?", "The question");
  const done = () => { const tx = ta.value.trim(); if (!tx) { ta.focus(); return; } if (t) t.text = tx; else f.thread.push({ q: true, _id: vuid("cq"), text: tx }); bg.remove(); draw(); };
  const bg = topSheet(t ? "Change the question" : "Ask a question", null, ta, micTip(),
    el("div", { class: "foot", style: "position:static;padding:8px 0 0" }, t ? el("button", { class: "btn rm", text: "Remove", onclick: () => { bg.remove(); ask("Remove this question?", "What children said after it stays in the conversation.", "Remove", () => { f.thread = f.thread.filter(o => o !== t); draw(); }); } }) : null,
      el("button", { class: "btn", text: "Cancel", onclick: () => { const v = ta.value.trim(); leaveWords(v && v !== (t ? t.text : "").trim(), () => bg.remove(), snip(v)); } }), el("button", { class: "btn dark", text: t ? "Save ✓" : "Add ✓", onclick: done })));
  halfway(f, bg, { w: "q", id: t ? t._id : "" }, () => ({ text: ta.value }), half != null);
  ta.focus();
}
// (17 Nov) the educator's voice: what the educator told the group, or what was happening, between the questions and answers
function eduVoice(f, t, half) {
  const ta = bigBox(half != null ? half : t ? t.text : "", "eg: Worms eat old leaves, and what comes out makes the soil healthy for plants. Or: we passed a magnifying glass around the worm farm.", "Educator's voice");
  const done = () => { const tx = ta.value.trim(); if (!tx) { ta.focus(); return; } if (t) t.text = tx; else f.thread.push({ ed: true, _id: vuid("ce"), text: tx }); bg.remove(); draw(); };
  const bg = topSheet(t ? "Change the educator's voice" : "Educator's voice", "What you told the group, or what was happening.", ta, micTip(),
    el("div", { class: "foot", style: "position:static;padding:8px 0 0" }, t ? el("button", { class: "btn rm", text: "Remove", onclick: () => { bg.remove(); ask("Remove this?", "What children said after it stays in the conversation.", "Remove", () => { f.thread = f.thread.filter(o => o !== t); draw(); }); } }) : null,
      el("button", { class: "btn", text: "Cancel", onclick: () => { const v = ta.value.trim(); leaveWords(v && v !== (t ? t.text : "").trim(), () => bg.remove(), snip(v)); } }), el("button", { class: "btn dark", text: t ? "Save ✓" : "Add ✓", onclick: done })));
  halfway(f, bg, { w: "ed", id: t ? t._id : "" }, () => ({ text: ta.value }), half != null);
  ta.focus();
}
// add what a child said: who said it first (big name buttons), then what they said
function whoSaid(f, t) {
  const all = kidsFor(f.date.slice(0, 4)).slice().sort((a, b) => a.localeCompare(b)), q = lastQ(f);
  const draw2 = () => { const kids = f.everyone ? all : all.filter(k => onDay(k, f.date)), shown = kids.length ? kids : all;
    box.replaceChildren(el("button", { class: "t nb tag" + (t && t.child === "Group" ? " on" : ""), "data-name": "Group / several", onclick: () => pick("Group") }, "★ Group / several"),
      ...shown.map(k => el("button", { class: "t nb" + (t && t.child === k ? " on" : ""), "data-name": k, onclick: () => pick(k) }, k)));
    note.replaceChildren(...(DAYNAME[dayOf(f.date)] && shown.length < all.length || f.everyone ? [f.everyone ? "Showing everyone · " : "Only " + DAYNAME[dayOf(f.date)] + "'s children · ",
      el("button", { class: "link", text: f.everyone ? "Only " + DAYNAME[dayOf(f.date)] + "'s" : "Show everyone", onclick: () => { f.everyone = !f.everyone; draw2(); } })] : [])); };
  const box = el("div", { class: "tiles" }), note = el("div", { class: "daynote" });
  const bg = sheet("Who said it?", t ? null : q ? "For: " + q.text : null, box, note, el("div", { class: "foot", style: "position:static;padding:8px 0 0" }, el("button", { class: "btn", text: "Cancel", onclick: () => bg.remove() })));
  const pick = k => { bg.remove();
    // Group / several on a new answer: a box for each child; each filled one becomes that child's answer, the blank ones are skipped
    if (k === "Group" && !t) { threadGroup(f); return; }
    if (t) { t.child = k; saidWhat(f, t); } else saidWhat(f, null, k); };
  draw2();
}
function threadGroup(f, half) {
  const q2 = lastQ(f); groupWindow(f, "Who said what?", (q2 ? "For: " + q2.text + " · " : "") + "leave anyone blank to skip them", half ? { w: "tg", half: true, together: half.together, kids: half.kids } : { w: "tg", together: "", kids: {} },
    (together, entries) => { if (together) f.thread.push({ _id: vuid("cs"), child: "Group", text: together }); entries.forEach(([k2, v]) => f.thread.push({ _id: vuid("cs"), child: k2, text: v })); draw(); });
}
function saidWhat(f, t, child, half) {
  const who = t ? t.child : child, ta = bigBox(half != null ? half : t ? t.text : "", "What they said", "What " + whoName(who) + " said");
  const done = () => { const tx = ta.value.trim(); if (!tx) { ta.focus(); return; } if (t) t.text = tx; else f.thread.push({ _id: vuid("cs"), child: who, text: tx }); bg.remove(); draw(); };
  const bg = topSheet(who === "Group" ? "What did the group say?" : "What did " + whoName(who) + " say?", null, ta, micTip(),
    el("div", { class: "foot", style: "position:static;padding:8px 0 0" },
      t ? el("button", { class: "btn rm", text: "Remove", onclick: () => { bg.remove(); ask("Remove what " + whoName(t.child) + " said?", t.text, "Remove", () => { f.thread = f.thread.filter(o => o !== t); draw(); }); } }) : null,
      el("button", { class: "btn", text: t ? "Change who" : "‹ Back", onclick: () => { if (t) { t.text = ta.value; bg.remove(); whoSaid(f, t); return; } const v = ta.value.trim(); leaveWords(!!v, () => { bg.remove(); whoSaid(f, t); }, snip(v)); } }),
      el("button", { class: "btn dark", text: t ? "Save ✓" : "Add ✓", onclick: done })));
  halfway(f, bg, { w: "said", id: t ? t._id : "", child: who }, () => ({ text: ta.value }), half != null);
  ta.focus();
}
function vdisc() {
  const f = view.f; f.thread = f.thread || []; f.dstep = f.dstep || 1;
  const qs = f.thread.filter(t => t.q && t.text.trim()).length, as = f.thread.filter(t => !t.q && !t.ed && t.text.trim()).length, es = f.thread.filter(t => t.ed && t.text.trim()).length;
  const counts = qs + (qs === 1 ? " question · " : " questions · ") + as + (as === 1 ? " answer" : " answers") + (es ? " · " + es + " educator's voice" : "");
  if (f.dstep === 2) {
    app.append(discBar(f), el("div", { class: "body vform", style: "--vc:" + VC.vdisc.colour }, discStepper(2),
      el("div", { class: "dcard" }, el("div", {}, el("b", { text: discTitle(f) }), el("span", { text: counts })), el("button", { class: "dchg", text: "‹ Back", onclick: () => { f.dstep = 1; draw(); } })),
      vfield("Summary of discussion (optional)", vtext(f, "summary", "What we talked about, how it started, where it went…", 4), tip()),
      vfield("Possible follow-up ideas (optional)", vtext(f, "follow", "One idea per line", 3)), vfield("Tags (optional)", vtext(f, "tags", "eg: Outcome 4, Project/Inquiry: ants")), vprojects(f)),
      el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Back", onclick: () => { f.dstep = 1; draw(); } }),
        el("button", { class: "btn dark vsave", text: f.saving ? "Saving…" : f.editId ? "Save changes ✓" : "Save discussion ✓", disabled: !!f.saving, onclick: () => saveVoiceForm(f) })));
    return;
  }
  const when = new Date(f.date + "T00:00").toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" });
  let n = 0, head = false;
  const item = t => t.ed
    ? (head = true, el("button", { class: "de", "aria-label": "Educator's voice: change or remove", onclick: () => eduVoice(f, t) }, el("small", { text: "Educator's voice" }), el("span", { text: t.text })))
    : t.q
    ? (head = true, el("button", { class: "dq", "aria-label": "Question " + (n + 1) + ": change or remove", onclick: () => askQuestion(f, t) }, el("small", { text: "Question " + (++n) }), el("b", { text: t.text })))
    : el("button", { class: "da" + (head ? " under" : ""), "aria-label": whoName(t.child) + ": change or remove", onclick: () => saidWhat(f, t) },
        el("span", { class: "av", text: t.child === "Group" ? "★" : (t.child || "?").charAt(0) }), el("span", { class: "dat" }, el("b", { text: whoName(t.child) }), el("span", { text: t.text })), el("span", { class: "ed", text: "Edit" }));
  const empty = !f.thread.length;
  app.append(discBar(f), el("div", { class: "body vform", style: "--vc:" + VC.vdisc.colour }, discStepper(1),
    el("div", { class: "dcard" }, el("div", {}, el("b", { text: discTitle(f) }), el("span", { text: [when, f.educator || "Educator?", f.session.trim()].filter(Boolean).join(" · ") })),
      el("button", { class: "dchg", text: "Change", onclick: () => discDetails(f) })),
    empty ? el("p", { class: "tip", style: "text-align:center", text: "Start with a question or the educator's voice, then add the children's voice." }) : el("div", { class: "convo" }, ...f.thread.map(item)),
    // (17 Nov) the three inputs, always the same
    el("div", { class: "dadd" }, el("button", { class: "bigq", text: "+ Question", onclick: () => askQuestion(f) }), el("button", { class: "biga", text: "+ Children's voice", onclick: () => whoSaid(f) }),
      el("button", { class: "bige", text: "+ Educator's voice", onclick: () => eduVoice(f) }))),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: cancel }), el("button", { class: "btn dark", text: "Next: wrap up ›", onclick: () => { f.dstep = 2; draw(); } })));
  if (f.askDetails) { f.askDetails = false; discDetails(f); }     // (a new discussion asks for its details first)
}
// a photo, shrunk to at most 1600px on the long side, as a JPEG (as the portal does)
async function shrink(file) {
  let src; try { src = await createImageBitmap(file); } catch (e) { src = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(file); }); }
  const w = src.width, h = src.height, k = Math.min(1, 1600 / Math.max(w, h)), cv = document.createElement("canvas");
  cv.width = Math.round(w * k); cv.height = Math.round(h * k); cv.getContext("2d").drawImage(src, 0, 0, cv.width, cv.height);
  return cv.toDataURL("image/jpeg", .86);
}
function vphoto() {
  const f = view.f, input = el("input", { type: "file", accept: "image/*", multiple: true, style: "display:none", onchange: async () => {
    for (const file of [...input.files].filter(x => /^image\//.test(x.type))) { try { f.pics.push({ name: "voice-" + vuid("") + ".jpg", data: await shrink(file) }); } catch (e) { say("That photo couldn't be opened."); } }
    draw(); } });
  const n = f.images.length + f.pics.length;
  app.append(vbar(f), el("div", { class: "body vform", style: "--vc:" + VC.vphoto.colour },
    el("div", { class: "pics" }, ...f.pics.map(p => el("span", { class: "pic" }, el("img", { src: p.data, alt: "" }), el("button", { "aria-label": "Remove this photo", text: "✕", onclick: () => { f.pics = f.pics.filter(o => o !== p); draw(); } })))),
    f.images.length ? el("div", { class: "m", text: f.images.length + (f.images.length === 1 ? " photo" : " photos") + " already saved (remove them on the PC if needed)." }) : null,
    input, el("button", { class: "addpic", text: n ? "📷 Add more photos" : "📷 Take or choose photos", onclick: () => input.click() }),
    el("div", { class: "sec", text: "Children in the photo" }), kidTiles(f, false),
    vfield("What was said (optional)", vtext(f, "said", "", 2)), vfield("Notes", vtext(f, "notes", "What was happening, what you noticed…", 3)),   // (no tip or placeholder here, 22 Oct)
    vfield("Follow-up ideas (optional)", vtext(f, "follow", "", 2)), vprojects(f), ...dateEd(f)), vfoot(f));
}

// the entry, in the portal's data.voice shape
function voiceItem(f) {
  const base = { _id: f.editId || (f.oid = f.oid || vuid(VC[view.name].pre)), date: f.date, by: f.educator };   // (one id per form: a second Save tap can't make a copy, 21 Oct)
  if (f.kind === "moment" && f.child === "Group" && f.group) {     // several children in one moment: each child's words kept with their name (23 Oct)
    const said = [...(f.group.together ? [["Group", f.group.together]] : []), ...Object.entries(f.group.kids)].map(([k, v]) => ({ _id: vuid("cs"), child: k, text: v }));
    return Object.assign(base, { child: "Group", text: groupText(f.group), said, children: Object.keys(f.group.kids), context: f.context.trim(), follow: f.follow.trim() }); }
  if (f.kind === "moment") return Object.assign(base, { child: f.child, text: f.text.trim(), context: f.context.trim(), follow: f.follow.trim() });
  if (f.kind === "photo") return Object.assign(base, { children: f.children.slice(), images: f.images.slice(), said: f.said.trim(), notes: f.notes.trim(), follow: f.follow.trim() });
  const old = new Map((f.followOld || []).map(o => [o.text, o]));
  // the conversation: questions in order, and each answer pointing at the question before it (q); the topic falls back to the first question
  const questions = [], said = []; let cur = null;
  (f.thread || []).forEach(t => { const tx = (t.text || "").trim(); if (!tx) return;
    if (t.q || t.ed) { cur = t._id; questions.push(Object.assign({ _id: t._id, text: tx }, t.ed ? { ed: true } : {})); } else said.push(Object.assign({ _id: t._id || vuid("cs"), child: t.child || "", text: tx }, cur ? { q: cur } : {})); });
  return Object.assign(base, { session: f.session.trim(), children: [], topic: f.topic.trim() || ((questions.find(q => !q.ed) || {}).text || ""), summary: f.summary.trim(), tags: f.tags.trim(),
    questions, said,
    follow: f.follow.split("\n").map(t => t.trim()).filter(Boolean).map(t => old.get(t) || { _id: vuid("cf"), text: t, done: false }) });
}
const voiceWho = (kind, x) => kind === "moment" ? ((x.children || []).length ? (x.children.length > 2 ? x.children.length + " children" : x.children.join(", ")) : x.child === "Group" ? "Group / several" : x.child || "Someone") : kind === "photo" ? (x.children.length > 2 ? x.children.length + " children" : x.children.join(", ") || "Photo moment") : (x.topic ? x.topic.slice(0, 40) : "Group discussion");
async function saveVoiceForm(f) {
  if (saving) return; saving = true;
  try { await saveVoiceFormNow(f); } finally { saving = false; }
}
async function saveVoiceFormNow(f) {
  const name = view.name;
  if (f.kind === "moment" && !f.text.trim()) { say("Add what they said."); return; }
  if (f.kind === "discussion" && !f.topic.trim() && !f.summary.trim() && !(f.thread || []).some(t => (t.text || "").trim())) { say("Add a question, what someone said, or a summary."); return; }
  if (f.kind === "photo" && !f.pics.length && !f.images.length) { say("Add a photo first."); return; }
  // photos go up first, one at a time (they need a signal); any that make it are kept, so trying again doesn't send them twice
  if ((f.pics || []).length) { f.saving = true; draw();
    for (const p of f.pics.slice()) { try { await call("uploadVoicePhoto", p.name, p.data.split(",")[1]); f.images.push(p.name); f.pics = f.pics.filter(o => o !== p); f.sharePics = (f.sharePics || []).concat(p.data); }
      catch (e) { f.saving = false; f.failed = photosFailed(); saving = false; draw(); return; } }
    f.saving = false; }
  const item = voiceItem(f), w = Object.assign({ kind: f.kind, item }, (f.projects || []).length ? { projects: f.projects.slice() } : {}), at = new Date();
  let vp = store.get("vpending", []); const old = vp.find(o => o.item._id === item._id);
  if (f.editId && !old) w.replace = true; else if (old && old.replace) w.replace = true;
  vp = old ? vp.map(o => o.item._id === item._id ? w : o) : vp.concat(w); store.set("vpending", vp);
  const today = store.get("today", []), row = { id: item._id, voice: true, vkind: f.kind, who: voiceWho(f.kind, item), kind: VC[name].icon + " " + VC[name].name, time: clock(at), date: now(), where: "" };
  const was = today.find(x => x.id === item._id); if (was) Object.assign(was, row, { time: was.time, edited: true }); else today.push(row);
  store.set("today", today.filter(x => x.date === now())); dropDraft();
  const queued = !(await sendVoice());
  view = { name: "saved", title: f.editId ? "Changes saved" : VC[name].name + " saved", detail: queued ? voiceWho(f.kind, item) : voiceWho(f.kind, item) + ". It's on its way to the portal's Children's voice tab.", queued, vnext: f.editId ? null : name,
    share: f.kind === "photo" && (f.sharePics || []).length ? { pics: f.sharePics, caption: instaCaption(item) } : null };
  draw();
}
/* ---------- sharing a photo moment ----------
   Never posts by itself: it opens the phone's own Share menu with the photo, and a person chooses what to do with it. */
function instaCaption(x) {
  const who = x.children.includes(WHOLE) ? "The whole class" : x.children.length ? x.children.join(", ").replace(/, ([^,]*)$/, " and $1") : "";
  return [x.said ? (who ? who + ": " : "") + "“" + x.said + "”" : who, x.notes, (S.room.leaf === "maple" ? "🍁 " : "🍃 ") + S.room.name].filter(Boolean).join("\n\n");
}
// two ways (22 Oct): a Story takes just the photos (nothing copied, no names or words); a Post takes the photos and the
// caption (what was said and the notes, copied ready to paste). Instagram then asks where to share; the message says which to tap.
async function shareInsta(sh, kind) {
  const post = kind === "post", where = post ? "Feed post" : "Story";
  let copied = false; if (post) { try { await navigator.clipboard.writeText(sh.caption); copied = true; } catch (e) {} }
  try {
    const files = await Promise.all(sh.pics.map(async (d, i) => new File([await (await fetch(d)).blob()], "photo-" + (i + 1) + ".jpg", { type: "image/jpeg" })));
    if (navigator.canShare && navigator.canShare({ files })) {
      await navigator.share(post ? { files, text: sh.caption } : { files });
      say(post ? (copied ? "Caption copied. In Instagram, tap Feed post, then paste it." : "In Instagram, tap Feed post.") : "In Instagram, tap Story.");
      return; }
  } catch (e) { if (e && e.name === "AbortError") return; }       // (closing the Share menu is fine)
  // the Share menu isn't allowed here: show the photos large, to press and hold (iPhone: Share › Instagram)
  const how = "Press and hold " + (sh.pics.length > 1 ? "each photo" : "the photo") + ", then tap Share › Instagram › " + where + ".";
  if (!post) { const bg = sheet("Share as a Story", how, ...sh.pics.map(d => el("img", { class: "shareimg", src: d, alt: "The photo moment's photo" })),
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn dark", text: "Done", onclick: () => bg.remove() }))); return; }
  const cap = el("textarea", { rows: "4", readonly: true }); cap.value = sh.caption;
  const bg = sheet("Share as a Post", how + (copied ? " The caption is copied: paste it there." : " Copy the caption below first."),
    ...sh.pics.map(d => el("img", { class: "shareimg", src: d, alt: "The photo moment's photo" })), el("div", { class: "fld" }, el("span", { text: "Caption" }), cap),
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn", text: "Copy caption", onclick: async () => { try { await navigator.clipboard.writeText(sh.caption); say("Caption copied."); } catch (e) { cap.removeAttribute("readonly"); cap.select(); say("Tap Copy on the selected caption."); } } }),
      el("button", { class: "btn dark", text: "Done", onclick: () => bg.remove() })));
}
let vsending = false;
async function sendVoice() {
  const p = store.get("vpending", []); if (!p.length) return true; if (vsending) return false;
  vsending = true;
  try { const r = await call("saveVoice", p), done = new Set([...(r.saved || []), ...(r.gone || [])]), late = new Set(r.gone || []);
    store.set("vpending", store.get("vpending", []).filter(w => !done.has(w.item._id)));
    p.filter(w => late.has(w.item._id)).forEach(w => { markPc(w.item._id); say("The PC took that " + VC[Object.keys(VC).find(k => VC[k].kind === w.kind)].name.toLowerCase() + " before the change arrived. Make the change on the PC."); });
    return true; }
  catch (e) { return false; } finally { vsending = false; }
}
async function editVoiceSaved(x) {
  let w = store.get("vpending", []).find(o => o.item._id === x.id);
  if (!w) { try { w = await call("getVoice", x.id); } catch (err) { say("Couldn't reach Google just now. Try again when there's a signal."); return; }
    if (!w) { markPc(x.id); draw(); say("The PC already has this one, so change it there."); return; } }
  const name = Object.keys(VC).find(k => VC[k].kind === w.kind), it = JSON.parse(JSON.stringify(w.item));
  startNew(() => {
    const f = newVoice(name, { editId: it._id, date: it.date, educator: it.by || "", children: it.children || [], fresh: false, projects: Array.isArray(w.projects) ? w.projects.slice() : [] });
    if (w.kind === "moment") Object.assign(f, { child: it.child || "", text: it.text || "", context: it.context || "", follow: it.follow || "",
      group: Array.isArray(it.said) && it.said.length ? { together: (it.said.find(s => s.child === "Group") || {}).text || "", kids: Object.fromEntries(it.said.filter(s => s.child !== "Group").map(s => [s.child, s.text])) } : null });
    if (w.kind === "photo") Object.assign(f, { images: it.images || [], said: it.said || "", notes: it.notes || "", follow: it.follow || "" });
    if (w.kind === "discussion") {   // back into a conversation: answers with no question first, then each question with its answers
      const qs = it.questions || [], said = it.said || [], has = id => qs.some(q => q._id === id);
      const thread = said.filter(s => !s.q || !has(s.q)).map(s => ({ _id: s._id, child: s.child, text: s.text }));
      qs.forEach(q => { thread.push(q.ed ? { ed: true, _id: q._id, text: q.text } : { q: true, _id: q._id, text: q.text }); said.filter(s => s.q === q._id).forEach(s => thread.push({ _id: s._id, child: s.child, text: s.text })); });
      Object.assign(f, { session: it.session || "", topic: it.topic || "", summary: it.summary || "", tags: it.tags || "", thread, dstep: 1, askDetails: false,
        followOld: it.follow || [], follow: (it.follow || []).map(o => o.text).join("\n") }); }
    view = { name, src: name, f }; draw();
  });
}
async function deleteVoiceSaved(x) {
  const vp = store.get("vpending", []), here = vp.find(o => o.item._id === x.id);
  const gone = () => { store.set("today", store.get("today", []).filter(t => t.id !== x.id)); draw(); say("Deleted."); };
  let r; try { r = await call("deleteVoice", x.id, here && !here.replace ? { images: here.item.images || [] } : null); }
  catch (err) { if (here && !here.replace && !(here.item.images || []).length) { store.set("vpending", vp.filter(o => o !== here)); gone(); return; }   // (never left the phone, nothing in Drive)
    say("Couldn't reach Google just now. Try again when there's a signal."); return; }
  store.set("vpending", store.get("vpending", []).filter(o => o.item._id !== x.id));
  if (r === "deleted") gone(); else { markPc(x.id); draw(); say("The PC already has this one, so delete it there."); }
}

/* ---------- the Project book (3 Nov): the Projects tab ----------
   The ongoing projects (from the portal's data, and any started on this phone) as big buttons. Tapping one adds to it:
   children's words, photos, an educator's note or where to next. Each saves as { kind: "entry", project, item }, or
   { kind: "project", item } for a new project, into the Project book inbox (kept on the phone until there's a signal).
   Photos are shrunk on the phone and go straight into the room's own media folder › Project book. */
const PK = { words: ["💬", "Children's words", "#2a6b3c"], photo: ["📷", "Photos", "#3b6ea5"], note: ["✎", "Educator's note", "#7a4f8a"], next: ["➜", "Where to next", "#c98a2e"] };
const PCOLS = ["#2a6b3c", "#3b6ea5", "#a0456a", "#c98a2e", "#7a4f8a", "#0d6b60", "#b4401c"];
// (3 Nov) a project's icon: one of the portal's drawings (PB_ART, copied in by build-app.js; kept as "~" + its key), or an
// older project's emoji
const PART = Object.fromEntries(PB_ART.map(x => [x[0], x]));
function pIcon(icon, tag) { const a = typeof icon === "string" && icon[0] === "~" && PART[icon.slice(1)], e = el(tag || "i", { class: a ? "art" : "" });
  if (a) e.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true">' + a[3] + "</svg>"; else e.textContent = icon || "📖"; return e; }
// the ongoing projects: the PC's, then any new ones still on this phone; each with its entries counted, those waiting here too
function projects() {
  const pp = store.get("ppending", []), list = (S.projects || []).map(p => Object.assign({}, p));
  pp.forEach(w => { if (w.kind === "project" && !list.some(p => p.id === w.item._id)) list.push({ id: w.item._id, title: w.item.title, icon: w.item.icon, colour: w.item.colour, children: w.item.children, started: w.item.started, n: 0 }); });
  list.forEach(p => { p.year = p.year || String(p.started || now()).slice(0, 4); });
  pp.forEach(w => { if (w.kind === "entry") { const p = list.find(q => q.id === w.project); if (p) p.n++; } });
  return list;
}
const pYears = () => [...new Set([now().slice(0, 4), String(+now().slice(0, 4) + 1), ...projects().map(p => p.year)])].sort();
const pYear = () => { const y = store.get("pyear", ""); return pYears().includes(y) ? y : now().slice(0, 4); };
// a date in the project's year: today in this year, else the first day of that year (eg: planning next year's)
const pDate = y => { const rem = store.get("date", null), d = rem && rem.on === now() ? rem.d : now(); return d.slice(0, 4) === y ? d : y + "-01-01"; };
function projYearSel() {
  const y = pYear(); return el("select", { "aria-label": "Year", onchange: e => { store.set("pyear", e.target.value); draw(); } }, ...pYears().map(v => el("option", { value: v, text: v, selected: v === y })));
}
function projHome() {
  const y = pYear(), ps = projects().filter(p => p.year === y);
  return el("div", { class: "projs" }, ...ps.map(p => el("button", { class: "vbig", style: "--vc:" + p.colour, onclick: () => startProj(p) }, pIcon(p.icon),
      el("span", {}, p.title, el("small", { text: p.n + (p.n === 1 ? " entry" : " entries") + " · " + p.children.length + (p.children.length === 1 ? " child" : " children") })))),
    ps.length ? null : el("p", { class: "m", text: "No ongoing projects in " + y + " yet. Start one here or on the PC's Project book tab." }),
    el("button", { class: "pnewb", text: "+ Start a new project", onclick: () => startNew(() => { const rem = store.get("date", null);
      view = { name: "pnew", f: { title: "", icon: "~feel", colour: PCOLS[ps.length % PCOLS.length], began: "", children: [], date: pDate(y), educator: store.get("educator", ""), fresh: true } }; draw(); }, "pnew") }));
}
function startProj(p) { startNew(() => startProjNow(p), "pentry"); }
function startProjNow(p) {
  view = { name: "pentry", p, f: { pid: p.id, kind: "words", date: pDate(p.year || String(p.started || now()).slice(0, 4)), educator: store.get("educator", ""), children: [], said: {}, text: "", pics: [], images: [] } }; draw();
}
const goHome = () => { view = { name: "home" }; draw(); }, pcancel = () => drop(goHome);
// children by tapping their names: the project's children first, then the rest of the day's children
function ptiles(f, first) {
  const all = kidsFor(f.date.slice(0, 4)).slice().sort((a, b) => a.localeCompare(b)), day = dayKids(all, f), mine = (first || []).filter(k => all.includes(k)), rest = day.filter(k => !mine.includes(k));
  const tile = k => el("button", { class: "t nb" + (f.children.includes(k) ? " on" : ""), "data-name": k, "aria-pressed": String(f.children.includes(k)), onclick: () => {
    f.children = f.children.includes(k) ? f.children.filter(x => x !== k) : [...f.children, k]; draw(); } }, k);
  return el("div", { class: "kidbox" }, mine.length ? el("div", { class: "psub", text: "In this project" }) : null, mine.length ? el("div", { class: "tiles" }, ...mine.map(tile)) : null,
    mine.length && rest.length ? el("div", { class: "psub", text: "Others" }) : null, el("div", { class: "tiles" }, ...rest.map(tile)), dayNote(all, f));
}
function pentry() {
  const f = view.f, p = view.p, k = PK[f.kind];
  const input = el("input", { type: "file", accept: "image/*", multiple: true, style: "display:none", onchange: async () => {
    for (const file of [...input.files].filter(x => /^image\//.test(x.type))) { try { f.pics.push({ name: "project-" + vuid("") + ".jpg", data: await shrink(file) }); } catch (e) { say("That photo couldn't be opened."); } }
    draw(); } });
  const text = el("textarea", { rows: "3", style: "min-height:78px", placeholder: { words: "", photo: "What was happening, what you noticed…", note: "What you noticed, how the project is going…", next: "eg: Visit the library for dinosaur books" }[f.kind], oninput: () => { f.text = text.value; } }); text.value = f.text;
  // children's words: a box for each child picked, for what they said
  const said = f.kind === "words" && f.children.length ? el("div", { class: "psaid" }, ...f.children.map(c => { const t = el("textarea", { rows: "2", style: "min-height:56px", "aria-label": c + ": what they said", oninput: () => { f.said[c] = t.value; } }); t.value = f.said[c] || "";
    return el("label", {}, c, t); })) : null;
  app.append(bar(p.title, () => away(goHome), [el("span", { class: "pbic" }, pIcon(p.icon, "span"), " Project book")]), el("div", { class: "body vform", style: "--vc:" + p.colour },
    el("div", { class: "sec", text: "What are you adding?" }),
    el("div", { class: "pkinds" }, ...Object.entries(PK).map(([kk, [i, n, c]]) => el("button", { class: kk === f.kind ? "on" : "", style: "--kc:" + c, text: i + " " + n, onclick: () => { f.kind = kk; draw(); } }))),
    f.kind === "photo" ? [el("div", { class: "pics" }, ...f.pics.map(ph => el("span", { class: "pic" }, el("img", { src: ph.data, alt: "" }), el("button", { "aria-label": "Remove this photo", text: "✕", onclick: () => { f.pics = f.pics.filter(o => o !== ph); draw(); } })))),
      input, el("button", { class: "addpic", text: f.pics.length ? "📷 Add more photos" : "📷 Take or choose photos", onclick: () => input.click() })] : null,
    el("div", { class: "sec", text: f.kind === "words" ? "Who said something?" : f.kind === "photo" ? "Children in the photos" : "Children (optional)" }), ptiles(f, p.children),
    f.kind === "words" ? (said ? [el("div", { class: "sec", text: "What did they say?" }), said, tip()] : el("div", { class: "m", text: "Tap the children who said something, then a box opens for each." })) : null,
    vfield(f.kind === "words" ? "What was happening (optional)" : k[1], text, f.kind === "words" ? null : tip()), ...dateEd(f)),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: pcancel }), el("button", { class: "btn dark", text: f.saving ? "Saving…" : "Save to " + p.title, disabled: !!f.saving, onclick: () => saveProjForm(f) })));
}
function pnew() {
  const f = view.f, title = el("input", { type: "text", placeholder: "eg: Dinosaurs", oninput: () => { f.title = title.value; } }); title.value = f.title;
  const began = el("textarea", { rows: "3", style: "min-height:78px", placeholder: "What sparked it: what the children noticed, asked or did", oninput: () => { f.began = began.value; } }); began.value = f.began;
  app.append(bar("New project", () => away(goHome), [el("span", { text: "📖 Project book" })]), el("div", { class: "body vform", style: "--vc:" + f.colour },
    vfield("Project name", title),
    el("div", { class: "sec", text: "Icon" }), ...PB_ART_GROUPS.map(([g, ks]) => [el("div", { class: "psub", text: g }),   // (3 Nov) the drawn icons in their 5 groups
      el("div", { class: "pickrow art" }, ...ks.map(k => el("button", { class: "~" + k === f.icon ? "on" : "", "aria-label": PART[k][1], onclick: () => { f.icon = "~" + k; draw(); } }, pIcon("~" + k, "span"))))]),
    el("div", { class: "sec", text: "Colour" }), el("div", { class: "pickrow" }, ...PCOLS.map(c => el("button", { class: "col" + (c === f.colour ? " on" : ""), style: "background:" + c, "aria-label": "Colour " + c, onclick: () => { f.colour = c; draw(); } }))),
    vfield("How it began", began, tip()), ...dateEd(f)),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: pcancel }), el("button", { class: "btn dark", text: f.saving ? "Saving…" : "Start the project", disabled: !!f.saving, onclick: () => saveProjForm(f) })));
  if (f.fresh) { f.fresh = false; title.focus(); }
}
async function saveProjForm(f) {
  if (saving) return; saving = true;
  try { await saveProjFormNow(f); } finally { saving = false; }
}
async function saveProjFormNow(f) {
  const isNew = view.name === "pnew", p = view.p, at = new Date();
  let w, row;
  if (isNew) {
    if (!f.title.trim()) { say("Give the project a name."); return; }
    const item = { _id: f.oid = f.oid || vuid("pj"), title: f.title.trim(), icon: f.icon, colour: f.colour, began: f.began.trim(), children: f.children.slice(), started: f.date, by: f.educator };
    w = { kind: "project", item }; row = { id: item._id, proj: true, who: item.title, kind: "📖 New project", time: clock(at), date: now(), where: "" };
  } else {
    const said = f.kind === "words" ? f.children.filter(c => (f.said[c] || "").trim()).map(c => ({ _id: vuid("ps"), child: c, text: f.said[c].trim() })) : [];
    if (f.kind === "words" && !said.length) { say("Add what at least one child said."); return; }
    if (f.kind === "photo" && !f.pics.length && !f.images.length && !f.text.trim()) { say("Add a photo first."); return; }
    if ((f.kind === "note" || f.kind === "next") && !f.text.trim()) { say("Add some words first."); return; }
    if (f.kind === "photo" && f.pics.length) { f.saving = true; draw();     // (photos go up first, one at a time: any that make it are kept, so trying again doesn't send them twice)
      for (const ph of f.pics.slice()) { try { await call("uploadProjectPhoto", ph.name, ph.data.split(",")[1]); f.images.push(ph.name); f.pics = f.pics.filter(o => o !== ph); }
        catch (e) { f.saving = false; f.failed = photosFailed(); saving = false; draw(); return; } }
      f.saving = false; }
    const item = { _id: f.oid = f.oid || vuid("pe"), kind: f.kind, date: f.date, by: f.educator, children: f.kind === "words" ? said.map(s => s.child) : f.children.slice(), said, text: f.text.trim(), images: f.kind === "photo" ? f.images.slice() : [] };
    w = { kind: "entry", project: p.id, item }; row = { id: item._id, proj: true, who: p.title, kind: PK[f.kind][0] + " " + PK[f.kind][1], time: clock(at), date: now(), where: "" };
  }
  const pp = store.get("ppending", []).filter(o => o.item._id !== w.item._id); store.set("ppending", pp.concat(w)); dropDraft(slotOf(view.name));
  const today = store.get("today", []).filter(x => x.id !== row.id); today.push(row); store.set("today", today.filter(x => x.date === now()));
  const queued = !(await sendProj());
  const target = isNew ? { id: w.item._id, title: w.item.title, icon: w.item.icon, colour: w.item.colour, children: w.item.children, started: w.item.started, year: w.item.started.slice(0, 4), n: 0 } : p;
  if (isNew && !queued) { S.projects = (S.projects || []).filter(q => q.id !== target.id).concat(target); }
  else if (!isNew && !queued) { const q = (S.projects || []).find(o => o.id === p.id); if (q) q.n++; }
  view = { name: "saved", title: isNew ? "Project started" : "Saved to " + p.title, detail: (isNew ? target.title : row.kind.replace(/^\S+ /, "")) + (queued ? "" : ". It's on its way to the portal's Project book."), queued, pnext: { p: target, first: isNew } };
  draw();
}
let psending = false;
async function sendProj() {
  const p = store.get("ppending", []); if (!p.length) return true; if (psending) return false;
  psending = true;
  // (a new project goes before its entries, so the PC always has the project an entry belongs to)
  const list = p.filter(w => w.kind === "project").concat(p.filter(w => w.kind !== "project"));
  try { const r = await call("saveProject", list), done = new Set(r.saved || []);
    store.set("ppending", store.get("ppending", []).filter(w => !done.has(w.item._id)));
    list.filter(w => w.kind === "project" && done.has(w.item._id)).forEach(w => { if (!(S.projects || []).some(q => q.id === w.item._id)) (S.projects = S.projects || []).push({ id: w.item._id, title: w.item.title, icon: w.item.icon, colour: w.item.colour, children: w.item.children, started: w.item.started, year: String(w.item.started || now()).slice(0, 4), n: 0 }); });
    return true; }
  catch (e) { return false; } finally { psending = false; }
}
// one saved today, while the PC hasn't taken it: delete it (changes are made on the PC's Project book tab)
function pmanage(x) {
  const bg = sheet(x.who, x.kind + " · saved " + x.time, el("div", { class: "foot", style: "position:static;padding:10px 0 0" },
    el("button", { class: "btn", text: "Keep it", onclick: () => bg.remove() }), el("button", { class: "btn dark", text: "Delete", onclick: () => { bg.remove(); deleteProjSaved(x); } })),
    el("p", { class: "tip", text: "You can delete it here until the PC portal picks it up. To change it, use the Project book tab on the PC." }));
}
async function deleteProjSaved(x) {
  const pp = store.get("ppending", []), here = pp.find(o => o.item._id === x.id);
  const gone = () => { store.set("today", store.get("today", []).filter(t => t.id !== x.id)); if (here && here.kind === "project") S.projects = (S.projects || []).filter(q => q.id !== x.id); draw(); say("Deleted."); };
  if (here && !(here.item.images || []).length) { store.set("ppending", pp.filter(o => o !== here)); gone(); return; }   // (never left the phone, nothing in Drive)
  let r; try { r = await call("deleteProject", x.id, here ? { images: here.item.images || [] } : null); } catch (err) { say("Couldn't reach Google just now. Try again when there's a signal."); return; }
  store.set("ppending", store.get("ppending", []).filter(o => o.item._id !== x.id));
  if (r === "deleted") { S.projects = (S.projects || []).filter(q => q.id !== x.id); gone(); } else { markPc(x.id); draw(); say("The PC already has this one, so delete it there."); }
}

/* ---------- the Communication board (4 Nov): the Board tab ----------
   This week and next from the portal's data (getSetup's "board", or getBoard to refresh): the day's checks, the Weekly
   notices, Daily notes and Daily messages with their replies and thumbs up. A message, reply or thumbs up written here is
   saved as { id, kind, week, day, … } into Communication inbox (kept on the phone until there's a signal), and the portal
   puts it on the board. Sensitive messages stay hidden until tapped, as on the portal. */
const BDAYS = [["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"], ["thu", "Thursday"], ["fri", "Friday"]];
const BTAGS = [["group", "Group time"], ["student", "Student"], ["incident", "Incident"], ["snack", "Snackboxes"], ["experience", "Experience"], ["email", "Email"],
  ["events", "Events"], ["reminder", "Reminder"], ["firstaid", "First aid"], ["pickup", "Pick-up"], ["families", "Families"], ["birthday", "Birthday"], ["medication", "Medication"], ["question", "Question?"]];   // (9 Dec: as the portal's 14)
// (22 Dec) from the board's settings page on the portal: the tags offered (in its order, less the hidden ones) and any tag's name and
// colour; each educator's colour and what they're in; the names offered when ticking or writing (not anyone turned off there)
const bTagAll = () => ((S.board || {}).tags || BTAGS.map(t => ({ id: t[0] }))).map(t => Object.assign({}, t, { label: t.label || (BTAGS.find(b => b[0] === t.id) || ["", ""])[1] })).filter(t => t.label);
const bTagShown = () => bTagAll().filter(t => !t.hidden);
const bTeamOf = n => (((S && S.board) || {}).team || []).find(t => t.name.toLowerCase() === String(n || "").trim().toLowerCase()) || { colour: "", room: true, everyone: true, picker: true, active: true };
const bRoomAt = () => ((S && S.board) || {}).roomAt || "Room";
const bPick = () => { const all = S.settings.staff || [], L = all.filter(n => { const t = bTeamOf(n); return t.active && t.picker; }); return L.length ? L : all; };
const bDot = n => { const c = bTeamOf(n).colour; return c ? el("span", { class: "bdot", style: "background:" + c, "aria-hidden": "true" }) : null; };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
ICONS.bwrite = ICONS.pencil; KINDCOL.bwrite = "#7a4e8a";      // (the board's purple pencil, on the Write button and the form)
let bsel = null; const bopen = new Set();                      // the day showing, and the sensitive messages tapped open
const bWeeks = () => Object.keys((S.board || {}).weeks || {}).sort();
function bSel() {
  const ws = bWeeks(); if (!ws.length) return null;
  if (bsel && ws.includes(bsel.week)) return bsel;
  return bsel = { week: ws[0], day: BDAYS[Math.min((new Date().getDay() + 6) % 7, 4)][0] };   // (weekends show Friday, as on the computers)
}
const bDayName = (w, k) => { const d = w.days[k]; return BDAYS.find(b => b[0] === k)[1] + " " + +d.date.slice(8) + " " + MONTHS[+d.date.slice(5, 7) - 1]; };
const bNote = (x, wait) => ({ id: x._id, by: x.by, text: x.text, at: x.at, important: !!x.important, pinned: !!x.pinned, task: !!x.task, done: false, sensitive: !!x.sensitive,
  tag: x.tag || "", link: x.link || "", phone: true, likes: [], replies: [], seen: [], wait });
// a post from this phone on a copy of a week (wait: "phone" still on this phone, otherwise in the inbox on its way)
function bApply(w, x, wait) {
  const find = id => { for (const [k] of BDAYS) { const n = w.days[k].notes.find(m => m.id === id); if (n) return n; } return null; };
  if (x.kind === "note") { if (w.days[x.day] && !find(x.item._id)) w.days[x.day].notes.push(bNote(x.item, wait)); return; }
  if (x.kind === "check") { const d = w.days[x.day]; if (!d) return; d.checks = d.checks.filter(c => c.name !== x.name); if (x.on) d.checks.push({ name: x.name, by: x.by, at: x.at, wait }); return; }
  if (x.kind === "job") { const j = (w.jobs || []).find(o => o.id === x.job); if (j) j.done = x.on ? j.done || { by: x.by, at: x.at, day: x.day, note: x.note || "", wait } : null; return; }
  if (["qdone", "qtick", "qgot", "qseen"].includes(x.kind)) return;
  const n = find(x.note); if (!n) return;
  if (x.kind === "reply") { if (!n.replies.some(r => r.id === x.item._id)) n.replies.push({ id: x.item._id, by: x.item.by, text: x.item.text, at: x.item.at, to: x.item.to || "", seen: [], wait }); }
  else if (x.kind === "like") { n.likes = n.likes.filter(b => b !== x.by); if (x.on) n.likes.push(x.by); }
  else if (x.kind === "seen") { const t = x.reply ? n.replies.find(r => r.id === x.reply) : n; if (t) { t.seen = t.seen || []; if (!t.seen.includes(x.by)) t.seen.push(x.by); } }
}
// a week as the phone shows it: Google's copy, plus what's still waiting on this phone
function bWeek(wk) { const w = JSON.parse(JSON.stringify(S.board.weeks[wk])); store.get("bpending", []).filter(x => x.week === wk).forEach(x => bApply(w, x, "phone")); return w; }
// **bold**, *italic*, __underline__ and web links, as the portal shows them (made as plain text, never as HTML)
function bText(t) {
  const frag = document.createDocumentFragment(), re = /\*\*([^\n]+?)\*\*|__([^\n]+?)__|\*([^\s*][^\n*]*?)\*|((?:https?:\/\/|www\.)[^\s<>"]+)/g; let last = 0, m;
  while ((m = re.exec(t))) {
    atAppend(frag, t.slice(last, m.index));
    if (m[4]) { const u = m[4].replace(/[.,;:!?)\]]+$/, "") || m[4]; re.lastIndex = m.index + u.length; frag.append(el("a", { href: /^www\./i.test(u) ? "https://" + u : u, target: "_blank", rel: "noopener", text: u })); }
    else frag.append(el(m[1] != null ? "b" : m[2] != null ? "u" : "i", { text: m[1] != null ? m[1] : m[2] != null ? m[2] : m[3] }));
    last = re.lastIndex;
  }
  atAppend(frag, t.slice(last)); return frag;
}
/* ---------- @Messages (18 Nov, mock-up "The Communication board on the phone, with @Messages") ----------
   As on the portal: "@Jo" (or @Everyone) in a message or reply is for that person, until they say they've seen it. The team is the
   Educators list (not "Other"). Names are highlighted in messages (yours in yellow). @Messages lists, for the name this phone
   remembers: messages that name you, your quests and your reflection turn. Seen and finished tasks go as { id bl…, kind: "seen" |
   "qdone" } through the board's inbox, like the checks. */
const atTeam = () => ((S && S.settings.staff) || []).filter(s => !/^other$/i.test(s) && bTeamOf(s).active);
// (22 Dec) is this @ for that person: their own name, or @Everyone or the whole room when they're in it (set on the portal's settings page)
const atHits = (n, w) => { w = String(w).toLowerCase(); const t = bTeamOf(n); return w === String(n).toLowerCase() || (w === "everyone" && t.everyone) || (w === bRoomAt().toLowerCase() && t.room); };
let atCache = { key: null, re: null }, bAtOpen = false;
function atRe() {
  const staff = atTeam(), key = staff.join("\n") + "|" + bRoomAt(); if (atCache.key === key) return atCache.re;
  const alt = [...staff, "Everyone", bRoomAt()].sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  // (only after a space, a bracket or quote, or bold/italic marks, so an email address is left alone)
  return (atCache = { key, re: staff.length ? new RegExp("(^|[\\s(\\[\"'\u201C\u2018*_~])@(" + alt + ")(?![\\p{L}\\p{N}_])", "giu") : null }).re;
}
function atNames(text, by) {
  const re = atRe(); if (!re || !text || !text.includes("@")) return [];
  const staff = atTeam(), out = new Set();
  for (const m of text.matchAll(re)) staff.filter(x => atHits(x, m[2])).forEach(x => out.add(x));
  return [...out].filter(x => x && x.toLowerCase() !== String(by || "").trim().toLowerCase());
}
function atAppend(frag, str) {
  const re = atRe(); if (!re || !str.includes("@")) { frag.append(str); return; }
  const me = store.get("educator", ""); let last = 0;
  for (const m of str.matchAll(re)) { const at = m.index + m[1].length; frag.append(str.slice(last, at));
    frag.append(el("span", { class: "atn" + (me && atHits(me, m[2]) ? " you" : ""), text: "@" + m[2] })); last = at + 1 + m[2].length; }
  frag.append(str.slice(last));
}
// who a message is for, under it: "Jo · waiting", or "✓ Mel" once seen (more than 4: how many have seen it)
function atFoot(x) {
  const names = atNames(x.text, x.by), seen = x.seen || []; if (!names.length) return null;
  if (names.length > 4) { const n = names.filter(p => seen.includes(p)).length; return el("div", { class: "atfoot" }, el("span", { class: n === names.length ? "seen" : "", text: n + " of " + names.length + " seen" })); }
  return el("div", { class: "atfoot" }, ...names.map(p => el("span", { class: seen.includes(p) ? "seen" : "", text: seen.includes(p) ? "✓ " + p : p + " · waiting" })));
}
// what's waiting for this person: messages and replies that name them (not yet seen), their quests and their reflection turn
function atMine(me) {
  if (!me || !S || !S.board || !S.board.weeks) return { msgs: [], quests: [], refl: [] };
  const msgs = [];
  bWeeks().forEach(wk => { const w = bWeek(wk); BDAYS.forEach(([k]) => ((w.days[k] || {}).notes || []).forEach(n => [n, ...(n.replies || [])].forEach(x => {
    if (atNames(x.text, x.by).includes(me) && !(x.seen || []).includes(me)) msgs.push({ week: wk, day: k, n, x, reply: x !== n }); }))); });
  const quests = questsNow().filter(q => q.who === me || q.who === "Everyone").map(q => Object.assign({}, q, { level: questLevel(q, me) }))
    .sort((a, b) => QLEVELS.indexOf(a.level) - QLEVELS.indexOf(b.level));
  const sent = new Set(xAll().filter(w => w.kind === "wr").map(w => w.item.fill));
  const refl = (S.board.showRefl === false ? [] : (X().reflections || {}).waiting || []).filter(r => r.name === me && !sent.has(r.id));
  return { msgs, quests, refl };
}
// (9 Dec) as the portal: only new (red) quests are counted; orange (a reminder day) and grey ones show but aren't counted
const atCount = me => { const a = atMine(me); return a.msgs.length + a.quests.filter(q => q.level === "new").length + a.refl.length; };
const QK = { idea: ["💡", "Idea"], obs: ["👁", "Observation"], voice: ["💬", "Children's voice"], proj: ["📖", "Project book"], task: ["✎", "Task"] };
// (18 Nov, layout A) a tab for each educator in a row, with how many are waiting for them (or ✓). The phone's own name comes first
// and opens to start with; tap anyone's tab to see theirs, as on the portal. The first time, tapping your name tells the phone it's you
let bAtFor = "";
function atPanel() {
  const me = store.get("educator", ""), staff = atTeam(), mine = staff.includes(me) ? me : "";
  if (!staff.length) return [el("p", { class: "empty", text: "Add the team's names in Observations › Settings on the portal to use @Messages." })];
  const p = staff.includes(bAtFor) ? bAtFor : mine;
  const order = mine ? [mine, ...staff.filter(n => n !== mine)] : staff;
  const tabs = el("div", { class: "etabs", role: "group", "aria-label": "Whose @Messages" }, ...order.map(n => { const c = atCount(n);
    return el("button", { class: "etab" + (n === p ? " on" : ""), "aria-pressed": String(n === p), "aria-label": n + (n === mine ? " (you)" : "") + (c ? ", " + c + " waiting" : ", all caught up"),
      onclick: () => { if (!mine) store.set("educator", n); bAtFor = n; draw(); const t = app.querySelector(".etab.on"); if (t) t.scrollIntoView({ block: "nearest", inline: "center" }); } },
      el("span", bTeamOf(n).colour ? { class: "av", style: "background:" + bTeamOf(n).colour + ";color:#fff", text: n.charAt(0) } : { class: "av", text: n.charAt(0) }), n, n === mine ? el("small", { text: "you" }) : null, c ? el("b", { class: "c", text: String(c) }) : el("b", { class: "ok", text: "✓" })); }));
  if (!p) return [tabs, el("p", { class: "atdone", text: "Tap your name to see your @Messages. The phone remembers it's you." })];
  const a = atMine(p), you = () => el("span", { class: "atn" + (p === mine ? " you" : ""), text: "@" + p });
  const msgRow = m => el("div", { class: "arow" }, el("small", {}, el("b", { text: m.x.by || "Someone" }), " · " + bDayName(S.board.weeks[m.week], m.day) + (bTime(m.x.at) ? " · " + bTime(m.x.at) : "") + (m.reply ? " · a reply" : "")),
    m.n.sensitive ? el("p", { class: "m", text: "🔒 Sensitive message – go to it to read it" }) : el("p", {}, bText(m.x.text)),
    el("div", { class: "aacts" }, el("button", { class: "pri", text: p === mine ? "✓ Seen" : "✓ Seen by " + p, onclick: () => atSeen(m, p) }),
      el("button", { text: "Go to message", onclick: () => { bsel = { week: m.week, day: m.day }; bAtOpen = false; if (m.n.sensitive) bopen.add(m.n.id); draw(); } })));
  // (9 Dec) a quest: red until ✓ Got it, orange on a reminder day until ✓ Seen, grey the rest of the time (its steps fold away then)
  const qRow = q => { const late = q.due && q.due < now(), nd = q.steps.filter(st => st.done).length, open = q.level !== "quiet" || questOpen.has(q.id);
    const head = q.level === "new" ? "New quest" : q.level === "remind" ? "Quest · reminder" : "Quest";
    const stepRow = st => { const g = q.goals[st.gi] || {}, last = q.steps.filter(o => o.gi === st.gi).pop() === st;
      return [el("div", { class: "qstep" + (st.done ? " on" : "") }, el("button", { class: "qbox", "aria-pressed": String(!!st.done), "aria-label": (st.done ? "Untick: " : "Tick: ") + st.words, onclick: () => questTick(q, st, p) }, st.done ? "✓" : ""),
        el("span", { class: "qw" }, st.words, st.done ? el("small", { text: [st.done.by, st.done.at ? wkShort(st.done.at) : ""].filter(Boolean).join(" · ") }) : null),
        !st.done && st.kind !== "task" ? el("button", { class: "qgo", text: "Start ›", onclick: () => questStart(q, g) }) : null),
        last && g.note ? el("div", { class: "qgnote", text: g.note }) : null]; };
    return el("div", { class: "arow quest q-" + q.level }, el("small", {}, "🏳 ", el("b", { text: head }), (q.due ? " · " + (late ? "was due " : "due ") + wkShort(q.due) : "") + (q.by ? " · from " + q.by : "") + " · " + nd + " of " + q.steps.length + " done"),
      el("p", {}, q.who === "Everyone" ? el("span", { class: "atn", text: "@Everyone" }) : you(), " " + q.title + "."),
      q.note ? el("div", { class: "qnote", text: q.note }) : null,
      open ? el("div", { class: "qsteps" }, ...q.steps.flatMap(stepRow)) : null,
      el("div", { class: "aacts" }, q.level === "new" ? el("button", { class: "pri", text: p === mine ? "✓ Got it" : "✓ Got it (" + p + ")", onclick: () => questMark(q, "qgot", p) }) : null,
        q.level === "remind" ? el("button", { class: "pri", text: p === mine ? "✓ Seen" : "✓ Seen by " + p, onclick: () => questMark(q, "qseen", p) }) : null,
        q.level === "quiet" ? el("button", { text: open ? "Hide steps ▴" : "Show steps ▾", onclick: () => { if (open) questOpen.delete(q.id); else questOpen.add(q.id); draw(); } }) : null)); };
  const rRow = r => el("div", { class: "arow refl" }, el("small", {}, "📖 ", el("b", { text: "Weekly reflection" }), " · week of " + wkShort(r.week)),
    el("p", {}, you(), monday(r.week) === monday(now()) ? " it's " + (p === mine ? "your" : p + "'s") + " turn to write this week's reflection." : " the reflection for the week of " + wkShort(r.week) + " needs writing."),
    el("div", { class: "aacts" }, el("button", { class: "pri", text: "✎ Write it", onclick: () => writeRefl({ fill: r.id, name: r.name, week: r.week, text: "" }) })));
  const rows = [...a.msgs.map(msgRow), ...a.quests.map(qRow), ...a.refl.map(rRow)];
  return [tabs, el("div", { class: "ahead" }, el("b", { text: "@Messages · " + p }), el("small", { text: rows.length ? rows.length + " waiting" : "nothing waiting" })),
    ...(rows.length ? rows : [el("div", { class: "atdone2" }, el("b", { text: "✓" }), "All caught up, " + p + "!")])];
}
function atSeen(m, me) {
  const x = { id: "bl" + bhash("seen|" + m.x.id + "|" + me), kind: "seen", week: m.week, day: m.day, note: m.n.id, reply: m.reply ? m.x.id : "", by: me };
  store.set("bpending", store.get("bpending", []).filter(o => o.id !== x.id).concat(x)); draw();
  const left = atCount(me); say(left ? "Seen ✓ · " + left + " left for " + me : "All caught up, " + me + "! ✓");
  sendBoard().then(() => { if (view.name === "board") draw(); });
}
/* (9 Dec) quests as the portal has them since 9 Dec: goals, a step each, red until ✓ Got it, orange on a reminder day until ✓ Seen.
   What's tapped here is kept for an hour (store "qacts") on top of the copy from Google, so it shows straight away */
const QLEVELS = ["new", "remind", "quiet"], questOpen = new Set();
function questsNow() {
  const acts = store.get("qacts", []).filter(a => Date.now() - a.t < 3600e3); store.set("qacts", acts);
  return (X().quests || []).map(q0 => { const q = JSON.parse(JSON.stringify(q0)); q.steps = q.steps || []; q.goals = q.goals || []; q.got = q.got || []; q.seen = q.seen || {};
    acts.filter(a => a.quest === q.id).forEach(a => {
      if (a.kind === "qtick") { const st = q.steps.find(o => o.key === a.key); if (st) st.done = a.on ? { by: a.by, at: now(), hand: true } : null; }
      if (a.kind === "qgot" && !q.got.includes(a.by)) q.got.push(a.by); if (a.kind === "qseen") q.seen[a.by] = now(); });
    return q; }).filter(q => q.steps.length && q.steps.some(st => !st.done));
}
function questLevel(q, p) {
  if (!q.got.includes("*") && !q.got.includes(p)) return "new";
  return q.remDay && !(String(q.seen[p] || "") >= q.remDay) ? "remind" : "quiet";
}
function questSend(x, a) {
  const sel = bSel() || { week: bWeeks()[0], day: "mon" }; Object.assign(x, { week: sel.week, day: sel.day });
  store.set("qacts", store.get("qacts", []).concat(Object.assign({ t: Date.now() }, a)));
  store.set("bpending", store.get("bpending", []).filter(o => o.id !== x.id).concat(x)); draw();
  sendBoard().then(() => { if (view.name === "board") draw(); });
}
function questTick(q, st, p) {
  const on = !st.done;
  questSend({ id: "bl" + bhash("qtick|" + q.id + "|" + st.key), kind: "qtick", quest: q.id, key: st.key, on, by: p }, { quest: q.id, kind: "qtick", key: st.key, on, by: p });
  if (on && q.steps.filter(o => o !== st).every(o => o.done)) say("Quest finished! Nice work ✓"); else say(on ? "Ticked ✓" : "Unticked");
}
function questMark(q, kind, p) {
  questSend({ id: "bl" + bhash(kind + "|" + q.id + "|" + p + "|" + (kind === "qseen" ? q.remDay : "")), kind, quest: q.id, by: p }, { quest: q.id, kind, by: p });
  say(kind === "qgot" ? "Got it ✓" : "Seen ✓");
}
// Start › opens the right form, with the child (if there is one) picked; the quest shows at the top until you're home again
let questNow = null;
function questStart(q, g) {
  g = g || (q.goals || [])[0] || q;
  const child = g.child && kidsFor(now().slice(0, 4)).includes(g.child) ? g.child : "";
  questNow = Object.assign({}, q, { step: g.words });
  if (g.kind === "idea") { newIdea(); return; }
  if (g.kind === "voice") { startNew(() => { view = { name: "vmoment", src: "vmoment", f: Object.assign(newVoice("vmoment"), child ? { child } : {}) }; draw(); }); return; }
  if (g.kind === "proj") { const p = projects().find(o => o.id === g.project); if (p) { startProj(p); return; } questNow = null; store.set("mode", "proj"); view = { name: "home" }; draw(); say("Pick the project to add to."); return; }
  if (g.outcome) { startNew(() => { view = { name: "pick", src: "general", f: newForm("general", { children: child ? [child] : [] }) }; draw(); }); return; }
  if (child) { observeKid(child, (termOf(now()) || "").split("-")[1] === "3"); return; }
  questNow = null; store.set("mode", "obs"); view = { name: "home" }; draw(); say("Pick the kind of observation.");
}
function questBanner() {
  const q = questNow; if (!q) return null;
  return el("div", { class: "qban" }, el("b", { text: "🏳 Quest" + (q.by ? " from " + q.by : "") }), (q.step || q.title) + (q.due ? " · due " + wkShort(q.due) : "") + ". When it's saved, this step ticks itself off on the portal.");
}
const bTime = at => { const d = new Date(at); return !at || isNaN(d) ? "" : d.toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" }).replace(/\s?(am|pm)$/i, s => s.trim().toLowerCase()); };
const bLink = url => el("a", { href: url, target: "_blank", rel: "noopener", text: "[Link]" });
const bWait = wait => el("span", { class: "pill wait", text: wait === "phone" ? "On this phone" : "On its way" });
const bhash = s => { let a = 5381, b = 7; for (const c of s) { a = (a * 33 + c.charCodeAt(0)) >>> 0; b = (b * 31 + c.charCodeAt(0)) >>> 0; } return (a.toString(36) + b.toString(36)).padEnd(8, "0"); };
function bTags(n) {
  return [n.sensitive ? el("button", { class: "btg sens", text: "🔒 Hide", "aria-label": "Hide this sensitive message", onclick: () => { bopen.delete(n.id); draw(); } }) : null,
    n.important ? el("span", { class: "btg imp", text: "! Important" }) : null, (() => { const t = n.tag && bTagAll().find(o => o.id === n.tag); return t ? el("span", Object.assign({ class: "btg tag", text: t.label }, t.colour ? { style: "background:" + t.colour + ";color:#fff" } : {})) : null; })()];
}
const bHidden = n => n.sensitive && !bopen.has(n.id);
const bCover = (cls, n) => el("div", { class: cls + " sens", role: "button", tabindex: "0", onclick: () => { bopen.add(n.id); draw(); } }, "🔒 Sensitive message – tap to show" + (n.replies.length ? " (" + n.replies.length + (n.replies.length === 1 ? " reply)" : " replies)") : ""),
  n.pinned ? null : el("div", { class: "bm" }, el("b", { text: n.by }), bTime(n.at)));
function boardHome() {
  const sel = bSel();
  if (!sel) return [el("p", { class: "empty", text: "The board isn't here yet. Tap ↻ above to try again." })];
  const ws = bWeeks(), wi = ws.indexOf(sel.week), w = bWeek(sel.week), day = w.days[sel.day], dayName = BDAYS.find(b => b[0] === sel.day)[1], checksOf = d => d.routine || S.board.routine || [], R = checksOf(day);   // (22 Dec: each day has its own checks, eg: Elf in December)
  const go = (week, k) => { bsel = { week, day: k }; draw(); };
  const strip = el("div", { class: "bdays" }, el("button", { class: "arr", text: "‹", "aria-label": "Last week", disabled: wi <= 0, onclick: () => go(ws[wi - 1], sel.day) }),
    el("div", { class: "bstrip" }, ...BDAYS.map(([k, name]) => { const d = w.days[k], ticked = d.checks.map(c => c.name);
      return el("button", { class: "bday" + (k === sel.day ? " on" : "") + (d.date === now() ? " today" : "") + (d.holiday ? " hol" : ""), "aria-pressed": String(k === sel.day),
        "aria-label": name + " " + +d.date.slice(8) + (d.date === now() ? ", today" : "") + (d.holiday ? ", " + d.holiday : ""), onclick: () => go(sel.week, k) },
        name.slice(0, 3) + " " + +d.date.slice(8), el("small", { text: d.holiday ? (d.closed ? "🔒" : "🎉") : checksOf(d).map(r => ticked.includes(r) ? "●" : "○").join("") })); })),
    el("button", { class: "arr", text: "›", "aria-label": "Next week", disabled: wi >= ws.length - 1, onclick: () => go(ws[wi + 1], sel.day) }));
  // (18 Nov, board idea 2) the Daily checklist box: a bar for how many are done, and each check as a row with a big tick box
  const nDone = R.filter(r => day.checks.some(c => c.name === r)).length;
  const checks = day.holiday ? el("div", { class: "bhol" + (day.closed ? " shut" : "") }, el("i", { text: day.closed ? "🔒" : "🎉" }), el("div", {}, el("b", { text: day.holiday }), el("small", { text: (day.closed ? (/^room closed$/i.test(day.holiday) ? "No checks" : "Room closed · no checks") : "Public holiday · no checks") })))
    : R.length ? el("div", { class: "bchkbox" }, el("div", { class: "bchkh" }, el("b", { text: "Daily checklist" }), el("span", { class: "tr" }, el("i", { style: "width:" + Math.round(nDone / R.length * 100) + "%" })), el("small", { text: nDone + " of " + R.length })),
      ...R.map(r => { const c = day.checks.find(x => x.name === r), on = !!c;
        return el("button", { class: "bck2" + (on ? " on" : ""), "aria-pressed": String(on), onclick: () => bCheck(r, sel, on, c ? c.by : "") }, el("i", { text: on ? "✓" : "" }), el("span", { text: r }),
          el("small", { text: on ? [c.by, bTime(c.at)].filter(Boolean).join(" · ") : "tap to tick" })); })) : null;
  // medication reminders (at the top of Notes), and the notes for all week (under the day's own)
  const meds = (S.board.meds || []).map(m => { const whose = (m.child ? m.child + "'s " : "") + (m.medication || "medication"), when = +m.expiry.slice(8) + " " + MONTHS[+m.expiry.slice(5, 7) - 1];
    return { warn: true, chip: "⚠ " + whose + " · " + (m.days < 0 ? "expired" : m.days === 0 ? "today" : m.days + (m.days === 1 ? " day" : " days")),
      full: m.days < 0 ? whose + " expired on " + when + ". Please replace it and update the expiry date." : whose + (m.days === 0 ? " expires today" : " expires on " + when + " (" + m.days + (m.days === 1 ? " day)" : " days)")) + ". Please ask the family for a replacement." }; });
  const pinRow = p => el("div", { class: "bnt" + (p.task && p.done ? " done" : "") }, p.task ? el("span", { class: "bx" + (p.done ? " on" : ""), text: p.done ? "✓" : "" }) : null, el("div", { class: "tx" }, bText(p.text), p.link ? [" ", bLink(p.link)] : null));
  const notes = day.notes.filter(n => n.pinned), msgs = day.notes.filter(n => !n.pinned);
  const noteRow = n => bHidden(n) ? bCover("bnt", n) : el("div", { class: "bnt" + (n.task && n.done ? " done" : "") }, n.task ? el("span", { class: "bx" + (n.done ? " on" : ""), text: n.done ? "✓" : "" }) : null,
    el("div", { class: "tx" }, ...bTags(n), bText(n.text), n.link ? [" ", bLink(n.link)] : null, n.wait ? [" ", bWait(n.wait)] : null));
  const card = (title, list, row, none) => el("div", { class: "bcard" }, el("div", { class: "h" }, title, el("small", { text: list.length ? String(list.length) : "" })), ...(list.length ? list.map(row) : [el("div", { class: "none", text: none })]));
  // (18 Nov) Daily messages | @Messages, as on the portal: @Messages takes the messages' place
  const me = store.get("educator", ""), nAt = atCount(me);
  const seg = el("div", { class: "bseg", role: "group", "aria-label": "Daily messages or @Messages" },
    el("button", { class: bAtOpen ? "" : "on", "aria-pressed": String(!bAtOpen), text: "Daily messages", onclick: () => { bAtOpen = false; draw(); } }),
    el("button", { class: bAtOpen ? "on" : "", "aria-pressed": String(bAtOpen), "aria-label": "@Messages, " + (nAt ? nAt + " waiting" : "nothing waiting"), onclick: () => { bAtOpen = true; draw(); } }, "@Messages", nAt ? el("b", { class: "atc", text: String(nAt) }) : el("b", { class: "atc ok", text: "✓" })));
  // (22 Dec) weekly jobs, as on the portal: each on its own day, carried on in orange until it's done, then ticked on the day it was done
  const D = BDAYS.findIndex(b => b[0] === sel.day), dayAt = k => BDAYS.findIndex(b => b[0] === k), jobs = day.holiday ? [] : (w.jobs || []).filter(j => D >= dayAt(j.day) && (!j.done || D <= Math.max(dayAt(j.day), dayAt(j.done.day)))).sort((a, b) => dayAt(a.day) - dayAt(b.day));
  const jobRows = jobs.length ? [el("div", { class: "bgrp", text: "Weekly jobs · " + jobs.filter(j => j.done).length + " of " + jobs.length }), ...jobs.map(j => { const x = j.done, late = !x && D > dayAt(j.day);
    return el("button", { class: "bjob" + (x ? " done" : late ? " late" : ""), "aria-pressed": String(!!x), onclick: () => bJob(j, sel) }, el("i", { text: x ? "✓" : "" }), el("span", {}, el("b", { text: j.text }),
      el("small", { text: x ? [x.by || "Done", BDAYS[dayAt(x.day)][1].slice(0, 3) + " " + bTime(x.at)].join(" · ") + (x.wait ? " · on its way" : "") : late ? "from " + BDAYS[dayAt(j.day)][1] : j.every === 2 ? "every 2 weeks" : "weekly job" }), x && x.note ? el("small", { text: "“" + x.note + "”" }) : null)); })] : [];
  // (9 Dec) Notes, as on the portal since 4 Dec: medication reminders at the top, the day's own notes, then the ones for All week
  const notesBox = el("div", { class: "bcard" }, el("div", { class: "h" }, "Notes", el("small", { text: notes.length + w.pinned.length ? String(notes.length + w.pinned.length) : "" })),
    ...meds.map(m => el("div", { class: "bnt warn" }, el("div", { class: "tx", text: "⚕ " + m.full }))),
    ...jobRows,
    ...(notes.length ? notes.map(noteRow) : meds.length || w.pinned.length || jobRows.length ? [] : [el("div", { class: "none", text: "No notes for " + dayName + "." })]),
    ...(w.pinned.length ? [el("div", { class: "bgrp", text: "All week" }), ...w.pinned.map(pinRow)] : []));
  return [strip, checks, notesBox, seg,
    ...(bAtOpen ? atPanel() : [card("Daily messages", msgs, n => bMsgRow(n, sel), "No messages yet for " + dayName + ".")])];
}
function bMsgRow(n, sel) {
  if (bHidden(n)) return bCover("bmsg", n);
  const me = store.get("educator", ""), mine = !!me && n.likes.includes(me);
  const like = n.wait ? null : el("button", { class: mine ? "mine" : "", "aria-pressed": String(mine), "aria-label": "Thumbs up" + (n.likes.length ? ": " + n.likes.join(", ") : ""), text: "👍" + (n.likes.length ? " " + n.likes.length : ""), onclick: () => bLike(n, sel) });
  const reply = n.wait ? null : el("button", { text: "Reply", onclick: () => bstart({ week: sel.week, day: sel.day, reply: { id: n.id, by: n.by, text: n.text } }) });
  return el("div", { class: "bmsg" + (n.important ? " imp" : "") + (n.wait ? " wait" : "") }, ...bTags(n), bText(n.text), n.link ? [" ", bLink(n.link)] : null,
    ...n.replies.map(r => el("div", { class: "brp" + (r.to ? " d1" : "") }, bText(r.text), el("div", { class: "bm" }, bDot(r.by), el("b", { text: r.by }), bTime(r.at), r.wait ? bWait(r.wait) : null), atFoot(r))),
    el("div", { class: "bm" }, bDot(n.by), el("b", { text: n.by }), bTime(n.at), n.phone ? el("span", { title: "Sent from the phone", text: "📱" }) : null, n.wait ? bWait(n.wait) : null, el("span", { class: "acts" }, like, reply)), atFoot(n));
}
// who's tapping (the name this phone writes under; asked once)
function bWho(go) {
  const me = store.get("educator", ""); if (me) { go(me); return; }
  const staff = bPick(), pickName = n => { store.set("educator", n); bg.remove(); go(n); };
  const input = staff.length ? null : el("input", { type: "text", placeholder: "Your name", "aria-label": "Your name" });
  const bg = sheet("Who are you?", "So the team knows whose thumbs up it is. The phone remembers.", staff.length ? el("div", { class: "tiles" }, ...staff.map(n => el("button", { class: "t nb", text: n, onclick: () => pickName(n) })))
    : el("div", { class: "fld" }, input, el("button", { class: "btn dark", style: "margin-top:8px", text: "OK", onclick: () => { if (input.value.trim()) pickName(input.value.trim()); } })));
}
function bLike(n, sel) {
  bWho(me => {
    const x = { id: "bl" + bhash(n.id + "|" + me), kind: "like", week: sel.week, day: sel.day, note: n.id, by: me, on: !n.likes.includes(me) };
    store.set("bpending", store.get("bpending", []).filter(o => o.id !== x.id).concat(x)); draw();
    sendBoard().then(() => { if (view.name === "board") draw(); });
  });
}
// ticking a daily check (13 Nov): who did it (the phone's name picked already), then it's sent as { id bl…, kind: "check" }.
// One file per day and check, so the last tap wins. A ticked one asks before it's unticked
function bCheck(r, sel, on, who) {
  if (on) { ask("Untick " + r + "?", (who ? "Ticked by " + who + ". " : "") + "It's unticked on the board too.", "Untick", () => bTick(r, sel, false, "")); return; }
  const staff = bPick(); let me = staff.includes(store.get("educator", "")) ? store.get("educator", "") : "";
  const tiles = el("div", { class: "tiles" }, ...staff.map(n => el("button", { class: "t nb" + (n === me ? " on" : ""), text: n, onclick: e => { me = n; tiles.querySelectorAll(".t").forEach(t => t.classList.toggle("on", t === e.currentTarget)); } })));
  const bg = sheet("Tick " + r + "?", bDayName(S.board.weeks[sel.week], sel.day) + " · who did it?", staff.length ? tiles : null,
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn", text: "Cancel", onclick: () => bg.remove() }),
      el("button", { class: "btn dark", text: "✓ Tick it", onclick: () => { if (staff.length && !me) { say("Tap your name first."); return; } bg.remove(); if (me) store.set("educator", me); bTick(r, sel, true, me); } })));
}
function bTick(r, sel, on, by) {
  const x = { id: "bl" + bhash("check|" + sel.week + "|" + sel.day + "|" + r), kind: "check", week: sel.week, day: sel.day, name: r, by, on, at: new Date().toISOString() };
  store.set("bpending", store.get("bpending", []).filter(o => o.id !== x.id).concat(x)); draw(); say(r + (on ? " ticked ✓" : " unticked"));
  sendBoard().then(() => { if (view.name === "board") draw(); });
}
// (22 Dec) ticking a weekly job: who did it, and a short note if there's one (eg: ordered, coming Friday)
function bJob(j, sel) {
  const send = (on, by, note) => { const x = { id: "bl" + bhash("job|" + sel.week + "|" + j.id), kind: "job", week: sel.week, day: sel.day, job: j.id, by, on, note, at: new Date().toISOString() };
    store.set("bpending", store.get("bpending", []).filter(o => o.id !== x.id).concat(x)); draw(); say(on ? "Done ✓" : "Unticked");
    sendBoard().then(() => { if (view.name === "board") draw(); }); };
  if (j.done) { ask("Untick this job?", "“" + j.text + "”" + (j.done.by ? " was ticked by " + j.done.by : "") + ". It's unticked on the board too.", "Untick", () => send(false, "", "")); return; }
  const staff = bPick(); let me = staff.includes(store.get("educator", "")) ? store.get("educator", "") : "";
  const tiles = el("div", { class: "tiles" }, ...staff.map(n => el("button", { class: "t nb" + (n === me ? " on" : ""), text: n, onclick: e => { me = n; tiles.querySelectorAll(".t").forEach(t => t.classList.toggle("on", t === e.currentTarget)); } })));
  const note = el("input", { type: "text", maxlength: "200", placeholder: "eg: ordered, coming Friday", "aria-label": "A short note (optional)" });
  const bg = sheet(j.text, "Who did it?", staff.length ? tiles : null, el("div", { class: "fld", style: "margin-top:10px" }, el("div", { class: "sec", text: "A short note (optional)" }), note),
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn", text: "Cancel", onclick: () => bg.remove() }),
      el("button", { class: "btn dark", text: "✓ Done", onclick: () => { if (staff.length && !me) { say("Tap your name first."); return; } bg.remove(); if (me) store.set("educator", me); send(true, me, note.value.trim()); } })));
}
function bstart(o) { startNew(() => bstartNow(o), "bwrite"); }
function bstartNow(o) { view = { name: "bwrite", f: Object.assign({ by: store.get("educator", ""), text: "", note: false, task: false, imp: false, sens: false, tag: "", link: "", reply: null }, o) }; draw(); }
function bwrite() {
  const f = view.f; if (!S.board.weeks[f.week] && !f.reply) { const s = bSel(); if (s) { f.week = s.week; f.day = s.day; } }   // (half written in a week that's gone by: it goes on today instead)
  const w = S.board.weeks[f.week], staff = bPick(); if (staff.length && f.by && !staff.includes(f.by)) f.by = "";
  const tile = (on, label, onclick, cls, dis) => el("button", { class: "t nb" + (on ? " on" : "") + (cls ? " " + cls : ""), "aria-pressed": String(!!on), disabled: dis || null, text: label, onclick });
  const nameIn = staff.length ? null : el("input", { type: "text", placeholder: "Your name", "aria-label": "Your name", oninput: () => { f.by = nameIn.value; } });
  if (nameIn) nameIn.value = f.by;
  const ta = el("textarea", { class: "bigbox", rows: "4", placeholder: f.reply ? "Your reply…" : "Write the message…", "aria-label": f.reply ? "Reply" : "Message", oninput: () => { f.text = ta.value; } }); ta.value = f.text;
  const link = el("input", { type: "url", placeholder: "https://… (optional)", "aria-label": "Link", oninput: () => { f.link = link.value; } }); link.value = f.link;
  const more = el("details", f.tag || f.link ? { open: true } : {}, el("summary", { text: "More: a tag or a link ▾" }),
    el("div", { class: "tiles" }, ...bTagShown().map(({ id: k, label }) => tile(f.tag === k, label, () => { f.tag = f.tag === k ? "" : k; draw(); }))), el("div", { class: "fld", style: "margin-top:8px" }, link));
  const toBoard = () => { view = { name: "board" }; draw(); }, bcancel = () => drop(toBoard);
  app.append(bar(f.reply ? "Reply to " + (f.reply.by || "a message") : "New message", () => away(toBoard), [el("span", { text: "Communication" + (w ? " · " + bDayName(w, f.day) : "") })]),
    el("div", { class: "body vform bform", style: "--vc:" + KINDCOL.bwrite },
      f.reply ? el("div", { class: "bquote" }, bText(f.reply.text.length > 220 ? f.reply.text.slice(0, 220) + "…" : f.reply.text)) : null,
      el("div", { class: "sec", text: "Who's writing" }), nameIn || el("div", { class: "tiles" }, ...staff.map(n => tile(f.by === n, n, () => { f.by = n; draw(); }))),
      f.reply ? null : [el("div", { class: "sec", text: "Which day" }), el("div", { class: "tiles five" }, ...BDAYS.map(([k, name]) => { const d = w.days[k];
        return tile(f.day === k, (d.holiday ? (d.closed ? "🔒 " : "🎉 ") : "") + name.slice(0, 3) + " " + +d.date.slice(8), () => { f.day = k; draw(); }); }))],
      el("div", { class: "sec", text: f.reply ? "Your reply" : "Message" }), ta, tip(),
      // (18 Nov) tap a name to add "@Name": it shows in their @Messages
      atTeam().length ? [el("div", { class: "sec", text: "Tap to add someone" }), el("div", { class: "atchips" }, ...[...atTeam().filter(n => n !== f.by), bRoomAt(), "Everyone"].map(n => el("button", { class: "atchip" + ([...(f.text || "").matchAll(atRe())].some(m => m[2].toLowerCase() === n.toLowerCase()) ? " on" : ""), text: "@" + n,
        onclick: () => { const v = f.text || "", at = ta.selectionStart == null ? v.length : ta.selectionStart, add = (at && !/\s$/.test(v.slice(0, at)) ? " " : "") + "@" + n + " "; f.text = v.slice(0, at) + add + v.slice(at); draw(); } }))),
        el("div", { class: "tip", text: "They'll see it in their @Messages, on the portal and on their phone." })] : null,
      f.reply ? null : [el("div", { class: "sec", text: "Mark it" }), el("div", { class: "tiles four" },
        tile(f.note, "Note", () => { f.note = !f.note; if (!f.note) f.task = false; draw(); }), tile(f.task, "Task", () => { f.task = !f.task; if (f.task) f.note = true; draw(); }),
        tile(f.imp, "! Important", () => { f.imp = !f.imp; draw(); }, "imp"), tile(f.sens, "🔒 Sensitive", () => { f.sens = !f.sens; draw(); })),
        el("div", { class: "tip", text: f.task ? "A Daily note with a tick box." : f.note ? "A Daily note: kept at the top of the day." : f.sens ? "Hidden until someone taps it." : "Note and Task go in the Daily notes; otherwise it's a Daily message." }), more]),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: bcancel }), el("button", { class: "btn dark", text: f.saving ? "Saving…" : f.reply ? "Send reply" : "Post", disabled: !!f.saving, onclick: () => bsave(f) })));
}
async function bsave(f) {
  if (saving) return;
  const text = (f.text || "").trim(), by = (f.by || "").trim(), link = (f.link || "").trim(), w = S.board.weeks[f.week];
  if (!by) { say(S.settings.staff && S.settings.staff.length ? "Tap your name first." : "Add your name first."); return; }
  if (!text) { say(f.reply ? "Write your reply first." : "Write your message first."); return; }
  if (!f.reply && link && !/^https?:\/\/\S+$/i.test(link)) { say("That link doesn't look like a web address (it starts with https://)."); return; }
  saving = true; f.saving = true; draw();
  try {
    store.set("educator", by);
    const at = new Date(), id = f.oid = f.oid || vuid(f.reply ? "br" : "bn"), short = text.replace(/\s+/g, " ").slice(0, 60);
    const x = f.reply ? { id, kind: "reply", week: f.week, day: f.day, note: f.reply.id, toBy: f.reply.by || "", item: { _id: id, by, text, at: at.toISOString() } }
      : { id, kind: "note", week: f.week, day: f.day, item: Object.assign({ _id: id, by, text, at: at.toISOString(), important: f.imp, pinned: f.note || f.task, task: f.task, sensitive: f.sens }, f.tag ? { tag: f.tag } : {}, link ? { link } : {}) };
    store.set("bpending", store.get("bpending", []).filter(o => o.id !== id).concat(x)); dropDraft("bwrite");
    const today = store.get("today", []).filter(t => t.id !== id);
    today.push({ id, board: true, who: short, kind: f.reply ? "↩ Reply to " + (f.reply.by || "a message") : "📋 " + (f.note || f.task ? "Daily note" : "Message") + " · " + BDAYS.find(b => b[0] === f.day)[1].slice(0, 3), time: clock(at), date: now(), where: "" });
    store.set("today", today.filter(t => t.date === now()));
    const queued = !(await sendBoard());
    if (S && S.board.weeks[f.week]) bsel = { week: f.week, day: f.day };
    view = { name: "saved", title: f.reply ? "Reply saved" : "Message saved", detail: queued ? short : short + ". It's on its way to the board, and shows on the room computers next time one checks (about a minute).", queued, board: true };
    draw();
  } finally { saving = false; f.saving = false; }
}
let bsending = false;
async function sendBoard() {
  const p = store.get("bpending", []); if (!p.length) return true; if (bsending) return false;
  bsending = true;
  // (messages before replies and thumbs up, so the portal has the message a reply belongs to)
  const list = p.filter(x => x.kind === "note").concat(p.filter(x => x.kind !== "note"));
  try { const r = await call("saveBoard", list), done = new Set(r.saved || []);
    store.set("bpending", store.get("bpending", []).filter(x => !done.has(x.id)));
    list.filter(x => done.has(x.id)).forEach(x => { const w = S.board && S.board.weeks[x.week]; if (w) bApply(w, x, "inbox"); });
    return true; }
  catch (e) { return false; } finally { bsending = false; }
}
// the latest board from Google: when the tab opens, each minute while it's showing, and from ↻
let brefreshing = false, brefAt = 0;
async function boardRefresh(force) {
  if (brefreshing || (!force && Date.now() - brefAt < 30000)) return;
  brefreshing = true; brefAt = Date.now();
  try { S.board = await call("getBoard"); if (force) say("The board is up to date."); }
  catch (e) { if (force) say("Couldn't reach Google just now. Try again when there's a signal."); }
  finally { brefreshing = false; if (view.name === "board" || (view.name === "home" && newBoardMsgs() + "|" + atCount(store.get("educator", "")) !== bshown)) draw(); }
}
// the board as its own screen (13 Nov), opened from the Toolkit: the day strip, checks, notices and messages, with ↻ and
// + Write a message; what this phone posted today is at the bottom (tap one to delete it, until it's on the board)
ICONS.board = '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 3h6v3H9zM8 11h8M8 15h5"/>'; KINDCOL.board = "#7a4e8a";
// new messages and replies from others since the board was last opened on this phone (the red number on its Toolkit button)
let bshown = 0;
function newBoardMsgs() {
  const seen = Date.parse(store.get("bseen", "")), me = store.get("educator", ""); if (!seen || !S || !S.board) return 0;
  const isNew = x => x.by !== me && !x.wait && Date.parse(x.at) > seen; let n = 0;
  Object.values(S.board.weeks || {}).forEach(w => BDAYS.forEach(([k]) => ((w.days[k] || {}).notes || []).forEach(m => { if (isNew(m)) n++; (m.replies || []).forEach(r => { if (isNew(r)) n++; }); })));
  return n;
}
function board() {
  store.set("bseen", new Date().toISOString());
  if (view.fresh !== false) { bAtFor = ""; view.fresh = false; }   // (each time the board opens, @Messages starts on your own tab)
  const sel = bSel(), day = sel ? S.board.weeks[sel.week].days[sel.day] : null;
  const bp = new Set(store.get("bpending", []).map(x => x.id)), mine = store.get("today", []).filter(x => x.board && x.date === now());
  const posted = mine.length ? el("div", { class: "bposted" }, el("div", { class: "sec", text: "From this phone today" }), ...mine.slice().reverse().map(x => { const here = bp.has(x.id), can = here || x.where !== "pc";
    return el(can ? "button" : "div", { class: "row tp" + (can ? " tap" : ""), onclick: can ? () => bmanage(x) : null, "aria-label": can ? x.who + ": delete" : null },
      el("div", { class: "grow" }, el("b", { text: x.who }), el("span", { class: "m", text: x.kind + " · " + x.time })),
      el("span", { class: "pill " + (here ? "wait" : "ok"), text: here ? "On this phone" : x.where === "pc" ? "✓ On the board" : "✓ Saved" }), can ? el("span", { class: "ch", text: "›" }) : null); })) : null;
  app.append(bar("Communication board", homeBtn(), [el("span", { text: S.board ? "Updated " + clock(new Date(S.board.at || Date.now())) : "Not loaded yet" }),
      el("button", { class: "rf", text: "↻ Refresh", "aria-label": "Get the latest board", onclick: () => boardRefresh(true) })]),
    el("div", { class: "body" }, ...boardHome(), posted),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Home", onclick: homeBtn() }),
      day ? el("button", { class: "btn dark", text: "+ Write a message", onclick: () => bstart({ week: sel.week, day: sel.day }) }) : null));
}
// one posted today, while the PC hasn't taken it: delete it (changes are made on the board on a room computer)
function bmanage(x) {
  const bg = sheet(x.who, x.kind + " · posted " + x.time, el("div", { class: "foot", style: "position:static;padding:10px 0 0" },
    el("button", { class: "btn", text: "Keep it", onclick: () => bg.remove() }), el("button", { class: "btn dark", text: "Delete", onclick: () => { bg.remove(); deleteBoardSaved(x); } })),
    el("p", { class: "tip", text: "You can delete it here until it's on the board. To change it after that, use the board on a room computer." }));
}
function bForget(id) { Object.values((S.board || {}).weeks || {}).forEach(w => BDAYS.forEach(([k]) => { const d = w.days[k]; d.notes = d.notes.filter(n => n.id !== id); d.notes.forEach(n => { n.replies = n.replies.filter(r => r.id !== id); }); })); }
async function deleteBoardSaved(x) {
  const bp = store.get("bpending", []), here = bp.find(o => o.id === x.id);
  const gone = () => { store.set("today", store.get("today", []).filter(t => t.id !== x.id)); bForget(x.id); draw(); say("Deleted."); };
  if (here) { store.set("bpending", bp.filter(o => o !== here)); gone(); return; }   // (never left the phone)
  let r; try { r = await call("deleteBoard", x.id); } catch (err) { say("Couldn't reach Google just now. Try again when there's a signal."); return; }
  if (r === "deleted") gone(); else { markPc(x.id); draw(); say("It's already on the board, so delete it on a room computer."); }
}

/* ---------- saving: straight to the inbox, or kept on the phone until there's a signal ---------- */
function entry(f, extra) {
  const [y, t] = f.termKey.split("-");
  return Object.assign({ _id: f.editId || f.oid || uid(), source: f.source, children: f.children.slice(), date: f.date, year: y, term: +t, educator: f.educator, values: JSON.parse(JSON.stringify(f.values || {})), text: f.text || "", code: f.code || "", tag: f.tag || "" }, extra || {});
}
// each form keeps one id from its first Save, so a second tap (eg: while Google is slow to answer) can't make a second copy (21 Oct)
function saveForm(f) {
  if (saving) return;
  f.oid = f.oid || uid();
  if (f.source !== "general" && !Object.values(f.values).some(v => list(v).length) && !f.text.trim()) { say("Tick at least one thing, or add a comment."); return; }
  const e = entry(f); if (f.source !== "general") e.values = Object.fromEntries(Object.entries(e.values).filter(([, v]) => list(v).length));
  finish([e], f, f.editId ? "Changes saved" : f.children.length > 1 ? "Group observation" : "Saved for " + f.children[0], f.source === "general" ? "General · " + f.code + (f.tag ? " · " + f.tag : "") : OB_SRC[f.source].name);
}
function saveGroup(f) {
  if (saving) return;
  f.oids = f.oids || {}; f.children.forEach(k => { f.oids[k] = f.oids[k] || uid(); });
  const list2 = f.children.filter(k => { const r = f.rows[k]; return r && (Object.values(r.values).some(v => list(v).length) || r.text.trim()); })
    .map((k, i) => entry({ source: "group", children: [k], date: f.date, termKey: f.termKey, educator: f.educator, editId: i === 0 ? f.editId : null, oid: f.oids[k], values: Object.fromEntries(Object.entries(f.rows[k].values).filter(([, v]) => list(v).length)), text: f.rows[k].text }));
  if (!list2.length) { say("Fill in at least one child's card."); return; }
  finish(list2, f.editId ? f : null, f.editId ? "Changes saved" : "Group time saved", list2.length + (list2.length === 1 ? " child" : " children") + ": " + list2.map(e => e.children[0]).join(", "));
}
async function finish(entries, f, title, detail) {
  saving = true; document.querySelectorAll(".foot .btn").forEach(b => { b.disabled = true; if (b.classList.contains("dark")) b.textContent = "Saving…"; });
  try { await finishing(entries, f, title, detail); } finally { saving = false; }
}
async function finishing(entries, f, title, detail) {
  const today = store.get("today", []), at = new Date(), time = clock(at), editId = f && f.editId;
  let pend = store.get("pending", []);
  entries.forEach(e => {
    const row = { id: e._id, who: e.children.length > 1 ? "Group · " + e.children.length : e.children[0], kind: OB_SRC[e.source].icon + " " + (e.source === "general" ? "General · " + e.code : OB_SRC[e.source].name), time, date: now(), where: "" };
    const was = today.find(x => x.id === e._id), old = pend.find(p => p._id === e._id);
    if (was) Object.assign(was, row, { time: was.time, edited: was.edited || !!editId }); else today.push(row);
    // a change to one already sent replaces its file in the inbox; one still on the phone is simply swapped
    if (e._id === editId && !old) e.replace = true; else if (old && old.replace) e.replace = true;
    pend = old ? pend.map(p => p._id === e._id ? e : p) : pend.concat(e);
  });
  store.set("today", today.filter(x => x.date === now()));     // (only today's list is kept)
  store.set("pending", pend); dropDraft();
  const queued = !(await sendPending());
  const one = f && !editId && f.children.length === 1 && f.source !== "group";
  view = { name: "saved", title, detail: queued ? detail : detail + ". It's on its way to the PC portal.", queued,
    again: one ? { source: f.source, children: f.children.slice(), date: f.date, educator: f.educator } : null,
    next: f && !editId && f.source !== "group" ? { source: f.source, date: f.date, educator: f.educator } : null };
  draw();
}
async function sendPending() {
  const p = store.get("pending", []); if (!p.length) return true; if (sending) return false;
  sending = true;
  try { const r = await call("saveObservations", p); const ok = new Set(r.saved), late = new Set(r.gone || []);
    store.set("pending", store.get("pending", []).filter(e => !ok.has(e._id) && !late.has(e._id)));
    p.filter(e => ok.has(e._id)).forEach(e => { S.inbox = S.inbox.filter(x => x.id !== e._id); S.inbox.push({ id: e._id, source: e.source, children: e.children, year: e.year, term: e.term, code: e.code, keys: Object.keys(e.values || {}) }); });
    // a change that arrived after the PC had already taken the observation: say so, so it can be made on the PC
    p.filter(e => late.has(e._id)).forEach(e => { markPc(e._id); say("The PC took " + e.children[0] + "'s observation before the change arrived. Make the change on the PC."); });
    return true; }
  catch (e) { return false; } finally { sending = false; }
}
async function checkWhere() {        // the PC's ticks on today's list (observations, children's voice and projects each ask their own inbox)
  const today = store.get("today", []), open = today.filter(x => x.where !== "pc"), obs = open.filter(x => !x.voice && !x.proj && !x.board).map(x => x.id), voice = open.filter(x => x.voice).map(x => x.id), proj = open.filter(x => x.proj).map(x => x.id);
  const board = open.filter(x => x.board && !store.get("bpending", []).some(b => b.id === x.id)).map(x => x.id);   // (the board, 4 Nov: not ones still on this phone)
  if (!obs.length && !voice.length && !proj.length && !board.length) return;
  try { const w = Object.assign({}, obs.length ? await call("whereAre", obs) : {}, voice.length ? await call("voiceWhere", voice) : {}, proj.length ? await call("projectWhere", proj) : {}, board.length ? await call("boardWhere", board) : {});
    today.forEach(x => { if (w[x.id] === "pc") x.where = "pc"; }); store.set("today", today); if (view.name === "home" || view.name === "board") draw(); } catch (e) {}
}

/* ---------- Checklists, Ideas and Reflections (13 Nov, mock-up "Checklists, Ideas and Reflections on the phone") ----------
   Reached from a row of three under each tab's main buttons. The phone shows the portal's checklists (this year's, made on the PC),
   ideas and weekly reflections, and each change goes into a queue ("xpending") and on to the Portal inbox, as everything else does.
   What's waiting (on the phone, or in the inbox before the PC takes it) is shown on top of the portal's copy. */
let xsending = false;
const X = () => (S && S.extras) || { checklists: { options: [], students: [], acts: [] }, ideas: [], ideaTags: [], reflections: { written: [], waiting: [] }, waiting: [] };
const xq = () => store.get("xpending", []), xAll = () => [...(X().waiting || []), ...xq()];          // (the inbox's, then the phone's own, newest last)
// (once it's gone, the screen catches up, but never while someone's writing something else)
function xAdd(kind, item) { store.set("xpending", xq().concat({ kind, item })); sendExtras().then(ok => { if (!S) return; if (!slotOf(view.name)) draw(); if (!ok && !xsending) say((lastFail === "net" ? "No signal just now." : "Google didn't answer.") + " It's safe on this phone and sends by itself."); }); }
async function sendExtras() {
  const p = xq(); if (!p.length) return true; if (xsending) return false; xsending = true;
  try { const r = await call("saveExtra", p), ok = new Set(r.saved || []);
    const sent = p.filter(w => ok.has(w.item._id)); store.set("xpending", xq().filter(w => !ok.has(w.item._id)));
    if (S && S.extras) S.extras.waiting = (S.extras.waiting || []).concat(sent); return true; }
  catch (e) { return false; } finally { xsending = false; }
}
async function xRefresh() { try { const e = await call("getExtras"); if (S) { S.extras = e; if (["cklist", "ckopen", "refl", "sport", "fix", "sun"].includes(view.name)) draw(); } } catch (e) {} }
const xopen = (name, more) => { view = Object.assign({ name, src: name === "cklist" || name === "ckopen" ? "ck" : name.startsWith("idea") ? "idea" : name.startsWith("sp") ? "sport" : "refl" }, more || {}); draw(); xRefresh(); };
// the Toolkit (13 Nov): a bar fixed along the bottom of the home screen (layout idea 5), with a red number on the board for new messages
const newIdea = () => startNew(() => xopen("ideanew", { f: { title: "", notes: "", src: "", tags: [], pics: [] } }), "ideanew");
function moreRow() {
  const isNew = k => on(k) && !!X().sun, shown = ["board", "ck", "idea", "refl", "sport"].filter(on).length + ["fix", "sun"].filter(isNew).length;   // (the 2 from 30 Dec wait for the script's own update)
  document.body.classList.toggle("tworows", shown > 5); if (!shown) return null;
  const b = (key, label, go, n, at) => { const i = lineIcon(key); i.style.setProperty("--vc", KINDCOL[key]);
    return el("button", { class: "mr", style: "--vc:" + KINDCOL[key], onclick: go, "aria-label": label + (n ? ", " + n + " new" : "") + (at ? ", " + at + " @Messages for you" : "") }, i, el("span", { text: label }),
      n ? el("b", { class: "n", text: n > 9 ? "9+" : String(n) }) : null, at ? el("b", { class: "n at", text: at > 9 ? "9+" : String(at) }) : null); };
  const me = store.get("educator", ""), n = newBoardMsgs(), atN = atCount(me), r = myReflTurns(); bshown = n + "|" + atN;
  return el("nav", { class: "morerow tabbar" + (shown > 5 ? " two" : ""), style: shown > 5 ? "--n:" + Math.ceil(shown / 2) : null, "aria-label": "Toolkit" },
    on("board") && b("board", "Board", () => { view = { name: "board" }; draw(); boardRefresh(); }, n, atN), on("ck") && b("ck", "Checklists", () => xopen("cklist")),
    on("idea") && b("idea", "New idea", () => newIdea()), on("refl") && b("refl", "Reflections", () => xopen("refl"), r), on("sport") && sportBtn(),
    isNew("fix") && b("fix", "Fix it", () => newFix()), isNew("sun") && b("sun", "Sunscreen", () => xopen("sun", { src: "sun" })));
}
// the Sport groups button: the same size as the others, in the middle of the third row; "Today" under it on sport day
function sportBtn() {
  const i = lineIcon("sport"); i.style.setProperty("--vc", KINDCOL.sport);
  return el("button", { class: "mr" + (sportToday() ? " today" : ""), style: "--vc:" + KINDCOL.sport, onclick: () => xopen("sport"), "aria-label": "Sport groups" + (sportToday() ? ", today " + sportTime() : "") }, i, el("span", { text: sportToday() ? "Sport today" : "Sport" }));
}

/* ---------- Sport groups (13 Nov, mock-up "Sport groups on the phone") ----------
   This year's groups from the portal (first names), with who's not in today faded; tap a child to move them, and + Sport note.
   Changes go to the Portal inbox as spm (a move) and spn (a note), and show here straight away until the portal has them. */
ICONS.sport = '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'; KINDCOL.sport = "#1d6b8a";
const SP = () => X().sport || { groups: [], kids: [], notes: [] };
const sportToday = () => { const w = (SP().when || "").toLowerCase(), d = DAYNAME[dayOf(now())]; return !!d && w.includes(d.toLowerCase()); };
const sportTime = () => ((SP().when || "").match(/\d{1,2}[:.]\d{2}\s*(am|pm)?/i) || [""])[0];
// the groups with the phone's own moves on top (in time order, so the last one wins)
function spGroups() {
  const g = SP().groups.map(x => ({ name: x.name, kids: x.kids.slice() }));
  xAll().filter(w => w.kind === "spm").sort((a, b) => String(a.item.at).localeCompare(String(b.item.at))).forEach(w => {
    g.forEach(x => { x.kids = x.kids.filter(k => k !== w.item.kid); }); if (w.item.to >= 0 && g[w.item.to]) g[w.item.to].kids.push(w.item.kid); });
  return g;
}
function sport() {
  const S2 = SP(), g = spGroups(), d = now(), wd = DAYNAME[dayOf(d)], inAny = new Set(g.flatMap(x => x.kids)), out = S2.kids.filter(k => !inAny.has(k));
  const kidBtn = (k, gi) => { const away = !!wd && !onDay(k, d);
    return el("button", { class: "skid" + (away ? " away" : ""), onclick: () => spMove(k, gi, g) }, el("span", { class: "av", text: k.charAt(0) }), k, away ? el("small", { text: "away" }) : null); };
  const mine = xAll().filter(w => w.kind === "spn").map(w => ({ date: w.item.date, text: w.item.text, wait: true }));
  const notes = [...mine.reverse(), ...S2.notes].slice(0, 4);
  app.append(bar("Sport groups", homeBtn(), [el("span", { text: new Date().toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "short" }) + " · " + (S2.year || "") })]),
    el("div", { class: "body" }, S2.name || S2.when ? el("div", { class: "sphead" }, el("b", { text: [S2.name, S2.when].filter(Boolean).join(" · ") }), S2.about ? el("small", { text: S2.about }) : null) : null,
      g.length ? el("div", { class: "sgrid" }, ...g.map((x, gi) => el("div", { class: "sg g" + (gi % 3) }, el("h4", {}, el("span", { text: x.name }),
        el("span", { text: wd ? x.kids.filter(k => onDay(k, d)).length + " of " + x.kids.length : String(x.kids.length) })), el("div", { class: "kids" }, ...x.kids.map(k => kidBtn(k, gi))))))
        : el("p", { class: "empty", text: "No sport groups for this year yet. They're set up on the portal's Sport groups tab." }),
      out.length && g.length ? el("div", { class: "sout" }, el("div", { class: "sec", text: "Not in a group · " + out.length }), el("div", { class: "skids" }, ...out.map(k => kidBtn(k, -1)))) : null,
      g.length ? el("div", { class: "tip", text: (wd ? "Faded: not in today. " : "") + "Tap a child to move them to another group." }) : null,
      el("div", { class: "sec", text: "Sport Notes" }), ...(notes.length ? notes.map(n => el("div", { class: "snote" }, el("small", { text: wkShort(n.date) + (n.wait ? " · 📱 on its way" : "") }), n.text,
        spMentions(n.text).length ? el("div", { class: "men" }, ...spMentions(n.text).map(k => el("span", { text: k }))) : null)) : [el("p", { class: "empty", text: "No notes yet this year." })])),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Home", onclick: homeBtn() }), el("button", { class: "btn dark", text: "+ Sport note", onclick: () => startNew(() => { view = { name: "spnew", src: "sport", f: { date: now(), text: "" } }; draw(); }, "spnew") })));
}
const spMentions = t => SP().kids.filter(k => new RegExp("\\b" + k.replace(/\s*\(.*\)$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(t || ""));
function spMove(k, from, g) {
  const COLS = ["#1d6b8a", "#c8662e", "#6b7a1f"], go = to => { bg.remove(); if (to !== from) { xAdd("spm", { _id: vuid("spm"), year: SP().year, kid: k, to, at: new Date().toISOString() }); say(k + (to >= 0 ? " moved to " + g[to].name : " taken out of the groups") + "."); } };
  const bg = sheet("Move " + k, from >= 0 ? k + "'s in " + g[from].name + ". Where should " + k + " go?" : k + " isn't in a group yet.",
    ...g.map((x, gi) => el("button", { class: "spopt" + (gi === from ? " cur" : ""), onclick: () => go(gi) }, el("i", { style: "background:" + COLS[gi % 3] }), x.name, el("small", { text: (gi === from ? "now · " : "") + x.kids.length + " children" }))),
    el("button", { class: "spopt" + (from < 0 ? " cur" : ""), onclick: () => go(-1) }, el("i", { style: "background:#a79e8e" }), "Not in a group", from < 0 ? el("small", { text: "now" }) : null),
    el("div", { class: "foot", style: "position:static;padding:10px 0 0" }, el("button", { class: "btn", text: "Cancel", onclick: () => bg.remove() })));
}
function spnew() {
  const f = view.f, ta = bigBox(f.text, "How sport went, who needed support, any swaps…", "Note"), men = el("div", { class: "men" });
  const showMen = () => { men.replaceChildren(...spMentions(f.text).map(k => el("span", { text: k }))); };
  ta.oninput = () => { f.text = ta.value; showMen(); }; showMen();
  const back = () => { view = { name: "sport", src: "sport" }; draw(); };
  app.append(bar("New sport note", () => away(back), [el("span", { text: "Sport groups" })]), el("div", { class: "body vform", style: "--vc:" + KINDCOL.sport },
    vfield("Date", el("input", { type: "date", value: f.date, onchange: e => { f.date = e.target.value || now(); } })), vfield("Note", ta, micTip()),
    el("div", { class: "fld" }, el("span", { text: "Children it mentions" }), men, el("div", { class: "tip", text: "Found from the note's words, as on the portal." }))),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: () => drop(back) }), el("button", { class: "btn dark", text: "Save note", onclick: () => {
      if (!f.text.trim()) { say("Write the note first."); return; }
      dropDraft("spnew"); xAdd("spn", { _id: vuid("spn"), year: SP().year, date: f.date, text: f.text.trim(), by: store.get("educator", ""), at: new Date().toISOString() }); back(); say("Sport note saved ✓"); } })));
  if (!f.text) ta.focus();
}
// the reflection nudge (13 Nov): started reflections waiting for the name this phone remembers, not yet sent from here
function myReflTurns() {
  const me = store.get("educator", ""); if (!me) return 0;
  const sent = new Set(xAll().filter(w => w.kind === "wr").map(w => w.item.fill));
  return (X().reflections.waiting || []).filter(x => x.name === me && !sent.has(x.id)).length;
}

/* ---------- who's in today, and a child's snapshot (13 Nov, mock-up "Four more for the phone") ----------
   A line above each tab's buttons: how many children are booked in today (Student Permissions' days). Tap it for each of them
   with how many observations they still need this term; tap a child for their term at a glance. Read only. */
const stillFor = (k, es, t3) => SHEETS().concat(t3 && on("knowledge") ? ["knowledge"] : []).filter(src => !es.some(e => e.source === src && e.children.includes(k)));
function todayLine() {
  const d = now(), wd = dayOf(d); if (!DAYNAME[wd] || !on("today")) return null;
  const kids = kidsFor(d.slice(0, 4)).filter(k => onDay(k, d)); if (!kids.length) return null;
  return el("button", { class: "todayline", onclick: () => whoIn(false), "aria-label": "Who's in today: " + kids.length + " children" }, "👥 " + DAYNAME[wd] + " · " + kids.length + " in today", el("span", { class: "go", text: "›" }));
}
function whoIn(all) {
  const d = now(), wd = dayOf(d), every = kidsFor(d.slice(0, 4)), kids = all ? every : every.filter(k => onDay(k, d));
  const tk = termOf(d) || termKey, es = entriesFor(tk), t3 = tk.split("-")[1] === "3", need = SHEETS().length || (t3 && on("knowledge"));
  const bg = sheet(all ? "Everyone · " + every.length + " children" : DAYNAME[wd] + " · " + kids.length + (kids.length === 1 ? " child" : " children") + " in today",
    (need ? "The number is how many observations they still need this term. " : "") + "Tap a name for their snapshot.",
    el("div", { class: "tiles" }, ...kids.map(k => { const n = stillFor(k, es, t3).length;
      return el("button", { class: "t nb kidt", onclick: () => { bg.remove(); view = { name: "kid", kid: k }; draw(); xRefresh(); } }, el("span", { text: k }), need ? el("small", { text: n ? n + " to do" : "✓ all done" }) : null); })),
    el("div", { class: "daynote" }, el("button", { class: "link", text: all ? "Only today's children" : "Show everyone", onclick: () => { bg.remove(); whoIn(!all); } })));
}
const VKIND = { moment: "Moment", discussion: "Group discussion", photo: "Photo moment" };
function kid() {
  const k = view.kid, tk = termOf(now()) || termKey, [y, t] = tk.split("-"), es = entriesFor(tk), t3 = t === "3", todo = stillFor(k, es, t3);
  const days = (((S.days || {})[y] || {})[k] || []).filter(x => DAYNAME[x]);
  const gen = es.filter(e => e.source === "general" && e.children.includes(k)).length, have = outcomesOf(es)(k), miss = [1, 2, 3, 4, 5].filter(n => !have.has(n));
  const obs = el("div", { class: "snap" }, el("h4", {}, "Observations", el("small", { text: "Term " + t })),
    ...SHEETS().concat(t3 && on("knowledge") ? ["knowledge"] : []).map(src => el("div", { class: "sl" }, el("span", { text: OB_SRC[src].icon + " " + OB_SRC[src].name }),
      todo.includes(src) ? el("span", { class: "todo", text: "Still to do" }) : el("span", { class: "ok", text: "✓ Done" }))),
    el("div", { class: "snapring" }, ring(have, el("span", { text: k.charAt(0) })), el("span", {}, el("b", { text: "General: " + gen + " this term" }),
      have.size ? "Outcomes " + [...have].sort().join(", ") + (miss.length ? " · still to see " + miss.join(", ") : " · all 5!") : "No outcomes yet this term")));
  const said = ((S.voice || {})[k] || []).filter(v => termOf(v.date) === tk);
  const voice = el("div", { class: "snap" }, el("h4", {}, "Children's voice", el("small", { text: said.length + " this term" })),
    ...(said.length ? said.slice(0, 4).map(v => el("div", { class: "sq" }, "“" + v.text + "”", el("small", { text: (VKIND[v.kind] || "") + " · " + wkShort(v.date) })))
      : [el("p", { class: "empty", text: "Nothing yet this term (from the portal)." })]));
  const C = X().checklists, stu = ckKids(null).find(s => s.name === k), myActs = C.acts.filter(a => !ckNext(a));
  const cks = el("div", { class: "snap" }, el("h4", {}, "Checklists"), ...(stu && myActs.length ? myActs.map(a => { const v = ckMarks(a)[stu.id] || "", s = ckSt(v);
      return el("div", { class: "sl" }, el("span", { text: a.name }), el("span", { class: s === "done" ? "ok" : s === "none" ? "none" : "todo", text: v || "Not started" })); })
    : [el("p", { class: "empty", text: "No checklists for " + k + " this year." })]));
  app.append(bar(k, homeBtn(), [el("span", { text: "Term " + t + (days.length ? " · in " + days.map(x => DAYNAME[x].slice(0, 3)).join(", ") : "") })]),
    el("div", { class: "body" }, obs, voice, cks, el("div", { class: "tip", text: "To change anything, use that part of the app or the portal." })),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Home", onclick: homeBtn() }), tabOn("obs") ? el("button", { class: "btn dark", text: "+ Observe " + k, onclick: () => observeKid(k, t3) }) : null));
}
function observeKid(k, t3) {
  const bg = sheet("Observe " + k, "Which kind? " + k + " is picked already.", el("div", { class: "tiles" }, ...["pencil", "scissor", "group", "general"].concat(t3 ? ["knowledge"] : []).filter(on).map(src =>
    el("button", { class: "t nb", text: OB_SRC[src].icon + " " + OB_SRC[src].name, onclick: () => { bg.remove(); store.set("mode", "obs"); startNew(() => { view = { name: "pick", src, f: newForm(src, { children: [k] }) }; draw(); }); } }))));
}
const homeBtn = () => () => { view = { name: "home" }; draw(); };

// --- checklists: pick one, then the children with their status; tap a child to change it (the last tap wins)
function ckSt(v) { v = (v || "").trim().toLowerCase(); if (!v) return "none"; if (/^(complete|made|returned|sent home)$/.test(v)) return "done"; if (/progress|edited|retake|redo/.test(v)) return "prog";
  if (/refused|not sent/.test(v)) return "bad"; if (/^(absent|n\/a)$/.test(v)) return "na"; return "todo"; }
function ckMarks(a) { const m = Object.assign({}, a.marks || {});
  xAll().filter(w => w.kind === "ck" && w.item.act === a.id).sort((p, q) => String(p.item.at).localeCompare(String(q.item.at))).forEach(w => { if (w.item.value) m[w.item.stu] = w.item.value; else delete m[w.item.stu]; });
  return m; }
/* (13 Nov, Checklists ideas 1, 3 and 5) the list grouped by term: this term's open, with what's still to do first and the
   finished ones folded into one row; earlier terms fold into one row each. Inside a checklist, the children who are done fold
   into one line too, so the list gets shorter as you go */
// (19 Nov) a checklist's children: this year's, or next year's when it's set to them on the portal (a.kids, eg: 2027 photos in term 4)
const ckYear = () => X().checklists.year || String(new Date().getFullYear());
const ckNext = a => !!(a && a.kids && a.kids !== ckYear());
const ckKids = a => X().checklists.students.filter(s => (s.year || ckYear()) === ((a && a.kids) || ckYear()));
const ckFold = (text, right, go) => el("button", { class: "ckfold", onclick: go }, el("span", { text }), el("span", { text: right }));
function cklist() {
  const C = X().checklists, cur = "Term " + (termOf(now()) || "-4").split("-")[1];
  const stat = a => { const m = ckMarks(a), kids = ckKids(a), c = { done: 0, prog: 0, bad: 0, na: 0, n: kids.length, refused: [] };
    kids.forEach(s => { const k = ckSt(m[s.id]); if (k in c) c[k]++; if (k === "bad") c.refused.push(s.name); }); c.of = c.n - c.na - c.bad; return c; };
  // (17 Nov; 9 Dec as the portal since 7 Dec) Absent, Refused and N/A are left out of the "of", so a checklist can be all done
  const fin = c => c.n > 0 && c.done >= c.of;
  const card = ([a, c]) => { const n = c.n, w = k => n ? (c[k] / n * 100) + "%" : "0";
    return el("button", { class: "clc" + (fin(c) ? " fin" : ""), onclick: () => xopen("ckopen", { act: a.id }) }, el("b", {}, (fin(c) ? "✓ " : "") + a.name, ckNext(a) ? el("span", { class: "ckyr", text: a.kids + " children" }) : null),
      el("small", { text: [a.term, c.done + " of " + c.of + " done", c.na ? c.na + " absent or N/A" : ""].filter(Boolean).join(" · ") }),
      c.refused.length ? el("small", { class: "ckref", text: "Refused: " + c.refused.join(", ") }) : null,
      fin(c) ? null : el("span", { class: "clbar" }, el("i", { style: "width:" + w("done") + ";background:#3d7a3a" }), el("i", { style: "width:" + w("prog") + ";background:#d9a227" }), el("i", { style: "width:" + w("bad") + ";background:#d9543f" }))); };
  const terms = [...new Set(C.acts.map(a => a.term || ""))].sort((x, y) => x === cur ? -1 : y === cur ? 1 : y.localeCompare(x));
  const open = view.open || (view.open = {});
  const parts = terms.flatMap((t, i) => {
    const acts = C.acts.filter(a => (a.term || "") === t).map(a => [a, stat(a)]), todo = acts.filter(x => !fin(x[1])), done = acts.filter(x => fin(x[1])), name = t || "No term";
    if (i === 0) return [el("div", { class: "cksec" }, el("span", { text: name }), el("small", { text: todo.length ? todo.length + " to finish" : "all finished ✓" })), ...todo.map(card),
      ...(done.length ? (view.showFin ? [...done.map(card), ckFold("Hide the finished ones", "▴", () => { view.showFin = false; draw(); })] : [ckFold("✓ Finished · " + done.length, "Show ›", () => { view.showFin = true; draw(); })]) : [])];
    const isOpen = !!open[t];
    return [ckFold(name + " · " + [todo.length ? todo.length + " to finish" : "", done.length ? done.length + " finished" : ""].filter(Boolean).join(", "), isOpen ? "▴" : "›", () => { open[t] = !isOpen; draw(); }), ...(isOpen ? [...todo, ...done].map(card) : [])];
  });
  app.append(bar("Checklists", homeBtn(), [el("span", { text: new Date().getFullYear() + " · made on the PC" })]), el("div", { class: "body" },
    ...(C.acts.length ? parts : [el("p", { class: "empty", text: "No checklists for this year yet. They're made on the portal's Checklists tab." })])),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Home", onclick: homeBtn() })));
}
function ckopen() {
  const C = X().checklists, a = C.acts.find(o => o.id === view.act); if (!a) { view = { name: "cklist", src: "ck" }; return cklist(); }
  // (19 Nov) next year's children aren't on this year's day lists, so a checklist for them shows everyone
  const nx = ckNext(a), m = ckMarks(a), day = dayOf(now()), all = ckKids(a), today = nx || view.everyone || !DAYNAME[day] ? all : all.filter(s => onDay(s.name, now()));
  // (9 Dec, as the portal) Absent, Refused and N/A are finished too, and left out of the "of"
  const st = s => ckSt(m[s.id]), isDone = s => ["done", "na", "bad"].includes(st(s)), out = all.filter(s => st(s) === "na" || st(s) === "bad").length;
  const here = today.length ? today : all, todo = here.filter(s => !isDone(s)), doneHere = here.filter(isDone), done = all.filter(s => st(s) === "done").length;
  const tag = s => st(s) === "bad" ? " (refused)" : st(s) === "na" ? " (" + (m[s.id] || "absent").toLowerCase() + ")" : "";
  const tile = s => { const v = m[s.id] || ""; return el("button", { class: "t nb ckt st-" + ckSt(v), "data-name": s.name, onclick: () => ckPick(a, s, v) }, el("span", { text: s.name }), el("small", { text: v || "Not started" })); };
  app.append(bar(a.name, () => xopen("cklist"), [el("span", { text: [a.term, nx ? a.kids + " children" : DAYNAME[day] && !view.everyone ? DAYNAME[day] + "'s children" : "Everyone"].filter(Boolean).join(" · ") })]), el("div", { class: "body" },
    el("div", { class: "cksec" }, el("span", { text: "Still to do · " + todo.length }), el("small", { text: done + " of " + (all.length - out) + " done" })),
    todo.length ? el("div", { class: "tiles" }, ...todo.map(tile)) : el("p", { class: "empty", text: doneHere.length ? "Everyone here is done! ✓" : "Nobody here." }),
    doneHere.length ? ckFold("✓ Done · " + doneHere.length + " (" + doneHere.map(s => s.name + tag(s)).join(", ") + ")", view.showDone ? "Hide" : "Show", () => { view.showDone = !view.showDone; draw(); }) : null,
    doneHere.length && view.showDone ? el("div", { class: "tiles" }, ...doneHere.map(tile)) : null,
    el("div", { class: "ckkey" }, ...[["#3d7a3a", "Complete"], ["#d9a227", "In progress"], ["#d9543f", "Refused"], ["#a79e8e", "Absent"]].map(([c, t]) => el("span", {}, el("i", { style: "background:" + c }), t))),
    DAYNAME[day] && !nx ? el("div", { class: "daynote" }, view.everyone ? "Showing everyone · " : "Only " + DAYNAME[day] + "'s children · ", el("button", { class: "link", text: view.everyone ? "Only today's" : "Show everyone", onclick: () => { view.everyone = !view.everyone; draw(); } })) : null,
    el("div", { class: "tip", text: "Tap a child to change their status. It's saved straight away and goes to the portal within a minute or two." })),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Checklists", onclick: () => xopen("cklist") }), el("button", { class: "btn dark", text: "Done", onclick: homeBtn() })));
}function ckPick(a, s, cur) {
  const opts = [...X().checklists.options.length ? X().checklists.options : ["Complete", "In progress", "Refused", "Absent"], "Not started"];
  const COL = { done: ["#9fcb84", "#1c3a14"], prog: ["#f4d27a", "#4a3900"], bad: ["#f2b0a5", "#5a140c"], na: ["#ddd6c9", "#3f3a33"], todo: ["#e3ecf6", "#2a4a6b"], none: ["#fff", "#5c5348"] };
  const bg = sheet(s.name, a.name + (a.term ? " · " + a.term : ""), ...opts.map(o => { const v = o === "Not started" ? "" : o, k = ckSt(v);
    return el("button", { class: "ckopt" + ((cur || "") === v ? " cur" : ""), style: "--b:" + COL[k][0] + ";--t:" + COL[k][1], text: o, onclick: () => { bg.remove(); if ((cur || "") !== v) xAdd("ck", { _id: vuid("ckm"), act: a.id, stu: s.id, value: v, at: new Date().toISOString() }); } }); }));
}

// --- ideas: + New idea in the Toolkit opens the form straight away (13 Nov: the list and marking tried stay on the portal)
const TAGCOL = { Art: ["#fbe1dc", "#b4401c"], Sensory: ["#efe3f3", "#7a4f8a"], Outdoor: ["#e6efe0", "#3d7a3a"], "Room set-up": ["#f8ecd9", "#b5701e"], Literacy: ["#e3ecf6", "#3b6ea5"], Science: ["#dcefeb", "#0d6b60"] };
const tagChip = (t, on, click) => { const c = TAGCOL[t] || ["#ece6da", "#5c5348"]; return el(click ? "button" : "span", { class: "tg" + (on ? " on" : ""), style: "--b:" + c[0] + ";--t:" + c[1], text: t, onclick: click || null }); };
function ideanew() {
  const f = view.f, t = el("input", { type: "text", placeholder: "eg: Ice painting with salt", value: f.title, oninput: () => { f.title = t.value; } });
  const input = el("input", { type: "file", accept: "image/*", multiple: true, style: "display:none", onchange: async () => {
    for (const file of [...input.files].filter(x => /^image\//.test(x.type))) { try { f.pics.push({ name: "idea-" + vuid("") + ".jpg", data: await shrink(file) }); } catch (e) { say("That photo couldn't be opened."); } }
    draw(); } });
  app.append(bar("New idea", () => away(goHome), [el("span", { text: "Goes to the portal's Ideas" })]), el("div", { class: "body vform", style: "--vc:" + KINDCOL.idea },
    vfield("Title", t), vfield("Notes (optional)", vtext(f, "notes", "What it is, how to set it up…", 3), tip()), vfield("Where it's from (optional)", vtext(f, "src", "eg: Instagram, another centre, a book")),
    el("div", { class: "fld" }, el("span", { text: "Tags" }), el("span", { class: "tgs" }, ...(X().ideaTags.length ? X().ideaTags : Object.keys(TAGCOL)).map(tg => tagChip(tg, f.tags.includes(tg), () => { f.tags = f.tags.includes(tg) ? f.tags.filter(o => o !== tg) : [...f.tags, tg]; draw(); })))),
    el("div", { class: "pics" }, ...f.pics.map(p => el("span", { class: "pic" }, el("img", { src: p.data, alt: "" }), el("button", { "aria-label": "Remove this photo", text: "✕", onclick: () => { f.pics = f.pics.filter(o => o !== p); draw(); } })))),
    input, el("button", { class: "addpic", style: "--vc:" + KINDCOL.idea, text: f.pics.length ? "📷 Add more" : "📷 Add a photo or screenshot (optional)", onclick: () => input.click() })),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: () => drop(goHome) }),
      el("button", { class: "btn dark", text: f.saving ? "Saving…" : "Save idea", disabled: !!f.saving, onclick: () => saveIdea(f) })));
}
async function saveIdea(f) {
  if (saving) return; saving = true;                      // (one tap, one idea)
  try { await saveIdeaNow(f); } finally { saving = false; }
}
async function saveIdeaNow(f) {
  if (!f.title.trim()) { say("Give the idea a title."); return; }
  const images = [];
  if (f.pics.length) { f.saving = true; draw();
    for (const p of f.pics) { try { await call("uploadIdeaPhoto", p.name, p.data.split(",")[1]); images.push(p.name); } catch (e) { f.saving = false; f.failed = photosFailed(); saving = false; draw(); return; } }
    f.saving = false; }
  dropDraft("ideanew"); xAdd("idea", { _id: f.oid = f.oid || vuid("ix"), date: now(), by: store.get("educator", ""), title: f.title.trim(), notes: f.notes.trim(), src: f.src.trim(), tags: f.tags.slice(), images });
  view = { name: "home" }; draw(); say("Idea saved. It's on its way to the portal's Ideas.");
}

// --- reflections: whose turn, the last few, and writing one (it fills in the started one, or makes this week's)
const monday = d => { const x = new Date(d + "T00:00"); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
const wkShort = d => d ? new Date(d + "T00:00").toLocaleDateString("en-AU", { day: "numeric", month: "short" }) : "";
function refl() {
  const R = X().reflections, mine = xAll().filter(w => w.kind === "wr"), sentFor = id => mine.some(w => w.item.fill === id);
  const waiting = R.waiting.filter(x => !sentFor(x.id)), thisMon = monday(now());
  const turn = waiting.length ? waiting.map(x => el("div", { class: "turn" }, el("b", { text: x.name === store.get("educator", "") ? "Your turn, " + x.name + " · week of " + wkShort(x.week) : "Week of " + wkShort(x.week) + ": " + x.name + "'s turn" }),
      el("button", { class: "btn dark", text: "✎ Write it", onclick: () => writeRefl({ fill: x.id, name: x.name, week: x.week, text: "" }) })))
    : [el("div", { class: "turn" }, el("b", { text: "Nobody's started this week's yet" }), el("small", { text: "Write this week's below, or start it on the portal." }))];
  app.append(bar("Reflections", homeBtn(), [el("span", { text: "Weekly reflections" })]), el("div", { class: "body" }, ...turn,
    mine.length ? el("div", { class: "sec", text: "Sent from this phone" }) : null, ...mine.map(w => el("div", { class: "wrc" }, el("b", { text: w.item.name + " · week of " + wkShort(w.item.week) + " · 📱 on its way" }), el("p", { text: w.item.text }))),
    el("div", { class: "sec", text: "Recent" }), ...(R.written.length ? R.written.map(x => el("div", { class: "wrc" }, el("b", { text: x.name + " · " + wkShort(x.week || x.wrote) }), el("p", { text: x.text }))) : [el("p", { class: "empty", text: "None yet." })])),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Home", onclick: homeBtn() }),
      el("button", { class: "btn dark", text: "Write this week's", onclick: () => writeRefl({ fill: "", name: store.get("educator", ""), week: thisMon, text: "" }) })));
}
const writeRefl = f => startNew(() => { view = { name: "rwrite", src: "refl", f }; draw(); }, "rwrite");
function rwrite() {
  const toRefl = () => { view = { name: "refl", src: "refl" }; draw(); };
  const f = view.f, ta = bigBox(f.text, "What happened this week, what the children were interested in, what we'll try next…", "Reflection"); ta.style.minHeight = "240px";
  ta.oninput = () => { f.text = ta.value; };
  const who = f.fill ? el("div", { class: "m", text: f.name + " · week of " + wkShort(f.week) })
    : el("div", { class: "two" }, el("label", { class: "fld" }, el("span", { text: "Your name" }), el("select", { onchange: e => { f.name = e.target.value; store.set("educator", f.name); } }, el("option", { value: "", text: "Choose…" }),
        ...S.settings.staff.map(n => el("option", { value: n, text: n, selected: n === f.name })))),
      el("label", { class: "fld" }, el("span", { text: "Week of" }), el("input", { type: "date", value: f.week, onchange: e => { f.week = monday(e.target.value || now()); } })));
  app.append(bar("This week's reflection", () => away(toRefl), [el("span", { text: "Weekly reflections" })]), el("div", { class: "body vform", style: "--vc:" + KINDCOL.refl },
    who, vfield("Reflection", ta, micTip()), el("div", { class: "tip", text: "It's saved to the portal's Weekly reflections under your name and the week. Tidy it there if you need to." })),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: () => drop(toRefl) }), el("button", { class: "btn dark", text: "Save reflection", onclick: () => {
      if (!f.text.trim()) { say("Write the reflection first."); return; } if (!f.name) { say("Choose your name."); return; }
      dropDraft("rwrite"); xAdd("wr", { _id: vuid("wr"), fill: f.fill || "", name: f.name, week: f.week, text: f.text.trim(), wrote: now() }); view = { name: "refl", src: "refl" }; draw(); say("Saved. It's on its way to the portal's Weekly reflections."); } })));
  if (!f.text) ta.focus();
}

/* ---------- Fix it (30 Dec, mock-up "Fix it and Sunscreen", layout A) ----------
   A maintenance report, with a photo if there is one. It goes to the Portal inbox like everything else, with the photo inside, so it can
   be written with no signal. A room computer then puts it on the centre's list and takes the file away: that's when it says ✓ here.
   The last 10 sent from this phone are kept on it (fixlog). The phone never sees the rest of the centre's list. */
ICONS.fix = ICONS.fixnew = '<path d="M14.6 6.4a4.2 4.2 0 0 1 5.2-1l-2.7 2.7.4 2 2 .4 1.6-1.6a4.2 4.2 0 0 1-5.7 4.4L8.3 20.4a2.05 2.05 0 0 1-2.9-2.9l7.1-7.1a4.2 4.2 0 0 1 2.1-4z"/>'; KINDCOL.fix = KINDCOL.fixnew = "#5a6472";
ICONS.sun = '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>'; KINDCOL.sun = "#b9770e";
const RISKS = [["Low", "#3d7a3a", "#e6efe0"], ["Medium", "#96560c", "#fdf0db"], ["High", "#b4401c", "#fbe1dc"]];
const newFix = () => startNew(() => { view = { name: "fixnew", src: "fix", f: { text: "", place: S.room.name, risk: "Low", who: store.get("educator", ""), pics: [] } }; draw(); }, "fixnew");
// a photo made small enough to travel inside the report (the portal takes up to 200 KB), or a tiny one for the list on this phone
async function smaller(data, tries, most) {
  const i = new Image(); i.src = data; await i.decode(); let u = "";
  for (const [max, q] of tries) { const k = Math.min(1, max / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); u = c.toDataURL("image/jpeg", q); if (u.length < most) return u; }
  throw new Error("too big");
}
function fixnew() {
  const f = view.f, log = store.get("fixlog", []), pic = f.pics[0], pick = () => input.click();
  const input = el("input", { type: "file", accept: "image/*", style: "display:none", onchange: async () => { const file = input.files[0]; if (!file) return;
    try { f.pics = [{ name: "fix-" + vuid("") + ".jpg", data: await smaller(await shrink(file), [[1300, .7], [1100, .65], [900, .6], [700, .55], [500, .5]], 170000) }]; } catch (e) { say("That photo couldn't be opened."); } draw(); } });
  const seg = el("div", { class: "seg3", role: "group", "aria-label": "How risky is it?" }, ...RISKS.map(([t, c, b]) => el("button", { type: "button", class: f.risk === t ? "on" : "", style: "--c:" + c + ";--b:" + b, "aria-pressed": String(f.risk === t), text: t, onclick: () => { f.risk = t; draw(); } })));
  const staff = S.settings.staff.length ? el("div", { class: "tiles" }, ...S.settings.staff.map(n => el("button", { type: "button", class: "t nb" + (f.who === n ? " on" : ""), text: n, onclick: () => { f.who = n; store.set("educator", n); draw(); } }))) : vtext(f, "who", "Your name");
  app.append(bar("Something to fix", () => away(goHome), [el("span", { text: "Goes on the centre's maintenance list" })]), el("div", { class: "body vform", style: "--vc:" + KINDCOL.fix }, input,
    pic ? el("div", { class: "fixpic" }, el("img", { src: pic.data, alt: "The photo you took" }), el("span", {}, el("button", { type: "button", text: "Change", onclick: pick }), el("button", { type: "button", text: "✕", "aria-label": "Remove this photo", onclick: () => { f.pics = []; draw(); } })))
      : el("button", { type: "button", class: "addpic", style: "--vc:" + KINDCOL.fix, text: "📷 Add a photo (optional)", onclick: pick }),
    vfield("What needs fixing?", vtext(f, "text", "eg: The side gate won't close", 2)), vfield("Where is it?", vtext(f, "place", "eg: Senior yard")),
    el("div", { class: "fld" }, el("span", { text: "How risky is it?" }), seg), el("div", { class: "fld" }, el("span", { text: "Who's reporting it?" }), staff),
    log.length ? el("button", { type: "button", class: "link", text: "See what's been sent from this phone (" + log.length + ")", onclick: () => away(() => xopen("fix", { src: "fix" })) }) : null),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "Cancel", onclick: () => drop(goHome) }), el("button", { class: "btn dark", text: f.saving ? "Sending…" : "Send report", disabled: !!f.saving, onclick: () => sendFix(f) })));
}
async function sendFix(f) {
  if (saving) return; const what = f.text.trim().replace(/\s+/g, " ");
  if (!what) { say("Write what needs fixing."); return; } if (!(f.who || "").trim()) { say("Choose who's reporting it."); return; }
  saving = true;                                          // (one tap, one report)
  try {
    const id = vuid("ixf"), pic = f.pics[0], at = new Date(), it = { _id: id, date: now(), who: f.who.trim(), what: what.slice(0, 400), place: f.place.trim() || S.room.name, risk: f.risk, at: at.toISOString() };
    let thumb = ""; if (pic) try { thumb = await smaller(pic.data, [[150, .6]], 40000); } catch (e) {}
    store.set("fixlog", [Object.assign({}, it, { thumb, time: clock(at) }), ...store.get("fixlog", [])].slice(0, 10));
    dropDraft("fixnew"); xAdd("fix", Object.assign({}, it, { pic: pic ? pic.data.split(",")[1] : "" }));
  } finally { saving = false; }
  view = { name: "fix", src: "fix" }; draw(); say("Report saved. It's on its way.");
}
function fix() {
  const wait = new Set(xAll().filter(w => w.kind === "fix").map(w => w.item._id)), here = new Set(xq().map(w => w.item._id)), log = store.get("fixlog", []);
  app.append(bar("Something to fix", homeBtn(), [el("span", { text: "Sent from this phone" })]), el("div", { class: "body" },
    log.length ? el("div", { class: "rowsl" }, ...log.map(x => el("div", { class: "rowc" }, x.thumb ? el("img", { class: "th", src: x.thumb, alt: "" }) : null, el("div", {}, el("b", { text: x.what }), el("small", { text: [x.place, x.risk, x.who + ", " + (x.date === now() ? "today " + x.time : wkShort(x.date))].join(" · ") }),
      el("span", { class: "st " + (wait.has(x._id) ? "go" : "ok"), text: here.has(x._id) ? "📱 Still on this phone" : wait.has(x._id) ? "Waiting for the room's computer" : "✓ On the maintenance list" }))))) : el("p", { class: "empty", text: "Nothing sent from this phone yet." }),
    el("div", { class: "tip", text: "A room computer adds each one to the list when the portal's open. The whole list, and what's been fixed, is on the portal's Requests tab. If something's dangerous right now, tell management straight away." })),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Home", onclick: homeBtn() }), el("button", { class: "btn dark", text: "+ Report", onclick: () => newFix() })));
}

/* ---------- Sunscreen (30 Dec) ----------
   Who brings their own, with today's children first. A tap changes the label (own, running low, family told) here and on the portal's
   chart. suntaps keeps this phone's own taps for 3 minutes, so a label doesn't flick back while Google Drive catches up. */
const SUNST = { "": ["Own sunscreen", "ok", "low"], low: ["Running low", "low", "told"], told: ["Family told ✓", "told", ""] };
function sunList() {
  const G = X().sun || { items: [] }, L = G.items.map(i => Object.assign({}, i)), late = new Date(Date.now() - 18e4).toISOString();
  store.get("suntaps", []).filter(t => t.at > late).concat(xAll().filter(w => w.kind === "sun").map(w => w.item)).sort((a, b) => String(a.at).localeCompare(String(b.at))).forEach(t => { const i = L.find(o => o.id === t.kid); if (i) i.status = SUNST[t.status] ? t.status : ""; });
  return L.sort((a, b) => a.name.localeCompare(b.name));
}
function sun() {
  const L = sunList(), d = now(), wd = DAYNAME[dayOf(d)], here = wd ? L.filter(i => onDay(i.name, d)) : L, out = L.filter(i => !here.includes(i));
  const row = (i, away) => { const [word, c, next] = SUNST[i.status] || SUNST[""]; return el("div", { class: "rowc" + (away ? " away" : "") }, el("span", { class: "av2", text: i.name.charAt(0) }), el("div", {}, el("b", { text: i.name }), i.note ? el("small", { text: i.note }) : null),
    el("button", { type: "button", class: "sunst " + c, "aria-label": i.name + "'s sunscreen: " + word.replace(" ✓", "") + ". Tap to change", text: word, onclick: () => { const t = { _id: vuid("ixs"), kid: i.id, year: (X().sun || {}).year, status: next, at: new Date().toISOString() };
      store.set("suntaps", store.get("suntaps", []).slice(-20).concat(t)); xAdd("sun", t); draw(); } })); };
  app.append(bar("Sunscreen", homeBtn(), [el("span", { text: new Date().toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "short" }) + " · " + ((X().sun || {}).year || "") })]), el("div", { class: "body" },
    L.length ? [el("div", { class: "sec", text: "Bring their own" + (wd ? " · " + here.length + " in today" : "") }), here.length ? el("div", { class: "rowsl" }, ...here.map(i => row(i))) : null,
      out.length ? el("div", { class: "sec", text: "Not in today" }) : null, out.length ? el("div", { class: "rowsl" }, ...out.map(i => row(i, true))) : null] : el("p", { class: "empty", text: "Nobody's on this year's chart yet. Children are added on the portal's Sunscreen tab." }),
    el("div", { class: "sunnote", text: "☀️ Everyone else uses the centre's sunscreen." }), L.length ? el("div", { class: "tip", text: "Tap a child's label when theirs is running low, and again once you've told the family." }) : null),
    el("div", { class: "foot" }, el("button", { class: "btn", text: "‹ Home", onclick: homeBtn() })));
}
/* ---------- start ---------- */
// "Saved on this phone today", rebuilt from what Google has each time the app opens (iOS can clear the phone's own memory),
// keeping anything still waiting on the phone (22 Oct)
const idAt = id => parseInt(String(id).slice(2, 10), 36) || 0;
function rebuildToday() {
  const t = store.get("today", []).filter(x => x.date === now());
  (S.recent || []).filter(r => r.at && iso(new Date(r.at)) === now()).forEach(r => {
    const was = t.find(x => x.id === r.id); if (was) { if (r.where === "pc") was.where = "pc"; return; }
    if (r.proj) { const k = PK[r.pkind]; t.push({ id: r.id, proj: true, who: r.title || "Project book", kind: k ? k[0] + " " + k[1] : "📖 New project", time: clock(new Date(r.at)), date: now(), where: r.where === "pc" ? "pc" : "" }); return; }   // (the Project book, 3 Nov)
    if (r.board) { t.push({ id: r.id, board: true, who: r.text || "Message", kind: r.bkind === "reply" ? "↩ Reply to " + (r.to || "a message") : "📋 Message", time: clock(new Date(r.at)), date: now(), where: r.where === "pc" ? "pc" : "" }); return; }   // (the board, 4 Nov)
    const v = r.voice ? Object.values(VC).find(c => c.kind === r.vkind) : null; if (r.voice && !v) return; if (!r.voice && !OB_SRC[r.source]) return;
    t.push(r.voice ? { id: r.id, voice: true, vkind: r.vkind, who: voiceWho(r.vkind, r), kind: v.icon + " " + v.name, time: clock(new Date(r.at)), date: now(), where: r.where === "pc" ? "pc" : "" }
      : { id: r.id, who: r.children.length > 1 ? "Group · " + r.children.length : r.children[0], kind: OB_SRC[r.source].icon + " " + (r.source === "general" ? "General · " + r.code : OB_SRC[r.source].name),
        time: clock(new Date(r.at)), date: now(), where: r.where === "pc" ? "pc" : "" });
  });
  store.set("today", t.sort((a, b) => idAt(a.id) - idAt(b.id)));
}
// a screen of its own before there's a room to show: the painting, with one cream card on it
function plain(...kids) { document.querySelectorAll(".sheet-bg").forEach(x => x.remove()); app.replaceChildren(el("div", { class: "savedart" }, el("div", { class: "card gate" }, ...kids))); window.scrollTo(0, 0); }
// the passcode: the first time on a phone, and again if the room's passcode is changed
function gate(why) {
  const box = el("input", { type: "password", placeholder: "Your room's passcode", autocomplete: "current-password", autocapitalize: "none", autocorrect: "off", spellcheck: "false", "aria-label": "Passcode" }), bad = el("div", { class: "gatebad", role: "alert", hidden: !why, text: why || "" });
  const go = el("button", { class: "btn dark", type: "submit", text: "Open the app" }), show = el("button", { class: "link", type: "button", text: "Show it", onclick: () => { const hid = box.type === "password"; box.type = hid ? "text" : "password"; show.textContent = hid ? "Hide it" : "Show it"; } });
  const form = el("form", { onsubmit: async e => {
    e.preventDefault(); if (go.disabled) return; if (!box.value.trim()) { box.focus(); return; } go.disabled = true; go.textContent = "Opening…"; bad.hidden = true;
    try { const r = await post({ fn: "signIn", pass: box.value }, 60000); ME = { token: r.token, room: r.room }; roomKey = r.room.key; phone.set("signin", ME); load(); }
    catch (x) { go.disabled = false; go.textContent = "Open the app"; bad.textContent = x.code === "pass" || x.code === "tries" ? x.message : x.code === "net" ? "No signal just now. Try again in a moment." : "Google didn't answer. Try again in a moment."; bad.hidden = false; }
  } }, el("label", { class: "fld" }, el("span", { text: "Passcode" }), box), show, bad, go);
  plain(el("b", { class: "gateh", text: "Welcome!" }), el("p", { class: "m", text: "Type your room's passcode to open the app. You only do this once on each phone." }), form);
}
// the script no longer knows this phone: its room's passcode was changed. What's written stays here, for when it's signed in again
function signedOut() {
  keepDraft(); ME = null; S = null; phone.set("signin", null); view = { name: "home" }; gate("This room's passcode has changed. Type the new one. Anything you've written is still on this phone.");
}
function changeRoom() {
  const n = ["pending", "vpending", "ppending", "bpending", "xpending"].reduce((t, k) => t + store.get(k, []).length, 0) + allDrafts().length;
  ask("Leave " + S.room.name + "?", "You'll need a room's passcode to open the app again." + (n ? " " + n + (n === 1 ? " thing is" : " things are") + " still on this phone for " + S.room.name + ". They stay here, and send when someone opens " + S.room.name + " again." : ""), "Change room", () => { ME = null; S = null; phone.set("signin", null); view = { name: "home" }; gate(); }, "Stay here");
}
let loadedAt = 0, running = false;
async function load() {
  plain(el("p", { class: "m", role: "status", style: "margin:0;text-align:center", text: "Loading the room…" }));
  const me = ME; let d;
  try { d = await call("getSetup"); }
  catch (e) { if (e.code === "pass") return;
    plain(el("b", { class: "gateh", text: e.code === "net" ? "No signal just now" : "Couldn't open the room" }), el("p", { class: "m", text: e.code === "net" ? "Anything you've written is safe on this phone." : (e.message || "Google didn't answer.") + " Anything you've written is safe on this phone." }),
      el("button", { class: "btn dark", text: "Try again", onclick: load }), el("button", { class: "link", text: "Use another room's passcode", onclick: () => { ME = null; phone.set("signin", null); gate(); } })); return; }
  if (ME !== me) return;
  S = d; loadedAt = Date.now(); if (ME) { ME.room = { key: roomKey, name: S.room.name, leaf: S.room.leaf }; phone.set("signin", ME); }
  termKey = termOf(iso(new Date())) || Object.keys(S.settings.terms).sort().map(y => y + "-1").pop() || now().slice(0, 4) + "-1";
  rebuildToday(); pix.tidy(); view = { name: "home" };
  if (!store.get("bseen", "")) store.set("bseen", new Date().toISOString());   // (the red number counts from the first time this version opens)
  draw(); if (PREVIEW) return;
  await sendAll(); if (view.name === "home") draw(); checkWhere(); if (!running) { running = true; keepRunning(); }
}
const caughtUp = ok => { if (!S) return; if (ok && view.name === "saved" && view.queued) { view.queued = false; draw(); } else if (view.name === "home") draw(); };
function keepRunning() {
  addEventListener("online", () => { if (S) sendAll().then(caughtUp); });
  setInterval(() => { if (!S || document.hidden) return; sendAll().then(caughtUp); checkWhere();
    // (the board's latest each minute while it's open, 4 Nov; on the home screen every 5 minutes, for the red number, 13 Nov)
    if (view.name === "board" || (view.name === "home" && Date.now() - brefAt > 300000)) boardRefresh(); }, 60000);
  // (29 Dec) an app left open for a while gets the room's latest when it's picked up again, so a child who's back, or a change on the Rooms tab, shows
  document.addEventListener("visibilitychange", async () => {
    if (document.hidden || !S) return; sendAll().then(caughtUp);
    if (Date.now() - loadedAt < 1800e3 || view.name !== "home") return; loadedAt = Date.now();
    try { const d = await call("getSetup"); if (S && d.room.key === roomKey) { S = d; rebuildToday(); if (view.name === "home" && !document.querySelector(".sheet-bg")) draw(); } } catch (e) {}
  });
}
function start() {
  if (PREVIEW) { const s = el("script", { src: "preview.js" }); s.onload = load; document.head.append(s); return; }
  let inside = true; try { inside = window.top !== window.self; } catch (e) {}
  if (inside) { plain(el("p", { class: "m", text: "Open the app from its own icon." })); return; }              // (never the real app inside someone else's page)
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(CFG.script || "")) { plain(el("b", { class: "gateh", text: "Nearly there" }), el("p", { class: "m", text: "This app isn't connected to its Google script yet. The script's address goes in config.js." })); return; }
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  if (ME) load(); else gate();
}
start();
