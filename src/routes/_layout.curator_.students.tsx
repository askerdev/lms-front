import { createFileRoute } from "@tanstack/react-router";
import PageContainer from "@/components/ui/PageContainer";

import { AllRoles } from "@/constants/enums";
import { GuardAccessOnlyBy } from "@/utils/auth";
import CuratorStudents from "@/features/curator/pages/CuratorStudents";

export const Route = createFileRoute("/_layout/curator/students")({
  beforeLoad: GuardAccessOnlyBy(AllRoles.curator),
  component: () => (
    <PageContainer>
      <CuratorStudents />
    </PageContainer>
  ),
});
