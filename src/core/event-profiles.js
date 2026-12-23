const STORAGE_KEY='mom-studio:event-profiles:v1';
export const DEFAULT_EVENT_PROFILE={
 id:'',name:'New event',date:'',venue:'',designId:'classic',defaultMessage:'',
 headline:'I tried Miracle of Mind!',subline:'A little moment of stillness'
};
export function loadEventProfiles(){
 try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return[];const value=JSON.parse(raw);return Array.isArray(value)?value.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'):[];}catch{return[];}
}
export function saveEventProfile(profile){
 if(!profile.name?.trim())throw new Error('Give this event a name before saving.');
 const profiles=loadEventProfiles(),clean={...profile,id:profile.id||crypto.randomUUID?.()||String(Date.now()),name:profile.name.trim()};
 const index=profiles.findIndex(x=>x.id===clean.id);if(index>=0)profiles[index]=clean;else profiles.push(clean);
 localStorage.setItem(STORAGE_KEY,JSON.stringify(profiles));return clean;
}
export function removeEventProfile(id){const profiles=loadEventProfiles().filter(x=>x.id!==id);localStorage.setItem(STORAGE_KEY,JSON.stringify(profiles));return profiles;}
export function eventSlug(value){return String(value||'event').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'event';}
