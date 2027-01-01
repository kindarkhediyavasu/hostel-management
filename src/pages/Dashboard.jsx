import style from "./Dashboard.module.css";
import { useContext, useEffect } from "react";
import { StudentsData } from "../store/StudentsContext";
import { roomsData } from "../store/RoomContext";
import { PaymentsData } from "../store/PaymentContext";
import { ComplaintsData } from "../store/ComplaintContext";
import MonthlyRevenueChart from "../components/MonthlyRevenueChart";
import RoomOccupancyChart from "../components/RoomOccupancyChart";
function Dashboard(){
    const {students} = useContext(StudentsData);
    const {rooms} = useContext(roomsData);
    const {paymets} = useContext(PaymentsData);
    const {complaints} = useContext(ComplaintsData);
   
      const totalBeds = rooms.reduce((acc,current) => {
            return acc+ current.capacity;
        },0);

    const totalRevenue = paymets.reduce((acc,current) => {
        if(current.status === "Paid"){
             acc += current.amount;
        }
        return acc;
    },0);
    const totalUnpaidPayments = paymets.reduce((acc,current) => {
        if(current.status === "Unpaid"){
             acc += current.amount;
        }
        return acc;
    },0);
    const pendingComplaints = complaints.reduce((acc,current) => {
        if(current.status === "Pending"){
            acc++;
        }
        return acc;
    },0);
   
    return <main className={`${style.Dashboard} dashboard`}>
        <section className={style.heading_section}>
            <h2 className={style.mainHeading}>Dashboard</h2>
            <p className={style.subHeading}>Welcome back, Admin!</p>
        </section>
        <section className={style.cards_container}>
                <div className={style.card}>
                    <h3>total students</h3>
                    <h2>{String(students.length).padStart(2,'0')}</h2>
                </div>
                <div className={style.card}>
                    <h3>total rooms</h3>
                    <h2>{String(rooms.length).padStart(2,'0')}</h2>
                </div>
                <div className={style.card}>
                    <h3>available beds</h3>
                    <h2>{totalBeds-students.length}</h2>
                </div>
                <div className={style.card}>
                    <h3>total revenue</h3>
                    <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
                </div>
                 <div className={style.card}>
                    <h3>total unpaid payments</h3>
                    <h2>₹{totalUnpaidPayments.toLocaleString("en-IN")}</h2>
                </div>
                 <div className={style.card}>
                    <h3>pending complaints</h3>
                    <h2>{String(pendingComplaints).padStart(2,'0')}</h2>
                </div>
        </section>
               
    <div className={style.Dashboard_charts}>
        <div className={style.chart_card}>
             <h3>Monthly Revenue Chart</h3>
                <MonthlyRevenueChart/>
        </div>
        <div className={style.chart_card}>
             <h3>Room Occupancy Chart</h3>
                <RoomOccupancyChart/>
        </div>
    </div>
   
    </main>
}
export default Dashboard;