import React, {useState} from 'react';
import Swal from 'sweetalert2';
import api from './Util/api'
import { useNavigate } from 'react-router-dom';
import RsaEncryptor from './Util/RsaEncryptor';


function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
    MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA5kMGFstY/6io4hBAhZ9S
    u7eXLYtoQAmODdASJpn7aT3V5R+wN22T/JrHWwgJCzoFBMFk0Cl1AP91OyHUpD6U
    aGPkJxoJEX0Cn2fEee3jICwGXKRcb+AO8XSaIk6+fn5+NNtJnUtaI1K8lUA18Lxw
    O87RjSd72x1g5AKnhQ5Tb08aNz6WLE/8L2x1m+AcKBitn/Rv0P8foD+g4BdccWSi
    8mFEJjuRXIaZ8FrpSlqFCBQ9ry+KoDIMff5WM5zsxvC/IbqCe5EWe63orBRRfCmP
    d6nM3c8B+tcvT8HYVXn2blCzWQr1GuevIJoeiCkMzNVoQCCEYmNqPUPhvqM5h8zM
    CQIDAQAB
    -----END PUBLIC KEY-----`;

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const rsa = new RsaEncryptor(PUBLIC_KEY);
            let data_user = {
                "username": username,
                "password": password
            };
            const datos_encryptados = rsa.encrypt(JSON.stringify(data_user));

            const res = await api.post("/auth/v2", {
                "data": datos_encryptados
            })

            console.log("res", res);

            localStorage.setItem("token", res.data.token);
            Swal.fire("Exito", "Inicio de sesion exitoso.", "success")
            navigate("/");
            
        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Usuario y/o contraseña incorrectos", "error")
        }
    }

    return (
        <div className='d-flex justify-content-center align-items-center vh-100 bg-light'>
            <div className='card p-4 shadow' style={{width: '22rem'}}>
                <h4 className='text-center mb-3'>Inicio sesion</h4>
                <form onSubmit={handleSubmit}>
                    <div className='mb-3'>
                        <label className='form-label'>Usuario</label>
                        <input type='text' className='form-control' required onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div className='mb-3'>
                        <label className='form-label'>Contraseña</label>
                        <input type='password' className='form-control' required onChange={(e) => setPassword(e.target.value)} />
                    </div>

                    <button type='submit' className='btn btn-primary w-100'>Iniciar sesion</button>
                </form>
            </div>

        </div>
    )
}

export default Login;