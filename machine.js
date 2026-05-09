//machine id generator

function getValueFormInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log('input value:',value);
    return value;
}


//balance update logic 
//getBalance: আপনার বর্তমান ব্যালেন্স কত আছে সেটা স্ক্রিন থেকে পড়ার জন্য ওই ID-টি ব্যবহার করছে।

function getBalance(){
    const balanceElement = document.getElementById('blance');
    const balance = balanceElement.innerText;
    console.log('current balance:',Number(balance));
    return Number(balance);
}


//setBalance function 
//setBalance: টাকা যোগ করার পর নতুন ব্যালেন্সটি স্ক্রিনে দেখানোর জন্য (আপডেট করার জন্য) ওই একই জায়গাই ব্যবহার করছে।

function setBalance(value){
    const balanceElement = document.getElementById('blance');
    balanceElement.innerText = value;
}




//generate machine id
function showOnly(id){
    const addmoney = document.getElementById('add_money');
    const cashout = document.getElementById('cashout');
    const history = document.getElementById('History');

    // ধাপ ১: আগে যা খোলা ছিল সব লুকিয়ে ফেলা (Hide All)
    addmoney.classList.add('hidden');
    cashout.classList.add('hidden');
    history.classList.add('hidden');

    // ধাপ ২: আপনি যেটাকে দেখতে চান সেটাকে দেখানো (Show Selected)
    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}


  
