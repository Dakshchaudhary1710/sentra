import {Outlet} from "react-router-dom"
import Sidebar from "../component/layout/Sidebar"



export default function DashBoardLayout(){
  return(
    <div className="dashboard-layout">
      <Sidebar />
     <main className="main-content">
     <Outlet /> 
     </main>

    </div>
  )
}