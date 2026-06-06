import { useState } from "react";
import "./App.css";
import StudentForm from "./Components/StudentForm";
import StudentTable from "./Components/StudentTable";

function App(){
  const [students,setStudents]=useState([]);
  const [editIndex,setEditIndex] =useState(null);
  const [editStudent,setEditStudent]=useState(null);

  return (
    
    <div className="container">
      <h1>Student Management Portal</h1>

      <StudentForm 
      students={students}
      setStudents={setStudents}
      editIndex={editIndex}
      setEditIndex={setEditIndex}
      editStudent={editStudent}
      />

      <br/>

      <StudentTable 
      students={students}
      setStudents={setStudents}
      setEditIndex={setEditIndex}
      setEditStudent={setEditStudent}
      />
    </div>
  )
}


export default App