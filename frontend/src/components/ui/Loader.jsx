// src/components/leaderboard/Leader.jsx
import React, { useEffect, useState } from "react";
import api from "../../app/axiosConfig"; // axios instance with baseURL
import Loader from "../ui/Loader"; // loader component
import "../../styles/Leader.css"; // styling

const Leader = ({ type }) => {
  const [data, setData] = useState([]); // leaderboard data
  const [loading, setLoading] = useState(true); // loading state
  const [error, setError] = useState(""); // optional error state

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true); // start loading
        setError(""); // reset previous errors

        const response = await api.get(`/leaderboard?type=${type}`);
        if (response.data && Array.isArray(response.data)) {
          setData(response.data);
        } else {
          setData([]);
          setError("No valid data received from server");
        }
      } catch (err) {
        console.error("Error fetching leaderboard:", err);
        setError("Failed to fetch leaderboard");
      } finally {
        setLoading(false); // stop loading
      }
    };

    if (type) {
      fetchData();
    } else {
      setError("Invalid leaderboard type");
      setLoading(false);
    }
  }, [type]);

  if (loading) return <Loader />; // show loader while fetching

  if (error) return <p className="leader-error">{error}</p>;

  if (!data.length)
    return <p className="leader-no-data">No data available</p>;

  return (
    <div className="leader-container">
      <h2 className="leader-title">
        Top {type === "doctor" ? "Doctors" : "Patients"}
      </h2>
      <ul className="leader-list">
        {data.map((item, index) => (
          <li
            key={item.id || index} // fallback key
            className={`leader-item ${index % 2 === 0 ? "even" : "odd"}`}
          >
            <div className="leader-info">
              <strong>
                {index + 1}. {item.name || "N/A"}
              </strong>
              <p className="leader-email">{item.email || "No email"}</p>
            </div>
            <div className="leader-score">
              {item.score ?? item.totalAppointments ?? item.totalFees ?? 0}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leader;