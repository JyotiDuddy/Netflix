// import { Background } from "../utilis/URL";
// import Header from "./Header";
// import Form from "./Form";
// import { useState } from "react";

// const Login = () => {

//   return (
//     <div className="body">
//       <Header />
//       <Form/>
//       <div>
//         <img src={Background} alt="background" className="sm:h-[100vh] md:h-[100vh]"/>
//       </div>
       
//     </div>
//   );
// };
// export default Login;
// import React from "react";
// import Header from "./Header";
// import Form from "./Form";
// import { Background } from "../utilis/URL";

// const Login = () => {
//   return (
//     <div className="relative w-screen h-screen">
//       <Header />
//       <Form />
//       <img src={Background} alt="background" className="absolute inset-0 w-full h-full object-cover" />
//     </div>
//   );
// };

// export default Login;

import MovieList from "./MovieList";

import React from "react";
import Header from "./Header";
import Form from "./Form";
import { Background } from "../utilis/URL";

const Login = () => {
  return (
    <div className="relative w-full h-screen">
      <img
        src={Background}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-60" /> {/* dark overlay */}
      <Header />
      <Form />
    </div>
  );
};

export default Login;


