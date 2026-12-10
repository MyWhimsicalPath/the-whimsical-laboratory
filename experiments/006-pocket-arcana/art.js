// Pocket Arcana illustrated ingredient library — all original, editable SVG paths.
// You can replace an illustration here later with your own drawing.
// Illustrations use a 64×64 coordinate system and no emoji or external images.
const ink='#635244', green='#6a805e', pale='#e6d7b4';
const stem=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${ink}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
const leaf=(x,y,r=0,c=green,s=1)=>`<path d="M0 0 Q-10 -10 0 -19 Q10 -10 0 0Z" fill="${c}" stroke="${ink}" stroke-width="1.2" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/><path d="M0 -2V-16" stroke="#d5dfb2" opacity=".55" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
const petal=(x,y,r,c,s=1)=>`<path d="M0 0 Q-12 -12 -3 -20 Q6 -24 11 -16 Q14 -8 0 0Z" fill="${c}" stroke="${ink}" stroke-width="1" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
// A recognisable faceted lozenge/diamond silhouette, shared by every quartz variety.
const gem=(c)=>`<path d="M32 6 L49 25 L32 57 L15 25 Z" fill="${c}" stroke="${ink}" stroke-width="1.8"/><path d="M15 25 L49 25 M23 15 L26 25 L32 57 M41 15 L38 25 L32 57" fill="none" stroke="#fff8ec" opacity=".8" stroke-width="1.35"/><path d="M26 25 L38 25 L32 57Z" fill="#fff" opacity=".22"/>`;
const star=(cx,cy,r)=>`<path d="${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.46:r;return (i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(2)+' '+(cy+Math.sin(a)*rr).toFixed(2)}).join(' ')}Z" fill="#d5ac57" stroke="${ink}" stroke-width="1.1"/>`;
const ART={
 lavender:`${stem(31,56,31,16)}${leaf(31,49,-55,'#789477',.75)}${leaf(31,44,55,'#789477',.65)}${Array.from({length:8},(_,i)=>`<ellipse cx="${i%2?34:28}" cy="${14+i*4.2}" rx="4.7" ry="3.6" fill="${i%3===0?'#ab93cc':'#8674a8'}" stroke="${ink}" stroke-width=".65"/>`).join('')}`,
 rose:`<g transform="rotate(-10 32 32)">
   <path d="M11 45 Q6 27 21 18 Q32 17 33 33 Q30 44 14 49Z" fill="#be5167" stroke="${ink}" stroke-width="1.1"/>
   <path d="M22 18 Q28 6 44 14 Q53 24 44 39 Q33 36 22 18Z" fill="#e28c9a" stroke="${ink}" stroke-width="1.1"/>
   <path d="M32 44 Q32 32 45 30 Q59 31 56 48 Q43 60 32 44Z" fill="#a93e5c" stroke="${ink}" stroke-width="1.1"/>
   <path d="M15 40 Q18 28 24 26 M30 19 Q40 18 45 26 M38 45 Q46 39 52 41" fill="none" stroke="#f9c5c6" stroke-width="1.35" stroke-linecap="round" opacity=".8"/>
  </g>`,
 chamomile:`${Array.from({length:11},(_,i)=>`<ellipse cx="32" cy="16" rx="5.1" ry="12" fill="#f5ebcd" stroke="${ink}" stroke-width=".75" transform="rotate(${i*360/11} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="10" fill="#d6ae47" stroke="${ink}" stroke-width="1.1"/>${Array.from({length:6},(_,i)=>`<circle cx="${29+i%3*3}" cy="${29+Math.floor(i/3)*4}" r=".8" fill="#8b6b34"/>`).join('')}`,
 jasmine:`${Array.from({length:5},(_,i)=>petal(32,33,i*72,'#fff5da',1.02)).join('')}<circle cx="32" cy="33" r="5" fill="#d8b15c" stroke="${ink}" stroke-width=".8"/>`,
 rosemary:`${stem(20,56,42,8)}${Array.from({length:8},(_,i)=>`${leaf(25+i*2.15,47-i*5.2,-50,'#647b68',.60)}${leaf(25+i*2.15,47-i*5.2,50,'#8fa086',.60)}`).join('')}`,
 basil:`${stem(32,56,32,12)}${leaf(32,46,-45,'#62915d',1.07)}${leaf(32,39,45,'#87a56b',1.15)}${leaf(32,27,0,'#6e995c',1.12)}`,
 bay:`${leaf(33,53,-14,'#819264',2.45)}<path d="M32 52q-2-26 8-42" stroke="#f1e7a9" stroke-width="1.4" fill="none"/>`,
 cinnamon:`<g transform="rotate(-20 32 32)"><rect x="14" y="18" width="17" height="33" rx="5" fill="#ab754c" stroke="${ink}" stroke-width="1.4"/><rect x="31" y="12" width="17" height="37" rx="5" fill="#c18f61" stroke="${ink}" stroke-width="1.4"/><ellipse cx="22.5" cy="18" rx="8.5" ry="4" fill="#e6c39b" stroke="${ink}" stroke-width="1"/><ellipse cx="39.5" cy="12" rx="8.5" ry="4" fill="#e6c39b" stroke="${ink}" stroke-width="1"/><path d="M19 18q3-4 6 0q-2 2-4 0M36 12q3-4 6 0q-2 2-4 0" stroke="#94613f" fill="none" stroke-width="1.4"/></g>`,
 salt:`<path d="M11 46Q18 32 29 32Q39 25 53 46Z" fill="#e8e7de" stroke="${ink}" stroke-width="1.4"/>${Array.from({length:9},(_,i)=>`<polygon points="0,-4 4,0 0,4 -4,0" fill="${i%2?'#fff':'#cbd5cf'}" stroke="#afa99c" stroke-width=".7" transform="translate(${18+i%5*7} ${34+Math.floor(i/5)*7}) scale(.6)"/>`).join('')}`,
 rice:`${Array.from({length:11},(_,i)=>`<ellipse cx="${15+(i*19)%36}" cy="${40-Math.floor(i/5)*7}" rx="7" ry="2.8" fill="#f3e5bf" stroke="${ink}" stroke-width=".85" transform="rotate(${i*32-55} ${15+(i*19)%36} ${40-Math.floor(i/5)*7})"/>`).join('')}`,
 cloves:`${[[-12,8],[6,0],[19,12],[-5,-12]].map(([x,y])=>`<g transform="translate(${32+x} ${31+y}) rotate(${x+y})"><path d="M0 0V15" stroke="#6e4b39" stroke-width="3.4" stroke-linecap="round"/><path d="M-6 0Q-5-7 0-5Q5-7 6 0Q3 5 0 2Q-4 5-6 0" fill="#8b6045" stroke="${ink}" stroke-width="1"/></g>`).join('')}`,
 rosequartz:gem('#e5a5b1'), amethyst:gem('#9c80bd'), clearquartz:gem('#d7e5df'), tourmaline:gem('#45444b')
};
function ingredientDrawing(id,cls=''){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="${cls}" aria-hidden="true">${ART[id]||star(32,32,20)}</svg>`}
