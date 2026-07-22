import { httpClient } from "../../../shared/lib/http-client";

export const reportsApi = {
  async verify(reportId: string, isUpvote: boolean): Promise<void> {
    await httpClient.post(`/reports/${reportId}/verify`, { isUpvote });
  },
};
