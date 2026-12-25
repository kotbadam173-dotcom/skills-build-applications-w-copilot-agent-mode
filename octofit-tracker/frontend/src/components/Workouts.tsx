import { useEffect, useState } from "react";
import { getJson } from "../api/client";
export function Workouts(){const [it,setIt]=useState<any[]>([]),[ld,setLd]=useState(true),[er,setEr]=useState("");
useEffect(()=>{getJson<any>("/api/workouts/suggestions/mona%40example.com").then(d=>d.suggestions??[]).then(setIt).catch(e=>setEr(e.message)).finally(()=>setLd(false));},[]);
if(ld)return <p role="status">Loading workouts...</p>;if(er)return <p role="alert">Unable to load: {er}</p>;
if(!it.length)return <p>No workout suggestions available yet.</p>;
return <ul>{it.map((w,i)=><li key={w._id??i}>{w.title} ({w.focus}) - {w.minutes} min - {w.reason}</li>)}</ul>;}
