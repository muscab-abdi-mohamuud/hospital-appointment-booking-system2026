// NAVIGATION
const sections = document.querySelectorAll("section");
function showSection(id){
    sections.forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// Store appointments
const appointments = [];
const form = document.getElementById("appointmentForm");
const messageDiv = document.getElementById("message");
const printDiv = document.getElementById("printData");

form.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const age = parseInt(document.getElementById("age").value.trim());
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;

    messageDiv.className = "";
    printDiv.style.display = "none";
    printDiv.innerHTML = "";

    // Check all fields
    if(!name || !age || !phone || !email || !department){
        messageDiv.textContent = "Please fill out all fields!";
        messageDiv.classList.add("error");
        return;
    }

    // Name must start with capital
    if(name[0] !== name[0].toUpperCase()){
        messageDiv.textContent = "Name must start with a capital letter!";
        messageDiv.classList.add("error");
        return;
    }

    // Age 15-40
    if(age < 15 || age > 40){
        messageDiv.textContent = "Age must be between 15 and 40!";
        messageDiv.classList.add("error");
        return;
    }

    // Phone must start with 61,62,68,77
    if(!phone.startsWith("61") && !phone.startsWith("62") && !phone.startsWith("68") && !phone.startsWith("77")){
        messageDiv.textContent = "Phone must start with 61, 62, 68, or 77!";
        messageDiv.classList.add("error");
        return;
    }

    // Phone length 8 digits
    if(phone.length !== 8){
        messageDiv.textContent = "Phone number must be 8 digits!";
        messageDiv.classList.add("error");
        return;
    }

    // Email must contain at least one number
    if(!/\d/.test(email)){
        messageDiv.textContent = "Email must contain at least in numbers!";
        messageDiv.classList.add("error");
        return;
    }

    // Save up to 20 appointments
    if(appointments.length < 20){
        appointments.push({name, age, phone, email, department});
    } else {
        messageDiv.textContent = "You have reached the maximum of 20 entries!";
        messageDiv.classList.add("error");
        return;
    }

    // Success
    messageDiv.textContent = "Appointment saved successfully!";
    messageDiv.classList.add("success");

    // Display all appointments
    printDiv.innerHTML = "<h4>Appointment Details:</h4>";
    appointments.forEach((app, index) => {
        printDiv.innerHTML += `
<p><strong>#${index+1}</strong></p>
<p><strong>Name:</strong> ${app.name}</p>
<p><strong>Age:</strong> ${app.age}</p>
<p><strong>Phone:</strong> ${app.phone}</p>
<p><strong>Email:</strong> ${app.email}</p>
<p><strong>Department:</strong> ${app.department}</p>
<hr>
        `;
    });

    printDiv.style.display = "block";
    form.reset();
});