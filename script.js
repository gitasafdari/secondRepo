const name = document.getElementById("name");
const chooseFood1 = document.getElementById("chooseFood1");
const quantity1 = document.getElementById("quantity1");
const price1 = document.getElementById("price1");
const chooseFood2 = document.getElementById("chooseFood2");
const quantity2 = document.getElementById("quantity2");
const price2 = document.getElementById("price2");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const output = document.getElementById("output");
const discount = document.getElementById("discount");


function calculateBill(event){
    event.preventDefault();
    let foodBill1 = quantity1.value * price1.value;
    let foodBill2 = quantity2.value * price2.value;
    let totalBill = foodBill1 + foodBill2;
    let discountBill, finalBillAfterDiscount;

    if(totalBill>1000) {
        discountBill = totalBill*discount.value)/100;
        finalBillAfterDiscount=totalBill-discountBill;
    }
    else{
        discountBill=0;
        finalBillAfterDiscount=totalBill-discount;
    }
    output.innerHTML = 
    "Customer name: "+name.value +
    "<br>Food 1"+chooseFood1.value +
    "<br>Quantity 1" + quantity1.value +
    "<br> price 2" +price1.value +
    "<br> food 2" + chooseFood2.value +
    "<br> quantity 2" + quantity2.value +
    "<br> price 2" + price2.value +
    "<br> total bill" + totalBill+
    "<br>Discount Bill"+ discountBill+
    "<br>Final Bill After Discount"+ finalBillAfterDiscount;

}

submitBtn.addEventListener("click", calculateBill);

function resetValues(){
    output.innerHTML = "";
}

resetBtn.addEventListener("click", resetvalues);
