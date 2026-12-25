import { Link, Navigate, Route, Routes } from "react-router-dom";
import { Activities } from "./components/Activities";
import { Teams } from "./components/Teams";
import { Leaderboard } from "./components/Leaderboard";
import { Workouts } from "./components/Workouts";
export function App(){return (<><nav>
<Link to="/activities">Activities</Link> <Link to="/teams">Teams</Link> 
<Link to="/leaderboard">Leaderboard</Link> <Link to="/workouts">Workouts</Link></nav>
<Routes><Route path="/" element={<Navigate to="/activities" replace />}/>
<Route path="/activities" element={<Activities />}/><Route path="/teams" element={<Teams />}/>
<Route path="/leaderboard" element={<Leaderboard />}/><Route path="/workouts" element={<Workouts />}/>
</Routes></>);}
export default App;
// trigger workflow check
