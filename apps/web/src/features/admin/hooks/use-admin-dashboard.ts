import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ReportStatus } from "@smart-traffic/shared";
import { adminApi } from "../api/admin.api";

export function useDashboardStats() {
  return useQuery({
    queryKey: ["admin", "dashboard-stats"],
    queryFn: () => adminApi.getDashboardStats(),
    refetchInterval: 30_000,
  });
}

export function usePendingReports(page: number) {
  return useQuery({
    queryKey: ["admin", "reports", page],
    queryFn: () => adminApi.getPendingReports(page),
  });
}

export function useUpdateReportStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReportStatus }) =>
      adminApi.updateReportStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "reports"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard-stats"] });
    },
  });
}
