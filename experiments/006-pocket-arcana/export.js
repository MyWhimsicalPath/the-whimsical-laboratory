/* Shared image export: desktop download; on iOS, allow native photo sharing or long-press Save Image. */
(function(){
  'use strict';
  let pending=null,previewUrl=null;
  const dialog=document.getElementById('image-export-dialog');
  const img=document.getElementById('export-image-preview');
  const shareBtn=document.getElementById('export-share');
  const fileBtn=document.getElementById('export-download-file');
  const note=document.getElementById('export-message');
  function isMobileApple(){return /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
  function downloadBlob(blob,filename){
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  async function canvasBlob(canvas){
    return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Could not create PNG.')),'image/png'));
  }
  async function present(canvas,filename){
    const blob=await canvasBlob(canvas);
    if(!isMobileApple()){downloadBlob(blob,filename);return 'downloaded';}
    pending={blob,filename};
    if(previewUrl)URL.revokeObjectURL(previewUrl);
    previewUrl=URL.createObjectURL(blob);img.src=previewUrl;
    note.textContent='Tip: touch and hold the preview image, then choose Save to Photos / Save Image. On a published HTTPS site, the Share button can use the native share sheet.';
    shareBtn.disabled=false;
    shareBtn.textContent='Share / Save to Photos';
    dialog.showModal();dialog.scrollTop=0;document.documentElement.classList.add('export-open');return 'preview';
  }
  function close(){document.documentElement.classList.remove('export-open');dialog.close();pending=null;img.removeAttribute('src');if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}}
  document.getElementById('export-dialog-close').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  dialog.addEventListener('close',()=>{document.documentElement.classList.remove('export-open');if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}pending=null});
  fileBtn.addEventListener('click',()=>{if(!pending)return;downloadBlob(pending.blob,pending.filename);note.textContent='PNG download requested. On iPhone, check Safari Downloads or the Files app. To save in Photos instead, touch and hold the preview image.';});
  shareBtn.addEventListener('click',async()=>{
    if(!pending)return;
    const file=new File([pending.blob],pending.filename,{type:'image/png'});
    if(!navigator.share || !navigator.canShare || !navigator.canShare({files:[file]})){
      note.textContent='Native sharing is unavailable on this local HTTP page. Touch and hold the image above and choose Save to Photos / Save Image. You can also tap the image to open it separately.';
      return;
    }
    try{await navigator.share({files:[file]});note.textContent='Shared! You can also save this image to Photos from the share sheet.'}
    catch(e){if(e.name!=='AbortError')note.textContent='Sharing was unavailable. Touch and hold the image and choose Save to Photos.'}
  });
  img.addEventListener('click',()=>{if(!previewUrl)return;const w=window.open(previewUrl,'_blank');if(!w)note.textContent='Pop-up blocked. Touch and hold this image instead, then choose Save to Photos.';});
  window.PocketExport={present};
})();
