let c = document.getElementById("game-canvas");
let ctx = c.getContext("2d");

let restartbutton=document.getElementById("restart-game")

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
let defX=0,defY=-1,defchange="";
let deffps = 100;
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





snake_head_down.onload = (event)=>{
    console.log(event.timeStamp);
    down_loaded = true;
}
snake_head_left.onload = (event)=>{
    console.log(event.timeStamp);
    left_loaded = true;
}
snake_head_right.onload = (event)=>{
    console.log(event.timeStamp);
    right_loaded = true;
}
snake_head_up.onload = (event)=>{
    console.log(event.timeStamp);
    up_loaded = true;
    first()
}
snake_head_UL.onload = (event)=>{
    console.log(event.timeStamp);
    UL_loaded = true;
}
snake_head_UR.onload = (event)=>{
    console.log(event.timeStamp);
    UR_loaded = true;
}
snake_head_DL.onload = (event)=>{
    console.log(event.timeStamp);
    DL_loaded = true;
}
snake_head_DR.onload = (event)=>{
    console.log(event.timeStamp);
    DR_loaded = true;
}
snake_head_LU.onload = (event)=>{
    console.log(event.timeStamp);
    LU_loaded = true;
}
snake_head_LD.onload = (event)=>{
    console.log(event.timeStamp);
    LD_loaded = true;
}
snake_head_RU.onload = (event)=>{
    console.log(event.timeStamp);
    RU_loaded = true;
}
snake_head_RD.onload = (event)=>{
    console.log(event.timeStamp);
    RD_loaded = true;
}
corner_UL_RD.onload = (event)=>{
    console.log(event.timeStamp);
    corner_UL_RD_loaded = true;
}
corner_UR_LD.onload = (event)=>{
    console.log(event.timeStamp);
    corner_UR_LD_loaded = true;
}
corner_DL_RU.onload = (event)=>{
    console.log(event.timeStamp);
    corner_DL_RU_loaded = true;
}
corner_DR_LU.onload = (event)=>{
    console.log(event.timeStamp);
    corner_DR_LU_loaded = true;
}
body_hor.onload = (event)=>{
    console.log(event.timeStamp);
    hor_loaded = true;
}
body_ver.onload = (event)=>{
    console.log(event.timeStamp);
    ver_loaded = true;
    first()
}
tail_down.onload = (event)=>{
    console.log(event.timeStamp);
    tail_down_loaded = true;
}
tail_left.onload = (event)=>{
    console.log(event.timeStamp);
    tail_left_loaded = true;
}
tail_right.onload = (event)=>{
    console.log(event.timeStamp);
    tail_right_loaded = true;
}
tail_up.onload = (event)=>{
    console.log(event.timeStamp);
    tail_up_loaded = true;
    first()
}
apple.onload = (event)=>{
    console.log(event.timeStamp);
    apple_loaded = true;
}
shawarma.onload = (event)=>{
    console.log(event.timeStamp);
    shawarma_loaded = true;
}
milkshake.onload = (event)=>{
    console.log(event.timeStamp);
    milkshake_loaded = true;
}
chocolate.onload = (event)=>{
    console.log(event.timeStamp);
    chocolate_loaded = true;
}
messfood.onload = (event)=>{
    console.log(event.timeStamp);
    messfood_loaded = true;
}


function drawCanvas() {
    ctx.clearRect(0,0,c.width,c.height);
    ctx.beginPath();
    ctx.fillStyle = "#c0edab"
    ctx.roundRect(0,0,600,600,10);
    ctx.fill();
    ctx.strokeStyle = "#0a6b1a"
    for (let i=0; i <=600; i+=30) {
        ctx.beginPath()
        if (i!=0 && i!=600) {
            ctx.lineWidth = 0.4;
            
            ctx.moveTo(0,i)
            ctx.lineTo(600,i)
        }
        else if (i == 0) {
            ctx.lineWidth = 2;
            ctx.moveTo(10,1)
            ctx.lineTo(590,1)
        }
        else if (i == 600) {
            ctx.lineWidth = 2;
            ctx.moveTo(10,599)
            ctx.lineTo(590,599)
        }
        ctx.stroke();
    }
    for (let i=0; i <=600; i+=30) {
        ctx.beginPath()
        if (i!=0 && i!=600) {
            ctx.lineWidth = 0.4;
            ctx.moveTo(i,0)
            ctx.lineTo(i,600)
        }
        else if (i == 0) {
            ctx.lineWidth = 2;
            ctx.moveTo(1,10)
            ctx.lineTo(1,590)
        }
        else if (i == 600) {
            ctx.lineWidth = 2;
            ctx.moveTo(599,10)
            ctx.lineTo(599,590)
        }
        ctx.stroke();
    }
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(10,10,9,Math.PI,1.5*Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10,590,9,0.5*Math.PI,Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(590,590,9,0,0.5*Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(590,10,9,1.5*Math.PI,2*Math.PI)
    ctx.stroke();
}



function first(){
    started=false
    coordlist=[...defcoordlist]
    X=defX
    Y=defY
    fpsInterval = deffps;
    change=defchange
    turnbuffer = []
    nextcoords = [[X,Y]]
    timeforchoc = 30;
    drawCanvas();
    for (i of coordlist) {
        if (coordlist.indexOf(i) == 0) {
            ctx.drawImage(snake_head_up,30*i[0],30*i[1]);
        }
        else if(coordlist.indexOf(i)<coordlist.length-1){
            ctx.drawImage(body_ver,30*i[0],30*i[1]);
        }
        else{
            ctx.drawImage(tail_up,30*i[0],30*i[1]);
        }        
    }
}

let scores={}
let timeimmunemax=20
let timeforchocmax=25
let timeforchoc=30
let timeimmune=50
let tailcoord
let poweruptime=200
let powerdowntime=100
let powersRn=[]
let totaltime=0
let totaltimeimmune=0
let speduptime=0
let timestamp
let username

let sessionID
let causeofdeath
let powerdownrn=0

let powerArray=["Apple","Milkshake","Chocolate","Shawarma","Messfood"]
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
        let source = colorofpower[this.name];
        ctx.drawImage(source,this.x,this.y)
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
                fpsInterval=fpsInterval/1.5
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
        console.log(this.name)
    }
}
function powers() {
    a=powersRn.length
    for(i=0;i<2-a;i++){
        let name=powerArray[Math.floor(Math.random()*(5-powerdownrn))]
        console.log(powerdownrn)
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

}
function animate() {
    
    alpha=window.requestAnimationFrame(animate);

    now = Date.now();
    elapsed = now - then;
    drawCanvas();
    ctx.beginPath();
    ctx.arc(10,10,10,Math.PI,1.5*Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10,590,10,0.5*Math.PI,Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(590,590,10,0,0.5*Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(590,10,10,1.5*Math.PI,2*Math.PI)
    ctx.stroke();
    for (i of coordlist) {
        if (coordlist.indexOf(i) == 0) {
            if (turnbuffer.length > 1 && turnbuffer[0] == "U" && turnbuffer[1] == "L") {
                ctx.drawImage(snake_head_UL,30*i[0]-10,30*i[1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "U" && turnbuffer[1] == "R") {
                ctx.drawImage(snake_head_UR,30*i[0],30*i[1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "D" && turnbuffer[1] == "L") {
                ctx.drawImage(snake_head_DL,30*i[0]-10,30*i[1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "D" && turnbuffer[1] == "R") {
                ctx.drawImage(snake_head_DR,30*i[0],30*i[1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "L" && turnbuffer[1] == "U") {
                ctx.drawImage(snake_head_LU,30*i[0],30*i[1]-10);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "L" && turnbuffer[1] == "D") {
                ctx.drawImage(snake_head_LD,30*i[0],30*i[1]);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "R" && turnbuffer[1] == "U") {
                ctx.drawImage(snake_head_RU,30*i[0],30*i[1]-10);
            }
            else if (turnbuffer.length > 1 && turnbuffer[0] == "R" && turnbuffer[1] == "D") {
                ctx.drawImage(snake_head_RD,30*i[0],30*i[1]);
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
                    ctx.drawImage(snake_head_up,30*i[0],30*i[1]);
                }
                if (down_loaded && Y == 1 && X == 0) {
                    ctx.drawImage(snake_head_down,30*i[0],30*i[1]);
                }
                if (left_loaded && Y == 0 && X == -1) {
                    ctx.drawImage(snake_head_left,30*i[0],30*i[1]);
                }
                if (right_loaded && Y == 0 && X == 1) {
                    ctx.drawImage(snake_head_right,30*i[0],30*i[1]);
                }  
            }
            
        }
        else if (coordlist.indexOf(i) < coordlist.length-1){
            if (ver_loaded && i[0] == coordlist[coordlist.indexOf(i)-1][0] && i[0] == coordlist[coordlist.indexOf(i)+1][0]) {
                ctx.drawImage(body_ver,30*i[0],30*i[1]);
            }
            else if (hor_loaded && i[1] == coordlist[coordlist.indexOf(i)-1][1] && i[1] == coordlist[coordlist.indexOf(i)+1][1]) {
                ctx.drawImage(body_hor,30*i[0],30*i[1]);
            }
            else if (i[1] == coordlist[coordlist.indexOf(i)-1][1] && i[0] == coordlist[coordlist.indexOf(i)+1][0]) {
                if (corner_UR_LD_loaded && (((i[0] < coordlist[coordlist.indexOf(i)-1][0] && !(i[0] == 0 && coordlist[coordlist.indexOf(i)-1][0] == 19)) || (i[0]==19 && coordlist[coordlist.indexOf(i)-1][0] == 0)) && ((i[1] < coordlist[coordlist.indexOf(i)+1][1] && !(i[1] == 0 && coordlist[coordlist.indexOf(i)+1][1] == 19)) || (i[1]==19 && coordlist[coordlist.indexOf(i)+1][1] == 0)))) {
                    ctx.drawImage(corner_UR_LD,30*i[0],30*i[1]);
                }
                else if (corner_DR_LU_loaded && (((i[0] < coordlist[coordlist.indexOf(i)-1][0] && !(i[0] == 0 && coordlist[coordlist.indexOf(i)-1][0] == 19)) || (i[0]==19 && coordlist[coordlist.indexOf(i)-1][0] == 0)) && ((i[1] > coordlist[coordlist.indexOf(i)+1][1] && !(i[1] == 19 && coordlist[coordlist.indexOf(i)+1][1] == 0)) || (i[1]==0 && coordlist[coordlist.indexOf(i)+1][1] == 19)))) {
                    ctx.drawImage(corner_DR_LU,30*i[0],30*i[1]);
                }
                else if (corner_UL_RD_loaded && (((i[0] > coordlist[coordlist.indexOf(i)-1][0] && !(i[0] == 19 && coordlist[coordlist.indexOf(i)-1][0] == 0)) || (i[0]==0 && coordlist[coordlist.indexOf(i)-1][0] == 19)) && ((i[1] < coordlist[coordlist.indexOf(i)+1][1] && !(i[1] == 0 && coordlist[coordlist.indexOf(i)+1][1] == 19)) || (i[1]==19 && coordlist[coordlist.indexOf(i)+1][1] == 0)))) {
                    ctx.drawImage(corner_UL_RD,30*i[0],30*i[1]);
                }
                else if (corner_DL_RU_loaded && (((i[0] > coordlist[coordlist.indexOf(i)-1][0] && !(i[0] == 19 && coordlist[coordlist.indexOf(i)-1][0] == 0)) || (i[0]==0 && coordlist[coordlist.indexOf(i)-1][0] == 19)) && ((i[1] > coordlist[coordlist.indexOf(i)+1][1] && !(i[1] == 19 && coordlist[coordlist.indexOf(i)+1][1] == 0)) || (i[1]==0 && coordlist[coordlist.indexOf(i)+1][1] == 19)))) {
                    ctx.drawImage(corner_DL_RU,30*i[0],30*i[1]);
                }
            }
            else if (i[0] == coordlist[coordlist.indexOf(i)-1][0] && i[1] == coordlist[coordlist.indexOf(i)+1][1]) {
                if (corner_UR_LD_loaded && (((i[1] < coordlist[coordlist.indexOf(i)-1][1] && !(i[1] == 0 && coordlist[coordlist.indexOf(i)-1][1] == 19)) || (i[1]==19 && coordlist[coordlist.indexOf(i)-1][1] == 0)) && ((i[0] < coordlist[coordlist.indexOf(i)+1][0] && !(i[0] == 0 && coordlist[coordlist.indexOf(i)+1][0] == 19)) || (i[0]==19 && coordlist[coordlist.indexOf(i)+1][0] == 0)))) {
                    ctx.drawImage(corner_UR_LD,30*i[0],30*i[1]);
                }
                else if (corner_DR_LU_loaded && (((i[1] > coordlist[coordlist.indexOf(i)-1][1] && !(i[1] == 19 && coordlist[coordlist.indexOf(i)-1][1] == 0)) || (i[1]==0 && coordlist[coordlist.indexOf(i)-1][1] == 19)) && ((i[0] < coordlist[coordlist.indexOf(i)+1][0] && !(i[0] == 0 && coordlist[coordlist.indexOf(i)+1][0] == 19)) || (i[0]==19 && coordlist[coordlist.indexOf(i)+1][0] == 0)))) {
                    ctx.drawImage(corner_DR_LU,30*i[0],30*i[1]);
                }
                else if (corner_UL_RD_loaded && (((i[1] < coordlist[coordlist.indexOf(i)-1][1] && !(i[1] == 0 && coordlist[coordlist.indexOf(i)-1][1] == 19)) || (i[1]==19 && coordlist[coordlist.indexOf(i)-1][1] == 0)) && ((i[0] > coordlist[coordlist.indexOf(i)+1][0] && !(i[0] == 19 && coordlist[coordlist.indexOf(i)+1][0] == 0)) || (i[0]==0 && coordlist[coordlist.indexOf(i)+1][0] == 19)))) {
                    ctx.drawImage(corner_UL_RD,30*i[0],30*i[1]);
                }
                else if (corner_DL_RU_loaded && (((i[1] > coordlist[coordlist.indexOf(i)-1][1] && !(i[1] == 19 && coordlist[coordlist.indexOf(i)-1][1] == 0)) || (i[1]==0 && coordlist[coordlist.indexOf(i)-1][1] == 19)) && ((i[0] > coordlist[coordlist.indexOf(i)+1][0] && !(i[0] == 19 && coordlist[coordlist.indexOf(i)+1][0] == 0)) || (i[0]==0 && coordlist[coordlist.indexOf(i)+1][0] == 19)))) {
                    ctx.drawImage(corner_DL_RU,30*i[0],30*i[1]);
                }
            }
        }
        else {
            if (tail_down_loaded && ((i[1] < coordlist[coordlist.indexOf(i)-1][1] && !(i[1] == 0 && coordlist[coordlist.indexOf(i)-1][1] == 19)) || (i[1]==19 && coordlist[coordlist.indexOf(i)-1][1] == 0))) {
                ctx.drawImage(tail_down,30*i[0],30*i[1]);
            }
            if (tail_up_loaded && ((i[1] > coordlist[coordlist.indexOf(i)-1][1] && !(i[1] == 19 && coordlist[coordlist.indexOf(i)-1][1] == 0)) || (i[1]==0 && coordlist[coordlist.indexOf(i)-1][1] == 19))) {
                ctx.drawImage(tail_up,30*i[0],30*i[1]);
            }
            if (tail_left_loaded && ((i[0] > coordlist[coordlist.indexOf(i)-1][0] && !(i[0] == 19 && coordlist[coordlist.indexOf(i)-1][0] == 0)) || (i[0]==0 && coordlist[coordlist.indexOf(i)-1][0] == 19))) {
                ctx.drawImage(tail_left,30*i[0],30*i[1]);
            }
            if (tail_right_loaded && ((i[0] < coordlist[coordlist.indexOf(i)-1][0] && !(i[0] == 0 && coordlist[coordlist.indexOf(i)-1][0] == 19)) || (i[0]==19 && coordlist[coordlist.indexOf(i)-1][0] == 0))) {
                ctx.drawImage(tail_right,30*i[0],30*i[1]);
            }
        }
        powers();
        for(i=0;i<powersRn.length;i++){
            powersRn[i].make()
        }
    }
    if (elapsed > fpsInterval) {
        console.log(turnbuffer)
        console.log(nextcoords)
        console.log(X,Y)
        totaltime++;
        then = now - elapsed%fpsInterval;
        
        if (turnbuffer.length > 1) {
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
            timeimmune=50
        }
        if(timeforchoc<=timeforchocmax && timeforchoc>0){
            speduptime++;
            timeforchoc--
        }
        else if(timeforchoc==0){
            timeforchoc=30
            fpsInterval=fpsInterval*1.5
            console.log("gay")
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
            if(timeimmune==50){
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
    fpsInterval = deffps;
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
                timestamp=event.timeStamp
                started = true;
                startanimate();
            }
            if (turnbuffer[turnbuffer.length-1]=="D" || turnbuffer[turnbuffer.length-1]=="U") {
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
            if (turnbuffer[turnbuffer.length-1]=="U" || turnbuffer[turnbuffer.length-1]=="D") {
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
                timestamp=event.timeStamp
                started = true;
                startanimate();
            }
            if (turnbuffer[turnbuffer.length-1]=="L" || turnbuffer[turnbuffer.length-1]=="R") {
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
                console.log(Date)
                timestamp=event.timeStamp
                started = true;
                startanimate();
            }
            if (turnbuffer[turnbuffer.length-1]=="R" || turnbuffer[turnbuffer.length-1]=="L") {
                break;
            }
            /*if (Y == -1 && X==0) {
                turnbuffer.push("UR");
            }
            else if (Y==1 && X==0) {
                turnbuffer.push("DR");
            }*/
            turnbuffer.push("R")
            nextcoords.push([1,0])
            break;
    }
    locked=true
    setTimeout(()=>{
        locked=false
    },fpsInterval)
})

restartbutton.addEventListener('click',(event)=> {
    first()
    document.getElementById('restart-game').style.display='none'
})