#snake-with-flask

##Installation and Running
1. Clone the repo
2. Install dependencies by running "pip install -r dependencies.txt"
3. Run the server by running "python3 app.py"
4. Open "localhost:8000" on your browser

##How to play
-Use WASD or arrow keys to move
-Collect fruits or milkshake to grow
-Avoid walls and body
##Powerups
|Power|Effect|
|---|---|
|Fruits|Grow by 1|
|Milkshake|Grow by 2|
|Chocolate|Speed up for 10s|
|Shawarma|Phase through walls for 10s and be immune to messfood|
|Messfood|Shrink by 1|
##format of history.txt
-format is Time,SessionID,Username,Score,Cause,Duration,TimeImmune,speduptime
-**SessionID**:Needed to find current user sessions high score, user session is defined as current webpage state until it is refreshed
-**TimeImmune**,**Speduptime**:Added for extra analytics
