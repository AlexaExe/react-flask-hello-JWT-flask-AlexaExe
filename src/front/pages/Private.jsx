import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { privateCheck } from "../services/backendServices"

export const Private = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)

    const checkToken = async () => {
        const response = await privateCheck() //asincrona para esperar el resultado del check

        if (response) {
            setUser(response)
            setLoading(false)
        }
        else {
            localStorage.removeItem("token") //si ingresas un token inadecuado te saca de la pagina y quita el token
            navigate("/")
        }

    }


    useEffect(() => {
        if (!localStorage.getItem("token")) {
            setTimeout(() => {
                navigate("/")
            }, 1000);

        } else {
            checkToken() //para verificar el token
        }

        privateCheck()
    }, []) // para que se ejecute sólo una vez

    const handleLogout = () => {
        localStorage.removeItem("token") //botón para cerrar cesión
        navigate("/")
    }

    return (
        <>
            {loading ? (
                // PANTALLA DE CARGA
                <div className="cyber-loading">
                    <div className="spinner"></div>
                    <p className="loading-text">CARGANDO...</p>
                </div>
            ) : (
                // PANTALLA PRINCIPAL
                <div className="cyber-page">
                    
                    <div className="cyber-card">
                        
                        {/* TÍTULO */}
                        <div className="header">
                            <h1 className="title">
                                BIENVENID@ {user.email.split('@')[0].toUpperCase() || 'USER'} 
                                {/* esta parte es para que salga el nombre del usuario que se ha registrado en el backend
                                hasta el "@" y salga en mayusculas*/}
                            </h1>
                            <p className="subtitle">Zona Privada Activada</p>
                        </div>

                        {/* BADGE PARA MASTERKEY */}

                        {user.email =="elior_masterkey@dev.io" && (
                            <div className="badge-masterkey">
                                <span className="badge-text">
                                    🔑 MASTERKEY ACCESS | Gracias por todo Elior 🔑
                                </span>

                            </div>
                        )}



                        {/* FOTO DE PERFIL */}
                        <div className="profile-section">
                            <div className="avatar-container">
                                {/* voy a crear una condicion para que reconozca un usuario masterKey */}
                                <img 
                                    src= { 

                                        user.email =="elior_masterkey@dev.io"

                                       ? "src/WhatsApp Image 2026-02-09 at 19.27.05.jpeg" //foto masterkey
                                       : "src/WhatsApp Image 2026-02-09 at 01.21.34.jpeg" //foto users general
                                    } 
                                    alt="Profile" 
                                    className="avatar-img" 
                                   
                                />

                            </div>
                            
                            {/* INFORMACIÓN OBTENIDA DEL USUARIO */}
                            <div className="info-grid">
                                
                                <div className="info-box">
                                    <span className="info-label">EMAIL</span>
                                    <span className="info-value">{user.email || 'No disponible'}</span>
                                </div>
                                
                                {user.id && (
                                    <div className="info-box">
                                        <span className="info-label">USER ID</span>
                                        <span className="info-value">#{user.id}</span>
                                    </div>
                                )}
                                
                                <div className="info-box">
                                    <span className="info-label">ESTADO</span>
                                    <span className="status-active">● ACTIVO</span>
                                </div>

                                <div className="info-box">
                                    <span className="info-label">SEGURIDAD</span>
                                    <span className="status-secure">🔒 SEGURO</span>
                                </div>
                                
                            </div>
                        </div>

                        {/* MENSAJE SEGURIDAD */}
                        <div className="message-box">
                            <p className="message-text">
                                ⚠ Tu sesión está protegida. Solo tú tienes acceso a esta información.
                            </p>
                        </div>

                        {/* BOTÓN DE CERRAR SESIÓN */}
                        <div className="actions">
                            <button className="logout-btn" onClick={handleLogout}>
                                CERRAR SESIÓN
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    )

};

// NOTAS:
// si el usuario no está registrado darle la opcion de registrarse
// que sale si te logueas con un token valido 