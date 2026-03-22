from flask import Flask, jsonify, request, render_template

app = Flask(__name__,template_folder=".")

@app.route("/")
def login_page():
    return render_template("index.html")

@app.route("/username")
def check_username():
    data = request.get_json()
    username = data.get("username")
    with open("text_files/user_data.txt","r+") as f:
        for line in f:
            L = line.split(",")
            if username == L[0]:
                data_return = {"status":"existing"}
                return jsonify(data_return)
    data_return = {"status":"new"}
    return jsonify(data_return)

