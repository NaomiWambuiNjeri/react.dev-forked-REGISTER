import { useEffect, useState } from "react";
import "./styles.css";

const DEFAULT_STUDENTS = [
  { id: 1, name: "Alice Wanjiku", status: "present" },
  { id: 2, name: "Brian Otieno", status: "absent" },
  { id: 3, name: "Catherine Mwangi", status: "present" },
  { id: 4, name: "Daniel Kipchoge", status: "present" },
  { id: 5, name: "Esther Njeri", status: "absent" },
];

export default function App() {
  const [className, setClassName] = useState("Grade 10 - North");
  const [date, setDate] = useState(
    () => new Date().toISOString().split("T")[0]
  );
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("class_register_students");
    return saved ? JSON.parse(saved) : DEFAULT_STUDENTS;
  });
  const [newName, setNewName] = useState("");
  const [filter, setFilter] = useState("all"); // all | present | absent

  useEffect(() => {
    localStorage.setItem("class_register_students", JSON.stringify(students));
  }, [students]);

  const addStudent = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    setStudents((prev) => [
      ...prev,
      { id: Date.now(), name: trimmed, status: "unmarked" },
    ]);
    setNewName("");
  };

  const setStatus = (id, status) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const markAll = (status) => {
    setStudents((prev) => prev.map((s) => ({ ...s, status })));
  };

  const presentList = students.filter((s) => s.status === "present");
  const absentList = students.filter((s) => s.status === "absent");
  const unmarkedCount = students.filter((s) => s.status === "unmarked").length;

  const visibleStudents = students.filter((s) => {
    if (filter === "present") return s.status === "present";
    if (filter === "absent") return s.status === "absent";
    return true;
  });

  const handlePrint = (mode) => {
    setFilter(mode);
    setTimeout(() => window.print(), 100);
  };

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Class Attendance Register</h1>
          <p className="subtitle">
            {className} &bull; Date: {date}
          </p>
        </div>
        <div className="meta-inputs no-print">
          <input
            type="text"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="Class name"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </header>

      <section className="summary">
        <div className="card">
          <span>Total</span>
          <strong>{students.length}</strong>
        </div>
        <div className="card present-card">
          <span>Present</span>
          <strong>{presentList.length}</strong>
        </div>
        <div className="card absent-card">
          <span>Absent</span>
          <strong>{absentList.length}</strong>
        </div>
        <div className="card no-print">
          <span>Unmarked</span>
          <strong>{unmarkedCount}</strong>
        </div>
      </section>

      <form onSubmit={addStudent} className="add-form no-print">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add student full name..."
        />
        <button type="submit" className="btn primary">
          + Add Student
        </button>
      </form>

      <div className="toolbar no-print">
        <div className="filters">
          <button
            className={filter === "all" ? "tab active" : "tab"}
            onClick={() => setFilter("all")}
          >
            All ({students.length})
          </button>
          <button
            className={filter === "present" ? "tab active" : "tab"}
            onClick={() => setFilter("present")}
          >
            Present ({presentList.length})
          </button>
          <button
            className={filter === "absent" ? "tab active" : "tab"}
            onClick={() => setFilter("absent")}
          >
            Absent ({absentList.length})
          </button>
        </div>

        <div className="actions">
          <button className="btn subtle" onClick={() => markAll("present")}>
            Mark All Present
          </button>
          <button className="btn subtle" onClick={() => markAll("unmarked")}>
            Reset
          </button>
        </div>
      </div>

      <div className="print-bar no-print">
        <span>Export / Print PDF:</span>
        <button className="btn print-btn" onClick={() => handlePrint("all")}>
          Print All
        </button>
        <button
          className="btn print-btn present-outline"
          onClick={() => handlePrint("present")}
        >
          Print Present Only
        </button>
        <button
          className="btn print-btn absent-outline"
          onClick={() => handlePrint("absent")}
        >
          Print Absent Only
        </button>
      </div>

      <p className="print-only-label">
        Showing:{" "}
        {filter === "all"
          ? "All Students"
          : filter === "present"
          ? "Present Students"
          : "Absent Students"}
      </p>

      <table className="register-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Status</th>
            <th className="no-print">Mark Attendance</th>
            <th className="no-print">Remove</th>
          </tr>
        </thead>
        <tbody>
          {visibleStudents.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">
                No students in this view.
              </td>
            </tr>
          ) : (
            visibleStudents.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>
                  <span className={`badge ${student.status}`}>
                    {student.status.toUpperCase()}
                  </span>
                </td>
                <td className="no-print">
                  <div className="toggle-group">
                    <button
                      className={
                        student.status === "present"
                          ? "btn-sm present-active"
                          : "btn-sm"
                      }
                      onClick={() => setStatus(student.id, "present")}
                    >
                      Present
                    </button>
                    <button
                      className={
                        student.status === "absent"
                          ? "btn-sm absent-active"
                          : "btn-sm"
                      }
                      onClick={() => setStatus(student.id, "absent")}
                    >
                      Absent
                    </button>
                  </div>
                </td>
                <td className="no-print">
                  <button
                    className="btn-delete"
                    onClick={() => removeStudent(student.id)}
                    title="Remove student"
                  >
                    &times;
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
