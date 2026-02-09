import React, { useEffect, useReducer, useState } from "react"
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { login } from "../services/backendServices.js";
import { useNavigate } from "react-router-dom";


export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	const navigate = useNavigate(); //pasarle esta función al login y al backend services

	const [user, setUser] = useState({

		email: "",
		password: ""
	}
	)

	const handleChange = (e) => {
		setUser({
			...user,
			[e.target.name]: e.target.value
		})
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (!user.email || !user.password) {
			alert("All fields are required")
			return
		}

		login(user, navigate);
	}

	console.log(user); // mirar si esto hace falta o lo borro 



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
		<div className="cyber-home">
			<div className="cyber-login-card">

				<h1 className="login-title">Bienvenido 🐰✨ </h1>
				<h2 className="login-title">¡Qué bueno verte devuelta!</h2>

				<form onSubmit={handleSubmit} >
					<div className="input-group">

						<input type="text"
							name="email"
							placeholder="Enter your email"
							className="cyber-input"
							value={user.email}
							onChange={handleChange} />

					</div>

					<div className="input-group">

					
						<input type="password"
							name="password"
							placeholder="Enter your password"
							className="cyber-input"
							value={user.password}
							onChange={handleChange} />

					</div>
					<button type="submit" className="cyber-btn-login"> LOGIN </button>

					<p className="register-text">
						¿No tienes una cuenta?
						<button
						type="button"
							className="cyber-btn-register"
							onClick={() => navigate("/register")}>
							{/* mirar si esto queda bien */}
							Crear una aquí
						</button>

					</p>

				</form>
			</div>
		</div>
	);
}; 