const ports = new Set();

onconnect = (event) => {
  const port = event.ports[0];
  ports.add(port);

  port.onmessage = (msgEvent) => {
    // When the worker receives a message, it broadcasts it to EVERYONE else
    const message = msgEvent.data;
    
    ports.forEach((p) => {
      // Send to everyone except the sender (optional)
      if (p !== port) {
        p.postMessage(message);
      }
    });
  };

  port.start();
};