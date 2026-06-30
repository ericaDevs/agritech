document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const userName = document.getElementById("name").value;
    const userEmail = document.getElementById("email").value;
    const userMessage = document.getElementById("UserMessage").value;
    const dialogBox = document.getElementById("messageDialog");
    const dialogText = dialogBox.querySelector("p");
    
    if (!userName || !userEmail || !userMessage) {
        elert("Missing required field")
        return;
    }
    else {
        alert("Message sent successfully!")
        document.getElementById("contactForm").reset();
    }

    // const messageDetails = {userName, userEmail, userMessage}
    // const response = await fetch("/contacting", {
    //     method : "POST",
    //     headers : {"Content-Type" : "application/json"},
    //     body : JSON.stringify(messageDetails)
    // });

    // const data = await response.json()
    // dialogText.textContent = data.message
    // dialogBox.showModal()
})

document.getElementById("closeDialog").addEventListener("click", () => {
    document.getElementById("messageDialog").close();
    document.getElementById("contactForm").reset();
});