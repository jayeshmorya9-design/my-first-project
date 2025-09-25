const dologin = document.getElementById("doLogin");
dologin.addEventListener("click", () => {
  const email = document.getElementById("loginemail").value.trim();
  const pass = document.getElementById("loginpassword").value.trim();

if(!email && !pass) {
   alert("Please enter your email and Password");
} else if (!email) {
  alert("Please enter your email");
} else if(!pass) {
  alert("Please enter your Password")
} else  {
  alert("Login successfully")
}
});

const doSignup = document.getElementById("doSignup");
doSignup.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const mobilenumber = document.getElementById("mobilenumber").value.trim();
  const email =document.getElementById("logemail").value.trim();
  const loginpass = document.getElementById("loginPass").value.trim();

  if(!username && !mobilenumber && !email && !loginpass){
    alert("Please fill the required all details")
  } else if(!username){
    alert("Please enter your Full name")
  } else if(!mobilenumber){
    alert("Please enter your Mobile Number")
  } else if(!email){
    alert("Please enter your email")
  } else if(!loginpass){
    alert("Please enter your Password")
  } else{
    alert("Ragister Successfully")
  }
}
);

const filterbutton = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".item")

filterbutton.forEach(button =>{
  button.addEventListener("click",() => {
    const category = button.getAttribute("data-category");

    item.forEach(item =>{
      const itemcategory = item.getAttribute("data-category");

      if(category === "all" || itemcategory === category){
        item.style.display = "block";
      } else{
        item.style.display = "none";
      }
    })
  })
});

const search = document.getElementById("search");
const item = document.querySelectorAll(".item");

search.addEventListener("input", () => {
  const filtertext = search.value.toLowerCase().trim();

  item.forEach(item => {
    const title = item.querySelector(".card-title").textContent.toLowerCase();

    if (title.includes(filtertext)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});

let cartcount = 0;
let totalAmount = 0;

const cartButton = document.getElementById("cartButton");
const addToCartButtons = document.querySelectorAll(".addtocart");

const totalItemsElement = document.getElementById("totalItems");
const totalAmountElement = document.getElementById("totalAmount");

addToCartButtons.forEach((addBtn) => {
  addBtn.addEventListener("click", () => {
    const card = addBtn.closest(".card");
    const priceText = card.querySelector(".card-text strong").innerText;
    const price = parseInt(priceText.replace("₹", "").trim());

    cartcount++;
    totalAmount += price;

    // Update cart button and dropdown
    cartButton.textContent = `Your cart (${cartcount})`;
    totalItemsElement.textContent = cartcount;
    totalAmountElement.textContent = totalAmount;

    // Disable Add button and add Remove button
    addBtn.classList.add("shrink-button");
    addBtn.disabled = true;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "btn btn-danger w-100 remove-button";
    addBtn.parentNode.appendChild(removeBtn);

    // Remove button logic
    removeBtn.addEventListener("click", () => {
      cartcount--;
      totalAmount -= price;

      // Update cart button and dropdown
      cartButton.textContent = `Your cart (${cartcount})`;
      totalItemsElement.textContent = cartcount;
      totalAmountElement.textContent = totalAmount;

      addBtn.classList.remove("shrink-button");
      addBtn.disabled = false;
      removeBtn.remove();
    });
  });
});

const placeOrderBtn = document.getElementById("placeOrderBtn");
const payNowBtn = document.getElementById("payNow");
const cancelPayment = document.getElementById("cancelPayment");


placeOrderBtn.addEventListener("click", () => {
  const paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
  paymentModal.show();
});


payNowBtn.addEventListener("click", () => {
  const selectedOption = document.querySelector('input[name="paymentMethod"]:checked');

  if (!selectedOption) {
    alert("Please select a payment method.");
    return;
  }

  const paymentType = selectedOption.value;
  alert(`Payment successful via ${paymentType}` );

 
  const modalEl = document.getElementById('paymentModal');
  const modalInstance = bootstrap.Modal.getInstance(modalEl);
  modalInstance.hide();

 
  document.querySelectorAll('input[name="paymentMethod"]').forEach(input => input.checked = false);
});

cancelPayment.addEventListener("click", () => {
  document.querySelectorAll('input[name="paymentMethod"]').forEach(input => input.checked = false);
});







