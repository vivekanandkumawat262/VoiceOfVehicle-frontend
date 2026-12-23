// const API_URL = import.meta.env.VITE_API_URL;

// export async function apiRequest(
//   endpoint: string,
//   options: RequestInit = {}
// ) {
//   const token = localStorage.getItem("access_token");

//   const response = await fetch(`${API_URL}${endpoint}`, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...options.headers,
//     },
//   });

//   if (!response.ok) {
//     const error = await response.json().catch(() => ({}));
//     throw new Error(error.detail || "API request failed");
//   }

//   if (response.status === 204) return null;

//   return response.json();
// }


// const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// export async function apiRequest(
//   endpoint: string,
//   options: RequestInit = {}
// ) {
//   const token = localStorage.getItem("access_token");

//   const isFormData = options.body instanceof FormData;

//   const headers: Record<string, string> = {
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     ...(options.headers as Record<string, string> || {}),
//   };

//   if (!isFormData) {
//     headers["Content-Type"] = "application/json";
//   }

//   const response = await fetch(`${API_URL}${endpoint}`, {
//     ...options,
//     headers,
//   });

//   if (response.status === 204) {
//     return null;
//   }

//   const responseData = await response.json().catch(() => ({}));

//   if (!response.ok) {
//     throw new Error(
//       typeof responseData.detail === "string"
//         ? responseData.detail
//         : JSON.stringify(responseData.detail || "API request failed")
//     );
//   }

//   return responseData;
// }




const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {

  const token = localStorage.getItem("access_token");

  const isFormData = options.body instanceof FormData;

  const headers: Record<string, string> = {
    ...(token
      ? { Authorization: `Bearer ${token}` }
      : {}),
    ...(options.headers as Record<string, string> || {}),
  };

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  if (response.status === 204) {
    return null as T;
  }

  const responseData = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail = responseData.detail;

    throw new Error(
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail.map((item: any) => item.msg).join(", ")
          : JSON.stringify(detail || "API request failed")
    );
  }

  return responseData as T;
}
