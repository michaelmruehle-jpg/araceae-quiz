const $=id=>document.getElementById(id), main=$('main'), dialog=$('modal')
const icons={zoom:'M10 6v8M6 10h8M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',arrow:'M3 12h17m-7-7 7 7-7 7',light:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',hint:'M9 18h6M10 21h4M9 15C9 12 6 12 6 8a6 6 0 1 1 12 0c0 4-3 4-3 7'}
const icon=n=>'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[n]+'"/></svg>'
$('decor').innerHTML=`<defs><linearGradient id="copperWash" x1="0%" y1="0%" x2="95%" y2="15%"><stop stop-color="#ab5528" stop-opacity=".04"/><stop offset=".31" stop-color="#db8e57" stop-opacity=".24"/><stop offset=".49" stop-color="#ffd4ac" stop-opacity=".1"/><stop offset=".78" stop-color="#bd6235" stop-opacity=".18"/><stop offset="1" stop-color="#f8a975" stop-opacity=".05"/></linearGradient></defs><path fill="url(#copperWash)" d="M-180 410 C 160 1020 490 388 906 728 S1450 852 1680 304 C1498 982 1190 1060 824 776 S110 1220 -180 410Z"/>`
let db={seen:{},night:true,count:0},temporary=false
try{Object.assign(db,JSON.parse(localStorage.getItem('araceae-1')))}catch{temporary=true}
function save(){try{localStorage.setItem('araceae-1',JSON.stringify(db))}catch{temporary=true}}
function theme(){document.body.classList.toggle('day',!db.night);$('theme').innerHTML=icon(db.night?'light':'moon');$('theme').ariaLabel=db.night?'Helle Ansicht':'Dunkle Ansicht'}
$('theme').onclick=()=>{db.night=!db.night;theme();save()};theme()
const groups=[...new Set(cards.map(x=>x.group))],pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const known=()=>cards.filter(x=>db.seen[x.id]),rank=c=>c.name.includes(' ')?'Art':'Gattung'
let q,archive=false,detail=null,filter='',photo=0
function next(){
 let fresh=cards.filter(x=>!db.seen[x.id]),past=known().filter(x=>x!==q?.c&&x.id!==db.last)
 let due=past.filter(x=>db.seen[x.id].due<=Date.now()||db.seen[x.id].pin).sort((a,b)=>db.seen[a.id].due-db.seen[b.id].due)
 let c=(db.count%4===3&&due[0])||pick(fresh)||due[0]||pick(past)||pick(cards)
 startCard(c)
}
function startCard(c){
 q={c,step:0,answer:'',options:shuffle([c.group,...shuffle(groups.filter(g=>g!==c.group)).slice(0,2)]),clean:true,hint:!!c.guided,photo:0}
 learn()
}
function learn(){archive=false;detail=null;photo=q.photo;render()}
$('learn').onclick=learn;$('archive').onclick=()=>{filter='';query='';trait='';rankFilter='';showArchive()}
function showArchive(){archive=true;detail=null;render()}
function foot(){
 $('practice').className=""
 let k=known().length
 $('learn').className=archive?'':'active';$('archive').className=archive?'active':''
 $('foot').innerHTML='<div class="meter"><div class="bar"><b style="width:'+100*k/cards.length+'%"></b></div>'+k+' von '+cards.length+' entdeckt</div><button onclick="about()">'+(temporary?'Nur in dieser Sitzung · ':'')+'Über das Lernarchiv ↗</button>'
}
function about(){dialog.innerHTML='<div style="max-width:540px;padding:20px"><div class="label">Araceae · Entwurf 10</div><h2>Dein Lernarchiv</h2><p>Bestimme das abgebildete Taxon und ordne es einer Unterfamilie zu. Im Stammbaum trägst du die Unterfamilien zu den gezeigten Gattungen ein. Das Diagramm zeigt eine Auswahl taxonomischer Gruppen. Die Knoten im Stammbaum zeigen gemeinsame Vorfahren. Astlängen sind ohne Zeitmaßstab.</p><br><p>„Heimat“ bezeichnet das natürliche Areal nach Plants of the World Online (Kew), Stand Dezember 2026. Ein Entstehungsort lässt sich daraus nicht ableiten. Bei Gattungen gilt das Areal für alle Arten zusammen. Eingeführte Vorkommen sind Beispiele, kein Beleg für dauerhafte Einbürgerung. Ohne Angabe bleibt der Status außerhalb der Heimat offen. Kultur und Handel zählen getrennt.</p><br><p>Die Bildaufgaben beziehen sich auf die dokumentierten Exemplare. Ähnliche Arten und Gartenhybriden können sich auf Fotos gleichen. Zu jeder Karte findest du Bildnachweise und Literaturhinweise. Die Hauptnamen folgen Kew POWO; abweichende Klassifikationen sind möglich. Eine unabhängige fachliche Einzelprüfung steht noch aus. Bei ähnlichen Arten ist das dokumentierte Exemplar gemeint.</p><br><p>Deine Ergebnisse bleiben in diesem Browser. Beim Löschen der Browserdaten gehen sie verloren.</p><button onclick="dialog.close()">Schließen ×</button></div>';dialog.showModal()}
function photoDimensions(w,h){
 if(!w||!h)return [200,1]
 const r=Math.max(.67,Math.min(1.55,w/h))
 // With cover, both drawn dimensions must stay inside the source pixel dimensions.
 return [Math.floor(Math.min(w,h*r)),r]
}
function fitOrb(img){
 const orb=img.closest('.orb');if(!orb)return
 const [w,r]=photoDimensions(img.naturalWidth,img.naturalHeight)
 orb.style.setProperty('--native-width',w+'px')
 orb.style.setProperty('--photo-ratio',r)
 orb.classList.toggle('compact',w<170)
}
function photoFailed(img){const orb=img.closest('.orb');if(orb)orb.classList.add('external-failed')}
function focusPhoto(i){photo=i;if(!detail)q.photo=i;zoom()}
function visual(c){
 const count=c.photos.length,secondary=count>1?(photo===0?1:0):-1
 const bubble=(i,role)=>{
  const src=c.photos[i][0], [w,r]=photoDimensions(...(c.imageSizes?.[i]||[200,200]))
  return '<div class="orb '+role+(w<170?' compact':'')+'" style="--native-width:'+w+'px;--photo-ratio:'+r+'"><button class="photo" aria-label="Foto '+(i+1)+' vollständig anzeigen" onclick="focusPhoto('+i+')"><img alt="'+(src.startsWith('https:')?'Externes Referenzfoto – falls nicht verfügbar, Hinweis verwenden.':'Bestimmungsfoto '+(i+1))+'" referrerpolicy="no-referrer" onload="fitOrb(this)" onerror="photoFailed(this)" src="'+src+'"></button><button class="circle zoom" aria-label="Foto '+(i+1)+' vergrößern" onclick="focusPhoto('+i+')">'+icon('zoom')+'</button></div>'
 }
 return '<div class="photo-stage'+(secondary>=0?' pair':'')+'">'+bubble(photo,'primary')+(secondary>=0?bubble(secondary,'secondary'):'')+'</div><div class="strip">'+(count>1?c.photos.map(([src],i)=>'<button aria-label="Foto '+(i+1)+' als Hauptbild" class="'+(photo===i?'sel':'')+'" onclick="change('+i+')"><img referrerpolicy="no-referrer" src="'+src+'" alt=""></button>').join(''):'')+'<button onclick="zoom()">Ganzes Foto ↗</button></div>'
}
function change(i){photo=i;if(!detail)q.photo=i;$('visual').innerHTML=visual(detail||q.c);if(dialog.open)zoom()}
function zoom(){let c=detail||q.c;dialog.innerHTML='<div class="row"><span>Foto '+(photo+1)+' / '+c.photos.length+'</span><button onclick="dialog.close()">Schließen ×</button></div><img src="'+c.photos[photo][0]+'" referrerpolicy="no-referrer" alt="Vollbild">'+(c.photos.length>1?'<button onclick="change('+(photo+1)%c.photos.length+')">Weiteres Foto →</button>':'');if(!dialog.open)dialog.showModal()}
function render(){
 watchTree?.disconnect();clearInterval(rotateTimer)
 main.classList.remove("training")
 foot();if(archive&&!detail)return gallery()
 let c=detail||q.c,s=detail?2:q.step
 let steps=detail?'<button onclick="showArchive()">← Zum Archiv</button>':'<div class="steps">'+['Erkennen','Einordnen','Wissen'].map((l,i)=>'<span class="'+(i===s?'on':'')+'">'+(i<s?'✓':'0'+(i+1))+' '+l+'</span>').join('')+'</div>'
 main.innerHTML='<article><div id="visual" class="visual">'+visual(c)+'</div><div class="panel '+(s?'result':'')+'">'+steps+(s===0?question(c):s===1?tree(c):facts(c))+'</div></article>'
 if(!s){
  $('answer').value=q.answer;$('answer').oninput=e=>q.answer=e.target.value
  function verify(){
   q.answer=$('answer').value
   if(!q.answer.trim()){$('msg').textContent='Gib bitte zuerst einen Namen ein.';$('answer').focus();return}
   checkName()
  }
  $('check').addEventListener('click',verify)
  $('answer').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();verify()}})
  $('hint').onclick=()=>{q.hint=true;$('clue').textContent=c.hint}
 }
}
function question(c){
 return '<div class="label">'+(db.seen[c.id]?'Wiederholung':'Neue Pflanze')+' · '+rank(c)+'</div><h1>Welche '+rank(c)+'<br><i>siehst du?</i></h1><p>'+ (rank(c)==='Art'?'Nenne die Art auf Deutsch oder mit ihrem wissenschaftlichen Namen.':'Nenne die Gattung auf Deutsch oder mit ihrem wissenschaftlichen Namen.')+'</p>'+(c.guided?'<p class="small muted">Vergleichskarte: Nutze zusätzlich die Merkmalsbeschreibung.</p>':'')+'<div class="entry"><input id="answer" aria-label="Deutscher oder wissenschaftlicher Name" autocomplete="off" spellcheck="false" placeholder="'+(rank(c)==='Art'?'Artname':'Gattungsname')+'" required><button type="button" id="check" class="cta">Prüfen '+icon('arrow')+'</button></div><div class="row"><button id="hint">'+icon('hint')+'Hinweis</button><button onclick="reveal(false)">Auflösen →</button></div><div class="notice" id="clue">'+(q.hint?c.hint:'')+'</div><div id="msg" role="status" class="notice"></div>'
}
const norm=v=>v.trim().toLowerCase().replace(/\s+/g,' ')
function distance(a,b){let r=Array.from({length:b.length+1},(_,i)=>i);for(let x of a){let prev=r[0]++;for(let j=1;j<=b.length;j++){let v=r[j];r[j]=Math.min(v+1,r[j-1]+1,prev+(x!==b[j-1]));prev=v}}return r[b.length]}
function checkName(){
 let c=q.c,a=norm(q.answer),b=norm(c.name)
 if(matches(c,a))return reveal(true)
 let genus=b.split(' ')[0]
 if(a===genus||cards.some(x=>norm(x.name)===genus&&matches(x,a)&&!a.includes(' '))){$('msg').textContent='Gattung richtig! Welche Art genau?';return}
 if(a.length<60&&distance(a,b)===1&&!cards.some(x=>norm(x.name)===a)){$('msg').textContent='Fast richtig. Prüfe noch einmal die Schreibweise.';return}
 q.clean=false;$('msg').textContent=a.split(' ')[0]===genus?'Die Gattung stimmt, die Art noch nicht.':'Noch nicht richtig. Versuch es erneut oder nutze den Hinweis.'
}
function reveal(ok){q.named=ok;q.step=1;render();main.querySelector(".nodes button").focus({preventScroll:true})}
function tree(c){
 return '<div class="label">'+(q.named?(rank(c)==='Gattung'?'Gattung richtig':'Richtig erkannt'):'Auflösung')+'</div><h1><i>'+c.name+'</i></h1>'+dualName(c)+exampleName(c)+'<p>Zu welcher Unterfamilie gehört '+(rank(c)==='Gattung'?'diese Gattung':'diese Art')+'?</p><div class="tree"><div class="node root">Araceae</div><svg viewBox="0 0 80 168" preserveAspectRatio="none"><path d="M0 84C45 84 33 26 80 26M0 84H80M0 84C45 84 33 142 80 142"/></svg><div class="nodes">'+q.options.map((g,i)=>'<button '+(q.chosen?'disabled':'')+' class="node '+(q.chosen?g===c.group?'ok':g===q.chosen?'bad':'':'')+'" onclick="choose('+i+')">'+g+(q.chosen&&g===c.group?' ✓':'')+'</button>').join('')+'</div></div>'+(q.chosen?'<p role="status">'+(q.chosen===c.group?'Richtig eingeordnet.':'Die richtige Unterfamilie ist '+c.group+'.')+'</p><br><button class="cta" onclick="finish()">Wissen entdecken →</button>':'<span class="small muted">Wähle eine der drei Unterfamilien.</span>')
}
function choose(i){q.chosen=q.options[i];render()}
function finish(){
 if(q.step!==1||!q.chosen)return
 let c=q.c,old=db.seen[c.id],named=q.named&&q.clean&&!q.hint,group=q.chosen===c.group,level=named&&group?Math.min(3,(old?.level||0)+1):0
 db.seen[c.id]={named,group,level,due:Date.now()+[1,3,7,21][level]*86400000,pin:false}
 db.count++;db.last=c.id;q.step=2;save();render()
}
function pin(){let v=db.seen[(detail||q.c).id];v.pin=!v.pin;save();render()}
const link=(url,txt)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+txt+' ↗</a>'
function geography(c){
 const p=c.profile
 if(!p)return ''
 const scope=rank(c)==='Gattung'?'der Gattung':'der Art'
 return `<section class="geography"><div class="geoTitle"><div class="label">Heimat ${scope}</div>${link(p.source,'Kew')}</div>
 <h3>${p.region}</h3><p>${p.native}</p>
 ${p.introduced?`<p class="geoMinor"><strong>Eingeführt</strong> · z. B. ${p.introduced}</p>`:''}
 ${p.cultivation?`<p class="geoMinor"><strong>In Kultur</strong> · ${p.cultivation}</p>`:''}
 <div class="geoTraits"><strong>Lebensraum und Wuchs</strong><p>${p.habitat}</p></div>
 </section>`
}
function facts(c){
 let g=c.name.split(' ')[0],v=db.seen[c.id]
 return '<h1><i>'+c.name+'</i></h1>'+dualName(c)+exampleName(c)+'<div class="small copper">Araceae　›　'+c.group+'　›　'+g+'</div><p class="small">'+c.hint+'</p>'+geography(c)+c.facts.map(f=>'<section class="note"><div class="label">'+f.geltung+'</div><h2>'+f.titel+'</h2><p>'+f.text+'</p></section>').join('')+'<div class="row"><button class="cta" onclick="'+(detail?'showArchive()':'next()')+'">'+(detail?'Zum Archiv':'Nächste Pflanze →')+'</button><button onclick="pin()">'+(v.pin?'✓ Vorgemerkt':'Wiederholen')+'</button></div><details><summary>Literatur und Bildnachweise</summary>'+link('https://www.mobot.org/mobot/research/apweb/genera/araceaegen.html','Systematik')+' · '+link(c.profile?.source||'https://powo.science.kew.org/results?q='+encodeURIComponent(c.name),'Kew · Verbreitung')+(c.profile?.extra?' · '+link(...c.profile.extra):'')+' · '+link('https://en.wikipedia.org/wiki/'+c.name.replaceAll(' ','_'),'Wikipedia')+(c.pages==='–'?'':'<p>Mayo, Bogner & Boyce (1997) · The Genera of Araceae · PDF-Suchseiten '+c.pages+'</p>')+c.facts.flatMap(f=>f.quellen).map(u=>link(u,'Fachquelle')).join(' ')+c.photos.map(([,a,l,u,w],i)=>'<p>'+(i+1)+' · '+link(u,a)+' · '+(w?link(w,l):l)+'</p>').join('')+'Referenzfotos · Darstellung teils beschnitten, Vollansicht verfügbar. Externe Bilder können eine Internetverbindung benötigen.</details>'
}
function openCard(i){
 startCard(cards[i]);window.scrollTo(0,0)
}
let query='',trait='',rankFilter=''
function gallery(){
 const k=known()
 main.innerHTML=`<section class="panel catalogue"><div class="label">Sammlung · ${groups.length} Unterfamilien · ${cards.filter(c=>rank(c)==='Art').length} Artkarten · ${cards.filter(c=>rank(c)==='Gattung').length} Gattungskarten</div>
 <div class="row"><h1>Dein <i>Archiv</i></h1><div class="lookup"><input type="search" id="searchCards" placeholder="Name oder Heimat suchen" aria-label="Name oder ursprüngliches Verbreitungsgebiet"><select id="rankFilter" aria-label="Abfragetyp filtern"><option value="">Arten und Gattungen</option><option value="Art">Nur Arten</option><option value="Gattung">Nur Gattungen</option></select><select id="trait" aria-label="Lebensraum und Wuchs filtern"><option value="">Alle Merkmale</option>${[...new Set(cards.flatMap(c=>c.profile?.traits||[]))].sort().map(t=>`<option>${t}</option>`).join('')}</select></div></div>
 <p class="small">${k.length} von ${cards.length} entdeckt · ${k.filter(c=>db.seen[c.id].named).length} ohne Hilfe erkannt · ${k.filter(c=>db.seen[c.id].group).length} richtig eingeordnet</p>
 <div class="chips">${['',...groups.slice().sort()].map(g=>`<button class="pill" data-g="${g}">${g||'Alle'} · ${cards.filter(c=>!g||c.group===g).length}</button>`).join('')}</div>
 <div class="row"><span id="matches" role="status"></span><span class="muted small">Bild wählen und üben · ✓ entdeckt</span></div>
 <div id="collection" class="grid"></div>
 ${k.length===cards.length?'<details><summary>Alle Karten entdeckt · Katalog erweitern</summary>Ergänze nach KATALOG.md fünf weitere Karten aus unterrepräsentierten Gruppen. Prüfe Quellen, Fotomerkmale, Lizenzen und Dubletten. Behalte alle IDs bei.</details>':''}</section>`
 $('rankFilter').value=rankFilter
 $('rankFilter').onchange=e=>{rankFilter=e.target.value;fillGallery()}
 $('trait').value=trait
 $('trait').onchange=e=>{trait=e.target.value;fillGallery()}
 $('searchCards').value=query
 $('searchCards').oninput=e=>{query=e.target.value;fillGallery()}
 main.querySelectorAll('[data-g]').forEach(btn=>btn.onclick=()=>{filter=btn.dataset.g;fillGallery()})
 fillGallery()
}
function fillGallery(){
 const subset=cards.filter(c=>(!filter||filter===c.group)&&(!rankFilter||rank(c)===rankFilter)&&(!trait||c.profile?.traits.includes(trait))&&[c.name,...c.de,...c.aliases,c.exemplar||'',c.profile?.native||"",c.profile?.region||""].some(n=>nameKey(n).includes(nameKey(query)))).sort((a,b)=>a.name.localeCompare(b.name,'de'))
 main.querySelectorAll('[data-g]').forEach(btn=>btn.setAttribute('aria-pressed',String(filter===btn.dataset.g)))
 $('matches').textContent=subset.length===1?'1 Karte':subset.length+' Karten'
 $('collection').innerHTML=subset.map(c=>`<div class="specimen"><button class="tile" onclick="openCard(${cards.indexOf(c)})" aria-label="${c.name} üben"><span class="portrait"><img referrerpolicy="no-referrer" src="${c.photos[0][0]}" alt="">${db.seen[c.id]?'<b>✓</b>':''}</span><i>${c.name}</i><small>${c.de[0]||c.group}</small></button>${db.seen[c.id]?'<button class="read" onclick="detail=cards['+cards.indexOf(c)+'];photo=0;render();window.scrollTo(0,0)">Wissen ↗</button>':''}</div>`).join('')||'<p>Keine passende Karte. <button class="copper" onclick="document.getElementById(\'archive\').click()">Filter zurücksetzen</button></p>'
}
const types={Gymnostachydoideae:'Gymnostachys',Orontioideae:'Orontium',Lemnoideae:'Lemna',Lasioideae:'Lasia',Pothoideae:'Pothos',Monsteroideae:'Monstera',Zamioculcadoideae:'Zamioculcas',Aroideae:'Arum'}
const genus=c=>c.name.split(' ')[0]
const areae=new Set(['Arum','Dracunculus','Sauromatum','Biarum','Typhonium'])
let rotateTimer,paused=false
function prepareExamples(b){
 const genera=new Map()
 for(const c of b.cards){
  const g=genus(c)
  if(!genera.has(g)||rank(c)==='Art'&&rank(genera.get(g))!=='Art')genera.set(g,c)
 }
 b.anchor=genera.get(types[b.group])
 genera.delete(types[b.group])
 b.pool=[...genera.values()]
 b.slots=10-Number(!!b.anchor)
 b.offset=0
}
function examples(b){
 const chosen=Array.from({length:Math.min(b.slots,b.pool.length)},(_,j)=>b.pool[(j+b.offset)%b.pool.length])
 if(b.anchor)chosen.unshift(b.anchor)
 return chosen.map(c=>{
  const g=genus(c)
  return `<button class="sample${areae.has(g)?' areae':''}${c===b.anchor?' named':''}" aria-label="${g}${c===b.anchor?', namensgebende Gattung':''}"><img referrerpolicy="no-referrer" src="${c.photos[0][0]}" alt=""><span>${g}${c===b.anchor?' ◆':''}</span></button>`
 }).join('')
}
function rotateExamples(){
 if(paused||document.hidden||!$('lineage'))return
 branches.forEach((b,i)=>{
  if(b.pool.length<=b.slots)return
  const el=$('examples'+i)
  if(el.contains(document.activeElement)||el.matches(':hover'))return
  b.offset=(b.offset+Math.min(b.slots,b.pool.length-b.slots))%b.pool.length
  el.innerHTML=examples(b)
 })
}
function switchRotation(){
 paused=!paused
 $('rotate').textContent=paused?'Wechsel starten':'Wechsel pausieren'
}
let practiceMode = '', branches = [], practiceKey = ''
$('practice').onclick = () => practice()
function practice(mode = practiceMode, reset = false){
 clearInterval(rotateTimer)
 const found = known()
 if(!mode || !found.length) mode = 'all'
 practiceMode = mode
 const pool = mode === 'found' ? found : cards
 const key = (found.length ? mode : 'starter') + pool.map(c=>c.id).join(',')
 if(reset || key !== practiceKey){
  practiceKey=key
  topology=subset(phylogeny,new Set(pool.map(c=>c.group)))
  branches=[topology].flat(Infinity).map(group=>({
   group, cards:shuffle(pool.filter(c=>c.group===group)), draft:'', result:''
  }))
 }
 branches.forEach(prepareExamples)
 const rotating=branches.some(b=>b.pool.length>b.slots)
 foot()
 $('archive').className=$('learn').className=''
 $('practice').className='active'
 main.classList.add('training')
 main.innerHTML=`<section class="panel">
  <div class="label">Verwandtschaft · ${branches.length} Unterfamilien</div>
  <h1>Ergänze den <i>Stammbaum</i></h1>
  <p>Trage zu jeder Bildgruppe die passende Unterfamilie ein. Bewege den Mauszeiger über ein Foto oder tippe es an, um die Gattung zu sehen.</p>
  <div class="chips">
  ${found.length?`<button class="pill" aria-pressed="${mode==='found'}" onclick="practice('found')">Entdeckt · ${found.length}</button>`:''}
  <button class="pill" aria-pressed="${mode==='all'}" onclick="practice('all')">Gesamter Katalog · ${cards.length}</button></div>
  ${!found.length?'<p class="small">Du übst mit dem ganzen Katalog. Nach deiner ersten abgeschlossenen Lernkarte kannst du nur mit deinen Entdeckungen üben.</p>':''}
  <div class="treeKey"><span><em>◆</em> Namensgebende Gattung</span><span><b>◯</b> Tribus Areae</span>${rotating?`<span>Max. 10 Gattungen · Wechsel alle 10 s</span><button class="copper" id="rotate" onclick="switchRotation()">${paused?'Wechsel starten':'Wechsel pausieren'}</button>`:''}</div>
  <div class="branches" id="lineage"><span id="familyRoot">Araceae</span><svg id="edges" aria-hidden="true"></svg><div>
  ${branches.map((b,i)=>`<div class="branch"><label><input id="branch${i}" placeholder="Unterfamilie ${i+1}" aria-label="Unterfamilie ${i+1}" aria-describedby="feedback${i}" spellcheck="false" autocomplete="off"><small id="feedback${i}"></small></label>
  <div class="examples" id="examples${i}">${examples(b)}</div></div>`).join('')}
  </div></div>
  <div class="row"><button id="grade" class="cta">Prüfen ${icon('arrow')}</button><button id="solutions">Lösung zeigen</button><button onclick="practice(practiceMode,true)">Äste drehen ↻</button></div>
  <div class="notice" role="status" id="score"></div><p class="small">${branches.length===1?'Mit einer Unterfamilie ist noch kein Vergleich möglich. Wähle den gesamten Katalog.':'Je später sich zwei Wege von der Wurzel aus trennen, desto enger ist die Verwandtschaft. Die Länge der Äste hat keine zeitliche Bedeutung.'}</p>
  <details><summary>Stammbaum lesen · Einordnung und Quelle</summary>Die Ansicht zeigt nur die ausgewählten Unterfamilien. Der Katalog enthält alle acht Unterfamilien. Die Grafik nutzt eine achtteilige Lernklassifikation nach der hier zitierten Kerngen-Übersicht. Einige neuere Klassifikationen schließen Zamioculcadoideae in die Aroideae ein; hier bleibt diese nahe verwandte Linie getrennt sichtbar. Die frühe Abfolge von Gymnostachydoideae und Orontioideae ist schwach gestützt. Bei den Lasioideae unterscheiden sich Stammbäume aus Kern- und Plastidengenen. Die Paare Monsteroideae und Pothoideae sowie Aroideae und Zamioculcadoideae bleiben in den hier verglichenen Bäumen erhalten. Der grüne Ring markiert beispielhaft Arum, Dracunculus, Sauromatum, Biarum und Typhonium innerhalb der Tribus Areae. Die übrigen Gattungen bilden keine eigene Gruppe. Drehungen an den Knoten ändern die Verwandtschaft nicht. <a href="https://www.mdpi.com/1424-2818/17/2/136" target="_blank" rel="noopener">Phylogenomische Übersicht (2025) ↗</a></details>
  <div class="band" aria-hidden="true"></div><section class="note" id="mini"></section>
 </section>`
 branches.forEach((b,i)=>{
  const field=$('branch'+i)
  field.value=b.draft
  field.oninput=()=>{b.draft=field.value;b.result='';feedback(i);$('score').textContent=''}
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){grade();$('branch'+(i+1))?.focus()}}
  feedback(i)
 })
 $('lineage').onclick=e=>{const el=e.target.closest('.sample');if(el){el.focus();el.classList.add('peek')}}
 $('lineage').onfocusout=e=>e.target.classList.remove('peek')
 $('lineage').onmouseout=e=>{const el=e.target.closest('.sample');if(el&&!el.contains(e.relatedTarget)&&window.matchMedia?.('(hover:hover)').matches)el.blur()}
 if(rotating)rotateTimer=setInterval(rotateExamples,10000)
 observeTree();miniQuiz();$('grade').onclick=()=>grade()
 $('solutions').onclick=()=>grade(true)
}
function feedback(i){
 const b=branches[i], field=$('branch'+i), msg=$('feedback'+i)
 const correct=b.result==='yes'
 field.className=msg.className=b.result?(correct?'ok':'bad'):''
 field.setAttribute('aria-invalid',String(!!b.result&&!correct))
 msg.textContent=({yes:'✓ Richtig',empty:'Noch offen',no:'Bitte korrigieren',near:'Schreibweise prüfen',solution:'Lösung · '+b.group})[b.result]||''
}
function grade(show=false){
 let count=0
 branches.forEach((b,i)=>{
  b.draft=$('branch'+i).value
  const answer=norm(b.draft), expected=norm(b.group)
  if(answer===expected){b.result='yes';count++}
  else b.result=show?'solution':!answer?'empty':answer.length<40&&distance(answer,expected)===1?'near':'no'
  feedback(i)
 })
 $('score').textContent=count+' von '+branches.length+' richtig.'+(count===branches.length?' Alle Äste stimmen!':show?' Die Lösungen stehen direkt unter den Feldern.':' Du kannst die Einträge korrigieren und erneut prüfen.')
}
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')
let px=0,py=0
function moveArt(){
 const el=document.querySelector('.art')
 el.style.setProperty('--x',(reduced?.matches?0:px)+'px')
 el.style.setProperty('--y',(reduced?.matches?0:py-26*Math.tanh(scrollY/430))+'px')
}
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=32*(.5-e.clientX/innerWidth);py=24*(.5-e.clientY/innerHeight);moveArt()}},{passive:true})
window.addEventListener('scroll',moveArt,{passive:true})

// Induced subtree of the eight sampled subfamilies. Rotate sister branches only.
const phylogeny=['Gymnostachydoideae',['Orontioideae',['Lemnoideae',['Lasioideae',[['Pothoideae','Monsteroideae'],['Zamioculcadoideae','Aroideae']]]]]]
let topology,watchTree
function subset(node,available){
 if(typeof node==='string')return available.has(node)?node:null
 const children=shuffle(node.map(x=>subset(x,available)).filter(Boolean))
 return children.length===2?children:children[0]||null
}
function drawTree(){
 const el=$('lineage'), canvas=$('edges')
 if(!el||!canvas)return
 const bounds=el.getBoundingClientRect(), left=$('branch0').getBoundingClientRect().left-bounds.left
 if(left<=0)return
 let paths='',dots=''
 const height=n=>typeof n==='string'?0:1+Math.max(...n.map(height))
 const depth=height(topology), step=(left-12)/(depth||1)
 function draw(node,d){
  if(typeof node==='string'){
   const i=branches.findIndex(b=>b.group===node),r=$('branch'+i).getBoundingClientRect()
   return [left,r.top-bounds.top+r.height/2]
  }
  const ends=node.map(child=>draw(child,d+1)),x=9+d*step,y=(ends[0][1]+ends[1][1])/2
  for(const [tx,ty] of ends){
   const radius=Math.min(12,step*.6,Math.abs(ty-y))
   paths+='<path d="M'+x+' '+y+' V'+(ty+Math.sign(y-ty)*radius)+' Q'+x+' '+ty+' '+(x+radius)+' '+ty+' H'+tx+'"/>'
  }
  dots+='<circle cx="'+x+'" cy="'+y+'" r="'+(d?3.5:5)+'"/>'
  return [x,y]
 }
 const [x,y]=draw(topology,0)
 canvas.innerHTML='<path d="M0 '+y+' H'+x+'"/>'+paths+dots
 $('familyRoot').style.top=y+'px'
}
function observeTree(){
 watchTree?.disconnect()
 if(window.ResizeObserver){
  watchTree=new ResizeObserver(drawTree)
  watchTree.observe($('lineage'))
  main.querySelectorAll('.branch').forEach(el=>watchTree.observe(el))
 }
 drawTree()
}
const miniQuestions=[
 ['Welche beiden Gruppen teilen einen jüngeren gemeinsamen Vorfahren?',['Monstera und Anthurium','Monstera und Arum','Anthurium und Pistia'],0,'Monsteroideae und Pothoideae bilden Schwestergruppen. Folge ihren Ästen bis zum ersten gemeinsamen Knoten.'],
 ['Was ist das weiße Segel der Zimmerkalla?',['Ein Kronblatt','Ein Hochblatt','Ein steriler Teil des Kolbens'],1,'Die Spatha ist ein Hochblatt. Die Einzelblüten sitzen auf dem Kolben, dem Spadix.'],
 ['Welche Gattung steht der Glücksfeder näher?',['Wolffia','Monstera','Arum'],2,'Zamioculcadoideae und Aroideae sind Schwestergruppen. Die sehr verschiedenen Blätter können hier täuschen.'],
 ['Was bedeutet Protogynie?',['Die weibliche Phase beginnt zuerst.','Die Blüten sind immer eingeschlechtlich.','Die männliche Phase beginnt zuerst.'],0,'Die Narben sind vor der Pollenabgabe empfänglich. Das geht auch bei zwittrigen Blüten.'],
 ['Zwei Pflanzen schwimmen frei. Sind sie deshalb besonders eng verwandt?',['Ja, beide gehören zu den Lemnoideae.','Nein, Pistia und Wolffia gehören zu verschiedenen Unterfamilien.'],1,'Pistia gehört zu den Aroideae, Wolffia zu den Lemnoideae. Eine ähnliche Lebensweise kann unabhängig entstehen.']
 ,['Wohin gehört der Wasserkelch aus dem Aquarium?',['Zu den Lemnoideae wie Lemna','Zu den Aroideae wie Arum','Zu den Orontioideae wie Lysichiton'],1,'Cryptocoryne und Arum teilen einen jüngeren gemeinsamen Vorfahren als Cryptocoryne und Lemna. Unterwasserblätter allein verraten die Linie nicht.'],
 ['Welche beiden Schwimmpflanzen gehören tatsächlich derselben Unterfamilie an?',['Pistia und Lemna','Wolffia und Pistia','Lemna und Wolffia'],2,'Lemna und Wolffia gehören zu den Lemnoideae. Die schwimmende Rosette von Pistia hat sich in den Aroideae entwickelt.'],
 ['Eine Efeutute wird als „Golden Pothos“ verkauft. Was steht botanisch auf dem Etikett?',['Epipremnum aureum','Pothos scandens','Philodendron hederaceum'],0,'Der Handelsname führt in die falsche Unterfamilie. Epipremnum gehört zu den Monsteroideae, die echte Gattung Pothos zu den Pothoideae.'],
 ['Welche drei Gattungen bilden trotz ihrer Gestalt eine gemeinsame Unterfamilie?',['Arum, Pistia und Cryptocoryne','Pistia, Wolffia und Calla','Arisaema, Anthurium und Arum'],0,'Knollenpflanze, Schwimmrosette und Wasserkelch gehören alle zu den Aroideae. Die Wuchsform kann sich im Lauf der Evolution stark verändern.'],
 ['Was macht die echte Calla zur Überraschung innerhalb der Aroideae?',['Sie hat keine Spatha.','Sie trägt zwittrige Blüten.','Sie wächst auf Bäumen.'],1,'Bei Calla palustris kommen zwittrige Blüten vor. Die Faustregel, dass Aroideae getrennte männliche und weibliche Blüten haben, greift hier zu kurz.'],
 ['Welche Pflanze gehört in dieselbe Tribus wie Arum?',['Philodendron','Pistia','Sauromatum'],2,'Arum, Sauromatum und Dracunculus zählen zu den Areae. Die Tribus ist eine Gruppe innerhalb der Unterfamilie Aroideae.'],
 ['Bei welcher Pflanze kann der Kolben seine Temperatur bei Kälte regulieren?',['Symplocarpus foetidus','Lemna trisulca','Epipremnum aureum'],0,'Der Stinkkohl kann bei Kälte die eigene Wärmeproduktion erhöhen. Auch bei einer frühen Blüte bleibt der Kolben dadurch zeitweise warm.'],
 ['Welche „Wasserlinse“ schwebt oft unterhalb der Oberfläche?',['Pistia stratiotes','Lemna trisulca','Wolffia arrhiza'],1,'Die Tochterpflanzen der Dreifurchigen Wasserlinse hängen an dünnen Verbindungen zusammen. Zur Blüte erscheinen kleinere Sprosse an der Wasseroberfläche.'],
 ['Was tragen die Blattstiele von Pinellia ternata?',['Brutknöllchen','Pollenpakete','Kleine Früchte'],0,'Die Brutknöllchen können sich ablösen und zu neuen Pflanzen entwickeln. Dafür ist keine Bestäubung erforderlich.'],
 ['Wie erkennst du Pothos scandens an einem Blatt?',['Die Blattspreite ist rund und schwimmt.','Die Blattränder tragen Brutknöllchen.','Der verbreiterte Stiel wirkt wie eine zweite Spreite.'],2,'Der geflügelte Blattstiel sitzt direkt unter der eigentlichen Blattspreite. Dadurch entsteht der Eindruck zweier Blätter in einer Reihe.'],
 ['Was verändert sich, wenn zwei Schwesteräste im Baum die Seiten tauschen?',['Die Art der Bestäubung','Nur die Anordnung der Zeichnung','Die gemeinsame Abstammung'],1,'Für die Verwandtschaft zählt der jüngste gemeinsame Knoten. Der Abstand zweier Fotos auf dem Bildschirm spielt keine Rolle.'],
 ['Woran erkennt man die Verwandtschaft von Gymnostachys mit den Aronstabgewächsen am ehesten?',['An den grasartigen Blättern','An der blauen Fruchtfarbe','An den kleinen Blütenkolben'],2,'Die schmalen Blätter wirken grasartig. An einer verzweigten Achse sitzen aber mehrere schlanke Kolben mit sehr kleinen Blüten.'],
 ['Welche Gattung gehört zu den Lasioideae?',['Lasia','Lysichiton','Lemna'],0,'Lasia gibt der Unterfamilie ihren Namen. Lysichiton zählt zu den Orontioideae und Lemna zu den Lemnoideae.'],
 ['Welcher Teil des Blütenstands bildet den „Mäuseschwanz“ von Arisarum proboscideum?',['Der Blattstiel','Die Spitze der Spatha','Ein besonders langes Staubblatt'],1,'Die Hülle des Blütenstands läuft in einen dünnen Fortsatz aus. Der Kolbenanhang liegt im Inneren.'],
 ['Was sitzt zwischen den weiblichen Blüten der Zimmerkalla?',['Ein dritter, scharf abgegrenzter Kolbenabschnitt','Reife Früchte','Sterile Staubblätter'],2,'Die pilzförmigen Staminodien stehen zwischen den Fruchtknoten. Sie bilden keine eigene Zone.']
 ,['Ein Kalmus (Acorus) besitzt einen Blütenkolben. Gehört er zu den Araceae?',['Ja, zu den Orontioideae','Ja, zu den Aroideae','Nein, er gehört zu den Acoraceae'],2,'Der Kolben allein ist kein ausreichendes Familienmerkmal. Acorus gehört nach heutiger Systematik zu den Acoraceae in den Acorales.','https://www.mobot.org/mobot/research/apweb/orders/acoralesweb.htm']
 ,['Welche Kombination ist ein Paar aus verschiedenen Unterfamilien?',['Anthurium und Pothos','Monstera und Rhaphidophora','Cyrtosperma und Colocasia'],2,'Cyrtosperma gehört zu den Lasioideae, Colocasia zu den Aroideae. Der riesige pfeilförmige Blattumriss ist kein Verwandtschaftsnachweis.','https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm']
 ,['Was hat die Wärmeproduktion bei Helicodiceros experimentell bewirkt?',['Sie verändert das Verhalten der Schmeißfliegen.','Sie verdaut die Fliegen.','Sie lässt den Pollen im Kolben keimen.'],0,'Wärme und Aasgeruch locken Fliegen zum Kolbenanhang und erleichtern den Eintritt in die Blütenkammer. Die Pflanze ernährt sich nicht von ihnen.','https://pubmed.ncbi.nlm.nih.gov/15101405/']
 ,['Bei welcher Art nutzen Ameisen die Früchte und fördern so die Keimung auf Bäumen?',['Anthurium gracile','Arum italicum','Wolffia arrhiza'],0,'Die Samen von Anthurium gracile gelangen in Ameisennester in Baumkronen. Die Wurzeln der entstehenden Pflanzen helfen, diese Nester zu stabilisieren.','https://botmuc.snsb.de/qr-303/']
 ,['Was unterscheidet den Blütenstand von Ambrosina von vielen anderen Aroideae?',['Er besitzt keine Einzelblüten.','Der Kolben trennt zwei Kammern mit männlichen bzw. einer weiblichen Blüte.','Er schwimmt frei auf dem Wasser.'],1,'Die Spatha liegt auf dem Boden; der Kolben trennt die obere männliche Kammer von der unteren mit einer weiblichen Blüte.','https://www.aroidsociety.org/gallery/gibernau/aroideana/0280004.pdf']
 ,['Welche Art zeigt beim Klettern als Schindelpflanze angeschmiegte Jugendblätter?',['Lysichiton americanus','Arisaema flavum','Monstera dubia'],2,'Bei Monstera dubia sind die Jugendblätter zunächst flach an den Stamm angelegt. Erwachsene Blätter können stark anders aussehen.','https://www.missouribotanicalgarden.org/Portals/0/staff/PDFs/croat/RevisionMonsteraCentral%20AmericaTomVersionCK_TD30Jun.pdf']
 ,['Welche Gattung gehört mit Zamioculcas zu den Zamioculcadoideae?',['Gonatopus','Caladium','Scindapsus'],0,'Gonatopus hat oft ein großes mehrfach geteiltes Blatt und erscheint damit ganz anders als die Glücksfeder.','https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm']
 ,['Welche Bestäubungsbeziehung ist nicht nur eine Täuschung?',['Aasimitat von Helicodiceros','Peltandra virginica und die Fliege Elachiptera formosa','Blütenfalle von Arum maculatum'],1,'Die Fliegen nutzen Peltandra als Paarungs- und Brutplatz; ihre Larven fressen Pollen. Die Früchte bleiben dabei unbeschädigt.','https://schal-lab.cals.ncsu.edu/wp-content/uploads/sites/80/2018/10/1992PattPhytochemPeltandra.pdf']
 ,['Woran kann man Heteroblastie erkennen?',['Ein Blatt ist durch Herbstfärbung rot.','Ein Hochblatt färbt sich beim Verblühen grün.','Die Blattform ändert sich zwischen Jugend- und Adultstadium.'],2,'Syngonium podophyllum und Monstera dubia zeigen altersabhängige Änderungen der Blattgestalt, die weit über einen Farbwechsel hinausgehen.','https://www.missouribotanicalgarden.org/Portals/0/staff/PDFs/croat/RevisionOfSyngonium.pdf']
 ,['Was ist ein Merkmal des Fruchtknotens der Gattung Scindapsus?',['Eine Samenanlage','Immer mehr als hundert Samenanlagen','Keine Samenanlagen'],0,'Scindapsus besitzt eine einzelne Samenanlage je Fruchtknoten. Solche Merkmale sind für die Abgrenzung von Gattungen wertvoller als die Blattfärbung.','https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm']
 ,['Welcher der drei Namen bezeichnet keine Monsteroidee?',['Rhaphidophora','Pothos','Scindapsus'],1,'Die echte Gattung Pothos gehört zu den Pothoideae. Auch der Handelsname Satin Pothos für Scindapsus ändert daran nichts.','https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm']
 ,['Welche Aussage trifft auf Arisaema am ehesten zu?',['Bei vielen Arten können einzelne Pflanzen ihr Blütengeschlecht im Leben wechseln.','Alle Einzelblüten sind zwittrig.','Das Geschlecht ist grundsätzlich am Blatt erkennbar.'],0,'Die Größe und Reserven einer Pflanze beeinflussen bei vielen Feuerkolben, ob sie männliche oder weibliche Blütenstände entwickeln. Das gilt nicht pauschal für alle Arten.','https://encyclopaedia.alpinegardensociety.net/plants/Arisaema']
 ,['Wie überdauert Caladium bicolor eine blattlose Phase?',['Ausschließlich als Samen','Als frei schwimmende Rosette','Mit einer unterirdischen Knolle'],2,'Die Knolle speichert Reserven. Der Verlust der Blätter während einer Ruhephase bedeutet nicht zwingend das Absterben der ganzen Pflanze.','https://plants.ces.ncsu.edu/plants/caladium-bicolor/']
 ,['Welche Aussage über Philodendron bipinnatifidum ist taxonomisch sinnvoll?',['Thaumatophyllum bipinnatifidum ist eine alternative wissenschaftliche Kombination.','Der Wechsel des Namens bedeutet eine neue Unterfamilie.','Die Pflanze ist wegen ihrer Blätter eine Monstera.'],0,'Die Art wurde auch in Thaumatophyllum geführt. Kew POWO akzeptiert aktuell Philodendron bipinnatifidum; die alternative Kombination bleibt eine gültige Quizantwort.','https://powo.science.kew.org/taxon/77306988-1']
 ,['Welche Pflanze gehört zu einer näheren Verwandtschaftsgruppe von Arum als die gesuchte Gattung Anthurium?',['Anthurium gracile','Biarum tenuifolium','Pothos scandens'],1,'Biarum und Arum gehören innerhalb der Aroideae zu den Areae; Anthurium und Pothos zu den Pothoideae.','https://edoc.ub.uni-muenchen.de/14130/1/Cusimano_Natalie.pdf#page=92']
 ,['Warum ist eine dunkelviolette Spatha kein zuverlässiger Hinweis auf die Unterfamilie?',['Alle Unterfamilien haben dieselbe Blütenfarbe.','Dunkle Spathen sind nie natürlich.','Ähnliche Farben können in verschiedenen Linien entstehen.'],2,'Die Blatt- und Spathenfarbe ist ein phänotypisches Merkmal, das auch unabhängig in unterschiedlichen Linien entstehen kann. Für Verwandtschaft sind weitere Merkmale und molekulare Befunde nötig.','https://www.mdpi.com/1424-2818/17/2/136']
 ,['Was unterscheidet Rhaphidophora tetrasperma von Monstera deliciosa biogeografisch?',['Erstere stammt aus Südostasien, letztere aus Mexiko und Mittelamerika.','Beide stammen aus Südafrika.','Rhaphidophora ist eine karibische Gattung.'],0,'Die Mini-Monstera ist in Thailand und Malaysia heimisch. Die echte Monstera deliciosa kommt ursprünglich aus dem Raum Mexiko und Mittelamerika.','https://powo.science.kew.org/taxon/88594-1']
 ,['Welche Art ist natürlich sowohl in Nordostafrika als auch in Teilen Asiens verbreitet?',['Arisaema sikokianum','Arisaema flavum','Gonatopus boivinii'],1,'Das Areal des Gelben Feuerkolbens reicht von Äthiopien und Somalia über die Arabische Halbinsel bis nach China.','https://powo.science.kew.org/taxon/85646-1']
 ,['Was haben Symplocarpus, Orontium und Lysichiton gemeinsam?',['Sie sind alle frei schwimmende Wasserpflanzen.','Sie bilden die Gattung Arum.','Sie gehören zu den Orontioideae.'],2,'Die drei Gattungen gehören einer früh abzweigenden Unterfamilie an. Einige besitzen zu anderen Aronstabgewächsen sehr unterschiedlich gestaltete Blütenstände.','https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm']
 ,['Welcher Schluss aus der Phylogenie ist zulässig?',['Zwei Taxa mit einem jüngeren gemeinsamen Vorfahren sind enger verwandt.','Ein früher verzweigtes heute lebendes Taxon ist der Vorfahr aller späteren.','Die Astlänge dieser Zeichnung gibt Millionen Jahre an.'],0,'Der Lernstammbaum zeigt Verzweigungsrelationen, keine exakten Divergenzzeiten. Alle heutigen Arten sind Endpunkte eigener Evolutionslinien.','https://www.mdpi.com/1424-2818/17/2/136']
 ,['Warum steht Sauromatum venosum im Katalog nicht unter Typhonium?',['Kew akzeptiert Sauromatum als eigenständige Gattung.','Die Art ist kein Aronstabgewächs.','Typhonium ist ein deutscher Trivialname.'],0,'Molekulare Arbeiten stützen die Trennung von Sauromatum und Typhonium. Typhonium venosum bleibt ein Synonym.','https://doi.org/10.1002/tax.592009']
 ,['Welche beiden Gattungen sind wurzellose Wasserlinsen?',['Pistia und Anubias','Wolffia und Wolffiella','Spirodela und Lemna'],1,'Wolffiella und Wolffia fehlen Wurzeln. Pistia hat im Gegensatz dazu ein sehr ausgeprägtes Wurzelsystem.','https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A289057-2/general-information']
 ,['Warum ist die Gattung Anubias trotz ihres Aquarienhabitus nicht bei Lemna einzuordnen?',['Alle Wasserpflanzen sind eng verwandt.','Die Lebensweise im Wasser ist kein Beweis enger Verwandtschaft.','Anubias ist überhaupt keine Araceae.'],1,'Anubias gehört zu den Aroideae. Die an Gewässer angepassten Lemnoideae bilden eine andere evolutionäre Linie.','https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A2697-1/general-information']
 ,['Bei welcher hier gezeigten Gattung liegen die Blütenstände besonders klein und bodennah an einer weißen Spatha?',['Callopsis','Dracontium','Typhonodorum'],0,'Callopsis volkensii ist die einzige Art der Gattung. Die weibliche Zone des Kolbens ist mit der Spatha verwachsen.','https://powo.science.kew.org/taxon/2736-1/general-information']
 ,['Was imitiert der Duft von Arum palaestinum?',['Frisches Laub','Gärendes Substrat','Blütennektar ohne weitere Gerüche'],1,'Die Art lockt Taufliegen an, indem sie geruchlich gärende Substrate nachahmt. Nicht alle Aronstäbe nutzen die gleichen Duftstrategien.','https://doi.org/10.1016/j.cub.2010.09.033']

 ,["Woran lassen sich Taro (Colocasia) und Tannia (Xanthosoma) häufig unterscheiden?", ["Am Ansatz des Blattstiels", "An der Farbe des Blütenkolbens allein", "An ihrer Zugehörigkeit zu verschiedenen Pflanzenfamilien"], 0, "Bei Colocasia esculenta sitzt der Stiel innerhalb der Blattspreite, bei Xanthosoma sagittifolium am basalen Einschnitt. Beide gehören zu den Araceae.", "https://plantatlas.usf.edu/flip/plant.aspx?id=168"]
 ,["Warum ist die Gattung Adelonema wieder anerkannt worden?", ["Weil die Arten ihre Blätter verloren haben", "Molekulare Daten sprachen für die Abtrennung der neotropischen Arten von Homalomena", "Weil alle Arten inzwischen nur in Asien vorkommen"], 1, "Die Revision von 2016 trennte die neotropischen Arten als Adelonema ab. Die äußerliche Ähnlichkeit allein hatte die Verwandtschaft nicht ausreichend erklärt.", "https://doi.org/10.1600/036364416X690732"]
 ,["Welche Wasserlinse besitzt gewöhnlich nur eine Wurzel pro Sprossglied?", ["Wolffia globosa", "Spirodela polyrhiza", "Lemna minor"], 2, "Lemna minor trägt eine einzige Wurzel; Spirodela polyrhiza mehrere und Wolffia gar keine. So lässt sich eine wichtige morphologische Abstufung innerhalb der Lemnoideae erkennen.", "https://oswego.edu/academics/opportunities/rice_creek_field_station/biology/plants/digital_illustrated_flora/Flora/describe_monocots.html"]
 ,["Welche Eigenschaft macht Pistia stratiotes außerhalb ihres natürlichen Areals besonders problematisch?", ["Die rasche Bildung dichter schwimmender Bestände", "Ihre ausladenden Klettertriebe", "Die Ausbildung trockener Flugfrüchte"], 0, "Ihre vegetative Vermehrung ermöglicht großflächige Matten auf der Wasseroberfläche. Sie verändern Licht- und Sauerstoffhaushalt und können andere Pflanzen verdrängen.", "https://gd.eppo.int/taxon/PIIST/datasheet"]
]
let quizIndex=0
function miniQuiz(answer){
 const [title,options,key,why,source]=miniQuestions[quizIndex],done=answer!==undefined
 $('mini').innerHTML='<div class="label">Araceae · Familienquiz · '+(quizIndex+1)+' / '+miniQuestions.length+'</div><h2>'+title+'</h2><div class="chips">'+options.map((t,i)=>'<button class="pill '+(done?(i===key?'ok':i===answer?'bad':''):'')+'" '+(done?'disabled':'')+' onclick="miniQuiz('+i+')">'+t+(done&&i===key?' ✓':'')+'</button>').join('')+'</div>'+(done?'<p role="status">'+(answer===key?'Richtig. ':'Noch nicht ganz. ')+why+(source?' <a href="'+source+'" target="_blank" rel="noopener noreferrer">Quelle ↗</a>':'')+'</p><button class="copper" onclick="quizIndex=(quizIndex+1)%miniQuestions.length;miniQuiz()">Nächste Frage →</button>':'')
}
function exampleName(c){return c.exemplar?'<p class="small muted">Bildbeispiel · <i>'+c.exemplar+'</i></p>':''}
function dualName(c){return c.de?.length?'<div class="common">'+c.de[0]+'</div>':''}
function nameKey(s){return norm(s).replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/[‐‑–— -]/g,'')}
function matches(c,a){
 const names=[c.name,...c.aliases,...(c.de||[])]
 if(names.some(s=>nameKey(s)===nameKey(a)))return true
 if(rank(c)==='Gattung'){
  return a.startsWith(norm(c.name)+' ')||cards.some(t=>t.name.startsWith(c.name+' ')&&t.de?.some(n=>nameKey(n)===nameKey(a)))
 }
 return false
}

next()
