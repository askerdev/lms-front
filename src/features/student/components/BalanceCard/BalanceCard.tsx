import { useState } from "react";
import Button from "@/components/ui/Button";
import Typography from "@/components/ui/Typography";
import {
  BalanceCardContainer,
  BalanceCardTextContainer,
} from "@/features/student/components/BalanceCard/styled";
import BalanceServiceForm from "@/features/student/components/BalanceCard/BalanceServiceForm.tsx";
import Modal from "@/components/Modal";

type TBalanceCardProps = {
  balance: number;
};

const BalanceCard = ({ balance }: TBalanceCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <BalanceCardContainer>
        <BalanceCardTextContainer>
          <Typography $variant="button" $color="gray_300">
            {balance} ₽
          </Typography>
          <Typography $variant="text2" $color="gray_200">
            Здесь отображается твой текущий баланс
          </Typography>
        </BalanceCardTextContainer>
        <Button $variant="primary" onClick={() => setIsOpen(true)}>
          Пополнить
        </Button>
      </BalanceCardContainer>
      <Modal $height="300px" open={isOpen} onClose={() => setIsOpen(false)}>
        <BalanceServiceForm />
      </Modal>
    </>
  );
};

export default BalanceCard;
