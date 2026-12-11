import { createContext, useReducer } from "react";
export const PaymentsData = createContext();
const payment_obj = [
    {
        id: 1,
        studentName: "ram raghuvanshi",
        roomNumber:1001,
        amount: 5000,
        paymentDate: "2026-12-01",
        paymentMode: "Online",
        status: "Paid",
    },
    {
        id: 2,
        studentName: "vasu kindarkhediya",
        roomNumber:1002,
        amount: 5000,
        paymentDate: "2026-12-01",
        paymentMode: "Cash",
        status: "Paid",
    },
    {
        id: 3,
        studentName: "syami jainchary",
        roomNumber:1003,
        amount: 5000,
        paymentDate: "2026-12-01",
        paymentMode: "Cash",
        status: "Unpaid",
    },
]

function reducer(state,action){
    if(action.type === "DELETE_PAYMENT"){
       return state.filter((payment) => {
        return payment.id !== action.paymetId;
       });
    }else if(action.type === "ADD_NEW_paymet"){
        return [...state,action.payload];
    }else if (action.type === "EDIT_PAYMET"){
        return  state.map((room) => {
            return room.id === action.payload.id ? action.payload : room;
        });
    }
    // return state;
}
function PaymentContext({children}){
    const [paymets,dispatch] = useReducer(reducer,payment_obj)
    return <PaymentsData.Provider value={{paymets,dispatch}}>
    {children}
    </PaymentsData.Provider>
}
export default PaymentContext;
