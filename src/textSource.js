import { API_KEY } from "./apiConfig";

export function createSummary(text) {
	const url = 'https://text-analysis12.p.rapidapi.com/summarize-text/api/v1.1';

	function keepSummaryACB(data){
		return JSON.stringify(data.summary);
	  }

	return fetch(url, {
	  method: 'POST',
	  headers: {
		'Content-Type': 'application/json',
		'X-RapidAPI-Key': API_KEY,
		'X-RapidAPI-Host': 'text-analysis12.p.rapidapi.com',
	  },
	  body: JSON.stringify({
		language:"english",
		"summary_percent": 100,
		text: text,
	  }),
	})
	.then(responseACB)
	.catch(errorACB)
	.then(keepSummaryACB)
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