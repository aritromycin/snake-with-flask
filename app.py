from flask import Flask, jsonify, request, render_template

app = Flask(__name__,template_folder=".")

@app.route("/")
def login_page():
    return render_template("index.html")

@app.route("/username",methods=["POST"])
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

@app.route("/verify",methods=["POST"])
def password_verify():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    with open("text_files/user_data.txt","r+") as f:
        for line in f:
            L = line.split(",")
            if username == L[0]:
                if password == L[1].strip():
                    data_return = {"status":"login_successful"}
                else:
                    data_return = {"status":"incorrect_password"}
                return jsonify(data_return)
    data_return = {"status":"new_account"}
    with open("text_files/user_data.txt","a") as f:
        f.write(username+","+password+"\n")
    return jsonify(data_return)
        
                

if __name__ == "__main__":
    app.run(host="0.0.0.0",port=8000,debug=True)

