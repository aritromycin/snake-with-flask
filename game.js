let c = document.getElementById("game-canvas");
let ctx = c.getContext("2d");


let snake_head_down = new Image();
snake_head_down.src = "snake-head-down.png";
let snake_head_left = new Image();
snake_head_left.src = "snake-head-left.png";
let snake_head_right = new Image();
snake_head_right.src = "snake-head-right.png";
let snake_head_up = new Image();
snake_head_up.src = "snake-head-up.png";
let snake_head_UL = new Image();
snake_head_UL.src = "snake-head-UL.png";
let snake_head_UR = new Image();
snake_head_UR.src = "snake-head-UR.png";
let snake_head_DL = new Image();
snake_head_DL.src = "snake-head-DL.png";
let snake_head_DR = new Image();
snake_head_DR.src = "snake-head-DR.png";
let snake_head_LU = new Image();
snake_head_LU.src = "snake-head-LU.png";
let snake_head_LD = new Image();
snake_head_LD.src = "snake-head-LD.png";
let snake_head_RU = new Image();
snake_head_RU.src = "snake-head-RU.png";
let snake_head_RD = new Image();
snake_head_RD.src = "snake-head-RD.png";


let coordlist=[[10,10],[10,11]]
let X = 0;
let Y = 0;
let change = "";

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
for (i of coordlist) {
    if (coordlist.indexOf(i) == 0 && up_loaded) {
        ctx.drawImage(snake_head_up,30*i[0],30*i[1]);
    }
    else {
        my_x = 30*i[0] + 15;
        my_y = 30*i[1] + 15;
        ctx.beginPath();
        ctx.arc(my_x, my_y, 15, 0, 2 * Math.PI);
        ctx.stroke();
    }
    
}

let powertime=10
let powersRn=[]

let powerArray=["Apple","Milkshake","Chocolate","Shawarma","Messfood"]
let colorofpower={"Apple":"red","Milkshake":"orange","Chocolate":"brown","Shawarma":"yellow","Messfood":"grey"}
function power(name,time_left){
    this.name=name;
    this.time_left=time_left;
    this.X=Math.floor(Math.random()*19+1)
    this.Y=Math.floor(Math.random()*19+1)
    this.x=(this.X)*30+15
    this.y=30*(this.Y)+15
    console.log(this.X,this.Y)
    this.make=function(){
        ctx.beginPath();
        ctx.strokeStyle=colorofpower[this.name];
        ctx.fillStyle=colorofpower[this.name];
        ctx.arc(this.x,this.y,15,0,2*Math.PI);
        ctx.stroke();
        ctx.fill()
        ctx.strokeStyle="black";
    }
    this.remove=function(){
        ctx.clearRect(this.x-14,this.y-14,28,28);
    }
}
function powers() {
    a=powersRn.length
    for(i=0;i<3-a;i++){
        let name=powerArray[Math.floor(Math.random()*5)]
        let t=powertime
        powersRn.push(new power(name,t))
        console.log(a)
    }
}

function animate() {
    
    window.requestAnimationFrame(animate);

    now = Date.now();
    elapsed = now - then;
    if (elapsed > fpsInterval) {
        then = now - elapsed%fpsInterval;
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
        powers();
        for(i=0;i<powersRn.length;i++){
            powersRn[i].make()
        }
        for (i of coordlist) {
            if (coordlist.indexOf(i) == 0) {
                if (up_loaded && Y == -1 && X == 0 && change == "") {
                    ctx.drawImage(snake_head_up,30*i[0],30*i[1]);
                }
                if (down_loaded && Y == 1 && X == 0 && change == "") {
                    ctx.drawImage(snake_head_down,30*i[0],30*i[1]);
                }
                if (left_loaded && Y == 0 && X == -1 && change == "") {
                    ctx.drawImage(snake_head_left,30*i[0],30*i[1]);
                }
                if (right_loaded && Y == 0 && X == 1 && change == "") {
                    ctx.drawImage(snake_head_right,30*i[0],30*i[1]);
                }
                if (UL_loaded && Y == 0 && X == -1 && change == "UL") {
                    ctx.drawImage(snake_head_UL,30*i[0]-10,30*i[1]);
                    change = "";
                }
                if (UR_loaded && Y == 0 && X == 1 && change == "UR") {
                    ctx.drawImage(snake_head_UR,30*i[0],30*i[1]);
                    change = "";
                }
                if (DL_loaded && Y == 0 && X == -1 && change == "DL") {
                    ctx.drawImage(snake_head_DL,30*i[0]-10,30*i[1]);
                    change = "";
                }
                if (DR_loaded && Y == 0 && X == 1 && change == "DR") {
                    ctx.drawImage(snake_head_DR,30*i[0],30*i[1]);
                    change = "";
                }
                if (LU_loaded && Y == -1 && X == 0 && change == "LU") {
                    ctx.drawImage(snake_head_LU,30*i[0],30*i[1]-10);
                    change = "";
                }
                if (LD_loaded && Y == 1 && X == 0 && change == "LD") {
                    ctx.drawImage(snake_head_LD,30*i[0],30*i[1]);
                    change = "";
                }
                if (RU_loaded && Y == -1 && X == 0 && change == "RU") {
                    ctx.drawImage(snake_head_RU,30*i[0],30*i[1]-10);
                    change = "";
                }
                if (RD_loaded && Y == 1 && X == 0 && change == "RD") {
                    ctx.drawImage(snake_head_RD,30*i[0],30*i[1]);
                    change = "";
                }

                
            }
            else {
                my_x = 30*i[0] + 15;
                my_y = 30*i[1] + 15;
                ctx.beginPath();
                ctx.arc(my_x, my_y, 15, 0, 2 * Math.PI);
                ctx.stroke();
            }
            
        }
        for (let i = coordlist.length-1; i >= 1; i--) {
            coordlist[i] = [...coordlist[i-1]];
        }
        coordlist[0] = [coordlist[0][0]+X,coordlist[0][1]+Y];
        for(p in powersRn){
            if(powersRn[p].X==i[0] && powersRn[p].Y==i[1]){
                powersRn.splice(p,1);
                setTimeout(powersRn[p].remove(),0)
                powers()
                for(i=0;i<powersRn.length;i++){
                    powersRn[i].make()
                }
            }
        }
        
        for (let i = coordlist.length-1; i >= 1; i--) {
            console.log(coordlist[i]);
        }
    }
    
    
}






let started = false;
let fpsInterval;


function startanimate() {
    fpsInterval =200;
    then = Date.now();
    startTime = then;
    animate();
}

document.addEventListener('keydown',(event)=> {
    switch(event.key) {
        case 'ArrowUp':
            if (!started) {
                started = true;
                startanimate();
            }
            if (X == 0 && Y == 1) {
                break;
            }
            if (X == -1 && Y==0) {
                change = "LU";
            }
            else if (X==1 && Y==0){
                change = "RU";
            }
            X = 0;
            Y = -1;
            break;
        case 'ArrowDown':
            /*if (!started) {
                started = true;
                startanimate();
            }*/
            if (X == 0 && Y == -1) {
                break;
            }
            if (X == -1 && Y==0) {
                change = "LD";
            }
            else if (X==1 && Y==0){
                change = "RD";
            }
            X = 0;
            Y = 1;
            break;
        case 'ArrowLeft':
            if (!started) {
                started = true;
                startanimate();
            }
            if (X == 1 && Y == 0) {
                break;
            }
            if (X==0 && Y == -1) {
                change = "UL";
            }
            else if (X==0 && Y==1){
                change = "DL";
            }
            X = -1;
            Y = 0;
            break;
        case 'ArrowRight':
            if (!started) {
                started = true;
                startanimate();
            }
            if (X == -1 && Y == 0) {
                break;
            }
            if (Y == -1 && X==0) {
                change = "UR";
            }
            else if (Y==1 && X==0) {
                change = "DR";
            }
            X = 1;
            Y = 0;
            break;
    }
    
})
