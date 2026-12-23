const MAX_SIDE=4000;let heicPromise;
export async function decodePhoto(file){
 if(!file)throw new Error('Choose a photo first.');let bitmap;
 try{bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});}catch{bitmap=await loadImage(file);}
 if(!bitmap&&await isHeic(file)){const converted=await convertHeic(file);try{bitmap=await createImageBitmap(converted,{imageOrientation:'from-image'});}catch{bitmap=await loadImage(converted);}}
 if(!bitmap)throw new Error(`Could not open ${file.name||'this photo'}. Try a JPG or PNG.`);
 const factor=Math.min(1,MAX_SIDE/Math.max(bitmap.width||bitmap.naturalWidth,bitmap.height||bitmap.naturalHeight));
 const w=Math.round((bitmap.width||bitmap.naturalWidth)*factor),h=Math.round((bitmap.height||bitmap.naturalHeight)*factor);let source=bitmap;
 if(factor<1){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bitmap,0,0,w,h);bitmap.close?.();source=c;}
 return{source,width:w,height:h};
}
export async function openPhoto(file){
 const decoded=await decodePhoto(file);
 return{id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,file,name:file.name||'Photo',...decoded,rotation:0,frames:{},thumb:null,thumbUrl:null,exportUrl:null};
}
async function loadImage(file){return new Promise(resolve=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);resolve(img);};img.onerror=()=>{URL.revokeObjectURL(url);resolve(null);};img.src=url;});}
async function isHeic(file){if(/hei[cf]/i.test(file.type)||/\.(heic|heif)$/i.test(file.name||''))return true;if(file.size<12)return false;const head=new TextDecoder().decode(await file.slice(4,12).arrayBuffer());return /^ftyp(heic|heix|hevc|hevx|heim|heis|mif1|msf1)/.test(head);}
async function convertHeic(file){if(!heicPromise)heicPromise=import('../../assets/lib/heic-loader.js').then(m=>m.loadHeic()).catch(e=>{heicPromise=null;throw e;});const fn=await heicPromise;const out=await fn({blob:file,toType:'image/jpeg',quality:.95});return Array.isArray(out)?out[0]:out;}
export function newView(photo,design,orientation='portrait'){
 if(design.type==='keepsake'){const{width,height}=orientation==='landscape'?{width:1800,height:1200}:{width:1200,height:1800};return{scale:1,x:.5,y:.5,width,height};}
 const box=design.box||(design.hole?{x:0,y:0,w:1200,h:1800}:{x:0,y:0,w:1200,h:1800}),initial=design.start||{};
 return clampPrintView(photo,{s:initial.s||1,u:photo.width/2,v:photo.height*(initial.v??.5)},box);
}
export function clampPrintView(photo,view,box){view.s=Math.max(1,Math.min(6,view.s));const fit=Math.max(box.w/photo.width,box.h/photo.height)*view.s,hw=box.w/(2*fit),hh=box.h/(2*fit);view.u=Math.max(hw,Math.min(photo.width-hw,view.u));view.v=Math.max(hh,Math.min(photo.height-hh,view.v));return view;}
export function rotatePhoto(photo){const c=document.createElement('canvas'),w=photo.height,h=photo.width;c.width=w;c.height=h;const x=c.getContext('2d');x.translate(w/2,h/2);x.rotate(Math.PI/2);x.drawImage(photo.source,-photo.width/2,-photo.height/2);releasePhotoSource(photo);photo.source=c;photo.width=w;photo.height=h;photo.rotation=(photo.rotation+1)%4;photo.frames={};}
export function releasePhotoSource(photo){const source=photo?.source;if(!source)return;if(source instanceof HTMLCanvasElement){source.width=source.height=0;}else source.close?.();photo.source=null;}
export function disposePhoto(photo){if(photo.exportUrl)URL.revokeObjectURL(photo.exportUrl);if(photo.thumbUrl)URL.revokeObjectURL(photo.thumbUrl);releasePhotoSource(photo);}
