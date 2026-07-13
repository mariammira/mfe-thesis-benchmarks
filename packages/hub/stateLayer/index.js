 import * as configuration from './configuration.js';
            
    if(configuration.supportCrossTab){
        var channel = new BroadcastChannel("internal-iframe-communication");
        channel.onmessage = (event) => {
            sendToFragments(event.data.data);
        };
    }

    window.addEventListener('message' , event => {
            if (!configuration.trustedOrigins.includes(event.origin)) {
                console.warn(`Blocked message from untrusted origin: ${event.origin}`);
                return;
            }

            const { type, key, payload,needsCustomAction=false } = event.data;

            
            if (type === "REGISTER_CLIENT") {
                
                event.source.postMessage({
                    type: "INITIAL_SNAPSHOT",
                    payload: stateBuffer
                }, event.origin);
            }
            else if (type === "STATE_FIELD_GETTER") {
               
                event.source.postMessage({
                    type: "GET_FIELD_VALUE",
                    payload: stateBuffer[key]
                }, event.origin);
            }

            else if (type === "STATE_UPDATE") {
                
                if(needsCustomAction ){configuration.actions[key](payload);}
                else stateBuffer[key] = payload;

                if(configuration.supportCrossTab)sendviaBroadcast(payload);
                sendToFragments(payload);
                ;
            }

        });
    
    configuration.targets.forEach(targetId => {
        const channel = new MessageChannel();
        configuration.connections[targetId] = channel.port1;

        configuration.connections[targetId].onmessage = (event) => {
            console.log(`A received from ${targetId}:`, event.data);
        };

        window.parent.postMessage({
            type: 'TRANSFER_PORT',
            from: configuration.myId,
            targetId: targetId
        }, '*', [channel.port2]);
        });

    function sendviaBroadcast(msg) {
        channel.postMessage({ type: "message", data: msg });
    }

    function sendToFragments(msg){
        sendToSOFragment(msg);
        sendToCOFragment(msg);
    }

    function sendToSOFragment(msg){
        window.parent.postMessage({detail:msg}, '*');
    }

    function sendToCOFragment(msg){
        Object.values(configuration.connections).forEach(port => port.postMessage(msg));
    }

    function broadcastToAll(msg) {
        Object.values(configuration.connections).forEach(port => port.postMessage(msg));
    }