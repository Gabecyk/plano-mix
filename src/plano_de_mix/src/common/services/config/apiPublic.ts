import env from "@/common/config/env";
import ApiError from "@/common/types/apiError";
import axios, { AxiosError, AxiosResponse } from "axios";

const apiPublic = axios.create({
  baseURL: `${env.apiUrl}/`,
});

export const defaultErrorMessage = "Não foi possível conectar com o servidor";

export async function Service<T extends object | undefined = undefined>(
  promise: Promise<AxiosResponse<T>>
) {
  return promise
    .then((res) => res.data)
    .catch((error: AxiosError<{ error: object; message: string }>) => {
      throw new ApiError(
        error.response?.data?.message ??
          "Não foi possível conectar com o servidor",
        error.response?.status,
        error.response?.data?.error
      );
    });
}

export default apiPublic;
