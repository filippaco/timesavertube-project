import { BASE_URL, API_KEY } from './apiConfig';

function errorACB(error){return Promise.reject(error);}

function responseACB(resp){
		if(!resp.ok){
			throw new Error('code:' + resp.status)} //debugging purposes
		return resp.json()
	}

export function getMenuDetails(array_of_dish_ids){

    const ids = array_of_dish_ids.join(','); // converts the array to a comma-separated string
    const url = BASE_URL+'recipes/informationBulk';

    return fetch(url+"?"+ new URLSearchParams({ids}), { //URLSearchParams takes an object of ids
        headers: {
            "X-Mashape-Key": API_KEY
        }
    })
	.then(responseACB)
	.catch(errorACB);
}


export function getDishDetails(id) {

	function firstArrayElementACB(array){
		return array[0];
	}

	return getMenuDetails([id]).then(firstArrayElementACB)
}


export function searchDishes(searchParams){
    const url = BASE_URL+'recipes/complexSearch';

	function keepDataResultsACB(data){
		return data.results
	}

    return fetch(url+"?"+new URLSearchParams(searchParams), {
        headers: {
            "X-Mashape-Key": API_KEY
        }
    })
	.then(responseACB)
	.then(keepDataResultsACB)
}
