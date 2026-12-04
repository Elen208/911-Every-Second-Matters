const IMAGE_CONFIG = {
  title: "../assets/images/title-screen.png",
  levels: [
    { card: "../assets/images/scenario1/hiding_under_bed.jpg", images: ["../assets/images/scenario1/hiding_under_bed.jpg"] },
    { card: "../assets/images/scenario2/daniel_balcony.jpg", images: ["../assets/images/scenario2/daniel_balcony.jpg", "../assets/images/scenario2/neighbor_balcony.jpg"] },
    { card: "../assets/images/scenario3/confession_window.jpg", images: ["../assets/images/scenario3/confession_window.jpg"] },
    { card: "../assets/images/scenario4/party_response.jpg", images: ["../assets/images/scenario4/party_response.jpg"] },
    { card: "../assets/images/scenario5/crying_house.jpg", images: ["../assets/images/scenario5/crying_house.jpg"] }
  ]
};

const calls = [
  {
    title: "Silent Emergency", image: "../assets/images/scenario1/hiding_under_bed.jpg", clock: "02:14 AM", difficulty: "PRIORITY · HIGH", questions: ["The knocks might be a signal, or just the phone against a wall. How do you respond?", "Officers need a door. What detail might help locate the caller without alerting the man?", "His explanation sounds credible. Do you keep units coming?", "Officers are at the door. What should they know?"],
    beats: [
      { kicker: "INCOMING CALL · MAPLE COURT", story: "SYSTEM UPDATE · 02:14. Mobile call. Maple Court Apartments: three floors, 24 units. Unit unknown.\n\nDISPATCHER: “911. What is your emergency?”\n\nNothing. Then breathing, fast and very close.\n\nDISPATCHER: “Hello? Can you hear me? Is someone in danger?”\n\nThree soft knocks. Then silence. The line has been open for 30 seconds.", speaker: "BACKGROUND · BREATHING, THEN SILENCE", choices: [
        ["Whisper calmly: ‘If you need help, knock once for yes.’", "One knock. Asked if someone is there with her, she taps once again.", 6, 1, 0, 2, 1],
        ["Mute your mic, keep listening, and dispatch to the phone location now.", "Units leave a minute sooner. You learn nothing yet, but a response is moving.", 6, 0, 0, 0, 0],
        ["Keep asking in a normal voice what is happening.", "Your voice carries from the phone. A floorboard creaks.", -6, 2, 0, 0, -1]
      ]},
      { kicker: "CALL UPDATE 02 · UNKNOWN UNIT", story: "The caller answers your signal. One knock. You ask, “Is someone with you?” One knock.\n\nA man's voice, very calm: “Who are you talking to?” The breathing stops. A mattress creaks above the muffled phone.\n\nSYSTEM UPDATE · Officers are 90 seconds out. Floor and unit are unknown. You understand she is hiding under a bed, and he is standing over her.", speaker: "RADIO · OFFICERS APPROACHING", choices: [
        ["Whisper: ‘Tap out your floor, then your unit number.’", "She taps ‘2…1…4’. Officers have Unit 214.", 8, 0, 0, 3, 1],
        ["Stay silent; contact the manager and check prior calls.", "Unit 214 is confirmed, but about 70 seconds are lost.", 6, 0, 1, 2, 0],
        ["Whisper that police are coming so he stops.", "“Police? Who did you tell?” The warning provokes him.", -10, 3, 0, 0, -2]
      ]},
      { kicker: "CALL UPDATE 03 · THE CALM VOICE", story: "The phone is picked up. A pleasant, relaxed voice: “Hi, sorry. My girlfriend’s phone keeps dialing by itself. Everything’s fine here. You can cancel anyone you sent.”\n\nSYSTEM UPDATE · Officers are 40 seconds out. He sounds completely credible.", speaker: "CALLER · MALE VOICE, CALM", choices: [
        ["Keep the line open and let units continue.", "He sets the phone down. The line stays live and officers keep coming.", 10, 0, 0, 0, 1],
        ["Ask him to put her on the phone.", "“She’s asleep.” A long pause. Footsteps move toward the bed.", 2, 1, 0, 0, 0],
        ["Accept his explanation and cancel units.", "The line goes quiet. Officers turn around in the stairwell.", -15, 3, 2, 0, -2]
      ]},
      { kicker: "FINAL DECISION · UNITS AT THE DOOR", story: "A knock at the apartment door. The man's footsteps leave the bedroom. The door opens. He greets officers in the same pleasant voice.\n\nYour line is still open. Officers need to know what may be behind that bedroom door.", speaker: "SYSTEM · OFFICERS REQUESTING INFORMATION", choices: [
        ["Relay that the phone is in the bedroom, the caller may be hidden, and the suspect is calm and denying.", "Officers separate him from the bedroom and find her under the bed.", 10, 0, 0, 1, 1],
        ["Ask officers to wait outside for backup because he sounds calm.", "Two minutes pass with her alone in the bedroom.", 3, 1, 2, 0, 0],
        ["Tell the caller to call out to officers.", "Her voice reaches the man first.", -8, 2, 0, 0, -1]
      ]}
    ], ending(s) { return s.danger <= 1 ? ["HEARD IN TIME", "She is found alive with minor injuries. The suspect is arrested.", 25] : s.danger <= 4 ? ["TOO MANY SECONDS", "She is badly hurt, but alive. Officers secure the apartment.", 20] : ["THE QUIET LINE", "Units arrive late or leave. She is critically injured and the man is gone.", 0]; }
  },
  {
    title: "Trapped on the Balcony", image: "../assets/images/scenario2/daniel_balcony.jpg", clock: "05:40 PM", difficulty: "PRIORITY · CRITICAL", questions: ["Daniel asks whether to go to Mrs. Anna. What do you tell him?", "Mrs. Anna offers to help but may be seen. How do you direct her?", "That voice knows Daniel. What do you tell him to do?", "The intruders are leaving, but one is watching the balconies. What now?"],
    beats: [
      { kicker: "INCOMING CALL · 12 LINDEN STREET", story: "SYSTEM UPDATE · 17:40. Dusk, heavy rain. 12 Linden Street, Apt 3B, third floor. Units ETA five minutes.\n\nDISPATCHER: “911. What is your emergency?”\n\nCALLER, whispering: “There are men in my house.”\n\nDISPATCHER: “I’m with you. What’s your name?”\n\nCALLER: “Daniel. I’m ten. I’m on the balcony.”\n\nDrawers. Glass. Two men talking low, unhurried, like they know the place.", speaker: "CALLER · DANIEL · WHISPERING", choices: [
        ["Tell him to climb to Mrs. Anna's neighboring balcony now.", "Daniel climbs onto the wet rail. The door handle rattles; he freezes outside.", -8, 2, 0, 1, 0],
        ["Tell him to move away from the railing, hide, and stay quiet.", "He crouches behind a planter. The handle rattles once and stops.", 8, 0, 0, 1, 1],
        ["Tell him to go inside and lock himself in a room.", "He opens the door beside a burglar. Daniel is shoved down, bruised; the men run.", -8, 3, 0, 1, -1]
      ]},
      { kicker: "CALL UPDATE · MRS. ANNA", story: "MRS. ANNA, whispering from the next balcony: “Daniel? Are you okay? Come to my apartment!”\n\nThe balconies are side by side, with a gap and a wet railing. A shadow moves behind the glass door. Daniel asks whether he should go to her.\n\nIf he is hidden: Mrs. Anna says, “I have a spare key! I can come through the hallway and open the door from inside!” Daniel: “Wait. I think one of the men saw her.”\n\nSYSTEM UPDATE · Units are three minutes away.", speaker: "CALLER · “SHOULD SHE COME?”", choices: [
        ["Ask Mrs. Anna to enter with her key.", "A burglar meets her in the hallway and shoves her into the wall. Her wrist may be broken.", -4, 2, 0, 1, -1],
        ["Ask her to stay in her locked apartment and keep talking to Daniel.", "Her calm voice keeps Daniel still and hidden.", 10, 0, 0, 1, 1],
        ["Ask her to go downstairs and find help.", "She leaves the balcony. Daniel is alone, and she is pushed aside in the stairwell.", 2, 1, 1, 0, -1]
      ]},
      { kicker: "CALL UPDATE · THE VOICE AT THE DOOR", story: "A gentle tap on the glass. A man's voice, warm: “Daniel? Hey, buddy. It’s okay. Your dad sent me to get you.”\n\nMRS. ANNA, barely a breath: “Dispatcher, I know that voice. He lives in our building.”\n\nSYSTEM UPDATE · Units are two minutes out. The man knows Daniel's name.", speaker: "CALLER · MRS. ANNA, BARELY A BREATH", choices: [
        ["Tell Daniel not to answer or open; keep the phone silent.", "The man waits, then moves away.", 10, 0, 0, 1, 1],
        ["Ask Daniel to whisper his dad's name.", "The man guesses “Frank” and now knows Daniel is just behind the door.", -4, 2, 0, 0, -1],
        ["Ask Mrs. Anna to shout a warning.", "Mrs. Anna reveals herself. “Anna? Mind your business,” the man says.", 2, 1, 0, 0, -1]
      ]},
      { kicker: "FINAL DECISION · TWO MINUTES OUT", story: "DANIEL: “They’re leaving. One of them stopped outside. He’s looking up.”\n\nMRS. ANNA: “He’s looking at our balconies!”\n\nSYSTEM UPDATE · Police are two minutes away.", speaker: "RADIO · OFFICERS INBOUND", choices: [
        ["Keep Daniel hidden and quiet; have Mrs. Anna describe the man from her window.", "The description gives officers a name and a door.", 10, 0, 0, 2, 1],
        ["Tell Daniel to wave to police when they arrive.", "Daniel stands in the rain and the man sees him.", 2, 2, 0, 0, 0],
        ["Send Mrs. Anna outside to warn police.", "Mrs. Anna meets the man at the front door.", -5, 2, 0, 0, -1]
      ]}
    ], ending(s) { return s.danger <= 2 ? ["QUIET UNTIL THEY CAME", "Daniel and Mrs. Anna are safe. Officers identify the neighbor.", 40] : s.danger <= 5 ? ["HE KNEW MY NAME", "Daniel is safe but shaken. Mrs. Anna is injured; the men escape for now.", 30] : ["THE WET RAIL", "Dangerous choices leave Daniel and Mrs. Anna at risk as police arrive.", 0]; }
  },
  {
    title: "The Confession", image: "../assets/images/scenario3/confession_window.jpg", clock: "01:36 AM", difficulty: "PRIORITY · CRITICAL", questions: ["He may be suicidal and has access to something dangerous. How do you begin?", "He wants someone to listen. How do you build trust and gather useful information?", "He asks if Emily's parents will forgive him. What do you say?", "Units are staged nearby. How do you keep him safe and help responders find him?"],
    beats: [
      { kicker: "INCOMING CALL · NO LOCATION DATA", story: "SYSTEM UPDATE · 01:36. Prepaid mobile. No location data.\n\nDISPATCHER: “911. What is your emergency?”\n\nCALLER, quiet and level: “I need you to tell a girl’s parents that I’m sorry.”\n\nDISPATCHER: “Can you explain what happened?”\n\nCALLER: “Her name was Emily. We were together three years.” He says she won't come home, that they argued, he lost control, killed her, and hid her. Everyone thinks she is missing.\n\nHe starts to cry. “I want to end my life. Just make sure they can bury their daughter.” Wind through a broken space. Water dripping.", speaker: "CALLER · QUIET, LEVEL VOICE", choices: [
        ["Ask directly if he plans to kill himself tonight and if he has something with him.", "“Yes. I have… something.” He confirms immediate danger but grows guarded.", 8, 0, 0, 1, -1],
        ["Acknowledge his pain and let him talk before harder questions.", "He talks more, mentions helping the family search. Two minutes pass.", 6, 0, 1, 0, 2],
        ["Promise his message will reach her parents if he gives Emily's location.", "He realizes you are trading. You cannot promise secrecy; trust drops.", -8, 0, 0, 0, -2]
      ]},
      { kicker: "CALL UPDATE · THE PARENTS", story: "Ragged breathing. Something metal shifts against concrete.\n\nCALLER: “I don’t want the police. I just want someone to listen.” A supervisor is notified and a carrier location request begins.\n\nHe names Emily’s parents: Michael and Sarah Carter. Her mother hugged him and thanked him for helping search. After several seconds of silence, he says he still has a photo from her birthday. “I think it was the last day she was truly happy.”", speaker: "BACKGROUND · RAGGED BREATHING", choices: [
        ["Ask him to describe the last place he and Emily were together.", "He describes a quiet place they used to meet.", 3, 0, 0, 1, 0],
        ["Tell him her parents deserve the truth; ask him to stay while help is arranged.", "He is wary of the word “help,” but stays on the line.", 6, 0, 0, 0, 1],
        ["Be honest that officers must come to wherever he is, to keep him safe.", "“I told you no police.” The line stays open; you gain a location clue.", 5, 0, 0, 1, -1]
      ]},
      { kicker: "CALL UPDATE · SHE'S HERE", story: "DISPATCHER: “Where are you right now?”\n\nCALLER: “Near the old railway station. A building where we used to meet.” A carrier ping places him within 500 meters. Something drips slowly, steadily.\n\nCALLER: “She’s here. She’s been here the whole time.”\n\nCALLER: “Will her parents ever forgive me?”", speaker: "BACKGROUND · A SLOW, STEADY DRIP", choices: [
        ["You can't speak for them. The truth gives them a chance at peace.", "He listens, shaking.", 5, 0, 0, 0, 1],
        ["Keep focus on him and ask what is around him.", "He describes a broken stairwell window facing the tracks.", 6, 0, 0, 2, 0],
        ["Tell him grief will take time, but he can stay alive and tell them.", "Your honest answer is heavy. A very long pause follows.", -3, 1, 0, 0, -1]
      ]},
      { kicker: "FINAL DECISION · UNITS STAGED", story: "A faint buzz.\n\nCALLER: “Her phone is lighting up. It’s her mother.”\n\nSYSTEM UPDATE · Units are staged within 500 meters, not yet on scene. The caller is still on the line.", speaker: "CALLER · “WILL YOU STAY WITH ME?”", choices: [
        ["Keep him with you, ask him to move away from anything dangerous, and describe the room.", "He steps away from the metal object and describes the stairwell. Units are directed to him.", 12, 0, 0, 2, 1],
        ["Tell him police are already outside, though that isn't confirmed.", "He listens at the door. Nothing. “You lied.” The line goes dead.", -12, 2, 0, 0, -3],
        ["End the call and let officers search the radius.", "The phone keeps buzzing as the call ends. Exact location is unknown.", -10, 0, 2, 0, -2]
      ]}
    ], ending(s, last) { if (last === 0) return ["THE CONFESSION IS COMPLETE", "Police reach him alive. He is taken into custody and investigators find Emily.", 50]; if (last === 1 && s.trust < -2) return ["THE LAST CALL", "He ends the call after being deceived. His fate is unknown.", 0]; return ["THE CONNECTION IS LOST", "He disconnects before an exact location is found. Police continue the search.", 0]; }
  },
  {
    title: "The Party Call", image: "../assets/images/scenario4/party_response.jpg", clock: "12:42 AM", difficulty: "PRIORITY · HIGH", questions: ["The caller has disconnected after reporting danger. How do you respond?", "Fifteen people are present, but the list says sixteen. What should officers check?", "Blood is found and two teenagers are missing. What are your priorities?", "The caller is near one of two gas stations. How do you coordinate the response?"],
    beats: [
      { kicker: "INCOMING CALL · ORCHARD LANE", story: "SYSTEM UPDATE · 00:42, Saturday. Unknown number. Orchard Lane area. Two units free, one priority call pending.\n\nDISPATCHER: “911. What is your emergency?”\n\nCALLER, panicking: “You have to send someone! Something terrible is happening!”\n\nDISPATCHER: “Take a breath. Where are you?”\n\nCALLER: “At a party. I did something really stupid. They kept making fun of me. I wanted to show them they couldn’t treat me like that.” He says he is leaving and asks for help for his friends. He won't say if anyone is hurt.\n\nA car door closes. Then dead air. SYSTEM UPDATE · Disconnected. Callback number captured.", speaker: "SYSTEM · CALLBACK NUMBER CAPTURED", choices: [
        ["Treat it as serious: send both units now and make one calm callback.", "Units arrive in six minutes. The callback rings out.", 8, 0, 0, 1, 0],
        ["Wait until a unit frees up for a welfare check.", "The unit arrives eight minutes late.", -8, 0, 8, 0, 0],
        ["Call repeatedly and demand his name before sending anyone.", "He doesn't answer, then his phone goes off.", -2, 0, 4, 0, -2]
      ]},
      { kicker: "RADIO UPDATE · THE COUNT", story: "OFFICER: “Dispatch, fifteen juveniles, several drinking. Everyone says nothing happened. The lights keep flickering and the music’s still playing. One girl is crying. She says someone’s missing.”\n\nOFFICER: “She says the guest list was sixteen. What are your priorities?”", speaker: "RADIO · OFFICER ON SCENE", choices: [
        ["Check for injured people inside and outside; stage EMS.", "A sweep finds blood in the backyard early.", 8, 0, 0, 2, 0],
        ["Get names and a headcount; hold everyone there.", "The girl names Mark in two minutes, but no one has checked the yard yet.", 6, 0, 3, 2, 0],
        ["Separate teens to find out who made the call.", "The teens close ranks. Ten minutes pass.", 1, 0, 6, 0, -1]
      ]},
      { kicker: "RADIO UPDATE · THE DISCOVERY", story: "TEEN: “Everyone was making jokes about Mark. Someone posted a video. He got really angry. I thought he went home.”\n\nTEEN: “Wait. Mark wasn’t alone. He left with someone.”\n\nANOTHER TEEN: “I saw Mark and Jake arguing outside. Then I heard something break. I’d had too much to drink.”\n\nOFFICER: “We have blood in the backyard. Jake is 17 and also missing. We need EMS.”", speaker: "RADIO · MEDICAL RESPONSE REQUESTED", choices: [
        ["Secure the scene, request EMS, search for both teens, broadcast descriptions.", "EMS is staged and a search begins.", 10, 0, 0, 1, 1],
        ["Identify the anonymous caller before anything else.", "Eight minutes go to the caller. Jake's condition worsens.", -4, 0, 6, 0, -1],
        ["Release intoxicated teens to parents to free officers.", "A witness leaves with a parent and cannot be found again.", 2, 0, 2, -1, -1]
      ]},
      { kicker: "FINAL DECISION · SECOND CALL", story: "SYSTEM UPDATE · 01:26. The same number calls again.\n\nCALLER: “It’s me again.”\n\nDISPATCHER: “I’m glad you called back. Are you safe?”\n\nCALLER: “I’m near the gas station. Please don’t tell them it was me.”\n\nA pause. “Jake wasn’t supposed to get hurt.” The call drops. A phone ping moves between Eastside Fuel and North Road Gas.", speaker: "SYSTEM · TWO POSSIBLE LOCATIONS", choices: [
        ["Send a unit to each station, stage EMS, request an emergency location ping.", "Mark is found within four minutes. Jake is in the car, conscious and bleeding.", 12, 0, 0, 2, 1],
        ["Send everything to Eastside Fuel, the closer one.", "Mark is at the other station and is found nine minutes later.", 2, 0, 5, 1, 0],
        ["Hold units until the ping returns, so sirens don't startle him.", "The ping arrives after 50 seconds, but Mark's phone is already off.", 4, 0, 2, 0, 0]
      ]}
    ], ending(s, last) { if (s.delay <= 5 && last === 0) return ["EVERYONE IS FOUND", "Both are found. Jake gets medical help and Mark cooperates.", 40]; if (s.delay <= 12) return ["ONE FRIEND IS STILL MISSING", "Mark is found, but Jake's location is still unknown.", 10]; return ["THE LOST OPPORTUNITY", "Help came late and Jake's condition worsens.", 0]; }
  },
  {
    title: "The Crying House", image: "../assets/images/scenario5/crying_house.jpg", clock: "11:48 PM", difficulty: "PRIORITY · HIGH", questions: ["Mrs. Margarita is inside a vacant home. What is your first instruction?", "The pendant may be evidence, and someone may be downstairs. What should she do?", "Footsteps are on the stairs. How can she stay safe?", "Police found the device. How should they use her description?"],
    beats: [
      { kicker: "INCOMING CALL · 43 CEDAR LANE", story: "SYSTEM UPDATE · 23:48. Mobile call. 43 Cedar Lane. The property is listed as vacant.\n\nDISPATCHER: “911. What is your emergency?”\n\nCALLER: “I think something is wrong with the house next door. The family moved out last week. Tonight I saw a light upstairs, then I heard a child crying.”\n\nDISPATCHER: “Did you see anyone?”\n\nCALLER: “No. I thought someone broke in. I went inside to check.”\n\nDISPATCHER: “Ma’am, you’re inside the house right now?”\n\nCALLER: “Yes. I followed the crying. A child’s room, toys everywhere. No child.” The crying stops. “Wait. It’s starting again.” Units ETA six minutes.", speaker: "CALLER · MRS. MARGARITA", choices: [
        ["Tell her to leave immediately and wait outside in the light.", "She protests, then moves toward the stairs. A floorboard creaks below.", 10, 0, 0, 1, 1],
        ["Ask her to follow the sound and report its location without touching anything.", "The crying stops when she freezes and starts when she moves. She finds something under the bed.", 2, 1, 0, 1, 1],
        ["Tell her to search the room carefully for the child.", "She tears through the room and closet. She is shaking.", -6, 2, 0, 1, -1]
      ]},
      { kicker: "CALL UPDATE · THE NECKLACE", story: "The crying stops when Mrs. Margarita freezes and starts again when she moves. She finds a small necklace with a pendant under the bed.\n\nCALLER: “The crying is coming from it.” The sound changes into a woman’s recorded voice: “Please… somebody help me…”\n\nA floorboard creaks downstairs. CALLER: “Someone’s recording people.” Units are three minutes out.", speaker: "BACKGROUND · FOOTSTEPS BELOW", choices: [
        ["Tell her to pick up the necklace and bring it outside.", "Her fingerprints are on it, and the recording may restart.", -4, 1, 0, 0, -1],
        ["Tell her not to touch it and get ready to leave.", "She steps back from the bed. The item remains for police.", 8, 0, 0, 0, 1],
        ["Ask her to stay near it and listen for more.", "The footsteps get closer. When police arrive, the necklace is gone.", -8, 2, 0, 0, -2]
      ]},
      { kicker: "CALL UPDATE · FOOTSTEPS", story: "Slow steps climb the stairs, stopping at the landing.\n\nCALLER, whispering: “Someone is in the house. The front door is at the bottom of the main stairs.”\n\nShe cannot see who it is. Units are two minutes out.", speaker: "CALLER · WHISPERING", choices: [
        ["Lock herself in the child's room, stay low, and keep the line open.", "The footsteps stop at the door. Sirens sound; the steps retreat through a back door.", 10, 0, 0, 0, 1],
        ["Go quickly down the main stairs to the front door.", "She gets out, but someone sees her face from the kitchen.", 4, 2, 0, 1, 0],
        ["Hide in the closet and stay silent.", "The closet handle turns, then stops when sirens start.", 4, 1, 0, 0, 0]
      ]},
      { kicker: "FINAL DECISION · THE TRUTH", story: "Police arrive. Old toys fill the child's room, but the family had no child; the toys were staged. Lena, a woman from the next building, disappeared three months ago.\n\nOFFICER: “Ma’am, did you recognize the voice?”\n\nMRS. MARGARITA: “No. But I think I’ve heard it before. On the missing woman’s posters.”\n\nIf the pendant remains, officers find a recording device inside it, holding many voices. A motion sensor made it stop and start. If it was taken, there is only dust where it lay. Mrs. Margarita remembers a man near the house wearing the same necklace.", speaker: "OFFICER · REQUESTING A DESCRIPTION", choices: [
        ["Broadcast her description now: tall, dark jacket, pendant on a cord.", "A unit finds a matching man within minutes.", 8, 0, 0, 3, 1],
        ["Take a full statement first, then broadcast a better description.", "The description improves, but ten minutes pass and he is gone.", 4, 0, 10, 2, 0],
        ["Ask her to walk the street with an officer to look for him.", "An elderly caller is outside at night near the man she fears.", -6, 2, 0, 1, -1]
      ]}
    ], ending(s) { return s.danger >= 4 ? ["THE OPEN DOOR", "Mrs. Margarita is confronted and injured; the man escapes.", 0] : s.evidence < 0 || s.delay >= 10 ? ["THE SOUND WITHOUT A SOURCE", "Mrs. Margarita is safe, but evidence is lost or the lead arrives too late.", 25] : ["HE WAS WEARING IT", "She is safe, the recording device is recovered, and a suspect is located.", 40]; }
  }
];

let activeCall = null;
let activeIndex = 0;
let callState = null;
let beatIndex = 0;
let lineIndex = 0;
let lineTimer = 0;
let continueMode = "";
let lastChoice = 0;
let outcomeQuality = "";
const PROGRESS_KEY = "911-every-second-matters.progress";
const SOUND_KEY = "911-every-second-matters.sound";
const byId = id => document.getElementById(id);
const roman = ["I", "II", "III", "IV", "V"];
let progress = loadProgress();
let soundOn = localStorage.getItem(SOUND_KEY) === "on";

calls.forEach((call, index) => {
  call.image = IMAGE_CONFIG.levels[index].images[0];
  call.images = IMAGE_CONFIG.levels[index].images;
});
byId("title-image").src = IMAGE_CONFIG.title;

function loadProgress() {
  const stored = localStorage.getItem(PROGRESS_KEY);
  if (!stored) return { unlocked: 1, passed: [] };
  try {
    const saved = JSON.parse(stored);
    if (saved && typeof saved.unlocked === "number" && Array.isArray(saved.passed)) {
      return { unlocked: Math.max(1, Math.min(5, saved.unlocked)), passed: saved.passed.filter(n => n >= 1 && n <= 5) };
    }
  } catch (error) {
    return { unlocked: 1, passed: [] };
  }
  return { unlocked: 1, passed: [] };
}

function saveProgress() {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

function switchScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    const active = screen.id === id;
    screen.classList.toggle("is-active", active);
    screen.setAttribute("aria-hidden", active ? "false" : "true");
  });
  if (id === "title-screen") updateContinue();
}

function updateContinue() {
  const next = getContinueIndex();
  const hasProgress = progress.passed.length > 0 || progress.unlocked > 1;
  byId("continue-button").disabled = !hasProgress || next === -1;
}

function getContinueIndex() {
  for (let index = 0; index < progress.unlocked; index += 1) {
    if (!progress.passed.includes(index + 1)) return index;
  }
  return -1;
}

function renderLevels() {
  const list = byId("level-list");
  list.innerHTML = "";
  calls.forEach((call, index) => {
    const open = index + 1 <= progress.unlocked;
    const card = document.createElement("button");
    card.className = `level-card level-${index + 1}` + (open ? "" : " is-locked");
    card.disabled = !open;
    card.style.setProperty("--card-image", `url('${IMAGE_CONFIG.levels[index].card}')`);
    card.setAttribute("aria-label", open ? `${roman[index]} ${call.title}` : `Locked: ${call.title}`);
    card.innerHTML = `<span class="card-image"></span><span class="card-shade"></span><span class="card-lock">${open ? "" : '<i class="lock-icon" aria-hidden="true"></i>LOCKED'}</span><span class="card-content"><span class="card-number">${roman[index]}</span><span class="card-name level-title">${call.title}</span></span>`;
    if (open) card.onclick = () => startCall(index);
    list.appendChild(card);
  });
}

function startCall(index) {
  if (index + 1 > progress.unlocked) return;
  activeIndex = index;
  activeCall = calls[index];
  beatIndex = 0;
  lineIndex = 0;
  continueMode = "";
  callState = { score: 0, danger: 0, delay: 0, info: 0, trust: 0, evidence: 0, decisions: 0, log: [] };
  lastChoice = 0;
  byId("scenario-screen").className = `screen scenario-screen is-active level-${index + 1}`;
  byId("scenario-screen").setAttribute("aria-hidden", "false");
  byId("level-image").src = activeCall.images[0];
  byId("call-time").textContent = activeCall.clock;
  byId("ending-image").src = activeCall.images[0];
  byId("speaker-name").textContent = "";
  byId("decision-prompt").classList.add("hidden");
  byId("choice-result").classList.add("hidden");
  byId("advance-button").classList.add("hidden");
  switchScreen("scenario-screen");
  renderBeat();
}

function renderBeat(consequenceText) {
  window.clearTimeout(lineTimer);
  const beat = activeCall.beats[beatIndex];
  const paragraphs = beat.story.split("\n\n");
  const imageIndex = activeCall.title === "Trapped on the Balcony" && beatIndex === 1 ? 1 : 0;
  byId("level-image").src = activeCall.images[imageIndex];
  byId("scenario-screen").classList.toggle("has-outcome", Boolean(consequenceText));
  byId("scenario-screen").classList.remove("choices-visible");
  byId("speaker-name").textContent = beat.speaker;
  byId("dialogue-lines").innerHTML = "";
  byId("choice-list").innerHTML = "";
  byId("choice-result").classList.toggle("hidden", !consequenceText);
  byId("choice-result").textContent = consequenceText ? consequenceText : "";
  byId("decision-prompt").classList.add("hidden");
  byId("advance-button").classList.add("hidden");
  if (consequenceText) {
    continueMode = "next-beat";
    byId("advance-button").classList.remove("hidden");
    return;
  }
  continueMode = "story";
  paragraphs.forEach((paragraph, index) => {
    const line = document.createElement("p");
    line.className = "dialogue-line hidden";
    line.textContent = paragraph;
    byId("dialogue-lines").appendChild(line);
  });
  revealLine();
}

function revealLine() {
  const lines = byId("dialogue-lines").children;
  if (lineIndex < lines.length) {
    lines[lineIndex].classList.remove("hidden");
    lineIndex += 1;
    lineTimer = window.setTimeout(revealLine, 620);
  } else {
    showChoices();
  }
}

function finishNarration() {
  window.clearTimeout(lineTimer);
  const lines = byId("dialogue-lines").children;
  while (lineIndex < lines.length) {
    lines[lineIndex].classList.remove("hidden");
    lineIndex += 1;
  }
  showChoices();
}

function showChoices() {
  if (continueMode !== "story") return;
  continueMode = "choices";
  byId("scenario-screen").classList.add("choices-visible");
  byId("decision-prompt").textContent = activeCall.questions[beatIndex];
  byId("decision-prompt").classList.remove("hidden");
  const list = byId("choice-list");
  activeCall.beats[beatIndex].choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-line";
    button.innerHTML = `<span>${index + 1}</span><b>${choice[0]}</b>`;
    button.onclick = () => chooseOption(index);
    list.appendChild(button);
  });
  list.classList.remove("choices-ready");
  requestAnimationFrame(() => list.classList.add("choices-ready"));
}

function chooseOption(index) {
  if (continueMode !== "choices") return;
  const choice = activeCall.beats[beatIndex].choices[index];
  lastChoice = index;
  callState.decisions += 1;
  callState.score += choice[2];
  callState.danger += choice[3];
  callState.delay += choice[4];
  callState.info += choice[5];
  callState.trust += choice[6];
  callState.log.push({ decision: activeCall.beats[beatIndex].kicker, action: choice[0], result: choice[1], points: choice[2] });
  byId("decision-prompt").classList.add("hidden");
  byId("choice-list").innerHTML = "";
  renderBeat(choice[1]);
}

function advanceCall() {
  if (beatIndex < activeCall.beats.length - 1) {
    beatIndex += 1;
    lineIndex = 0;
    renderBeat();
  } else {
    showResult();
  }
}

function continueCall() {
  if (continueMode === "story") finishNarration();
  else if (continueMode === "next-beat") advanceCall();
}

function getQuality(title) {
  if (title === "HEARD IN TIME" || title === "QUIET UNTIL THEY CAME" || title === "THE CONFESSION IS COMPLETE" || title === "EVERYONE IS FOUND" || title === "HE WAS WEARING IT") return "Best";
  if (title === "TOO MANY SECONDS" || title === "HE KNEW MY NAME" || title === "THE CONNECTION IS LOST" || title === "ONE FRIEND IS STILL MISSING" || title === "THE SOUND WITHOUT A SOURCE") return "Partial";
  return "Bad";
}

function showResult() {
  const outcome = activeCall.ending(callState, lastChoice);
  const total = callState.score + outcome[2];
  outcomeQuality = getQuality(outcome[0]);
  byId("ending-screen").className = `screen ending-screen level-${activeIndex + 1} is-active`;
  byId("ending-screen").setAttribute("aria-hidden", "false");
  byId("ending-image").src = activeCall.image;
  byId("ending-title").textContent = outcome[0];
  byId("ending-title").className = `level-title level-title-${activeIndex + 1}`;
  byId("ending-quality").textContent = outcomeQuality;
  byId("ending-result").textContent = outcome[1];
  byId("ending-score").textContent = total;
  if (outcomeQuality !== "Bad") {
    if (!progress.passed.includes(activeIndex + 1)) progress.passed.push(activeIndex + 1);
    progress.unlocked = Math.max(progress.unlocked, Math.min(5, activeIndex + 2));
    saveProgress();
  }
  const next = byId("next-level");
  const nextOpen = outcomeQuality !== "Bad" && activeIndex < 4 && activeIndex + 2 <= progress.unlocked;
  next.classList.toggle("hidden", !nextOpen);
  next.onclick = () => startCall(activeIndex + 1);
  renderLevels();
  updateContinue();
  switchScreen("ending-screen");
}

function setSound() {
  soundOn = !soundOn;
  localStorage.setItem(SOUND_KEY, soundOn ? "on" : "off");
  byId("sound-state").textContent = soundOn ? "On" : "Off";
  byId("sound-button").setAttribute("aria-pressed", soundOn ? "true" : "false");
  byId("sound-button").setAttribute("aria-label", `Sound ${soundOn ? "on" : "off"}. No audio files are present.`);
}

byId("start-button").onclick = () => startCall(0);
byId("continue-button").onclick = () => {
  const next = getContinueIndex();
  if (next >= 0) startCall(next);
};
byId("levels-button").onclick = () => { renderLevels(); switchScreen("levels-screen"); };
byId("how-button").onclick = () => switchScreen("help-screen");
byId("sound-button").onclick = setSound;
document.querySelectorAll("[data-screen]").forEach(button => button.onclick = () => switchScreen(button.dataset.screen));
byId("advance-button").onclick = continueCall;
byId("retry-level").onclick = () => startCall(activeIndex);
byId("reset-progress").onclick = () => byId("reset-confirm").classList.remove("hidden");
byId("cancel-reset").onclick = () => byId("reset-confirm").classList.add("hidden");
byId("confirm-reset").onclick = () => {
  localStorage.removeItem(PROGRESS_KEY);
  progress = { unlocked: 1, passed: [] };
  byId("reset-confirm").classList.add("hidden");
  renderLevels();
  updateContinue();
};
updateContinue();
byId("sound-state").textContent = soundOn ? "On" : "Off";
byId("sound-button").setAttribute("aria-pressed", soundOn ? "true" : "false");
renderLevels();

document.addEventListener("keydown", event => {
  if (!byId("scenario-screen").classList.contains("is-active")) return;
  if (event.key === "Enter") {
    event.preventDefault();
    continueCall();
  }
  if (["1", "2", "3"].includes(event.key) && continueMode === "choices") chooseOption(Number(event.key) - 1);
});
