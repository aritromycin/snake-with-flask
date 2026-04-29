from flask import Flask, jsonify, request,send_from_directory

app = Flask(__name__,template_folder=".")

@app.route("/")
def login_page():
    return send_from_directory(".","index.html")

@app.route("/username",methods=["POST"])
def check_username():
    data = request.get_json()
    username = data.get("username")
    with open("./text_files/user_data.txt","r+") as f:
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
    with open("./text_files/user_data.txt","r+") as f:
        for line in f:
            L = line.split(",")
            if username == L[0]:
                if password == L[1].strip():
                    data_return = {"status":"login_successful"}
                else:
                    data_return = {"status":"incorrect_password"}
                return jsonify(data_return)
    data_return = {"status":"new_account"}
    with open("./text_files/user_data.txt","a") as f:
        f.write(username+","+password+"\n")
    return jsonify(data_return)
        
@app.route("/sessionID",methods=["POST"])
def find_sessionID():
    with open("./text_files/history.txt","r") as f:
        lines=f.readlines()
        if len(lines)>1:
            L=lines[-1].strip().split(",")
            sessionid={"sessionID":L[1][1:]}
        else:
            sessionid={"sessionID":"0"}
        return jsonify(sessionid)

@app.route("/save_score",methods=["POST"])
def score():
    data=request.get_json()
    duration=data.get("duration")
    with open("./text_files/history.txt","a") as f:
        f.write(f"{data.get('timestamp')},{data.get('sessionID')},{data.get('username')},{data.get('score')},{data.get('causeofdeath')},{duration.get('survived')},{duration.get('immune')},{duration.get('spedup')}\n")
    return jsonify(data)


if __name__ == "__main__":
    app.run(host="0.0.0.0",port=8000,debug=True)