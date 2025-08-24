const validPin = 1234;
const transactionData = [];

// function to get input values numbers
function getInputValueNumber(id) {
  const inputValueNumber = parseInt(document.getElementById(id).value);
  return inputValueNumber;
}
// function to get input values
function getInputValue(id) {
  const inputValue = document.getElementById(id).value;
  return inputValue;
}
// function to get innerText
function getInnerText(id) {
  const inputValueNumber = parseInt(document.getElementById(id).innerText);
  return inputValueNumber;
}

// function to set inner text
function setInnerText(value) {
  const newBalance = document.getElementById("available-balance");
  newBalance.innerText = value;
  return newBalance;
}

// function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}
// function to toggle button style
function handleButtonToggleStyle(id) {
  const formBtns = document.getElementsByClassName("form-btn");
  for (const btn of formBtns) {
    btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    btn.classList.add("border-gray-300");
  }
  document.getElementById(id).classList.remove("border-gray-300");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// logout section

document.getElementById("logout-btn").addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "./index.html";
});

// add money feature

document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bank = document.getElementById("bank").value;
    const accountNumber = getInputValueNumber("account-number");
    const addAmount = getInputValueNumber("add-amount");
    const pinNumber = getInputValueNumber("add-pin");
    const availableBalance = getInnerText("available-balance");

    if (accountNumber.length < 10) {
      alert("Please provide a valid account number");
      return;
    }
    if (pinNumber !== validPin) {
      alert("Please provide valid pin number");
      return;
    }

    const totalNewAvailableBalance = addAmount + availableBalance;
    // document.getElementById('available-balance').innerText = totalNewAvailableBalance
    setInnerText(totalNewAvailableBalance);

    const data = {
      name: "Add money",
      date: new Date().toLocaleTimeString(),
    };
    transactionData.push(data);
  });

// cashOut feature
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const availableBalance = getInnerText("available-balance");
  const withdrawAmount = getInputValueNumber("withdraw-amount");
  const agentAccountNumber = getInputValueNumber("agent-account-number");
  const pinNumber = getInputValueNumber("add-pin-withdraw");

  if (pinNumber !== validPin) {
    alert("Please provide valid pin number");
    return;
  }
  if (agentAccountNumber.length < 10) {
    alert("Please provide a valid account number");
    return;
  }
  if (withdrawAmount > availableBalance) {
    alert("insufficient balance");
    return;
  }

  const totalNewAvailableBalance = availableBalance - withdrawAmount;
  // document.getElementById('available-balance').innerText = totalNewAvailableBalance
  setInnerText(totalNewAvailableBalance);

  const data = {
    name: "Cash Out",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});

// transfer money feature
document.getElementById("transfer-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const availableBalance = getInnerText("available-balance");
  const transferAmount = getInputValueNumber("transfer-amount");
  const userAccountNumber = getInputValueNumber("user-account-number");
  const pinNumber = getInputValueNumber("add-pin-transfer");

  if (pinNumber !== validPin) {
    alert("Please provide valid pin number");
    return;
  }
  if (userAccountNumber.length < 10) {
    alert("Please provide a valid account number");
    return;
  }
  if (transferAmount > availableBalance) {
    alert("insufficient balance");
    return;
  }

  const totalNewAvailableBalance = availableBalance - transferAmount;
 
  setInnerText(totalNewAvailableBalance);


  const data = {
    name: "Transfer Money",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);

});

// get bonus section

document.getElementById("bonus-btn").addEventListener('click',function(e){
    e.preventDefault()
    alert("Sorry! Offer expired!")
})


// Pay bill feature
document.getElementById("pay-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const availableBalance = getInnerText("available-balance");
  const payAmount = getInputValueNumber("pay-amount");
  const billerAccountNumber = getInputValueNumber("biller-account-number");
  const pinNumber = getInputValueNumber("biller-pin");

  if (pinNumber !== validPin) {
    alert("Please provide valid pin number");
    return;
  }
  if (billerAccountNumber.length < 10) {
    alert("Please provide a valid account number");
    return;
  }
  if (payAmount > availableBalance) {
    alert("insufficient balance");
    return;
  }

  const totalNewAvailableBalance = availableBalance - payAmount;
 
  setInnerText(totalNewAvailableBalance);


  const data = {
    name: "Bill Pay",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);

});


// transaction button feature

document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    const transactionContainer = document.getElementById(
      "transaction-container"
    );
    transactionContainer.innerText = "";
    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = `
        <div
            class="bg-white rounded-xl p-3 flex items-center justify-between"
          >
            <div class="flex items-center">
              <div class="p-1 rounded-full bg-[#f4f5f7]">
                <img src="./assets/wallet1.png" alt="" class="mx-auto" />
              </div>
              <div class="ml-3">
                <h1>${data.name}</h1>
                <p>${data.date}</p>
              </div>
            </div>
            <div>
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
          </div>
        `;
      transactionContainer.appendChild(div);
    }
  });

// toggling feature

document
  .getElementById("add-money-button")
  .addEventListener("click", function () {
    handleToggle("add-money-parent");
    handleButtonToggleStyle("add-money-button");
  });

document.getElementById("cash-out-btn").addEventListener("click", function () {
  handleToggle("cash-out-parent");
  handleButtonToggleStyle("cash-out-btn");
});

document
  .getElementById("transfer-money-button")
  .addEventListener("click", function () {
    handleToggle("transfer-money-parent");
    handleButtonToggleStyle("transfer-money-button");
  });

document
  .getElementById("get-bonus-button")
  .addEventListener("click", function () {
    handleToggle("get-bonus-parent");
    handleButtonToggleStyle("get-bonus-button");
  });

document
  .getElementById("pay-bill-button")
  .addEventListener("click", function () {
    handleToggle("pay-bill-parent");
    handleButtonToggleStyle("pay-bill-button");
  });

document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    handleToggle("transaction-parent");
    handleButtonToggleStyle("transaction-button");
  });
