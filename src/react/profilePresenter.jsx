import React from 'react';
import ProfileView from "../views/profileView.jsx";
import MenuView from '../views/menuView.jsx';
import { auth } from '../firebaseConfig.js';

function Profile() {
  // Determine if the user is logged in
  const isLoggedIn = !!auth.currentUser;

  return (
    <div>
      <ProfileView />
      <MenuView isLoggedIn={isLoggedIn} />
    </div>
  );
}

export default Profile;
