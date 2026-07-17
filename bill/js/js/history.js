// =====================================
// Electric Meter Billing System
// analytics.js
// =====================================


let consumptionChart = null;
let billChart = null;





// ---------- Get History ----------


function getHistory(){


    return JSON.parse(

        localStorage.getItem("billingHistory")

    ) || [];


}








// ---------- Clear History ----------


function clearHistory(){


    if(confirm("Delete all billing history?")){


        localStorage.removeItem(
            "billingHistory"
        );


        loadHistory();

        updateAnalytics();


    }


}









// ---------- Update Analytics ----------


function updateAnalytics(){



const history =
getHistory();





if(history.length === 0){


resetAnalytics();

drawCharts();


return;


}







const highestBill =

history.reduce(

(a,b)=>

a.totalBill > b.totalBill

?

a

:

b

);






const highestMain =

history.reduce(

(a,b)=>

a.mainKwh > b.mainKwh

?

a

:

b

);






const highestSub =

history.reduce(

(a,b)=>

a.subKwh > b.subKwh

?

a

:

b

);






const highestHouse =

history.reduce(

(a,b)=>

a.houseKwh > b.houseKwh

?

a

:

b

);







setAnalytics(

"highestBillMonth",

highestBill.month || "-"

);



setAnalytics(

"highestBillValue",

"₱"+Number(highestBill.totalBill)
.toFixed(2)

);







setAnalytics(

"highestMainMonth",

highestMain.month || "-"

);



setAnalytics(

"highestMainValue",

Number(highestMain.mainKwh)
.toFixed(2)
+" kWh"

);







setAnalytics(

"highestSubMonth",

highestSub.month || "-"

);



setAnalytics(

"highestSubValue",

Number(highestSub.subKwh)
.toFixed(2)
+" kWh"

);







setAnalytics(

"highestHouseMonth",

highestHouse.month || "-"

);



setAnalytics(

"highestHouseValue",

Number(highestHouse.houseKwh)
.toFixed(2)
+" kWh"

);







drawCharts();



}










// ---------- Set Text ----------


function setAnalytics(id,value){


const element =
document.getElementById(id);



if(element){

element.innerText=value;

}


}









// ---------- Reset Analytics ----------


function resetAnalytics(){



const values = {


highestBillMonth:"-",

highestBillValue:"₱0.00",


highestMainMonth:"-",

highestMainValue:"0 kWh",


highestSubMonth:"-",

highestSubValue:"0 kWh",


highestHouseMonth:"-",

highestHouseValue:"0 kWh"



};





Object.keys(values)
.forEach(id=>{


setAnalytics(
id,
values[id]
);


});



}










// ---------- Charts ----------


function drawCharts(){



const history =
getHistory();




const consumptionCanvas =
document.getElementById(
"consumptionChart"
);



const billCanvas =
document.getElementById(
"billChart"
);




if(
!consumptionCanvas ||
!billCanvas
){

return;

}







const labels =

history.map(

item=>

`${item.month} ${item.year || ""}`

);






const consumptionData =

history.map(

item=>

item.mainKwh

);







const billData =

history.map(

item=>

item.totalBill

);








if(consumptionChart){


consumptionChart.destroy();


}







consumptionChart =

new Chart(

consumptionCanvas,

{


type:"line",


data:{


labels:labels,


datasets:[


{


label:"Main Consumption (kWh)",


data:consumptionData


}


]


},



options:{


responsive:true


}



}

);










if(billChart){


billChart.destroy();


}







billChart =

new Chart(

billCanvas,

{


type:"bar",


data:{


labels:labels,


datasets:[


{


label:"Monthly Bill (₱)",


data:billData


}


]


},



options:{


responsive:true


}



}

);







}










// ---------- Start ----------


document.addEventListener(

"DOMContentLoaded",

()=>{


updateAnalytics();


}

);