import { useLocation, useNavigate } from "react-router";
import { logout } from "../api/auth";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useEffect, useState } from "react";

const Home = () => {
    
    const [msg, setMsg] = useState("");
    const axiosPrivate = useAxiosPrivate();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        let isMounted = true;
        const controller = new AbortController();

        const getUsers = async () => {
            try {
                const response = await axiosPrivate.get('/user/home', {
                    signal: controller.signal
                });
                console.log(response.data);
                isMounted && setMsg(response.data.msg);
            } catch (err) {
                console.error(err);
                navigate('/login', { state: { from: location }, replace: true });
            }
        }

        getUsers();

        return () => {
            isMounted = false;
            controller.abort();
        }
    }, [])

    const handleLogoutBtn = async () => {
        const response = await logout();
        console.log(JSON.stringify(response?.data));
        navigate("/login")
    }

    return (
        <div>
            <h1>{msg}</h1>
            <button onClick={handleLogoutBtn}>logout</button>
        </div>
    );
}

export default Home;
