import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { Outlet } from "react-router-dom";
import StudentsContext from "./store/StudentsContext";
import RoomContext from "./store/RoomContext";
import PaymentContext from "./store/PaymentContext";
import ComplaintsContext from "./store/ComplaintContext";

function App(){
    return <div className="app_container">
        <div className="sidebar-layout">
                <Sidebar></Sidebar>
        </div>
        <div className="header-layout">
            <Header/>
        </div>
        <div className="main-layout">
            <StudentsContext>
                <RoomContext>
                    <PaymentContext>
                        <ComplaintsContext>
                            <Outlet/>
                        </ComplaintsContext>
                </PaymentContext>
                </RoomContext>
            </StudentsContext>
        </div>
       
    </div>
}
export default App;