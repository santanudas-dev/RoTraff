import { useMutation } from "@tanstack/react-query";
import { reportsApi } from "../api/reports.api";

export function useVerifyReport() {
  return useMutation({
    mutationFn: ({ reportId, isUpvote }: { reportId: string; isUpvote: boolean }) =>
      reportsApi.verify(reportId, isUpvote),
  });
}
