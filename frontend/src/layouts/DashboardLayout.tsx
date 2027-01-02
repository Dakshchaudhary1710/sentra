import {Outlet} from "react-router-dom"
import Sidebar from "../component/layout/Sidebar"
import Header from "./Header"
import "./DashBoardLayout.css"


export default function DashBoardLayout(){
  return(
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-main">
        <Header title="Overview" />

      <main className="main-content">
      <Outlet /> 
      </main>
      </div>

    </div>
  )
}