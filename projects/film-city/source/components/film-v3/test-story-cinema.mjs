import fs from 'node:fs/promises';
const dir=new URL('./previews-story-cinema/',import.meta.url),wait=ms=>new Promise(r=>setTimeout(r,ms));
const tab=(await fetch('http://127.0.0.1:9946/json/list').then(r=>r.json())).find(p=>p.type==='page'&&p.url.includes('film-v3'));if(!tab)throw Error('No test browser');
const w=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((res,rej)=>{w.onopen=res;w.onerror=rej});let id=0,p=new Map(),errors=[];
w.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){p.get(m.id)?.(m.result||m.error);p.delete(m.id)}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);else if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')errors.push(m.params.entry.text)};
const send=(method,params={})=>new Promise(r=>{let n=++id;p.set(n,r);w.send(JSON.stringify({id:n,method,params}))});
const ev=async expression=>{let a=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(a.exceptionDetails)throw Error(JSON.stringify(a.exceptionDetails));if(a.error)throw Error(JSON.stringify(a.error));return a.result?.value};
const until=async x=>{for(let i=0;i<150;i++){if(await ev(x))return;await wait(300)}throw Error('timed out '+x)};
const capture=async(name,time,progress=.5)=>{const d=await ev('filmV3.portraitFrame('+JSON.stringify({time,dt:1/24,cinematicProgress:progress,checkFrame:true})+')');if(!d?.jpeg)throw Error('No rendered image: '+JSON.stringify(d));await fs.writeFile(new URL(name+'.jpg',dir),Buffer.from(d.jpeg.split(',')[1],'base64'));const {jpeg,...rest}=d;console.log(name,JSON.stringify(rest));return rest};
let rep={errors:[],test:[]};try{await send('Runtime.enable');await send('Log.enable');await until('!!window.filmV3');console.log('loaded');
 if(await ev('filmV3.active()')!=='rosewater'){await ev('filmV3.load("rosewater")');await until('filmV3.ready()&&filmV3.active()==="rosewater"')}
 await until('filmV3.ready()&&filmV3.active()==="rosewater"');const shots=await ev('filmV3.shots()'),idx=shots.findIndex(s=>s.id==='cafe-talk');await ev('filmV3.shot('+idx+',true)');
 console.log('configured',await ev('filmV3.configurePortrait(360,640,"medium")'));
 const actors=await ev('filmV3.cinemaActors()');console.log('actors',actors);const hero=actors.find(a=>a.slug==='rstyle-bacon-npc'),partner=actors.find(a=>a.slug==='rstyle-varsity-npc');if(!hero)throw Error('No Bacon actor');
 await ev('filmV3.cinemaStop()');await capture('before-authored',1);
 const start=async(shot,expression,look)=>ev('filmV3.cinemaStart('+JSON.stringify(hero.id)+','+JSON.stringify({shot,expression,look,partner:partner?.id,eyes:true})+')');
 for(let [shot,expr,look] of [['wide','neutral','daylight'],['medium','talk','warm'],['close','worried','warm'],['extreme','surprised','suspense'],['ots','talk','warm'],['insert','determined','suspense'],['low','determined','daylight'],['high','sad','soft'],['profile','happy','warm']]){await start(shot,expr,look);rep.test.push({shot, ...await capture('after-'+shot,1.4,.64)})}
 await fs.writeFile(new URL('stills-qa.json',dir),JSON.stringify({...rep,errors},null,2));
}catch(e){console.log('FAIL',e.message);rep.errors=[...errors,e.message];await fs.writeFile(new URL('stills-qa.json',dir),JSON.stringify(rep,null,2));process.exitCode=1}finally{w.close()}
