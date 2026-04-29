function show(shown,hidden) {
    // function to help cycle between the different "pages" located in the same html file
    document.getElementById(shown).style.display = 'block';
    document.getElementById(hidden).style.display = 'none';
    return false;
}

let checkbutton = document.getElementById("username-check");
let feedback = document.getElementById("feedback-message");


function usernameCheck(){
    // what happens when user clicks the "Continue" button next to the username field
    let username = document.getElementById("username").value;
    
    if (!username) {
        // username field is left empty; in that case we don't proceed to the fetch API portion
        feedback.innerHTML = "<p style='color:red;'>Please enter a username to continue.</p>";
        return;
    }
    else if (username.indexOf(',')>=0){
        document.getElementById("username").value = "";
        feedback.innerHTML = "<p style='color:red;'>Username cannot contain a comma (,). </p>";
        return;
    }
    document.getElementById("username").readOnly = true;
    fetch(`${username_check_url}`,{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({username: username})
    }) // sending POST request to the username checking URL (without reloading the page)
    .then(response => response.json())
    .then(data => {
        if (data.status == "existing") {
            feedback.innerHTML = `<p style='color:green;'>Welcome back, <b>${username}</b>!</p>`;
        }
        else {
            feedback.innerHTML = `<p style='color:green;'>Welcome, <b>${username}</b>. Enter a password to create your account.</p>`
        }
    }) // when username is entered, checks using app.py whether or not it is present in the user_data.txt
    .then(() => {
        document.getElementById("password-box").style.display = 'flex';
    });
}

function passwordCheck(){
    // what happens when user clicks the "Login" button next to the password field
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if (!password) {
        feedback2.innerHTML = "<p style='color:red;'>Please enter a password to continue.</p>";
        return;
    }
    else if (password.indexOf(',')>=0){
        document.getElementById("password").value = "";
        feedback2.innerHTML = "<p style='color:red;'>Password cannot contain a comma (,). </p>";
        return;
    }
    fetch(`${password_check_url}`,{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({username: username, password: password})
    }) // sending POST request to the username checking URL (without reloading the page)
    .then(response => response.json())
    .then(data => {
        if (data.status == "login_successful") {
            feedback2.innerHTML = `<p style='color:green;'>Login successful! Redirecting to game.</p>`;
            // setTimeout(show,500,"rules-modal","login");
            // setTimeout(show,500,"game","login");
            // initialSizing()
            setTimeout(() => {
                show("backdrop","login");
                show("rules-modal", "login");
                show("game", "login");
                initialSizing();
                if (imagesReady) first();
                }, 500)
        }
        else if (data.status == "new_account") {
            feedback2.innerHTML = `<p style='color:green;'>Account creation successful! Redirecting to game.</p>`;
            // setTimeout(show,500,"rules-modal","login");
            // setTimeout(show,500,"game","login");
            // initialSizing()
            setTimeout(() => {
                show("backdrop","login");
                show("rules-modal", "login");
                show("game", "login");
                initialSizing();
                if (imagesReady) first();
                }, 500)
        }
        else {
            feedback2.innerHTML = `<p style='color:red;'>Incorrect password. Try again.</p>`
            document.getElementById("password").value = "";
        }
    }); // when username is entered, checks using app.py whether or not it is present in the user_data.txt
}

function gameStart(){
    document.getElementById('backdrop').style.display = 'none';
    document.getElementById('rules-modal').style.display = 'none';
}

checkbutton.addEventListener('click',(event)=>{
    usernameCheck();
})

let loginbutton = document.getElementById("login-button");
let feedback2 = document.getElementById("feedback-message-2");

loginbutton.addEventListener('click',(event)=>{
    passwordCheck();
})

let classic = document.getElementById("classic");
let tropical = document.getElementById("tropical");
let tropical_night = document.getElementById("tropical-night");
let planets = document.getElementById("planets");

classic.addEventListener('click',(event)=>{
    event.preventDefault();
    document.getElementById('body').style.backgroundImage = 'url(/static/miscellaneous/bg_classic.jpg)';
    document.getElementById('game-header').style.color = '#000000';
    document.getElementById('current-score').style.backgroundColor = '#ffffff';
    document.getElementById('timer-field').style.backgroundColor = '#ffffff';
    document.getElementById('rules-modal').style.backgroundColor = '#065c24';
    document.getElementById('score').style.backgroundColor = '#065c24';
    state.theme.gridFill = '#c0edab';
    state.theme.gridLines = '#025e22';
    document.getElementById('classic').style.border = '2px solid black'
    document.getElementById('tropical-night').style.border = '';
    document.getElementById('tropical').style.border = '';
    drawgrid();
})

tropical.addEventListener('click',(event)=>{
    event.preventDefault();
    document.getElementById('body').style.backgroundImage = 'url(/static/miscellaneous/bg_tropical.jpg)';
    document.getElementById('game-header').style.color = '#000000';
    document.getElementById('current-score').style.backgroundColor = '#ffffff';
    document.getElementById('timer-field').style.backgroundColor = '#ffffff';
    document.getElementById('rules-modal').style.backgroundColor = '#0e4241';
    document.getElementById('score').style.backgroundColor = '#0e4241';
    document.getElementById('tropical').style.border = '2px solid black'
    document.getElementById('tropical-night').style.border = '';
    document.getElementById('classic').style.border = '';
    state.theme.gridFill = '#29f2db';
    state.theme.gridLines = '#0d9e8d';
    drawgrid();
})

tropical_night.addEventListener('click',(event)=>{
    document.getElementById('body').style.backgroundImage = 'url(/static/miscellaneous/bg_tropical_night.jpg)';
    document.getElementById('game-header').style.color = '#fcfbd2';
    document.getElementById('current-score').style.backgroundColor = '#ddd3f5';
    document.getElementById('timer-field').style.backgroundColor = '#ddd3f5';
    document.getElementById('rules-modal').style.backgroundColor = '#360e87';
    document.getElementById('score').style.backgroundColor = '#360e87';
    document.getElementById('tropical-night').style.border = '2px solid black'
    document.getElementById('tropical').style.border = '';
    document.getElementById('classic').style.border = '';
    state.theme.gridFill = '#b497f7';
    state.theme.gridLines = '#58487d';
    drawgrid();
})

let startbutton = document.getElementById("start-game");

startbutton.addEventListener('click',(event)=>{
    gameStart();
})

document.addEventListener('keydown',(event)=>{
    console.log(document.getElementById("rules-modal").style.display)
    if (event.key=='Enter'){
        if (document.getElementById("password-box").style.display == 'none'){
            usernameCheck();
        }
        else if (document.getElementById("password-box").style.display == 'flex'){
            passwordCheck();
        }
        else if (document.getElementById("rules-modal").style.display == 'block'){
            gameStart();
        }
    }
})