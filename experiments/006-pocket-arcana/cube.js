// Pocket Arcana v0.6 — a geometrically confident oracle with no qualifications.
(() => {
'use strict';
const $=id=>document.getElementById(id);
const answers=[
  [
    "Yes. Surprisingly, we agree.",
    "The Department of Unnecessary Doubt has been overruled."
  ],
  [
    "No. Beautifully, decisively no.",
    "The rejection has been embossed for your convenience."
  ],
  [
    "Maybe, but with boundaries.",
    "The Coven has circled the word boundaries three times."
  ],
  [
    "Proceed. Slowly enough to notice the exits.",
    "The exits are decorative, but still reassuring."
  ],
  [
    "Not yet.",
    "The universe has placed your request in a tasteful waiting room."
  ],
  [
    "Absolutely. With reasonable expectations.",
    "Our legal toad insists on the second sentence."
  ],
  [
    "Try the smaller version.",
    "The committee supports a modest first act."
  ],
  [
    "No, thank you.",
    "A complete sentence. The cube is very proud."
  ],
  [
    "Yes, and don't overexplain it.",
    "The minutes will record a rare moment of efficiency."
  ],
  [
    "Ask again after tea.",
    "The kettle has requested voting rights."
  ],
  [
    "Ask again after coffee.",
    "Caffeine has entered the deliberations without an invitation."
  ],
  [
    "Perhaps. Does it still sound good tomorrow?",
    "The overnight review board is literally a pillow."
  ],
  [
    "Permission to change your mind.",
    "Previous statements are not legally binding."
  ],
  [
    "Yes, provided it stays fun.",
    "The Fun Inspector is notoriously difficult to impress."
  ],
  [
    "No. Let the silence do its job.",
    "The silence has excellent references."
  ],
  [
    "Not everything needs a grand entrance.",
    "The fog machine has been sent home."
  ],
  [
    "This seems like a yes in disguise.",
    "Its moustache is not convincing anyone."
  ],
  [
    "A cautious yes.",
    "The caution is wearing a little helmet."
  ],
  [
    "A theatrical no.",
    "The curtain has fallen on this proposal."
  ],
  [
    "Go on. You seem curious.",
    "Curiosity has a suspiciously persuasive attorney."
  ],
  [
    "Not your problem today.",
    "Your name has been removed from the roster."
  ],
  [
    "The answer is still developing.",
    "Please do not shake the oracle."
  ],
  [
    "Choose what leaves you lighter.",
    "Emotional luggage fees are outrageous."
  ],
  [
    "A gentle maybe.",
    "It arrived wrapped in tissue paper."
  ],
  [
    "You may decline without a speech.",
    "The Coven has abolished explanatory essays."
  ],
  [
    "If you must ask twice, slow down.",
    "The cube has located a yellow flag, not a red one."
  ],
  [
    "This deserves a second look.",
    "Bring your reading glasses and your skepticism."
  ],
  [
    "Yes, but leave room to improvise.",
    "The scriptwriter has lost page seven."
  ],
  [
    "No, and that's perfectly respectable.",
    "The refusal has been awarded a tiny medal."
  ],
  [
    "Let it be uncomplicated.",
    "The Department of Plot Twists is disappointed."
  ],
  [
    "A small yes will do.",
    "No need to summon the entire orchestra."
  ],
  [
    "Not today, darling.",
    "The calendar has taken your side."
  ],
  [
    "Worth exploring, not promising.",
    "The brochure is lovely; the fine print is enormous."
  ],
  [
    "Proceed with delightful caution.",
    "Delightful is carrying the entire sentence."
  ],
  [
    "The stars have abstained.",
    "They cite a conflict of cosmic interest."
  ],
  [
    "Do the sensible thing first.",
    "We are as surprised as you are."
  ],
  [
    "Yes, with a plan B.",
    "Plan B is an envelope marked 'well, that happened.'"
  ],
  [
    "The cube votes no.",
    "A recount will cost three biscuits."
  ],
  [
    "Tentative approval granted.",
    "A stamp is on its way from an undisclosed tower."
  ],
  [
    "You don't need permission.",
    "The cube regrets making itself redundant."
  ],
  [
    "Try once. Learn something.",
    "The Research Department requests a souvenir."
  ],
  [
    "No further action required.",
    "This is the most luxurious outcome imaginable."
  ],
  [
    "Yes. Quietly spectacular.",
    "The applause may be internal."
  ],
  [
    "Maybe. Give it a little space.",
    "The decision is currently airing out on the balcony."
  ],
  [
    "Not all opportunities deserve a yes.",
    "The door-to-door salesman has been banished."
  ],
  [
    "Choose the less exhausting option.",
    "The Coven has voted in its slippers."
  ],
  [
    "Nothing is stopping you except the committee.",
    "The committee is you, wearing three hats."
  ],
  [
    "Try a different approach.",
    "The old approach has been put on gardening leave."
  ],
  [
    "Wait for a clearer reason.",
    "Vibes alone have failed the audit."
  ],
  [
    "Sure, why not?",
    "These are famously dangerous final words."
  ],
  [
    "Not until you've had a break.",
    "The break has been scheduled as an executive meeting."
  ],
  [
    "It can be imperfect.",
    "Perfection has been escorted out again."
  ],
  [
    "The answer is no-ish.",
    "The official term is 'enthusiastically reluctant.'"
  ],
  [
    "The answer is yes-ish.",
    "The official term is 'reluctantly enthusiastic.'"
  ],
  [
    "Put a pin in it.",
    "The pin is vintage and slightly haunted."
  ],
  [
    "A delightful possibility.",
    "Please retain your receipt from the cosmos."
  ],
  [
    "No. Save your energy.",
    "The Energy Department is down to one candle."
  ],
  [
    "Yes. Save some energy.",
    "The Energy Department recommends not using all the candles."
  ],
  [
    "Ask what happens if you don't.",
    "The consequences may be pleasantly boring."
  ],
  [
    "A small experiment is approved.",
    "The lab coat is optional; the curiosity isn't."
  ],
  [
    "Not in that form.",
    "The proposal has been returned with elegant handwriting."
  ],
  [
    "Give it a chance.",
    "The jury consists of one moth and a houseplant."
  ],
  [
    "Give yourself a chance.",
    "The moth and houseplant are cautiously optimistic."
  ],
  [
    "That sounds like a tomorrow question.",
    "Today's office has closed early."
  ],
  [
    "Yes, but skip the fanfare.",
    "The trumpets have been asked to whisper."
  ],
  [
    "No, but thank you for the drama.",
    "The Coven applauds the presentation, not the proposal."
  ],
  [
    "Maybe. Check the fine print.",
    "The fine print is hiding behind a decorative fern."
  ],
  [
    "Do what feels sustainable.",
    "The department of heroic overexertion is under renovation."
  ],
  [
    "A mysterious yes.",
    "The paperwork contains only a drawing of an owl."
  ],
  [
    "A suspicious no.",
    "The cube refuses to elaborate without counsel."
  ],
  [
    "You can revisit this later.",
    "The matter has been filed under 'not urgent, despite appearances.'"
  ],
  [
    "Go where the curiosity is.",
    "A small lantern has been issued for the journey."
  ],
  [
    "Only if the consequences are manageable.",
    "The risk committee has finally learned multiplication."
  ],
  [
    "Choose the version that makes you smile.",
    "The smile has passed preliminary inspection."
  ],
  [
    "It is not a competition.",
    "The scoreboard has been thrown into a pond."
  ],
  [
    "Yes, with excellent timing.",
    "Timing has not confirmed its attendance."
  ],
  [
    "No, with excellent timing.",
    "The exit music has already begun."
  ],
  [
    "This requires less thinking and more trying.",
    "The Think Tank is protesting outside."
  ],
  [
    "This requires less trying and more thinking.",
    "The Action Committee is sulking quietly."
  ],
  [
    "A provisional yes.",
    "The final signature belongs to a very slow snail."
  ],
  [
    "A provisional no.",
    "Appeals are accepted in invisible ink."
  ],
  [
    "Ask someone who knows the facts.",
    "The cube has briefly remembered humility."
  ],
  [
    "Use your own judgment.",
    "Our most terrifying recommendation yet."
  ],
  [
    "No need to decide this second.",
    "The clock has been placed on administrative leave."
  ],
  [
    "Yes. Take the first step.",
    "The staircase is not required to reveal all its secrets."
  ],
  [
    "No. Leave that door closed.",
    "The hinges have already begun gossiping."
  ],
  [
    "Open a different door.",
    "The keymaker is delighted to have a purpose."
  ],
  [
    "Proceed if it brings real joy.",
    "The Joy Department has unusually strict accounting."
  ],
  [
    "Not if it's only obligation talking.",
    "Obligation has a suspiciously loud voice."
  ],
  [
    "You are allowed to start over.",
    "The Reset Button is receiving a standing ovation."
  ],
  [
    "You are allowed to stop.",
    "The Exit Department has prepared a tasteful ribbon."
  ],
  [
    "An enthusiastic perhaps.",
    "The cube has mastered contradictory confidence."
  ],
  [
    "A very calm absolutely not.",
    "The rejection arrived accompanied by a lullaby."
  ],
  [
    "There is a middle option.",
    "The binary committee is furious."
  ],
  [
    "Why not try it once?",
    "The trial period includes no celestial warranties."
  ],
  [
    "Keep it simple.",
    "The complications have formed a queue outside."
  ],
  [
    "Keep the interesting part.",
    "The rest has been donated to a plot museum."
  ],
  [
    "Say yes to the possibility, not the pressure.",
    "Pressure has been denied entry to the ritual chamber."
  ],
  [
    "Say no to the pressure, not the possibility.",
    "The distinction has won a small academic prize."
  ],
  [
    "Reconsider the premise.",
    "The cube has discovered the question may be wearing a disguise."
  ],
  [
    "The outcome is not guaranteed. The attempt is yours.",
    "The prophecy department refuses to issue a tracking number."
  ],
  [
    "Perhaps after a snack.",
    "The kitchen committee claims this is evidence-based."
  ],
  [
    "Perhaps after some water.",
    "Hydration has submitted a remarkably persuasive memo."
  ],
  [
    "This could be unexpectedly lovely.",
    "The skeptics have requested better seating."
  ],
  [
    "This could be unexpectedly tedious.",
    "The skeptics are already taking notes."
  ],
  [
    "Yes, but don't make it a whole production.",
    "The stagehands are visibly relieved."
  ],
  [
    "No, and don't make it a whole production.",
    "The stagehands are still visibly relieved."
  ],
  [
    "The answer is wonderfully unclear.",
    "A fog machine has been hired without approval."
  ],
  [
    "Your first instinct deserves a hearing.",
    "Not a coronation. Just a hearing."
  ],
  [
    "Your second thought deserves a hearing.",
    "The first instinct has filed an objection."
  ],
  [
    "Choose the honest option.",
    "The costume department objects to such plain clothing."
  ],
  [
    "Choose the kinder option.",
    "The legal toad would like this entered into the minutes."
  ],
  [
    "Less urgency, more intention.",
    "The alarm bells have been replaced with tiny wind chimes."
  ],
  [
    "Less ceremony, more action.",
    "The paperwork has eaten its own tail."
  ],
  [
    "Yes, but make an exit plan.",
    "The Escape Department offers loyalty points."
  ],
  [
    "No, but keep the idea.",
    "Ideas are allowed to live in a drawer."
  ],
  [
    "The cube suggests a graceful pause.",
    "It has dramatically fainted onto a velvet cushion."
  ],
  [
    "The cube suggests a bold beginning.",
    "Someone has lit a ceremonial match. Responsibly."
  ],
  [
    "You'll know more after trying.",
    "The Information Department is tired of speculation."
  ],
  [
    "You'll know more after waiting.",
    "The Patience Department finally gets a speaking role."
  ],
  [
    "Take the path with room to breathe.",
    "The narrow hallway has failed inspection."
  ],
  [
    "Don't confuse interesting with necessary.",
    "The Museum of Tempting Distractions is open late."
  ],
  [
    "Don't confuse difficult with wrong.",
    "The Difficulty Department has an unfortunate reputation."
  ],
  [
    "The answer is: possibly, with biscuits.",
    "The biscuits are not a legally binding condition."
  ],
  [
    "Yes, but check your reasons.",
    "The Motive Inspector wears very tiny glasses."
  ],
  [
    "No, unless something important changes.",
    "The Change Committee will notify you by carrier pigeon."
  ],
  [
    "There is beauty in doing nothing.",
    "The cube is attempting to bill for this wisdom."
  ],
  [
    "Do the thing, then revise.",
    "The Editing Department is warming up its red pen."
  ],
  [
    "The cube grants an experimental yes.",
    "All experiments must be observed by a mildly concerned moth."
  ],
  [
    "The cube issues a temporary no.",
    "This ruling expires upon the arrival of new information."
  ],
  [
    "Maybe. The tea and coffee factions are divided.",
    "A beverage summit has been called."
  ],
  [
    "Maybe. Consult the weather inside your head.",
    "The forecast is symbolic and entirely unlicensed."
  ],
  [
    "Yes, but not at the cost of your peace.",
    "The Peace Department has veto power."
  ],
  [
    "No. Protect your delightful weirdness.",
    "The Normality Committee has been dismissed."
  ],
  [
    "This is a soft green light.",
    "Traffic control consists of a sleepy firefly."
  ],
  [
    "This is a very elegant red light.",
    "The signal is wearing pearls."
  ],
  [
    "An amber light. Proceed thoughtfully.",
    "The caution sign has been embroidered by hand."
  ],
  [
    "A yes, with a small asterisk.",
    "The asterisk is demanding its own office."
  ],
  [
    "A no, with a tiny loophole.",
    "The loophole is on a strict probationary period."
  ],
  [
    "Consider this your permission to be curious.",
    "The curiosity permit is valid indefinitely."
  ],
  [
    "Consider this your permission to rest.",
    "The rest permit has no expiry date."
  ],
  [
    "The cube recommends lowering the stakes.",
    "The Stakes Department is furious about the budget cut."
  ],
  [
    "The cube recommends raising the standards.",
    "The Bare Minimum Department has filed a grievance."
  ],
  [
    "The answer is yours to choose.",
    "The cube has finally remembered its job is entertainment."
  ]
];
let current=null,last=-1,spins=0,recent=[];
function random(max){if(window.crypto?.getRandomValues){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%max}return Math.floor(Math.random()*max)}
function draw(){const q=$('cube-question').value.trim();if(!q){$('cube-feedback').textContent='The cube requests an actual question. Telepathy has been removed from the budget.';return;}
let i=random(answers.length);for(let n=0;n<16&&recent.includes(i);n++)i=random(answers.length);if(recent.includes(i))i=(i+1)%answers.length;last=i;recent.push(i);if(recent.length>10)recent.shift();spins++;
current={question:q,answer:answers[i][0],aside:answers[i][1]};
$('cube-shape').classList.remove('rolling');void $('cube-shape').offsetWidth;$('cube-shape').classList.add('rolling');
$('cube-placeholder').classList.add('hidden');$('cube-result').classList.remove('hidden');$('cube-answer').textContent=current.answer;$('cube-aside').textContent=current.aside;
$('cube-feedback').textContent='Your answer has been issued. The cube is already denying responsibility.';
}
$('cube-roll').addEventListener('click',draw);
$('cube-copy').addEventListener('click',async()=>{if(!current)return;const s=`THE POCKET ARCANA · QUESTIONABLE DECISION CUBE\nQuestion: ${current.question}\nAnswer: ${current.answer}\n${current.aside}`;try{await navigator.clipboard.writeText(s);$('cube-feedback').textContent='Copied. The cube requests a tiny round of applause.'}catch{$('cube-feedback').textContent='Copy unavailable in this browser.'}});
function wrap(ctx,text,x,y,maxWidth,lineHeight){const words=text.split(/\s+/);let line='';for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);y+=lineHeight;line=word}else line=test}if(line){ctx.fillText(line,x,y);y+=lineHeight}return y}
$('cube-download').addEventListener('click',async()=>{if(!current)return;const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');const bg=g.createLinearGradient(0,0,0,1350);bg.addColorStop(0,'#faf0dd');bg.addColorStop(1,'#e5d1b3');g.fillStyle=bg;g.fillRect(0,0,1080,1350);g.strokeStyle='#957b61';g.lineWidth=3;g.strokeRect(46,45,988,1260);g.lineWidth=1;g.strokeRect(62,61,956,1228);
g.textAlign='center';g.fillStyle='#75364b';g.font='24px Georgia, serif';g.fillText('✦ THE POCKET ARCANA ✦',540,140);g.font='68px Georgia, serif';g.fillText('⬡',540,245);g.fillStyle='#30271f';g.font='bold 54px Georgia, serif';g.fillText('THE QUESTIONABLE',540,345);g.font='italic 52px Georgia, serif';g.fillText('DECISION CUBE',540,410);g.strokeStyle='#c3aa89';g.beginPath();g.moveTo(190,455);g.lineTo(890,455);g.stroke();g.fillStyle='#75364b';g.font='bold 23px Georgia,serif';g.fillText('THE QUESTION',540,520);g.fillStyle='#392d28';g.font='italic 32px Georgia, serif';let y=wrap(g,current.question,540,585,770,48);let answerY=Math.max(755,y+95);g.fillStyle='#75364b';g.font='bold 23px Georgia,serif';g.fillText('THE CUBE HAS SPOKEN',540,answerY);g.fillStyle='#30271f';g.font='bold 42px Georgia, serif';y=wrap(g,current.answer,540,answerY+75,820,58);g.fillStyle='#805b58';g.font='italic 28px Georgia, serif';wrap(g,current.aside,540,Math.max(y+55,1030),790,40);g.fillStyle='#826c59';g.font='italic 22px Georgia, serif';g.fillText('No fate was harmed in the making of this ruling.',540,1200);g.font='19px Georgia,serif';g.fillText('MADE IN THE POCKET ARCANA',540,1254);
try{await PocketExport.present(c,'pocket-arcana-decision-cube.png');$('cube-feedback').textContent='Your answer is ready. The cube has gone into witness protection.';}catch(err){console.error(err);$('cube-feedback').textContent='Could not prepare the answer image.';}});
})();
