from flask import Flask, render_template, request, make_response, redirect,url_for

app = Flask(__name__,template_folder="templates")

@app.route("/")
def index():
    myname = "Aritro"
    myvalue = 30
    mylist = [1,2,3,4]
    return render_template("index.html",myvalue=myvalue,myname=myname,mylist=mylist)

@app.route("/hello",methods=["GET","POST"])
def hello():
    response = make_response("Hello World!")
    response.status_code = 202
    if request.method == "GET":
        return response
    elif request.method == "POST":
        return response
    
@app.route("/other")
def other():
    testtext = "Testing!"
    return render_template("other.html",test=testtext)

@app.route("/redirect")
def redirect_endpoint():
    return redirect(url_for("other"))

@app.template_filter("reverse_string")
def reverse_string(s):
    return s[::-1]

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


