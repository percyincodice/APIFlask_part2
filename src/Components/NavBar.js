import React from 'react';
import {useNavigate} from 'react-router-dom';

function NavBar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate('/login')
    }

    const handleChangePassword = () => {
      navigate('/change-password');
    };

    return (<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <span className="navbar-brand" style={{cursor: 'pointer'}} onClick={() => navigate('/person')}>Mi App</span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
          <div className="dropdown">
            <button
              className="btn btn-outline-light dropdown-toggle"
              type="button"
              id="userMenu"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Opciones
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
              <li>
                <button className="dropdown-item" onClick={handleChangePassword}>
                  Cambiar Clave
                </button>
              </li>
              <li>
                <button className="dropdown-item text-danger" onClick={handleLogout}>
                  Salir
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>)
}

export default NavBar;