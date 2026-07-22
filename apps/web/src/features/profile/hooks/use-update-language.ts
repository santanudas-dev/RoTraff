import { useMutation } from "@tanstack/react-query";
import { profileApi } from "../api/profile.api";

export function useUpdateLanguage() {
  return useMutation({
    mutationFn: (preferredLanguage: "en" | "hi" | "bn") =>
      profileApi.updateProfile({ preferredLanguage }),
  });
}
