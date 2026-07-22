import { UpdateProfileInput, UserProfile } from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

export const profileApi = {
  async updateProfile(input: UpdateProfileInput): Promise<UserProfile> {
    const response = await httpClient.patch<UserProfile>("/users/me", input);
    return response.data;
  },
};
