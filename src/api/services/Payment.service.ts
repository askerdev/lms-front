import { request } from "@/lib/request";
import {
  ICreatePaymentDTO,
  ICreateServicePaymentDTO,
  ICreateServicePaymentRestDTO,
} from "@/types/request.api";

export default class PaymentService {
  static async create(payload: ICreatePaymentDTO) {
    const { data } = await request.post("/payments/create", payload);
    return data;
  }

  static async service(payload: ICreateServicePaymentDTO) {
    const { data } = await request.post<ICreateServicePaymentRestDTO>(
      "/payments/service",
      payload,
    );
    return data;
  }
}
