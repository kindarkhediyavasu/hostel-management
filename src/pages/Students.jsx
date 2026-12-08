import { useState, useContext, useRef } from "react";
import { StudentsData } from "../store/StudentsContext";
import {roomsData} from "../store/RoomContext";
function Students() {
    const { students, dispatch } = useContext(StudentsData);
    const {rooms} = useContext(roomsData);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [room, setRoom] = useState("");
    const [studentId, setStudentId] = useState("");
    const [joiningDate, setJoiningDate] = useState("");

    const inputNameErrorRef = useRef(null);
    const inputEmailErrorRef = useRef(null);
    const inputPhoneErrorRef = useRef(null);
    const inputRoomErrorRef = useRef(null);
    const inputJoiningDateErrorRef = useRef(null);

    const setDefaultSettings = () => {
        setIsFormOpen(false);
        setIsEdit(false);
        setStudentId("");
        setName("");
        setEmail("");
        setPhone("");
        setRoom("");
        setJoiningDate("");
    }

    const validateForm = () => {
        let isDone = true;
        // student name validation
        const namePattern = /^[a-zA-z\s]+$/;
        if (!name) {
            inputNameErrorRef.current.innerText = "name must be required";
            isDone = false;
        } else if (!namePattern.test(name)) {
            inputNameErrorRef.current.innerText = "please, Enter valid name";
            isDone = false;
        } else {
            inputNameErrorRef.current.innerText = "";
        }
        // student email validation
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!email) {
            inputEmailErrorRef.current.innerText = "email must be required";
            isDone = false;
        } else if (!emailPattern.test(email)) {
            inputEmailErrorRef.current.innerText = "please, Enter valid email";
            isDone = false;
        } else {
            inputEmailErrorRef.current.innerText = "";
        }
        //student phone validation
        const phonePattern = /^[0-9]{10}$/;
        if (!phone) {
            inputPhoneErrorRef.current.innerText = "phone number must be required";
            isDone = false;
        } else if (!phonePattern.test(phone)) {
            inputPhoneErrorRef.current.innerText = "please, Enter valid phone number";
            isDone = false;
        } else {
            inputPhoneErrorRef.current.innerText = "";
        }
        // student room validation
        const roomPattern = /^[0-9]+$/;
        if (!room) {
            inputRoomErrorRef.current.innerText = "room number must be required";
            isDone = false;
        } else if (!roomPattern.test(room)) {
            inputRoomErrorRef.current.innerText = "please, enter valid room number";
            isDone = false;
        } else {
            inputRoomErrorRef.current.innerText = "";
        }

        // student joining date validation;
        const joinDatePattern = /^\d{4}-\d{2}-\d{2}$/
        if(!joiningDate){
            inputJoiningDateErrorRef.current.innerText = "please, select the date";
            isDone = false;
        }else if(!joinDatePattern.test(joiningDate)){
             inputJoiningDateErrorRef.current.innerText = "please, select valid date";
            isDone = false;
        }
        return isDone;
    }

    const handleStudenFormSubmit = (e) => {
        e.preventDefault();
        const isValidate = validateForm();
        if (!isValidate) {
            return;
        }
        if (isEdit) {
            const editStudent = {
                id: studentId,
                name: name,
                email: email,
                phone: phone,
                room: room,
                joiningDate:joiningDate
            }
            dispatch({ type: "EDIT_STUDENT", payload: editStudent });
        } else {
            const newStudent = {
                id: Date.now(),
                name: name,
                email: email,
                phone: phone,
                room: room,
                joiningDate:joiningDate
            }
            dispatch({ type: "ADD_NEW_STUDENT", payload: newStudent });
        }
        setDefaultSettings();

    }

    const [isEdit, setIsEdit] = useState(false);
    function handleEditStudent(e, id) {
        const [studentObj] = students.filter((student) => student.id === id);
        setIsFormOpen(true);
        setStudentId(studentObj.id);
        setName(studentObj.name);
        setEmail(studentObj.email);
        setPhone(studentObj.phone);
        setRoom(studentObj.room);
        setIsEdit(true);
        setJoiningDate(studentObj.joiningDate);
    }

    const handleDelete = (e,id) => {
        const isDelete = confirm("are you sure to delete?");
        if(isDelete){
            dispatch({ type: "DELETE_STUDENT", studentId:id})
        }else{
            return;
        } 
    }

    const [searchValue, setSearchValue] = useState("");
    const filterStudetns = students.filter((student) => {
        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue) ||
            student.room.toString().includes(searchValue)
        )
    });



    return <section className="container">
        <div className="heading">
            <div>

                <h2>Student Management</h2>
                <p>manage hostel students</p>
            </div>
            <button onClick={() => { setIsFormOpen(true) }} disabled={isEdit && true}>+ add student</button>
        </div>

        <div className="search_box_wrapper search_box">
            <input type="text" placeholder="Seach by Name, Email, and Room" onChange={(e) => setSearchValue(e.target.value.toLowerCase())} />
        </div>

        {isFormOpen &&
            <div className="form_container">
                <h3 className="form_heading">{isEdit ? "Edit Student" : "Add New Student"}</h3>
                <form action="" className="form" onSubmit={handleStudenFormSubmit}>
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="text" name="student_name" placeholder="Enter student name" value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <p ref={inputNameErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="email" name="student_email" placeholder="Enter student email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <p ref={inputEmailErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="phone" name="student_phone" placeholder="Enter student phone" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength="10" />
                        </div>
                        <p ref={inputPhoneErrorRef}></p>
                    </div>
                    <div className="input_field_wrapper">
                        <select onChange={(e) =>setRoom(e.target.value)} value={room}>
                            <option value="">Select room number</option>
                            {rooms.map((room)=>{
                                if(room.capacity !== room.occupied ){
                                    return <option value={room.roomNo}>{room.roomNo}</option>
                                }
                            }
                        )}
                        </select>
                        <p ref={inputRoomErrorRef}></p>
                    </div>
                     <div className="input_field_wrapper">
                        <div className="input_field">
                            <input type="date" name="student_joining_date" placeholder="Enter joining date" value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} />
                        </div>
                        <p ref={inputJoiningDateErrorRef}></p>
                    </div>
                    <div className="form_actions">
                        <button type="submit">save</button>
                        <button type="button" onClick={setDefaultSettings}>cancle</button>
                    </div>

                </form>
            </div>}

        <div className="table_container">
            <table className="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>name</th>
                        <th>email</th>
                        <th>phone</th>
                        <th>room</th>
                        <th>joining date</th>
                        <th>action</th>
                    </tr>
                </thead>
                <tbody>
                    {filterStudetns.map((student) => {
                        return <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.phone}</td>
                            <td>{student.room}</td>
                            <td>{student.joiningDate}</td>
                            <td>
                                <button className="edit_button" onClick={(e) => handleEditStudent(e, student.id)}>edit</button>
                                <button className="delete_button" onClick={(e) => handleDelete(e,student.id)}>delete</button>
                            </td>
                        </tr>
                    })}

                </tbody>
            </table>
        </div>
    </section>
}
export default Students;