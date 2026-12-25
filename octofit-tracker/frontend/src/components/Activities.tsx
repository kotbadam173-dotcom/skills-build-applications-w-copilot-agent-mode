import { useEffect, useState } from "react";
import { getJson } from "../api/client";
export function Activities(){const [it,setIt]=useState<any[]>([]),[ld,setLd]=useState(true),[er,setEr]=useState("");
useEffect(()=>{getJson<any>("/api/activities").then(d=>d.activities??[]).then(setIt).catch(e=>setEr(e.message)).finally(()=>setLd(false));},[]);
return <section><h1>Activities</h1>{ld?<p role="status">Loading activities...</p>:
er?<p role="alert">Unable to load: {er}</p>:!it.length?<p>No activities logged yet.</p>:
<ul>{it.map((a,i)=><li key={a._id??i}>{a.type} - {a.minutes} min - {a.points} pts</li>)}</ul>}</section>;}
