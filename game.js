
function animate() {
    ctx.clearRect(0,0,c.width,c.height);
    for (let i=0; i <=1000; i+=50) {
        ctx.moveTo(0,i)
        ctx.lineTo(1000,i)
        ctx.stroke();
    }
    for (let i=0; i <=1000; i+=50) {
        ctx.moveTo(i,0)
        ctx.lineTo(i,1000)
        ctx.stroke();
    }
    for (i of coordlist) {
        my_x = 50*i[0] + 25;
        my_y = 50*i[1] + 25;
        ctx.beginPath();
        ctx.arc(my_x, my_y, 25, 0, 2 * Math.PI);
        ctx.stroke();
    }
    window.requestAnimationFrame(animate);
    coordlist[0] = [coordlist[0][0]+X,coordlist[0][1]+Y];
    for (let i = coordlist.length-1; i >= 1; i--) {
        coordlist[i] = coordlist[i-1];
    }
}

let c = document.getElementById("game-canvas");
let ctx = c.getContext("2d");


coordlist=[[10,10],[10,11]]
X = 0;
Y = 0;

let started = false;

document.addEventListener('keydown',(event)=> {
    switch(event.key) {
        case 'ArrowUp':
            X = 0;
            Y = -1;
            break;
        case 'ArrowDown':
            X = 0;
            Y = 1;
            break;
        case 'ArrowLeft':
            X = -1;
            Y = 0;
            break;
        case 'ArrowRight':
            X = 1;
            Y = 0;
            break;
    }
    if (!started) {
        started = true;
        animate();
    }
})
