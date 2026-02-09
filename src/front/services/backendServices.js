export const login = async (user, navigate) => {
    const response = await fetch (`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
        method: "POST",
        body: JSON.stringify(user),
        headers:{
            "Content-Type": "application/json"
        }
    })

    const data = await response.json() //para comprobar errores 
    if(!response.ok){
        alert(data.error)
    }

    localStorage.setItem("token", data.token)
// para comprobar si nos da el token entramos a network, para verificar donde se está guardando entramos a
// aplication en el inspeccionador, "local storage" que se esté guardando el link y token
    navigate("/private"); //mirar si lo cambio por profile

}

export const privateCheck = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/profile`,{
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })
    
    const data = await response.json()
    if(!response.ok){
        return false;
    }
    return data;
};

//aqui va el register 
export const register = async (newUser, navigate) => {
    const response = await fetch (`${import.meta.env.VITE_BACKEND_URL}/api/register`, {
        method: "POST",
        body: JSON.stringify(newUser),
        headers:{
            "Content-Type": "application/json"
        }
    })

    const data = await response.json() //para comprobar errores 
    if(!response.ok){
        alert(data.error)
    }

    localStorage.setItem("token", data.token)
// para comprobar si nos da el token entramos a network, para verificar donde se está guardando entramos a
// aplication en el inspeccionador, "local storage" que se esté guardando el link y token
    navigate("/"); //mirar si lo cambio por profile

}