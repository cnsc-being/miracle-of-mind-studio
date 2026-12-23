export const PRINT_SIZE = { width: 1200, height: 1800, dpi: 300, noPrintBottom: 200 };
export const LANDSCAPE_SIZE = { width: 1800, height: 1200, dpi: 300 };
export const HANDWRITING = [
  { font: 'Caveat', weight: 500, size: 1.15 }, { font: 'Dancing Script', weight: 500, size: 1 },
  { font: 'Kalam', weight: 400, size: .9 }, { font: 'Shadows Into Light', weight: 400, size: 1.05 },
  { font: 'Satisfy', weight: 400, size: 1 }, { font: 'Indie Flower', weight: 400, size: .92 }
];
const PAD=60,PHOTO_H=Math.round(1800*.66);
export const DESIGNS=[
{id:'classic',name:'Classic',category:'classic',kind:'Print · 4 × 6',type:'polaroid',logo:true,message:true,box:{x:PAD,y:PAD,w:1080,h:PHOTO_H},thumb:'assets/previews/classic.svg'},
{id:'monkey-mind',name:'Monkey Mind',category:'classic',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/monkey-mind.webp',hole:[339,511,380,498],start:{s:1.6,v:.42},thumb:'assets/frames/monkey-mind.webp'},
{id:'booom-buddy',name:'BoooM Buddy',category:'buddy',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/booom-buddy.webp',hole:[86,31,1025,1502],whiteBottom:true,thumb:'assets/frames/booom-buddy.webp'},
{id:'booom-buddy-2',name:'Buddy Message',category:'buddy',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/booom-buddy-2.webp',hole:[44,166,1111,1065],whiteBottom:true,message:true,msgArea:[354,1148,1266,1564],thumb:'assets/frames/booom-buddy-2.webp'},
{id:'booom-buddies',name:'BoooM Buddies',category:'buddy',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/booom-buddies.webp',hole:[44,166,1112,1066],whiteBottom:true,message:true,msgArea:[417,1149,1266,1552],thumb:'assets/frames/booom-buddies.webp'},
{id:'booom-buddy-3',name:'Buddy Wave',category:'buddy',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/booom-buddy-3.webp',hole:[35,42,1130,1448],whiteBottom:true,message:true,msgArea:[438,1134,1318,1557],thumb:'assets/frames/booom-buddy-3.webp'},
{id:'booom-buddies-2',name:'Buddies Wave',category:'buddy',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/booom-buddies-3.webp',hole:[35,42,1130,1357],whiteBottom:true,message:true,msgArea:[483,1134,1318,1557],thumb:'assets/frames/booom-buddies-3.webp'},
{id:'rameshwaram-1',name:'Cafe Classic',category:'cafe',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/rameshwaram-cafe-5.webp',hole:[117,233,963,914],sheet:true,thumb:'assets/frames/rameshwaram-cafe-5.webp'},
{id:'rameshwaram-2',name:'Cafe Minimal',category:'cafe',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/rameshwaram-cafe-6.webp',hole:[111,213,977,943],sheet:true,thumb:'assets/frames/rameshwaram-cafe-6.webp'},
{id:'rameshwaram-3',name:'Cafe Moment',category:'cafe',kind:'Print · 4 × 6',type:'polaroid',src:'assets/frames/rameshwaram-cafe-7.webp',hole:[37,252,1126,850],sheet:true,thumb:'assets/frames/rameshwaram-cafe-7.webp'},
{id:'digital-portrait',name:'Photo Story',category:'keepsake',kind:'Digital · Portrait',type:'keepsake',orientation:'portrait',thumb:'assets/previews/digital-portrait.svg'},
{id:'digital-landscape',name:'Wide Moment',category:'keepsake',kind:'Digital · Landscape',type:'keepsake',orientation:'landscape',thumb:'assets/previews/digital-landscape.svg'}
];
export const DEFAULT_DESIGN='classic';
export const getDesign=id=>DESIGNS.find(x=>x.id===id)||DESIGNS[0];
