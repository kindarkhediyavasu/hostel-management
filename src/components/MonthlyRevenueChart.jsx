import {BarChart, ResponsiveContainer, Bar, Tooltip, XAxis, YAxis} from "recharts";
import { useContext } from "react";
import {PaymentsData} from '../store/PaymentContext';
function MonthlyRevenueChart(){
    const {paymets} = useContext(PaymentsData);
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const currentYear = new Date().getFullYear();
    const data = months.map((month,index) => {
        const selectMonth = `${currentYear}-${String(index+1).padStart(2,'0')}`;
        const revenue = paymets.reduce((total,paymet) => {
            const currentMonth = paymet.paymentDate.slice(0,7);
            if(selectMonth === currentMonth && paymet.status.toLowerCase() === 'paid'){
                total += paymet.amount;
            }
            return total;
        },0);
        return {month,revenue};
    });
   console.log("d is ",data);
    return <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
                
                <XAxis dataKey="month"/>
                <YAxis/>
                <Bar dataKey="revenue" fill="#60a5fa" radius={[5,5,0,0]}/>
                <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} cursor={{fill:'#60a5fa20',stroke:'none'}} itemStyle={{textTransform:'capitalize',fontWeight:'bold'}}/>
            </BarChart>
        </ResponsiveContainer>
  
}
export default MonthlyRevenueChart;