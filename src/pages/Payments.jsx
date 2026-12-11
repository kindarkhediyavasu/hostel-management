import { useState, useContext, useRef } from "react";
import { PaymentsData } from "../store/PaymentContext";
import {roomsData} from "../store/RoomContext";
import { StudentsData } from "../store/StudentsContext";
function Payments() {
    const { paymets, dispatch } = useContext(PaymentsData);
     const {rooms} = useContext(roomsData);
    const { students} = useContext(StudentsData);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const [paymetId, setPaymentId] = useState("");
    const [roomNo, setRoomNo] = useState("");
    const [studentName, setStudentName] = useState("");
    const [feesAmount, setFeesAmount] = useState("");
    const [paymentDate, setPaymentDate] = useState("");
    const [paymentMode, setPaymentMode] = useState("");
    const [status, setStatus] = useState("");

    const inputRoomNoErrorRef = useRef(null);
    const inpuStudentNameErrorRef = useRef(null);
    const inputCapacityErrorRef = useRef(null);
    const inpuPaymentDateErrorRef = useRef(null);
    const inputPaymetMethodErrorRef = useRef(null);
    const inputStatusErrorRef = useRef(null);

    const setDefalutSettings = () => {
        setIsFormOpen(false);
        setRoomNo("");
        setStudentName("");
        setFeesAmount("");
        setPaymentDate("");
        setPaymentMode("");
        setStatus("");
        setSearchValue("");
        setIsEdit(false);
        setFilterByStatus("Filter");
    }
    const validateForm = () => {
        let isDone = true;
        // studentName field validation
        const namePattern = /^[a-zA-Z\s]+$/
        if (!studentName) {
            inpuStudentNameErrorRef.current.innerText = "please, select student name !";
            isDone = false;
        } else if (!namePattern.test(studentName)) {
            inpuStudentNameErrorRef.current.innerText = "please, select valid student name !";
            isDone = false;
        } else {
            inpuStudentNameErrorRef.current.innerText = "";
        }


        //Occupied field validation
        const datePattern = /^\d{4}-\d{2}-\d{2}$/;
        if (!paymentDate) {
            inpuPaymentDateErrorRef.current.innerText = "this field must be required !";
            isDone = false;
        } else if (!datePattern.test(paymentDate)) {
            inpuPaymentDateErrorRef.current.innerText = "please, select valid date !";
            isDone = false;
        } else {
            inpuPaymentDateErrorRef.current.innerText = "";
        }
        
        //paymentMode field validation
        if (!paymentMode) {
            inputPaymetMethodErrorRef.current.innerText = "please, select paymet mode !";
            isDone = false;
        }else if (paymentMode !== "Online" && paymentMode !== "Cash") {
            inputPaymetMethodErrorRef.current.innerText = "please, select valid paymet mode !";
            isDone = false;
        } else {
            inputPaymetMethodErrorRef.current.innerText = "";
        }

        // status field validation
        if (!status) {
            inputStatusErrorRef.current.innerText = "please, select paymet status !";
            isDone = false;
        } else if (status !== "Paid" && status !== "Unpaid") {
            inputStatusErrorRef.current.innerText = "please, select valid paymet status !";
            isDone = false;
        } else {
            inputStatusErrorRef.current.innerText = "";
        } 
        return isDone;
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const isValidate = validateForm();

        if(!isValidate){
            return;
        }
        if (isEdit) {
            const editPaymet = {
                id: paymetId,
                studentName: studentName,
                roomNumber: roomNo,
                amount: feesAmount,
                paymentDate: paymentDate,
                paymentMode: paymentMode,
                status: status,
            }
            setPaymentId("");
            dispatch({ type: "EDIT_PAYMET", payload: editPaymet });
        } else {
            const newPaymet = {
                id: Date.now(),
                studentName: studentName,
                roomNumber: roomNo,
                amount: feesAmount,
                paymentDate: paymentDate,
                paymentMode: paymentMode,
                status: status,
            }
            dispatch({ type: "ADD_NEW_paymet", payload: newPaymet });
        }
        setDefalutSettings();

    }

    function handleEditPaymet(e, id) {
        const [paymet_obj] = paymets.filter((paymet) => paymet.id === id);
        setIsFormOpen(true);
        setPaymentId(paymet_obj.id);
        setRoomNo(paymet_obj.roomNumber);
        setStudentName(paymet_obj.studentName);
        setFeesAmount(paymet_obj.amount);
        setPaymentDate(paymet_obj.paymentDate);
        setPaymentMode(paymet_obj.paymentMode);
        setStatus(paymet_obj.status);
        setIsEdit(true);
    }

    const handleDelete = (e,id) => {
        const isDelete = confirm("are you sure to delete?");
        if(isDelete){
            dispatch({ type: "DELETE_PAYMENT", paymetId:id });
        }else{
            return;
        } 
    }

    const [searchValue, setSearchValue] = useState("");
    let filterPaymets = paymets.filter((paymet) => {
        return (
            paymet.studentName.toLowerCase().includes(searchValue.toLowerCase())||
            paymet.roomNumber.toString().includes(searchValue.toLowerCase())
        )
    });
    const [filterByStatus,setFilterByStatus] = useState("Filter");
    if(filterByStatus !== "Filter"){
        filterPaymets = paymets.filter((paymet) => {
            return paymet.status === filterByStatus;
        })
    }

    const handleStudentSelect = (e) => {
        const id = Number(e.target.value);
        const student = students.find((stud) => stud.id === id);
        const fees = rooms.find((room) => room.roomNo === student.room );
        setStudentName(student.name);
        setRoomNo(student.room);   
        setFeesAmount(fees.rent);
    }


    return <section className="container">
        <div className="heading">
            <div>
                <h2>Paymet Management</h2>
                <p>manage hostel payments</p>
            </div>
            <button onClick={() => setIsFormOpen(true)} disabled={isEdit && true}>+ add payment</button>
        </div>

        <div className="search_box_wrapper">
            <div className="search_box">
                <input type="text" placeholder="Seach by student name" onChange={(e) => setSearchValue(e.target.value)} />
            </div>
            <select name="statusFilter" onChange={(e) => setFilterByStatus(e.target.value)} className="filter_selectBox" style={{width:"100px"}} >
                        <option value="Filter">-- Filter --</option>
                        <option value="Unpaid">Unpaid</option>
                        <option value="Paid">Paid</option>
                    </select>
        </div>
        {isFormOpen &&
            <div className="form_container">
                <h3 className="form_heading">{isEdit ? "Edit Paymet" : "Add New Paymet"}</h3>
                <form action="" className="form" onSubmit={handleFormSubmit}>

                    <div className="input_field_wrapper">
                       
                       {isEdit ? 
                        <div className="input_field">
                        <input type="text" name="student_name" placeholder="student name" value={studentName} readOnly={true}/> 
                        </div> : 
                        <select onChange={handleStudentSelect}>
                            <option value="">Select student name</option>
                            {
                                students.map((student)=><option key={student.id} value={student.id}>{student.name}</option>
                            )};
                        </select>
                        }
                        <p ref={inpuStudentNameErrorRef}></p>
                    </div>

                <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="text" name="room_no" placeholder="room number" value={roomNo} readOnly={true}/>
                        </div>
                    </div>
                       
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="text" name="amount" placeholder="fees amount" value={feesAmount} readOnly={true}/>
                        </div>
                    </div>
                 
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="date" name="payment_date" placeholder="select payment date" value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} />
                        </div>
                        <p ref={inpuPaymentDateErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <select onChange={(e) => setPaymentMode(e.target.value)} value={paymentMode}>
                            <option>select payment mode</option>
                            <option value="Online">Online</option>
                            <option value="Cash">Cash</option>
                        </select>
                        <p ref={inputPaymetMethodErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <select onChange={(e) => setStatus(e.target.value)} value={status}>
                            <option>select payment status</option>
                            <option value="Paid">Paid</option>
                            <option value="Unpaid">Unpaid</option>
                        </select>
                        <p ref={inputStatusErrorRef}></p>
                    </div>

                    <div className="form_actions">
                        <button type="submit">save</button>
                        <button type="button" onClick={setDefalutSettings}>cancle</button>
                    </div>

                </form>
            </div>}

        <div className="table_container">
            <table className="table">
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
                        return <tr key={paymet.id}>
                            <td>{paymet.studentName}</td>
                            <td>{paymet.roomNumber}</td>
                            <td>{paymet.amount}</td>
                            <td>{paymet.paymentDate}</td>
                            <td>{paymet.paymentMode}</td>
                            <td>{paymet.status}</td>
                            <td>
                                <button className="edit_button" onClick={(e) => handleEditPaymet(e, paymet.id)}>edit</button>
                                <button className="delete_button" onClick={(e) => handleDelete(e,paymet.id)}>delete</button>
                            </td>
                        </tr>
                    })}

                </tbody>
            </table>
        </div>
    </section>
}
export default Payments;