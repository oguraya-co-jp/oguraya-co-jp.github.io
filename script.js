const data={
  tiffany:{no:'01',title:'ティファニー館',latin:'TIFFANY-KAN',photo:'assets/tiffany/facade.webp',alt:'夜のティファニー館の外観',address:'青森市本町1丁目5-5',use:'飲食ビル',intro:'青森市本町の夜に灯りをともす、ティファニー館。居酒屋やスナックなどが集う、4階建ての飲食ビルです。',tenants:[
    ['1階','101','活魚とわら焼き 地雷也','居酒屋'],['2階','201','串焼きとおでん 笑顔亭 本町店','居酒屋'],
    ['3階','301','火の鳥','スナック'],['3階','302','たちよりどころ逢喜','ダイニングバー'],['3階','303','ねま～る','スナック'],
    ['4階','401','Bjin','スナック'],['4階','402','Maαsa','スナック'],['4階','403','Rent Room','レンタルルーム']]},
  ogura:{no:'02',title:'小倉BLD',latin:'OGURA BLD.',photo:'assets/ogura/facade.webp',alt:'小倉BLDの外観（車両と撤去済み看板を除去した加工写真）',address:'青森市千刈1丁目21-22',use:'商業ビル',intro:'青森市千刈にある商業ビル。地域の暮らしや事業を支えるテナントが入居しています。',tenants:[
    ['1階','','リハビリデイサービス コンパスウォーク青森千刈','リハビリデイサービス'],['2階','','AOMORIロジステック 青森本社','地域事業開発・コンサルティング']]},
  nexterra:{no:'03',title:'ネクステラ橋本',latin:'NEXTERRA HASHIMOTO',photo:'assets/nexterra/facade.webp',alt:'夜のネクステラ橋本の外観',address:'青森市橋本1丁目6-13',use:'飲食ビル',intro:'赤と白の外壁が印象的な、青森市橋本の飲食ビル。通路の先には、それぞれのお店の灯りがともります。',tenants:[
    ['1階','101','ohana','居酒屋'],['1階','102','うっかり居酒屋 浜','居酒屋'],['1階','103','Liberty十Base','バー'],['2階','201','BAR 天音','バー・ボイストレーニング教室']]},
  kanekura:{no:'04',title:'宵灯橋本',latin:'TOMORI HASHIMOTO',photo:'assets/tomori/supervisor.webp',alt:'ヘルメットと設計図を持つ工事監督わんこのイラスト',label:'RENOVATION / 2027 SPRING',address:'青森市橋本1丁目2-5',use:'飲食ビル（予定）',intro:'新しい灯りをともす準備をしています。2027年春の改修完了を予定しています。',tenants:[]}
};
const mapPoints={tiffany:'40.8253026,140.7483313',ogura:'40.8257158,140.7245408',nexterra:'ネクステラ橋本 青森市橋本1丁目6-13',kanekura:'40.824779,140.751206'};
function updateAccess(key){
  const d=data[key],point=encodeURIComponent(mapPoints[key]);
  document.querySelector('#accessAddress').textContent=d.address;
  const map=document.createElement('iframe');
  map.title=d.title+'の所在地（Google マップ）';
  map.loading='lazy';map.referrerPolicy='no-referrer-when-downgrade';map.allowFullscreen=true;
  map.width='100%';map.height='300';
  map.src='https://www.google.com/maps?q='+point+'&z=17&output=embed&hl=ja';
  document.querySelector('#accessMap').replaceChildren(map);
  document.querySelector('#accessLink').href='https://www.google.com/maps/search/?api=1&query='+point;
}
const keys=Object.keys(data),section=document.querySelector('.buildings'),detail=document.querySelector('#detail');
const switcher=document.querySelector('#switcherPanel'),switchBtn=document.querySelector('#buildingSwitcher');
let currentKey=null;
function openBuilding(key,smooth=true){const d=data[key];currentKey=key;document.querySelector('#detailNo').textContent=`BUILDING ${d.no}`;document.querySelector('#detailTitle').textContent=d.title;document.querySelector('#detailLatin').textContent=d.latin;detail.dataset.building=key;
  const photo=document.querySelector('#dog');
  photo.src=d.photo;
  photo.alt=d.alt;
  document.querySelector('#photoLabel').textContent=d.label||'PHOTO 01 / FACADE';
  document.querySelector('.detail-intro').textContent=d.intro;
  document.querySelector('#buildingAddress').textContent=d.address;
  document.querySelector('#buildingUse').textContent=d.use;
  document.querySelector('#tiffanyInfo').hidden=false;
  document.querySelector('#tiffanyTenants').hidden=!d.tenants.length;
  const rows=document.querySelector('#tenantRows');
  rows.replaceChildren(...d.tenants.map(([floor,unit,name,type])=>{
    const tr=document.createElement('tr'), location=document.createElement('td'), level=document.createElement('span'), room=document.createElement('span'), tenant=document.createElement('th'), kind=document.createElement('td');
    level.className='floor';level.textContent=floor;
    room.className='unit';room.textContent=unit;
    location.append(level,room);
    tenant.scope='row';tenant.textContent=name;
    kind.className='tenant-type';kind.textContent=type;
    tr.append(location,tenant,kind);return tr;
  }));
  const hasVacancies=key==='nexterra'||key==='kanekura';
  document.querySelector('#availability').hidden=!hasVacancies;
  document.querySelector('#nexterraVacancies').hidden=key!=='nexterra';
  document.querySelector('#tomoriVacancies').hidden=key!=='kanekura';
  updateAccess(key);
  section.hidden=true;detail.hidden=false;closeSwitcher();window.scrollTo({top:detail.offsetTop,behavior:smooth?'smooth':'auto'});history.replaceState(null,'',`#${key}`)}
function closeDetail(){detail.hidden=true;document.querySelector('#accessMap').replaceChildren();section.hidden=false;closeSwitcher();history.replaceState(null,'','#buildings');setTimeout(()=>section.scrollIntoView({behavior:'smooth'}),20)}
function moveBuilding(delta){const i=keys.indexOf(currentKey);openBuilding(keys[(i+delta+keys.length)%keys.length],false)}
function toggleSwitcher(){const opening=switcher.hidden;switcher.hidden=!opening;switchBtn.setAttribute('aria-expanded',String(opening))}
function closeSwitcher(){switcher.hidden=true;switchBtn?.setAttribute('aria-expanded','false')}
document.querySelectorAll('.door').forEach(btn=>btn.addEventListener('click',()=>openBuilding(btn.dataset.building)));
document.querySelectorAll('[data-jump]').forEach(btn=>btn.addEventListener('click',()=>openBuilding(btn.dataset.jump,false)));
document.querySelector('#closeDetail').addEventListener('click',closeDetail);
document.querySelector('#backBottom').addEventListener('click',closeDetail);
document.querySelector('#nextBuilding').addEventListener('click',()=>moveBuilding(1));
document.querySelector('#prevBuilding').addEventListener('click',()=>moveBuilding(-1));
document.querySelector('#nextBuildingTop').addEventListener('click',()=>moveBuilding(1));
switchBtn.addEventListener('click',toggleSwitcher);document.querySelector('#closeSwitcher').addEventListener('click',closeSwitcher);
const initial=location.hash.slice(1);if(data[initial])openBuilding(initial,false);
