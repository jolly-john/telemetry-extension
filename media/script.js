// Script for the Telemetry Configuration webview

(function () {
  const vscode = acquireVsCodeApi();

  const form = document.getElementById('settingsForm');
  const endpointInput = document.getElementById('endpoint');
  const squadInput = document.getElementById('squad');
  const productInput = document.getElementById('product');
  const messageDiv = document.getElementById('message');

  // Request settings when the view loads
  window.addEventListener('load', () => {
    vscode.postMessage({
      type: 'getSettings'
    });
  });

  // Handle messages from the extension
  window.addEventListener('message', (event) => {
    const message = event.data;
    
    switch (message.type) {
      case 'settingsLoaded':
        populateForm(message.payload);
        break;
      case 'saveSuccess':
        showMessage(message.message, 'success');
        break;
      case 'saveError':
        showMessage(message.message, 'error');
        break;
    }
  });

  // Populate form with current settings
  function populateForm(settings) {
    if (settings.endpoint) {
      endpointInput.value = settings.endpoint;
    }
    if (settings.squad) {
      squadInput.value = settings.squad;
    }
    if (settings.product) {
      productInput.value = settings.product;
    }
  }

  // Handle form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const endpoint = endpointInput.value.trim();
    const squad = squadInput.value.trim();
    const product = productInput.value.trim();

    // Basic validation
    if (!endpoint) {
      showMessage('Collector endpoint is required', 'error');
      return;
    }

    // Send settings to extension
    vscode.postMessage({
      type: 'saveSettings',
      payload: {
        endpoint,
        squad,
        product
      }
    });
  });

  // Show message to user
  function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    
    // Auto-hide success messages after 3 seconds
    if (type === 'success') {
      setTimeout(() => {
        messageDiv.className = 'message';
        messageDiv.textContent = '';
      }, 3000);
    }
  }
})();
