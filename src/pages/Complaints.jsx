import { act, useContext, useRef, useState } from "react";
import { ComplaintsData } from "../store/ComplaintContext";
import { StudentsData } from "../store/StudentsContext";
import "./Complaints.css";
function Complaints(){
    const {complaints,dispatch} = useContext(ComplaintsData);
    const {students} = useContext(StudentsData);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    
        const [complaintId, setComplaintId] = useState("");
        const [roomNo, setRoomNo] = useState("");
        const [studentName, setStudentName] = useState("");
        const [title, setTitle] = useState("");
        const [complaintDate, setComplaintDate] = useState("");
        const [complaintDes, setComplaintDes] = useState("");
    
        const inpuStudentNameErrorRef = useRef(null);
        const inputTitleErrorREf = useRef(null);
        const inpuPaymentDateErrorRef = useRef(null);
        const inputPaymetMethodErrorRef = useRef(null);
        const inputDescriptionErrorRef = useRef(null);
    
        const setDefalutSettings = () => {
            setIsFormOpen(false);
            setRoomNo("");
            setStudentName("");
            setTitle("");
            setComplaintDate("");
            setComplaintDes("");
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
            if (!complaintDate) {
                inpuPaymentDateErrorRef.current.innerText = "this field must be required !";
                isDone = false;
            } else if (!datePattern.test(complaintDate)) {
                inpuPaymentDateErrorRef.current.innerText = "please, select valid date !";
                isDone = false;
            } else {
                inpuPaymentDateErrorRef.current.innerText = "";
            }
          
            //complaintDes field validation
            if (!complaintDes) {
                inputDescriptionErrorRef.current.innerText = "description must be required!";
                isDone = false;
            }else if (complaintDes.length > 100) {
                inputDescriptionErrorRef.current.innerText = "description up to 100 characters long!";
                isDone = false;
            }else if (complaintDes.length <= 20) {
                inputDescriptionErrorRef.current.innerText = "description at 20 characters or more!";
                isDone = false;
            } else {
                inputDescriptionErrorRef.current.innerText = "";
            }    
            // status field validation
            const titlePattern = /^[a-zA-Z\s]{5,}$/;
            if (!title) {
                inputTitleErrorREf.current.innerText = "title must be required!";
                isDone = false;
            } else if (title.length > 20) {
                inputTitleErrorREf.current.innerText = "title can be up to 20 characters long !";
                isDone = false;
            }else if (!titlePattern.test(title)){
                inputTitleErrorREf.current.innerText = "please, Enter valid title !";
                isDone = false;
            } else {
                inputTitleErrorREf.current.innerText = "";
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
                const editComplaint = {
                    id: complaintId,
                    studentName: studentName,
                    roomNumber: roomNo,
                    title: title,
                    description:complaintDes,
                    date:complaintDate,
                    status: "Pending",
                }
                setComplaintId("");
                dispatch({ type: "EDIT_COMPLAINT", payload: editComplaint });
            } else {
                const newComplaint = {
                    id: Date.now(),
                    studentName: studentName,
                    roomNumber: roomNo,
                    title: title,
                    description:complaintDes,
                    date:complaintDate,
                    status: "Pending",
                }
                dispatch({ type: "ADD_NEW_COMPLAINT", payload: newComplaint });
            }
            setDefalutSettings();
    
        }
    
        function handleEditComplaint(e, id) {
            const [complaint_obj] = complaints.filter((complaint) => complaint.id === id);
            setIsFormOpen(true);
            setComplaintId(complaint_obj.id);
            setRoomNo(complaint_obj.roomNumber);
            setStudentName(complaint_obj.studentName);
            setTitle(complaint_obj.title);
            setComplaintDate(complaint_obj.date);
            setComplaintDes(complaint_obj.description);
            setIsEdit(true);
        }
    
        const handleDelete = (e,id) => {
            const isDelete = confirm("are you sure to delete?");
            if(isDelete){
                dispatch({ type: "DELETE_COMPLAINT", complaintId:id });
            }else{
                return;
            } 
        }

        const handleStatusUpdate = (e,id) => {
        
            dispatch({type:"UPDATE_STATUS",payload:{id:id,status:e.target.value}});
        }
    
        const [searchValue, setSearchValue] = useState("");
        let filterComplaints = complaints.filter((complaint) => {
            return (
                complaint.studentName.toLowerCase().includes(searchValue.toLowerCase())||
                complaint.title.toLowerCase().includes(searchValue.toLowerCase())
            )
        });
        const [filterByStatus,setFilterByStatus] = useState("Filter");
        if(filterByStatus !== "Filter"){
            filterComplaints = complaints.filter((complaint) => {
                return complaint.status === filterByStatus;
            })
        }
    
        const handleStudentSelect = (e) => {
            
            const id = Number(e.target.value);
            if(id <= 0){
                setStudentName("");
                setRoomNo(""); 
                return 0;
            }
            const student = students.find((stud) => stud.id === id);
            setStudentName(student.name);
            setRoomNo(student.room);   
        }
    

    return <section className="container">
         <div className="heading">
            <div>
                <h2>Complaint Management</h2>
                <p>manage hostel complaints</p>
            </div>
            <button onClick={() => setIsFormOpen(true)} disabled={isEdit && true}>+ add complaint</button>
        </div>

       <div className="search_box_wrapper">
            <div className="search_box">
                <input type="text" placeholder="Seach by student name, or comaplints" onChange={(e) => setSearchValue(e.target.value)} />
            </div>
            <select name="statusFilter" onChange={(e) => setFilterByStatus(e.target.value)} className="filter_selectBox" style={{width:"100px"}} >
                        <option value="Filter">-- Filter --</option>
                        <option value="Pending">Pending</option>
                        <option value="Resolved">Resolved</option>
                        <option value="In Progress">In Progress</option>
                    </select>
        </div> 
        {isFormOpen &&
            <div className="form_container">
                <h3 className="form_heading">{isEdit ? "Edit Complaint" : "Add New Complaint"}</h3>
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
                            <input type="text" name="title" placeholder="complaint title" value={title} onChange={(e) => setTitle(e.target.value)}/>
                        </div>
                        <p ref={inputTitleErrorREf}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <textarea name="description" placeholder="Describe your complaint up to 100 characters..." value={complaintDes} onChange={(e) => setComplaintDes(e.target.value)}/>
                        </div>
                        <p ref={inputDescriptionErrorRef}></p>
                    </div>
                 
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="date" name="complaint_date" placeholder="select compalint date" value={complaintDate} onChange={(e) => setComplaintDate(e.target.value)} />
                        </div>
                        <p ref={inpuPaymentDateErrorRef}></p>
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
                        <th>tital</th>
                        <th>description</th>
                        <th>date</th>
                        <th>status</th>
                        <th>actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filterComplaints.map((complaint) => {
                        return <tr key={complaint.id}>
                            <td>{complaint.studentName}</td>
                            <td>{complaint.roomNumber}</td>
                            <td>{complaint.title}</td>
                            <td>{complaint.description}</td>
                            <td>{complaint.date}</td>
                            <td>
                                <select name="status" value={complaint.status} onChange={(e) => handleStatusUpdate(e,complaint.id)}>
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </td>
                            <td>
                                <button className="edit_button" onClick={(e) => handleEditComplaint(e, complaint.id)}>edit</button>
                                <button className="delete_button" onClick={(e) => handleDelete(e,complaint.id)}>delete</button>
                            </td>
                        </tr>
                    })}

                </tbody>
            </table>
        </div>
    </section>
}
export default Complaints;