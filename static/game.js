let allCanvases = document.getElementById("canvases");
let snakeCanvas = document.getElementById("snake-canvas");
let gridCanvas = document.getElementById("grid-canvas");
let powerCanvas = document.getElementById("power-canvas");
let snakeCtx = snakeCanvas.getContext("2d");
let gridCtx = gridCanvas.getContext("2d");
let powerCtx = powerCanvas.getContext("2d");
let sessionID
let restartbutton=document.getElementById("restart-game")

let neededdim = Math.min(Math.ceil(window.innerHeight*4/5),Math.ceil(window.innerWidth*4/5));

allCanvases.style.height = neededdim+"px";
allCanvases.style.width = neededdim+"px";
snakeCanvas.height = neededdim;
snakeCanvas.width = neededdim;
gridCanvas.height = neededdim;
gridCanvas.width = neededdim;
powerCanvas.height = neededdim;
powerCanvas.width = neededdim;
class power{
    constructor(name,time_left=config.time.poweruptime){
        this.name=name
        this.time_left=time_left
        let free=getfree()
        let idx=free[Math.floor(Math.random()*free.length)]
        this.X=idx.split(',').map(Number)[0]
        this.Y=idx.split(',').map(Number)[1];
        this.img=Images[this.name]
    }
    x(){
        return (this.X)*config.board.cellsize
    }
    y(){
        return (this.Y)*config.board.cellsize
    }
    make(){
        powerCtx.drawImage(this.img,this.x(),this.y(),config.board.cellsize,config.board.cellsize)
    }
    remove(state,tail){
    }
}
class fruitpower extends power{
    constructor(time_left){
        super(fruit(),time_left)
    }
    apply(state,tail){
        state.snake.body.push([tail[0],tail[1]])
    }
}
class milkshakepower extends power{
    constructor(time_left){
        super("milkshake",time_left)
    }
    apply(state,tail){
        state.snake.body.push([tail[0],tail[1]])
        if(!outofbounds2(tail[0]-state.snake.taildirection[0],tail[1]-state.snake.taildirection[1])){
            state.snake.body.push([tail[0]-state.snake.taildirection[0],tail[1]-state.snake.taildirection[1]])
        }
        else{
            tailgen(tail)
        }
    }
}
class chocolatepower extends power{
    constructor(time_left){
        super("chocolate",time_left)
    }
    apply(state,tail){
        state.game.fpsInterval=config.time.defaultFPSinterval/config.time.chocolate.multiplier
        if(!state.powers.chocolate.started){
            state.powers.chocolate.time=config.time.chocolate.duration;
            state.powers.chocolate.started=true
<<<<<<< HEAD
            document.getElementById("chocolate-timer").src = "/static/timers/timer-10.png"
=======
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731
        }
        else{
            state.score.duration.spedup+=Math.floor((Date.now()-state.powers.chocolate.startTime)/1000)
            state.powers.chocolate.time=config.time.chocolate.duration;
        }
        state.powers.chocolate.startTime=Date.now()
    }
}
class shawarmapower extends power{
    constructor(time_left){
        super("shawarma",time_left)
    }
    apply(state,tail){
        //state.powers.shawarma.time=config.time.immunity.duration
        if(!state.powers.shawarma.started){
            state.powers.shawarma.time=config.time.immunity.duration;
            state.powers.shawarma.started=true
<<<<<<< HEAD
            document.getElementById("shawarma-timer").src = "/static/timers/timer-10.png"
=======
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731
        }
        else{
            state.score.duration.immune+=Math.floor((Date.now()-state.powers.shawarma.startTime)/1000)
            state.powers.shawarma.time=config.time.immunity.duration;
        }
        state.powers.shawarma.startTime=Date.now()
    }
}
class messfoodpower extends power{
    constructor(){
        super("messfood",config.time.powerdowntime)
        state.powers.powerdowncount++
    }
    apply(state,tail){
        if(state.snake.body.length>3 && !state.powers.shawarma.started){
            state.snake.body.pop()
        }
    }
    remove(state,tail){
        state.powers.powerdowncount--
    }
}

const config={
    board:{
        dimension:20,
        get cellsize(){
            return Math.floor(snakeCanvas.height/config.board.dimension)
        }
    },
    time:{
        defaultFPSinterval:100,
        chocolate:{
            duration:10,
            multiplier:2
        },
        immunity:{
            duration:10
        },
        poweruptime:200,
        powerdowntime:100
    },
    powers:{
        maxpowersatonce:2,
        classes:{
            fruit:fruitpower,
            milkshake:milkshakepower,
            chocolate:chocolatepower,
            shawarma:shawarmapower,
            messfood:messfoodpower
        },
        weights:{
            fruit:20,
            milkshake:5,
            chocolate:5,
            shawarma:2,
            messfood:5
        }
    },
    snake:{
        initialBody:[[10,10],[10,11],[10,12]],
        initialDirection:[0,-1]
    },
    fruit:{
        Fruits:["apple","orange","pineapple","watermelon","dragonfruit"]
    },
    imagepaths:{
<<<<<<< HEAD
        snake_head_D:"/static/snake-head-down.png",
        snake_head_U:"/static/snake-head-up.png",
        snake_head_L:"/static/snake-head-left.png",
        snake_head_R:"/static/snake-head-right.png",
        snake_head_UL:"/static/snake-head-UL.png",
        snake_head_UR:"/static/snake-head-UR.png",
        snake_head_DL:"/static/snake-head-DL.png",
        snake_head_DR:"/static/snake-head-DR.png",
        snake_head_LU:"/static/snake-head-LU.png",
        snake_head_RU:"/static/snake-head-RU.png",
        snake_head_LD:"/static/snake-head-LD.png",
        snake_head_RD:"/static/snake-head-RD.png",
        corner_UL_RD:"/static/corner-UL-RD.png",
        corner_UR_LD:"/static/corner-UR-LD.png",
        corner_DL_RU:"/static/corner-DL-RU.png",
        corner_DR_LU:"/static/corner-DR-LU.png",
        body_hor:"/static/body-hor.png",
        body_ver:"/static/body-ver.png",
        tail_D:"/static/tail-down.png",
        tail_L:"/static/tail-left.png",
        tail_R:"/static/tail-right.png",
        tail_U:"/static/tail-up.png",
        apple:"/static/apple.png",
        milkshake:"/static/milkshake.png",
        shawarma:"/static/shawarma.png",
        chocolate:"/static/chocolate.png",
        messfood:"/static/messfood.png",
        orange:"/static/orange.png",
        pineapple:"/static/pineapple.png",
        watermelon:"/static/watermelon.png",
        dragonfruit:"/static/dragonfruit.png",
        timer10:"static/timers/timer-10.png",
        timer9:"static/timers/timer-9.png",
        timer8:"static/timers/timer-8.png",
        timer7:"static/timers/timer-7.png",
        timer6:"static/timers/timer-6.png",
        timer5:"static/timers/timer-5.png",
        timer4:"static/timers/timer-4.png",
        timer3:"static/timers/timer-3.png",
        timer2:"static/timers/timer-2.png",
        timer1:"static/timers/timer-1.png",
        timer0:"static/timers/timer-0.png"
=======
        snake_head_D:"static/snake-head-down.png",
        snake_head_U:"static/snake-head-up.png",
        snake_head_L:"static/snake-head-left.png",
        snake_head_R:"static/snake-head-right.png",
        snake_head_UL:"static/snake-head-UL.png",
        snake_head_UR:"static/snake-head-UR.png",
        snake_head_DL:"static/snake-head-DL.png",
        snake_head_DR:"static/snake-head-DR.png",
        snake_head_LU:"static/snake-head-LU.png",
        snake_head_RU:"static/snake-head-RU.png",
        snake_head_LD:"static/snake-head-LD.png",
        snake_head_RD:"static/snake-head-RD.png",
        corner_UL_RD:"static/corner-UL-RD.png",
        corner_UR_LD:"static/corner-UR-LD.png",
        corner_DL_RU:"static/corner-DL-RU.png",
        corner_DR_LU:"static/corner-DR-LU.png",
        body_hor:"static/body-hor.png",
        body_ver:"static/body-ver.png",
        tail_D:"static/tail-down.png",
        tail_L:"static/tail-left.png",
        tail_R:"static/tail-right.png",
        tail_U:"static/tail-up.png",
        apple:"static/apple.png",
        milkshake:"static/milkshake.png",
        shawarma:"static/shawarma.png",
        chocolate:"static/chocolate.png",
        messfood:"static/messfood.png",
        orange:"static/orange.png",
        pineapple:"static/pineapple.png",
        watermelon:"static/watermelon.png",
        dragonfruit:"static/dragonfruit.png",
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731
    },
    directions:{
        "0,-1":"U",
        "0,1":"D",
        "-1,0":"L",
        "1,0":"R"
    },
    reversedirections:{
        "U":[0,-1],
        "D":[0,1],
        "L":[-1,0],
        "R":[1,0]
    }

}
let state={
    snake:{
        body:[],
        oldbody:[],
        direction:[],
        olddirection:[],
        turnbuffer:[],
        oldturnbuffer:[],
        nextcoords:[],
        get head(){
            return this.body[0]
        },
        get tail() {
            return this.body[this.body.length-1]
        },
        taildirection:[]
    },
    powers:{
        powersOnBoard:[],
        get count(){
            return this.powersOnBoard.length
        },
        chocolate:{
            time:0,
            started:false,
            startTime:0
        },
        shawarma:{
            time:0,
            started:false,
            startTime:0
        },
        fruitstage:1,
        powerdowncount:0
    },
    milestones:{
        applegot:false,
        orangegot:false,
        pineapplegot:false,
        watermelongot:false,
        dragonfruitgot:false
    },
    score:{
        username:"",
        get length(){
            return state.snake.body.length
        },
        bonus:0,
        get score(){
            return this.length+this.bonus
        },
        duration:{
            survived:0,
            immune:0,
            spedup:0
        },
        timestamp:0,
        sessionID:0,
        causeofdeath:"alive",
        maxscore:0
    },
    game:{
        started:false,
        fpsInterval:config.time.defaultFPSinterval,
        startTime:0
    }
}

class achievement{
    constructor(name="noname",conds,achieved,message){
        this.name=name;
        this.conds=conds;
        this.achieved=achieved;
        this.message;
    }
    check() {
        for (i of this.conds){
            if (!i) {
                return false;
            }
        }
        return true;
    }
    display(){
        this.achieved=true;
    }
}
allFruits = new achievement("allfruits",[state.milestones.applegot,state.milestones.orangegot,state.milestones.pineapplegot,state.milestones.watermelongot,state.milestones.dragonfruitgot],false,"You got all the fruits!")

fetch(`${sessionID_url}`,{
    method:"POST"
})
.then(response => response.json())
.then(data => {
    state.score.sessionID='S'+(Number(data.sessionID)+1)
});
function drawgrid(){
    gridCtx.clearRect(0,0,gridCanvas.width,gridCanvas.height);
    gridCtx.beginPath();
    gridCtx.fillStyle = "#c0edab"
    gridCtx.roundRect(0,0,config.board.cellsize*config.board.dimension,config.board.cellsize*config.board.dimension,config.board.cellsize/3);
    gridCtx.fill();
    gridCtx.strokeStyle = "#0a6b1a"
    for (let i=0; i <=config.board.cellsize*config.board.dimension; i+=config.board.cellsize) {
        gridCtx.beginPath()
        if (i!=0 && i!=config.board.cellsize*config.board.dimension) {
            gridCtx.lineWidth = config.board.cellsize*2/150;
            gridCtx.moveTo(0,i)
            gridCtx.lineTo(config.board.cellsize*config.board.dimension,i)
        }
        else if (i == 0) {
            gridCtx.lineWidth = config.board.cellsize/15;
            gridCtx.moveTo(config.board.cellsize/3,config.board.cellsize/30)
            gridCtx.lineTo(config.board.cellsize*config.board.dimension-config.board.cellsize/3,config.board.cellsize/30)
        }
        else if (i == config.board.cellsize*config.board.dimension) {
            gridCtx.lineWidth = config.board.cellsize/15;
            gridCtx.moveTo(config.board.cellsize/3,config.board.cellsize*config.board.dimension-config.board.cellsize/30)
            gridCtx.lineTo(config.board.cellsize*config.board.dimension-config.board.cellsize/3,config.board.cellsize*config.board.dimension-config.board.cellsize/30)
        }
        gridCtx.stroke();
    }
    for (let i=0; i <=config.board.cellsize*config.board.dimension; i+=config.board.cellsize) {
        gridCtx.beginPath()
        if (i!=0 && i!=config.board.cellsize*config.board.dimension) {
            gridCtx.lineWidth = config.board.cellsize*2/150;
            gridCtx.moveTo(i,0)
            gridCtx.lineTo(i,config.board.cellsize*config.board.dimension)
        }
        else if (i == 0) {
            gridCtx.lineWidth = config.board.cellsize/15;
            gridCtx.moveTo(config.board.cellsize/30,config.board.cellsize/3)
            gridCtx.lineTo(config.board.cellsize/30,config.board.cellsize*config.board.dimension-config.board.cellsize/3)
        }
        else if (i == config.board.cellsize*config.board.dimension) {
            gridCtx.lineWidth = config.board.cellsize/15;
            gridCtx.moveTo(config.board.cellsize*config.board.dimension-config.board.cellsize/30,config.board.cellsize/3)
            gridCtx.lineTo(config.board.cellsize*config.board.dimension-config.board.cellsize/30,config.board.cellsize*config.board.dimension-config.board.cellsize/3)
        }
        gridCtx.stroke();
    }
    gridCtx.lineWidth = config.board.cellsize/15;
    gridCtx.beginPath();
    gridCtx.arc(config.board.cellsize/3,config.board.cellsize/3,config.board.cellsize*3/10,Math.PI,1.5*Math.PI);
    gridCtx.stroke();
    gridCtx.beginPath();
    gridCtx.arc(config.board.cellsize/3,config.board.cellsize*config.board.dimension-config.board.cellsize/3,config.board.cellsize*3/10,0.5*Math.PI,Math.PI);
    gridCtx.stroke();
    gridCtx.beginPath();
    gridCtx.arc(config.board.cellsize*config.board.dimension-config.board.cellsize/3,config.board.cellsize*config.board.dimension-config.board.cellsize/3,config.board.cellsize*3/10,0,0.5*Math.PI);
    gridCtx.stroke();
    gridCtx.beginPath();
    gridCtx.arc(config.board.cellsize*config.board.dimension-config.board.cellsize/3,config.board.cellsize/3,config.board.cellsize*3/10,1.5*Math.PI,2*Math.PI)
    gridCtx.stroke();
}
function first(){
    state.snake.body=config.snake.initialBody.map(a=>{return [...a]})
    state.score.score=state.snake.body.length-3
    state.score.duration={
        survived:0,
        immune:0,
        spedup:0
    }
    state.game.started=false
    state.powers.chocolate.started=false
    state.powers.shawarma.started=false
    state.powers.fruitstage=1
    state.snake.direction=[...config.snake.initialDirection]
    state.snake.taildirection=[0,-1]
    state.snake.turnbuffer=['U']
    state.snake.nextcoords=[]
    state.game.fpsInterval=config.time.defaultFPSinterval
    document.getElementById("length").innerText=state.score.length
    document.getElementById("max-score").innerText=state.score.maxscore
    document.getElementById("duration").innerText=state.score.duration.survived
<<<<<<< HEAD
    document.getElementById("chocolate-timer").src="/static/timers/timer-0.png"
    document.getElementById("shawarma-timer").src="/static/timers/timer-0.png"
=======
    document.getElementById("chocolate").innerText=0
    document.getElementById("shawarma").innerText=0
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731
    state.powers.powersOnBoard=[]
    state.score.causeofdeath='alive'

    powers(state)
    snakeCtx.clearRect(0,0,snakeCanvas.width,snakeCanvas.height);
    powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height);
    drawgrid()
    for (i in state.snake.body) {
        if (i == 0) {
            snakeCtx.drawImage(Images.snake_head_U,config.board.cellsize*state.snake.body[i][0],config.board.cellsize*state.snake.body[i][1],config.board.cellsize,config.board.cellsize);
        }
        else if(i<state.snake.body.length-1){
            snakeCtx.drawImage(Images.body_ver,config.board.cellsize*state.snake.body[i][0],config.board.cellsize*state.snake.body[i][1],config.board.cellsize,config.board.cellsize);
        }
        else{
            snakeCtx.drawImage(Images.tail_U,config.board.cellsize*state.snake.body[i][0],config.board.cellsize*state.snake.body[i][1],config.board.cellsize,config.board.cellsize);
        }        
    }
    //document.getElementById("score").innerHTML=scores.score
}
function loadImages(paths,onComplete){
    const images={}
    const loaded={}
    let nloaded=0
    for(let key in paths){
        images[key]=new Image()
        images[key].src=paths[key];
        loaded[key]=false
        images[key].onload=()=>{
            loaded[key]=true
            nloaded++;
            if(nloaded==Object.keys(paths).length){
                onComplete()
            }
        }
    }
    return images
}
let Images=loadImages(config.imagepaths,first)
function fruitweights(fruitstage){
    return [fruitstage,Math.max(fruitstage-1,0),Math.max(fruitstage-2,0),Math.max(fruitstage-3,0),Math.max(fruitstage-4,0)]
}
function fruit(){
    let fw=fruitweights(state.powers.fruitstage)
    let total=fw.reduce((w1,w2)=>w1+w2,0)
    let r=Math.random()*(total)
    if(state.powers.fruitstage<5){
        for(let wi=0;wi<fw.length;wi++){
            if(r<fw[wi]){
                if(wi==state.powers.fruitstage-1){
                    state.powers.fruitstage+=1
                }
                return config.fruit.Fruits[wi]
            }
            else{
                r-=fw[wi]
            }
        }
    }
    else{
        return config.fruit.Fruits[Math.floor(Math.random()*5)]
    }    
}

function getfree(){
    let free=[]
    for(let x=0;x<20;x++){
        for(let y=0;y<20;y++){
            if((state.snake.body.some(seg=>x==seg[0] && y==seg[1]))||(state.powers.powersOnBoard.some(P=>x==P.X && y==P.Y))){
                continue
            }
            free.push(x+","+y)
        }
    }
    return free
}
function outofbounds1(coord){
    if(coord*(19-coord)<=0){
        return true
    }
    return false
}
function outofbounds2(xcoord,ycoord){
    if(outofbounds1(xcoord) && outofbounds1(ycoord)){
        return true
    }
    return false
}
function tailgen(tail){
    let free=getfree()
    if((!(free.includes(tail[0]-state.snake.taildirection[0],tail[1]-state.snake.taildirection[1])))){
        if(outofbounds1(tail[0]-state.snake.taildirection[0])){
            if(free.includes((tail[0]-1)+","+(tail[1]))){
                state.snake.body.push([tail[0]-1,tail[1]])
                return
            }
            else if(free.includes((tail[0]+1)+","+(tail[1]))){
                state.snake.body.push([tail[0]+1,tail[1]])
                return
            }
        }
        else if(outofbounds1(tail[1]-state.snake.taildirection[1])){
            if(free.includes((tail[0])+","+(tail[1]+1))){
                state.snake.body.push([tail[0],tail[1]+1])
                return
            }
            else if(free.includes((tail[0])+","+(tail[1]-1))){
                state.snake.body.push([tail[0],tail[1]-1])
                return
            }
        }
    }
    state.snake.bonus++
}
function powers(state) {
    let numberofpowers=state.powers.powersOnBoard.length
    for(let i=0;i<config.powers.maxpowersatonce-numberofpowers;i++){
        let keys=Object.keys(config.powers.weights)
        let total=keys.reduce((sum,k)=>sum+config.powers.weights[k],0)
        let r=Math.random()*(total-state.powers.powerdowncount*5)
        for(let k of keys){
            if(r<config.powers.weights[k]){
                state.powers.powersOnBoard.push(new config.powers.classes[k]())
                break
            }
            else{
                r-=config.powers.weights[k]
            }
        }
    }
    drawpowers(state);
}
function drawpowers(state) {
    for(let i=0;i<state.powers.powersOnBoard.length;i++){
        state.powers.powersOnBoard[i].make()
    }
}
async function showscore(state) {
<<<<<<< HEAD
    document.getElementById("score").style.display='flex'
=======
    document.getElementById("score").style.display=''
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731
    document.getElementById("final-length").innerHTML=state.score.score
    document.getElementById("final-max-score").innerText=state.score.maxscore
    document.getElementById("final-duration").innerText=state.score.duration.survived
    document.getElementById("final-length").innerText=state.score.score
    fetch(`${score_url}`,{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(state.score)
    });
}
if(state.powers.chocolate.started){
    state.score.duration.spedup+=Math.floor((Date.now()-state.powers.chocolate.startTime)/1000)
}
function scorecalc(state) {
    state.score.duration.survived=Math.floor((Date.now()-state.game.startTime)/1000)
    if(state.powers.chocolate.started){
        state.score.duration.spedup+=Math.floor((Date.now()-state.powers.chocolate.startTime)/1000)
    }
    if(state.powers.shawarma.started){
        state.score.duration.immune+=Math.floor((Date.now()-state.powers.shawarma.startTime)/1000)
    }
    cancelAnimationFrame(alpha)
    document.getElementById('score').style.display=''
    showscore(state)
}
function update(state,tail) {
    updateTimers(state)
    updateSnake(state)
    handleCollisions(state)
    handlePowers(state,tail)
}
function updateSnake(state){  
    state.snake.oldbody=state.snake.body.map(a=>{return [...a]})
    state.snake.oldturnbuffer=[...state.snake.turnbuffer]
    state.snake.olddirection=[...state.snake.direction]
    if (state.snake.turnbuffer.length > 1) {
        state.snake.turnbuffer.splice(0,1);
    }
    for (let i = state.snake.body.length-1; i >= 1; i--) {
        state.snake.body[i] = [...state.snake.body[i-1]];
    }
    if (!(state.snake.nextcoords.length == 0) && !(state.snake.nextcoords[0][0] === -state.snake.direction[0] && state.snake.nextcoords[0][1] === -state.snake.direction[1])) {
        state.snake.direction[0] = state.snake.nextcoords[0][0];
        state.snake.direction[1] = state.snake.nextcoords[0][1];
        state.snake.nextcoords.splice(0,1);
    }
    state.snake.body[0] = [state.snake.body[0][0]+state.snake.direction[0],state.snake.body[0][1]+state.snake.direction[1]];
}
function handleCollisions(state){
    head=state.snake.head
    if(state.snake.body.slice(1).some(x => x[0]==head[0] && x[1]==head[1])){
        state.score.causeofdeath="self"
        scorecalc(state)}
    if(head[0]<0||head[0]>=20||head[1]<0||head[1]>=20){
        if(!state.powers.shawarma.started){
            state.score.causeofdeath="wall"
            scorecalc(state)
        }
        else{
            if(state.snake.direction[1]==0){
                if(state.snake.body[0][0]==20){
                    state.snake.body[0][0]=0
                }
                else if(state.snake.body[0][0]==-1){
                    state.snake.body[0][0]=19
                }
            }
            else if(state.snake.direction[0]==0){
                if(state.snake.body[0][1]==20){
                    state.snake.body[0][1]=0
                }
                else if(state.snake.body[0][1]==-1){
                    state.snake.body[0][1]=19
                }
            }
        }
    }
}
function handlePowers(state,tail){
    head=state.snake.head
    for(let p=state.powers.powersOnBoard.length-1;p>=0;p--){
        if(state.powers.powersOnBoard[p].X==head[0] && state.powers.powersOnBoard[p].Y==head[1]){
            state.powers.powersOnBoard[p].apply(state,tail)
            state.powers.powersOnBoard[p].remove(state,tail)
            state.powers.powersOnBoard.splice(p,1)
            powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height)
            powers(state);
            continue
        }
        if(state.powers.powersOnBoard[p].time_left==0){
            state.powers.powersOnBoard[p].remove(state,tail)
            state.powers.powersOnBoard.splice(p,1)
            powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height)
            powers(state);
        }
    }
}
function updateTimers(state) {
    if(state.powers.shawarma.started){
        if((Date.now()-state.powers.shawarma.startTime)/1000>=config.time.immunity.duration){
            state.powers.shawarma.started=false
            state.score.duration.immune+=config.time.immunity.duration
        }
    }
    if(state.powers.chocolate.started){
        if((Date.now()-state.powers.chocolate.startTime)/1000>=config.time.chocolate.duration){
            state.powers.chocolate.started=false
            state.score.duration.spedup+=config.time.immunity.duration
            state.game.fpsInterval=config.time.defaultFPSinterval
        }
    }
    state.score.duration.survived=Math.floor((Date.now()-state.game.startTime)/1000)
}
function updateUI(state){
    let chocolatetime = 0
    if (state.powers.chocolate.started && (Date.now()-state.powers.chocolate.startTime)/1000 <= config.time.chocolate.duration) {
<<<<<<< HEAD
        chocolatetime = Math.ceil(config.time.chocolate.duration-(Date.now()-state.powers.chocolate.startTime)/1000)
    } 
    let shawarmatime = 0
    if (state.powers.shawarma.started && (Date.now()-state.powers.shawarma.startTime)/1000 <= config.time.immunity.duration) {
        shawarmatime = Math.ceil(config.time.immunity.duration-(Date.now()-state.powers.shawarma.startTime)/1000)
=======
        chocolatetime = Math.floor(config.time.chocolate.duration-(Date.now()-state.powers.chocolate.startTime)/1000)
    } 
    let shawarmatime = 0
    if (state.powers.shawarma.started && (Date.now()-state.powers.shawarma.startTime)/1000 <= config.time.immunity.duration) {
        shawarmatime = Math.floor(config.time.immunity.duration-(Date.now()-state.powers.shawarma.startTime)/1000)
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731
    } 
    document.getElementById("length").innerText=state.score.score
    document.getElementById("max-score").innerText=state.score.maxscore
    document.getElementById("duration").innerText=state.score.duration.survived
<<<<<<< HEAD
    document.getElementById("chocolate-timer").src=`/static/timers/timer-${chocolatetime}.png`
    document.getElementById("shawarma-timer").src=`/static/timers/timer-${shawarmatime}.png`
=======
    document.getElementById("chocolate").innerText=chocolatetime
    document.getElementById("shawarma").innerText=shawarmatime
>>>>>>> 8e8102efcf0c057d3efbdfc0feffc0153e092731
}
function drawSnake(state,dead) {
    let turnbuffer,body,direction
    if(dead){
        turnbuffer=state.snake.oldturnbuffer
        body=state.snake.oldbody
        direction=state.snake.olddirection
    }
    else{
        turnbuffer=state.snake.turnbuffer
        body=state.snake.body
        direction=state.snake.direction
    }
    dim = config.board.cellsize;
    for (i in body) {
        i=Number(i)
        let curr=body[i] 
        let prev=body[i-1]
        let next=body[i+1]
        if (i == 0) {
            if(turnbuffer.length>1 && turnbuffer[0]!=turnbuffer[1]){
                snakeCtx.drawImage(Images["snake_head_"+turnbuffer[0]+turnbuffer[1]],dim*curr[0]-(turnbuffer[1]=="L"? dim/3:0),dim*curr[1]-(turnbuffer[1]=="U"? dim/3:0),dim+(turnbuffer[1]=="L"? dim/3:(turnbuffer[1]=="R"? dim/3:0)),dim+(turnbuffer[1]=="U"? dim/3:(turnbuffer[1]=="D"? dim/3:0)))
            }
            else {
                snakeCtx.drawImage(Images["snake_head_"+config.directions[direction[0]+','+direction[1]]],dim*curr[0],dim*curr[1],dim,dim)
            }
            
        }
        else if (i < body.length-1){
            if (curr[0] == prev[0] && curr[0] == next[0]) {
                snakeCtx.drawImage(Images.body_ver,dim*curr[0],dim*curr[1],dim,dim);
            }
            else if (curr[1] == prev[1] && curr[1] == next[1]) {
                snakeCtx.drawImage(Images.body_hor,dim*curr[0],dim*curr[1],dim,dim);
            }
            else if (curr[1] == prev[1] && curr[0] == next[0]) {
                if ((((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0)) && ((curr[1] < next[1] && !(curr[1] == 0 && next[1] == 19)) || (curr[1]==19 && next[1] == 0)))) {
                    snakeCtx.drawImage(Images.corner_UR_LD,dim*curr[0],dim*curr[1],dim,dim);
                }
                else if ((((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0)) && ((curr[1] > next[1] && !(curr[1] == 19 && next[1] == 0)) || (curr[1]==0 && next[1] == 19)))) {
                    snakeCtx.drawImage(Images.corner_DR_LU,dim*curr[0],dim*curr[1],dim,dim);
                }
                else if ((((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19)) && ((curr[1] < next[1] && !(curr[1] == 0 && next[1] == 19)) || (curr[1]==19 && next[1] == 0)))) {
                    snakeCtx.drawImage(Images.corner_UL_RD,dim*curr[0],dim*curr[1],dim,dim);
                }
                else if ((((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19)) && ((curr[1] > next[1] && !(curr[1] == 19 && next[1] == 0)) || (curr[1]==0 && next[1] == 19)))) {
                    snakeCtx.drawImage(Images.corner_DL_RU,dim*curr[0],dim*curr[1],dim,dim);
                }
            }
            else if (curr[0] == prev[0] && curr[1] == next[1]) {
                if ((((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0)) && ((curr[0] < next[0] && !(curr[0] == 0 && next[0] == 19)) || (curr[0]==19 && next[0] == 0)))) {
                    snakeCtx.drawImage(Images.corner_UR_LD,dim*curr[0],dim*curr[1],dim,dim);
                }
                else if ((((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19)) && ((curr[0] < next[0] && !(curr[0] == 0 && next[0] == 19)) || (curr[0]==19 && next[0] == 0)))) {
                    snakeCtx.drawImage(Images.corner_DR_LU,dim*curr[0],dim*curr[1],dim,dim);
                }
                else if ((((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0)) && ((curr[0] > next[0] && !(curr[0] == 19 && next[0] == 0)) || (curr[0]==0 && next[0] == 19)))) {
                    snakeCtx.drawImage(Images.corner_UL_RD,dim*curr[0],dim*curr[1],dim,dim);
                }
                else if ((((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19)) && ((curr[0] > next[0] && !(curr[0] == 19 && next[0] == 0)) || (curr[0]==0 && next[0] == 19)))) {
                    snakeCtx.drawImage(Images.corner_DL_RU,dim*curr[0],dim*curr[1],dim,dim);
                }
            }
        }
        else {
            if (((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0))) {
                snakeCtx.drawImage(Images.tail_D,dim*curr[0],dim*curr[1],dim,dim);
                state.snake.taildirection=[0,1]
            }
            if (((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19))) {
                snakeCtx.drawImage(Images.tail_U,dim*curr[0],dim*curr[1],dim,dim);
                state.snake.taildirection=[0,-1]
            }
            if (((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19))) {
                snakeCtx.drawImage(Images.tail_L,dim*curr[0],dim*curr[1],dim,dim);
                state.snake.taildirection=[-1,0]
            }
            if (((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0))) {
                snakeCtx.drawImage(Images.tail_R,dim*curr[0],dim*curr[1],dim,dim);
                state.snake.taildirection=[1,0]
            }
            }
    }
}
function animate() {
    alpha=window.requestAnimationFrame(animate);
    now = Date.now();
    elapsed = now - then;
    updateUI(state)
    snakeCtx.clearRect(0,0,snakeCanvas.width,snakeCanvas.height)
    drawSnake(state,false);
    if (elapsed > state.game.fpsInterval) {
        then = now - elapsed%state.game.fpsInterval;
        
        for(i=0;i<state.powers.powersOnBoard.length;i++){
            state.powers.powersOnBoard[i].time_left--
        }
        tail=state.snake.tail
        update(state,tail)
    }
}


function startanimate() {
    state.score.timestamp=new Date(Date.now()).toISOString().replace('T','_').slice(0,19)
    state.score.username = document.getElementById("username").value;
    state.game.fpsInterval =config.time.defaultFPSinterval;
    then = Date.now();
    state.game.startTime = then;
    animate();
    powers(state);
    for(let i=0;i<state.powers.powersOnBoard.length;i++){
        state.powers.powersOnBoard[i].make()
    }
}
function turnbufferupdate(s) {
    if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
        return;
    }
    if (!state.game.started && s!='D') {
        state.game.started = true;
        state.snake.turnbuffer.push(s);
        state.snake.nextcoords.push(config.reversedirections[s]);
        startanimate();
    }
    if(state.snake.turnbuffer[state.snake.turnbuffer.length-1]!=opposite(s) && state.snake.turnbuffer[state.snake.turnbuffer.length-1]!=s){
        state.snake.turnbuffer.push(s);
        state.snake.nextcoords.push(config.reversedirections[s]);
    }
}
function opposite(s) {
    if (s=="U") {
        return "D";
    }
    if (s=="D") {
        return "U";
    }
    if (s=="L") {
        return "R";
    }
    if (s=="R") {
        return "L";
    }
}
document.addEventListener('keydown',(event)=> {
    switch(event.key) {
        case 'w':
        case 'ArrowUp':
            turnbufferupdate("U");
            break;
        case 's':
        case 'ArrowDown':
            turnbufferupdate("D");
            break;
        case 'a':
        case 'ArrowLeft':
            turnbufferupdate("L");
            break;
        case 'd':
        case 'ArrowRight':
            turnbufferupdate("R");
            break;
    }
})

window.addEventListener('resize',(event)=>{
    neededdim = Math.min(Math.ceil(window.innerHeight*4/5),Math.ceil(window.innerWidth*4/5));
    allCanvases.height = neededdim;
    allCanvases.width = neededdim;
    snakeCanvas.height = neededdim;
    snakeCanvas.width = neededdim;
    gridCanvas.height = neededdim;
    powerCanvas.height = neededdim;
    powerCanvas.width = neededdim;
    if (!state.game.started) {
        first();
    }
    else if(state.score.causeofdeath!="alive"){
        drawgrid();
        drawSnake(state,true);
        powers(state);
    }
    else {
        if (elapsed > state.game.fpsInterval) {
            update(state);
        }
        else {
            drawgrid();
            drawSnake(state,false);
            powers(state);
        }
    }
})

restartbutton.addEventListener('click',()=> {
    state.score.maxscore=Math.max(state.score.maxscore,state.score.score)
    first()
    document.getElementById('score').style.display="none"
})