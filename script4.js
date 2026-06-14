
/* HERO BUTTON */

function showMessage(){

    alert("Welcome To OfficeCare Website");

}

/* ISSUE SUBMIT */

function submitIssue(){

    let employee =
    document.getElementById("employee").value;

    let problem =
    document.getElementById("problem").value;

    if(employee === "" || problem === ""){

        alert("Please fill all details");

        return;

    }

    document.getElementById("issueMsg").innerHTML =
    "Issue Submitted Successfully!";

}

/* CONTACT MESSAGE */

function contactMessage(){

    document.getElementById("contactMsg").innerHTML =
    "Message Sent Successfully!";

}