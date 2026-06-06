function StudentTable({students,setStudents,setEditIndex,setEditStudent}){
    const handleDelete=(index) =>{
        const updatedStudents=students.filter(
            (_,i)=>i !==index
        )
        setStudents(updatedStudents)
    };

    const handleEdit=(index)=>{
        console.log("Edit Clicked",index)
        setEditIndex(index)
        setEditStudent(students[index])
    }
    return(
        <table border={1}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Action</th>
                    
                </tr>
            </thead>


            <tbody>
                {students.map((student,index) =>(

                
                <tr key={index}>
                    <td>{student.studentId}</td>
                    <td>{student.studentName}</td>
                    <td>{student.department}</td>
                    <td>
                        <button onClick={()=>handleEdit(index)}>Edit</button>
                        <button onClick={()=>handleDelete(index)}>Delete</button>
                    </td>
                </tr>
                ))}
            </tbody>


        </table>
    )
}


export default StudentTable