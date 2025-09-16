import { useQuery } from "@tanstack/react-query";
import { userKeys } from "@/api/queries/keys";
import UserService from "@/api/services/User.service";
import { ICuratorStudentsFilter } from "@/types/request.api";
import { IStudentProfileRes } from "@/types/response.api.ts";

const useGetCuratorStudents = <T = IStudentProfileRes>(
  filter: ICuratorStudentsFilter,
  enabled = true,
) =>
  useQuery({
    queryFn: () => UserService.curatorStudentsList<T>(filter),
    queryKey: userKeys.list(filter),
    enabled,
  });

export default useGetCuratorStudents;
