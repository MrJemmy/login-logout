import { useRef, useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { Link, useNavigate, useLocation } from 'react-router';

import { login } from '../api/auth';
import { HttpStatusCode } from 'axios';

function Login() {

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const { setAuth } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("login")
      const response = await login(identifier, password);
      console.log(JSON.stringify(response?.data));
      if (response.status === HttpStatusCode.Ok) {
        const accessToken = response?.data?.accessToken;
        const username = response?.data?.username;
        setAuth({ username, accessToken });
        navigate(from, { replace: true });
      } else {
        console.log(JSON.stringify(register.data.msg))
      }
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <form onSubmit={handleFormSubmit}>
      <input
        type="text"
        autoComplete="off"
        onChange={(e) => setIdentifier(e.target.value)}
        value={identifier}
        placeholder='Enter Username or Email'
      />

      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        placeholder='Enter Password'
      />
      <button>Login</button>
    </form>
  )
}

export default Login
