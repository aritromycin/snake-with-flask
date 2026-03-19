from flask import Flask
from flask import request

app = Flask(__name__)

@app.route("/")
def index():
    return("Hey girl!")

@app.route("/hello")
def hello():
    return("<h2>Hello world!</h2>")

@app.route("/greet/<name>")
def greet(name):
    return(f"Hello, {name}!")

@app.route("/add/<int:num1>/<int:num2>")
def add(num1,num2):
    return(str(num1+num2))

@app.route("/handle_url_params")
def handle_params():
    d = request.args
    if "name" in d.keys() and "greeting" in d.keys():
        greeting=d["greeting"]
        name=d["name"]
        return(f"{greeting},{name}")
    else:
        return("Some parameters are missing!")

if __name__ == "__main__":
    app.run(host="0.0.0.0",port=8000,debug=True)


