// import { jwtDecode } from "jwt-decode";  // ✅ FIXED IMPORT

// export default function Dashboard() {
//   const token = localStorage.getItem("token");

//   let decoded = null;
//   if (token) {
//     decoded = jwtDecode(token);   // ✅ correct
//   }

//   const user = decoded?.sub;      // ✅ important
//   const role = user?.role;        // ✅ important

//   const systems = [
//     { name: "Gate Entry System", key: "gate" },
//     { name: "MDR System", key: "mdr" },
//     { name: "Dock In/Out", key: "dock" },
//     { name: "Gate Out System", key: "gate_out" },
//     { name: "GRR System", key: "grr" },
//   ];

//   // ✅ Role-based access (match DB roles exactly)
//   const accessMap = {
//     admin: ["gate", "mdr", "dock", "gate_out", "grr"],
//     gate_entry_user: ["gate"],
//     mdr_user: ["mdr"],
//     dock_user: ["dock"],
//     gate_out_user: ["gate_out"],
//     grr_user: ["grr"],
//   };

//   const allowedSystems = accessMap[role] || [];

//   // 🔍 Debug (check in browser console)
//   console.log("Decoded:", decoded);
//   console.log("User:", user);
//   console.log("Role:", role);
//   console.log("Allowed Systems:", allowedSystems);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       {/* Header */}
//       <h1 className="text-2xl font-bold mb-6">
//         Welcome, {user?.username || "User"}
//       </h1>

//       {/* Systems Buttons */}
//       <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//         {systems
//           .filter((sys) => allowedSystems.includes(sys.key))
//           .map((sys, index) => (
//             <button
//               key={index}
//               className="bg-blue-500 text-white p-4 rounded-xl shadow hover:bg-blue-600 transition"
//               onClick={() => alert(`${sys.name} clicked`)}
//             >
//               {sys.name}
//             </button>
//           ))}
//       </div>

//       {/* If no access */}
//       {allowedSystems.length === 0 && (
//         <p className="text-red-500 mt-6">
//           No systems assigned to your role.
//         </p>
//       )}

//       {/* Logout */}
//       <button
//         onClick={() => {
//           localStorage.removeItem("token");
//           window.location.href = "/";
//         }}
//         className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
//       >
//         Logout
//       </button>
//     </div>
//   );
// }


import { jwtDecode } from "jwt-decode";

export default function Dashboard() {
  const token = localStorage.getItem("token");

  let decoded = null;
  if (token) {
    decoded = jwtDecode(token);
  }

  const user = decoded?.sub;
  const role = user?.role;

  const systems = [
    { name: "Gate Entry System", key: "gate" },
    { name: "MDR System", key: "mdr" },
    { name: "Dock In/Out", key: "dock" },
    { name: "Gate Out System", key: "gate_out" },
    { name: "GRR System", key: "grr" },
  ];

  const accessMap = {
    admin: ["gate", "mdr", "dock", "gate_out", "grr"],
    gate_entry_user: ["gate"],
    mdr_user: ["mdr"],
    dock_user: ["dock"],
    gate_out_user: ["gate_out"],
    grr_user: ["grr"],
  };

  const allowedSystems = accessMap[role] || [];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">
        Welcome, {user?.username || "User"}
      </h1>

      {/* Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {systems.map((sys, index) => {
          const isAllowed = allowedSystems.includes(sys.key);

          return (
            <button
              key={index}
              disabled={!isAllowed}   // ✅ disable button
              onClick={() => {
                if (isAllowed) {
                  alert(`${sys.name} clicked`);
                }
              }}
              className={`p-4 rounded-xl shadow text-white transition
                ${isAllowed 
                  ? "bg-blue-500 hover:bg-blue-600 cursor-pointer" 
                  : "bg-gray-400 cursor-not-allowed opacity-60"}
              `}
            >
              {sys.name}
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}