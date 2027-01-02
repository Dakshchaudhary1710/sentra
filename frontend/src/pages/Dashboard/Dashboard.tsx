import "./Dashboard.css"
import type {
  DashboardOverview,
  ResponseTimePoint,
  RecentIncident,
  DashboardData
} from "../../types/dashboard"

const dashboardOverview : DashboardOverview={
   totalMonitors: 24,
  operational: 22,
  down: 2,
  avgLatencyMs: 318,
  overallUptimePct: 99.41,
  activeMonitors: 24,

};

const pausedMonitors = dashboardOverview.totalMonitors - dashboardOverview.activeMonitors;

const dashboardStats = [
  {
    title: "Total Monitors",
    value: dashboardOverview.totalMonitors,
    status: `${dashboardOverview.activeMonitors} active · ${pausedMonitors} paused`,
  },
  {
    title: "Operational",
    value: dashboardOverview.operational,
    status: `${((dashboardOverview.operational / dashboardOverview.totalMonitors) * 100).toFixed(1)}% healthy`,
  },
  {
    title: "Down",
    value: dashboardOverview.down,
    status: "Active incidents",
  },
  {
    title: "Avg Latency",
    value: `${dashboardOverview.avgLatencyMs}ms`,
    status: "+176ms spike",
  },
  {
    title: "Overall Uptime",
    value: `${dashboardOverview.overallUptimePct}%`,
    status: "Last 24 hours",
  },
];

export default function Dashboard(){
  return (
    <div className="dashboard">
      <div className="dashboard-top">
        {dashboardStats.map((item)=>(
 <div className="dashboardOverview-items">
   <div className="item-title"> {item.title}</div>
   <div className="item-value">{item.value}</div>
   <div className="item-status">{item.status}</div>

           </div>
        ))}
          
        
       

      </div>
      <div className="dashboard-middle">

      </div>
      <div className="dashboard-bottom">

      </div>
    </div>
  )
}