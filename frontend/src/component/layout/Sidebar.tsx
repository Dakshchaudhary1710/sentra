  import "./Sidebar.css"
  
interface MenuItem {
  name: string;
  path: string;

}

const menuItem:MenuItem[]=[
 { name: "Overview", path: "/dashboard" },
  { name: "Monitors", path: "/monitors" },
  { name: "Incidents", path: "/incidents" },
  { name: "Analytics", path: "/analytics" },
  { name: "Status Pages", path: "/status-pages" },
  {name: "settings", path:"/settings"}
];




  export default function Sidebar(){
    return (
   <div className="sidebar">
  <div className="sidebar-title">SENTRA</div>

  <div className="sidebar-section">
    <p className="sidebar-heading">WORKSPACE</p>
      {menuItem.map((item)=>(
        <div className="sidebar-item" key={item.path}> 
          {item.name}
        </div>
      ))}
  
  </div>

</div>
  )
  
  }