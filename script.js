// Demo mode: the form no longer emails the business. To send real messages
// again, set SEND_EMAIL to true.
const SEND_EMAIL = false;

function sendMail() {
    if (!SEND_EMAIL) {
      alert("This contact form is a demo and doesn't send messages.");
      return;
    }

    let params = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value,
    };
  
    const serviceID = "service_1rhqhjm";
    const templateID = "template_851l5wj";
  
      emailjs.send(serviceID, templateID, params)
      .then(res=>{
          document.getElementById("name").value = "";
          document.getElementById("email").value = "";
          document.getElementById("message").value = "";
          console.log(res);
          alert("Your message sent successfully!!")
      })
      
      .catch(err=>console.log(err));
  
  }