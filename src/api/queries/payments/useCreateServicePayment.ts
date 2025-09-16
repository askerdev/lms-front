import {
  useMutation,
  UseMutationOptions,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { userKeys } from "@/api/queries/keys";
import PaymentService from "@/api/services/Payment.service";
import {
  ICreateServicePaymentDTO,
  ICreateServicePaymentRestDTO,
} from "@/types/request.api";
import { APIError } from "@/types/units.api";

const CreateServicePayment = (
  options?: UseMutationOptions<
    ICreateServicePaymentRestDTO,
    APIError,
    ICreateServicePaymentDTO,
    unknown
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: PaymentService.service,
    ...(options ?? {}),
    onSuccess: async (...args) => {
      await qc.invalidateQueries({ queryKey: userKeys.all });
      // toast.success("Баланс успешно изменён");
      options?.onSuccess?.(...args);
    },
    onError: (err, ...args) => {
      toast.error(`Возникла ошибка: ${err.message}`);
      console.log(err);
      options?.onError?.(err, ...args);
    },
  });
};

export default CreateServicePayment;
