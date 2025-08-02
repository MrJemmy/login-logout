import { useState } from "react";
import { useNavigate } from "react-router";
import { register } from "../api/auth";
import { HttpStatusCode } from "axios";

const Register = () => {

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await register(username, email, password);
            console.log(JSON.stringify(response?.data));
            if(response.status === HttpStatusCode.Created){
                navigate("/login");
            }else{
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
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                placeholder='Enter Username'
            />

            <input
                type="text"
                autoComplete="off"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                placeholder='Enter Email'
            />

            <input
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                placeholder='Enter Password'
            />
            <button>Login</button>
        </form>
    );
}

export default Register;
