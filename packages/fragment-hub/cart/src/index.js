
let products = '';
let iframeLatencyArray =[]



const cartText = `  <h2> cart Items</h2>
                    <div id="ItemsList">  </div>
                    <button id="clearCartBtn" > clear cart </button>
                    <button  id="calculateAvg" > calculate Avg </button>`;


document.querySelector('#cart-dev').innerHTML = cartText;
const button =document.querySelector('#clearCartBtn');

document.getElementById("calculateAvg").onclick = function () {
const IfAverage = iframeLatencyArray.reduce((sum, num) => sum + num, 0) / iframeLatencyArray.length;
console.log('ifavg',IfAverage);

console.log(iframeLatencyArray.length,iframeLatencyArray)
}


//Option 3 : listen from IFrame 
window.addEventListener('message' , event => {
    if(event.data && event.data.detail){
        const iframeRecieveTimestamp = performance.now();
        const iframeLatency = iframeRecieveTimestamp - event.data.detail.emitTimestamp
        iframeLatencyArray.push(iframeLatency);
        // console.log('iframeLatencyArray' ,latency)
        // products +=`<div> ${event.data.detail.name?event.data.detail.name:''}</div>`
        // document.querySelector('#ItemsList').innerHTML = products;
    }
// console.log(latency)
// console.log('mem',performance.memory);

})

