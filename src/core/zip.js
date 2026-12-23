const encoder=new TextEncoder();
function u16(n){return new Uint8Array([n&255,(n>>>8)&255]);}
function u32(n){return new Uint8Array([n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255]);}
function concat(parts){const size=parts.reduce((n,p)=>n+p.byteLength,0),out=new Uint8Array(size);let at=0;for(const p of parts){out.set(p,at);at+=p.byteLength;}return out;}
async function crc32(blob){
 let crc=0xffffffff;const update=bytes=>{for(const b of bytes){crc^=b;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}};
 if(blob.stream){const reader=blob.stream().getReader();try{while(true){const {done,value}=await reader.read();if(done)break;update(value);}}finally{reader.releaseLock();}}
 else update(new Uint8Array(await blob.arrayBuffer()));
 return(crc^0xffffffff)>>>0;
}
function dosStamp(date=new Date()){const time=(date.getHours()<<11)|(date.getMinutes()<<5)|Math.floor(date.getSeconds()/2);const day=((date.getFullYear()-1980)<<9)|((date.getMonth()+1)<<5)|date.getDate();return{time,date:day};}
export async function createZip(files){
 if(!Array.isArray(files)||!files.length)throw new Error('Select at least one photo to export.');
 if(files.length>65535)throw new Error('A ZIP can contain at most 65,535 files.');
 const local=[],central=[];let offset=0;const stamp=dosStamp();
 for(const file of files){
  const name=encoder.encode(String(file.name).replace(/^\/+|\.\.(?:\/|\\)/g,'').slice(0,220)),blob=file.blob;
  if(!(blob instanceof Blob))throw new Error('One of the photo exports is missing.');
  const size=blob.size;if(size>0xffffffff)throw new Error('A single photo is too large for this ZIP format.');
  const crc=await crc32(blob),header=concat([
   u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(stamp.time),u16(stamp.date),
   u32(crc),u32(size),u32(size),u16(name.length),u16(0)
  ]);
  local.push(header,name,blob);
  const record=concat([
   u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(stamp.time),u16(stamp.date),
   u32(crc),u32(size),u32(size),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),name
  ]);
  central.push(record);offset+=header.length+name.length+size;
  if(offset>0xffffffff)throw new Error('The selected photos exceed the 4 GB ZIP limit.');
 }
 const centralBytes=central.reduce((n,x)=>n+x.length,0);
 const end=concat([u32(0x06054b50),u16(0),u16(0),u16(files.length),u16(files.length),u32(centralBytes),u32(offset),u16(0)]);
 return new Blob([...local,...central,end],{type:'application/zip'});
}
