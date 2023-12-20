// api.js
import axios from 'axios';
import { API_KEY } from "./youtubeSubConfig";

function processApiResponse(srtContent) {
  // The api response gives us a SRT-format. It is time stamps and subtitles in blocks.

  // Splitting content by lines
  const lines = srtContent.split('\n');

  // Filter out lines that are sequence numbers or timestamps
  const textLines = lines.filter(line => !line.match(/^\d+$/) && !line.includes('-->'));

  // Join the remaining lines back into a single string
  return textLines.join(' ').trim();
}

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
    const response_data = processApiResponse(response.data);
    return response_data;
  } catch (error) {
    console.error(error);
    return 'Error fetching data';
  }
};

export default fetchSubtitles;
