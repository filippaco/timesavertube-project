// api.js
import axios from 'axios';
import { API_KEY } from "./youtubeSubConfig";

const fetchSubtitles = async (videoId) => {
  const options = {
    method: 'GET',
    url: `https://subtitles-for-youtube.p.rapidapi.com/subtitles/${videoId}.srt`,
    headers: {
      'X-RapidAPI-Key': API_KEY,
      'X-RapidAPI-Host': 'subtitles-for-youtube.p.rapidapi.com'
    }
  };

  try {
    const response = await axios.request(options);
    console.log(response);
    return response.data;
  } catch (error) {
    console.error(error);
    return 'Error fetching data';
  }
};

export default fetchSubtitles;
