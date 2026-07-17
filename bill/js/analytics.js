// =============================
// Analytics Module
// =============================


let consumptionChart = null;
let billChart = null;



function getHistory(){


    return JSON.parse(
        localStorage.getItem("billingHistory")
    ) || [];


}





function clearHistory(){


    if(confirm("Delete all saved history?")){


        localStorage.removeItem(
            "billingHistory"
        );


        loadHistory();


        updateAnalytics();


    }


}





function updateAnalytics(){


    const history = getHistory();



    if(history.length === 0){

        resetAnalytics();

        return;

    }




    const highestBill =
    history.reduce((a,b)=>

        a.totalBill > b.totalBill ? a:b
    );



    const highestMain =
    history.reduce((a,b)=>

        a.mainKwh > b.mainKwh ? a:b
    );



    const highestSub =
    history.reduce((a,b)=>

        a.subKwh > b.subKwh ? a:b
    );



    const highestHouse =
    history.reduce((a,b)=>

        a.houseKwh > b.houseKwh ? a:b
    );



    setAnalytics(
        "highestBillMonth",
        highestBill.month
    );


    setAnalytics(
        "highestBillValue",
        "₱"+Number(highestBill.totalBill)
        .toFixed(2)
    );



    setAnalytics(
        "highestMainMonth",
        highestMain.month
    );


    setAnalytics(
        "highestMainValue",
        highestMain.mainKwh+" kWh"
    );



    setAnalytics(
        "highestSubMonth",
        highestSub.month
    );


    setAnalytics(
        "highestSubValue",
        highestSub.subKwh+" kWh"
    );



    setAnalytics(
        "highestHouseMonth",
        highestHouse.month
    );


    setAnalytics(
        "highestHouseValue",
        highestHouse.houseKwh+" kWh"
    );



    drawCharts();


}





function setAnalytics(id,value){

    const element =
    document.getElementById(id);


    if(element){

        element.innerText=value;

    }

}





function resetAnalytics(){


const ids=[

"highestBillMonth",
"highestBillValue",

"highestMainMonth",
"highestMainValue",

"highestSubMonth",
"highestSubValue",

"highestHouseMonth",
"highestHouseValue"

];


ids.forEach(id=>{

    const el=document.getElementById(id);

    if(el){

        if(id.includes("Value")){

            el.innerText="0";

        }
        else{

            el.innerText="-";

        }

    }


});


}





function drawCharts(){


const history=getHistory();



const chart1 =
document.getElementById(
"consumptionChart"
);



const chart2 =
document.getElementById(
"billChart"
);



if(!chart1 || !chart2){

    return;

}



const labels =
history.map(
item=>item.month
);



const consumption =
history.map(
item=>item.mainKwh
);



const bills =
history.map(
item=>item.totalBill
);





if(consumptionChart){

    consumptionChart.destroy();

}



consumptionChart =
new Chart(chart1,{

type:"line",

data:{


labels,


datasets:[

{

label:"Main Consumption",

data:consumption

}

]


},


options:{

responsive:true

}


});






if(billChart){

    billChart.destroy();

}



billChart =
new Chart(chart2,{

type:"bar",

data:{


labels,


datasets:[

{

label:"Monthly Bill",

data:bills

}

]


},


options:{

responsive:true

}


});



}





document.addEventListener(
"DOMContentLoaded",
()=>{

updateAnalytics();

});