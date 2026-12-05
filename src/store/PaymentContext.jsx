import { createContext, useReducer } from "react";
export const PaymentsData = createContext();
const payment_obj = [
    {
        id: 1,
        studentName: "Rahul Sharma",
        roomNumber: "101",
        amount: 5000,
        paymentDate: "2026-12-01",
        paymentMethod: "UPI",
        status: "Paid",
    },
    {
        id: 2,
        studentName: "mohan Sharma",
        roomNumber: "102",
        amount: 5000,
        paymentDate: "2026-12-01",
        paymentMethod: "UPI",
        status: "Paid",
    },
    {
        id: 3,
        studentName: "mehul pate",
        roomNumber: "103",
        amount: 5000,
        paymentDate: "2026-12-01",
        paymentMethod: "UPI",
        status: "Paid",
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
