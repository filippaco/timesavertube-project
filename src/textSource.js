import { API_KEY } from "./apiConfig";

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


export function fetchSubtitles(videoId){
	const url = 'https://subtitles-for-youtube.p.rapidapi.com/subtitles/'

	return fetch(url+videoId+"?lang=en", {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': API_KEY,
      'X-RapidAPI-Host': 'subtitles-for-youtube.p.rapidapi.com'
    }})
	.then(responseACB)
	.then(data => {
		const subtitleTexts = data.map(sub => sub.text); // Extracting the text from each subtitle object
		
		// Join texts into a single string.
		console.log(subtitleTexts.join(' ').trim());
		return subtitleTexts.join(' ').trim();

	  })
	.then(errorACB)
  };


export default fetchSubtitles;
