import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { privateCheck } from "../services/backendServices"

export const Private = () => {
    const navigate = useNavigate()


    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)

    const checkToken = async () => {
        const response = await privateCheck() //asincrona para esperar el resultado del check
        console.log(response);
        if (response) {
            setUser(response)
            setLoading(false)
        }
        else {
            localStorage.removeItem("token") //si ingresas un token inadecuado te saca de la pagina y quita el token
            navigate("/")
        }

    }

    console.log(user); //para setear el user



    useEffect(() => {
        if (!localStorage.getItem("token")) {
            setTimeout(() => {

                navigate("/")
            }, 1000);

        } else {
            checkToken() //para verificar el token
        }
        privateCheck()
    })
   

return (

    <>
        {loading ? (
            <div className="spinner-border" role="status">
                <span className="visually-hidden">
                    Loading...
                </span>

            </div>
        ) : (
            <h1>Hola</h1>
        )}

    </>

)

};


// si el usuario no está registrado darle la opcion de registrarse
// que sale si te logueas con un token valido 