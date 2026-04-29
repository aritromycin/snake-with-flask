let allCanvases = document.getElementById("canvases");
let snakeCanvas = document.getElementById("snake-canvas");
let gridCanvas = document.getElementById("grid-canvas");
let powerCanvas = document.getElementById("power-canvas");
let snakeCtx = snakeCanvas.getContext("2d");
let gridCtx = gridCanvas.getContext("2d");
let powerCtx = powerCanvas.getContext("2d");
let sessionID
let restartbutton=document.getElementById("restart-game")
//Three canvases so we that don't have to clear and redraw the grid and powers every frame.

function initialSizing(){
    //This function is used to size the canvases initially
    //getBoundingClientRect gets the parent rectangle; allCanvases.width doesn't work as it can only set, not get.
    const rect = allCanvases.getBoundingClientRect();
    //In case the rect is a rectangle we take min.
    const size = Math.round(Math.min(rect.width, rect.height));
    if (size === 0) return;
    [snakeCanvas, gridCanvas, powerCanvas].forEach(c => {
        c.width  = size;
        c.height = size;
        c.style.width  = size + 'px';
        c.style.height = size + 'px';
        c.style.top  = '0px';
        c.style.left = '0px';
    });
}
class power{
    constructor(name,time_left=config.time.poweruptime){
        this.name=name
        this.time_left=time_left
        let free=getfree()
        //This picks a random number from range 0 to free.length, and hence picks a random free cell.
        let idx=free[Math.floor(Math.random()*free.length)]
        //As coords in free are stored like 'x,y' and not [x,y], we use split().
        //X and Y are board coordinates.
        this.X=idx.split(',').map(Number)[0];
        this.Y=idx.split(',').map(Number)[1];
        this.img=Images[this.name]
    }
    //x and y are pixel coordinates; they are functions because they should change when we resize.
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
        //Here, tail is the last cell of the snake before updating. Hence if length is increased by 1, we can just append tail.
        state.snake.body.push([tail[0],tail[1]])
        //fruitstage is used to change weightages of individual fruits.
        if(config.fruit.Fruits.indexOf(this.name)==state.powers.fruitstage-1){
            state.powers.fruitstage+=1
        }
        //This updates the image on screen on the left side bar.
        document.getElementById(config.fruit.Fruits[state.powers.fruitstage-2]).src=config.imagepaths[config.fruit.Fruits[state.powers.fruitstage-2]]
    }
}
class milkshakepower extends power{
    constructor(time_left){
        super("milkshake",time_left)
    }
    apply(state,tail){
        //Milkshake increases length by 2 cells.
        state.snake.body.push([tail[0],tail[1]])
        let free=getfree()
        //Checks if the 2nd new cell is free. If it is, then it just appends by direction.
        if(free.includes((tail[0]-state.snake.taildirection[0])+','+(tail[1]-state.snake.taildirection[1]))){
            state.snake.body.push([tail[0]-state.snake.taildirection[0],tail[1]-state.snake.taildirection[1]])
        }//If the 2nd new cell is not free, it calls tailgen().
        else{
            tailgen(state,tail)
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
            state.powers.chocolate.started=true
        }
        else{
            //Adding the duration of the previously started chocolate to the total time sped up.
            state.score.duration.spedup+=Math.floor((Date.now()-state.powers.chocolate.startTime)/1000)
        }
        document.getElementById("chocolate-timer").src = "/static/timers/timer-10.png"
        state.powers.chocolate.startTime=Date.now()
        state.powers.chocolate.count+=1
    }
}
class shawarmapower extends power{
    constructor(time_left){
        super("shawarma",time_left)
    }
    apply(state,tail){
        if(!state.powers.shawarma.started){
            state.powers.shawarma.started=true
        }
        else{
            //Adding the duration of the previously started shawarma to the total time immune.
            state.score.duration.immune+=Math.floor((Date.now()-state.powers.shawarma.startTime)/1000)
        }
        document.getElementById("shawarma-timer").src = "/static/timers/timer-10.png"
        state.powers.shawarma.startTime=Date.now()
        state.powers.shawarma.count+=1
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
    //This JSON object contains the initial configuration.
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
            fruit:209002394,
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
        head_D:"/static/snake/snake-head-down.png",
        head_U:"/static/snake/snake-head-up.png",
        head_L:"/static/snake/snake-head-left.png",
        head_R:"/static/snake/snake-head-right.png",
        head_UL:"/static/snake/snake-head-UL.png",
        head_UR:"/static/snake/snake-head-UR.png",
        head_DL:"/static/snake/snake-head-DL.png",
        head_DR:"/static/snake/snake-head-DR.png",
        head_LU:"/static/snake/snake-head-LU.png",
        head_RU:"/static/snake/snake-head-RU.png",
        head_LD:"/static/snake/snake-head-LD.png",
        head_RD:"/static/snake/snake-head-RD.png",
        corner_UL_RD:"/static/snake/corner-UL-RD.png",
        corner_UR_LD:"/static/snake/corner-UR-LD.png",
        corner_DL_RU:"/static/snake/corner-DL-RU.png",
        corner_DR_LU:"/static/snake/corner-DR-LU.png",
        body_hor:"/static/snake/body-hor.png",
        body_ver:"/static/snake/body-ver.png",
        tail_D:"/static/snake/tail-down.png",
        tail_L:"/static/snake/tail-left.png",
        tail_R:"/static/snake/tail-right.png",
        tail_U:"/static/snake/tail-up.png",
        apple:"/static/powers/apple.png",
        milkshake:"/static/powers/milkshake.png",
        shawarma:"/static/powers/shawarma.png",
        chocolate:"/static/powers/chocolate.png",
        messfood:"/static/powers/messfood.png",
        orange:"/static/powers/orange.png",
        pineapple:"/static/powers/pineapple.png",
        watermelon:"/static/powers/watermelon.png",
        dragonfruit:"/static/powers/dragonfruit.png",
    },
    headImages:["head_D","head_U","head_L","head_R","head_UL","head_UR","head_DL","head_DR","head_LU","head_RU","head_LD","head_RD","corner_UL_RD","corner_UR_LD","corner_DL_RU","corner_DR_LU"],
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
    //This JSON contains the current state of the game.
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
            startTime:0,
            count:0
        },
        shawarma:{
            time:0,
            started:false,
            startTime:0,
            count:0
        },
        fruitstage:1,
        powerdowncount:0
    },
    milestones:{
        get allfruits(){
            return state.powers.fruitstage==6
        },
        get choco25(){
            return state.powers.chocolate.count==25
        },
        get score50(){
            return state.score.score==50
        },
        get score100(){
            return state.score.score==100
        },
        get score200(){
            return state.score.score==200
        },
        get score300(){
            return state.score.score==300
        }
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
    },
    theme:{
        gridFill:'#c0edab',
        gridLines:'#0a6b1a'
    },
    achievements:{
        allFruits:0,
        choco25:0,
        score50:0,
        score100:0,
        score200:0,
        score300:0
    }
}
class achievement{
    constructor(name="noname",conds,achieved,message){
        this.name=name;
        this.conds=conds;
        this.achieved=achieved;
        this.message=message;
    }
    check() {
        //Checks all the conditions of the achievement.
        for (let i of this.conds){
            //i() because conditions are lambda functions.
            if (!i()) {
                return false;
            }
        }
        return true
    }
    display(){
        document.getElementById("achievement").innerHTML+=this.message+'<br><hr><br>'
    }
}
fetch(`${sessionID_url}`,{
    method:"POST"
})
.then(response => response.json())
.then(data => {
    state.score.sessionID='S'+(Number(data.sessionID)+1)
});//Fetches the previous sessionID and adds 1 for this sessionID.
function drawgrid(){
    gridCtx.clearRect(0,0,gridCanvas.width,gridCanvas.height);
    gridCtx.beginPath();
    gridCtx.fillStyle = state.theme.gridFill
    gridCtx.roundRect(0,0,config.board.cellsize*config.board.dimension,config.board.cellsize*config.board.dimension,config.board.cellsize/3);
    gridCtx.fill();
    gridCtx.strokeStyle = state.theme.gridLines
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
    //Resets everything when the game is started/restarted.
    state.snake.body=config.snake.initialBody.map(a=>{return [...a]}) //Takes each element of initialbody and deep copies them.
    state.score.score=state.snake.body.length-3
    state.score.duration={
        survived:0,
        immune:0,
        spedup:0
    }
    state.achievements={
        allFruits:new achievement("allfruits",[() => state.milestones.allfruits],false,"🏆<b>FRUIT BASKET</b><br>You got all the fruits!"),
        choco25:new achievement("25_chocolates",[() => state.milestones.choco25],false,"🏆<b>SWEET TOOTH</b><br>You got 25 chocolates!"),
        score50:new achievement("50_score",[() => state.milestones.score50],false,"🏆<b>HALF-CENTURY</b><br>You reached 50!"),
        score100:new achievement("100_score",[() => state.milestones.score100],false,"🏆<b>CENTURY</b><br>You reached 100!"),
        score200:new achievement("200_score",[() => state.milestones.score200],false,"🏆<b>DOUBLE-CENTURY</b><br>You reached 200!"),
        score300:new achievement("300_score",[() => state.milestones.score300],false,"🏆<b>TRIPLE-CENTURY</b><br>You reached 300!"),
    }
    state.score.bonus=0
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
    document.getElementById("chocolate-timer").src="/static/timers/timer-0.png"
    document.getElementById("shawarma-timer").src="/static/timers/timer-0.png"
    document.getElementById("apple").src="/static/miscellaneous/mystery.png"
    document.getElementById("orange").src="/static/miscellaneous/mystery.png"
    document.getElementById("pineapple").src="/static/miscellaneous/mystery.png"
    document.getElementById("watermelon").src="/static/miscellaneous/mystery.png"
    document.getElementById("dragonfruit").src="/static/miscellaneous/mystery.png"
    document.getElementById("achievement").innerText="";
    state.powers.powersOnBoard=[]
    state.score.causeofdeath='alive'
    state.powers.powerdowncount=0
    powers(state)
    snakeCtx.clearRect(0,0,snakeCanvas.width,snakeCanvas.height);
    powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height);
    drawgrid()
    drawSnake(state,false);
}
function loadImages(paths,onComplete){
    //Loads images from the given paths and, once all the images are loaded, calls onComplete().
    const images={}
    let nloaded=0
    for(let key in paths){
        images[key]=new Image()
        images[key].src=paths[key];
        images[key].onload=()=>{
            nloaded++;
            if(nloaded==Object.keys(paths).length){
                //Checks if all the images have loaded.
                onComplete()
            }
        }
    }
    return images
}
let imagesReady = false;
let Images=loadImages(config.imagepaths,() => { imagesReady = true; })
function fruitweights(fruitstage){
    //Gives weightage of fruits.
    //Each fruit is unlocked as you obtain the previous fruit.
    //The next fruit in progression is possible but has a lower probability of appearing.
    return [Math.pow(fruitstage,1),Math.pow(Math.max(fruitstage-1,0),1),Math.pow(Math.max(fruitstage-2,0),1),Math.pow(Math.max(fruitstage-3,0),1),Math.pow(Math.max(fruitstage-4,0),1)]
}
function fruit(){
    let fw=fruitweights(state.powers.fruitstage)
    let total=fw.reduce((w1,w2)=>w1+w2,0)
    //total is the sum of all elements in fw.
    let r=Math.random()*(total)
    //Geenerates a random fruit based on the weightages given by fruitstages if fruitstage is less than 5, i.e, all the fruits havent been unlocked.
    if(state.powers.fruitstage<=5){
        for(let wi=0;wi<fw.length;wi++){
            //r is a random number from 0 to total. Tf r lies in between 0 and fw[1] then 1st fruit is generated, and so on.
            if(r<fw[wi]){
                return config.fruit.Fruits[wi]
            }
            else{
                r-=fw[wi]
            }
        }
    }
    else{
        //If all the fruits have been unlocked then the probability of generating each fruit is equal
        return config.fruit.Fruits[Math.floor(Math.random()*5)]
    }    
}

function getfree(){
    //Returns all the free cells on the board.
    let free=[]
    for(let x=0;x<20;x++){
        for(let y=0;y<20;y++){
            if((state.snake.body.some(seg=>x==seg[0] && y==seg[1]))||(state.powers.powersOnBoard.some(P=>x==P.X && y==P.Y))){
                //Checks if the cell is occupied by a power or the snake.
                continue
            }
            free.push(x+","+y)
        }
    }
    return free
}
function outofbounds1(coord){
    //Checks if the given coordinate is out of bounds.
    if(coord*(19-coord)<=0){
        return true
    }
    return false
}
function tailgen(state,tail){
    if(outofbounds1(tail[0]-state.snake.taildirection[0])){
        //If the x coord is out of bounds then it checks if the cell above the previous tail is free and extends there.
        if(free.includes((tail[0]-1)+","+(tail[1]))){
            state.snake.body.push([tail[0]-1,tail[1]])
            return
        }
        //If the cell above is not free it tries to extends to the cell under the previous tail.
        else if(free.includes((tail[0]+1)+","+(tail[1]))){
            state.snake.body.push([tail[0]+1,tail[1]])
            return
        }
    }
    else if(outofbounds1(tail[1]-state.snake.taildirection[1])){
        //Similarly it tries to extend left and right.
        if(free.includes((tail[0])+","+(tail[1]+1))){
            state.snake.body.push([tail[0],tail[1]+1])
            return
        }
        else if(free.includes((tail[0])+","+(tail[1]-1))){
            state.snake.body.push([tail[0],tail[1]-1])
            return
        }
    }
    //If the 2nd new cell is not out of bounds but is occupied
    if(free.includes((tail[0]-1)+","+(tail[1]))){
        state.snake.body.push([tail[0]-1,tail[1]])
        return
    }
    else if(free.includes((tail[0]+1)+","+(tail[1]))){
        state.snake.body.push([tail[0]+1,tail[1]])
        return
    }
    else if(free.includes((tail[0])+","+(tail[1]+1))){
        state.snake.body.push([tail[0],tail[1]+1])
        return
    }
    else if(free.includes((tail[0])+","+(tail[1]-1))){
        state.snake.body.push([tail[0],tail[1]-1])
        return
    }
    //If all the cells are out of bound or occupied then adds it to the bonus score.
    state.snake.bonus++
}
function powers(state) {
    let numberofpowers=state.powers.powersOnBoard.length
    let free=getfree()
    numberofpowersneeded=Math.min(config.powers.maxpowersatonce-numberofpowers,free.length)
    for(let i=0;i<numberofpowersneeded;i++){
        //Generates as many powers as are needed
        let keys=Object.keys(config.powers.weights)
        let total=keys.reduce((sum,k)=>sum+config.powers.weights[k],0)
        let r=Math.random()*(total-state.powers.powerdowncount*config.powers.weights.messfood)
        for(let k of keys){
            if(r<config.powers.weights[k]){
                state.powers.powersOnBoard.push(new config.powers.classes[k]())
                break
            }
            else{
                r-=config.powers.weights[k]
            }
        }
        //Similar weightage logic to fruits.
    }
    drawpowers(state);
}
function drawpowers(state) {
    //Draws all the powers.
    for(let i=0;i<state.powers.powersOnBoard.length;i++){
        state.powers.powersOnBoard[i].make()
    }
}
function showscore(state) {
    document.getElementById("score").style.display='flex'
    document.getElementById("final-length").innerHTML=state.score.score
    document.getElementById("final-max-score").innerText=Math.max(state.score.score,state.score.maxscore)
    document.getElementById("final-duration").innerText=state.score.duration.survived
    document.getElementById("timestamp").innerText=state.score.timestamp
    document.getElementById("cause").innerText=state.score.causeofdeath
    fetch(`${score_url}`,{
        //Sends the score to be written into history.txt.
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(state.score)
    });
}
function scorecalc(state) {
    cancelAnimationFrame(alpha)
    state.score.duration.survived=document.getElementById("duration").innerText
    if(state.powers.chocolate.started){
        //Adds how much time the chocolate has been active to total time sped up if chocolate was active before death.
        state.score.duration.spedup+=Math.floor((Date.now()-state.powers.chocolate.startTime)/1000)
    }
    if(state.powers.shawarma.started){
        //Adds how much time the shawarma has been active to total time sped up if shawarma was active before death.
        state.score.duration.immune+=Math.floor((Date.now()-state.powers.shawarma.startTime)/1000)
    }
    document.getElementById('backdrop').style.display=''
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
    //Old things are used when we need to redraw the board upon resizing after death as we update the body to check deathcondition.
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
        //Checks if some part of the body is where the head is supposed to be.
        state.score.causeofdeath="self"
        scorecalc(state)}
    if(head[0]<0||head[0]>=20||head[1]<0||head[1]>=20){
        if(!state.powers.shawarma.started){
            //If shawarma isn't active and you go out of bounds
            state.score.causeofdeath="wall"
            scorecalc(state)
        }
        else{
            //If shawarma is active and you go out of bounds, you come out of the opposite wall.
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
            //Checks if you obtained a power and applies it and generates a new one.
            state.powers.powersOnBoard[p].apply(state,tail)
            state.powers.powersOnBoard[p].remove(state,tail)
            state.powers.powersOnBoard.splice(p,1)
            powerCtx.clearRect(0,0,powerCanvas.width,powerCanvas.height)
            powers(state);
            continue
        }
        if(state.powers.powersOnBoard[p].time_left==0){
            //Checks whether the power has stayed on board (uneaten) for its duration.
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
            //If the shawarma has been active for the time needed then shawarma is deactivated and the time is added to total time sped up.
            state.powers.shawarma.started=false
            state.score.duration.immune+=config.time.immunity.duration
        }
    }
    if(state.powers.chocolate.started){
        if((Date.now()-state.powers.chocolate.startTime)/1000>=config.time.chocolate.duration){
            //Similar to shawarma
            state.powers.chocolate.started=false
            state.score.duration.spedup+=config.time.chocolate.duration
            state.game.fpsInterval=config.time.defaultFPSinterval
        }
    }
    state.score.duration.survived=Math.floor((Date.now()-state.game.startTime)/1000)
}
function updateUI(state){
    let chocolatetime = 0
    if (state.powers.chocolate.started && (Date.now()-state.powers.chocolate.startTime)/1000 <= config.time.chocolate.duration) {
        chocolatetime = Math.ceil(config.time.chocolate.duration-(Date.now()-state.powers.chocolate.startTime)/1000)
        //Calculates how much more time the chocolate is going to be active for.
    } 
    let shawarmatime = 0
    if (state.powers.shawarma.started && (Date.now()-state.powers.shawarma.startTime)/1000 <= config.time.immunity.duration) {
        shawarmatime = Math.ceil(config.time.immunity.duration-(Date.now()-state.powers.shawarma.startTime)/1000)
        //Calculates how much more time the shawarma is going to be active for.
    } 
    document.getElementById("length").innerText=state.score.score
    document.getElementById("max-score").innerText=state.score.maxscore
    document.getElementById("duration").innerText=state.score.duration.survived
    document.getElementById("chocolate-timer").src=`/static/timers/timer-${chocolatetime}.png`
    document.getElementById("shawarma-timer").src=`/static/timers/timer-${shawarmatime}.png`
    for(let key of Object.keys(state.achievements)){
        if(state.achievements[key].check() && !state.achievements[key].achieved){
            //Checks if any achievements have been achieved yet
            //Check returns true if all conditions are true
            //achieved shows whether it has been displayed already or not
            state.achievements[key].achieved=true
            state.achievements[key].display()
        }
    }
}
function relativeDir(a,b){
    //Calculates the relative direction between two sets of coordinates a and b, and returns it as [dx,dy].
    let dx=b[0]-a[0]
    let dy=b[1]-a[1]
    //Accounts for phasing through walls if shawarma is active.
    if(dx==19) dx=-1
    if(dx==-19) dx=1
    if(dy==19) dy=-1
    if(dy==-19) dy=1
    return [dx,dy]
}
function drawSnake(state,dead) {
    //Draws the snake at each frame; if dead, it draws the snake at the moment *before* its death, i.e. without overlapping with itself or the wall.
    let turnbuffer,body,direction
    if(dead){
        //The old body is defined to be drawn.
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
        if (i == 0) {
            //Draws the head
            if(turnbuffer.length>1 && turnbuffer[0]!=turnbuffer[1]){
                //If turnbuffer length is greater than 1 and the 0th and 1st aren't equal, then it has to draw a head which is currently turning.
                //The images are named as per the directions to remove unneccesary if-else blocks.
                //The ternaries are there as the pixel-by-pixel size of all the images are not the same.
                snakeCtx.drawImage(Images["head_"+turnbuffer[0]+turnbuffer[1]],dim*curr[0]-(turnbuffer[1]=="L"? dim/3:0),dim*curr[1]-(turnbuffer[1]=="U"? dim/3:0),dim+(turnbuffer[1]=="L"? dim/3:(turnbuffer[1]=="R"? dim/3:0)),dim+(turnbuffer[1]=="U"? dim/3:(turnbuffer[1]=="D"? dim/3:0)))
            }
            else {
                //Here the head is just going in one direction.
                snakeCtx.drawImage(Images["head_"+config.directions[direction[0]+','+direction[1]]],dim*curr[0],dim*curr[1],dim,dim)
            }
            
        }
        else if (i < body.length-1){ 
            //Draws the middle segments.
            //This gets the relative direction between a segment and the segments before and after it.
            let prev=body[i-1]
            let next=body[i+1]
            let prevdir=relativeDir(curr,prev)
            let nextdir=relativeDir(curr,next)
            //Not turning.
            if(prevdir[0] == 0 && nextdir[0]==0){
                snakeCtx.drawImage(Images.body_ver,dim*curr[0],dim*curr[1],dim,dim);
            }
            else if(prevdir[1]==0 && nextdir[1]==0){
                snakeCtx.drawImage(Images.body_hor,dim*curr[0],dim*curr[1],dim,dim);
            }
            //Turning.
            else if((prevdir[0]==-1 && prevdir[1]==0 && nextdir[0]==0 && nextdir[1]==-1)||(prevdir[1]==-1 && prevdir[0]==0 && nextdir[1]==0 && nextdir[0]==-1)){
                snakeCtx.drawImage(Images.corner_DL_RU,dim*curr[0],dim*curr[1],dim,dim);
            }
            else if((prevdir[0]==-1 && prevdir[1]==0 && nextdir[0]==0 && nextdir[1]==1)||(prevdir[1]==1 && prevdir[0]==0 && nextdir[1]==0 && nextdir[0]==-1)){
                snakeCtx.drawImage(Images.corner_UL_RD,dim*curr[0],dim*curr[1],dim,dim);
            }
            else if((prevdir[0]==1 && prevdir[1]==0 && nextdir[0]==0 && nextdir[1]==1)||(prevdir[1]==1 && prevdir[0]==0 && nextdir[1]==0 && nextdir[0]==1)){
                snakeCtx.drawImage(Images.corner_UR_LD,dim*curr[0],dim*curr[1],dim,dim);
            }
            else if((prevdir[0]==1 && prevdir[1]==0 && nextdir[0]==0 && nextdir[1]==-1)||(prevdir[1]==-1 && prevdir[0]==0 && nextdir[1]==0 && nextdir[0]==1)){
                snakeCtx.drawImage(Images.corner_DR_LU,dim*curr[0],dim*curr[1],dim,dim);
            }
            // if (curr[0] == prev[0] && curr[0] == next[0]) {
            //     //if the X coord of curr prev and next are same then the vertical body is drawn
            //     snakeCtx.drawImage(Images.body_ver,dim*curr[0],dim*curr[1],dim,dim);
            // }
            // else if (curr[1] == prev[1] && curr[1] == next[1]) {
            //     //if the Y coord of curr prev and next are same then horizontal body is drawn
            //     snakeCtx.drawImage(Images.body_hor,dim*curr[0],dim*curr[1],dim,dim);
            // }
            // else if (curr[1] == prev[1] && curr[0] == next[0]) {
            //     if ((((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0)) && ((curr[1] < next[1] && !(curr[1] == 0 && next[1] == 19)) || (curr[1]==19 && next[1] == 0)))) {
            //         snakeCtx.drawImage(Images.corner_UR_LD,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            //     else if ((((curr[0] < prev[0] && !(curr[0] == 0 && prev[0] == 19)) || (curr[0]==19 && prev[0] == 0)) && ((curr[1] > next[1] && !(curr[1] == 19 && next[1] == 0)) || (curr[1]==0 && next[1] == 19)))) {
            //         snakeCtx.drawImage(Images.corner_DR_LU,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            //     else if ((((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19)) && ((curr[1] < next[1] && !(curr[1] == 0 && next[1] == 19)) || (curr[1]==19 && next[1] == 0)))) {
            //         snakeCtx.drawImage(Images.corner_UL_RD,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            //     else if ((((curr[0] > prev[0] && !(curr[0] == 19 && prev[0] == 0)) || (curr[0]==0 && prev[0] == 19)) && ((curr[1] > next[1] && !(curr[1] == 19 && next[1] == 0)) || (curr[1]==0 && next[1] == 19)))) {
            //         snakeCtx.drawImage(Images.corner_DL_RU,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            // }
            // else if (curr[0] == prev[0] && curr[1] == next[1]) {
            //     if ((((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0)) && ((curr[0] < next[0] && !(curr[0] == 0 && next[0] == 19)) || (curr[0]==19 && next[0] == 0)))) {
            //         snakeCtx.drawImage(Images.corner_UR_LD,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            //     else if ((((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19)) && ((curr[0] < next[0] && !(curr[0] == 0 && next[0] == 19)) || (curr[0]==19 && next[0] == 0)))) {
            //         snakeCtx.drawImage(Images.corner_DR_LU,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            //     else if ((((curr[1] < prev[1] && !(curr[1] == 0 && prev[1] == 19)) || (curr[1]==19 && prev[1] == 0)) && ((curr[0] > next[0] && !(curr[0] == 19 && next[0] == 0)) || (curr[0]==0 && next[0] == 19)))) {
            //         snakeCtx.drawImage(Images.corner_UL_RD,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            //     else if ((((curr[1] > prev[1] && !(curr[1] == 19 && prev[1] == 0)) || (curr[1]==0 && prev[1] == 19)) && ((curr[0] > next[0] && !(curr[0] == 19 && next[0] == 0)) || (curr[0]==0 && next[0] == 19)))) {
            //         snakeCtx.drawImage(Images.corner_DL_RU,dim*curr[0],dim*curr[1],dim,dim);
            //     }
            // }
        }
        else {
            //Draws the tail.
            let prev=body[i-1]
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
    //The main animation function.
    alpha=window.requestAnimationFrame(animate);
    now = Date.now();
    elapsed = now - then;
    updateUI(state)
    snakeCtx.clearRect(0,0,snakeCanvas.width,snakeCanvas.height)
    //The snake is drawn at every default 60FPS frame, to account for mid-frame turning.
    drawSnake(state,false);
    if (elapsed > state.game.fpsInterval) {
        //Movement/cell updation occurs only at an FPS defined by fpsInterval (either default or chocolate-induced).
        then = now - elapsed%state.game.fpsInterval;
        
        for(i=0;i<state.powers.powersOnBoard.length;i++){
            state.powers.powersOnBoard[i].time_left--
        }
        tail=state.snake.tail
        update(state,tail)
    }
}


function startanimate() {
    //This is called to start the animation when up/W, right/D or left/A are pressed at the beginning of a game. 
    state.score.timestamp=new Date(Date.now()).toISOString().replace('T','_').slice(0,19)
    state.score.username = document.getElementById("username").value;
    state.game.fpsInterval =config.time.defaultFPSinterval;
    then = Date.now();
    state.game.startTime = then;
    animate();
    //The initial powers are made.
    powers(state);
    for(let i=0;i<state.powers.powersOnBoard.length;i++){
        state.powers.powersOnBoard[i].make()
    }
}
function turnbufferupdate(s) {
    //This updates the turnbuffer, which controls the directional movements of the snake.
    if (document.getElementById('game').style.display == 'none' || document.getElementById('rules-modal').style.display == 'block') {
        //Before the game is displayed, nothing happens.
        return;
    }
    if (!state.game.started && s!='D') {
        //If the game is displayed and hasn't started, pressing directional keys other than down will cause it to start.
        state.game.started = true;
        state.snake.turnbuffer.push(s);
        //reversedirections does not mean literally the reverse direction; it just has the key-value pairs reversed from the directions dictionary.
        state.snake.nextcoords.push(config.reversedirections[s]);
        startanimate();
    }
    if(state.snake.turnbuffer[state.snake.turnbuffer.length-1]!=opposite(s) && state.snake.turnbuffer[state.snake.turnbuffer.length-1]!=s){
        //A direction is only appended to turnbuffer if the last direction in turnbuffer is not the inputted one (i.e. no repeats) or its opposite.
        state.snake.turnbuffer.push(s);
        state.snake.nextcoords.push(config.reversedirections[s]);
    }
}
function opposite(s) {
    //Returns the opposite to the direction taken as a parameter.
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
    //The event listener that converts arrow-button presses into gameplay through turnbuffer.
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
    //The event listener that changes canvas sizes dynamically when the window is resized during gameplay.
    const rect = allCanvases.getBoundingClientRect();
    const size = Math.round(Math.min(rect.width, rect.height));
    if (size === 0) return;
    [snakeCanvas, gridCanvas, powerCanvas].forEach(c => {
        c.width  = size;
        c.height = size;
        c.style.width  = size + 'px';
        c.style.height = size + 'px';
        c.style.top  = '0px';
        c.style.left = '0px';
    });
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
    //The restart button both updates the high score and resets the game.
    state.score.maxscore=Math.max(state.score.maxscore,state.score.score)
    first()
    document.getElementById('backdrop').style.display='none'
    document.getElementById('score').style.display="none"
})