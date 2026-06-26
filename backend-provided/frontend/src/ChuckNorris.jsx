import { useEffect, useState } from "react";

function ChuckNorris({ token, onLogout }) {
  const [fact, setFact] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const getFact = async () => {
      try {
        setLoading(true);

        const response = await fetch("http://localhost:3333/fact", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setFact(data.fact);
          setErrorMessage("");
        } else {
          setErrorMessage(data.message || "Could not fetch fact.");
        }
      } catch  {
        setErrorMessage("Could not connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    getFact();
  }, [token]);

  return (
    <div className="card">
      <h2>Chuck Norris Fact</h2>

      {loading && <div className="spinner"></div>}

      {!loading && errorMessage && <p className="error">{errorMessage}</p>}

      {!loading && fact && <p className="fact">{fact}</p>}

      <button onClick={onLogout} className="logout-button">
        Logout
      </button>
    </div>
  );
}

export default ChuckNorris;