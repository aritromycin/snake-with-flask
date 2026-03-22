function show(shown,hidden) {
    document.getElementById(shown).style.display = 'block';
    document.getElementById(hidden).style.display = 'none';
    return false;
}

let checkbutton = document.getElementById("username-check");
let feedback = document.getElementById("feedback-message");

checkbutton.addEventListener('click',(event)=>{
    let username = document.getElementById("username");
    if (!username) {
        feedback.innerHTML = "<p style='color:red;'>Please enter a username to continue.</p>";
    }
    fetch(`${username_check_url}`,{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({username: username})
    })
    .then(response => response.json())
    .then(data => {
        if (data.status == "existing") {
            feedback.innerHTML = `<p style='color:green;'>Welcome back, ${username}!</p>`;
        }
        else {
            feedback.innerHTML = `<p style='color:green;'>Welcome, ${username}. Enter a password to create your account.</p>`
        }
    })

})