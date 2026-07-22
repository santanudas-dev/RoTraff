import { useMutation } from "@tanstack/react-query";
import { EmailLoginInput } from "@smart-traffic/shared";
import { authApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";

export function useLogin() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: (input: EmailLoginInput) => authApi.loginWithEmail(input),
    onSuccess: (response) => {
      setSession(response.user, response.accessToken, response.refreshToken);
    },
  });
}
