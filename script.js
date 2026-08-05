//your JS code here. If required.
let form=document.getElementById("form");
form.addEventListener("submit",(event)=>{
	event.preventDefault();
	let formData=new FormData(form);
	let message=
		"First Name: "+formData.get("First Name")+
		" Last Name: "+formData.get("Last Name")+
		" Phone Number: "+formData.get("Phone Number")+
		" Email ID: "+formData.get("Email ID");
	alert(message);
})