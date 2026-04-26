<<<<<<< HEAD
from flask import Flask, jsonify, request, render_template, send_from_directory
=======
from flask import Flask, jsonify, request, render_template
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731

app = Flask(__name__,template_folder=".")

@app.route("/")
def login_page():
<<<<<<< HEAD
    return send_from_directory(".","index.html")
=======
    return render_template("index.html")
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731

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
        
@app.route("/sessionID",methods=["POST"])
def find_sessionID():
    with open("history.txt","r") as f:
        lines=f.readlines()
        if len(lines)>1:
            L=lines[-1].strip().split(",")
        else:
            L="S1"
        sessionid={"sessionID":L[1][1:]}
        return jsonify(sessionid)

@app.route("/score",methods=["POST"])
def score():
    data=request.get_json()
    duration=data.get("duration")
    with open("history.txt","a") as f:
        f.write(f"{data.get("timestamp")},{data.get("sessionID")},{data.get("username")},{data.get("score")},{data.get("causeofdeath")},{duration.get("survived")},{duration.get("immune")},{duration.get("spedup")}\n")
    return jsonify(data)

@app.route('/scoreboard',methods=["POST"])
def scoreboard():
    with open("history.txt","r") as f:
        maxscore=0
        lines=f.readlines()
        firstline=lines[0].strip().split(',')
        lastline=lines[-1].strip().split(',')
        sessionID=lastline[1]
        for line in lines:
            L=line.strip().split(',')
            if L[1]==sessionID:
                maxscore=max(maxscore,int(L[3]))
        data_return={}
        for i in range(len(firstline)):
            data_return[firstline[i]]=lastline[i]
        data_return["maxscore"]=f"{maxscore}"
        return jsonify(data_return)
        


if __name__ == "__main__":
    app.run(host="0.0.0.0",port=8000,debug=True)

