import axios from "axios";

const BASE_URL = "https://blood-life-project-server.onrender.com/api";

// 🧑 DONORS
export const getDonors = () =>
  axios.get(`${BASE_URL}/donors`);

export const addDonor = (data) =>
  axios.post(`${BASE_URL}/donors`, data);

export const updateDonor = (id, data) =>
  axios.put(`${BASE_URL}/donors/${id}`, data);

export const deleteDonor = (id) =>
  axios.delete(`${BASE_URL}/donors/${id}`);


// 🩸 REQUESTS
export const getRequests = () =>
  axios.get(`${BASE_URL}/requests`);

export const addRequest = (data) =>
  axios.post(`${BASE_URL}/requests`, data);

export const updateRequest = (id, data) =>
  axios.put(`${BASE_URL}/requests/${id}`, data);