const url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json"

const dropDowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");

const fromCurr = document.querySelector(".from select");
const toCurr =document.querySelector(".to select");

for(let select of dropDowns){
for(currCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if(select.name==="from" && currCode === "USD"){
        newOption.selected = "selected";
    }
    else if(select.name === "to" && currCode==="INR"){
        newOption.selected="selected";
    }
    select.append(newOption);


}
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target)
    })
}


const updateFlag = (element) =>{
    let currCode = element.value
    let countryCode = countryList[currCode];
    let newSrc = `https://flagcdn.com/16x12/${countryCode.toLowerCase()}.png`
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input")
    let amtValue = BigInt(amount.value);
    if (amtValue==="" || amtValue <0){
        amtValue = 0;
        amount.value = 0;
    }

    //console.log(amtValue);
    let fROM  = fromCurr.value.toLowerCase();
    let tO = toCurr.value.toLowerCase();
    //console.log(fromCurr.value, toCurr.value)
    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fROM}.json`;
    res = await fetch(url);
    let data = await res.json();
    let rate = data[fROM][tO];
    const rateScaled = BigInt(Math.round(data[fROM][tO] * 1000));
    const result = (amtValue * rateScaled) / BigInt(1000);
    finalAmt = result
    msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`
})