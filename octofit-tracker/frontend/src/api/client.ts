async function req<T>(p:string,init?:RequestInit):Promise<T>{
const r=init?await fetch(p,init):await fetch(p);
if(!r.ok){const b=await r.json().catch(()=>({}));throw new Error(b.message||"Unavailable");}
return r.json();}
export const fetchActivities=()=>req<any>("/api/activities").then(d=>d.activities??[]);
export const fetchTeams=()=>req<any>("/api/teams").then(d=>d.teams??[]);
export const fetchLeaderboard=()=>req<any>("/api/leaderboard").then(d=>d.leaderboard??[]);
export const fetchWorkouts=(e="mona@example.com")=>
req<any>("/api/workouts/suggestions/"+encodeURIComponent(e)).then(d=>d.suggestions??[]);
