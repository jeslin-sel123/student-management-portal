import { useState,useEffect } from "react"

function StudentForm({students,setStudents,editIndex,setEditIndex,editStudent}){
    const [studentId,setStudentId]=useState("")
    const [studentName,setStudentName]=useState("")
    const [department,setDepartment]=useState("")

    



    const handleAdd =()=>{
        console.log("Edit Index:",editIndex);
        const newStudent={
            studentId,
            studentName,
            department,
        }
        if(editIndex !== null){
            const updatedStudents=[...students]
            updatedStudents[editIndex]=newStudent

            setStudents(updatedStudents)
            setEditIndex(null)
        }else{
            setStudents([...students,newStudent])
        }

        // setStudents([...students,newStudent]);
        setStudentId("")
        setStudentName("")
        setDepartment("")
    }
    useEffect (()=>{
        if (editStudent){
            setStudentId(editStudent.studentId)
            setStudentName(editStudent.studentName)
            setDepartment(editStudent.department)
        }
    },[editStudent])

    
    return(
        <div>
            <h2>Add Student</h2>

            <input type="text" placeholder="Student ID" value={studentId} onChange={(e)=>setStudentId(e.target.value)}/>
            <br></br>

            <input type="text" placeholder="Student Name" value={studentName} onChange={(e)=>setStudentName(e.target.value)}/>
            <br></br>

            <input type="text" placeholder="Department" value={department} onChange={(e)=>setDepartment(e.target.value)}/>
            <br></br>

            <button onClick={handleAdd}>{editIndex !==null ? "Update Student":"Add Student"}</button>

        </div>
    )
}

export default StudentForm