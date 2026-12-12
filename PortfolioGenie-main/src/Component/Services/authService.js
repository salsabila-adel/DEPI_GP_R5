import axios from "axios";
export  const registerUser= async ({fullName,email,password})=>{
    const response =await axios.post( "https://backend-mariam-485b.vercel.app/api/auth/register",{ fullName, email, password });
    return response.data;
}
export const loginUser=async({email,password})=>{
      const response = await axios.post(
      "https://backend-mariam-485b.vercel.app/api/auth/login",
      { email, password }
     );

  return response.data;
} 