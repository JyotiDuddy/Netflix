

export const checkValidateData=(name,email,password)=>{
    const nameValid=/^[A-Za-z\s]+$/.test(name)
   const emailIsValid= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
   const passwordValid= /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,20}$/.test(password);
   if(!nameValid)return `Name is not valid`;
   if(!emailIsValid)return `Email is not valid`;
   if(!passwordValid)return `Password is not valid`;
return null
}