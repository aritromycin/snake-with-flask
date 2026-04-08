let c = document.getElementById("game-canvas");
let ctx = c.getContext("2d");
let sessionID
let restartbutton=document.getElementById("restart-game")
fetch(`${sessionID_url}`,{
    method:"POST"
})
.then(response => response.json())
.then(data => {
    sessionID='S'+(Number(data.sessionID)+1)
});


let snake_head_down = new Image();
snake_head_down.src = "static/snake-head-down.png";
let snake_head_left = new Image();
snake_head_left.src = "static/snake-head-left.png";
let snake_head_right = new Image();
snake_head_right.src = "static/snake-head-right.png";
let snake_head_up = new Image();
snake_head_up.src = "static/snake-head-up.png";
let snake_head_UL = new Image();
snake_head_UL.src = "static/snake-head-UL.png";
let snake_head_UR = new Image();
snake_head_UR.src = "static/snake-head-UR.png";
let snake_head_DL = new Image();
snake_head_DL.src = "static/snake-head-DL.png";
let snake_head_DR = new Image();
snake_head_DR.src = "static/snake-head-DR.png";
let snake_head_LU = new Image();
snake_head_LU.src = "static/snake-head-LU.png";
let snake_head_LD = new Image();
snake_head_LD.src = "static/snake-head-LD.png";
let snake_head_RU = new Image();
snake_head_RU.src = "static/snake-head-RU.png";
let snake_head_RD = new Image();
snake_head_RD.src = "static/snake-head-RD.png";
let corner_UL_RD = new Image();
corner_UL_RD.src = "static/corner-UL-RD.png";
let corner_UR_LD = new Image();
corner_UR_LD.src = "static/corner-UR-LD.png";
let corner_DL_RU = new Image();
corner_DL_RU.src = "static/corner-DL-RU.png";
let corner_DR_LU = new Image();
corner_DR_LU.src = "static/corner-DR-LU.png";
let body_hor = new Image();
body_hor.src = "static/body-hor.png";
let body_ver = new Image();
body_ver.src = "static/body-ver.png";
let tail_down = new Image();
tail_down.src = "static/tail-down.png";
let tail_left = new Image();
tail_left.src = "static/tail-left.png";
let tail_right = new Image();
tail_right.src = "static/tail-right.png";
let tail_up = new Image();
tail_up.src = "static/tail-up.png";
let apple = new Image();
apple.src = "static/apple.png";
let milkshake = new Image();
milkshake.src = "static/milkshake.png";
let shawarma = new Image();
shawarma.src = "static/shawarma.png";
let chocolate = new Image();
chocolate.src = "static/chocolate.png";
let messfood = new Image();
messfood.src = "static/messfood.png";




let defcoordlist=[[10,10],[10,11],[10,12]]
let coordlist=[...defcoordlist]
let defX=0,defY=-1,defchange="",deffps=80;
let X = defX;
let Y = defY;
let nextcoords = [[X,Y]];
let change = defchange;
let turnbuffer = [];

let down_loaded = false;
let left_loaded = false;
let right_loaded = false;
let up_loaded = false;
let UL_loaded = false;
let UR_loaded = false;
let DL_loaded = false;
let DR_loaded = false;
let LU_loaded = false;
let LD_loaded = false;
let RU_loaded = false;
let RD_loaded = false;
let corner_UL_RD_loaded = false;
let corner_UR_LD_loaded = false;
let corner_DL_RU_loaded = false;
let corner_DR_LU_loaded = false;
let hor_loaded = false;
let ver_loaded = false;
let tail_down_loaded = false;
let tail_left_loaded = false;
let tail_right_loaded = false;
let tail_up_loaded = false;
let apple_loaded = false;
let milkshake_loaded = false;
let shawarma_loaded = false;
let chocolate_loaded = false;
let messfood_loaded = false;





snake_head_down.onload = ()=>{
    down_loaded = true;
}
snake_head_left.onload = ()=>{
    left_loaded = true;
}
snake_head_right.onload = ()=>{
    right_loaded = true;
}
snake_head_up.onload = ()=>{
    up_loaded = true;
    first()
}
snake_head_UL.onload = ()=>{
    UL_loaded = true;
}
snake_head_UR.onload = ()=>{
    UR_loaded = true;
}
snake_head_DL.onload = ()=>{
    DL_loaded = true;
}
snake_head_DR.onload = ()=>{
    DR_loaded = true;
}
snake_head_LU.onload = ()=>{
    LU_loaded = true;
}
snake_head_LD.onload = ()=>{
    LD_loaded = true;
}
snake_head_RU.onload = ()=>{
    RU_loaded = true;
}
snake_head_RD.onload = ()=>{
    RD_loaded = true;
}
corner_UL_RD.onload = ()=>{
    corner_UL_RD_loaded = true;
}
corner_UR_LD.onload = ()=>{
    corner_UR_LD_loaded = true;
}
corner_DL_RU.onload = ()=>{
    corner_DL_RU_loaded = true;
}
corner_DR_LU.onload = ()=>{
    corner_DR_LU_loaded = true;
}
body_hor.onload = ()=>{
    hor_loaded = true;
}
body_ver.onload = ()=>{
    ver_loaded = true;
    first()
}
tail_down.onload = ()=>{
    tail_down_loaded = true;
}
tail_left.onload = ()=>{
    tail_left_loaded = true;
}
tail_right.onload = ()=>{
    tail_right_loaded = true;
}
tail_up.onload = ()=>{
    tail_up_loaded = true;
    first()
}
apple.onload = ()=>{
    apple_loaded = true;
}
shawarma.onload = ()=>{
    shawarma_loaded = true;
}
milkshake.onload = ()=>{
    milkshake_loaded = true;
}
chocolate.onload = ()=>{
    chocolate_loaded = true;
}
messfood.onload = ()=>{
    messfood_loaded = true;
}



function first(){
    started=false
    coordlist=[...defcoordlist]
    X=defX
    Y=defY
    change=defchange
    fpsInterval=deffps
    totaltime=0
    totaltimeimmune=0
    speduptime=0
    turnbuffer.splice(0,turnbuffer.length)
    powersRn.splice(0,powersRn.length)
    ctx.clearRect(0,0,c.width,c.height);
    for (let i=0; i <=600; i+=30) {
        ctx.beginPath()
        ctx.moveTo(0,i)
        ctx.lineTo(600,i)
        ctx.stroke();
    }
    for (let i=0; i <=600; i+=30) {
        ctx.beginPath()
        ctx.moveTo(i,0)
        ctx.lineTo(i,600)
        ctx.stroke();
    }
    for (i in coordlist) {
        if (i == 0) {
            ctx.drawImage(snake_head_up,30*coordlist[i][0],30*coordlist[i][1]);
        }
        else if(i<coordlist.length-1){
            ctx.drawImage(body_ver,30*coordlist[i][0],30*coordlist[i][1]);
        }
        else{
            ctx.drawImage(tail_up,30*coordlist[i][0],30*coordlist[i][1]);
        }        
    }
}

let scores={}
let timeimmunemax=20
let timeforchocmax=25
let timeforchoc=2*timeforchocmax
let timeimmune=2*timeimmunemax
let tailcoord
let poweruptime=200
let powerdowntime=100
let powersRn=[]
let totaltime=0
let totaltimeimmune=0
let speduptime=0
let timestamp
let username
let causeofdeath
let powerdownrn=0

let powerArray=["Apple","Milkshake","Chocolate","Shawarma","Messfood"]
let weights=[20,10,3,2,5]
let colorofpower={"Apple":apple,"Milkshake":milkshake,"Chocolate":chocolate,"Shawarma":shawarma,"Messfood":messfood}

function power(name,time_left){
    this.name=name;
    
    this.time_left=time_left;
    do{
        this.X=Math.floor(Math.random()*20)
        this.Y=Math.floor(Math.random()*20)
    }while(coordlist.some(seg => this.X==seg[0] && this.Y==seg[1]))
    this.x=(this.X)*30
    this.y=(this.Y)*30
    this.make=function(){
        ctx.drawImage(colorofpower[this.name],this.x,this.y)
    }
    this.remove=function(p){
        powersRn.splice(p,1)
    }
    this.apply=function(){
        if(this.name=="Apple"){
            coordlist.push([tailcoord[0],tailcoord[1]])
        }
        else if(this.name=="Milkshake"){
            coordlist.push([tailcoord[0],tailcoord[1]])
            coordlist.push([tailcoord[0]-X,tailcoord[1]-Y])
        }
        else if(this.name=="Chocolate"){
            if(timeforchoc>timeforchocmax){
                fpsInterval=deffps/1.5
            }
            timeforchoc=timeforchocmax
        }
        else if(this.name=="Shawarma"){
            timeimmune=timeimmunemax
        }
        else if(this.name=="Messfood"){
            if(coordlist.length>3 && timeimmune==50){
                coordlist.pop()
            }
            powerdownrn--
        }
    }
}
function powers() {
    a=powersRn.length
    for(i=0;i<2-a;i++){
        let total=weights.reduce((w1,w2)=>w1+w2,0)
        let r=Math.random()*(total-powerdownrn*5)
        let pn
        for(let i=0;i<weights.length;i++){
            if(r<weights[i]){
                pn=i
                break
            }
            else{
                r=r-weights[i]
            }
        }
        let name=powerArray[pn]
        let t
        if(name!="Messfood"){
            t=poweruptime
        }
        else{
            t=powerdowntime
            powerdownrn++
        }
        powersRn.push(new power(name,t))
    }
}
async function showscore() {
    document.getElementById("score").style.display='inline'
    document.getElementById("score").innerHTML="meh"+scores.score
    await fetch(`${score_url}`,{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(scores)
    });

    let response=await fetch(`${scoreboard_url}`,{method:'POST'});
    let data=await response.json();
}
function scorecalc() {
    scores.time=timestamp
    scores.sessionID=sessionID
    scores.username=username
    scores.score=coordlist.length
    scores.cause=causeofdeath
    scores.duration=totaltime
    scores.timeimmune=totaltimeimmune
    scores.speduptime=speduptime
    cancelAnimationFrame(alpha)
    console.log(scores)
    document.getElementById('restart-game').style.display=''
    showscore()
}
function animate() {
    
    alpha=window.requestAnimationFrame(animate);

    now = Date.now();
    elapsed = now - then;
    ctx.clearRect(0,0,c.width,c.height);
    for (let i=0; i <=600; i+=30) {
        ctx.beginPath()
        ctx.moveTo(0,i)
        ctx.lineTo(600,i)
        ctx.stroke();
    }
    for (let i=0; i <=600; i+=30) {
        ctx.beginPath()
        ctx.moveTo(i,0)
        ctx.lineTo(i,600)
        ctx.stroke();
    }
    for (i in coordlist) {
        i=Number(i)
        if (i == 0) {
            if (turnbuffer.length > 1 && turnbuffer[0] == "U" && turnbuffer[1] == "L") {
                ctx.drawImage(snake_head_UL,30*coordlist[i][0]-10,30*coordlist[i][1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "U" && turnbuffer[1] == "R") {
                ctx.drawImage(snake_head_UR,30*coordlist[i][0],30*coordlist[i][1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "D" && turnbuffer[1] == "L") {
                ctx.drawImage(snake_head_DL,30*coordlist[i][0]-10,30*coordlist[i][1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "D" && turnbuffer[1] == "R") {
                ctx.drawImage(snake_head_DR,30*coordlist[i][0],30*coordlist[i][1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "L" && turnbuffer[1] == "U") {
                ctx.drawImage(snake_head_LU,30*coordlist[i][0],30*coordlist[i][1]-10);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "L" && turnbuffer[1] == "D") {
                ctx.drawImage(snake_head_LD,30*coordlist[i][0],30*coordlist[i][1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "R" && turnbuffer[1] == "U") {
                ctx.drawImage(snake_head_RU,30*coordlist[i][0],30*coordlist[i][1]-10);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "R" && turnbuffer[1] == "D") {
                ctx.drawImage(snake_head_RD,30*coordlist[i][0],30*coordlist[i][1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "U" && turnbuffer[1] == "D") {
                turnbuffer.splice(1,1);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "D" && turnbuffer[1] == "U") {
                turnbuffer.splice(1,1);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "L" && turnbuffer[1] == "R") {
                turnbuffer.splice(1,1);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "R" && turnbuffer[1] == "L") {
                turnbuffer.splice(1,1);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "U" && turnbuffer[1] == "U") {
                turnbuffer.splice(1,1);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "D" && turnbuffer[1] == "D") {
                turnbuffer.splice(1,1);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "L" && turnbuffer[1] == "L") {
                turnbuffer.splice(1,1);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "R" && turnbuffer[1] == "R") {
                turnbuffer.splice(1,1);
            }
            else {
                if (up_loaded && Y == -1 && X == 0) {
                    ctx.drawImage(snake_head_up,30*coordlist[i][0],30*coordlist[i][1]);
                }
                if (down_loaded && Y == 1 && X == 0) {
                    ctx.drawImage(snake_head_down,30*coordlist[i][0],30*coordlist[i][1]);
                }
                if (left_loaded && Y == 0 && X == -1) {
                    ctx.drawImage(snake_head_left,30*coordlist[i][0],30*coordlist[i][1]);
                }
                if (right_loaded && Y == 0 && X == 1) {
                    ctx.drawImage(snake_head_right,30*coordlist[i][0],30*coordlist[i][1]);
                }  
            }
            
        }
        else if (i < coordlist.length-1){
            if (ver_loaded && coordlist[i][0] == coordlist[i-1][0] && coordlist[i][0] == coordlist[i+1][0]) {
                ctx.drawImage(body_ver,30*coordlist[i][0],30*coordlist[i][1]);
            }
            else if (hor_loaded && coordlist[i][1] == coordlist[i-1][1] && coordlist[i][1] == coordlist[i+1][1]) {
                ctx.drawImage(body_hor,30*coordlist[i][0],30*coordlist[i][1]);
            }
            else if (coordlist[i][1] == coordlist[i-1][1] && coordlist[i][0] == coordlist[i+1][0]) {
                if (corner_UR_LD_loaded && coordlist[i][0] < coordlist[i-1][0] && coordlist[i][1] < coordlist[i+1][1]) {
                    ctx.drawImage(corner_UR_LD,30*coordlist[i][0],30*coordlist[i][1]);
                }
                else if (corner_DR_LU_loaded && coordlist[i][0] < coordlist[i-1][0] && coordlist[i][1] > coordlist[i+1][1]) {
                    ctx.drawImage(corner_DR_LU,30*coordlist[i][0],30*coordlist[i][1]);
                }
                else if (corner_UL_RD_loaded && coordlist[i][0] > coordlist[i-1][0] && coordlist[i][1] < coordlist[i+1][1]) {
                    ctx.drawImage(corner_UL_RD,30*coordlist[i][0],30*coordlist[i][1]);
                }
                else if (corner_DL_RU_loaded && coordlist[i][0] > coordlist[i-1][0] && coordlist[i][1] > coordlist[i+1][1]) {
                    ctx.drawImage(corner_DL_RU,30*coordlist[i][0],30*coordlist[i][1]);
                }
            }
            else if (corner_UR_LD_loaded && coordlist[i][0] == coordlist[i-1][0] && coordlist[i][1] == coordlist[i+1][1]) {
                if (coordlist[i][1] < coordlist[i-1][1] && coordlist[i][0] < coordlist[i+1][0]) {
                    ctx.drawImage(corner_UR_LD,30*coordlist[i][0],30*coordlist[i][1]);
                }
                else if (corner_DR_LU_loaded && coordlist[i][1] > coordlist[i-1][1] && coordlist[i][0] < coordlist[i+1][0]) {
                    ctx.drawImage(corner_DR_LU,30*coordlist[i][0],30*coordlist[i][1]);
                }
                else if (corner_UL_RD_loaded && coordlist[i][1] < coordlist[i-1][1] && coordlist[i][0] > coordlist[i+1][0]) {
                    ctx.drawImage(corner_UL_RD,30*coordlist[i][0],30*coordlist[i][1]);
                }
                else if (corner_DL_RU_loaded && coordlist[i][1] > coordlist[i-1][1] && coordlist[i][0] > coordlist[i+1][0]) {
                    ctx.drawImage(corner_DL_RU,30*coordlist[i][0],30*coordlist[i][1]);
                }
            }
        }
        else {
            if (tail_down_loaded && ((coordlist[i][1] < coordlist[i-1][1] && !(coordlist[i][1] == 0 && coordlist[i-1][1] == 19)) || (coordlist[i][1]==19 && coordlist[i-1][1] == 0))) {
                ctx.drawImage(tail_down,30*coordlist[i][0],30*coordlist[i][1]);
            }
            if (tail_up_loaded && ((coordlist[i][1] > coordlist[i-1][1] && !(coordlist[i][1] == 19 && coordlist[i-1][1] == 0)) || (coordlist[i][1]==0 && coordlist[i-1][1] == 19))) {
                ctx.drawImage(tail_up,30*coordlist[i][0],30*coordlist[i][1]);
            }
            if (tail_left_loaded && ((coordlist[i][0] > coordlist[i-1][0] && !(coordlist[i][0] == 19 && coordlist[i-1][0] == 0)) || (coordlist[i][0]==0 && coordlist[i-1][0] == 19))) {
                ctx.drawImage(tail_left,30*coordlist[i][0],30*coordlist[i][1]);
            }
            if (tail_right_loaded && ((coordlist[i][0] < coordlist[i-1][0] && !(coordlist[i][0] == 0 && coordlist[i-1][0] == 19)) || (coordlist[i][0]==19 && coordlist[i-1][0] == 0))) {
                ctx.drawImage(tail_right,30*coordlist[i][0],30*coordlist[i][1]);
            }
        }
        powers();
        for(i=0;i<powersRn.length;i++){
            powersRn[i].make()
        }
    }
    if (elapsed > fpsInterval) {
        console.log(turnbuffer)
        totaltime++;
        then = now - elapsed%fpsInterval;
        
        if (turnbuffer.length > 0) {
            turnbuffer.splice(0,1);
        }
        
        for(i=0;i<powersRn.length;i++){
            powersRn[i].time_left--
        }
        if(timeimmune<=timeimmunemax && timeimmune>0){
            totaltimeimmune++;
            timeimmune--
        }
        else if(timeimmune==0){
            timeimmune=2*timeimmunemax
        }
        if(timeforchoc<=timeforchocmax && timeforchoc>0){
            speduptime++;
            timeforchoc--
        }
        else if(timeforchoc==0){
            timeforchoc=2*timeforchocmax
            fpsInterval=deffps
        }
        tailcoord=coordlist[coordlist.length-1]
        for (let i = coordlist.length-1; i >= 1; i--) {
            coordlist[i] = [...coordlist[i-1]];
        }
        if (!(nextcoords.length == 0) && !(nextcoords[0][0] === -X && nextcoords[0][1] === -Y)) {
            X = nextcoords[0][0];
            Y = nextcoords[0][1];
            nextcoords.splice(0,1);
        }
        change = "";
        coordlist[0] = [coordlist[0][0]+X,coordlist[0][1]+Y];
        head=coordlist[0]
        a=coordlist.slice(1).some(x => x[0]==head[0] && x[1]==head[1])
        if(a){
            causeofdeath="self"
            scorecalc()}
        if(head[0]<0||head[0]>=20||head[1]<0||head[1]>=20){
            if(timeimmune==2*timeimmunemax){
                causeofdeath="wall"
                scorecalc()
            }
            else{
                if(Y==0){
                    if(coordlist[0][0]==20){
                        coordlist[0][0]=0
                    }
                    else if(coordlist[0][0]==-1){
                        coordlist[0][0]=19
                    }
                }
                else if(X==0){
                    if(coordlist[0][1]==20){
                        coordlist[0][1]=0
                    }
                    else if(coordlist[0][1]==-1){
                        coordlist[0][1]=19
                    }
                }
            }
        }
        for(let p=powersRn.length-1;p>=0;p--){
            if(powersRn[p].X==coordlist[0][0] && powersRn[p].Y==coordlist[0][1]){
                powersRn[p].apply()
                powersRn[p].remove(p)
                continue
            }
            if(powersRn[p].time_left==0){
                powersRn[p].remove(p)
            }
        }
    }
    
    
}






let started = false;
let fpsInterval;


function startanimate() {
    username = document.getElementById("username").value;
    fpsInterval =deffps;
    then = Date.now();
    startTime = then;
    animate();
}

document.addEventListener('keydown',(event)=> {
    switch(event.key) {
        case 'w':
        case 'ArrowUp':
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if (!started) {
                timestamp=new Date(Date.now()).toISOString().replace('T','_').slice(0,19)
                started = true;
                startanimate();
            }
            if (X == 0 && Y == 1) {
                break;
            }
            /*if (X == -1 && Y==0) {
                turnbuffer.push("LU");
            }
            else if (X==1 && Y==0){
                turnbuffer.push("RU");
            }*/
            turnbuffer.push("U")
            nextcoords.push([0,-1])
            break;
        case 's':
        case 'ArrowDown':
            /*if (!started) {
                started = true;
                startanimate();
            }*/
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if (X == 0 && Y == -1) {
                break;
            }
            /*if (X == -1 && Y==0) {
                turnbuffer.push("LD");
            }
            else if (X==1 && Y==0){
                turnbuffer.push("RD");
            }*/
            turnbuffer.push("D")
            nextcoords.push([0,1])
            break;
        case 'a':
        case 'ArrowLeft':
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if (!started) {
                timestamp=new Date(Date.now()).toISOString().replace('T','_').slice(0,19)
                started = true;
                startanimate();
            }
            if (X == 1 && Y == 0) {
                break;
            }
            /*if (X==0 && Y == -1) {
                turnbuffer.push("UL");
            }
            else if (X==0 && Y==1){
                turnbuffer.push("DL");
            }*/
            turnbuffer.push("L")
            nextcoords.push([-1,0])
            break;
        case 'd':
        case 'ArrowRight':
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if (!started) {
                timestamp=new Date(Date.now()).toISOString().replace('T','_').slice(0,19)
                started = true;
                startanimate();
            }
            if (X == -1 && Y == 0) {
                break;
            }
            /*if (Y == -1 && X==0) {
                turnbuffer.push("UR");
            }
            else if (Y==1 && X==0) {
                turnbuffer.push("DR");
            }*/
            turnbuffer.push("D")
            nextcoords.push([1,0])
            break;
    }
    locked=true;
    setTimeout(()=>{
        locked=false
    },fpsInterval)
})

restartbutton.addEventListener('click',(event)=> {
    first()
    document.getElementById('restart-game').style.display='none'
})