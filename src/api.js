const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API = {
  getDoctors: async () => {
    const response = await fetch(`${API_BASE_URL}/api/doctors`);

    if (!response.ok) {
      throw new Error("Failed to fetch doctors");
    }

    return response.json();
  },
};

export default API;