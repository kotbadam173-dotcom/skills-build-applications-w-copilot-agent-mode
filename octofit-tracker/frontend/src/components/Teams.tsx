import { useEffect, useState } from "react";
import { getJson } from "../api/client";
export function Teams(){const [it,setIt]=useState<any[]>([]),[ld,setLd]=useState(true),[er,setEr]=useState("");
useEffect(()=>{getJson<any>("/api/teams").then(d=>d.teams??[]).then(setIt).catch(e=>setEr(e.message)).finally(()=>setLd(false));},[]);
if(ld)return <p role="status">Loading teams...</p>;if(er)return <p role="alert">Unable to load: {er}</p>;
if(!it.length)return <p>No teams created yet.</p>;
return <ul>{it.map((t,i)=><li key={t._id??i}>{t.name} ({t.mascot})</li>)}</ul>;}
