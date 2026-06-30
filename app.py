# IMPORT PYTHON LIBRARIES
from flask import *
from flask_sqlalchemy import *


# INITIALIZE FLASK APP
app = Flask(__name__, template_folder = "templates")
app.config["SQLALCHEMY_DATABASE_URI"] = "mysql+pymysql://root:Erika%402004@localhost/agritech"
app.config["SQLALCHEMY_TRACK_MODIFICATION"] = False


# CONNECTING TO DATABASE
db = SQLAlchemy(app)
class AgriTech(db.Model):
    __tablename__ = "inquiries"
    id = db.Column(db.Integer, primary_key = True, autoincrement = True)
    full_name = db.Column(db.String(256), nullable = False)
    email = db.Column(db.String(100), nullable = False)
    message = db.Column(db.Text, nullable = False)

with app.app_context():
    db.create_all()


# RENDER HOME PAGE
@app.route("/")
def index():
    return render_template("index.html")


# RENDER SERVICES PAGE
@app.route("/services")
def services():
    return render_template("services.html")


# RENDER ABOUT US PAGE
@app.route("/about")
def aboutUs():
    return render_template("aboutUs.html")


# RENDER CONTACTS PAGE
@app.route("/contacts")
def contacts():
    return render_template("contacts.html")


# @app.route("/contacting", methods = ["POST", "GET", "DELETE"])
# def userMessaging():
#     if request.method == "GET":
#         return jsonify({
#             "message" : "Network error occured"
#         })
    
#     if request.method == "POST":
#         data = request.get_json()
#         if not data:
#             return jsonify({
#                 "message" : "Missing required field"
#             })
        
#         user_name = data.get("userName")
#         user_email = data.get("userEmail")
#         user_message = data.get("userMessage")

#         newMessage = AgriTech(
#             full_name = user_name,
#             email = user_email,
#             message = user_message
#         )

#         db.session.add(newMessage)
#         db.session.commit()

#         return jsonify({
#             "message" : "Message sent successfully"
#         })
    
#     return jsonify({
#         "message" : "Network error, please try again later"
#     })


# RENDER ERROR PAGE
@app.route("/errorPage")
def errorPage():
    return render_template("error.html")


# RUN FLASK SERVER
if __name__ == "__main__":
    app.run(debug = True)