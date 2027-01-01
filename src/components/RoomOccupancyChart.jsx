import {ResponsiveContainer,PieChart,Pie,Tooltip, Cell, Legend} from "recharts";
import { useContext } from "react";
import { roomsData } from "../store/RoomContext"; 
function RoomOccupancyChart(){
    const {rooms} = useContext(roomsData);
    const totalCapacity = rooms.reduce((total,current) => {
        return total += current.capacity;
    },0)
    const occupiedBeds = rooms.reduce((total,current) => {
        return total += current.occupied;
    },0);
    const availableBeds = totalCapacity - occupiedBeds;
  const data = [
    {
      name: "Occupied Beds",
      value: occupiedBeds,
    },
    {
      name: "Available Beds",
      value: availableBeds,
    },
  ];
   const COLORS = ["#2563eb","#16A34A"];

    return <ResponsiveContainer width="100%" height={300}>
        <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" label startAngle={180} endAngle={-270}>
                {COLORS.map((color) =>  <Cell fill={color} />)}
               
            </Pie>
            <Tooltip></Tooltip>
            <Legend></Legend>
        </PieChart>
    </ResponsiveContainer>
}
export default RoomOccupancyChart;