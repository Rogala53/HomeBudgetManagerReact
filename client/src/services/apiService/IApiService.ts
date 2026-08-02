import type { Values } from "../../types";

export interface IApiService {
    getValues(): Promise<Values>;
}