export function createSummary(text) {
	const url = 'https://text-analysis12.p.rapidapi.com/language-detection/api/v1.1';
  
	return fetch(url, {
	  method: 'POST',
	  headers: {
		'Content-Type': 'application/json',
		'X-RapidAPI-Key': '2c3a9a609fmsh9316c2b526c3b45p15915bjsna4e0814e48f0', // Replace with your actual API key
		'X-RapidAPI-Host': 'text-analysis12.p.rapidapi.com',
	  },
	  body: JSON.stringify({
		text: text,
	  }),
	})
	.then(responseACB)
	.catch(errorACB);
  }
  
  function responseACB(resp) {
	if (!resp.ok) {
	  return resp.text().then(msg => {
		throw new Error('code:' + resp.status + ', message: ' + msg);
	  });
	}
	return resp.json();
  }
  
  function errorACB(error) {
	return Promise.reject(error);
  }
  