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
		return data.results;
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
	.then(keepResultsACB)
	.catch(errorACB)
  }

export function fetchSubtitles(videoId){
	url = 'https://subtitles-for-youtube.p.rapidapi.com/subtitles/%7BvideoId%7D.srt'

	return fetch(url, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': API_KEY,
      'X-RapidAPI-Host': 'subtitles-for-youtube.p.rapidapi.com'
    }})
	.then(responseACB)
	.then(errorACB)
  };

export default fetchSubtitles;
