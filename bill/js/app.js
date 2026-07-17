// ===========================================
// Electric Meter Billing System
// app.js
// ===========================================


// ---------- Helpers ----------

function getValue(id){

    return parseFloat(
        document.getElementById(id).value
    ) || 0;

}



function setText(id,value){

    const element =
    document.getElementById(id);

    if(element){

        element.textContent=value;

    }

}



function peso(value){

    return "₱" + Number(value).toFixed(2);

}





// ---------- Calculate Bill ----------


function calculateBill(){



    const prevMain = getValue("prevMain");
    const currMain = getValue("currMain");

    const prevSub = getValue("prevSub");
    const currSub = getValue("currSub");

    const rate = getValue("rate");



    const month =
    document.getElementById("billingMonth").value;

    const day =
    document.getElementById("billingDay").value;

    const year =
    document.getElementById("billingYear").value;




    // Validation


    if(
        currMain === 0 ||
        rate === 0
    ){

        alert("Please complete the meter reading and rate.");

        return;

    }




    if(currMain < prevMain){

        alert(
        "Current Main Reading cannot be lower than previous reading."
        );

        return;

    }



    if(currSub < prevSub){

        alert(
        "Current Sub Reading cannot be lower than previous reading."
        );

        return;

    }





    // Consumption


    const mainKwh =
    currMain - prevMain;


    const subKwh =
    currSub - prevSub;


    const houseKwh =
    mainKwh - subKwh;




    if(subKwh > mainKwh){

        alert(
        "Sub meter cannot exceed main meter consumption."
        );

        return;

    }





    // Bills


    const totalBill =
    mainKwh * rate;


    const subBill =
    subKwh * rate;


    const houseBill =
    houseKwh * rate;





    // Display


    setText(
        "mainConsumption",
        mainKwh.toFixed(2)+" kWh"
    );


    setText(
        "subConsumption",
        subKwh.toFixed(2)+" kWh"
    );


    setText(
        "houseConsumption",
        houseKwh.toFixed(2)+" kWh"
    );



    setText(
        "mainBill",
        peso(totalBill)
    );


    setText(
        "subBill",
        peso(subBill)
    );


    setText(
        "houseBill",
        peso(houseBill)
    );






    // Save History


  const billRecord = {

    month: month,
    day: day,
    year: year,

    mainKwh: mainKwh,
    subKwh: subKwh,
    houseKwh: houseKwh,

    rate: rate,

    totalBill: totalBill,
    subBill: subBill,
    houseBill: houseBill,

    dateSaved: new Date().toISOString()

};


saveHistory(billRecord);


// refresh analytics

if(typeof updateAnalytics === "function"){

    updateAnalytics();

}



    updateAnalytics();



}








// ---------- Reset ----------


function resetForm(){



const fields=[

"billingMonth",
"billingDay",
"billingYear",

"prevMain",
"currMain",

"prevSub",
"currSub",

"rate"

];



fields.forEach(id=>{


    document.getElementById(id).value="";


});




setText(
"mainConsumption",
"0 kWh"
);


setText(
"subConsumption",
"0 kWh"
);


setText(
"houseConsumption",
"0 kWh"
);



setText(
"mainBill",
"₱0.00"
);


setText(
"subBill",
"₱0.00"
);


setText(
"houseBill",
"₱0.00"
);



}







// ---------- Export ----------


function exportResults(){


const text = `

Electric Meter Billing Summary

Main Consumption:
${document.getElementById("mainConsumption").textContent}


Sub Consumption:
${document.getElementById("subConsumption").textContent}


House Consumption:
${document.getElementById("houseConsumption").textContent}



Total Bill:
${document.getElementById("mainBill").textContent}


Sub Meter Bill:
${document.getElementById("subBill").textContent}


House Bill:
${document.getElementById("houseBill").textContent}

`;



const blob =
new Blob(
[text],
{
type:"text/plain"
}
);



const link =
document.createElement("a");



link.href =
URL.createObjectURL(blob);



link.download =
"Electric_Bill_Summary.txt";



link.click();


}








// ---------- Dark Mode ----------


function applyTheme(theme){


document.body.setAttribute(
"data-theme",
theme
);



const button =
document.getElementById("themeToggle");



if(!button){

    return;

}



if(theme==="dark"){


button.innerHTML =
`
<i class="bi bi-sun-fill me-2"></i>
Light Mode
`;



}
else{


button.innerHTML =
`
<i class="bi bi-moon-stars-fill me-2"></i>
Dark Mode
`;


}



}







function initTheme(){


const saved =
localStorage.getItem("bill-theme");



const system =
window.matchMedia(
"(prefers-color-scheme: dark)"
).matches
?
"dark"
:
"light";



applyTheme(
saved || system
);


}








// ---------- Load ----------


document.addEventListener(
"DOMContentLoaded",
()=>{


initTheme();



const toggle =
document.getElementById("themeToggle");



if(toggle){


toggle.addEventListener(
"click",
()=>{


const current =
document.body.getAttribute(
"data-theme"
);



const newTheme =
current==="dark"
?
"light"
:
"dark";



localStorage.setItem(
"bill-theme",
newTheme
);



applyTheme(
newTheme
);



});


}



});