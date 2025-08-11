import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import axios from "axios";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    console.log(token, "line 18");
    if (token) {
      await axios
        .post(
          "",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )
        .then((res) => {
          if (res.status === 200) {
            localStorage.removeItem("token");
            navigate("/register");
          }
        });
    }
    navigate("/login");
  };

  return (
    <div className="form-container">
      <h2>Welcome to Home Page!</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home;
