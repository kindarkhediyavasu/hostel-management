import { createContext, useReducer } from "react";
export const roomsData = createContext();
const room_obj = [
    {
        id:101,
        roomNo:1001,
        floor:1,
        capacity:5,
        occupied:5,
        rent:5000,
        status:"occupied"
    },
    {
        id:102,
        roomNo:1002,
        floor:2,
        capacity:10,
        occupied:5,
        rent:7000,
        status:"available"
    },
    {
        id:103,
        roomNo:1003,
        floor:3,
        capacity:7,
        occupied:3,
        rent:5000,
        status:"available"
    },
    {
        id:104,
        roomNo:1004,
        floor:3,
        capacity:7,
        occupied:0,
        rent:5000,
        status:"available"
    }
]

function reducer(state,action){
    if(action.type === "DELETE_ROOM"){
       return state.filter((room) => {
        return room.id !== action.roomId;
       });
    }else if(action.type === "ADD_NEW_ROOM"){
        return [...state,action.payload];
    }else if (action.type === "EDIT_ROOM"){
        return  state.map((room) => {
            return room.id === action.payload.id ? action.payload : room;
        });
    }else if(action.type === "ADD_OCCUPIED_SEATS"){
        const new_room_obj = state.map((room) => {
            return {...room,occupied:(action.payload[room.roomNo]||0)};
        });
      return new_room_obj;
    }
    // return state;
}
function RoomContext({children}){
    const [rooms,dispatch] = useReducer(reducer,room_obj)
    return <roomsData.Provider value={{rooms,dispatch}}>
    {children}
    </roomsData.Provider>
}
export default RoomContext;
