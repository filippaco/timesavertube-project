import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAQKPT_hWRXhl4wIwyS00ZyAUY5ozbg0fA",
  authDomain: "https://timesavertube-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "timesavertube",
  storageBucket: "timesavertube.appspot.com",
  databaseURL: "https://timesavertube-default-rtdb.europe-west1.firebasedatabase.app",
  messagingSenderId: "1027338474523",
  appId: "1:1027338474523:web:ccf76804b6fc776b5e14be"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
export default firebaseConfig; 