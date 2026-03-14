import React, { useState } from "react";
import "./StudentManager.css";
function StudentManager() {

  const [students, setStudents] = useState([
    { id: 1, name: "Ravi", course: "Java" },
    { id: 2, name: "Priya", course: "React" },
    { id: 3, name: "Rahul", course: "Python" },
    { id: 4, name: "Sneha", course: "C++" },
    { id: 5, name: "Kiran", course: "JavaScript" }
  ]);

  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    course: ""
  });

  const handleChange = (e) => {
    setNewStudent({
      ...newStudent,
      [e.target.name]: e.target.value
    });
  };

  const addStudent = () => {
    if(!newStudent.id || !newStudent.name || !newStudent.course) return;

    setStudents([...students, newStudent]);

    setNewStudent({
      id:"",
      name:"",
      course:""
    });
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      student => student.id !== id
    );
    setStudents(updatedStudents);
  };

  return (
    <div style={{textAlign:"center", marginTop:"40px"}}>

      <h2>Student Manager</h2>

      <input
        type="text"
        name="id"
        placeholder="ID"
        value={newStudent.id}
        onChange={handleChange}
      />

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={newStudent.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="course"
        placeholder="Course"
        value={newStudent.course}
        onChange={handleChange}
      />

      <br/><br/>

      <button onClick={addStudent}>Add Student</button>

      <br/><br/>

      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        <table border="1" align="center">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button onClick={() => deleteStudent(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
}

export default StudentManager;