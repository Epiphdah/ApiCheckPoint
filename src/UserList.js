import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

const UserList = () => {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Erreur lors du chargement des utilisateurs");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="status">⏳ Chargement...</h2>;
  }

  if (error) {
    return <h2 className="status error">{error}</h2>;
  }

  return (
    <div className="container">
      <h1 className="title">👥 Liste des utilisateurs</h1>

      <div className="grid">
        {listOfUsers.map((user, index) => (
		  <div
			key={user.id}
			className={`card ${index % 2 === 0 ? "orange" : "blue"}`}
		  >
			<h2>{user.name}</h2>
			<p>📧 {user.email}</p>
			<p>🏢 {user.company.name}</p>
		  </div>
		))}
      </div>
    </div>
  );
};

export default UserList;