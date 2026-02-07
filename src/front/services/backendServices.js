export const login = async (User) => {
    const response = await fetch (`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
        method: "POST",
        body: JSON.stringify(User),
        headers:{
            "Content-Type": "application/json"
        }
    })

    const data = await response.json()
    if(!response.ok){
        alert(data.error)
    }


}