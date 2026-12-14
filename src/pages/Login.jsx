import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("student@example.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = login(email, password);

    if (result.success) {
      const destination = location.state?.from || "/cart";
      navigate(destination, { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <main className="form-page">
      <form className="panel login-form" onSubmit={handleSubmit}>
        <h1>Student Login</h1>
        <p>Login to continue to your shopping cart.</p>

        {error && <div className="error-message">{error}</div>}

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button className="primary-button" type="submit">
          Login
        </button>

        <p className="hint">
          Demo: student@example.com / 123456
        </p>

        <Link to="/">Back to Products</Link>
      </form>
    </main>
  );
}

export default Login;
