
//cashout.js ar machine create cashout logice
document.getElementById('cashout_btn').addEventListener('click',function(){

  //get the amount to cachout from the input field
  const cashoutNumber = getValueFormInput('cashout_number');
  if(cashoutNumber.length !== 11){
    alert('pleadse enter a valid phone number');
    return;
  }


  //get the amount to cashout from the input field
  const cashoutAmont = getValueFormInput('cashout_amount');
  console.log('Cashout Number:', cashoutNumber);


    // get current balance
    const currentBalance = getBalance();

    //new balance 
    const newBalance = currentBalance - Number(cashoutAmont);

    //new balance should not be less then 0 
    if(newBalance < 100){
        alert('insufficient balance');
        return
    }
    console.log('New Balance:',newBalance);

    //pin verification
    const pin = getValueFormInput('cashout_pin');
    if(pin ==='1111'){
        alert('cashout successful');

        //updete the balance on he page
       setBalance(newBalance);


       
       // 1-history_container ke shore niya ashbo 
      const history = document.getElementById('history_container');
      // 2-new div create korbo 
      const newHistory = document.createElement('div');
      // 3-new div e innerHtml set korbo 
      newHistory.innerHTML =`
      
    <div class="card bg-base-100 shadow-sm border border-slate-200 p-4 rounded-xl">
        <div class="flex justify-between items-center">
            <div>
                <h3 class="font-bold text-success">Cashout Successful</h3>
                <p class="text-xs text-slate-500">cashoutNumber:${cashoutNumber} | Amount: ${cashoutAmont}</p>
                <p class="text-[10px] text-slate-400">${new Date().toLocaleString()}</p>
            </div>
            <div class="text-lg font-bold text-success">${cashoutAmont}tk</div>
        </div>
    </div>
`;
  

        // 4-hishistory_container e append korbo 
        history.append(newHistory);
    

        document.getElementById('cashout_number').value = '';
        document.getElementById('cashout_amount').value = '';
        document.getElementById('cashout_pin').value = '';
        return;

    } else{
        alert('invalid pin');
        return;
       }



})


// document.getElementById('cashout_btn')
//         .addEventListener('click',function(){

//             //get the amount to cachout from the input field
//             const cashoutNumberInput = document.getElementById('cashout_number');
//             const cashoutNumber = cashoutNumberInput.value;
//             console.log('cashout number:', cashoutNumber);
            
//             // validate the input
//             if(cashoutNumber.length !== 11){
//                 alert('pleadse enter a valid phone number');
//                 return;
//             }
            
//             //get the amount to cashout from the input field
//             const cashoutAmontInput = document.getElementById('cashout_amount');
//             const cashoutAmount = cashoutAmontInput.value;
//             console.log('cashout amount:', cashoutAmount);

//                 // get current balance
//                 const balanceElement = document.getElementById('blance');

//                 // const currentBalance = parseFloat(balanceElement.textContent);
//                 const currentBalance = balanceElement.innerText;
//                 console.log('current blance:', currentBalance)

//                 //culculate the new blance after cashout
//                 const newBalance = Number(currentBalance) - Number(cashoutAmount);
                
//                 //new balance should not be less than 0
//                 if(newBalance < 0){
//                     alert('insufficient balance');
//                     return;
//                 }
//                 console.log('new blance :', newBalance);

//                 //pin verification 
//                 const cashoutPinInput = document.getElementById('cashout_pin');
//                 const cashoutPin = cashoutPinInput.value;
//                 console.log('cashoutPin:',cashoutPin);
//                 if(cashoutPin ==='1234'){
//                     alert('cashout successful');
//                     //update the balance on the page 
//                     balanceElement.innerText =newBalance;
//                     cashoutNumberInput.value = '';
//                     cashoutAmontInput.value = '';
//                     cashoutPinInput.value = '';
//                     return;

//                 }

                
        

//         })