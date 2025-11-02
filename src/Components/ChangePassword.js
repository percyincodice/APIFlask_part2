import React, { useState } from 'react';
import api from '../Util/api';
import Swal from 'sweetalert2';


function ChangePassword() {
    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [newConfirmPassword, setNewConfirmPassword] = useState('')


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put('/user/update-password', 
                {
                    "password_new": newPassword,
                    "password_old": currentPassword
                }
            )
            Swal.fire({
                icon: "success",
                title: "Clave actualizada",
                text: "Tu clave cambio exitosamente."
            })
            setCurrentPassword('')
            setNewPassword('')
            setNewConfirmPassword('')
            
        } catch (error) {
            console.error("Hubo un error", error)
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Ocurrio un error la actualizar la contraseña"
            })
        }
    }

    return (  
        <div className="container mt-5" style={{ maxWidth: '450px' }}>
            <div className="card shadow-sm">
                <div className="card-body">
                    <h4 className="card-title text-center mb-4">Cambiar Clave 🔐</h4>
                    <form onSubmit={handleSubmit} >
                        <div className="mb-3">
                            <label htmlFor="currentPassword" className="form-label">
                                Clave actual
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="currentPassword"
                                placeholder="Ingresa tu clave actual"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="newPassword" className="form-label">
                                Nueva clave
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="newPassword"
                                placeholder="Ingresa una nueva clave"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="confirmPassword" className="form-label">
                                Confirmación nueva clave
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="confirmPassword"
                                placeholder="Repite la nueva clave"
                                value={newConfirmPassword}
                                onChange={(e) => setNewConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-dark w-100">
                            Guardar cambios
                        </button>
                    </form>
                </div>
        </div>
        </div>)
}

export default ChangePassword;