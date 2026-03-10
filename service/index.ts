"use client";
import { BaseResponse } from "@/types/enums";
import { HttpMethod } from "@/types/enums";
import axios, { AxiosRequestConfig, CancelToken } from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

export interface IParams {
  [key: string]: string;
}

export interface IHeader {
  [key: string]: any;
}

export interface IBody {
  [key: string]: any;
}

export interface IOption {
  body?: IBody;
  headers?: IHeader;
  params?: IParams;
  cancelToken?: CancelToken;
}

export interface ApiError extends Error {
  info?: string;
  code?: string | number;
  responseMessage?: string;
}

namespace httpService {

  export const setupHeaders = () => {
    return { "Content-Type": "application/json" };
  };


  export const genHeader = (headers = {}) => {
    return Object.assign(headers, setupHeaders());
  };

  export const request = async <T>(options: AxiosRequestConfig) => {
    return new Promise<BaseResponse<T>>((resolve, reject) => {
      axios
        .request<BaseResponse<T>>({
          baseURL,
          ...options,
        })
        .then((resp) => {
          resolve(resp.data);
        })
        .catch((err) => {
          handleError(err, reject)
        });
    });
  };

  export const get = async <T>(url: string, options?: IOption): Promise<T> => {
    return await request<T>({
      method: HttpMethod.GET,
      url,
      headers: genHeader(options?.headers),
      params: options?.params,
      cancelToken: options?.cancelToken,
    }).then((data) => data.result);
  };

  export const post = async <T>(url: string, options?: IOption): Promise<T> => {
    return await request<T>({
      method: HttpMethod.POST,
      url,
      headers: genHeader(options?.headers),
      data: options?.body,
      cancelToken: options?.cancelToken,
    }).then((data) => data.result);
  };

  export const put = async <T>(url: string, options?: IOption): Promise<T> => {
    return await request<T>({
      method: HttpMethod.PUT,
      url,
      headers: genHeader(options?.headers),
      data: options?.body,
      cancelToken: options?.cancelToken,
    }).then((data) => data.result);
  };

  export const del = async <T>(url: string, options?: IOption): Promise<T> => {
    return await request<T>({
      method: HttpMethod.DELETE,
      url,
      headers: genHeader(options?.headers),
      data: options?.body,
      cancelToken: options?.cancelToken,
    }).then((data) => data.result);
  };

  export const handleError = (err: any, reject: any) => {
    if (err && err.response && err.response.data) {
      const apiError: ApiError = {
        ...err,
        info: err.response.data.info ?? "extra info",
        code: err.response.data.code ?? err.response.status,
        responseMessage: err.response.data.message,
      };
      return reject(apiError);
    }
    const fallbackError: ApiError = {
      name: "ApiError",
      message: err?.message || "Unknown error",
      info: "Unhandled error",
      code: err?.code ?? "UNKNOWN",
      stack: err?.stack,
    };
    return reject(fallbackError);
  };

  export const cancelToken = axios.CancelToken.source();
}

export default httpService;
