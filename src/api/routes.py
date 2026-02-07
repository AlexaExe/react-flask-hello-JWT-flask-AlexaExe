"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint#
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from sqlalchemy import select

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200


@api.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "email and password are required"}), 400
    #db.session.execute(select(Model).where(Model.id == id)).scalar_one()
    existing_user = db.session.execute(select(User).where(
        User.email == email)).scalar_one_or_none()

    if existing_user:
        return jsonify({"error": "user with this email alredy exists"}), 400
    new_user = User(email= email)
    new_user.set_password(password)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "User created successfully"}), 201

@api.route('/login', methods = ['POST'])
def login(): 
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400
     #db.session.execute(select(Model).where(Model.id == id)).scalar_one()
    user = db.session.execute(select(User).where(
        User.email == email)).scalar_one_or_none()
    
    if user is None:
        return jsonify({"error": "invalid email or password"}), 401
    if user.check_password(password):
        access_token = create_access_token(identity=str (user.id)) #no recuerdo por qué aqui es str
        return jsonify({"msg": "login successfully", "token": access_token}), 200
    else: 
        return jsonify({"error": "Invalid email or password"}), 401


@api.route("/profile", methods=["GET"])
@jwt_required()
def get_profile():
    user_id = get_jwt_identity()
    user = db.session.get(User, int(user_id))

    if not user: 
        return jsonify({"error": "User not found"}), 400
    
    return jsonify(user.serialize()), 200


# PASOS PARA PROBAR EN POSTMAN
# MÉTODO POST, CON EL "USER" PRUEBA Y :
# https://legendary-eureka-pj64vq6j7v6gcrw99-3001.app.github.dev/api/login vamos a crear el user

# METODO GET, PARA OBTENER EL TOKEN:
# MANDAMOS LA URL A PROFILE, Y METEMOS EL TOKEN GENERADO EN EL "POST"
# https://legendary-eureka-pj64vq6j7v6gcrw99-3001.app.github.dev/api/profile
# TOKEN A 6/02/26: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTc3MDQxNzM0OSwianRpIjoiODI1OTllMDQtNDY5Ni00Nzc5LTg3OWYtMzk4ZDg0YzliMDE2IiwidHlwZSI6ImFjY2VzcyIsInN1YiI6IjIiLCJuYmYiOjE3NzA0MTczNDksImNzcmYiOiJmYTU2ODVkZi05Mzg2LTRiZTQtYWFlYi0yN2M1MjA3YmY4MDMiLCJleHAiOjE3NzA0MTgyNDl9.SqSpHI70L7ba1nfUFP7iS2kAbMk4IOiiNwqhacGTteM
