 document.getElementById('add_money_btn')
 .addEventListener('click',function(){
    //get the amount to add from the input field
    const bankAccont = getValueFormInput('add_monay_bank')
    if(bankAccont =='Select A Bank'){
      alert('please select a bank');
      return;
    }

    //get bnank account number
    const accon = getValueFormInput('add_money_number');
    if(accon.length !== 11){
      alert('please enter a valid account number');
      return;
    }

    //get amount 
    const amount = getValueFormInput('add_money_amount');
    const carrantBalance = getBalance();
    const newBalance = carrantBalance + Number(amount);

    //pin verification 
    const pin = getValueFormInput('add_money_pin');
    if(pin =='1111'){
      alert(`add money successful,
        ${bankAccont}
         at ${new Date()}`);
      setBalance(newBalance);

      // 1-history_container ke shore niya ashbo 
      const history = document.getElementById('history_container');

      // 2-new div create korbo 
      const newHistory = document.createElement('div');

      // 3-new div e innerHtml set korbo 
       newHistory.innerHTML = `
    <div class="card bg-base-100 shadow-sm border border-slate-200 p-4 rounded-xl">
        <div class="flex justify-between items-center">
            <div>
                <h3 class="font-bold text-success">Add Money Successful</h3>
                <p class="text-xs text-slate-500">${bankAccont} | Acc: ${accon}</p>
                <p class="text-[10px] text-slate-400">${new Date().toLocaleString()}</p>
            </div>
            <div class="text-lg font-bold text-success">${amount}tk</div>
        </div>
    </div>
`;







      // newHistory.innerHTML = `<div class="Transaction_card p-5 bg-base-100">
      //  add money successful,
      //   ${bankAccont},acc-on ${accon}
      //    at ${new Date()}
      //   </div>
      // `;

      // 4-hishistory_container e append korbo 
      history.append(newHistory);


        document.getElementById('add_monay_bank').value = '';
        document.getElementById('add_money_amount').value = '';
        document.getElementById('add_money_pin').value = '';
        return;

    }else{
      alert("invalid pin");
      return;
    }



   

 })
