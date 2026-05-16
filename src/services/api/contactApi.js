


const API_URL = `${import.meta.env.VITE_API_URL}/contact`;

// src / services / api / contactApi.js;

export const sendContactForm = async (formData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  return response.json();
};