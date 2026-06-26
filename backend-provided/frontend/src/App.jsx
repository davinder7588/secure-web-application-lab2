import { useState } from "react";
import LoginForm from "./LoginForm";
import ChuckNorris from "./ChuckNorris";
import "./App.css";

function App() {
  const [token, setToken] = useState("");

  const handleLogin = (newToken) => {
    setToken(newToken);
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3333/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    setToken("");
  };

  return (
    <div className="app-container">
      <h1>Secure Web Application</h1>

      {!token && <LoginForm onLogin={handleLogin} />}

      {token && <ChuckNorris token={token} onLogout={handleLogout} />}
    </div>
  );
}

export default App;