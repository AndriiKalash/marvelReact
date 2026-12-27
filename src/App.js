import React, {useState} from 'react';
import './universe.css';
import Arena from './Arena';
const ids={'Spider-Man':620,'Iron Man':346,'Thor':659,'Hulk':332,'Captain America':149,'Doctor Strange':226,'Black Panther':106,'Doctor Doom':222,'Thanos':655,'Loki':414,'Wolverine':717,'Scarlet Witch':579};
function Portrait({hero}){const [failed,setFailed]=useState(false);return failed?<span>{hero[1]}</span>:<img loading="lazy" alt={hero[0]} src={'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/'+ids[hero[0]]+'-'+hero[7]+'.jpg'} onError={()=>setFailed(true)}/>;}
const trailers=[['Avengers: Endgame','TcMBFSGVi1c'],['Avengers: Infinity War','6ZfuNTqbHE8'],['Thor: Ragnarok','ue80QwXMRHg'],['Doctor Strange','HSzx-zryEgM'],['Black Panther','xjDjIWPwcPU']];

const heroes=[
['Spider-Man','🕷️','Hero',78,95,90,'Spider-sense and web swinging', 'spider-man'],
['Iron Man','🤖','Hero',85,82,99,'Powered armor and invention','iron-man'],
['Thor','⚡','Hero',99,85,75,'Thunder and Mjolnir','thor'],
['Hulk','💪','Hero',100,60,85,'Incredible strength','hulk'],
['Captain America','🛡️','Hero',75,75,85,'Shield and leadership','captain-america'],
['Doctor Strange','🔮','Hero',95,80,98,'Mystic arts','doctor-strange'],
['Black Panther','🐾','Hero',82,90,96,'Vibranium technology','black-panther'],
['Doctor Doom','👑','Villain',96,75,100,'Science and sorcery','doctor-doom'],
['Thanos','💎','Villain',100,65,95,'Cosmic strength','thanos'],
['Loki','🐍','Villain',85,85,95,'Illusions and magic','loki'],
['Wolverine','🐺','Hero',85,80,75,'Healing and adamantium','wolverine'],
['Scarlet Witch','✨','Hero',100,80,90,'Chaos magic','scarlet-witch']];
const questions=[['Who wields Mjolnir?','Thor','Hulk','Loki'],['Who uses a vibranium shield?','Captain America','Iron Man','Thanos'],['Who is a master of mystic arts?','Doctor Strange','Wolverine','Spider-Man'],['Who has spider-sense?','Spider-Man','Thor','Hulk'],['Who rules Latveria?','Doctor Doom','Loki','Iron Man']];
function saved(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
export default function App(){
const [page,setPage]=useState('Explore'),[search,setSearch]=useState(''),[filter,setFilter]=useState('All'),[selected,setSelected]=useState(null),[team,setTeam]=useState(()=>saved('mu-team',[])),[xp,setXp]=useState(()=>saved('mu-xp',0)),[q,setQ]=useState(0),[answer,setAnswer]=useState(''),[name,setName]=useState(()=>saved('mu-name','My Avengers'));
function store(key,value,set){set(value);try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function award(n){store('mu-xp',xp+n,setXp)}
function toggle(h){if(team.includes(h[0]))store('mu-team',team.filter(x=>x!==h[0]),setTeam);else if(team.length<6)store('mu-team',[...team,h[0]],setTeam)}
function card(h){return <article className="mu-card" key={h[0]}><button className="mu-portrait" onClick={()=>setSelected(h)} aria-label={'View '+h[0]}><Portrait hero={h}/></button><small>{h[2]}</small><h3>{h[0]}</h3><p>{h[6]}</p><button onClick={()=>toggle(h)} disabled={!team.includes(h[0])&&team.length>=6}>{team.includes(h[0])?'✓ In team':'+ Recruit'}</button></article>}
function stats(h){return <div>{['Power','Speed','Intelligence'].map((s,i)=><div key={s} className="mu-stat">{s} <b>{h[i+3]}</b><progress max="100" value={h[i+3]}/></div>)}</div>}
return <div className="mu"><header><strong>MARVEL <span>UNIVERSE</span></strong><div>⚡ {xp} XP · Level {1+Math.floor(xp/100)}</div></header><nav>{['Explore','Battle','Cinema','Quiz','My Team'].map(p=><button key={p} className={page===p?'active':''} onClick={()=>{setPage(p);setSelected(null)}}>{p}</button>)}</nav><main><section className="mu-banner"><small>YOUR SUPERHERO HEADQUARTERS</small><h1>{page==='Explore'?'ASSEMBLE YOUR UNIVERSE':page==='Battle'?'BATTLE ARENA':page==='Cinema'?'MARVEL CINEMA':page==='Quiz'?'HERO CHALLENGE':'YOUR AVENGERS'}</h1><p>Explore. Recruit. Challenge. Become a legend.</p></section>
{page==='Explore'&&<><div className="mu-tools"><input placeholder="Search heroes..." value={search} onChange={e=>setSearch(e.target.value)}/>{['All','Hero','Villain'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}<button onClick={()=>setSelected(heroes[Math.floor(Math.random()*heroes.length)])}>🎲 Surprise me</button></div><div className="mu-grid">{heroes.filter(h=>h[0].toLowerCase().includes(search.toLowerCase())&&(filter==='All'||h[2]===filter)).map(card)}</div></>}
{page==='Battle'&&<Arena heroes={heroes} award={award} Portrait={Portrait}/>}
{page==='Cinema'&&<div className="mu-grid">{trailers.map(([t,id])=><article className="mu-panel" key={t}><iframe title={t} loading="lazy" src={"https://www.youtube-nocookie.com/embed/"+id} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/><h3>{t}</h3><a target="_blank" rel="noreferrer" href={'https://www.youtube.com/@marvel/search?query='+encodeURIComponent(t)}>Watch on Marvel's official channel ↗</a></article>)}</div>}
{page==='Quiz'&&<section className="mu-panel"><small>Question {q+1} / {questions.length}</small><h2>{questions[q][0]}</h2>{questions[q].slice(1).sort().map(x=><button key={x} disabled={!!answer} onClick={()=>{setAnswer(x);if(x===questions[q][1])award(25)}}>{x}</button>)}{answer&&<><p>{answer===questions[q][1]?'Correct! +25 XP':'Correct answer: '+questions[q][1]}</p><button onClick={()=>{setQ((q+1)%questions.length);setAnswer('')}}>Next challenge</button></>}</section>}
{page==='My Team'&&<><input aria-label="Team name" maxLength={40} value={name} onChange={e=>store('mu-name',e.target.value,setName)}/><h2>{name} · {team.length}/6</h2><div className="mu-grid">{heroes.filter(h=>team.includes(h[0])).map(card)}</div>{!team.length&&<button onClick={()=>setPage('Explore')}>Recruit your first hero</button>}</>}
{selected&&<div className="mu-overlay" onClick={()=>setSelected(null)}><section role="dialog" aria-label={selected[0]} className="mu-panel" onClick={e=>e.stopPropagation()}><button onClick={()=>setSelected(null)}>Close ×</button><div className="mu-symbol"><Portrait key={selected[0]} hero={selected}/></div><h2>{selected[0]}</h2><p>{selected[6]}</p>{stats(selected)}<button disabled={!team.includes(selected[0])&&team.length>=6} onClick={()=>toggle(selected)}>{team.includes(selected[0])?'Remove from team':'Recruit hero'}</button></section></div>}
</main><footer>Unofficial fan project · Character artwork via Superhero API (akabab) · Marvel characters belong to their respective owners.</footer></div>}
