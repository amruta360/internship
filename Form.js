 function handleSubmit() 
        {
            let name = document.getElementById("name").value;
            let roll = document.getElementById("roll").value;
            let email = document.getElementById("email").value;
            
            if(name==="")
            {
                alert("name is mandatory");
                return false;
            }
            console.log("Name:", name);
            console.log("Roll No:", roll);
            console.log("Email:", email);

            return false; 
        }

        