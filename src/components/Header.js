// import {  useDispatch, useSelector } from "react-redux";
// import { Logo } from "../utilis/URL";
// import { getAuth, signOut } from "firebase/auth";
//  import { onAuthStateChanged } from "firebase/auth";
// import {  useNavigate } from "react-router";
// import { useEffect,useState } from "react";
// import { addUser,removeUser } from "../utilis/userSlice";
// import { Link } from "react-router";





// const Header = () => {
   


//   const nav = useNavigate();
//   const user= useSelector((store)=>store.user)
//   const dispatch = useDispatch()


//   useEffect(()=>{
// const auth = getAuth();
// const unsubscribe= onAuthStateChanged(auth, (user) => {
//   if (user) {
   
//     const {email,uid, displayName}= user;
//      dispatch(addUser({uid:uid,email:email,displayName:displayName}));
//      nav("/browse")
//     // ...
//   } else {
//      dispatch(removeUser());
//       nav("/")
//   }
// });
//   return ()=>unsubscribe()
// },[])

//   function signOutHandler() {
//     ("hi")
//     const auth = getAuth();
//     signOut(auth)
//       .then(() => {})
//       .catch((error) => {
//         nav("/error")
//       });
//   }
  
//   return (
//     <div className="absolute w-screen px-3  bg-gradient-to-b from-black to-transparent z-10 flex justify-between ">
//       <img className="w-44" src={Logo} alt="Netflix" />
// {user && (
//   <div className="flex p-2">
   

//   <button
//     onClick={signOutHandler}
//     className="bg-red-600  m-2 hover:bg-red-700 text-white font-semibold   rounded-lg shadow-md transition duration-200 py-2 px-4"
//   >
//     Sign Out
//   </button>
//   </div>
// )}

     
//     </div>
//   );
// };

// export default Header;
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Logo } from "../utilis/URL";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router";
import { addUser, removeUser } from "../utilis/userSlice";

const Header = () => {
  const nav = useNavigate();
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { email, uid, displayName } = user;
        dispatch(addUser({ uid, email, displayName }));
        nav("/browse");
      } else {
        dispatch(removeUser());
        nav("/");
      }
    });
    return () => unsubscribe();
  }, []);

  const signOutHandler = () => {
    const auth = getAuth();
    signOut(auth)
      .then(() => {})
      .catch(() => nav("/error"));
  };

  return (
    <div className="absolute w-screen px-3 bg-gradient-to-b from-black to-transparent z-10 flex justify-between">
      <img className="w-44" src={Logo} alt="Netflix" />
      {user && (
        <div className="flex p-2">
          <button
            onClick={signOutHandler}
            className="bg-red-600 m-2 py-2 px-4 font-semibold text-white rounded-lg shadow-md hover:bg-red-700 transition duration-200"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
