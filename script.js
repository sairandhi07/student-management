document.getElementById("studentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;

    alert("Welcome " + name + "! Your form is working.");
    console.log("Name: " ,name);
    console.log("Email: ",email);
});