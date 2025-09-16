import { yupResolver } from "@hookform/resolvers/yup";
import { FormProvider, useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import Flex from "@/components/ui/Flex";
import Spinner from "@/components/ui/icons/Spinner";
import useCreateServicePayment from "@/api/queries/payments/useCreateServicePayment.ts";
import {
  PaymentServiceSchema,
  TPaymentServiceSchema,
} from "@/api/schemas/payment.ts";
import FormTextInput from "../../../../components/FormTextInput";
import Center from "@/components/ui/Center";

interface IBalanceServiceFormProps {
  onSuccess?: () => void;
}

const BalanceServiceForm = ({ onSuccess }: IBalanceServiceFormProps) => {
  const createPayment = useCreateServicePayment({
    onSuccess,
  });
  const disabled = createPayment.isPending;

  const methods = useForm<TPaymentServiceSchema>({
    resolver: yupResolver(PaymentServiceSchema),
  });

  const onSubmit = async (data: TPaymentServiceSchema) => {
    const result = await createPayment.mutateAsync(data);

    if (result?.paymentUrl) {
      window.location.assign(result.paymentUrl);
    }
  };

  if (disabled) {
    return (
      <Center>
        <Spinner $size={48} />
      </Center>
    );
  }

  return (
    <FormProvider {...methods}>
      <Flex
        onSubmit={methods.handleSubmit(onSubmit)}
        as="form"
        $flexDirection="column"
        $justifyContent="space-between"
        $height="100%"
        $gap={40}
      >
        <Flex $flexDirection="column" $justifyContent="space-between" $gap={40}>
          <FormTextInput<TPaymentServiceSchema>
            disabled={disabled}
            name="amount"
            defaultValue={0}
            label="Сумма пополнения"
            $textVariant="button"
            $withBottomLine
          />
        </Flex>

        <Button type="submit" $variant="primary">
          {disabled ? <Spinner /> : "Перейти к оплате"}
        </Button>
      </Flex>
    </FormProvider>
  );
};
export default BalanceServiceForm;
