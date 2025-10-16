


/*
 boy == boys 
 baby == babies
 wife == wives
 baby == babies
 ox == oxen 
 sheep == sheep
 money
 trousers 
 jeans
 water
 */

 function pluralize(word){
    if(typeof word != "number"){
        word = word.toLwerCse()

        let originalWord = word

        let plainText = ["money", "jeans", "watrer", "trousers", "sheep"]

        if(plainText.includes(word)){
            console.log(word)
        }
        else if (word == "boy") {
            

        }

    }

// DOM - Document objet manipulation
//
/*
ways of selecting element from the html file 
1. getElementById()
2 getElementByClassName()
3 getElementByTagName()
4 querySelector()
5.querySelectorAll()

note: the most easiest to use is the querySelector() as its nnot resricted to a single 
format, it's universal (accept any format)
*/

let headingOne = document.querySelector("h1")

console.log(headingOne);


/* 
*************************
Lesson 21: tue 14/10/2025
*************************
*/
 // manipulating the text conten in the html tag
headingOne.textContent = "Javascript is interesting"
headingOne.innerHTML += "and also it is fun"

//using JS to style the element
headingOne.style.backgroundColor = "purple"
headingOne.style.color = "white"
headingOne.style.padding = "10px 20px"

// using JS to write an attribute
headingOne.setAttribute("class", "my heading")
headingOne.setAttribute("another", "my heading")

//using JS to remove an attribute
headingOne.removeAttribute("another")


// using JS to create html element
let famousBtn = document.createElement("button")
famousBtn.textContent = "Buy"
famousBtn.setAttribute("disabled", "true")

//make the button enabled only when the subscription status is true
let subscribe = false
if (subscribe){
    famousBtn.removeAttribute("disabled")
}

// move the element to the html file
let htmlHost = document.querySelector(".host")
htmlHost.appendChild(famousBtn)

//class work
/* create an anchor tag with the content "visit my favourite site here", fix the necessary
content, and make sure it opens on another tab then push the element to the html file so it
is visible to the user
*/

let link = document. createElement("link")
link.textContent = "visit my favourite stite"
link.setAttribute("href", "https://www.Benfore.com")
link.setAttribute("target", "black")
htmlHost.appendChild(link)

// other method
link.textContent = "visit my favourite site here"
link.href = "href", "https://www.Benfore.com"
link. target = "black"

//.. getting values from html input element
let userName = document.querySelector("#username")
let userPassord = document.querySelector("#userpassword")
let btn = document.querySelector(".btnh")

btn.addEventListener("click", (e) => {
    e.preventDefault()
    console.log(userName.Value, userPassord.Value)
})


/* 
*************************
Lesson 22: Wed 15/10/2025
*************************
*/

// event continue

btn.addEventListener("click", (e) =>{
    console.log(userName.Value, userPassord.Value)
    // database credentials
    let db_name, db_email, db_password
    db_name = "Benfore"
    db_email = "Benfore@gmail.com"
    db_password = "70891"

    // current user credentials
    let name, email, password
    name = userName.Value
    email = userEmail.Value  // fix this
    password = userPassord.Value

    // verification logic
    if (name == "" || pasword == "" || email ==""){
        alert("pls fill in the password field")
    }
    if(name === db_name && email == db_email && password == db_password){
        alert("login successfully")
        //navigate user to the nex/protected page
    }
    else{
        alert("Incorrect credentials,please try again!")
    }

})

//.. math
// console.log(Math.abs(-45))
// console.log(Math.floor(34.23))
// console.log(Math.ceil(34.23))
// console.log(Math.trunc(34.23))
// console.log(Math.random() * 100)

// sample mini project (advice/quote generator web app)
let advice_bank, advice_text, next_btn, random_index
advice_text =document.querySelector(".advice_text")
next_btn =document.querySelector(".next_btn")
advice_bank = ["eat healthy to live healthy", "alwas code", "deny all evidence even when you are caught redhanded"]














 }





