import { API_KEY } from "./apiConfig.js";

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

  
export function createSummary(text) {
	const url = 'https://text-analysis12.p.rapidapi.com/summarize-text/api/v1.1';

	function keepResultsACB(data){
		return data.summary;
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
		"summary_percent": 10,
		text: text,
	  }),
	})
	.then(response => response.json())
	.then(data => {
	  console.log('API Response:', data);
	  return keepResultsACB(data);
	})
	.catch(error => {
	  console.error('Error:', error);
	  throw error; // Re-throw the error to propagate it to the next catch block
	});
  }


  export async function fetchSubtitles(videoId) {
	const url = 'https://subtitles-for-youtube.p.rapidapi.com/subtitles/';
	try {
	  const response = await fetch(url + videoId + "?lang=en", {
		method: 'GET',
		headers: {
		  'X-RapidAPI-Key': API_KEY,
		  'X-RapidAPI-Host': 'subtitles-for-youtube.p.rapidapi.com'
		}
	  });
  
	  if (!response.ok) {
		throw new Error('Network response was not ok: ' + response.statusText);
	  }
  
	  const data = await response.json();
	  // Adding a dot after each subtitle text piece
	  const subtitleTexts = data.map(sub => sub.text + '.');
	  // Join the subtitle texts
	  return subtitleTexts.join(' ').trim();
	} catch (error) {
	  console.error('Error fetching subtitles:', error);
	  throw error; // This will propagate the error to be handled where the function is called.
	}
  }

export function sentimentAnalysis(text){
const url = 'https://text-analysis12.p.rapidapi.com/sentiment-analysis/api/v1.1';

function keepResultsACB(data){
	return data.sentiment;
  }

return fetch(url, {
	method: 'POST',
	headers: {
		'content-type': 'application/json',
		'X-RapidAPI-Key': API_KEY,
		'X-RapidAPI-Host': 'text-analysis12.p.rapidapi.com'
	},
	body: JSON.stringify({
		language:"english",
		text: text,
	  }),
	
	})
	.then(response => response.json())
	.then(data => {
	  console.log('API Response:', data);
	  return keepResultsACB(data);
	})
	.catch(error => {
	  console.error('Error:', error);
	  throw error; // Re-throw the error to propagate it to the next catch block
	});
}
  
  
  
