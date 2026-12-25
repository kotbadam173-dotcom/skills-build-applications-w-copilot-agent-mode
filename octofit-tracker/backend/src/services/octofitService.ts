import { Types } from "mongoose";
import { Activity } from "../models/Activity.js";
import { Team } from "../models/Team.js";
import { User } from "../models/User.js";
import { Workout } from "../models/Workout.js";
function err(s:number,m:string){const e=new Error(m) as any;e.status=s;return e;}
export const listActivities=()=>Activity.find()
.sort({occurredAt:-1}).lean();
export async function createActivity(i:any){const t=typeof i.type==="string"?i.type.trim():"";
const ru=i.userId??i.user,rt=i.teamId??i.team;
const u=typeof ru==="string"?ru.trim():"";const tm=typeof rt==="string"?rt.trim():"";
const m=typeof i.minutes==="number"?i.minutes:NaN;
const p=i.points===undefined?(Number.isFinite(m)?m*2:NaN):(typeof i.points==="number"?i.points:NaN);
if(!t||!Types.ObjectId.isValid(u)||!Types.ObjectId.isValid(tm)||!Number.isFinite(m)||m<=0||!Number.isFinite(p)||p<0)
throw err(400,"Invalid activity");const d=i.occurredAt?new Date(String(i.occurredAt)):new Date();
if(Number.isNaN(d.getTime()))throw err(400,"Invalid date");
const [ue,te]=await Promise.all([User.exists({_id:u}),Team.exists({_id:tm})]);if(!ue||!te)throw err(404,"Not found");
return (await Activity.create({type:t,user:u,team:tm,minutes:m,points:p,occurredAt:d})).toObject();}
export const listTeams=()=>Team.find().sort({name:1}).lean();
export async function createTeam(i:any){const n=typeof i.name==="string"?i.name.trim():"";
const m=typeof i.mascot==="string"?i.mascot.trim():"";if(!n||!m)throw err(400,"Name and mascot required");
if(await Team.exists({name:n}))throw err(409,"Team exists");
return (await Team.create({name:n,mascot:m,members:Array.isArray(i.members)?i.members:[]})).toObject();}
export async function getLeaderboard(){const [ts,ag]=await Promise.all([Team.find().lean(),
Activity.aggregate([{$group:{_id:"$team",totalPoints:{$sum:"$points"}}}])]);
const mp=new Map(ag.map((x:any)=>[String(x._id),Number(x.totalPoints)||0]));
return ts.map((t:any)=>({teamId:t._id,teamName:t.name,mascot:t.mascot,totalPoints:mp.get(String(t._id))??0}))
.sort((a:any,b:any)=>b.totalPoints-a.totalPoints||a.teamName.localeCompare(b.teamName))
.map((e:any,idx:number)=>({...e,rank:idx+1}));}
export async function suggestWorkouts(email:string){
const u=await User.findOne({email:email.toLowerCase().trim()}).lean();if(!u)throw err(404,"User not found");
const [acts,ws]=await Promise.all([Activity.find({user:u._id}).lean(),Workout.find().lean()]);
const gw=u.fitnessGoal.toLowerCase().split(/\W+/).filter((w:string)=>w.length>2);
const at=new Set<string>(acts.map((a:any)=>a.type.toLowerCase()));
const sc=(w:any)=>{const tx=`${w.title} ${w.focus} ${w.difficulty}`.toLowerCase();let s=0;
for(const g of gw)if(tx.includes(g))s+=2;for(const t of at)if(tx.includes(t))s+=1;return s;};
const rs="Matches your "+([...at].join(", ")||u.fitnessGoal)+" activity and "+u.fitnessGoal+" goal";
return [...ws].sort((a:any,b:any)=>sc(b)-sc(a)||a.minutes-b.minutes).map((w:any)=>({...w,reason:rs}));}
