import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import EventList from "./Pages/EventList";
import EventManagement from "./Pages/EventManagement";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/events" element={<EventList user={user} />} />
        <Route
          path="/manage"
          element={user?.role === "admin" ? <EventManagement /> : <Navigate to="/events" />}
        />
        <Route path="*" element={<Navigate to="/events" />} />
      </Routes>
    </BrowserRouter>
  );
}
