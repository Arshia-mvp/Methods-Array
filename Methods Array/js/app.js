let userForm = document.querySelector('.form');

let inputfirstname = document.querySelector('.firstnameinput');

let inputlastname = document.querySelector('.lastnameinput');

let inputage = document.querySelector('.ageinput');

let inputjob = document.querySelector('.jobinput');

let inputsport = document.querySelector('.sportinput');

let inputpostalcode = document.querySelector('.postalcodeinput');

let inputaddress = document.querySelector('.addressinput');

userForm.addEventListener("submit" , (e) => {
    
    e.preventDefault();

    let obj = {
        firstName : e.target.firstName.value,
        lastName : e.target.lastName.value,
        userAge : e.target.userAge.value,
        userJob : e.target.userJob.value,
        userSport : e.target.userSport.value,
        userPostalCode : e.target.userPostalCode.value,
        userAddress : e.target.userAddress.value
    }

    console.log(obj);
});