// const BASE_URL = "http://10.90.139.127:8000/api";

// console.log("API FILE LOADED");
// console.log(BASE_URL);



// async function fetchAPI(endpoint, options = {}) {
//     try {

//         const response = await fetch(`${BASE_URL}${endpoint}`, {
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             ...options,
//         });

//         const data = await response.json();

//         return data;

//     } catch (error) {

//         console.error(error);

//         return {
//             success: false,
//             error: "Server error. Make sure Django server is running."
//         };
//     }
// }

// const api = {

//     register: async (fullName, email, password) => {

//         return await fetchAPI('/auth/register/', {
//             method: 'POST',

//             body: JSON.stringify({
//                 full_name: fullName,
//                 email: email,
//                 password: password
//             })
//         });
//     },

//     verifyOTP: async (email, otp) => {

//         return await fetchAPI('/auth/verify-otp/', {
//             method: 'POST',

//             body: JSON.stringify({
//                 email: email,
//                 otp: otp
//             })
//         });
//     }

// };



// const BASE_URL = "http://10.90.139.127:8000/api";

// console.log("API FILE LOADED");
// console.log(BASE_URL);

// async function fetchAPI(endpoint, options = {}) {

//     try {

//         const response = await fetch(`${BASE_URL}${endpoint}`, {
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             ...options,
//         });

//         const data = await response.json();

//         return data;

//     } catch (error) {

//         console.error(error);

//         return {
//             success: false,
//             error: "Server error. Make sure Django server is running."
//         };
//     }
// }

// const api = {

//     register: async (fullName, email, password) => {

//         return await fetchAPI('/auth/register/', {
//             method: 'POST',

//             body: JSON.stringify({
//                 full_name: fullName,
//                 email: email,
//                 password: password
//             })
//         });
//     },

//     verifyOTP: async (email, otp) => {

//         return await fetchAPI('/auth/verify-otp/', {
//             method: 'POST',

//             body: JSON.stringify({
//                 email: email,
//                 otp: otp
//             })
//         });
//     }

// };


//gemini code 

// Wrap in a block to avoid global scope collisions
{
  const BASE_URL = 'http://10.90.139.127:8000/api';
  console.log(BASE_URL);
}

async function fetchAPI(endpoint, options = {}) {
    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            headers: {
                "Content-Type": "application/json",
            },
            ...options,
        });
        return await response.json();
    } catch (error) {
        console.error(error);
        return {
            success: false,
            error: "Server error. Make sure Django server is running."
        };
    }
}

const api = {
    register: async (fullName, email, password) => {
        return await fetchAPI('/auth/register/', {
            method: 'POST',
            body: JSON.stringify({
                full_name: fullName,
                email: email,
                password: password
            })
        });
    },
    verifyOTP: async (email, otp) => {
        return await fetchAPI('/auth/verify-otp/', {
            method: 'POST',
            body: JSON.stringify({
                email: email,
                otp: otp
            })
        });
    }
};