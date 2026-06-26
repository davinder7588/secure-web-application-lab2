import { useState } from "react";

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const validateForm = () => {
    if (!username.trim()) {
      setErrorMessage("Username is required.");
      return false;
    }

    if (!username.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return false;
    }

    if (!password.trim()) {
      setErrorMessage("Password is required.");
      return false;
    }

    if (password.length < 4) {
      setErrorMessage("Password must be at least 4 characters.");
      return false;
    }

    setErrorMessage("");
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const response = await fetch("http://localhost:3333/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.uuid) {
        onLogin(data.uuid);
      } else {
        setErrorMessage(data.message || "Login failed.");
      }
    } catch  {
      setErrorMessage("Could not connect to the server.");
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="email"
            value={username}
            placeholder="Enter username"
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            placeholder="Enter password"
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        {errorMessage && <p className="error">{errorMessage}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;