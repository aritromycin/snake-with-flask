//fetchapi shi
document.getElementById("username-search").addEventListener('click',(event) => {
    event.preventDefault()
    document.getElementById("password-div").innerHTML=`<label>Password<input type="password" id="password" name="password"></label><br>
    <button id="password-button" type="submit">Login</button>`
})
//fetchapi shi
document.getElementById("password-button").addEventListener('click',(event) => {
    event.preventDefault()
    //rules go here
})
