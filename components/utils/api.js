// utils/api.js

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Signup API
export const signupUser = async (payload) => {
  try {
    const response = await fetch(`${BASE_URL}/api/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Signup failed");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (payload) => {
  try {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

export const uploadResume = async (file, token) => {
  try {
    const formData = new FormData();
    formData.append("resume", file);

    console.log("Making upload request to:", `${BASE_URL}/api/resume/upload`);
    
    const response = await fetch(`${BASE_URL}/api/resume/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        // Don't set Content-Type for FormData, browser will set it automatically
      },
      body: formData,
    });

    console.log("Response status:", response.status);
    
    const data = await response.json();
    console.log("Parsed response data:", data);

    if (!response.ok) {
      throw new Error(data.message || "Resume upload failed");
    }

    return data; // Return the complete data object
  } catch (error) {
    console.error("Upload API error:", error);
    throw error;
  }
};
// services/resumeService.ts

export const getResumeAnalysis = async (resumeId, token) => {
  const res = await fetch(
    `${BASE_URL}/api/resume/${resumeId}/analysis`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch analysis");
  }

  return res.json();
};
export const getAllResumeSummary = async (token,page = 1,limit = 10) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/resume/summary/all?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch summary");
    }

    return data;
  } catch (error) {
    console.error("Summary API Error:", error);
    throw error;
  }
};
