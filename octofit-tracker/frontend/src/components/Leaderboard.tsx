import { useEffect, useState } from "react";
import { fetchLeaderboard } from "../api/client";
export function Leaderboard(){const [it,setIt]=useState<any[]>([]),[ld,setLd]=useState(true),[er,setEr]=useState("");
useEffect(()=>{fetchLeaderboard().then(setIt).catch(e=>setEr(e.message)).finally(()=>setLd(false));},[]);
if(ld)return <p role="status">Loading leaderboard...</p>;if(er)return <p role="alert">Unable to load: {er}</p>;
if(!it.length)return <p>No leaderboard rankings available yet.</p>;
return <ul>{it.map((x,i)=><li key={x.teamId??i}>#{x.rank} {x.teamName} - {x.totalPoints} pts</li>)}</ul>;}
