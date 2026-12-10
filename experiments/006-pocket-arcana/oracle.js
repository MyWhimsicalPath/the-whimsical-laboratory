// Pocket Arcana v0.5 — small blessings, unreasonable footnotes. Entirely local.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const blessings = [
  "May you find a quiet moment that belongs entirely to you.",
  "May one small, unexpected thing go beautifully right.",
  "May you have the courage to begin before you know exactly how.",
  "May you say no without writing a seventeen-page explanation.",
  "May you enjoy something today without needing to turn it into an achievement.",
  "May your plans leave room for a delightful accident.",
  "May you choose one lovely thing just because you want it.",
  "May something ordinary surprise you with its beauty.",
  "May your mind feel lighter by the end of the day.",
  "May the next step be enough, even if the whole path remains a mystery.",
  "May you receive a kindness you did not have to ask for.",
  "May you put down one burden that was never yours to carry.",
  "May an imperfect attempt become something you feel proud of.",
  "May you laugh loudly at least once today.",
  "May you give yourself a little more kindness than usual.",
  "May a lovely idea find you before your second cup of tea.",
  "May you trust your curiosity even when it takes the scenic route.",
  "May your next small attempt surprise you in a pleasant way.",
  "May you have enough energy for what matters and none for needless drama.",
  "May something stubbornly complicated turn out to be simpler than it looks.",
  "May you find a reason to take the long way home.",
  "May a kind word arrive at precisely the right moment.",
  "May your favourite song find you when you need it.",
  "May you make room for a beautifully useless delight.",
  "May you recognize one tiny victory that deserves a celebration.",
  "May you have the courage to change your mind without apologizing for growing.",
  "May your next conversation contain a wonderful surprise.",
  "May a forgotten book remind you why you loved it.",
  "May your imagination misbehave in the best possible way.",
  "May you feel at home in a small ordinary moment.",
  "May you find a way to turn an interruption into an adventure.",
  "May you stop negotiating with a task that only needs ten minutes.",
  "May something gentle interrupt an unnecessarily serious day.",
  "May you give an unfinished idea a kinder second chance.",
  "May you find the perfect words after a long, thoughtful pause.",
  "May your laughter be louder than your doubts for a little while.",
  "May you notice a detail everyone else walked past.",
  "May you make one brave, beautifully imperfect choice.",
  "May your plans contain a little breathing room.",
  "May you stumble across a fascinating question.",
  "May you feel proud of a thing nobody else knows you did.",
  "May an old worry shrink to a more manageable size.",
  "May you discover that rest can be an interesting activity.",
  "May you be pleasantly surprised by your own resourcefulness.",
  "May the next page of your story have excellent dialogue.",
  "May a small kindness turn into a memorable moment.",
  "May you find a reason to use your favourite pen.",
  "May you feel a little less obligated to explain yourself.",
  "May you do something playful without documenting it.",
  "May the day give you one delightful thing to keep."
];
  const footnotes = [
  "Your 37 open browser tabs have requested a team-building retreat. Management has declined.",
  "Your good fortune has been approved. The Coven has misplaced the paperwork, but insists this is a positive sign.",
  "Destiny called. You missed it while researching the history of spoons. It will try again.",
  "The Protective Office has issued you one complimentary raised eyebrow. Use responsibly.",
  "Your productivity report has been shredded by the Department of Having a Nice Time.",
  "The stars are aligned. None of the staff are. We are calling this progress.",
  "Your request for joy has been escalated to senior management. Senior management is a moth.",
  "The Coven recommends looking closely. Not at the suspicious stain on the ceiling, however.",
  "A committee has been formed to reduce unnecessary committees. They are scheduling a meeting.",
  "The Department of Knowing Everything has closed due to an embarrassing shortage of knowing.",
  "The miracle may arrive disguised as a snack. Please do not interrogate it.",
  "The Coven has reassigned your unnecessary worries to a decorative gargoyle. He looks thrilled.",
  "Perfection has been asked to leave the premises. It was being insufferable.",
  "The universe has submitted a joke. Legal requests that we clarify it was not very good.",
  "Self-criticism has been placed on unpaid leave. It has already sent six emails.",
  "The Bureau of Miracles is running behind. Its only employee is a very determined snail.",
  "Your enthusiasm has been declared a public hazard. Please continue responsibly.",
  "The moon has reviewed your schedule and would like to know who authorized all that.",
  "All unnecessary drama must now be submitted in triplicate to the Department of Absolutely Not.",
  "Your inner critic has been asked for identification. It produced a crumpled parking ticket.",
  "The Department of Common Sense is closed for renovations. Nobody noticed.",
  "A small victory has been spotted. The Coven recommends an unreasonable amount of applause.",
  "The universe has sent a confirmation email. It is, naturally, in the spam folder.",
  "Your application to be a mysterious figure in a library has been approved unanimously.",
  "The Office of Lost Motivation is offering biscuits instead of explanations.",
  "The stars considered a dramatic reveal, then remembered the budget.",
  "Your emotional support stationery has requested a larger desk.",
  "The Coven insists there is a plan. The plan is written on a napkin in disappearing ink.",
  "The protective gargoyle has asked whether this counts as overtime.",
  "A suspiciously optimistic pigeon has been placed in charge of correspondence.",
  "The Oracle can neither confirm nor deny that the tea leaves are gossiping.",
  "Your calendar has been summoned to a disciplinary hearing.",
  "The Department of Tiny Joys has found your file. It was under a very large cake.",
  "Your destiny has requested a less complicated forwarding address.",
  "The universe has filed a motion to make Tuesdays optional.",
  "The annual audit revealed seventeen missing pencils and one extremely confident moth.",
  "Your existential crisis has been downgraded to a curious afternoon.",
  "The Coven has appointed a spider as head of infrastructure. Web development is going well.",
  "An unsolicited opinion has been returned to its sender, unopened.",
  "All dramatic sighs must be logged with the Office of Atmospheric Conditions.",
  "The moon has refused to attend another meeting about moonlight.",
  "The Bureau of Coincidences insists this was a carefully planned accident.",
  "Your unfinished projects have formed a book club. Nobody has finished the first chapter.",
  "The Office of Good Intentions has run out of envelopes, but not opinions.",
  "The universe would like you to stop asking whether the sign is a sign.",
  "The Coven recommends a walk. The couch has submitted a formal objection.",
  "Your mysterious aura has been temporarily replaced by a very practical cardigan.",
  "All requests for instant enlightenment must be filed before lunch.",
  "The Bureau of Fate has changed its password to something it cannot remember.",
  "Your courage has been issued a tiny cape. It is refusing to take it off.",
  "The Department of Overthinking has been given a puzzle with three missing pieces.",
  "The stars are attempting a group project. Expectations remain low.",
  "The Coven has found a loophole in the laws of productivity: apparently you can just enjoy things.",
  "An owl has been appointed interim treasurer. All funds are now in shiny objects.",
  "Your latest idea has escaped containment. The laboratory will not be pressing charges.",
  "The Committee on Mild Annoyances recommends a ceremonial eye roll.",
  "The prophecy arrived folded into a paper aeroplane and missed the desk.",
  "The universe has asked for a moment to compose a more convincing explanation.",
  "The Department of Grand Gestures has been overruled by a single excellent biscuit.",
  "The Coven is testing a new spell for patience. Results are taking forever.",
  "The celestial filing cabinet has jammed. Please enjoy the unexpected suspense.",
  "The Office of Unreasonable Expectations has been reduced to a broom cupboard.",
  "The stars were going to send a raven, but it called in sick.",
  "The Department of Distractions has accidentally completed a useful task.",
  "Your secret superpower is apparently remembering obscure facts at extremely inconvenient times.",
  "The moonlit committee has recommended tea. The sunlit committee insists on coffee.",
  "The Coven has declared a national holiday for people who started something anyway.",
  "The oracle received your question and has responded with a very meaningful shrug.",
  "Your collection of possibilities has exceeded the approved storage limit.",
  "The Bureau of Happy Accidents has proudly misplaced its own headquarters.",
  "The universe would like to remind you that dramatic entrances are not mandatory.",
  "A very serious wizard has been caught giggling at a completely ordinary spoon.",
  "The paperwork is stamped APPROVED, although nobody can read the handwriting.",
  "The Department of Worrying in Advance has been dissolved for lack of useful results.",
  "The Coven has voted to let this be a little easier than expected."
];
  const titles = ["The Overworked Moon", "The Golden Door", "The Curious Star", "The Guardian of Boundaries", "The Idle Witch", "The Slightly Tired Oracle", "The Tiny Rebellion", "The Keeper of Little Things", "The Unnecessary Committee", "The Patient Lantern", "The Very Modest Miracle", "The Liberated Afternoon", "The Department of Beginnings", "The Unexpected Giggle", "The Gentle Revolt", "The Velvet Moth", "The Midnight Filing Cabinet", "The Tea Leaf Tribunal", "The Wandering Key", "The Office of Small Wonders"];
  const symbols=['☾','✧','✦','☼','✺','✶'];
  const storageKey='pocket-arcana-oracle-personal-v2';
  let selected=null;
  const randomInt=max=>{if(window.crypto?.getRandomValues){const n=new Uint32Array(1);window.crypto.getRandomValues(n);return n[0]%max;}return Math.floor(Math.random()*max);};
  const localDay=() => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
  function show(entry){selected=entry;$('oracle-unopened').classList.add('hidden');$('oracle-opened').classList.remove('hidden');$('oracle-symbol').textContent=entry.symbol;$('oracle-card-title').textContent=entry.title;$('oracle-blessing').textContent=entry.blessing;$('oracle-joke').textContent=entry.joke;$('oracle-draw').textContent='✦ Draw another message';}
  function draw(){
    const previous=selected?.pair;let pair=randomInt(blessings.length*footnotes.length);
    if(pair===previous)pair=(pair+1)% (blessings.length*footnotes.length);
    const b=Math.floor(pair/footnotes.length),j=pair%footnotes.length;
    const title=titles[randomInt(titles.length)];const symbol=symbols[randomInt(symbols.length)];
    const entry={pair,title,symbol,blessing:blessings[b],joke:footnotes[j]};show(entry);
    try{localStorage.setItem(storageKey,JSON.stringify(entry));}catch{}
    $('oracle-feedback').textContent='Your very own dispatch has arrived. The Coven denies choosing favourites.';
  }
  $('oracle-date').textContent='3,750 possible messages · yours is drawn at random';
  $('oracle-draw').addEventListener('click',draw);
  try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null');if(saved&&typeof saved.blessing==='string'&&typeof saved.joke==='string')show(saved);}catch{}
  $('oracle-copy').addEventListener('click',async()=>{if(!selected)return;const s=`THE POCKET ARCANA · DAILY DOSE OF DUBIOUS MAGIC\n${selected.title}\n\n${selected.blessing}\n\n${selected.joke}`;try{await navigator.clipboard.writeText(s);$('oracle-feedback').textContent='Copied. The Coven expects proper attribution and possibly biscuits.'}catch{$('oracle-feedback').textContent='Copy unavailable in this browser; you can select the words above instead.'}});
  function wrap(ctx,text,x,y,maxWidth,lineHeight){const words=text.split(/\s+/);let line='';for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);y+=lineHeight;line=word}else line=test}if(line){ctx.fillText(line,x,y);y+=lineHeight}return y}
  $('oracle-download').addEventListener('click',async()=>{
    if(!selected)return;const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');
    const bg=g.createLinearGradient(0,0,0,1350);bg.addColorStop(0,'#faf0dd');bg.addColorStop(1,'#e5d1b3');g.fillStyle=bg;g.fillRect(0,0,1080,1350);
    g.strokeStyle='#957b61';g.lineWidth=3;g.strokeRect(46,45,988,1260);g.lineWidth=1;g.strokeRect(62,61,956,1228);
    g.textAlign='center';g.fillStyle='#75364b';g.font='24px Georgia, serif';g.fillText('✦  THE POCKET ARCANA  ✦',540,140);
    g.font='56px Georgia, serif';g.fillText(selected.symbol,540,252);g.fillStyle='#30271f';g.font='bold 59px Georgia, serif';let y=wrap(g,selected.title,540,354,840,72);
    g.strokeStyle='#c3aa89';g.beginPath();g.moveTo(230,y+20);g.lineTo(850,y+20);g.stroke();
    g.fillStyle='#75364b';g.font='bold 22px Georgia, serif';g.fillText('A LITTLE GOODNESS',540,y+90);
    g.fillStyle='#392d28';g.font='italic 35px Georgia, serif';y=wrap(g,selected.blessing,540,y+153,780,49);
    g.strokeStyle='#c3aa89';g.beginPath();g.moveTo(230,y+45);g.lineTo(850,y+45);g.stroke();
    g.fillStyle='#75364b';g.font='bold 22px Georgia, serif';g.fillText('THE UNHINGED FOOTNOTE',540,y+112);
    g.fillStyle='#5e3846';g.font='bold 31px Georgia, serif';y=wrap(g,selected.joke,540,y+177,805,44);
    g.fillStyle='#8c725b';g.font='italic 23px Georgia, serif';g.fillText('Filed with affection and questionable authority.',540,1201);
    g.font='18px Georgia, serif';g.fillText('YOUR DOSE OF DUBIOUS MAGIC',540,1254);
    try{await PocketExport.present(c,`pocket-arcana-my-oracle-${localDay()}.png`);$('oracle-feedback').textContent='Your letter is ready. The stars request a five-star review.';}catch(err){console.error(err);$('oracle-feedback').textContent='Could not prepare your Oracle letter.';}
  });
})();
