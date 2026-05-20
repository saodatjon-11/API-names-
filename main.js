let usersbox = document.querySelector("#users");
let search = document.querySelector("#search");

let allusers = [];

fetch("https://jsonplaceholder.typicode.com/users")

.then(function(response) {
  return response.json();
})

.then(function(users) {
  allusers = users
});

search.addEventListener("input", function (){
  let inputvalue = search.value.toLowerCase();

  usersbox.innerHTML ="";

  allusers.forEach(function(user){
    if(user.name.toLowerCase().includes(inputvalue)){
      let card = document.createElement("div");

      card.classList.add("card");

      card.innerHTML =`
      <h2>${user.name}</h2>
      <p>Email: ${user.email}</p>
      <p>phone: ${user.phone}</p>
      <p>city: ${user.address.city}<p>
      `;
    usersbox.appendChild(card);   
    }
  });
});