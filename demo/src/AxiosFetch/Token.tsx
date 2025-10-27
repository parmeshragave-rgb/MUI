// import React from "react";
// import axios from "axios";
// import { Button, Box, Stack, Typography } from "@mui/material";

// const api = axios.create({
//   baseURL: "https://api.example.com",
// });

// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token")
//     if (token) {
//       config.headers.Authorization = `Bearer ${newToken}`
//     }
//     return config
//   },
//   (error) => Promise.reject(error)
// );

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const original = error.config;
//     if (error.response?.status === 401 && !original._retry) {
//       original._retry = true
//       try {
//         const refreshToken = localStorage.getItem("refreshToken");
//         if (refreshToken) {
//           const res = await axios.post("https://api.example.com/refresh", {
//             token: refreshToken,
//           });
//           const newToken = res.data.token;
//           localStorage.setItem("token", newToken);
//           original.headers.Authorization = `Bearer ${newToken}`;
//           return api(original);
//         }
//       } catch (err) {
//         localStorage.removeItem("token")
//         localStorage.removeItem("refreshToken")
//         window.location.href = "/login"
//       }
//     }
//     return Promise.reject(error)
//   }
// );

// class TokenExample extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       user: null,
//       token: localStorage.getItem("token") || "",
//     };
//   }

//   handleLogin = async () => {
//     try {
//       const res = await api.post("/login", {
//         username: "parmesh",
//         password: "1234567",
//       });
//       localStorage.setItem("token", res.data.token)
//       localStorage.setItem("refreshToken", res.data.refreshToken)
//       this.setState({ token: res.data.token })
//       alert("Login successful")
//     } catch {
//       alert("Login failed")
//     }
//   };

//   fetchUserData = async () => {
//     try {
//       const res = await api.get("/user")
//       this.setState({ user: res.data })
//     } catch {
//       alert("Failed to fetch user data")
//     }
//   };

//   handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("refreshToken")
//     this.setState({ token: "", user: null })
//     alert("Logged out")
//   };

//   render() {
//     const { token, user } = this.state

//     return (
//       <Box sx={{ p: 4, textAlign: "center"}}>

//         <Stack spacing={2} alignItems="center" sx={{ width: "300px", margin: "0 auto" }}>
//           {!token ? (
//             <Button variant="contained" onClick={this.handleLogin}>
//               Login
//             </Button>
//           ) : (
//             <>
//               <Button variant="contained" onClick={this.fetchUserData}>
//                 Get User Data
//               </Button>
//               <Button variant="outlined" color="error" onClick={this.handleLogout}>
//                 Logout
//               </Button>
//             </>
//           )}

        
//         </Stack>
//       </Box>
//     );
//   }
// }

// export default TokenExample
