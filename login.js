// login.js contains the logic for the login page
document.getElementById('login_btn')
        .addEventListener('click',function(){

            //get tne monlie number
            const mobile_number = document.getElementById('input_number')
            const contact_number = mobile_number.value;
            console.log(contact_number);
            //get the input pin
            const inputPin = document.getElementById('input_pin')
            const pin = inputPin.value;
            console.log(pin);
            //validate the input
            if(contact_number == '01902815960' && pin == '1234'){
                alert('Login successful');
                // window.location.replace('home.html');
                window.location.assign('home.html');

            } else {
                alert('Invalid mobile number or pin');
                return;
            }
        })

        

