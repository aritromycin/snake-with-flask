# snake-with-flask

## Installation and Running
1. Clone the repo
2. Install dependencies by running ```pip install -r dependencies.txt```
3. Run the server by running ```python3 app.py```
4. Open ```localhost:8000``` on your browser

## How to play
- Use WASD or arrow keys to move
- Collect fruits or milkshake to grow
- Avoid walls and body

## Powerups
| Power     | Effect                                      |
|-----------|---------------------------------------------|
| Fruits    | Grow by 1                                   |
| Milkshake | Grow by 2                                   |
| Chocolate | Speed up for 10s                            |
| Shawarma  | Phase through walls for 10s and be immune to messfood |
| Messfood  | Shrink by 1                                 |

## format of history.txt
Each game session is scored in `history.txt` using the following format
```
Time,SessionID,Username,Score,Cause,Duration,TimeImmune,speduptime
```
- **Time** – Timestamp of the game session  
- **SessionID** – Unique ID for a browser session  
  - Used to track a user's high score within a single session  
  - A session lasts until the webpage is refreshed  

- **Username** – Player username  
- **Score** – Final score achieved  
- **Cause** – Reason the game ended (ex-wall collision, self-collision)  
- **Duration** – Total time played  

- **TimeImmune** – Total time under shawarma effect (phasing through walls and messfood immunity)  
- **SpeedUpTime** – Total time under chocolate effect ( sped up)
