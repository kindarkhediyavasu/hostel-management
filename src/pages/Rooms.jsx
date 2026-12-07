import { useState,useContext, useRef, useEffect } from "react";
import style from "./Rooms.module.css";
import { roomsData } from "../store/RoomContext";
import { StudentsData } from "../store/StudentsContext";
function Rooms(){
    const {rooms,dispatch} = useContext(roomsData);
    const {students} = useContext(StudentsData);

    useEffect(() =>{
        const group = students.reduce((acc,student) => {
        acc[student.room] = (acc[student.room] || 0) + 1;
        return acc;
    },{});

    dispatch({type:"ADD_OCCUPIED_SEATS",payload:group});

    },[]);
    


   
    const [isFormOpen,setIsFormOpen] = useState(false);
    const [isEdit,setIsEdit] = useState(false);

    const [roomId,setRoomId] = useState("");
    const [roomNo,setRoomNo]  = useState("");
    const [floor,setFloor]  = useState("");
    const [capacity,setCapacity]  = useState("");
    const [occupied,setOccupied]  = useState("");
    const [rent,setRent] = useState("");
    const [status,setStatus] = useState("available");

    const inputRoomNoErrorRef = useRef(null);
    const inputFloorErrorRef = useRef(null);
    const inputCapacityErrorRef = useRef(null);
    const inputOccupiedErrorRef = useRef(null);
    const inputRentErrorRef = useRef(null);
    const inputStatusErrorRef = useRef(null);
    const setDefalutSettings = () => {
        setIsFormOpen(false);
        setRoomNo("");
        setFloor("");
        setCapacity("");
        setOccupied("");
        setRent("");
        setStatus("available");
        setSearchValue("");
        setFilterByFloor("ALL");
        setIsEdit(false);
    }
    const validateForm = () => {
        let isDone = true;
         // rooNo field validation
             const pattern = /^[0-9]+$/;
             if(!roomNo){
                inputRoomNoErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!pattern.test(roomNo)){
                inputRoomNoErrorRef.current.innerText ="this field can cantains only digits"; 
                isDone = false;
              }else if(Number(roomNo) <= 0){
                inputRoomNoErrorRef.current.innerText ="please, Enter valid room number"; 
                isDone = false;
              }else{
                    let isRoomNumberExist = false;
                    rooms.forEach((room) => {
                        if(Number(roomNo) === room.roomNo){
                            isRoomNumberExist = true;
                            return;
                        
                        }
                    });
                   if(isRoomNumberExist && !roomId){
                       inputRoomNoErrorRef.current.innerText ="this room number is already exist!"; 
                       isDone = false;
                   }else{
                    inputRoomNoErrorRef.current.innerText =""; 
                   }
              }
        // floor field validation
             if(!floor){
                inputFloorErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!pattern.test(floor)){
                inputFloorErrorRef.current.innerText ="this field can cantains only digits"; 
                isDone = false;
              }else if(Number(floor) <= 0 || Number(floor) > 5){
                inputFloorErrorRef.current.innerText ="please, Enter valid floor number!"; 
                isDone = false;
              }else{
                 inputFloorErrorRef.current.innerText =""; 
              }
              // capacity field validation
             if(!capacity){
                inputCapacityErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!pattern.test(capacity)){
                inputCapacityErrorRef.current.innerText ="this field can cantains only digits"; 
                isDone = false;
              }else if(Number(capacity) <= 0 || Number(capacity) > 7){
                inputCapacityErrorRef.current.innerText ="please, Enter valid capacity!"; 
                isDone = false;
              }else{
                 inputCapacityErrorRef.current.innerText =""; 
              }

              //Occupied field validation
              if(!occupied){
                inputOccupiedErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!pattern.test(occupied)){
                inputOccupiedErrorRef.current.innerText ="this field can cantains only digits"; 
                isDone = false;
              }else if(Number(occupied) > capacity){
                inputOccupiedErrorRef.current.innerText ="please, Enter valid occupied seats "; 
                isDone = false;
              }else{
                 inputOccupiedErrorRef.current.innerText =""; 
              }

              //rent field validation
               const rentPattern = /^[0-9]{4,5}$/
               if(!rent){
                inputRentErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!rentPattern.test(rent)){
                inputRentErrorRef.current.innerText ="please, Enter valid rent amount"; 
                isDone = false;
              }else{
                 inputRentErrorRef.current.innerText =""; 
              }
              
              // status field validation
               if(!status){
                inputStatusErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(status !== "available" && status !== "occupied" && status !== "maintenance"){
                inputStatusErrorRef.current.innerText ="please, select valid status"; 
                isDone = false;
              }else{
                 inputStatusErrorRef.current.innerText =""; 
              }
            return isDone;
    }

    const handleRoomFormSubmit = (e) => {
        e.preventDefault();
         const isValidate = validateForm();

        if(!isValidate){
            return;
        }
        if(isEdit){
            const editRoom = {
            id:roomId,
            roomNo:Number(roomNo),
            floor:Number(floor),
            capacity:Number(capacity),
            occupied:Number(occupied),
            rent:Number(rent),
            status:status
          }
          setRoomId("");
         dispatch({type:"EDIT_ROOM",payload:editRoom});
        }else{
            const newRoom = {
            id:Date.now(),
            roomNo:Number(roomNo),
            floor:Number(floor),
            capacity:Number(capacity),
            occupied:Number(occupied),
            rent:Number(rent),
            status:status
          }
            dispatch({type:"ADD_NEW_ROOM",payload:newRoom});
        }
        setDefalutSettings();
       
    } 

    function handleEditRoom(e,id){
        const [roomObj] = rooms.filter((room) => room.id === id);
        setIsFormOpen(true);
        setRoomId(roomObj.id);
        setRoomNo(roomObj.roomNo);
        setFloor(roomObj.floor);
        setCapacity(roomObj.capacity);
        setOccupied(roomObj.occupied);
        setRent(roomObj.rent);
        setIsEdit(true);
    }
    const handleDelete = (e,id) => {
        const isDelete = confirm("are you sure to delete?");
        if(isDelete){
           dispatch({type:"DELETE_ROOM",roomId:id});
        }else{
            return;
        } 
    }
    const [searchValue,setSearchValue] = useState("");
    let filterRooms = rooms.filter((room) => {
        return (
            room.roomNo.toString().includes(searchValue)||
            room.rent.toString().includes(searchValue)
        )
    });
    const [filterByFloor,setFilterByFloor] = useState("ALL");
       if(filterByFloor !== "ALL"){
        filterRooms = rooms.filter((room) => {
        return room.floor.toString() === filterByFloor;
       });
    }
    


     return <section className="container">
        <div className="heading">
            <div>
                <h2>Room Management</h2>
                <p>manage hostel rooms</p>
            </div>
            <button onClick={() => setIsFormOpen(true)} disabled={isEdit && true}>+ add Room</button>
        </div>

    <div className="search_box_wrapper">
        <div className="search_box">
            <input type="text" placeholder="Seach by room no, or rent" onChange={(e) => setSearchValue(e.target.value)}/>
        </div>
        <select name="floorFilter" defaultValue="ALL" onChange={(e) => setFilterByFloor(e.target.value)} className={style.filter_floors}>
            <option value="ALL">-- All Floors --</option>
            <option value="1">floor 1</option>
            <option value="2">floor 2</option>
            <option value="3">floor 3</option>
            <option value="4">floor 4</option>
            <option value="5">floor 5</option>
        </select>
</div>
        {isFormOpen && 
        <div className="form_container">
            <h3 className="form_heading">{isEdit?"Edit Room":"Add New Room"}</h3>
            <form action="" className="form" onSubmit={handleRoomFormSubmit}>
                        <div className="input_field_wrapper">
                            <div className="input_field">
                                <input type="text" name="roomNo" placeholder="Enter room number" value={roomNo} onChange={(e) => setRoomNo(e.target.value)}/>
                            </div>
                            <p ref={inputRoomNoErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="text" name="floor" placeholder="Enter floor" value={floor} onChange={(e) => setFloor(e.target.value)}/>
                        </div>
                        <p ref={inputFloorErrorRef}></p>
                    </div>
                     <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="capacity" name="capacity" placeholder="Enter student capaciy" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
                        </div>
                        <p ref={inputCapacityErrorRef}></p>
                    </div>
                     <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="text" name="occupied" placeholder="Enter No.of occupied seats" value={occupied} onChange={(e) => setOccupied(e.target.value)}/>
                        </div>
                        <p ref={inputOccupiedErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="text" name="rent" placeholder="Enter rent" value={rent} onChange={(e) => setRent(e.target.value)}/>
                        </div>
                        <p ref={inputRentErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <select onChange={(e) =>setStatus(e.target.value)} value={status}>
                            <option value="available">available</option>
                            <option value="occupied">occupied</option>
                            <option value="maintenance">maintenance</option>
                        </select>
                        <p ref={inputStatusErrorRef}></p>
                    </div>
                    
                    <div className="form_actions">
                             <button type="submit">save</button>
                             <button type="button" onClick={setDefalutSettings}>cancle</button>
                    </div>
                   
            </form>
        </div> }

        <div className="table_container">
            <table className="table">
            <thead>
                <tr>
                    <th>room no.</th>
                    <th>floor</th>
                    <th>capacity</th>
                    <th>occupied</th>
                    <th>rent</th>
                    <th>status</th>
                    <th>actions</th>
                </tr>
            </thead>
            <tbody>
                {filterRooms.map((room) => {
                   return  <tr key={room.id}>
                        <td>{room.roomNo}</td>
                        <td>{room.floor}</td>
                        <td>{room.capacity}</td>
                        <td>{room.occupied}/{room.capacity}</td>
                        <td>₹{room.rent}</td>
                        <td>{room.status}</td>
                        <td>
                        <button className="edit_button" onClick={(e) => handleEditRoom(e,room.id)}>edit</button>
                        <button className="delete_button" onClick={(e) => handleDelete(e,room.id)}>delete</button>
                        </td>
                    </tr>
                })} 
                
            </tbody>
            </table>
        </div>  
    </section>
}
export default Rooms;