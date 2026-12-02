
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./Home";
import Courses from "./Courses";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  const courses = [
    {
      id: 1,
      title: "React JS",
      instructor: "John Smith",
      duration: "8 Weeks",
      icon: "⚛️"
    },
    {
      id: 2,
      title: "JavaScript",
      instructor: "David Wilson",
      duration: "6 Weeks",
      icon: "🟨"
    },
    {
      id: 3,
      title: "Python",
      instructor: "Sarah Lee",
      duration: "10 Weeks",
      icon: "🐍"
    },
    {
      id: 4,
      title: "Node JS",
      instructor: "Mike Johnson",
      duration: "5 Weeks",
      icon: "🟢"
    },
    {
      id: 5,
      title: "HTML & CSS",
      instructor: "Alex Brown",
      duration: "4 Weeks",
      icon: "🎨"
    },
    {
      id: 6,
      title: "MongoDB",
      instructor: "Robert Green",
      duration: "3 Weeks",
      icon: "🍃"
    }
  ];

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [enrolled, setEnrolled] = useState(
    JSON.parse(localStorage.getItem("enrolled")) || []
  );

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("enrolled", JSON.stringify(enrolled));
  }, [enrolled]);

  function handleLogin(name) {
    setUser({ name });
  }

  function handleLogout() {
    setUser(null);
  }

  function enrollCourse(course) {
    if (!enrolled.some((item) => item.id === course.id)) {
      setEnrolled([...enrolled, course]);
    }
  }

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              courses={courses}
              enrolled={enrolled}
              onEnroll={enrollCourse}
            />
          }
        />

        <Route
          path="/courses"
          element={
            <Courses
              courses={courses}
              enrolled={enrolled}
              onEnroll={enrollCourse}
            />
          }
        />

        <Route
          path="/login"
          element={
            user ? <Navigate to="/dashboard" /> :
            <Login onLogin={handleLogin} />
          }
        />

        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard user={user} enrolled={enrolled} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
