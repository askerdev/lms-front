import { ChangeEvent, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import Flex from "@/components/ui/Flex";
import Table from "@/components/ui/Table";
import Typography from "@/components/ui/Typography";
import { CuratorStudentsTableContainer } from "./styled";
import { IStudentProfileRes } from "@/types/response.api";
import useGetCuratorStudents from "@/api/queries/user/useGetCuratorStudents.ts";
import { IPagination } from "@/types/units.api.ts";
import Input from "@/components/ui/Input";
import useDebounce from "@/hooks/useDebounce.ts";
import ChatCuratorButton from "@/components/ChatButton/ChatCuratorButton.tsx";

const studentColumns: ColumnDef<IStudentProfileRes>[] = [
  {
    header: "Имя",
    cell: (props) => (
      <ChatCuratorButton
        key={props.row.original.student.id}
        isTable
        studentId={props.row.original.student.id}
        text={props.row.original.name}
      />
    ),
  },
  {
    header: "Email",
    cell: (props) => (
      <ChatCuratorButton
        key={props.row.original.student.id}
        isTable
        studentId={props.row.original.student.id}
        text={props.row.original.email}
      />
    ),
  },
];

const defaultPagination: IPagination = {
  page: 0,
  pageSize: 10,
};

const CuratorStudents = () => {
  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState(defaultPagination);

  const { data, isPending: isDataPending } = useGetCuratorStudents({
    ...pagination,
    search,
  });

  const handleSearch = useDebounce((e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value.trim());
  }, 300);

  return (
    <Flex $flexDirection="column" $gap={{ default: 32 }}>
      <Flex $flexDirection="column">
        <Typography $variant="h2">Список ваших студентов</Typography>
      </Flex>
      <Input placeholder="Поиск" isSearch onChange={handleSearch} />
      <CuratorStudentsTableContainer>
        <Table
          data={data}
          isLoading={isDataPending}
          columns={studentColumns}
          pagination={pagination}
          setPagination={setPagination}
          $borderRadius="0 6px 6px 6px"
        />
      </CuratorStudentsTableContainer>
    </Flex>
  );
};

export default CuratorStudents;
