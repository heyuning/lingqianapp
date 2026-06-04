import { baseURL } from "@/config";

type RequestOptions = {
  url: string;
  method?: "GET" | "POST";
  data?: Record<string, unknown>;
  token?: string;
};

export function request<T>({
  url,
  method = "GET",
  data,
  token
}: RequestOptions) {
  return new Promise<T>((resolve, reject) => {
    uni.request({
      url: `${baseURL}${url}`,
      method,
      data,
      header: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      success: (response) => {
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve(response.data as T);
          return;
        }

        reject(response.data);
      },
      fail: reject
    });
  });
}
