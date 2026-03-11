import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Loader from "./components/Loader";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Omkar", email: "omkar@gmail.com", age: 23 },
    { id: 2, name: "Rahul", email: "rahul@gmail.com", age: 24 }
  ]);

  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulated loading
  useEffect(() => {

    setTimeout(() => {
      setLoading(false);
    }, 1500);

  }, []);

  // Add student
  const addStudent = (student) => {

    const newStudent = {
      ...student,
      id: Date.now()
    };

    setStudents([...students, newStudent]);
  };

  // Update student
  const updateStudent = (updatedStudent) => {

    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );

    setEditingStudent(null);
  };

  // Delete student
  const deleteStudent = (id) => {

    if (window.confirm("Are you sure you want to delete this student?")) {

      setStudents(
        students.filter((student) => student.id !== id)
      );

    }
  };

  // Excel Download
  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const fileData = new Blob([excelBuffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    saveAs(fileData, "students.xlsx");
  };

  // Show loader
  if (loading) {
    return <Loader />;
  }

  return (

    <div style={{ padding: "20px" }}>

      <h1>Students Table</h1>

      <button onClick={downloadExcel}>
        Download Excel
      </button>

      <br /><br />

      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
      />

      <br />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        editStudent={setEditingStudent}
      />

    </div>
  );
}

export default App;