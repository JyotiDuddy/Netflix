import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { checkValidateData } from "../utilis/Validation";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,  updateProfile
} from "firebase/auth";
import { useDispatch } from "react-redux";
import { addUser } from "../utilis/userSlice";
     


const Form = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const nameInput = useRef(null);
  const emailInput = useRef(null);
  const passwordInput = useRef(null);

 ;
 const dispatch= useDispatch()
 function handleButtonClick(e) {
  e.preventDefault();

  // safely get values
  const nameValue = !isSignIn ? nameInput.current?.value : null;
  const emailValue = emailInput.current?.value;
  const passwordValue = passwordInput.current?.value;

  // validate inputs
  const message = checkValidateData(nameValue, emailValue, passwordValue);
  setErrorMessage(message);
  if (message) return;

  const auth = getAuth();

  if (!isSignIn) {
    // ---------------- SIGN UP ----------------
    createUserWithEmailAndPassword(auth, emailValue, passwordValue)
      .then((userCredential) => {
        const user = userCredential.user;

        // update display name after signup
        updateProfile(user, { displayName: nameValue })
          .then(() => {
            const updatedUser = getAuth().currentUser;
            if (updatedUser) {
              const { uid, email, displayName } = updatedUser;
              dispatch(addUser({ uid, email, displayName }));
            }
            
          })
          .catch((error) => {
            setErrorMessage(error.message);
          });
      })
      .catch((error) => {
        setErrorMessage(error.code + " - " + error.message);
      });
  } else {
    // ---------------- SIGN IN ----------------
    signInWithEmailAndPassword(auth, emailValue, passwordValue)
      .then((userCredential) => {
        const user = userCredential.user;
        const { uid, email, displayName } = user;
        dispatch(addUser({ uid, email, displayName }));
        
      })
      .catch((error) => {
        setErrorMessage(error.code + " - " + error.message);
      });
  }
}

  function toggleSignInForm() {
    setIsSignIn((prevSign) => !prevSign);
  }

  return (
    <div className="absolute top-[50%] right-[50%] bg-black bg-opacity-50    text-white p-8 rounded-lg">
      <form className="flex gap-2 flex-col ">
        <h2 className="font-bold text-white text-3xl ">
          {" "}
          {isSignIn ? `Sign In` : `Sign Up`}
        </h2>
        {!isSignIn && (
          <input
            type="text"
            placeholder="Full Name"
            className="w-90 px-2 my-2 h-10 bg-gray-700  "
            ref={nameInput}
          />
        )}
        <input
          type="text"
          placeholder="Email or Phone number"
          ref={emailInput}
          className="w-90 px-2 my-2 h-10 bg-gray-700  "
        />

        <input
          type="password"
          placeholder="Password"
          className="w-90 h-10 px-2 my-2 bg-gray-700 "
          ref={passwordInput}
        />
        <p className="text-red-500">{errorMessage}</p>
        <button className="w-100 bg-red-600 p-2 " onClick={handleButtonClick}>
          {" "}
          {isSignIn ? `Sign In` : `Sign Up `}
        </button>
        <p className="cursor-pointer" onClick={toggleSignInForm}>
          {isSignIn ? `New to Netflix?` : `Already registered`}{" "}
          <Link>{isSignIn ? `Sign up Now` : `Sign In`}</Link>
        </p>
      </form>
    </div>
  );
};
export default Form;