import { API_KEY } from "./apiConfig";

export function createSummary(text) {
	const url = 'https://text-analysis12.p.rapidapi.com/summarize-text/api/v1.1';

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
		text: `Cutest Cat Video Of All Time!!!!!
		[Soft piano music playing]
		[Giggles] "Look at this little furball!"
		"Hey, everyone! It's playtime with my adorable kitten!"
		[Kitten meows softly]
		"Isn't he just the cutest thing ever?"
		[Camera zooms in on the tiny kitten playing]
		"We've got some toys today. Let's see what he likes!"
		[Rustling sound as the girl takes out toys]
		"Oh, he's pouncing! Look at those tiny claws!"
		[Kitten makes a playful chirping noise]
		"I can't get enough of his little purrs!"
		[Camera angle changes to capture their interaction]
		"Who knew a tiny kitten could bring so much joy?"
		[Girl softly sings a lullaby while petting the kitten]
		"Cuteness overload! I can't handle it!"
		[Kitten stretches and yawns]
		"Thanks for joining us in this precious moment."
		[Video ends with the girl and kitten snuggling]`,
	  }),
	})
	.then(responseACB)
	//.then(keepSummaryACB)
	.catch(errorACB);
  }
  
  function keepSummaryACB(text){
	return console.log(text.summary)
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