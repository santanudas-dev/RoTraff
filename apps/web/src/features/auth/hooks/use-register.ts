import { useMutation } from "@tanstack/react-query";
import { EmailRegistrationInput } from "@smart-traffic/shared";
import { authApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";

export function useRegister() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: (input: EmailRegistrationInput) => authApi.registerWithEmail(input),
    onSuccess: (response) => {
      setSession(response.user, response.accessToken, response.refreshToken);
    },
  });
}
