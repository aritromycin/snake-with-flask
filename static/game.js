let snakeCanvas = document.getElementById("snake-canvas");
let gridCanvas = document.getElementById("grid-canvas");
let powerCanvas = document.getElementById("power-canvas");
let snakeCtx = snakeCanvas.getContext("2d");
let gridCtx = gridCanvas.getContext("2d");
let powerCtx = powerCanvas.getContext("2d");
let sessionID
let restartbutton=document.getElementById("restart-game")
class power{
    constructor(name,time_left=config.time.poweruptime){
        this.name=name
        this.time_left=time_left
        let free=getfree()
        let idx=free[Math.floor(Math.random()*free.length)]
        this.X=idx.split(',').map(Number)[0]
        this.Y=idx.split(',').map(Number)[1]
        this.x=(this.X)*30
        this.y=(this.Y)*30
        this.img=Images[this.name]
    }
    make(){
        powerCtx.drawImage(this.img,this.x,this.y)
    }
    remove(){
    }
}
class fruitpower extends power{
    constructor(time_left){
        super(fruit(),time_left)
    }
    apply(tail){
        state.snake.body.push([tail[0],tail[1]])
    }
}
class milkshakepower extends power{
    constructor(time_left){
        super("milkshake",time_left)
    }
    apply(tail){
        state.snake.body.push([tail[0],tail[1]])
        if(outofbounds2(tail[0]-state.snake.taildirection[0],tail[1]-state.snake.taildirection[1])){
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
    apply(){
        state.game.fpsInterval=config.time.defaultFPSinterval/config.time.chocolate.multiplier
        if(!state.powers.chocolate.started){
            state.powers.chocolate.time=config.time.chocolate.duration;
            state.powers.chocolate.started=true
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
    apply(){
        //state.powers.shawarma.time=config.time.immunity.duration
        if(!state.powers.shawarma.started){
            state.powers.shawarma.time=config.time.immunity.duration;
            state.powers.shawarma.started=true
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
    apply(){
        if(state.snake.body.length>3 && state.powers.shawarma.time>config.time.immunity.duration){
                state.snake.body.pop()
            }
    }
    remove(){
        state.powers.powerdowncount--
    }
}
const config={
    board:{
        width:20,
        height:20,
        cellsize:30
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
        snake_head_down:"static/snake-head-down.png",
        snake_head_up:"static/snake-head-up.png",
        snake_head_left:"static/snake-head-left.png",
        snake_head_right:"static/snake-head-right.png",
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
        tail_down:"static/tail-down.png",
        tail_left:"static/tail-left.png",
        tail_right:"static/tail-right.png",
        tail_up:"static/tail-up.png",
        apple:"static/apple.png",
        milkshake:"static/milkshake.png",
        shawarma:"static/shawarma.png",
        chocolate:"static/chocolate.png",
        messfood:"static/messfood.png",
        orange:"static/orange.png",
        pineapple:"static/pineapple.png",
        watermelon:"static/watermelon.png",
        dragonfruit:"static/dragonfruit.png",
    },
    directions:{
        "0,-1":"up",
        "0,1":"down",
        "-1,0":"left",
        "1,0":"right"
    }
}
let state={
    snake:{
        body:[],
        direction:[],
        turnbuffer:[],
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
    gridCtx.roundRect(0,0,600,600,10);
    gridCtx.fill();
    gridCtx.strokeStyle = "#0a6b1a"
    for (let i=0; i <=600; i+=30) {
        gridCtx.beginPath()
        if (i!=0 && i!=600) {
            gridCtx.lineWidth = 0.4;
            gridCtx.moveTo(0,i)
            gridCtx.lineTo(600,i)
        }
        else if (i == 0) {
            gridCtx.lineWidth = 2;
            gridCtx.moveTo(10,1)
            gridCtx.lineTo(590,1)
        }
        else if (i == 600) {
            gridCtx.lineWidth = 2;
            gridCtx.moveTo(10,599)
            gridCtx.lineTo(590,599)
        }
        gridCtx.stroke();
    }
    for (let i=0; i <=600; i+=30) {
        gridCtx.beginPath()
        if (i!=0 && i!=600) {
            gridCtx.lineWidth = 0.4;
            gridCtx.moveTo(i,0)
            gridCtx.lineTo(i,600)
        }
        else if (i == 0) {
            gridCtx.lineWidth = 2;
            gridCtx.moveTo(1,10)
            gridCtx.lineTo(1,590)
        }
        else if (i == 600) {
            gridCtx.lineWidth = 2;
            gridCtx.moveTo(599,10)
            gridCtx.lineTo(599,590)
        }
        gridCtx.stroke();
    }
    gridCtx.lineWidth = 2;
    gridCtx.beginPath();
    gridCtx.arc(10,10,9,Math.PI,1.5*Math.PI);
    gridCtx.stroke();
    gridCtx.beginPath();
    gridCtx.arc(10,590,9,0.5*Math.PI,Math.PI);
    gridCtx.stroke();
    gridCtx.beginPath();
    gridCtx.arc(590,590,9,0,0.5*Math.PI);
    gridCtx.stroke();
    gridCtx.beginPath();
    gridCtx.arc(590,10,9,1.5*Math.PI,2*Math.PI)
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
    state.powers.fruitstage=1
    state.snake.direction=[...config.snake.initialDirection]
    state.snake.taildirection=[0,-1]
    state.snake.turnbuffer=['U']
    state.snake.nextcoords=[]
    state.game.fpsInterval=config.time.defaultFPSinterval
    document.getElementById("length").innerText=state.score.length
    document.getElementById("max-score").innerText=state.score.maxscore
    document.getElementById("duration").innerText=state.score.duration.survived
    state.powers.powersOnBoard=[]
    powers()
    snakeCtx.clearRect(0,0,snakeCanvas.width,snakeCanvas.height);
    powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height);
    drawgrid()
    for (i in state.snake.body) {
        if (i == 0) {
            snakeCtx.drawImage(Images.snake_head_up,30*state.snake.body[i][0],30*state.snake.body[i][1]);
        }
        else if(i<state.snake.body.length-1){
            snakeCtx.drawImage(Images.body_ver,30*state.snake.body[i][0],30*state.snake.body[i][1]);
        }
        else{
            snakeCtx.drawImage(Images.tail_up,30*state.snake.body[i][0],30*state.snake.body[i][1]);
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
function powers() {
    let numberofpowers=state.powers.powersOnBoard.length
    for(let i=0;i<config.powers.maxpowersatonce-numberofpowers;i++){
        console.log('came')
        let keys=Object.keys(config.powers.weights)
        let total=keys.reduce((sum,k)=>sum+config.powers.weights[k],0)
        let r=Math.random()*(total-state.powers.powerdowncount*5)
        console.log(r)
        for(let k of keys){
            if(r<config.powers.weights[k]){
                state.powers.powersOnBoard.push(new config.powers.classes[k]())
                console.log('pushed')
                break
            }
            else{
                console.log(k)
                r-=config.powers.weights[k]
            }
        }
    }
    for(let i=0;i<state.powers.powersOnBoard.length;i++){
        state.powers.powersOnBoard[i].make()
        console.log("made")
    }
}
async function showscore() {
    document.getElementById("score").style.display=''
    document.getElementById("final-length").innerHTML=state.score.score
    await fetch(`${score_url}`,{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(state.score)
    });

    let response=await fetch(`${scoreboard_url}`,{method:'POST'});
    let prevscore=await response.json();
    state.score.maxscore=prevscore.maxscore
    //scores.maxscore=prevscore.maxscore
}
function scorecalc() {
    state.score.duration.survived=Math.floor((Date.now()-state.game.startTime)/1000)
    cancelAnimationFrame(alpha)
    document.getElementById('score').style.display=''
    showscore()
}
function update() {
    updateSnake()
    handleCollisions()
    handlePowers()
    updateTimers()
}
function updateSnake(){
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
function handleCollisions(){
    head=state.snake.head
    if(state.snake.body.slice(1).some(x => x[0]==head[0] && x[1]==head[1])){
        state.score.causeofdeath="self"
        scorecalc()}
    if(head[0]<0||head[0]>=20||head[1]<0||head[1]>=20){
        if(!state.powers.shawarma.started){
            state.score.causeofdeath="wall"
            scorecalc()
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
function handlePowers(tail){
    head=state.snake.head
    for(let p=state.powers.powersOnBoard.length-1;p>=0;p--){
        if(state.powers.powersOnBoard[p].X==head[0] && state.powers.powersOnBoard[p].Y==head[1]){
            state.powers.powersOnBoard[p].apply(tail)
            state.powers.powersOnBoard[p].remove(tail)
            state.powers.powersOnBoard.splice(p,1)
            powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height)
            powers();
            continue
        }
        if(state.powers.powersOnBoard[p].time_left==0){
            state.powers.powersOnBoard[p].remove(tail)
            state.powers.powersOnBoard.splice(p,1)
            powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height)
            powers();
        }
    }
}
function updateTimers() {
    if(state.powers.shawarma.started){
        if((Date.now()-state.powers.shawarma.startTime)/1000>=config.time.immunity.duration){
            state.powers.shawarma.started=false
            state.score.duration.immune+=config.time.immunity.duration
        }
    }
    if(state.powers.chocolate.started){
        if((Date.now()-state.powers.chocolate.startTime)/1000>=config.time.chocolate.duration){
            state.powers.chocolate.started=false
            state.score.duration.chocolate+=config.time.immunity.duration
            state.game.fpsInterval=config.time.defaultFPSinterval
        }
    }
    state.score.duration.survived=Math.floor((Date.now()-state.game.startTime)/1000)
}
function updateUI(){
    document.getElementById("length").innerText=state.score.score
    document.getElementById("max-score").innerText=state.score.maxscore
    document.getElementById("duration").innerText=state.score.duration.survived
}
function animate() {
    alpha=window.requestAnimationFrame(animate);
    now = Date.now();
    elapsed = now - then;
    updateUI()
    snakeCtx.clearRect(0,0,snakeCanvas.width,snakeCanvas.height)
    for (i in state.snake.body) {
        i=Number(i)
        let curr=state.snake.body[i]
        let prev=state.snake.body[i-1]
        let next=state.snake.body[i+1]
        if (i == 0) {
            if(state.snake.turnbuffer.length>1 && state.snake.turnbuffer[0]!=state.snake.turnbuffer[1]){
                snakeCtx.drawImage(Images["snake_head_"+state.snake.turnbuffer[0]+state.snake.turnbuffer[1]],30*curr[0]-(state.snake.turnbuffer[1]=="L"? 10:0),30*curr[1]-(state.snake.turnbuffer[1]=="U"? 10:0))}
            else {
                snakeCtx.drawImage(Images["snake_head_"+config.directions[state.snake.direction[0]+','+state.snake.direction[1]]],30*curr[0],30*curr[1])
            }
            
        }
        else if (i < state.snake.body.length-1){
            if (curr[0] == prev[0] && curr[0] == next[0]) {
                snakeCtx.drawImage(Images.body_ver,30*curr[0],30*curr[1]);
            }
            else if (curr[1] == prev[1] && curr[1] == next[1]) {
                snakeCtx.drawImage(Images.body_hor,30*curr[0],30*curr[1]);
            }
            else if (curr[1] == prev[1] && curr[0] == next[0]) {
                if ((((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0)) && ((curr[1] < next[1] && !(curr[1] == 0 && next[1] == 19)) || (curr[1]==19 && next[1] == 0)))) {
                    snakeCtx.drawImage(Images.corner_UR_LD,30*curr[0],30*curr[1]);
                }
                else if ((((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0)) && ((curr[1] > next[1] && !(curr[1] == 19 && next[1] == 0)) || (curr[1]==0 && next[1] == 19)))) {
                    snakeCtx.drawImage(Images.corner_DR_LU,30*curr[0],30*curr[1]);
                }
                else if ((((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19)) && ((curr[1] < next[1] && !(curr[1] == 0 && next[1] == 19)) || (curr[1]==19 && next[1] == 0)))) {
                    snakeCtx.drawImage(Images.corner_UL_RD,30*curr[0],30*curr[1]);
                }
                else if ((((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19)) && ((curr[1] > next[1] && !(curr[1] == 19 && next[1] == 0)) || (curr[1]==0 && next[1] == 19)))) {
                    snakeCtx.drawImage(Images.corner_DL_RU,30*curr[0],30*curr[1]);
                }
            }
            else if (curr[0] == prev[0] && curr[1] == next[1]) {
                if ((((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0)) && ((curr[0] < next[0] && !(curr[0] == 0 && next[0] == 19)) || (curr[0]==19 && next[0] == 0)))) {
                    snakeCtx.drawImage(Images.corner_UR_LD,30*curr[0],30*curr[1]);
                }
                else if ((((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19)) && ((curr[0] < next[0] && !(curr[0] == 0 && next[0] == 19)) || (curr[0]==19 && next[0] == 0)))) {
                    snakeCtx.drawImage(Images.corner_DR_LU,30*curr[0],30*curr[1]);
                }
                else if ((((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0)) && ((curr[0] > next[0] && !(curr[0] == 19 && next[0] == 0)) || (curr[0]==0 && next[0] == 19)))) {
                    snakeCtx.drawImage(Images.corner_UL_RD,30*curr[0],30*curr[1]);
                }
                else if ((((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19)) && ((curr[0] > next[0] && !(curr[0] == 19 && next[0] == 0)) || (curr[0]==0 && next[0] == 19)))) {
                    snakeCtx.drawImage(Images.corner_DL_RU,30*curr[0],30*curr[1]);
                }
            }
        }
        else {
            if (((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0))) {
                snakeCtx.drawImage(Images.tail_down,30*curr[0],30*curr[1]);
                state.snake.taildirection=[0,1]
            }
            if (((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19))) {
                snakeCtx.drawImage(Images.tail_up,30*curr[0],30*curr[1]);
                state.snake.taildirection=[0,-1]
            }
            if (((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19))) {
                snakeCtx.drawImage(Images.tail_left,30*curr[0],30*curr[1]);
                state.snake.taildirection=[-1,0]
            }
            if (((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0))) {
                snakeCtx.drawImage(Images.tail_right,30*curr[0],30*curr[1]);
                state.snake.taildirection=[1,0]
            }
        }
    }
    if (elapsed > state.game.fpsInterval) {
        then = now - elapsed%state.game.fpsInterval;
        
        for(i=0;i<state.powers.powersOnBoard.length;i++){
            state.powers.powersOnBoard[i].time_left--
        }
        updateTimers()
        tail=state.snake.tail
        updateSnake()
        handleCollisions()
        handlePowers(tail)
    }
}


function startanimate() {
    state.score.timestamp=new Date(Date.now()).toISOString().replace('T','_').slice(0,19)
    state.score.username = document.getElementById("username").value;
    state.game.fpsInterval =config.time.defaultFPSinterval;
    then = Date.now();
    state.game.startTime = then;
    animate();
    powers();
    for(let i=0;i<state.powers.powersOnBoard.length;i++){
        state.powers.powersOnBoard[i].make()
    }
}

document.addEventListener('keydown',(event)=> {
    switch(event.key) {
        case 'w':
        case 'ArrowUp':
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if (!state.game.started) {
                state.game.started = true;
                state.snake.turnbuffer.push('U');
                state.snake.nextcoords.push([0,-1]);
                startanimate();
            }
            if(state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="D" && state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="U"){
                state.snake.turnbuffer.push("U");
                state.snake.nextcoords.push([0,-1]);
            }
            break;
        case 's':
        case 'ArrowDown':
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if(state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="U" && state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="D"){
                state.snake.turnbuffer.push("D");
                state.snake.nextcoords.push([0,1]);
            }
            break;
        case 'a':
        case 'ArrowLeft':
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if (!state.game.started) {
                state.game.started = true;
                state.snake.turnbuffer.push('L');
                state.snake.nextcoords.push([-1,0]);
                startanimate();
            }
            if(state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="R" && state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="L"){
                state.snake.turnbuffer.push("L");
                state.snake.nextcoords.push([-1,0]);
            }
            break;
        case 'd':
        case 'ArrowRight':
            if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
                break;
            }
            if (!state.game.started) {
                state.game.started = true;
                state.snake.turnbuffer.push('R');
                state.snake.nextcoords.push([1,0]);
                startanimate();
            }
            if(state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="L" && state.snake.turnbuffer[state.snake.turnbuffer.length-1]!="R"){
                state.snake.turnbuffer.push("R");
                state.snake.nextcoords.push([1,0]);
            }
            
            break;
    }/*
    locked=true;
    setTimeout(()=>{
        locked=false;
    },state.game.fpsInterval)*/
})


restartbutton.addEventListener('click',()=> {
    first()
    document.getElementById('score').style.display="none"
})