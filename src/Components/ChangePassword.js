import React, { useState } from 'react';
import api from '../Utils/api';
import Swal from 'sweetalert2';

function ChangePassword() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            Swal.fire({
                icon: 'warning',
                title: 'Claves no coinciden',
                text: 'La nueva clave y su confirmación deben ser iguales.',
                confirmButtonColor: '#212529',
            });
            return;
        }

        try {
            await api.put(
                '/user/update-password',
                {
                    password_old: currentPassword,
                    password_new: newPassword,
                }
            );

            Swal.fire({
                icon: 'success',
                title: 'Clave actualizada',
                text: 'Tu clave se cambió correctamente.',
                confirmButtonColor: '#212529',
            });
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (error) {
            console.error('Error al cambiar la clave:', error);
            const msg =
                error.response?.data?.message || 'Ocurrió un error al intentar cambiar la clave.';
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: msg,
                confirmButtonColor: '#d33',
            });
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: '450px' }}>
            <div className="card shadow-sm">
                <div className="card-body">
                    <h4 className="card-title text-center mb-4">Cambiar Clave 🔐</h4>

                    <form onSubmit={handleSubmit}>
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
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-dark w-100">
                            Guardar cambios
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ChangePassword;
