import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function initials(name = "") {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => {
        setUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="loading">Loading user...</p>;
  }

  if (!user) {
    return <p className="loading">User not found.</p>;
  }

  const rows = [
    { label: "ID", value: user.id },
    { label: "Username", value: user.username },
    { label: "Email", value: user.email },
    { label: "Phone", value: user.phone },
    { label: "Website", value: user.website },
    { label: "Company", value: user.company?.name },
    { label: "Street", value: user.address?.street },
    { label: "Suite", value: user.address?.suite },
    { label: "City", value: user.address?.city },
    { label: "Zipcode", value: user.address?.zipcode },
  ];

  return (
    <div className="page">
      <Link to="/" className="back-link">← Back to all users</Link>

      <div className="details-card">
        <div className="details-header">
          <div className="avatar">{initials(user.name)}</div>
          <div>
            <h1>{user.name}</h1>
            <span>@{user.username}</span>
          </div>
        </div>

        <div className="details-grid">
          {rows.map((row) => (
            <div className="details-row" key={row.label}>
              <div className="label">{row.label}</div>
              <div className="value">{row.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserDetails;