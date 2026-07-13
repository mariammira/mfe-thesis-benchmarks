import {store} from "container/store";

let products = '';
let latency = {

    workerLatencyArray :[],
    iframeLatencyArray :[],
    customEventLatencyArray :[],
    reduxLatencyArray :[]
}


const cartText = `  <h2> cart Items</h2>
                    <div id="ItemsList">  </div>
                    <button id="clearCartBtn" > clear cart </button>
                    <button  id="calculateAvg" > calculate Avg </button>`;


document.querySelector('#cart-dev').innerHTML = cartText;
const button =document.querySelector('#clearCartBtn');

document.getElementById("calculateAvg").onclick = function () {
const IfAverage = latency.iframeLatencyArray.reduce((sum, num) => sum + num, 0) / latency.iframeLatencyArray.length;
console.log('ifavg',IfAverage);
const workerAverage = latency.workerLatencyArray.reduce((sum, num) => sum + num, 0) / latency.workerLatencyArray.length;
console.log('workerAverage',workerAverage);
const ReduxAvg = latency.customEventLatencyArray.reduce((sum, num) => sum + num, 0) / latency.customEventLatencyArray.length;
console.log('ReduxAvg',ReduxAvg);
const customEventAverage = latency.reduxLatencyArray.reduce((sum, num) => sum + num, 0) / latency.reduxLatencyArray.length;
console.log('customEventAverage',customEventAverage);
console.log(latency.length,latency)
}

//Option 1 : listen from Redux 

store.subscribe(() => {
  const state = store.getState();
   const reduxReceiveTimestamp = performance.now();
   const  reduxLatency = reduxReceiveTimestamp - state.cart[state.cart.length-1].emitTimestamp;
   latency.reduxLatencyArray.push(reduxLatency)
});


//Option 2 : listen from  CustomEVENT()
window.addEventListener('update-event' , event => {
    const customEventRecieveTimestamp = performance.now()
    const customEventLatency =  customEventRecieveTimestamp-event.detail.payload.emitTimestamp
    latency.customEventLatencyArray.push(customEventLatency);

    
}
)  

//Option 3 : listen from IFrame 
window.addEventListener('message' , event => {
    if(event.data && event.data.detail){
        const iframeRecieveTimestamp = performance.now();
        const iframeLatency = iframeRecieveTimestamp - event.data.detail.emitTimestamp
        latency.iframeLatencyArray.push(iframeLatency);
        // console.log('iframeLatencyArray' ,latency)
        // products +=`<div> ${event.data.detail.name?event.data.detail.name:''}</div>`
        // document.querySelector('#ItemsList').innerHTML = products;
    }
// console.log(latency)
// console.log('mem',performance.memory);

})

//Option 4 : listen from shared worker  
const worker = new SharedWorker(new URL('/shared-worker.js', window.location.origin));

worker.port.onmessage = (event) => {
    const workerRecieveTimestamp = performance.now()
    const workerLatency =  workerRecieveTimestamp-event.data.content.emitTimestamp;
    latency.workerLatencyArray.push(workerLatency);

 
};

const sendMessage = (data) => {
    
  worker.port.postMessage({
    sender: 'CART_MFE',
    content: data
  });
};

worker.port.start();