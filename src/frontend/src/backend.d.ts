import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface QuoteRequest {
    id: bigint;
    name: string;
    createdAt: Time;
    message?: string;
    carName: string;
    phone: string;
    rentType: RentType;
}
export enum RentType {
    longTermRental = "longTermRental",
    lease = "lease"
}
export interface backendInterface {
    getAllQuoteRequests(): Promise<Array<QuoteRequest>>;
    getTotalQuoteRequests(): Promise<bigint>;
    submitQuoteRequest(name: string, phone: string, carName: string, rentType: RentType, message: string | null): Promise<void>;
}
