// Import necessary components from react-router-dom and other parts of the application.
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";  // Custom hook for accessing the global state.
import { useNavigate } from "react-router-dom"
import { useState } from "react";
import { register } from "../services/backendServices";


export const Register = () => {
  // Access the global state and dispatch function using the useGlobalReducer hook.
  const { store, dispatch } = useGlobalReducer()
  const navigate = useNavigate();

  const [newUser, setNewUser] = useState({
    email: "",
    password: "",
    confirmPassword: "", //esto como las webs normales que validan dobles webs...
    
  });

  const handleChange = (e) =>{
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault()  //esto evita que se recargue la pagina y, mis datos puedan enviarse al backend y 
    //que tampoco se muestren en la URL
    //para validaciones
      if (!newUser.email || !newUser.password || !newUser.confirmPassword) {
          alert("All fields are required")
          return;
        }
      
      if (newUser.password !== newUser.confirmPassword){
          alert("The passwords do not match");
          return;
        }
    
      //llamo a mi función en el BACKEND
      register({
        email: newUser.email,
        password: newUser.password
      }, navigate);
    };

  return (
    <div className="cyber-register-page">
      <div className="cyber-register-card">
        
        <h1 className="register-title">CREAR CUENTA 🚀</h1>
        
        <form onSubmit={handleSubmit}>
          

          {/* EMAIL */}
          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="cyber-input"
              value={newUser.email}
              onChange={handleChange}
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              className="cyber-input"
              value={newUser.password}
              onChange={handleChange}
            />
          </div>

          {/* CONFIRMAR PASSWORD (ESTO SOLO OCURRE EN EL FRONTEND) */}
          <div className="input-group">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirmar Contraseña"
              className="cyber-input"
              value={newUser.confirmPassword}
              onChange={handleChange}
            />
          </div>

          {/* BOTÓN REGISTRARSE */}
          <button type="submit" className="cyber-btn-register-submit">
            REGISTRARSE
          </button>

          {/* VOLVER AL LOGIN */}
          <p className="back-login-text">
            ¿Ya tienes cuenta?
            <button
              type="button"
              className="cyber-btn-back"
              onClick={() => navigate("/")}>
              Volver al Login
            </button>
          </p>
        </form>
        
      </div>
    </div>
  );
};
