const TOPICS=window.TRAINER_TOPICS;
const STORAGE='spanishTrainerV3';
const CONTENT_REVISION=24;
const REV2_ADDITIONS={colors:['los colores'],months:['Los meses del año'],conversations:['Mucho gusto','No sé','¿Cómo se llama?','Se llama...'],school:['un pupitre','una silla','una pizarra','un bolígrafo','una tiza','unas tijeras','una hoja','una escuela','un profesor','una clase','una regla','un pegamento']};
const REV3_ADDITIONS={conversations:['¿Cuántos años tienes?','Tengo once años.'],school:['un rotulador']};
const REV7_ADDITIONS={animals:['una vaca','una cabra','una oveja','un caballo','una gallina','un pato','un conejo','un burro','un lobo','un león']};
const REV9_ADDITIONS={verb_practice:['estar alegre']};
const REV12_ADDITIONS={animals:["un tigre", "una cebra", "una jirafa", "un elefante", "un mono", "un gorila", "un oso panda", "un oso polar", "un koala", "un loro", "un canguro", "un rinoceronte", "un águila", "un ciervo", "un cerdo", "un ratón", "un zorro", "un gallo", "un búho", "un toro", "una ardilla", "un hámster", "un pingüino", "una ballena", "un delfín", "un tiburón", "un pulpo", "una foca", "una tortuga", "una serpiente", "un cocodrilo", "un murciélago", "un caracol"],numerals:["veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve", "treinta", "treinta y uno", "treinta y dos", "treinta y tres", "treinta y cuatro", "treinta y cinco", "treinta y seis", "treinta y siete", "treinta y ocho", "treinta y nueve", "cuarenta", "cuarenta y uno", "cuarenta y dos", "cuarenta y tres", "cuarenta y cuatro", "cuarenta y cinco", "cuarenta y seis", "cuarenta y siete", "cuarenta y ocho", "cuarenta y nueve", "cincuenta", "cincuenta y uno", "cincuenta y dos", "cincuenta y tres", "cincuenta y cuatro", "cincuenta y cinco", "cincuenta y seis", "cincuenta y siete", "cincuenta y ocho", "cincuenta y nueve", "sesenta"]};
const REV13_ANIMALS=["un tigre", "una cebra", "una jirafa", "un elefante", "un mono", "un gorila", "un oso panda", "un oso polar", "un koala", "un loro", "un canguro", "un rinoceronte", "un águila", "un ciervo", "un cerdo", "un ratón", "un zorro", "un gallo", "un búho", "un toro", "una ardilla", "un hámster", "un pingüino", "una ballena", "un delfín", "un tiburón", "un pulpo", "una foca", "una tortuga", "una serpiente", "un cocodrilo", "un murciélago", "un caracol"];
const PRE_V4_TOPICS=['colors','weekdays','months','ser','conversations','school','adjectives'];
const PRE_V5_TOPICS=['colors','weekdays','months','ser','conversations','school','adjectives','numerals'];
const PRE_V6_TOPICS=['colors','weekdays','months','ser','conversations','school','adjectives','numerals','tener'];
const PRE_V8_TOPICS=['colors','weekdays','months','ser','conversations','school','adjectives','numerals','tener','animals'];
const PRE_V21_TOPICS=['colors','weekdays','months','ser','tener','estar','verb_practice','conversations','school','adjectives','animals','numerals'];
const PRE_V22_TOPICS=['colors','weekdays','months','ser','tener','estar','estudiar','trabajar','verb_practice','conversations','school','adjectives','animals','numerals'];
const PRE_V23_TOPICS=["colors", "weekdays", "months", "ser", "tener", "estar", "jugar", "dibujar", "cantar", "bailar", "estudiar", "trabajar", "verb_practice", "conversations", "school", "adjectives", "animals", "numerals"];
const REV15_HOME_ADDITIONS=["el techo", "el lavabo", "el fregadero", "el suelo", "la pared", "el frigorífico", "la cama", "la estantería", "el armario", "el sillón", "la lavadora", "la habitación", "la mesa de estudio", "el ordenador", "los libros", "Aquí hay...", "Mira mi habitación.", "Es pequeña pero muy bonita.", "En la estantería tengo los libros.", "Al lado está el armario.", "Sobre la mesa de estudio tengo el ordenador."];
const REV16_HOME_ADDITIONS=["los muebles", "hay", "está", "están", "pequeña", "bonita", "al lado", "sobre", "¡Qué bonita!", "En la estantería tengo los libros y al lado está el armario."];
const V39_HOME_ACTIVE_DEFAULT=["un techo", "un lavabo", "un cuarto de baño", "un salón", "un fregadero", "un pasillo", "un dormitorio", "un suelo", "una pared", "un frigorífico", "Aquí hay...", "una terraza", "una cocina", "una cama", "una estantería", "un armario", "un sillón", "una lavadora", "una habitación", "Mira mi habitación. Es pequeña pero muy bonita. En la estantería tengo los libros y al lado está el armario. Sobre la mesa de estudio tengo el ordenador.", "un jardín", "un garaje", "un comedor", "un cuarto", "una ventana", "un fogón", "un horno", "un lavavajillas", "un microondas", "un apartamento", "un piso", "un ascensor", "una mesa", "una silla", "un sofá", "un diván", "una mesita", "un televisor", "un ordenador", "un cuadro", "unas cortinas", "un ropero", "una lámpara", "una bañera", "una ducha", "un espejo", "una alfombra"];
const REV23_HOME_FURNITURE=["una mesa", "una silla", "un sofá", "un diván", "un sillón", "una mesita", "un televisor", "un ordenador", "un cuadro", "unas cortinas", "una cama", "un armario", "un ropero", "una estantería", "una lámpara", "una bañera", "una ducha", "un lavabo", "un espejo", "una alfombra"];
const V31_HOME_ARTICLE_MAP={"la casa": "una casa", "el piso": "un piso", "el salón": "un salón", "el comedor": "un comedor", "la cocina": "una cocina", "el dormitorio": "un dormitorio", "el cuarto de baño": "un cuarto de baño", "el estudio": "un estudio", "la entrada": "una entrada", "el pasillo": "un pasillo", "el jardín": "un jardín", "el garaje": "un garaje", "la terraza": "una terraza", "el balcón": "un balcón", "el techo": "un techo", "el lavabo": "un lavabo", "el fregadero": "un fregadero", "el suelo": "un suelo", "la pared": "una pared", "el frigorífico": "un frigorífico", "la cama": "una cama", "la estantería": "una estantería", "el armario": "un armario", "el sillón": "un sillón", "la lavadora": "una lavadora", "la habitación": "una habitación", "la mesa de estudio": "una mesa de estudio", "el ordenador": "un ordenador", "los libros": "unos libros", "los muebles": "unos muebles"};
const REV21_HOME_ACTIVE_ADDITIONS=["un apartamento", "un piso", "un ascensor"];
const REV22_HOME_ENSURE_ACTIVE=["un apartamento","un piso","un ascensor"];
const REV20_HOME_ACTIVE_ADDITIONS=["un cuarto", "una ventana", "un fogón", "un horno", "un lavavajillas", "un microondas"];
const REV18_HOME_ACTIVE_ADDITIONS=["un jardín","un garaje","un comedor"];
const PRE_V28_TOPICS=["colors", "weekdays", "months", "ser", "tener", "estar", "jugar", "dibujar", "cantar", "bailar", "estudiar", "trabajar", "saltar", "comer", "beber", "leer", "aprender", "vivir", "escribir", "verb_practice", "conversations", "school", "adjectives", "animals", "furniture", "prepositions", "numerals"];
const PRE_V2_TOPICS=['colors','weekdays','months','ser','conversations','school'];
function defaultState(){
  const stats={}; const active={};
  Object.values(TOPICS).forEach(t=>{stats[t.id]={learned:[],correct:0,total:0,streak:0,bestStreak:0,studyIndex:0};active[t.id]=t.words.map(w=>w.es)});
  if(TOPICS.my_home)active.my_home=V39_HOME_ACTIVE_DEFAULT.filter(word=>TOPICS.my_home.words.some(w=>w.es===word));
  return {settings:{rate:.88,autoSpeak:true,voiceURI:'',ruVoiceURI:'',homeNewWordsV38Enabled:true,active,pronunciation:{topics:Object.keys(TOPICS),content:'all'}},stats};
}
function loadState(){
  let s; try{s=JSON.parse(localStorage.getItem(STORAGE)||'null')}catch(e){}
  const d=defaultState();
  if(!s)s=d;
  s.settings=s.settings||d.settings; s.settings.active=s.settings.active||d.settings.active; if(typeof s.settings.voiceURI!=='string')s.settings.voiceURI=''; if(typeof s.settings.ruVoiceURI!=='string')s.settings.ruVoiceURI='';
  s.settings.pronunciation=Object.assign({},d.settings.pronunciation,s.settings.pronunciation||{});
  s.settings.pronunciation.topics=Array.isArray(s.settings.pronunciation.topics)?s.settings.pronunciation.topics.filter(id=>TOPICS[id]):d.settings.pronunciation.topics;
  if(!['words','basic','all'].includes(s.settings.pronunciation.content))s.settings.pronunciation.content=d.settings.pronunciation.content;
  s.stats=s.stats||{};
  Object.values(TOPICS).forEach(t=>{
    s.settings.active[t.id]=Array.isArray(s.settings.active[t.id])?s.settings.active[t.id].filter(x=>t.words.some(w=>w.es===x)):d.settings.active[t.id];
    s.stats[t.id]=Object.assign({},d.stats[t.id],s.stats[t.id]||{});
  });
  const currentRevision=Number(s.contentRevision)||0;
  if(currentRevision<2){
    Object.entries(REV2_ADDITIONS).forEach(([id,words])=>{
      if(!TOPICS[id])return;
      const arr=s.settings.active[id]||(s.settings.active[id]=[]);
      words.forEach(word=>{if(TOPICS[id].words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word)});
    });
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V2_TOPICS.every(id=>selected.includes(id))&&!selected.includes('adjectives'))selected.push('adjectives');
  }
  if(currentRevision<3){
    Object.entries(REV3_ADDITIONS).forEach(([id,words])=>{
      if(!TOPICS[id])return;
      const arr=s.settings.active[id]||(s.settings.active[id]=[]);
      words.forEach(word=>{if(TOPICS[id].words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word)});
    });
  }
  if(currentRevision<4){
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V4_TOPICS.every(id=>selected.includes(id))&&!selected.includes('numerals'))selected.push('numerals');
  }
  if(currentRevision<5){
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V5_TOPICS.every(id=>selected.includes(id))&&!selected.includes('tener'))selected.push('tener');
  }
  if(currentRevision<6){
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V6_TOPICS.every(id=>selected.includes(id))&&!selected.includes('animals'))selected.push('animals');
  }
  if(currentRevision<7){
    Object.entries(REV7_ADDITIONS).forEach(([id,words])=>{
      if(!TOPICS[id])return;
      const arr=s.settings.active[id]||(s.settings.active[id]=[]);
      words.forEach(word=>{if(TOPICS[id].words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word)});
    });
  }
  if(currentRevision<8){
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V8_TOPICS.every(id=>selected.includes(id))){
      if(TOPICS.estar&&!selected.includes('estar'))selected.push('estar');
      if(TOPICS.verb_practice&&!selected.includes('verb_practice'))selected.push('verb_practice');
    }
  }
  if(currentRevision<9){
    Object.entries(REV9_ADDITIONS).forEach(([id,words])=>{
      if(!TOPICS[id])return;
      const arr=s.settings.active[id]||(s.settings.active[id]=[]);
      words.forEach(word=>{if(TOPICS[id].words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word)});
    });
  }
  if(currentRevision<10){
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V21_TOPICS.every(id=>selected.includes(id))){
      if(TOPICS.estudiar&&!selected.includes('estudiar'))selected.push('estudiar');
      if(TOPICS.trabajar&&!selected.includes('trabajar'))selected.push('trabajar');
    }
  }
  if(currentRevision<11){
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V22_TOPICS.every(id=>selected.includes(id))){
      ['jugar','dibujar','cantar','bailar'].forEach(id=>{if(TOPICS[id]&&!selected.includes(id))selected.push(id)});
    }
  }
  if(currentRevision<12){
    Object.entries(REV12_ADDITIONS).forEach(([id,words])=>{
      if(!TOPICS[id])return;
      const arr=s.settings.active[id]||(s.settings.active[id]=[]);
      words.forEach(word=>{if(TOPICS[id].words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word)});
    });
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V23_TOPICS.every(id=>selected.includes(id))){
      ['saltar','comer','beber','leer','aprender','vivir','escribir','furniture','prepositions'].forEach(id=>{
        if(TOPICS[id]&&!selected.includes(id))selected.push(id);
      });
    }
  }
  if(currentRevision<13){
    if(TOPICS.animals){
      const arr=s.settings.active.animals||(s.settings.active.animals=[]);
      REV13_ANIMALS.forEach(word=>{
        if(TOPICS.animals.words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word);
      });
    }
  }
  if(currentRevision<14){
    const selected=s.settings.pronunciation.topics||[];
    if(PRE_V28_TOPICS.every(id=>selected.includes(id))&&TOPICS.my_home&&!selected.includes('my_home')){
      selected.push('my_home');
    }
  }
  if(currentRevision<15){
    if(TOPICS.my_home){
      const arr=s.settings.active.my_home||(s.settings.active.my_home=[]);
      REV15_HOME_ADDITIONS.forEach(word=>{
        if(TOPICS.my_home.words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word);
      });
    }
  }
  if(currentRevision<16){
    if(TOPICS.my_home){
      const arr=s.settings.active.my_home||(s.settings.active.my_home=[]);
      REV16_HOME_ADDITIONS.forEach(word=>{
        if(TOPICS.my_home.words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word);
      });
    }
  }
  if(currentRevision<17){
    if(TOPICS.my_home){
      s.settings.active.my_home=V39_HOME_ACTIVE_DEFAULT.filter(word=>TOPICS.my_home.words.some(w=>w.es===word));
      const st=s.stats.my_home;
      if(st&&Array.isArray(st.learned)){
        st.learned=[...new Set(st.learned.map(x=>V31_HOME_ARTICLE_MAP[x]||x).filter(x=>TOPICS.my_home.words.some(w=>w.es===x)))];
        st.studyIndex=0;
      }
    }
  }
  if(currentRevision<18){
    if(TOPICS.my_home){
      const arr=s.settings.active.my_home||(s.settings.active.my_home=[]);
      REV18_HOME_ACTIVE_ADDITIONS.forEach(word=>{
        if(TOPICS.my_home.words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word);
      });
    }
  }
  if(currentRevision<19){
    const selected=s.settings.pronunciation.topics||[];
    const previousIds=Object.keys(TOPICS).filter(id=>id!=='where_is');
    if(previousIds.every(id=>selected.includes(id))&&TOPICS.where_is&&!selected.includes('where_is')){
      selected.push('where_is');
    }
  }
  if(currentRevision<20){
    if(TOPICS.my_home){
      const arr=s.settings.active.my_home||(s.settings.active.my_home=[]);
      REV20_HOME_ACTIVE_ADDITIONS.forEach(word=>{
        if(TOPICS.my_home.words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word);
      });
    }
  }
  if(currentRevision<21){
    if(TOPICS.my_home){
      const arr=s.settings.active.my_home||(s.settings.active.my_home=[]);
      REV21_HOME_ACTIVE_ADDITIONS.forEach(word=>{
        if(TOPICS.my_home.words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word);
      });
    }
  }
  // v38: one-time recovery for the new Mi casa words.
  // A separate marker protects users who subsequently disable a word manually.
  if(s.settings.homeNewWordsV38Enabled!==true){
    if(TOPICS.my_home){
      const chosen=s.settings.active.my_home||(s.settings.active.my_home=[]);
      REV22_HOME_ENSURE_ACTIVE.forEach(word=>{
        if(TOPICS.my_home.words.some(w=>w.es===word)&&!chosen.includes(word))chosen.push(word);
      });
    }
    s.settings.homeNewWordsV38Enabled=true;
  }
  if(currentRevision<23){
    if(TOPICS.my_home){
      const arr=s.settings.active.my_home||(s.settings.active.my_home=[]);
      REV23_HOME_FURNITURE.forEach(word=>{
        if(TOPICS.my_home.words.some(w=>w.es===word)&&!arr.includes(word))arr.push(word);
      });
    }
  }
  if(currentRevision<24){
    const selected=s.settings.pronunciation.topics||[];
    const previousIds=Object.keys(TOPICS).filter(id=>id!=='autoportrait');
    if(previousIds.every(id=>selected.includes(id))&&!selected.includes('autoportrait'))selected.push('autoportrait');
  }
  if(currentRevision<CONTENT_REVISION)s.contentRevision=CONTENT_REVISION;
  if(localStorage.getItem('coloresState') && !localStorage.getItem(STORAGE)){
    try{
      const old=JSON.parse(localStorage.getItem('coloresState'));
      s.stats.colors=Object.assign(s.stats.colors,{learned:old.learned||[],correct:old.correct||0,total:old.total||0,streak:old.streak||0,bestStreak:old.bestStreak||0,studyIndex:old.studyIndex||0});
      if(Array.isArray(old.active))s.settings.active.colors=old.active;
      const r=Number(localStorage.getItem('coloresRate')); if(r)s.settings.rate=r;
      s.settings.autoSpeak=localStorage.getItem('coloresAutoSpeak')!=='false';
    }catch(e){}
  }
  localStorage.setItem(STORAGE,JSON.stringify(s)); return s;
}
const STATE=loadState();
function saveState(){localStorage.setItem(STORAGE,JSON.stringify(STATE))}
function activeWords(topic){return topic.words.filter(w=>STATE.settings.active[topic.id].includes(w.es))}
function stat(topic){return STATE.stats[topic.id]}
function shuffle(a){
  const r=[...a];
  for(let i=r.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [r[i],r[j]]=[r[j],r[i]];
  }
  return r;
}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function norm(s){return (s||'').trim().toLocaleLowerCase('es').normalize('NFC')}
function getTopicId(){return new URLSearchParams(location.search).get('topic')||'colors'}
function toast(msg){let t=document.querySelector('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1400)}
let voice=null;
function loadVoices(){
  const vs=speechSynthesis.getVoices(); const es=vs.filter(v=>/^es(?:-|_)/i.test(v.lang)||v.lang==='es');
  const score=v=>{const n=(v.name+' '+v.lang).toLowerCase();let s=0;if(/es-es/.test(v.lang.toLowerCase()))s+=20;if(/natural|neural|premium/.test(n))s+=12;if(/google|microsoft|apple/.test(n))s+=7;return s};
  es.sort((a,b)=>score(b)-score(a));
  const remembered=STATE?.settings?.voiceURI ? es.find(v=>v.voiceURI===STATE.settings.voiceURI) : null;
  if(!voice||remembered)voice=remembered||voice||es[0]||vs[0]||null;
  return es;
}
if('speechSynthesis' in window){speechSynthesis.onvoiceschanged=loadVoices;loadVoices()}
function speak(text,cb){if(!('speechSynthesis' in window)){toast('Озвучка не поддерживается');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='es-ES';u.rate=Number(STATE.settings.rate||.88);if(voice)u.voice=voice;if(cb)u.onend=cb;speechSynthesis.speak(u)}
function wrongSignal(){
  try{
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx)return;
    const ctx=new AudioCtx();
    const now=ctx.currentTime;
    const gain=ctx.createGain();
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.0001,now);
    gain.gain.exponentialRampToValueAtTime(0.16,now+0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001,now+0.28);
    const osc=ctx.createOscillator();
    osc.type='square';
    osc.frequency.setValueAtTime(190,now);
    osc.frequency.exponentialRampToValueAtTime(125,now+0.24);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now+0.29);
    osc.onended=()=>ctx.close().catch(()=>{});
  }catch(e){}
}
const SPANISH_RECOGNITION=window.SpeechRecognition||window.webkitSpeechRecognition;
const SPANISH_PRAISE=['¡Muy bien!','¡Perfecto!','¡Excelente!','¡Muy bien pronunciado!'];
let pronunciationRecognition=null;
function speechNorm(s){return (s||'').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zñü0-9\s]/g,' ').replace(/\s+/g,' ').trim()}
function stopPronunciationCheck(){
  if(pronunciationRecognition){try{pronunciationRecognition.onend=null;pronunciationRecognition.stop()}catch(e){} pronunciationRecognition=null}
  document.querySelectorAll('.pron-check-mic.recording').forEach(b=>b.classList.remove('recording'));
}
function startPronunciationCheck(target,opts={}){
  const button=opts.button||document.querySelector('#pronCheckMic');
  const status=opts.status||document.querySelector('#pronCheckStatus');
  const recognized=opts.recognized||document.querySelector('#pronCheckRecognized');
  const setStatus=(text,cls='')=>{if(status){status.textContent=text;status.className='pron-check-status '+cls}};
  if(!target){setStatus('Сначала выбери задание или карточку.');return}
  if(!SPANISH_RECOGNITION){setStatus('В этом браузере нет распознавания речи. Попробуй Chrome или Edge.','bad');return}
  stopPronunciationCheck();speechSynthesis.cancel();
  const rec=new SPANISH_RECOGNITION();pronunciationRecognition=rec;
  rec.lang='es-ES';rec.interimResults=false;rec.continuous=false;rec.maxAlternatives=5;
  if(button)button.classList.add('recording');setStatus('Слушаю…','listening');if(recognized)recognized.textContent='';
  rec.onresult=e=>{
    const alts=[];for(let i=0;i<e.results[0].length;i++)alts.push(e.results[0][i].transcript);
    const wanted=speechNorm(target),heard=alts[0]||'',ok=alts.some(x=>speechNorm(x)===wanted);
    if(recognized)recognized.textContent=heard?`Распознано: ${heard}`:'';
    if(button)button.classList.remove('recording');pronunciationRecognition=null;
    if(ok){
      setStatus('Произношение распознано правильно.','ok');
      const praise=pick(SPANISH_PRAISE);speak(praise,()=>{if(typeof opts.onCorrect==='function')opts.onCorrect(heard)});
    }else{
      setStatus('Попробуй ещё раз. Сейчас прозвучит правильный вариант.','bad');wrongSignal();
      speak(target,()=>setTimeout(()=>{
        if(opts.autoRetry!==false && document.visibilityState==='visible' && document.body.contains(button||status))startPronunciationCheck(target,opts);
      },520));
      if(typeof opts.onWrong==='function')opts.onWrong(heard);
    }
  };
  rec.onerror=e=>{
    if(button)button.classList.remove('recording');pronunciationRecognition=null;
    if(e.error==='not-allowed'||e.error==='service-not-allowed')setStatus('Нет доступа к микрофону. Разреши микрофон для этого сайта.','bad');
    else if(e.error==='no-speech')setStatus('Речь не услышана. Нажми микрофон и повтори.','bad');
    else setStatus('Не удалось распознать речь. Нажми микрофон и попробуй снова.','bad');
  };
  rec.onend=()=>{if(button)button.classList.remove('recording');if(pronunciationRecognition===rec)pronunciationRecognition=null};
  try{rec.start()}catch(e){pronunciationRecognition=null;if(button)button.classList.remove('recording');setStatus('Не удалось включить микрофон. Попробуй ещё раз.','bad')}
}
function register(topic,ok){const s=stat(topic);s.total++;if(ok){s.correct++;s.streak++;s.bestStreak=Math.max(s.bestStreak,s.streak)}else s.streak=0;saveState()}
function statsSummary(topic){const s=stat(topic);return {learned:s.learned.filter(x=>STATE.settings.active[topic.id].includes(x)).length,correct:s.correct,accuracy:s.total?Math.round(s.correct/s.total*100):0,best:s.bestStreak}}
