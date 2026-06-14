
document.getElementById("paymentForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const email = document.getElementById("email").value;
  const issue = document.getElementById("issue").value;

  if(name && roll && email && issue) {
    document.getElementById("responseMessage").textContent = 
      "Thank you " + name + "! Your payment issue has been submitted.";
    
    document.getElementById("paymentForm").reset();
  } else {
    document.getElementById("responseMessage").textContent = 
      "Please fill all fields before submitting.";
    document.getElementById("responseMessage").style.color = "red";
  }
});
