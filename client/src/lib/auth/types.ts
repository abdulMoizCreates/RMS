export type AuthFieldErrors = Partial<
  Record<
    "fullName" | "email" | "password" | "newPassword" | "confirmPassword",
    string
  >
>;

export type AuthState = {
  status: "idle" | "error" | "notice";
  message?: string;
  fieldErrors?: AuthFieldErrors;
};

export const initialAuthState: AuthState = { status: "idle" };
