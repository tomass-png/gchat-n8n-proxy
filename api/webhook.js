// api/webhook.js
export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Forward the request to your n8n webhook
    // IMPORTANT: Replace this URL with your actual n8n webhook URL
    const n8nResponse = await fetch('https://n8n.hikethecloud.com/webhook/e674096d-97ce-4a01-8ab2-e6779f7124c1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body)
    });

    // Get the response text (ignoring n8n's headers)
    const responseText = await n8nResponse.text();

    // If n8n sends back data, parse and forward it
    if (responseText && responseText.trim()) {
      try {
        const jsonResponse = JSON.parse(responseText);
        return res.status(200).json(jsonResponse);
      } catch {
        // If it's not JSON, wrap it in a text response
        return res.status(200).json({ text: responseText });
      }
    }

    // For empty responses, send proper empty response for Google Chat
    return res.status(200).send('');
    
  } catch (error) {
    console.error('Proxy error:', error);
    // Send empty response on error to prevent Google Chat errors
    return res.status(200).send('');
  }
}
