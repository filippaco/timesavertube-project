import { BASE_URL, API_KEY } from './apiConfig';

function errorACB(error){return Promise.reject(error);}

function responseACB(resp){
		if(!resp.ok){
			throw new Error('code:' + resp.status)} //debugging purposes
		return resp.json()
	}

//get API and stuff here