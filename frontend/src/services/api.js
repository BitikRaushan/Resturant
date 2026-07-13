// import axios from 'axios';

// const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// const apiClient = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// export const queryService = {
//   async generateQuery(message) {
//     try {
//       const response = await apiClient.post('/query', { message });
//       return response.data;
//     } catch (error) {
//       console.warn("Backend API not reachable, falling back to simulation mode.", error);
//       return new Promise((resolve) => {
//         setTimeout(() => {
//           resolve(getMockResponse(message));
//         }, 1500);
//       });
//     }
//   },
// };

// // Intelligent Mock Engine for offline demonstration
// function getMockResponse(message) {
//   const msg = message.toLowerCase();
//   if (msg.includes('employee') || msg.includes('salary')) {
//     return {
//       query: "SELECT id, name, department, salary, join_date FROM employees WHERE salary > 50000 ORDER BY salary DESC;",
//       result: [
//         { id: 101, name: "Arjun Sharma", department: "Engineering", salary: 85000, join_date: "2023-01-15" },
//         { id: 104, name: "Priya Patel", department: "Product", salary: 92000, join_date: "2022-11-01" },
//         { id: 107, name: "Amit Verma", department: "Data Science", salary: 78000, join_date: "2024-02-10" }
//       ]
//     };
//   }
//   if (msg.includes('student') || msg.includes('bihar')) {
//     return {
//       query: "SELECT student_id, full_name, course, city, enrollment_year FROM students WHERE state = 'Bihar';",
//       result: [
//         { student_id: 2004, full_name: "Rahul Kumar", course: "B.Tech CSE", city: "Patna", enrollment_year: 2023 },
//         { student_id: 2019, full_name: "Anjali Singh", course: "Data Analytics", city: "Muzaffarpur", enrollment_year: 2024 },
//         { student_id: 2110, full_name: "Manish Raj", course: "MCA", city: "Gaya", enrollment_year: 2023 }
//       ]
//     };
//   }
//   return {
//     query: "SELECT order_id, product_name, amount, sale_date FROM sales WHERE sale_date BETWEEN '2026-03-01' AND '2026-03-31';",
//     result: [
//       { order_id: 501, product_name: "AI Analytics License", amount: 1200, sale_date: "2026-03-05" },
//       { order_id: 505, product_name: "Cloud Storage Tier 2", amount: 450, sale_date: "2026-03-12" }
//     ]
//   };
// }

import axios from 'axios';

// Pulls the address from the .env file we just made
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const queryService = {
  async generateQuery(message) {
    // No more simulation fallbacks—pure live communication pipeline
    const response = await apiClient.post('/query', { message });
    return response.data;
  },
};