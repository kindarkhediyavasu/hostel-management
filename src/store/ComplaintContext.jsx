import { act, createContext, useReducer } from "react";
export const ComplaintsData = createContext();
function reducer(state,action){
    if(action.type === "ADD_NEW_COMPLAINT"){
        return [action.payload,...state];
    }else if(action.type === "DELETE_COMPLAINT"){
        return state.filter((complaint) => {
            return complaint.id !== action.complaintId;
        });
    }else if(action.type === "EDIT_COMPLAINT"){
      return state.map((complaint) => {
        return complaint.id === action.payload.id ? action.payload : complaint;
      });
    }else if(action.type === "UPDATE_STATUS"){
      return state.map((complaint) => {
        return complaint.id === action.payload.id ? {...complaint,status:action.payload.status} : complaint;
      });
    }
}
function ComplaintsContext({children}){
    const [complaints,dispatch] = useReducer(reducer,complaintsObj)
    return <ComplaintsData.Provider value={{complaints,dispatch}}>
            {children}
    </ComplaintsData.Provider>
}
export default ComplaintsContext;

const complaintsObj  = [
  {
    id: 1,
    studentName: "Rahul Sharma",
    roomNumber: 1001,
    title: "Water Problem",
    description: "Water is not coming in the bathroom.",
    date: "2026-12-10",
    status: "Pending",
  },
  {
    id: 2,
    studentName: "Priya Patel",
    roomNumber: 1002,
    title: "Electricity Problem",
    description: "The room fan is not working.",
    date: "2026-12-11",
    status: "In Progress",
  },
  {
    id: 3,
    studentName: "Amit Kumar",
    roomNumber: 1003 ,
    title: "Cleaning Problem",
    description: "Room cleaning is not done regularly.",
    date: "2026-12-12",
    status: "Resolved",
  },
];

