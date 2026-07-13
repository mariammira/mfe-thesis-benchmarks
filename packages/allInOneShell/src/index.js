import ('products/ProductsIndex');
import('cart/CartShow')
// In the Container
      window.addEventListener('message', (event) => {
  if (event.data.type === 'TRANSFER_PORT') {
    const target = document.getElementById(event.data.targetId);
    if (target) {
      // Forward the port exactly as it is
      target.contentWindow.postMessage({
        type: 'RECEIVE_PORT',
        from: event.data.from
      }, '*', [event.ports[0]]);
    }
  }
});
