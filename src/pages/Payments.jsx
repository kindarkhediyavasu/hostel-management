import { useState,useContext, useRef } from "react";
import paymentStyle from "./Payments.module.css";
import style from "./Rooms.module.css";
import { PaymentsData } from "../store/PaymentContext";

import { roomsData } from "../store/RoomContext";
function Payments(){
    const {paymets,dispatch} = useContext(PaymentsData);
   
    const [isFormOpen,setIsFormOpen] = useState(false);
    const [isEdit,setIsEdit] = useState(false);

    const [paymetId,setPaymentId] = useState("");
    const [roomNo,setRoomNo]  = useState("");
    const [studentName,setStudentName]  = useState("");
    const [feesAmount,setFeesAmount]  = useState("");
    const [paymentDate,setPaymentDate]  = useState("");
    const [paymentMethod,setPaymentMethod] = useState("");
    const [status,setStatus] = useState("");

    const inputRoomNoErrorRef = useRef(null);
    const inputFloorErrorRef = useRef(null);
    const inputCapacityErrorRef = useRef(null);
    const inputOccupiedErrorRef = useRef(null);
    const inputRentErrorRef = useRef(null);
    const inputStatusErrorRef = useRef(null);

    const setDefalutSettings = () => {
        setIsFormOpen(false);
        setRoomNo("");
        setStudentName("");
        setFeesAmount("");
        setPaymentDate("");
        setPaymentMethod("");
        setStatus("");
        setSearchValue("");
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
                   if(isRoomNumberExist && !paymetId){
                       inputRoomNoErrorRef.current.innerText ="this room number is already exist!"; 
                       isDone = false;
                   }else{
                    inputRoomNoErrorRef.current.innerText =""; 
                   }
              }
        // studentName field validation
             if(!studentName){
                inputFloorErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!pattern.test(studentName)){
                inputFloorErrorRef.current.innerText ="this field can cantains only digits"; 
                isDone = false;
              }else if(Number(studentName) <= 0 || Number(studentName) > 5){
                inputFloorErrorRef.current.innerText ="please, Enter valid studentName number!"; 
                isDone = false;
              }else{
                 inputFloorErrorRef.current.innerText =""; 
              }
              // feesAmount field validation
             if(!feesAmount){
                inputCapacityErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!pattern.test(feesAmount)){
                inputCapacityErrorRef.current.innerText ="this field can cantains only digits"; 
                isDone = false;
              }else if(Number(feesAmount) <= 0 || Number(feesAmount) > 7){
                inputCapacityErrorRef.current.innerText ="please, Enter valid feesAmount!"; 
                isDone = false;
              }else{
                 inputCapacityErrorRef.current.innerText =""; 
              }

              //Occupied field validation
              if(!paymentDate){
                inputOccupiedErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!pattern.test(paymentDate)){
                inputOccupiedErrorRef.current.innerText ="this field can cantains only digits"; 
                isDone = false;
              }else if(Number(paymentDate) > feesAmount){
                inputOccupiedErrorRef.current.innerText ="please, Enter valid paymentDate seats "; 
                isDone = false;
              }else{
                 inputOccupiedErrorRef.current.innerText =""; 
              }

              //paymentMethod field validation
               const rentPattern = /^[0-9]{4,5}$/
               if(!paymentMethod){
                inputRentErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(!rentPattern.test(paymentMethod)){
                inputRentErrorRef.current.innerText ="please, Enter valid paymentMethod amount"; 
                isDone = false;
              }else{
                 inputRentErrorRef.current.innerText =""; 
              }
              
              // status field validation
               if(!status){
                inputStatusErrorRef.current.innerText ="this field must be required";
                 isDone = false;
              }else if(status !== "available" && status !== "paymentDate" && status !== "maintenance"){
                inputStatusErrorRef.current.innerText ="please, select valid status"; 
                isDone = false;
              }else{
                 inputStatusErrorRef.current.innerText =""; 
              }
            return isDone;
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        /* const isValidate = validateForm();

        if(!isValidate){
            return;
        }*/
        if(isEdit){
            const editPaymet = {
                id:paymetId,
                studentName:studentName,
                roomNumber: roomNo,
                amount: feesAmount,
                paymentDate: paymentDate,
                paymentMethod:paymentMethod,
                status:status,
            }
          setPaymentId("");
         dispatch({type:"EDIT_PAYMET",payload:editPaymet});
        }else{
            const newPaymet = {
                id: Date.now(),
                studentName:studentName,
                roomNumber: roomNo,
                amount: feesAmount,
                paymentDate: paymentDate,
                paymentMethod:paymentMethod,
                status:status,
            }
            dispatch({type:"ADD_NEW_paymet",payload:newPaymet});
        }
        setDefalutSettings();
       
    } 

    function handleEditPaymet(e,id){
        const [paymet_obj] = paymets.filter((paymet) => paymet.id === id);
        setIsFormOpen(true);
        setPaymentId(paymet_obj.id);
        setRoomNo(paymet_obj.roomNumber);
        setStudentName(paymet_obj.studentName);
        setFeesAmount(paymet_obj.amount);
        setPaymentDate(paymet_obj.paymentDate);
        setPaymentMethod(paymet_obj.paymentMethod);
        setIsEdit(true);
    }

    const [searchValue,setSearchValue] = useState("");
   const filterPaymets = paymets.filter((paymet) => {
        return (
            paymet.studentName.toLowerCase().includes(searchValue.toLowerCase())
        )
    });
    
    


     return <section className={style.rooms_container}>
        <div className={style.rooms_header}>
            <div>
                <h2>Payments</h2>
                <p>manage hostel payments</p>
            </div>
            <button onClick={() => setIsFormOpen(true)} disabled={isEdit && true}>+ add payment</button>
        </div>

    <div className={style.seach_fillter_wrapper}>
        <div className={style.seach_box}>
            <input type="text" placeholder="Seach by student name" onChange={(e) => setSearchValue(e.target.value)}/>
        </div>
</div>
        {isFormOpen && 
        <div className={style.room_form_container}>
            <h3 className={style.room_form_heading}>{isEdit?"Edit Paymet":"Add New Paymet"}</h3>
            <form action="" className={style.room_form} onSubmit={handleFormSubmit}>
                        <div className={style.room_form_box_wrapper}>
                            <div className={style.room_form_inputbox}>
                                <input type="text" name="student_name" placeholder="Enter student name" value={studentName} onChange={(e) => setStudentName(e.target.value)}/>
                            </div>
                            <p ref={inputRoomNoErrorRef}></p>
                    </div>
                    <div className={style.room_form_box_wrapper}>
                        <div className={style.room_form_inputbox}>
                            <input type="text" name="room_no" placeholder="Enter room number" value={roomNo} onChange={(e) => setRoomNo(e.target.value)}/>
                        </div>
                        <p ref={inputFloorErrorRef}></p>
                    </div>
                     <div className={style.room_form_box_wrapper}>
                        <div className={style.room_form_inputbox}>
                            <input type="text" name="amount" placeholder="Enter fees amount" value={feesAmount} onChange={(e) => setFeesAmount(e.target.value)}/>
                        </div>
                        <p ref={inputCapacityErrorRef}></p>
                    </div>
                     <div className={style.room_form_box_wrapper}>
                        <div className={style.room_form_inputbox}>
                            <input type="date" name="payment_date" placeholder="select payment date" value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)}/>
                        </div>
                        <p ref={inputOccupiedErrorRef}></p>
                    </div>
                    <div className={style.room_form_box_wrapper}>
                        <select onChange={(e) =>setPaymentMethod(e.target.value)} value={paymentMethod}>
                            <option>select payment method</option>
                            <option value="online">online</option>
                            <option value="case">case</option>
                        </select>
                        <p ref={inputStatusErrorRef}></p>
                    </div>
                    <div className={style.room_form_box_wrapper}>
                        <select onChange={(e) =>setStatus(e.target.value)} value={status}>
                            <option>select payment mode</option>
                            <option value="paid">paid</option>
                            <option value="unpaid">unpaid</option>
                        </select>
                        <p ref={inputStatusErrorRef}></p>
                    </div>
                    
                    <div className={style.form_actions}>
                             <button type="submit">save</button>
                             <button type="button" onClick={setDefalutSettings}>cancle</button>
                    </div>
                   
            </form>
        </div> }

        <div className={style.room_table_container}>
            <table className={style.room_table}>
            <thead>
                <tr>
                    <th>Student name</th>
                    <th>room no.</th>
                    <th>amount</th>
                    <th>payment date</th>
                    <th>payment method</th>
                    <th>status</th>
                    <th>actions</th>
                   </tr>
            </thead>
            <tbody>
                {filterPaymets.map((paymet) => {
                   return  <tr key={paymet.id}>
                        <td>{paymet.studentName}</td>
                        <td>{paymet.roomNumber}</td>
                        <td>{paymet.amount}</td>
                        <td>{paymet.paymentDate}</td>
                        <td>{paymet.paymentMethod}</td>
                        <td>{paymet.status}</td>
                        <td>
                        <button className={style.room_edit_button} onClick={(e) => handleEditPaymet(e,paymet.id)}>edit</button>
                        <button className={style.room_delete_button} onClick={() => dispatch({type:"DELETE_PAYMENT",paymetId:paymet.id})}>delete</button>
                        </td>
                    </tr>
                })} 
                
            </tbody>
            </table>
        </div>  
    </section>
}
export default Payments;