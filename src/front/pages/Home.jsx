import React, { useEffect } from "react"
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	const loadMessage = async () => {
		try {
			const backendUrl = import.meta.env.VITE_BACKEND_URL

			if (!backendUrl) throw new Error("VITE_BACKEND_URL is not defined in .env file")

			const response = await fetch(backendUrl + "/api/hello")
			const data = await response.json()

			if (response.ok) dispatch({ type: "set_hello", payload: data.message })

			return data

		} catch (error) {
			if (error.message) throw new Error(
				`Could not fetch the message from the backend.
				Please check if the backend is running and the backend port is public.`
			);
		}

	}

	useEffect(() => {
		loadMessage()
	}, [])

	return (
		<div className="container mt-5">
			<h1>Login </h1>
			<form>
				<div className="mb-3">
					<label htmlFor="email" className="form-label"> </label>
					<input type="text" name= "email" placeholder="Enter your email" className="form-control"/>
				</div>

				<div className="mb-3">
					<label for="floatingPassword" htmlFor="password" className="form-label"> </label>
					<input type="text" name= "password" id="floatingPassword" placeholder="Enter your password" className="form-control"/>
				</div>
				<button type= "submit" className="btn btn-success w-80">Login</button>

			</form>
		</div>
	);
}; 