// "use client";

// import { authClient } from "@/lib/auth-client";

// const TestJWT = () => {
//   const testAPI = async () => {
//     // Generate fresh JWT
//     const { data, error } = await authClient.token();

//     if (error) {
//       console.log("Token Error:", error);
//       return;
//     }

//     // Check Admin Access
//     const adminCheck = await fetch(
//       "http://localhost:8000/api/admin/check",
//       {
//         headers: {
//           Authorization: `Bearer ${data.token}`,
//         },
//       }
//     );

//     const adminResult = await adminCheck.json();

//     console.log("Admin Check:", adminResult);

//     if (!adminCheck.ok) {
//       console.log("Admin Access Failed!");
//       return;
//     }

//     // Approve Menu Item
//     const response = await fetch(
//       "http://localhost:8000/api/admin/menu/6b1e4223a5146ca3bb39bd7a/status",
//       {
//         method: "PATCH",
//         headers: {
//           Authorization: `Bearer ${data.token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           status: "approved",
//         }),
//       }
//     );

//     const result = await response.json();

//     console.log("Approve Result:", result);
//   };

//   return (
//     <button onClick={testAPI}>
//       Approve Menu Item
//     </button>
//   );
// };

// export default TestJWT;
