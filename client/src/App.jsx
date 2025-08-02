import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import { useEffect } from 'react';
import axios from './api/axios';
import useAuth from './hooks/useAuth';


const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      { path: '/', element: <Home /> }
    ]
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  }
])

function App() {
  const { auth, setAuth } = useAuth();
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.post("/auth/refresh", {}, {
          withCredentials: true,
        });
        setAuth(prev => {
            console.log(JSON.stringify(prev));
            console.log(response.data.accessToken);
            return { ...prev, accessToken: response.data.accessToken }
        });
        console.log(auth)
      } catch (err) {
        console.log(err)
      }
    };

    checkAuth();
  }, []);


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
