import { useState } from "react";
import axios from "axios";

function App() {
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    role: "member",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const signup = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        signupData
      );

      alert("Signup Successful");
      console.log(res.data);
    } catch (err) {
      console.log(err);
      alert("Signup Failed");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        loginData
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
      console.log(res.data);
    } catch (err) {
      console.log(err);
      alert("Login Failed");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Team Task Manager</h1>

      <div style={{ marginBottom: "40px" }}>
        <h2>Signup</h2>

        <input
          placeholder="Name"
          onChange={(e) =>
            setSignupData({ ...signupData, name: e.target.value })
          }
        />
        <br />
        <br />

        <input
          placeholder="Email"
          onChange={(e) =>
            setSignupData({ ...signupData, email: e.target.value })
          }
        />
        <br />
        <br />

        <input
          placeholder="Password"
          type="password"
          onChange={(e) =>
            setSignupData({ ...signupData, password: e.target.value })
          }
        />
        <br />
        <br />

        <select
          onChange={(e) =>
            setSignupData({ ...signupData, role: e.target.value })
          }
        >
          <option value="member">Member</option>
          <option value="admin">Admin</option>
        </select>

        <br />
        <br />

        <button onClick={signup}>Signup</button>
      </div>

      <div>
        <h2>Login</h2>

        <input
          placeholder="Email"
          onChange={(e) =>
            setLoginData({ ...loginData, email: e.target.value })
          }
        />
        <br />
        <br />

        <input
          placeholder="Password"
          type="password"
          onChange={(e) =>
            setLoginData({ ...loginData, password: e.target.value })
          }
        />
        <br />
        <br />

        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}

export default App;