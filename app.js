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
const activeCards=cards.filter(c=>!c.referenceOnly),isLearned=c=>!!db.seen[c.id]&&(db.seen[c.id].version||1)===(c.quizRevision||1),known=()=>activeCards.filter(isLearned),rank=c=>c.name.includes(' ')?'Art':'Gattung'
let q,archive=false,detail=null,filter='',photo=0
function next(){
 let fresh=activeCards.filter(x=>!isLearned(x)),past=known().filter(x=>x!==q?.c&&x.id!==db.last)
 let due=past.filter(x=>db.seen[x.id].due<=Date.now()||db.seen[x.id].pin).sort((a,b)=>db.seen[a.id].due-db.seen[b.id].due)
 let c=(db.count%4===3&&due[0])||pick(fresh)||due[0]||pick(past)||pick(activeCards)
 startCard(c)
}
function startCard(c){
 if(c.referenceOnly){archive=true;detail=c;photo=0;render();return}
 q={c,step:0,answer:'',options:shuffle([c.group,...shuffle(groups.filter(g=>g!==c.group)).slice(0,2)]),clean:true,hint:!!c.guided,usedHint:false,photo:0}
 learn()
}
function learn(){archive=false;detail=null;photo=q.photo;render()}
$('learn').onclick=learn;$('archive').onclick=()=>{filter='';query='';trait='';rankFilter='';showArchive()}
function showArchive(){archive=true;detail=null;render()}
function foot(){
 $('practice').className=""
 let k=known().length
 $('learn').className=archive?'':'active';$('archive').className=archive?'active':''
 $('foot').innerHTML='<div class="meter"><div class="bar"><b style="width:'+100*k/activeCards.length+'%"></b></div>'+k+' von '+activeCards.length+' Quizkarten entdeckt</div><button onclick="about()">'+(temporary?'Nur in dieser Sitzung · ':'')+'Über das Lernarchiv ↗</button>'
}
function about(){dialog.innerHTML='<div style="max-width:540px;padding:20px"><div class="label">Araceae · Entwurf 12</div><h2>Dein Lernarchiv</h2><p>Bestimme das abgebildete Taxon und ordne es einer Unterfamilie zu. Im Stammbaum trägst du die Unterfamilien zu den gezeigten Gattungen ein. Das Diagramm zeigt eine Auswahl taxonomischer Gruppen. Die Knoten im Stammbaum zeigen gemeinsame Vorfahren. Astlängen sind ohne Zeitmaßstab.</p><br><p>„Heimat“ bezeichnet das natürliche Areal nach Plants of the World Online (Kew), Stand Dezember 2026. Ein Entstehungsort lässt sich daraus nicht ableiten. Bei Gattungen gilt das Areal für alle Arten zusammen. Eingeführte Vorkommen sind Beispiele, kein Beleg für dauerhafte Einbürgerung. Ohne Angabe bleibt der Status außerhalb der Heimat offen. Kultur und Handel zählen getrennt.</p><br><p>Alle eingebundenen Bilddateien sind lokal gespeichert. Die Bildaufgaben beziehen sich auf dokumentierte Exemplare. Ähnliche Arten und Gartenhybriden können sich auf Fotos gleichen. Zu jeder Karte findest du Bildnachweise und Literaturhinweise. Die Hauptnamen folgen Kew POWO; abweichende Klassifikationen sind möglich. Eine unabhängige fachliche Einzelprüfung steht noch aus. Der Katalog trennt aktive Quizkarten von Steckbriefen zum Nachschlagen. Schwer unterscheidbare Arten bleiben im Archiv; sie werden nicht zufällig abgefragt. Für jede Gattung gilt entweder die Gattungsabfrage oder eine Auswahl markanter Arten. Bei monotypischen Gattungen ist der Artname gesucht. Bildbeispiele können auch bei aktiven Karten nicht immer eine vollständige botanische Bestimmung ersetzen. Aroidpedia ist als Bild- und Textreferenz verlinkt; die Quizfotos stammen aus separat lizenzierten Originalquellen.</p><br><p>Deine Ergebnisse bleiben in diesem Browser. Beim Löschen der Browserdaten gehen sie verloren.</p><button onclick="dialog.close()">Schließen ×</button></div>';dialog.showModal()}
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
  $('hint').onclick=()=>{q.hint=true;if(!c.guided)q.usedHint=true;$('clue').textContent=c.hint}
 }
}
function question(c){
 return '<div class="label">'+(isLearned(c)?'Wiederholung':'Neue Pflanze')+' · '+rank(c)+'</div><h1>Welche '+rank(c)+'<br><i>siehst du?</i></h1><p>'+ (rank(c)==='Art'?'Nenne die Art auf Deutsch oder mit ihrem wissenschaftlichen Namen.':'Nenne die Gattung auf Deutsch oder mit ihrem wissenschaftlichen Namen.')+'</p>'+(c.guided?'<p class="small muted">Vergleichskarte · Die angezeigten Merkmale gehören zur Aufgabe.</p>':'')+'<div class="entry"><input id="answer" aria-label="Deutscher oder wissenschaftlicher Name" autocomplete="off" spellcheck="false" placeholder="'+(rank(c)==='Art'?'Artname':'Gattungsname')+'" required><button type="button" id="check" class="cta">Prüfen '+icon('arrow')+'</button></div><div class="row"><button id="hint">'+icon('hint')+'Hinweis</button><button onclick="reveal(false)">Auflösen →</button></div><div class="notice" id="clue">'+(q.hint?c.hint:'')+'</div><div id="msg" role="status" class="notice"></div>'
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
 if(q.step!==1||!q.chosen||q.c.referenceOnly)return
 let c=q.c,old=isLearned(c)?db.seen[c.id]:null,named=q.named&&q.clean&&!q.usedHint,group=q.chosen===c.group,level=named&&group?Math.min(3,(old?.level||0)+1):0
 db.seen[c.id]={named,group,level,due:Date.now()+[1,3,7,21][level]*86400000,pin:false,version:c.quizRevision||1}
 db.count++;db.last=c.id;q.step=2;save();render()
}
function pin(){let v=db.seen[(detail||q.c).id];v.pin=!v.pin;save();render()}
const link=(url,txt)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+txt+' ↗</a>'
function geography(c){
 const p=c.profile
 if(!p)return ''
 const scope=rank(c)==='Gattung'?'der Gattung':'der Art'
 return `<section class="geography"><div class="geoTitle"><div class="label">Heimat ${scope}</div><span class="geoSources">${link(p.source,'Kew')}${c.atlas?link(c.atlas,'Aroidpedia · Bildatlas'):''}</span></div>
 <h3>${p.region}</h3><p>${p.native}</p>
 ${p.introduced?`<p class="geoMinor"><strong>Eingeführt</strong> · z. B. ${p.introduced}</p>`:''}
 ${p.cultivation?`<p class="geoMinor"><strong>In Kultur</strong> · ${p.cultivation}</p>`:''}
 <div class="geoTraits"><strong>Lebensraum und Wuchs</strong><p>${p.habitat}</p></div>
 </section>`
}
function facts(c){
 let g=c.name.split(' ')[0],v=db.seen[c.id]
 return (c.referenceOnly?'<div class="label">Steckbrief · nicht im Zufallsquiz</div><p class="small muted">'+c.referenceReason+'</p>':'')+'<h1><i>'+c.name+'</i></h1>'+dualName(c)+exampleName(c)+'<div class="small copper">Araceae　›　'+c.group+'　›　'+g+'</div><p class="small">'+c.hint+'</p>'+(c.photoCaution?'<p class="small muted">'+c.photoCaution+'</p>':'')+geography(c)+c.facts.map(f=>'<section class="note"><div class="label">'+f.geltung+'</div><h2>'+f.titel+'</h2><p>'+f.text+'</p></section>').join('')+'<div class="row"><button class="cta" onclick="'+(detail?'showArchive()':'next()')+'">'+(detail?'Zum Archiv':'Nächste Pflanze →')+'</button>'+(!c.referenceOnly&&isLearned(c)?'<button onclick="pin()">'+(v?.pin?'✓ Vorgemerkt':'Wiederholen')+'</button>':'')+'</div><details><summary>Literatur und Bildnachweise</summary>'+link('https://www.mobot.org/mobot/research/apweb/genera/araceaegen.html','Systematik')+' · '+link(c.profile?.source||'https://powo.science.kew.org/results?q='+encodeURIComponent(c.name),'Kew · Verbreitung')+(c.profile?.extra?' · '+link(...c.profile.extra):'')+' · '+link('https://en.wikipedia.org/wiki/'+c.name.replaceAll(' ','_'),'Wikipedia')+(c.pages==='–'?'':'<p>Mayo, Bogner & Boyce (1997) · The Genera of Araceae · PDF-Suchseiten '+c.pages+'</p>')+c.facts.flatMap(f=>f.quellen).map(u=>link(u,'Fachquelle')).join(' ')+c.photos.map(([,a,l,u,w],i)=>'<p>'+(i+1)+' · '+link(u,a)+' · '+(w?link(w,l):l)+'</p>').join('')+'Referenzfotos · lokale Kopien teils verkleinert bzw. komprimiert; Darstellung teils beschnitten, Vollansicht verfügbar.</details>'
}
function openCard(i){
 startCard(cards[i]);window.scrollTo(0,0)
}
let query='',trait='',rankFilter=''
function gallery(){
 const k=known()
 main.innerHTML=`<section class="panel catalogue"><div class="label">Sammlung · ${groups.length} Unterfamilien · ${activeCards.filter(c=>rank(c)==='Art').length} Artquiz · ${activeCards.filter(c=>rank(c)==='Gattung').length} Gattungsquiz</div>
 <div class="row"><h1>Dein <i>Archiv</i></h1><div class="lookup"><input type="search" id="searchCards" placeholder="Name oder Heimat suchen" aria-label="Name oder ursprüngliches Verbreitungsgebiet"><select id="rankFilter" aria-label="Abfragetyp filtern"><option value="">Alle Karten</option><option value="quiz">Nur Quizkarten</option><option value="Art">Nur Artquiz</option><option value="Gattung">Nur Gattungsquiz</option><option value="reference">Nur Steckbriefe</option></select><select id="trait" aria-label="Lebensraum und Wuchs filtern"><option value="">Alle Merkmale</option>${[...new Set(cards.flatMap(c=>c.profile?.traits||[]))].sort().map(t=>`<option>${t}</option>`).join('')}</select></div></div>
 <p class="small">${k.length} von ${activeCards.length} Quizkarten entdeckt · ${cards.length-activeCards.length} zusätzliche Steckbriefe · ${k.filter(c=>db.seen[c.id].named).length} ohne Hilfe erkannt · ${k.filter(c=>db.seen[c.id].group).length} richtig eingeordnet</p>
 <div class="chips">${['',...groups.slice().sort()].map(g=>`<button class="pill" data-g="${g}">${g||'Alle'} · ${cards.filter(c=>!g||c.group===g).length}</button>`).join('')}</div>
 <div class="row"><span id="matches" role="status"></span><span class="muted small">Bild wählen · Quiz oder Steckbrief · ✓ entdeckt</span></div>
 <div id="collection" class="grid"></div>
 ${k.length===activeCards.length?'<details><summary>Alle Karten entdeckt · Katalog erweitern</summary>Ergänze nach KATALOG.md fünf weitere Karten aus unterrepräsentierten Gruppen. Prüfe Quellen, Fotomerkmale, Lizenzen und Dubletten. Behalte alle IDs bei.</details>':''}</section>`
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
 const subset=cards.filter(c=>(!filter||filter===c.group)&&(!rankFilter||(rankFilter==='reference'?c.referenceOnly:!c.referenceOnly&&(rankFilter==='quiz'||rank(c)===rankFilter)))&&(!trait||c.profile?.traits.includes(trait))&&[c.name,...c.de,...c.aliases,...(c.spellings||[]),c.exemplar||'',c.profile?.native||"",c.profile?.region||""].some(n=>nameKey(n).includes(nameKey(query)))).sort((a,b)=>a.name.localeCompare(b.name,'de'))
 main.querySelectorAll('[data-g]').forEach(btn=>btn.setAttribute('aria-pressed',String(filter===btn.dataset.g)))
 $('matches').textContent=subset.length===1?'1 Karte':subset.length+' Karten'
 $('collection').innerHTML=subset.map(c=>`<div class="specimen"><button class="tile" onclick="openCard(${cards.indexOf(c)})" aria-label="${c.name} ${c.referenceOnly?'nachschlagen':'üben'}"><span class="portrait"><img referrerpolicy="no-referrer" src="${c.photos[0][0]}" alt="">${isLearned(c)?'<b>✓</b>':''}</span><i>${c.name}</i><small>${c.referenceOnly?'Steckbrief · '+c.group:c.de[0]||c.group}</small></button>${!c.referenceOnly&&isLearned(c)?'<button class="read" onclick="detail=cards['+cards.indexOf(c)+'];photo=0;render();window.scrollTo(0,0)">Wissen ↗</button>':''}</div>`).join('')||'<p>Keine passende Karte. <button class="copper" onclick="document.getElementById(\'archive\').click()">Filter zurücksetzen</button></p>'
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
 const pool = mode === 'found' ? found : activeCards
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
  <button class="pill" aria-pressed="${mode==='all'}" onclick="practice('all')">Alle Quizkarten · ${activeCards.length}</button></div>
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
 ["Welche außerhalb der Araceae stehenden Pflanzen gehören ebenfalls zur Ordnung Alismatales?", ["Wasserhyazinthen und Gräser", "Seegras und Froschlöffel", "Yamswurzeln und Orchideen"], 1, "Araceae gehören zu einer frühen Verzweigung der Monokotylen. Die Alismatales umfassen neben den Aronstabgewächsen zahlreiche Süßwasserpflanzen und die verschiedenen Seegras-Linien. Die Ähnlichkeit eines Blattes mit Gras ist dafür kein Maßstab.", ["https://doi.org/10.1093/molbev/msac079"], "Evolution & Systematik"],
 ["Was macht die netzartige Blattnervatur vieler Aronstabgewächse im Vergleich zu anderen Monokotylen bemerkenswert?", ["Sie zeigt, dass sich bei Monokotylen auch stark vernetzte Adermuster entwickeln können.", "Sie beweist eine nahe Verwandtschaft mit ähnlich netznervigen Eudikotylen.", "Sie ist bei allen Araceae die unveränderte ursprüngliche Form der Monokotylen-Nervatur."], 0, "Die Hauptadern sind bei Araceae häufig fieder- oder handförmig angeordnet; feinere Adern können Netze bilden. Andere Araceae besitzen dagegen eher parallele oder streifige Muster. Auch in anderen Monokotylenlinien gibt es Netznervatur, beispielsweise bei Yamswurzeln. Auch die Spatha kann als umgebildetes Blatt sichtbare Adern tragen; das ist nicht die Nervatur einer einzelnen Blüte.", ["https://powo.science.kew.org/taxon/30000216-2/general-information", "https://doi.org/10.3732/ajb.91.10.1645"], "Evolution & Systematik"],
 ["Womit war die unabhängige Entstehung netzartiger Blattadern bei Monokotylen in einer vergleichenden Studie besonders häufig verbunden?", ["Mit der Ausbildung schmaler, steifer Blätter in offenen Habitaten", "Mit der Anpassung an submerse Lebensräume", "Mit schattigen Lebensräumen im Wald"], 2, "Givnish und Kollegen rekonstruierten 2005 mindestens 26 unabhängige Entstehungen von Netznervatur bei Monokotylen. Sowohl Netznervatur als auch fleischige Früchte waren mit schattigen Standorten assoziiert. Das spricht für wiederholte Anpassungen und nicht für eine einzige gemeinsame Herkunft dieses Merkmals.", ["https://pubmed.ncbi.nlm.nih.gov/16011923/"], "Evolution & Systematik"],
 ["Warum werden die winzigen Wasserlinsen heute als Lemnoideae innerhalb der Araceae geführt?", ["Genetische Stammbäume belegen, dass die Wasserlinsen innerhalb der Araceae stehen.", "Die frei schwimmende Lebensweise weist sie als direkte Schwestergruppe von Pistia aus.", "Die Blüten der Wasserlinsen bilden einen deutlich sichtbaren, typisch zonierten Kolben."], 0, "Die traditionell getrennt behandelten Lemnaceae sind eine stark reduzierte Linie innerhalb der Araceae. Molekulare Daten zeigen, dass etwa Pistia und Wasserlinsen unabhängig voneinander die frei schwimmende Lebensweise entwickelt haben.", ["https://pubmed.ncbi.nlm.nih.gov/21632433/", "https://doi.org/10.1002/ajb2.16117"], "Evolution & Systematik"],
 ["Warum zeigt der Lernstammbaum Zamioculcadoideae separat, obwohl man die Gruppe auch innerhalb der Aroideae finden kann?", ["Zamioculcas ist eine taxonomisch zwischen Araceae und Acoraceae stehende Linie.", "Die Einordnung als Unterfamilie ist von der gewählten Klassifikation abhängig; die enge Verwandtschaft bleibt bestehen.", "Die Zamioculcadoideae stehen in einer neueren Klassifikation außerhalb der Araceae."], 1, "Eine phylogenomische Revision von Haigh und Kollegen (2023) erweitert die Aroideae um Zamioculcadoideae. Die Oberfläche zeigt weiterhin das achtteilige Lernschema. Der Rang einer Gruppe kann sich ändern, ohne dass sich die biologische Abstammung dadurch ändert.", ["https://doi.org/10.1002/ajb2.16117"], "Evolution & Systematik"],
 ["Welche Aussage ist bei der Stellung der Lasioideae in tiefen Araceae-Stammbäumen wissenschaftlich angemessen?", ["Ihre genaue Position im Familienbaum ist heute in allen Datensätzen gleich gut belegt.", "Die Lasioideae sind Vorfahren aller heute lebenden Aroideae.", "Die Monophylie der Gruppe und ihre genaue Position im Familienbaum sind getrennte Fragen."], 2, "Auch wenn die Lasioideae als eigenständige Abstammungsgruppe gestützt sind, bleibt ihre Stellung zwischen anderen Unterfamilien in einigen Analysen unsicher. Unterschiedliche Gen-Datensätze können verschiedene gut oder weniger gut gestützte Verzweigungen liefern.", ["https://doi.org/10.1002/ajb2.16117"], "Evolution & Systematik"],
 ["Was ist mit einer frühen Abzweigung wie den Orontioideae NICHT gemeint?", ["Dass eine Linie früh vom gemeinsamen Vorfahren abzweigte.", "Dass ihre heutigen Vertreter unveränderte Vorfahren der übrigen Araceae sind.", "Dass sie mit anderen Araceae gemeinsame Vorfahren besitzen."], 1, "Alle heute lebenden Linien haben sich seit ihrer Aufspaltung weiterentwickelt. Eine frühere Verzweigung ist weder ein Beleg für unverändertes Aussehen noch ein Qualitätsurteil über die Komplexität einer Pflanze.", ["https://doi.org/10.1002/ajb2.16117", "https://www.mdpi.com/1424-2818/17/2/136", "https://doi.org/10.1007/s12052-008-0035-x"], "Evolution & Systematik"],
 ["Wo liegt der wichtigste Schwerpunkt der heutigen Artenvielfalt der Aronstabgewächse?", ["In den feuchten Tropen Mittel- und Südamerikas sowie Südostasiens", "In den subtropischen Trockenwäldern Afrikas und Australiens", "In den feuchtgemäßigten Wäldern Europas und Nordamerikas"], 0, "Araceae sind weltweit verbreitet, aber ihre größte Artenfülle liegt in feuchten tropischen Regionen, besonders in den Neotropen und Südostasien. Auch außerhalb dieser Zentren gibt es natürlich vorkommende Arten, zum Beispiel Calla, Arum oder Lysichiton.", ["https://doi.org/10.1002/ajb2.16117", "https://doi.org/10.5586/asbp.8939"], "Verbreitung & Geschichte"],
 ["Auf welchem Kontinent gibt es nach den floristischen Übersichten keine natürlich vorkommenden Araceae?", ["Australien", "Antarktika", "Afrika"], 1, "Die Familie kommt natürlicherweise auf allen Kontinenten außer der Antarktis vor. Ihre große tropische Vielfalt bedeutet nicht, dass die Familie auf Tropen beschränkt wäre. Es gibt auch Arten in kühlgemäßigten Regionen und saisonal trockenen Landschaften.", ["https://www.sciencedirect.com/science/article/pii/S0034666726001417"], "Verbreitung & Geschichte"],
 ["Welcher Fossilbefund zeigt, dass die Araceae schon zur Zeit der Dinosaurier existierten?", ["Fossile Blätter aus dem Paläozän Kolumbiens", "Knollenabdrücke aus dem frühen Miozän", "Charakteristischer fossiler Pollen aus der Unterkreide Portugals"], 2, "In Portugal wurde Pollen aus der Unterkreide beschrieben, der große Ähnlichkeit mit heutigen Vertretern der Araceae aufweist. Der Fund liefert einen frühen Beleg, dass sich die Familie schon vor über hundert Millionen Jahren differenziert hatte.", ["https://pmc.ncbi.nlm.nih.gov/articles/PMC534535/"], "Verbreitung & Geschichte"],
 ["Was verraten die etwa 60 Millionen Jahre alten Araceae-Fossilien aus dem Cerrejón-Gebiet Kolumbiens?", ["Dass damals bereits Aronstabgewächse in einem tropischen Regenwald lebten.", "Dass die heute lebenden amerikanischen Arten seitdem unverändert geblieben sind.", "Dass alle acht Unterfamilien damals in Kolumbien vorkamen."], 0, "Die fossilen Blätter aus dem Paläozän zeigen eine frühe tropische Regenwaldflora. Ein Blattfossil wurde sogar der heute noch lebenden Gattung Montrichardia zugeordnet. Solche Funde verbinden die heutige Verbreitung mit tiefen Abschnitten der Erdgeschichte.", ["https://doi.org/10.3732/ajb.0800172"], "Verbreitung & Geschichte"],
 ["Warum müssen historische Verbreitungsmodelle für die Araceae die frühere Lage der Kontinente berücksichtigen?", ["Frühere Kontinentalverbindungen und Fossilfundorte verändern die plausiblen Ausbreitungswege.", "Die heutige Lage der Kontinente genügt, wenn die Verwandtschaft bekannt ist.", "Fossilfunde weisen immer den tatsächlichen Ursprungsort einer Familie nach."], 0, "Das heutige Verbreitungsgebiet verrät nicht automatisch den Ursprungsort einer alten Pflanzenlinie. Biogeografische Modelle verbinden Stammbäume, Fossilien und die damalige Anordnung der Landmassen. Je nach Modell kann die Rekonstruktion des frühesten Areals unterschiedlich ausfallen.", ["https://doi.org/10.1111/j.1469-8137.2012.04220.x"], "Verbreitung & Geschichte"],
 ["Warum sind die tropischen Anden für den Endemismus der Araceae besonders interessant?", ["Verschiedene Höhenstufen und räumlich getrennte Täler können die Verbreitungsgebiete stark begrenzen.", "Die einheitliche Höhenlage der feuchten Anden begünstigt vor allem großräumig verbreitete Arten.", "Der Endemismus entsteht allein durch die höhere Anzahl beobachteter Zimmerpflanzenarten."], 0, "Viele Anden-Araceae besitzen sehr kleine Areale, teils innerhalb einzelner Täler oder enger Höhenbereiche. Die komplexe Topografie und begrenzte Ausbreitung sind plausible Erklärungen für die hohe lokale Artenvielfalt. Endemismus bedeutet dabei nicht automatisch eine geringe lokale Häufigkeit.", ["https://doi.org/10.5586/asbp.8939"], "Verbreitung & Geschichte"],
 ["Welche ökologische Strategie ist bei zahlreichen mediterranen Aronstabgewächsen sinnvoll?", ["Überdauerung der trockenen Jahreszeit durch besonders viele oberirdische Wurzeln", "Überdauerung der trockenen Jahreszeit durch unterirdische Speicherorgane", "Verlust der Speicherorgane durch Übergang zum epiphytischen Wuchs"], 1, "In mediterranen Klimaten fällt die Trockenzeit oft in den Sommer. Viele Vertreter der Areae und verwandte Gattungen besitzen Knollen oder andere Speicherorgane und können ungünstige Jahreszeiten ohne oberirdische Blätter überstehen. Nicht jede Art hat denselben Jahresrhythmus.", ["https://doi.org/10.5586/asbp.8939"], "Verbreitung & Geschichte"],
 ["Was zeigen fossile, miteinander durch Ausläufer verbundene Blattrosetten aus der Oberkreide Kanadas?", ["Aronstabgewächse bildeten schon damals frei schwimmende Bestände.", "Alle damaligen Araceae waren frei schwimmende Wasserpflanzen.", "Die heutigen Wasserlinsen müssen direkte Nachkommen dieser fossil erhaltenen Art sein."], 0, "Cobbania corrugata ist aus oberkreidezeitlichen Ablagerungen in Alberta bekannt. Erhalten sind Rosetten mit Wurzeln und Ausläufern, teilweise miteinander verbunden. Der Fund zeigt, dass schwimmende Pflanzenbestände schon in sehr alten Ökosystemen vorkamen.", ["https://doi.org/10.3732/ajb.94.4.609"], "Verbreitung & Geschichte"],
 ["Welche feine Struktur ist bei manchen Anthurien ein zusätzliches Unterscheidungsmerkmal der Blattnervatur?", ["Eine Reihe von Hydathoden entlang des Blattstiels", "Ausschließlich zur Blattspitze parallel verlaufende Hauptadern", "Eine randnahe Sammelader, in die seitliche Adern einmünden"], 2, "Viele Anthurien besitzen eine Sammelader nahe am Blattrand. Andere Araceae haben beispielsweise fiederförmige Seitenadern mit unterschiedlichen Querverbindungen. Solche Adermuster können die Bestimmung stützen, sind aber nicht für sich allein ein zuverlässiger Familienschlüssel.", ["https://powo.science.kew.org/taxon/30000216-2/general-information"], "Blatt & Wuchs"],
 ["Wie unterscheiden sich Luftwurzeln mancher kletternder Aronstabgewächse funktionell?", ["Haftwurzeln verankern die Pflanze, während kräftigere Nährwurzeln Wasser und Mineralstoffe aufnehmen können.", "Haftwurzeln nehmen vor allem Nährstoffe aus dem Wirtsbaum auf, Nährwurzeln dienen ausschließlich der Verankerung.", "Alle Luftwurzeln sind funktionsgleich und werden immer zu Bodenwurzeln."], 0, "Bei kletternden Araceae können Wurzeln desselben Sprosses verschiedene Aufgaben übernehmen. Kurze Haftwurzeln fixieren den Spross an einer Unterlage, längere Nährwurzeln erreichen feuchtes Substrat oder den Boden. Diese Arbeitsteilung ermöglicht den Aufstieg an Baumstämmen.", ["https://www.sciencedirect.com/science/article/pii/S0367253014000942", "https://powo.science.kew.org/taxon/30000216-2/general-information"], "Blatt & Wuchs"],
 ["Was ist der Vorteil eines Epiphyten gegenüber einer rein bodenbewohnenden Pflanze im dichten Wald?", ["Er erhält Wasser und Mineralstoffe über direkte Leitungsbahnverbindungen zum Wirtsbaum.", "Er kann eine erhöhte Position zur Lichtnutzung erreichen, ohne dem Wirtsbaum unmittelbar Nahrung zu entziehen.", "Er kann nur dann höher wachsen, wenn seine Wurzeln zu Saugorganen werden."], 1, "Aufsitzer wie zahlreiche Anthurien nutzen Bäume als mechanische Unterlage. Sie sind keine Parasiten; Wasser und Nährstoffe stammen unter anderem aus Regen und organischem Material. Kletternde und zeitweise bodengebundene Araceae sind weitere Strategien, Licht im Wald zu erreichen.", ["https://doi.org/10.5586/asbp.8939"], "Blatt & Wuchs"],
 ["Wie können Zugwurzeln manchen knollenbildenden Aronstabgewächsen helfen?", ["Sie ziehen Wasser aus benachbarten Wurzeln des Wirtsbaums.", "Sie dehnen sich aus und schieben das Speicherorgan an die Bodenoberfläche.", "Sie verkürzen sich und können das Speicherorgan tiefer in den Boden ziehen."], 2, "Bei manchen Geophyten, darunter Aronstabgewächse, gibt es kontraktile Wurzeln. Durch ihre Verkürzung kann die Pflanze ihre unterirdische Lage verändern und das empfindliche Überdauerungsorgan in einer geeigneteren Bodentiefe platzieren. Nicht alle Araceae besitzen solche Wurzeln.", ["https://powo.science.kew.org/taxon/30000216-2/general-information", "https://www.sciencedirect.com/science/article/pii/S0367253017307247"], "Blatt & Wuchs"],
 ["Was ist ein Rheophyt, wie er unter anderem bei Borneos Aronstabgewächsen vorkommt?", ["Eine an zeitweise überströmte Felsen und rasch fließendes Wasser angepasste Pflanze", "Eine ausschließlich an dauernd untergetauchte, stehende Gewässer angepasste Pflanze", "Eine Pflanze, die an salzhaltige Spritzwasserzonen des Meeres angepasst ist."], 0, "Rheophytische Araceae wachsen beispielsweise an Bachfelsen in der Hochwasserzone. Schmale, nachgiebige Blätter und feste Verankerung können helfen, die Strömung zu überstehen. Solche Arten finden sich besonders bei den Schismatoglottideae, etwa Bucephalandra.", ["https://doi.org/10.1600/036364413X661908"], "Blatt & Wuchs"],
 ["Welche Verbindung besteht zwischen Fensterblättern bei Monstera und dem Gitterblatt Aponogeton madagascariensis?", ["Beide entwickeln ihre Fenster durch mechanisches Aufreißen beim Entfalten der Spreite.", "Bei beiden können durch entwicklungsregulierten Zelltod Blattfenster entstehen, obwohl sie verschiedenen Familien angehören.", "Beide besitzen Fenster, weil sie innerhalb derselben Pflanzengattung entstanden sind."], 1, "Untersuchungen an Monstera obliqua und dem Gitterblatt belegen gezielten Zelltod während der Blattentwicklung. Aponogeton gehört wie Araceae zu den Alismatales, aber zu einer anderen Familie. Das vergleichbare Entwicklungsprinzip ist nicht automatisch ein Hinweis auf enge Verwandtschaft.", ["https://pubmed.ncbi.nlm.nih.gov/15931501/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC301395/"], "Blatt & Wuchs"],
 ["Bei hoher Luftfeuchte treten wiederholt Tropfen direkt an den Blattspitzen aus. Welcher Vorgang ist gemeint?", ["Guttation: Abgabe von flüssigem Wasser durch Hydathoden", "Transpiration: Abgabe von Wasserdampf über Spaltöffnungen", "Tau: Kondensation von Wasserdampf aus der Umgebung"], 0, "Bei Guttation presst Wurzeldruck Flüssigkeit durch spezielle Austrittsstellen (Hydathoden). Sie ist von Tau aus der Umgebung zu unterscheiden. Taro ist ein klassisches Beispiel für Guttation; das Phänomen kommt auch in anderen Pflanzenfamilien vor.", ["https://www.cambridge.org/core/books/abs/guttation/mechanism-of-guttation/A845356FBB7BEE2EAAAEBEB109D8F9AA", "https://www.rhs.org.uk/advice/understanding-plants/how-plants-lose-water"], "Blatt & Wuchs"],
 ["Welche Funktion hat luftreiches Gewebe, das bei vielen wasserbewohnenden Araceae vorkommt?", ["Es dient vorrangig der Speicherung von Stärke während Trockenzeiten.", "Es ermöglicht mit seinen Gasräumen unter anderem den inneren Sauerstofftransport.", "Es ist vor allem ein Wasserreservoir aus dicht gepackten Sukkulenzzellen."], 1, "Aerenchym besteht aus großen luftgefüllten Zwischenräumen. Bei Wasser- und Sumpfpflanzen erleichtert es die Belüftung von Gewebe, das zeitweise in sauerstoffarmem Wasser oder Boden liegt. Auch viele Araceae besitzen solche luftreichen Strukturen, etwa in den Blattstielen.", ["https://doi.org/10.1111/plb.13558", "https://sweetgum.nybg.org/science/glossary/glossary-details/?irn=238"], "Blatt & Wuchs"],
 ["Wodurch unterscheidet sich die Blattspreite eines schildförmigen (peltaten) Blattes von einem herkömmlich gestielten Blatt?", ["Der Stiel ist an einer verlängerten Blattspitze befestigt.", "Der Stiel setzt an der Basis zwischen zwei seitlichen Blattlappen an.", "Der Stiel setzt innerhalb der Blattfläche statt an deren Rand an."], 2, "Peltate Blätter sind bei einigen Araceae besonders sichtbar, etwa bei Taro. Die Lage des Blattstielansatzes hilft bei der Unterscheidung äußerlich ähnlicher Pflanzen. Das Merkmal ist weder auf Araceae beschränkt noch bei allen Arten derselben Gattung identisch.", ["https://hort.extension.wisc.edu/articles/elephant-ears-colocasia-alocasia-and-xanthosoma/"], "Blatt & Wuchs"],
 ["Warum können manche kletternde Aronstabgewächse im Jugendstadium zunächst in Richtung eines dunklen Bereichs wachsen?", ["Sie suchen die dunkle Silhouette eines Baumstammes als Kletterunterlage.", "Sie suchen besonders dunkle Flächen, weil dort Phototropismus immer am stärksten ist.", "Sie orientieren sich bereits ausschließlich nach oben, unabhängig von Baumstämmen."], 0, "Für eine Monstera aus Mittelamerika wurde Skototropismus experimentell beschrieben: junge Sprosse wachsen zunächst in Richtung dunkler Baumstämme. Nach Erreichen der Kletterunterlage ändert sich die Orientierung. Das ist eine bemerkenswerte Strategie einzelner Kletterpflanzen, keine allgemeine Eigenschaft aller Araceae.", ["https://epublications.marquette.edu/liana_articles/630/"], "Blatt & Wuchs"],
 ["Welche Zuordnung unterscheidet eine Einzelblüte von unterschiedlichen Blütenständen korrekt?", ["Rafflesia: größter unverzweigter Blütenstand; Titanenwurz: größte Einzelblüte; Talipotpalme: größte Blüte", "Rafflesia: größte Einzelblüte; Titanenwurz: einer der größten unverzweigten Blütenstände; Talipotpalme: größter verzweigter Blütenstand", "Alle drei sind einzelne Blüten."], 1, "Rafflesia arnoldii hat eine riesige Einzelblüte. Amorphophallus titanum bildet einen außergewöhnlich großen unverzweigten Kolben mit zahlreichen Einzelblüten. Die Talipotpalme (Corypha umbraculifera) bildet einen riesigen verzweigten Blütenstand. „Blume“ kann funktionell eine Schau- und Bestäubungseinheit aus vielen Einzelblüten sein.", ["https://www.rbge.org.uk/media/6222/amorphophallus-titanum-faq-2019.pdf", "https://gd.eppo.int/taxon/CPYUM"], "Blüte & Fortpflanzung"],
 ["Was ist am Größenvergleich zwischen Titanenwurz und Wolffia besonders interessant?", ["Wolffia ist zwar winzig, aber keine Blütenpflanze.", "Titanenwurz und Wolffia repräsentieren jeweils den größten und kleinsten einzelnen Kolben derselben Gattung.", "Beide gehören zu den Araceae, aber die Familie umfasst sowohl riesige Blütenstände als auch die winzigsten Blütenpflanzen."], 2, "Die Titanenwurz bildet einen riesigen Blütenstand, während Wolffia-Arten zu den kleinsten Blütenpflanzen der Erde zählen. Ihre winzigen Sprossglieder bilden bei sexueller Fortpflanzung stark reduzierte Blüten. Beide sind trotz ihrer gegensätzlichen Gestalt Teil derselben Familie.", ["https://powo.science.kew.org/taxon/30000216-2/general-information", "https://doi.org/10.1002/ajb2.16117"], "Blüte & Fortpflanzung"],
 ["Ein Aronstabgewächs bildet getrennte männliche und weibliche Einzelblüten am selben Kolben. Wie bezeichnet man diese Geschlechterverteilung?", ["Einhäusig (monoözisch), mit eingeschlechtlichen Einzelblüten", "Zweihäusig (diözisch), mit rein männlichen und rein weiblichen Pflanzen", "Zwittrig, weil der Kolben beide Geschlechter enthält"], 0, "Die Begriffe beschreiben verschiedene Ebenen. Eine Pflanze mit männlichen und weiblichen Einzelblüten auf demselben Kolben, etwa Arum, ist einhäusig; die einzelnen Blüten bleiben eingeschlechtlich. Eine zwittrige Einzelblüte enthält dagegen funktionsfähige männliche und weibliche Organe, wie oft bei Anthurium.", ["https://powo.science.kew.org/taxon/30000216-2/general-information"], "Blüte & Fortpflanzung"],
 ["Wann spricht man bei einer Pflanze von Zweihäusigkeit (Diözie) im engeren Sinne?", ["Wenn die Narben vor der Pollenabgabe reifen.", "Wenn verschiedene Individuen männliche beziehungsweise weibliche Blüten bilden.", "Wenn ein Kolben eine männliche und eine weibliche Zone besitzt."], 1, "Bei getrenntgeschlechtlichen Pflanzen kann das Geschlecht auf verschiedene Individuen verteilt sein. Arisaema ist besonders interessant, weil es bei vielen Arten nicht lebenslang festgelegt ist: Ein Individuum kann abhängig von Größe und Ressourcen in verschiedenen Jahren unterschiedliche Geschlechter ausbilden.", ["https://pubmed.ncbi.nlm.nih.gov/21653349/", "https://powo.science.kew.org/taxon/30000216-2/general-information"], "Blüte & Fortpflanzung"],
 ["Welche Wirkung hat die bei vielen Aronstabgewächsen vorkommende Vorweiblichkeit (Protogynie)?", ["Sie verhindert, dass die Pflanze jemals Pollen produziert.", "Sie zwingt alle Pflanzen zur vegetativen Vermehrung.", "Sie trennt die Empfänglichkeit der Narben zeitlich von der Pollenabgabe und begünstigt Fremdbestäubung."], 2, "Die weibliche Funktionsphase geht der männlichen voraus. Dadurch kann Pollen von einem älteren Blütenstand auf einen jüngeren, empfänglichen gelangen. Das Prinzip funktioniert sowohl bei getrennten männlichen und weiblichen Blüten am Kolben als auch bei zwittrigen Einzelblüten.", ["https://powo.science.kew.org/taxon/30000216-2/general-information", "https://doi.org/10.1111/evo.12318"], "Blüte & Fortpflanzung"],
 ["Verhindert Protogynie zwingend jede genetische Selbstbestäubung einer Pflanze?", ["Nein, etwa wenn sich die Phasen verschiedener Blütenstände derselben Pflanze überschneiden.", "Ja, sofern an einem Kolben die weibliche Phase zeitlich vor der männlichen liegt.", "Ja, Vorweiblichkeit ist mit genetischer Selbstinkompatibilität identisch."], 0, "Vorweiblichkeit erschwert Selbstbestäubung innerhalb eines Kolbens, verhindert aber nicht grundsätzlich Geitonogamie: Pollenübertragung zwischen Blütenständen desselben Individuums oder Klons. Das wurde bei Arum maculatum und A. italicum untersucht. Genetische Selbstinkompatibilität ist ein eigener Mechanismus.", ["https://qastaffprofiles.bournemouth.ac.uk/display/journal-article/9127"], "Blüte & Fortpflanzung"],
 ["Welche Aussage zur Blütenhülle (Perigon) der einzelnen Araceae-Blüten ist richtig?", ["Die Einzelblüten sind bei sämtlichen Unterfamilien stets völlig blütenhüllenlos.", "Alle Araceae-Einzelblüten besitzen zwei Kreise aus je drei Tepalen.", "Viele eingeschlechtliche Einzelblüten haben keine Blütenhülle, während manche zwittrigen Blüten kleine Perigonblätter tragen."], 2, "Bei Anthurium sind die einzelnen Blüten von kleinen Tepalen umgeben. Bei vielen Aroideae ist die Blütenhülle stark reduziert oder fehlt. Auch zwittrige, blütenhüllenlose Formen kommen vor. Die Spatha gehört zur Ebene des ganzen Blütenstands, nicht zur Einzelblüte.", ["https://powo.science.kew.org/taxon/30000216-2/general-information"], "Blüte & Fortpflanzung"],
 ["Was kann ein steriler Abschnitt des Blütenkolbens leisten, obwohl er keine funktionsfähigen Geschlechtsorgane trägt?", ["Er kann beispielsweise Duft und Wärme erzeugen oder der Führung der Bestäuber dienen.", "Er ist ausschließlich eine starre mechanische Verlängerung ohne Einfluss auf Besucher.", "Er dient immer als Reserve für nachträglich dort entstehende männliche Blüten."], 0, "Ein steriler Kolbenanhang kann die Anlockung von Bestäubern unterstützen; sterile Blüten in anderen Kolbenzonen können Nahrung anbieten oder Teil eines Fangmechanismus sein. Solche Strukturen sind bei verschiedenen Linien unterschiedlich ausgebildet und fehlen bei manchen Araceae ganz.", ["https://powo.science.kew.org/taxon/30000216-2/general-information", "https://doi.org/10.1111/evo.12318"], "Blüte & Fortpflanzung"],
 ["Was versteht man unter einem Synandrium, wie es bei mehreren Aronstabgewächsen vorkommt?", ["Einen aus mehreren Fruchtknoten zusammengesetzten weiblichen Blütenstand", "Eine verwachsene Gruppe von Staubblättern innerhalb einer männlichen Blüte", "Die Spatha einschließlich des ganzen Kolbens"], 1, "In manchen Aroideae sind die Staubblätter einer männlichen Blüte teilweise oder ganz miteinander verwachsen. Solche Details der Einzelblüten können taxonomisch informative Merkmale sein. Der als einheitliche Oberfläche wahrgenommene Kolben besteht also keineswegs überall aus gleich gebauten Blüten.", ["https://powo.science.kew.org/taxon/30000216-2/general-information"], "Blüte & Fortpflanzung"],
 ["Welche Fruchtart ist bei den Araceae besonders häufig, ohne dass sie ausnahmslos bei allen Arten vorkommt?", ["Kapselfrucht mit sehr zahlreichen staubfeinen Samen wie bei Orchideen", "Hülse wie bei Erbsen", "Beere, häufig mit fleischiger Fruchtwand"], 2, "Bei den meisten Araceae entwickeln sich einzelne, oft fleischige Beeren am Kolben. Die Lemnoideae bilden dagegen sehr kleine, reduzierte Früchte. Die Frucht eines Aronstabgewächses ist daher nicht mit dem ganzen Fruchtstand gleichzusetzen.", ["https://powo.science.kew.org/taxon/30000216-2/general-information", "https://www.idtools.org/tools/1060/index.cfm?entityID=5494&packageID=1140"], "Blüte & Fortpflanzung"],
 ["Was unterscheidet eine Blütenfalle zur Bestäubung von einer klassischen fleischfressenden Pflanze?", ["Die gefangenen Insekten werden bei der Bestäubungsfalle typischerweise wieder entlassen und transportieren Pollen.", "Die Bestäubungsfalle gewinnt wie eine Kannenpflanze vor allem Mineralstoffe aus der Beute.", "Bei beiden wird der Besuch grundsätzlich durch eine dauerhaft frei zugängliche Nektarquelle ausgelöst."], 0, "Bei vielen Fallenblüten der Araceae bleiben Besucher während der weiblichen Phase eine Zeit lang in der Blütenkammer. Wenn später Pollen verfügbar ist, können sie weiterziehen. Die Bestäubung ist das Ziel, nicht die Verdauung und Nährstoffgewinnung wie bei Karnivoren.", ["https://pubmed.ncbi.nlm.nih.gov/22965851/", "https://doi.org/10.1111/evo.12318"], "Bestäubung & Thermogenese"],
 ["Wie ist die Entwicklung von Blütenfallen innerhalb der Araceae nach vergleichender Forschung zu verstehen?", ["Die Falle entstand nur einmal und wurde von allen Arten unverändert geerbt.", "Fallenmechanismen sind in der Familie mehrfach unabhängig entstanden.", "Fallenmechanismen entstanden ausschließlich innerhalb der Gattung Arum."], 1, "Eine phylogenetische Untersuchung von Bröderbauer und Kollegen (2012) rekonstruierte mindestens zehn unabhängige Entstehungen von Blütenfallen. Verschiedene Kombinationen aus gleitfähigen Oberflächen, Sperrhaaren und anderen Strukturen haben zu mehreren funktionellen Fallentypen geführt.", ["https://pubmed.ncbi.nlm.nih.gov/22965851/"], "Bestäubung & Thermogenese"],
 ["Welche zeitliche Reihenfolge ist bei vielen vorweiblichen Kesselfallen biologisch sinnvoll?", ["Pollenabgabe, dann Eintritt der Bestäuber, dann Narbenempfänglichkeit", "Auffangen und dauerhafte Verdauung der Bestäuber", "Eintritt während der weiblichen Phase, spätere Pollenabgabe, anschließend Freilassung"], 2, "Bei vielen Arum-Arten werden Besucher während der empfänglichen weiblichen Phase festgehalten. Nach dem Wechsel in die männliche Phase und der Pollenabgabe können sie die Falle verlassen. Dadurch erhöht sich die Chance, dass sie fremden Pollen übertragen.", ["https://doi.org/10.1111/boj.12054"], "Bestäubung & Thermogenese"],
 ["Welche Belohnung können sterile männliche Blüten bei manchen von Käfern bestäubten Araceae bieten?", ["Nahrhaftes Gewebe, das die Käfer während ihres Aufenthalts fressen können", "Nur befruchtungsfähige Pollenkörner als Nahrung", "Nur Nektar aus der Spitze des sterilen Kolbenanhangs"], 0, "Bei einigen Philodendren sind sterile männliche Blüten Nahrung für Bestäuberkäfer; die Blütenkammer kann zusätzlich Schutz und einen Ort zur Paarung bieten. Nicht jede Bestäubungsbeziehung ist eine Täuschung, und nicht jede Araceae-Blütenkammer funktioniert gleich.", ["https://www.aroid.org/pollination/gibernau/gibernau1999.pdf", "https://doi.org/10.5586/asbp.8939"], "Bestäubung & Thermogenese"],
 ["Welchen ungewöhnlichen Stoff können manche Aronstabgewächse abgeben, um den Pollentransport durch Käfer zu erleichtern?", ["Ölige Sekrete, die Pollen vom Käfer ablösen", "Harzartige klebrige Sekrete, die helfen, Pollen am Käferkörper zu befestigen", "Wasserreiche Sekrete, die Pollen bereits auf dem Käferkörper keimen lassen."], 1, "Bei einigen käferbestäubten Araceae können klebrige Sekrete von Spatha oder Kolben dafür sorgen, dass trockener Pollen besser am Körper der Käfer haftet. Solche mechanischen Hilfen ergänzen Duft, Blütenform und zeitliche Abstimmung der Blühphasen.", ["https://doi.org/10.5586/asbp.8939"], "Bestäubung & Thermogenese"],
 ["Welche Bestäuber besuchen bei manchen neotropischen Anthurien und Spathiphyllum-Arten die Blüten gerade wegen ihrer Duftstoffe?", ["Männliche Prachtbienen, die Duftstoffe sammeln", "Weibliche Ölbienen, die ausschließlich Blütenöl für ihre Nester sammeln", "Honigbienen, die als Duftstoffsammler eigenes Parfüm anreichern"], 0, "Einige männliche Euglossini sammeln Duftstoffe, die für ihr eigenes Fortpflanzungsverhalten bedeutsam sind. Beim Besuch bestimmter Araceae übertragen sie Pollen. Dass viele Aronstabgewächse Fliegen oder Käfer nutzen, bedeutet also nicht, dass Bienen als Bestäuber ausgeschlossen sind.", ["https://www.mobot.org/mobot/Research/APweb/orders/Alismatalesweb.htm", "https://doi.org/10.5586/asbp.8939"], "Bestäubung & Thermogenese"],
 ["Wie können verschiedene Araceae-Arten am gleichen Standort trotz ähnlicher Blütenstände reproduktiv getrennt bleiben?", ["Die Zugehörigkeit zur gleichen Unterfamilie verhindert automatisch Kreuzungen.", "Unterschiedliche Duftbouquets und Blühzeiten können unterschiedliche Bestäuber ansprechen.", "Eine identische Duftmischung bei gleicher Blühzeit stellt eine starke präzygotische Barriere dar."], 1, "Forschungen an gemeinsam vorkommenden Aronstabgewächsen in Französisch-Guayana zeigen, dass Blütendüfte zur reproduktiven Isolation beitragen können. Duft ist damit nicht nur ein Lockmittel, sondern potenziell ein artspezifisches Signal, auch wenn die optische Gestalt ähnlich ist.", ["https://pubmed.ncbi.nlm.nih.gov/20636901/"], "Bestäubung & Thermogenese"],
 ["Wie entsteht ein großer Teil der metabolischen Wärme in thermogenen Araceae-Blütenständen?", ["Durch Rückgewinnung der Energie aus ATP bei vollständiger Kopplung der gewöhnlichen Atmungskette", "Durch Umwandlung von absorbiertem Sonnenlicht in Wärme als primärer Mechanismus", "Durch intensive Zellatmung über einen alternativen Atmungsweg, bei dem weniger Energie als ATP konserviert wird"], 2, "Bei untersuchten thermogenen Araceae spielt die alternative Oxidase (AOX) eine zentrale Rolle. Der alternative Atmungsweg umgeht einen Teil der gewöhnlichen Atmungskette, sodass weniger Energie zur ATP-Bildung konserviert und mehr als Wärme abgegeben wird. Das ist nicht exakt derselbe Mechanismus wie das klassische Entkopplungsprotein bei Säugetieren.", ["https://doi.org/10.1016/j.bbabio.2008.04.001"], "Bestäubung & Thermogenese"],
 ["Welche ökologische Bedeutung kann die Erwärmung eines Blütenstands haben?", ["Sie kann Duftstoffe besser freisetzen und manchen Bestäubern einen Wärmeanreiz bieten.", "Sie ist hauptsächlich für die Überdauerung winterlicher Ruhephasen der ganzen Pflanze verantwortlich.", "Sie dient hauptsächlich dazu, am Kolben vorhandene Pollen steril zu machen."], 0, "Wärmebildung während der Blüte kann die Ausbreitung flüchtiger Duftstoffe fördern. Experimente zeigen auch, dass manche Käfer energetisch von einer warmen Blütenkammer profitieren. Die Funktion ist je nach Art verschieden; nicht alle Araceae bilden messbare Wärme.", ["https://doi.org/10.1111/tpj.16343", "https://pubmed.ncbi.nlm.nih.gov/14628037/"], "Bestäubung & Thermogenese"],
 ["Ist blütenbezogene Thermogenese ein exklusives Merkmal der Aronstabgewächse?", ["Ja, außerhalb der Araceae kommt nur passive Erwärmung durch Sonnenlicht vor.", "Nein, sie ist auch etwa bei manchen Palmen, Magnolien und Seerosen dokumentiert.", "Sie kommt auch außerhalb der Familie vor, allerdings ausschließlich bei nah verwandten Alismatales."], 1, "Metabolische Erwärmung kommt in mehreren unabhängig entstandenen Pflanzenlinien vor. Die Araceae sind besonders reich an gut untersuchten Beispielen, aber die Fähigkeit ist nicht familienexklusiv und innerhalb der Araceae unterschiedlich ausgeprägt.", ["https://doi.org/10.1111/tpj.16343", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3219497/"], "Bestäubung & Thermogenese"],
 ["Sind Raphiden ein Alleinstellungsmerkmal der Araceae?", ["Ja, Nadelkristalle aus Calciumoxalat sind eine exklusive Neuerung dieser Familie.", "Nein, nadelförmige Calciumoxalatkristalle kommen in zahlreichen verschiedenen Pflanzenfamilien vor.", "Sie kommen bei anderen Pflanzen ausschließlich in Form von Drusen vor."], 1, "Eine systematische Übersicht von 2023 fand Raphiden in mindestens 46 untersuchten Pflanzenfamilien. Es handelt sich also um eine verbreitete, aber nicht universelle pflanzliche Struktur. Calciumoxalat kann auch in anderen Kristallformen auftreten; nicht jedes Vorkommen ist ein Beleg für Raphiden.", ["https://doi.org/10.1093/aobpla/plad031"], "Chemie & Ökologie"],
 ["Was ist neben einem möglichen Fraßschutz eine wichtige Funktion der Calciumoxalatkristalle bei Pflanzen?", ["Sie dienen als hauptsächlicher Phosphor- und Stickstoffspeicher.", "Sie ersetzen lösliche Kohlenhydrate als wichtigste Energiequelle.", "Sie können zur Regulation und Speicherung von Calcium im Gewebe beitragen."], 2, "Pflanzen können Calciumoxalat in spezialisierten Zellen bilden. Die Kristalle binden Calcium und sind an seiner Regulation beteiligt. Nadelförmige Raphiden können zudem bei Gewebeverletzung mechanisch reizen. Ihre Bedeutung und Konzentration sind je nach Art und Pflanzenteil unterschiedlich.", ["https://pubmed.ncbi.nlm.nih.gov/15862089/"], "Chemie & Ökologie"],
 ["Worin unterscheiden sich Raphiden und Drusen im Pflanzengewebe?", ["Raphiden sind Nadelbündel, Drusen sind kugelige oder sternförmige Kristallaggregate.", "Raphiden sind Einzelkristalle aus vielen kugeligen Teilchen, Drusen dagegen Nadelbündel.", "Beide unterscheiden sich lediglich durch ihre Lage in Blüte oder Blatt, nicht durch ihre Form."], 0, "Calciumoxalat kristallisiert in verschiedenen Formen. Raphiden sind Bündel länglicher Nadeln; Drusen bestehen aus mehreren zu einem Aggregat zusammengewachsenen Kristallen. Beides kann in einzelnen Aronstabgewächsen vorkommen, ist aber kein exklusiver chemischer Bauplan der Familie.", ["https://www.esalq.usp.br/lepse/imgs/conteudo_thumb/Calcium-Oxalate-Crystals-in-Monocotyledons--A-Review-of-their-Structure-and-Systematics.pdf"], "Chemie & Ökologie"],
 ["Warum können Araceae ökonomisch wichtige Nutzpflanzen sein, obwohl viele Arten reizende Stoffe enthalten?", ["Die in Kultur gehaltenen Araceae bilden grundsätzlich keine Raphiden mehr.", "Der Gehalt und die Nutzbarkeit unterscheiden sich je nach Art und Pflanzenteil; traditionell genutzte Kulturpflanzen werden gezielt verarbeitet.", "Die wirtschaftlich genutzten Knollenarten gehören zu einer Unterfamilie, in der Calciumoxalat grundsätzlich fehlt."], 1, "Taro, Tannia und einige Amorphophallus-Arten sind bedeutende Kulturpflanzen. Daraus folgt nicht, dass beliebige Araceae oder ihre rohen Pflanzenteile essbar wären. Inhaltsstoffe und traditionelle Nutzung unterscheiden sich erheblich. Die Familienzugehörigkeit allein entscheidet nicht über Eignung als Lebensmittel.", ["https://cropgenebank.sgrp.cgiar.org/images/file/other_crops/Major_Aroids_ENG.pdf", "https://pubmed.ncbi.nlm.nih.gov/15862089/"], "Chemie & Ökologie"],
 ["Welche Überdauerungsstrategie kommt nicht nur bei knollenbildenden Araceae, sondern in anderer Form auch bei Wasserlinsen vor?", ["Ein gemeinsames, homologes Rhizom in sämtlichen Wasserlinsen und Knollenpflanzen", "Ausschließlich der Aufbau einer langlebigen Samenbank", "Die Bildung ruhender, energiereicher Überdauerungsorgane"], 2, "Einige Wasserlinsen wie Spirodela polyrhiza bilden kompakte stärkereiche Turionen (Winterknospen), die absinken und ungünstige Zeiten überdauern können. Knollenpflanzen verwenden andere Speicherorgane. Es sind funktionell vergleichbare Anpassungen, keine gleichartigen anatomischen Strukturen.", ["https://doi.org/10.3390/plants13212993"], "Chemie & Ökologie"],
 ["Welche Ausbreitungsstrategie kann eine Araceae nutzen, ohne dass zuvor Blüten bestäubt werden müssen?", ["Vegetative Ausbreitung durch Ausläufer, Brutknöllchen oder abtrennbare Sprossteile", "Vorweiblichkeit mit zeitlich getrennter männlicher Phase", "Wiederholte Blüte mit besonders langer Narbenempfänglichkeit"], 0, "Neben sexueller Fortpflanzung gibt es zahlreiche vegetative Strategien: Pistia bildet Tochterrosetten, manche Pinellia Brutknöllchen und Remusatia spezialisierte vegetative Vermehrungskörper. Dadurch können neue Individuen entstehen, obwohl keine Befruchtung stattgefunden hat.", ["https://powo.science.kew.org/taxon/30000216-2/general-information"], "Chemie & Ökologie"],
 ["Welche Rolle können fleischige Beeren bei der Verbreitung tropischer Araceae spielen?", ["Sie dienen primär als Flugorgane zur Windausbreitung von Pollen.", "Sie können Tiere als Samenverbreiter anlocken; bei vielen Anthurien spielen Vögel eine wichtige Rolle.", "Die Fruchtwand bleibt grundsätzlich trocken, sodass sie die Samen ausschließlich mechanisch ausschleudert."], 1, "Viele tropische Aronstabgewächse besitzen fleischige Früchte. Vögel und andere Tiere können die Samen transportieren. Es existieren daneben weitere Ausbreitungsformen, etwa durch Wasser und Ameisen. Samen- und Pollenverbreitung sind unterschiedliche Prozesse.", ["https://doi.org/10.5586/asbp.8939"], "Chemie & Ökologie"],
 ["Welche der folgenden Gattungspaare bilden nach der hier gezeigten Phylogenie das näher verwandte Paar?", ["Monstera und Anthurium", "Monstera und Arum", "Anthurium und Pistia"], 0, "Monsteroideae (Monstera) und Pothoideae (Anthurium) bilden Schwestergruppen. Folge ihren Ästen bis zum jüngsten gemeinsamen Knoten.", ["https://www.mdpi.com/1424-2818/17/2/136"], "Evolution & Systematik"],
 ["Welche Gattung steht der Glücksfeder näher?", ["Wolffia", "Monstera", "Arum"], 2, "Im achtteiligen Lernschema sind Zamioculcadoideae und Aroideae Schwestergruppen. In einer neueren Klassifikation werden die Zamioculcadoideae in die Aroideae einbezogen; die enge Verwandtschaft bleibt.", ["https://www.mdpi.com/1424-2818/17/2/136", "https://doi.org/10.1002/ajb2.16117"], "Evolution & Systematik"],
 ["Wohin gehört der Wasserkelch aus dem Aquarium?", ["Zu den Lemnoideae wie Lemna", "Zu den Aroideae wie Arum", "Zu den Orontioideae wie Lysichiton"], 1, "Cryptocoryne und Arum teilen eine Unterfamilie, die Aroideae. Lemna gehört zu den Lemnoideae. Unterwasserblätter allein verraten die Linie nicht.", ["https://www.mobot.org/mobot/Research/APweb/orders/Alismatalesweb.htm", "https://doi.org/10.1002/ajb2.16117"], "Gattungen im Vergleich"],
 ["Welche drei Gattungen bilden trotz ihrer Gestalt eine gemeinsame Unterfamilie?", ["Arum, Pistia und Cryptocoryne", "Pistia, Wolffia und Calla", "Arisaema, Anthurium und Arum"], 0, "Knollenpflanze, Schwimmrosette und Wasserkelch gehören alle zu den Aroideae. Die Wuchsform kann sich im Lauf der Evolution stark verändern.", ["https://www.mobot.org/mobot/Research/APweb/orders/Alismatalesweb.htm", "https://doi.org/10.1002/ajb2.16117"], "Gattungen im Vergleich"],
 ["Was macht die echte Calla zur Überraschung innerhalb der Aroideae?", ["Sie hat keine Spatha.", "Sie trägt zwittrige Blüten.", "Sie wächst auf Bäumen."], 1, "Bei Calla palustris kommen zwittrige Blüten vor. Sie steht trotz dieser Ausnahme innerhalb der Aroideae; die Blütengeschlechtlichkeit ist evolutiv nicht in jeder Linie unveränderlich.", ["https://doi.org/10.1002/ajb2.16117"], "Blüte & Fortpflanzung"],
 ["Welche Pflanze gehört in dieselbe Tribus wie Arum?", ["Philodendron", "Pistia", "Sauromatum"], 2, "Arum, Sauromatum und Dracunculus zählen zu den Areae. Die Tribus ist eine Gruppe innerhalb der Unterfamilie Aroideae.", ["https://www.mobot.org/mobot/Research/APweb/orders/Alismatalesweb.htm"], "Gattungen im Vergleich"],
 ["Bei welcher Pflanze kann der Kolben seine Temperatur bei Kälte regulieren?", ["Symplocarpus foetidus", "Lemna trisulca", "Epipremnum aureum"], 0, "Der Stinkkohl kann bei Kälte die eigene Wärmeproduktion erhöhen. Auch bei einer frühen Blüte bleibt der Kolben dadurch zeitweise warm.", ["https://doi.org/10.1111/j.1365-3040.2004.01206.x"], "Bestäubung & Thermogenese"],
 ["Welche „Wasserlinse“ schwebt oft unterhalb der Oberfläche?", ["Pistia stratiotes", "Lemna trisulca", "Wolffia arrhiza"], 1, "Die Tochterpflanzen der Dreifurchigen Wasserlinse hängen an dünnen Verbindungen zusammen. Zur Blüte erscheinen kleinere Sprosse an der Wasseroberfläche.", ["https://flora-burren.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?id=38124"], "Blatt & Wuchs"],
 ["Was verändert sich, wenn zwei Schwesteräste im Baum die Seiten tauschen?", ["Die Art der Bestäubung", "Nur die Anordnung der Zeichnung", "Die gemeinsame Abstammung"], 1, "Für die Verwandtschaft zählt der jüngste gemeinsame Knoten. Der Abstand zweier Fotos auf dem Bildschirm spielt keine Rolle.", ["https://doi.org/10.1007/s12052-008-0035-x"], "Evolution & Systematik"],
 ["Woran erkennt man die Verwandtschaft von Gymnostachys mit den Aronstabgewächsen am ehesten?", ["An den grasartigen Blättern", "An der blauen Fruchtfarbe", "An den kleinen Blütenkolben"], 2, "Die schmalen Blätter wirken grasartig. An einer verzweigten Achse sitzen aber mehrere schlanke Kolben mit sehr kleinen Blüten.", ["https://powo.science.kew.org/taxon/2799-1/general-information"], "Blatt & Wuchs"],
 ["Welches Detail unterscheidet den weiblichen Kolbenabschnitt von Zantedeschia aethiopica von einem einfachen Schema aus drei klar getrennten Zonen?", ["Ein dritter, scharf abgegrenzter Kolbenabschnitt", "Reife Früchte", "Sterile Staubblätter"], 2, "Zwischen den Fruchtknoten liegen bei Zantedeschia aethiopica keulen- bis löffelförmige Staminodien. Sie bilden keine abgetrennte sterile Zone; der obere Kolbenabschnitt trägt männliche Blüten. Ein steriler Endanhang fehlt.", ["https://powo.science.kew.org/taxon/89403-1/general-information", "https://www.nzflora.info/factsheet/taxon/Zantedeschia-aethiopica.html"], "Blüte & Fortpflanzung"],
 ["Ein Kalmus (Acorus) besitzt einen Blütenkolben. Gehört er zu den Araceae?", ["Ja, zu den Orontioideae", "Ja, zu den Aroideae", "Nein, er gehört zu den Acoraceae"], 2, "Der Kolben allein ist kein ausreichendes Familienmerkmal. Acorus gehört nach heutiger Systematik zu den Acoraceae in den Acorales.", ["https://www.mobot.org/mobot/research/apweb/orders/acoralesweb.htm"], "Evolution & Systematik"],
 ["Welche Kombination ist ein Paar aus verschiedenen Unterfamilien?", ["Anthurium und Pothos", "Monstera und Rhaphidophora", "Cyrtosperma und Colocasia"], 2, "Cyrtosperma gehört zu den Lasioideae, Colocasia zu den Aroideae. Der riesige pfeilförmige Blattumriss ist kein Verwandtschaftsnachweis.", ["https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm"], "Gattungen im Vergleich"],
 ["Was hat die Wärmeproduktion bei Helicodiceros experimentell bewirkt?", ["Sie verändert das Verhalten der Schmeißfliegen.", "Sie verdaut die Fliegen.", "Sie lässt den Pollen im Kolben keimen."], 0, "Wärme und Aasgeruch locken Fliegen zum Kolbenanhang und erleichtern den Eintritt in die Blütenkammer. Die Pflanze ernährt sich nicht von ihnen.", ["https://pubmed.ncbi.nlm.nih.gov/15101405/"], "Bestäubung & Thermogenese"],
 ["Bei welcher Art nutzen Ameisen die Früchte und fördern so die Keimung auf Bäumen?", ["Anthurium gracile", "Arum italicum", "Wolffia arrhiza"], 0, "Die Samen von Anthurium gracile gelangen in Ameisennester in Baumkronen. Die Wurzeln der entstehenden Pflanzen helfen, diese Nester zu stabilisieren.", ["https://botmuc.snsb.de/qr-303/"], "Chemie & Ökologie"],
 ["Was unterscheidet den Blütenstand von Ambrosina von vielen anderen Aroideae?", ["Er besitzt keine Einzelblüten.", "Der Kolben trennt zwei Kammern mit männlichen bzw. einer weiblichen Blüte.", "Er schwimmt frei auf dem Wasser."], 1, "Die Spatha liegt auf dem Boden; der Kolben trennt die obere männliche Kammer von der unteren mit einer weiblichen Blüte.", ["https://www.aroidsociety.org/gallery/gibernau/aroideana/0280004.pdf"], "Blüte & Fortpflanzung"],
 ["Welche Gattung gehört mit Zamioculcas zu den Zamioculcadoideae?", ["Gonatopus", "Caladium", "Scindapsus"], 0, "Gonatopus hat oft ein großes mehrfach geteiltes Blatt und erscheint damit ganz anders als die Glücksfeder.", ["https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm"], "Gattungen im Vergleich"],
 ["Welche Bestäubungsbeziehung ist nicht nur eine Täuschung?", ["Aasimitat von Helicodiceros", "Peltandra virginica und die Fliege Elachiptera formosa", "Blütenfalle von Arum maculatum"], 1, "Die Fliegen nutzen Peltandra als Paarungs- und Brutplatz; ihre Larven fressen Pollen. Die Früchte bleiben dabei unbeschädigt.", ["https://schal-lab.cals.ncsu.edu/wp-content/uploads/sites/80/2018/10/1992PattPhytochemPeltandra.pdf"], "Bestäubung & Thermogenese"],
 ["Woran kann man Heteroblastie erkennen?", ["Ein Blatt ist durch Herbstfärbung rot.", "Ein Hochblatt färbt sich beim Verblühen grün.", "Die Blattform ändert sich zwischen Jugend- und Adultstadium."], 2, "Syngonium podophyllum und Monstera dubia zeigen altersabhängige Änderungen der Blattgestalt, die weit über einen Farbwechsel hinausgehen.", ["https://www.missouribotanicalgarden.org/Portals/0/staff/PDFs/croat/RevisionOfSyngonium.pdf"], "Blatt & Wuchs"],
 ["Was ist ein Merkmal des Fruchtknotens der Gattung Scindapsus?", ["Eine Samenanlage", "Immer mehr als hundert Samenanlagen", "Keine Samenanlagen"], 0, "Scindapsus besitzt eine einzelne Samenanlage je Fruchtknoten. Solche Merkmale sind für die Abgrenzung von Gattungen wertvoller als die Blattfärbung.", ["https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm"], "Blüte & Fortpflanzung"],
 ["Welcher der drei Namen bezeichnet keine Monsteroidee?", ["Rhaphidophora", "Pothos", "Scindapsus"], 1, "Die echte Gattung Pothos gehört zu den Pothoideae. Auch der Handelsname Satin Pothos für Scindapsus ändert daran nichts.", ["https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm"], "Gattungen im Vergleich"],
 ["Welche Aussage trifft auf Arisaema am ehesten zu?", ["Bei vielen Arten können einzelne Pflanzen ihr Blütengeschlecht im Leben wechseln.", "Alle Einzelblüten sind zwittrig.", "Das Geschlecht ist grundsätzlich am Blatt erkennbar."], 0, "Die Größe und Reserven einer Pflanze beeinflussen bei vielen Feuerkolben, ob sie männliche oder weibliche Blütenstände entwickeln. Das gilt nicht pauschal für alle Arten.", ["https://pubmed.ncbi.nlm.nih.gov/21653349/", "https://pubmed.ncbi.nlm.nih.gov/28312103/"], "Blüte & Fortpflanzung"],
 ["Welche Aussage über Philodendron bipinnatifidum ist taxonomisch sinnvoll?", ["Thaumatophyllum bipinnatifidum ist eine alternative wissenschaftliche Kombination.", "Der Wechsel des Namens bedeutet eine neue Unterfamilie.", "Die Pflanze ist wegen ihrer Blätter eine Monstera."], 0, "Die Art wurde auch in Thaumatophyllum geführt. Kew POWO akzeptiert aktuell Philodendron bipinnatifidum; die alternative Kombination bleibt eine gültige Quizantwort.", ["https://powo.science.kew.org/taxon/77306988-1"], "Evolution & Systematik"],
 ["Was unterscheidet Rhaphidophora tetrasperma von Monstera deliciosa biogeografisch?", ["Erstere stammt aus Südostasien, letztere aus Mexiko und Mittelamerika.", "Beide stammen aus Südafrika.", "Rhaphidophora ist eine karibische Gattung."], 0, "Die Mini-Monstera ist in Thailand und Malaysia heimisch. Die echte Monstera deliciosa kommt ursprünglich aus dem Raum Mexiko und Mittelamerika.", ["https://powo.science.kew.org/taxon/88594-1", "https://powo.science.kew.org/taxon/87478-1"], "Verbreitung & Geschichte"],
 ["Welche Art ist natürlich sowohl in Nordostafrika als auch in Teilen Asiens verbreitet?", ["Arisaema sikokianum", "Arisaema flavum", "Gonatopus boivinii"], 1, "Das Areal des Gelben Feuerkolbens reicht von Äthiopien und Somalia über die Arabische Halbinsel bis nach China.", ["https://powo.science.kew.org/taxon/85646-1"], "Verbreitung & Geschichte"],
 ["Was haben Symplocarpus, Orontium und Lysichiton gemeinsam?", ["Sie sind alle frei schwimmende Wasserpflanzen.", "Sie bilden die Gattung Arum.", "Sie gehören zu den Orontioideae."], 2, "Die drei Gattungen gehören einer früh abzweigenden Unterfamilie an. Einige besitzen zu anderen Aronstabgewächsen sehr unterschiedlich gestaltete Blütenstände.", ["https://www.mobot.org/mobot/research/Apweb/orders/alismatalesweb.htm"], "Gattungen im Vergleich"],
 ["Warum steht Sauromatum venosum im Katalog nicht unter Typhonium?", ["Kew akzeptiert Sauromatum als eigenständige Gattung.", "Die Art ist kein Aronstabgewächs.", "Typhonium ist ein deutscher Trivialname."], 0, "Molekulare Arbeiten stützen die Trennung von Sauromatum und Typhonium. Typhonium venosum bleibt ein Synonym.", ["https://doi.org/10.1002/tax.592009"], "Evolution & Systematik"],
 ["Was imitiert der Duft von Arum palaestinum?", ["Frisches Laub", "Gärendes Substrat", "Blütennektar ohne weitere Gerüche"], 1, "Die Art lockt Taufliegen an, indem sie geruchlich gärende Substrate nachahmt. Nicht alle Aronstäbe nutzen die gleichen Duftstrategien.", ["https://doi.org/10.1016/j.cub.2010.09.033"], "Bestäubung & Thermogenese"],
 ["Woran lassen sich Taro (Colocasia) und Tannia (Xanthosoma) häufig unterscheiden?", ["Am Ansatz des Blattstiels", "An der Farbe des Blütenkolbens allein", "An ihrer Zugehörigkeit zu verschiedenen Pflanzenfamilien"], 0, "Bei Colocasia esculenta sitzt der Stiel innerhalb der Blattspreite, bei Xanthosoma sagittifolium am basalen Einschnitt. Beide gehören zu den Araceae.", ["https://plantatlas.usf.edu/flip/plant.aspx?id=168"], "Gattungen im Vergleich"],
 ["Warum ist die Gattung Adelonema wieder anerkannt worden?", ["Weil die Arten ihre Blätter verloren haben", "Molekulare Daten sprachen für die Abtrennung der neotropischen Arten von Homalomena", "Weil alle Arten inzwischen nur in Asien vorkommen"], 1, "Die Revision von 2016 trennte die neotropischen Arten als Adelonema ab. Die äußerliche Ähnlichkeit allein hatte die Verwandtschaft nicht ausreichend erklärt.", ["https://doi.org/10.1600/036364416X690732"], "Evolution & Systematik"],
 ["Welche Wasserlinse besitzt gewöhnlich nur eine Wurzel pro Sprossglied?", ["Wolffia globosa", "Spirodela polyrhiza", "Lemna minor"], 2, "Lemna minor trägt gewöhnlich eine einzige Wurzel; Spirodela polyrhiza mehrere und Wolffia gar keine. So lässt sich eine wichtige morphologische Abstufung innerhalb der Lemnoideae erkennen.", ["https://oswego.edu/academics/opportunities/rice_creek_field_station/biology/plants/digital_illustrated_flora/Flora/describe_monocots.html", "https://plants.ces.ncsu.edu/plants/lemna-minor/common-name/common-duckweed/"], "Gattungen im Vergleich"],
 ["Welche Eigenschaft macht Pistia stratiotes außerhalb ihres natürlichen Areals besonders problematisch?", ["Die rasche Bildung dichter schwimmender Bestände", "Ihre ausladenden Klettertriebe", "Die Ausbildung trockener Flugfrüchte"], 0, "Ihre vegetative Vermehrung ermöglicht großflächige Matten auf der Wasseroberfläche. Sie verändern Licht- und Sauerstoffhaushalt und können andere Pflanzen verdrängen.", ["https://gd.eppo.int/taxon/PIIST/datasheet"], "Chemie & Ökologie"]
]
// One shuffled round per topic; changing the topic starts a new round.
const miniTopics=['Evolution & Systematik','Verbreitung & Geschichte','Blatt & Wuchs','Blüte & Fortpflanzung','Bestäubung & Thermogenese','Chemie & Ökologie','Gattungen im Vergleich']
let miniTopic='',miniDeck=[],quizIndex=0,miniAnswer=null,miniOptionOrder=[]
const miniEscape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function miniPrepare(){
 miniAnswer=null;miniOptionOrder=shuffle(miniQuestions[miniDeck[quizIndex]][1].map((_,i)=>i))
}
function miniRound(topic='',avoid=-1){
 miniTopic=miniTopics.includes(topic)?topic:''
 miniDeck=shuffle(miniQuestions.map((q,i)=>i).filter(i=>!miniTopic||miniQuestions[i][5]===miniTopic))
 if(miniDeck.length>1&&miniDeck[0]===avoid)[miniDeck[0],miniDeck[1]]=[miniDeck[1],miniDeck[0]]
 quizIndex=0;miniPrepare();miniQuiz()
}
function miniNext(){
 if(quizIndex+1>=miniDeck.length){miniRound(miniTopic,miniDeck[quizIndex]);return}
 quizIndex++;miniPrepare();miniQuiz()
}
function miniQuiz(answer){
 if(!miniDeck.length){miniRound();return}
 const [title,options,key,why,source,topic]=miniQuestions[miniDeck[quizIndex]]
 if(answer!==undefined&&miniAnswer===null&&miniOptionOrder.includes(answer))miniAnswer=answer
 const done=miniAnswer!==null,srcs=Array.isArray(source)?source:source?[source]:[]
 const themes=['',...miniTopics].map(t=>'<option value="'+miniEscape(t)+'" '+(t===miniTopic?'selected':'')+'>'+miniEscape(t||'Alle Themen')+' · '+(t?miniQuestions.filter(q=>q[5]===t).length:miniQuestions.length)+'</option>').join('')
 const refs=srcs.map((url,i)=>'<a href="'+miniEscape(url)+'" target="_blank" rel="noopener noreferrer">Quelle'+(srcs.length>1?' '+(i+1):'')+' ↗</a>').join(' · ')
 $('mini').innerHTML='<div class="row" style="align-items:center;gap:12px"><div class="label">Araceae · Familienquiz · '+(quizIndex+1)+' / '+miniDeck.length+'</div><select id="miniTopic" aria-label="Thema des Familienquiz" style="max-width:100%;font-size:14px;cursor:pointer" onchange="miniRound(this.value)">'+themes+'</select></div>'
  +(!miniTopic?'<p class="small muted" style="margin-top:10px">'+miniEscape(topic)+'</p>':'')
  +'<h2 id="miniTitle">'+miniEscape(title)+'</h2><div class="chips" style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px" role="group" aria-labelledby="miniTitle">'
  +miniOptionOrder.map(i=>'<button class="pill '+(done?(i===key?'ok':i===miniAnswer?'bad':''):'')+'" style="width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;line-height:1.35" '+(done?'disabled':'')+' onclick="miniQuiz('+i+')">'+miniEscape(options[i])+(done&&i===key?' ✓':'')+'</button>').join('')+'</div>'
  +(done?'<p role="status">'+(miniAnswer===key?'Richtig. ':'Noch nicht ganz. ')+miniEscape(why)+(refs?' '+refs:'')+'</p>':'')
  +'<button class="copper" onclick="miniNext()">'+(done?(quizIndex+1===miniDeck.length?'Neue Runde ↻':'Nächste Frage →'):'Überspringen →')+'</button>'
}
function exampleName(c){return c.exemplar?'<p class="small muted">Bildbeispiel · <i>'+c.exemplar+'</i></p>':''}
function dualName(c){return c.de?.length?'<div class="common">'+c.de[0]+'</div>':''}
function nameKey(s){return norm(s).replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/[‐‑–— -]/g,'')}
function matches(c,a){
 const names=[c.name,...c.aliases,...(c.de||[]),...(c.spellings||[])]
 if(names.some(s=>nameKey(s)===nameKey(a)))return true
 if(rank(c)==='Gattung'){
  return a.startsWith(norm(c.name)+' ')||cards.some(t=>t.name.startsWith(c.name+' ')&&[t.name,...t.aliases,...(t.de||[]),...(t.spellings||[])].some(n=>nameKey(n)===nameKey(a)))
 }
 return false
}

next()
