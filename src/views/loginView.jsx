import {
    getAuth,
    signInWithPopup,
    signInWithRedirect,
    GoogleAuthProvider,
    onAuthStateChanged,
    signOut,
  } from 'firebase/auth';

export default function LoginView(props){

function loginACB(){
    auth.currentUser? signOut(auth) : signInWithPopup(auth, provider)
   }

  return(
  <div className="loginButtonContainer">
        <button className="loginButton">Log In</button>
      </div>     
  )
}