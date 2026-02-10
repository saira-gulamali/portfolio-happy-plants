const { VITE_API_BASE_URL, VITE_API_KEY } = import.meta.env;

type ApiFetchMethod = "GET" | "POST" | "PUT" | "DELETE";
type PathOptions = "/users/sign-in" | "/users/sign-up" | "/api-key/info";
type BodyOptions = { email: string; password: string } | null;

type OptionsObject = {
  method: ApiFetchMethod;
  credentials: "include";
  headers: {
    Authorization: string;
    "Content-Type": "application/json";
  };
  body?: string;
};

export const apiFetch = async (
  method: ApiFetchMethod,
  path: PathOptions,
  body: BodyOptions = null,
) => {
  const options: OptionsObject = {
    method,
    credentials: "include",
    headers: {
      Authorization: `Bearer ${VITE_API_KEY}`,
      "Content-Type": "application/json",
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  return fetch(`${VITE_API_BASE_URL}${path}`, options);
};
