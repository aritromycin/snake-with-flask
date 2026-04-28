function show(shown,hidden) {
    // function to help cycle between the different "pages" located in the same html file
    document.getElementById(shown).style.display = 'block';
    document.getElementById(hidden).style.display = 'none';
    return false;
}

let checkbutton = document.getElementById("username-check");
let feedback = document.getElementById("feedback-message");


checkbutton.addEventListener('click',(event)=>{
    // what happens when user clicks the "Continue" button next to the username field
    let username = document.getElementById("username").value;
    document.getElementById("username").readOnly = true;
    if (!username) {
        // username field is left empty; in that case we don't proceed to the fetch API portion
        feedback.innerHTML = "<p style='color:red;'>Please enter a username to continue.</p>";
        return;
    }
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
})

let loginbutton = document.getElementById("login-button");
let feedback2 = document.getElementById("feedback-message-2");

loginbutton.addEventListener('click',(event)=>{
    // what happens when user clicks the "Login" button next to the password field
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if (!password) {
        feedback2.innerHTML = "<p style='color:red;'>Please enter a password to continue.</p>";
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
})

let startbutton = document.getElementById("start-game");

startbutton.addEventListener('click',(event)=>{
    document.getElementById('backdrop').style.display = 'none';
    document.getElementById('rules-modal').style.display = 'none';
})