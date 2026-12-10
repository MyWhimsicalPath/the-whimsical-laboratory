// Pocket Arcana v0.4 · original fictional comedy rulings; runs locally in the browser.
(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const rulings = {
    humanity: [
      'The accused are hereby sentenced to explaining a joke they did not understand, in front of everyone.',
      'The Coven has ruled in your favour. Unfortunately, humanity has appealed.',
      'The offending party shall henceforth find every doorway occupied by someone having an unnecessary conversation.',
      'The stars suggest patience. The Coven suggests a strongly worded sigh.',
      'An official notice has been issued. Humanity is expected to ignore it by Thursday.',
      "The accused have been invited to a seminar entitled Other People Also Exist. Attendance is compulsory. Comprehension is optional.",
      "The Coven recommends a meaningful pause followed by an eyebrow that has seen too much.",
      "A formal request for basic consideration has been submitted. It was returned marked Ambitious.",
      "The offending party must now listen to a story with no ending and twelve unnecessary characters.",
      "An apology has been ordered. The accused have supplied a weather forecast instead.",
      "The Council of Raised Eyebrows finds the evidence deeply unsurprising.",
      "The accused may continue speaking only after locating the point of their original sentence.",
      "The Coven has scheduled a public demonstration of the concept of taking turns.",
      "For their sentence, the accused must experience a conversation in which every answer begins with Actually.",
      "Your restraint has been entered into evidence. The judge would like to know how you managed it.",
      "The accused shall spend a week being interrupted by their own ringtone.",
      "Humanity has been issued a gentle reminder. Humanity has immediately asked to speak to the manager.",
      "An invisible velvet rope has been installed around your remaining patience.",
      "The offending party has been reassigned to the Department of Learning to Read the Room.",
      "The tribunal recognizes the ancient right to leave a conversation without announcing a reason.",
      "It is the finding of this Coven that volume is not, in fact, evidence.",
      "The accused have received a mirror and a set of instructions. Results are not expected.",
      "One dramatic side-eye has been authorized for immediate deployment.",
      "The Coven recommends diplomacy. Its definition of diplomacy is currently under investigation.",
      "The witness reports that nobody asked. The accused continued regardless.",
      "Your dignity has been returned by courier. The other parcel contained somebody else’s audacity.",
      "The Coven hereby appoints a houseplant as the more reasonable party.",
      "An emergency meeting of the Social Cues Committee has been called. No one noticed the invitation.",
      "The accused must now endure the full-length version of a story that begins You had to be there.",
      "The record shall show that you tried to be nice. The record is unusually detailed."
    ],
    work: [
      'This meeting could have been an email. The email could have been silence.',
      'The offending calendar invitation has been sentenced to two hundred years in the spam folder.',
      'The Coven hereby grants diplomatic immunity from unnecessary follow-up meetings.',
      'All slide transitions must now last the exact length of an awkward silence.',
      'The paperwork has been stamped URGENT and placed beneath a particularly indifferent cat.',
      "The agenda has been confiscated for containing no discernible agenda.",
      "The phrase circle back has been placed in a small locked cabinet.",
      "This matter has been escalated to the Committee for Unnecessary Escalations.",
      "The meeting minutes read: We met. Nothing moved. Biscuits were insufficient.",
      "All future action items must first prove they are actions.",
      "The Coven has approved a deadline extension for everyone except the person who invented the deadline.",
      "An official inquiry has found that the spreadsheet was innocent all along.",
      "The calendar has filed for emotional leave. Its application has been approved unanimously.",
      "The offending message has been returned to its sender with the instruction Please consult the previous message.",
      "The tribunal has ruled that Reply All is not a personality trait.",
      "All vague requests shall be accompanied by a map, a lantern and a definition of soon.",
      "The office printer has been declared an independent hostile state.",
      "The accused must rewrite the words quick question in their true historical length.",
      "The Department of Synergy has been dissolved for crimes against ordinary language.",
      "An entire committee has been formed to determine whether a committee was necessary.",
      "The phrase just a small change has been classified as a supernatural threat.",
      "The Coven has replaced the progress meeting with an actual opportunity to make progress.",
      "The project plan has been asked to stop pretending that optimism is a timeline.",
      "Every request labelled urgent must now explain whom it has personally offended.",
      "The official stamp reads APPROVED IN SPIRIT, DELAYED IN PRACTICE.",
      "The tribunal recommends a bold experimental technique known as finishing one thing.",
      "An email has been sentenced to remain a draft until it learns some manners.",
      "The responsible party shall be given a chair that squeaks only during presentations.",
      "The Coven wishes to remind management that adding more columns is not a strategy.",
      "The evidence suggests the problem is not a lack of meetings. The room has fallen silent."
    ],
    inconvenience: [
      'The universe has been fined three biscuits and a sincere apology.',
      'The responsible party is condemned to encounter a wet sleeve every time they wash their hands.',
      'Your complaint is valid. The moon requests that you stop sending it supporting documentation.',
      'The offending object shall disappear precisely when it is needed and reappear during cleaning.',
      'The Coven prescribes one cup of tea and a theatrical look toward the horizon.',
      "The offending inconvenience has been downgraded from catastrophe to deeply annoying.",
      "An emergency biscuit has been dispatched. It may arrive in crumbs.",
      "The universe offers store credit. The Coven recommends refusing it.",
      "The accused object shall spend the weekend searching for its own missing lid.",
      "One perfectly timed sigh has been issued in your name.",
      "The tribunal has ordered reality to try turning itself off and on again.",
      "The responsible sock has refused to identify its accomplice.",
      "The Coven would like to apologize on behalf of all doors that say PUSH while demanding PULL.",
      "An inconvenience of this magnitude deserves a commemorative teaspoon.",
      "The authorities have traced the trouble to a tiny gremlin with a clipboard.",
      "Your patience has been replenished by exactly one teaspoon. Use it wisely.",
      "The offending queue has been instructed to move at a speed visible to the naked eye.",
      "All tangled cables must report immediately to the Department of Unnecessary Knots.",
      "The tribunal accepts your complaint and offers you the last good parking space in a fictional town.",
      "One cursed zipper has been placed under house arrest.",
      "The responsible appliance has been asked whether it is doing this on purpose. It blinked twice.",
      "The stars advise a strategic snack before any further confrontation with reality.",
      "The Coven has issued you a temporary exemption from pretending this is fine.",
      "A missing object shall be returned immediately after you buy its replacement.",
      "The Department of Tiny Disasters has admitted that this one was entirely avoidable.",
      "The kettle has been appointed interim minister of improving the mood.",
      "An audit confirms that the last five minutes were unnecessarily complicated.",
      "The offending shoelace must attend mandatory lessons in commitment.",
      "Your complaint has been filed beneath WHY IS IT LIKE THIS in large red letters.",
      "The Coven prescribes a dramatic eye roll and a change of scenery, in either order."
    ],
    existential: [
      'Your grievance has been referred to the Department of Things That Should Not Be Like This. They are overwhelmed.',
      'The stars have been consulted. They have requested annual leave.',
      'The Coven has examined the evidence and concluded that reality is poorly managed.',
      'No one knows what is going on. Several officials are pretending otherwise.',
      'The abyss has acknowledged your message with a thumbs-up reaction.',
      "The meaning of everything has been postponed until after lunch.",
      "An official search for certainty has located a very confident pigeon.",
      "The abyss has agreed to a mediation session but insists on bringing its own chair.",
      "The universe has submitted its resignation. Nobody knows who will cover the shift.",
      "The Council of Unanswered Questions has elected a question mark as chairperson.",
      "The stars have been rearranged. The instructions are still missing.",
      "The Coven cannot explain the situation but has prepared a beautifully embossed folder.",
      "An unexpected plot twist has been approved. The writers deny knowing what happens next.",
      "The oracle requests that you stop asking reality for a coherent user manual.",
      "The universe maintains that this is character development. Its evidence is flimsy.",
      "Your existential complaint has been forwarded to a philosopher and a very tired cat.",
      "The Committee on What Exactly Is Happening has failed to reach quorum.",
      "The stars suggest embracing uncertainty. The filing cabinet suggests labelling it first.",
      "An emergency lantern has been issued for the latest philosophical rabbit hole.",
      "The abyss has left you on read. This is apparently a sign of professional respect.",
      "The Coven has concluded that not every mystery requires a spreadsheet.",
      "Reality has been summoned as a witness. Reality sent a representative called Coincidence.",
      "Your sense of wonder has been renewed for another fiscal quarter.",
      "An existential loophole has been discovered. Naturally, someone has turned it into paperwork.",
      "The tribunal finds the concept of normal insufficiently defined.",
      "One suspiciously meaningful coincidence has been added to the case file.",
      "The moon has declined to provide closure but has supplied excellent lighting.",
      "The answer is unavailable. The question, however, has won an award.",
      "The Department of Unfinished Narratives recommends leaving the door slightly ajar.",
      "The Coven hereby grants you permission to be a work in progress without issuing a progress report."
    ]

  };
  const categories = {humanity:'Humanity behaving suspiciously',work:'Meetings & administrative crimes',inconvenience:'Everyday inconveniences',existential:'Unclassified existential nonsense'};
  let current = null, lastIndex = {};
  function showDepartment(name){
    const apothecary = name === 'apothecary';
    ['apothecary-intro','apothecary-workspace','apothecary-archive'].forEach(id => get(id).classList.toggle('hidden',!apothecary));
    get('coven-department').classList.toggle('hidden',name !== 'coven');
    get('oracle-department').classList.toggle('hidden',name !== 'oracle');
    get('cube-department').classList.toggle('hidden',name !== 'cube');
    document.querySelectorAll('.dept-tab').forEach(button => {const active=button.dataset.department===name;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
    window.scrollTo({top:0,behavior:'smooth'});
  }
  document.querySelectorAll('.dept-tab').forEach(b=>b.addEventListener('click',()=>showDepartment(b.dataset.department)));
  get('complaint-text').addEventListener('input',()=>{get('complaint-count').textContent=`${get('complaint-text').value.length} / 420`;});
  function selectRuling(category){
    const arr=rulings[category];let index=Math.floor(Math.random()*arr.length);
    if(arr.length>1&&index===lastIndex[category])index=(index+1)%arr.length;
    lastIndex[category]=index;return arr[index];
  }
  function displayVerdict(){
    if(!current)return;
    get('verdict-placeholder').classList.add('hidden');get('verdict-result').classList.remove('hidden');
    get('verdict-title').textContent='The Coven has spoken';get('quoted-complaint').textContent='“'+current.complaint+'”';
    get('case-ref').textContent='DOSSIER 006-B · '+categories[current.category].toUpperCase();
    get('ruling').textContent=current.ruling;get('coven-feedback').textContent='';
  }
  get('submit-grievance').addEventListener('click',()=>{
    const complaint=get('complaint-text').value.trim();
    if(!complaint){get('complaint-text').focus();return;}
    const category=get('complaint-category').value;
    current={category,complaint,ruling:selectRuling(category)};
    displayVerdict();
  });
  get('appeal-verdict').addEventListener('click',()=>{
    if(!current)return;current.ruling=selectRuling(current.category);displayVerdict();
    get('coven-feedback').textContent='Appeal processed. The verdict has been reconsidered with minimal professionalism.';
  });
  get('bottle-grievance').addEventListener('click',()=>{
    if(!current)return;
    showDepartment('apothecary');
    // Use the existing recipe system, rather than maintaining a second jar engine.
    if(typeof setRecipe==='function')setRecipe('protection');
    get('jar-name').value='Filed Under: Mild Annoyances';
    get('jar-wish').value=current.complaint.slice(0,240);
    get('wax-color').value='#812f45';
    if(typeof render==='function')render();
    get('recipe-note').textContent='Official Coven recipe: rosemary, salt and black tourmaline. Complaint included. Cork at your own risk.';
    get('feedback').textContent='The complaint is now a paper slip in your jar. Cork and seal it, then download your keepsake. ✧';
    get('apothecary-workspace').scrollIntoView({behavior:'smooth',block:'start'});
  });
  function wrapLines(ctx, text, maxWidth){
    const lines=[]; for(const paragraph of String(text).split('\n')){
      let line='';for(const word of paragraph.split(/\s+/)){
        const candidate=line?line+' '+word:word;
        if(ctx.measureText(candidate).width>maxWidth&&line){lines.push(line);line=word;}else{line=candidate;}
      }lines.push(line);
    }return lines;
  }
  async function downloadImage(canvas,filename){
    try{await PocketExport.present(canvas,filename);
      get('coven-feedback').textContent='Your verdict is ready. The Coven accepts no responsibility for spontaneous smugness.';
    }catch(error){console.error(error);get('coven-feedback').textContent='The verdict image could not be prepared.'}
  }
  function drawCovenSkull(ctx,x,y){
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=.22;ctx.strokeStyle='#8b744f';ctx.fillStyle='#8b744f';ctx.lineWidth=5;
    // crossed bones, then an antique ink-style skull (never an emoji font glyph)
    for(const angle of [-.65,.65]){ctx.save();ctx.rotate(angle);ctx.beginPath();ctx.roundRect(-8,-51,16,102,7);ctx.fill();ctx.restore()}
    ctx.beginPath();ctx.ellipse(0,-12,39,43,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#eadbc2';for(const eye of [-15,15]){ctx.beginPath();ctx.ellipse(eye,-8,9,12,0,0,Math.PI*2);ctx.fill()}
    ctx.beginPath();ctx.moveTo(0,7);ctx.lineTo(-7,20);ctx.lineTo(7,20);ctx.closePath();ctx.fill();
    ctx.fillStyle='#8b744f';ctx.fillRect(-21,22,42,19);ctx.strokeStyle='#eadbc2';ctx.lineWidth=2;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*10,26);ctx.lineTo(i*10,39);ctx.stroke()}
    ctx.restore();
  }
  get('download-verdict').addEventListener('click',()=>{
    if(!current)return;
    const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    const bg=ctx.createLinearGradient(0,0,1080,1350);bg.addColorStop(0,'#fbf2e1');bg.addColorStop(1,'#e5d1b3');ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);
    ctx.strokeStyle='#8c6b50';ctx.lineWidth=3;ctx.strokeRect(40,40,1000,1270);ctx.lineWidth=1;ctx.strokeRect(59,59,962,1232);
    ctx.textAlign='center';ctx.fillStyle='#75364b';ctx.font='36px Georgia, serif';ctx.fillText('✦  ☾  ✦',540,140);
    ctx.font='20px Georgia, serif';ctx.fillText('THE POCKET ARCANA',540,205);
    ctx.fillStyle='#332923';ctx.font='bold 59px Georgia, serif';ctx.fillText("THE COVEN'S",540,295);ctx.font='italic 52px Georgia, serif';ctx.fillText('Complaints Department',540,365);
    ctx.fillStyle='#795b48';ctx.font='20px Georgia, serif';ctx.fillText('FORM C-01  ·  OFFICIAL RULING',540,440);
    ctx.strokeStyle='#b49b7b';ctx.beginPath();ctx.moveTo(160,480);ctx.lineTo(920,480);ctx.stroke();
    ctx.fillStyle='#763447';ctx.font='bold 21px Georgia, serif';ctx.fillText('YOUR GRIEVANCE',540,540);
    ctx.fillStyle='#4b3b32';ctx.font='italic 28px Georgia, serif';
    let lines=wrapLines(ctx,'“'+current.complaint+'”',780);let y=597;
    const maxComplaintLines=9;
    if(lines.length>maxComplaintLines)lines=[...lines.slice(0,maxComplaintLines-1),lines[maxComplaintLines-1]+'…'];
    for(const line of lines){ctx.fillText(line,540,y);y+=37;}
    const ruleY=Math.max(715,y+38);ctx.strokeStyle='#b49b7b';ctx.beginPath();ctx.moveTo(290,ruleY);ctx.lineTo(790,ruleY);ctx.stroke();
    ctx.fillStyle='#763447';ctx.font='bold 21px Georgia, serif';ctx.fillText('THE OFFICIAL VERDICT',540,ruleY+63);
    ctx.fillStyle='#3e292c';ctx.font='bold 35px Georgia, serif';
    y=ruleY+123;const verdictLines=wrapLines(ctx,current.ruling,760);
    for(const line of verdictLines){ctx.fillText(line,540,y);y+=49;}
    drawCovenSkull(ctx,540,1160);
    ctx.fillStyle='#785b4d';ctx.font='italic 18px Georgia, serif';ctx.fillText('Resolved to the Coven’s satisfaction. Yours is not guaranteed.',540,1250);
    downloadImage(canvas,'coven-verdict-'+Date.now()+'.png');
  });
})();
