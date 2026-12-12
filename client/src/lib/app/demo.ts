export const DEMO_COOKIE = "rms_demo";
export const DEMO_COOKIE_VALUE = "owner";
export const DEMO_SESSION_MAX_AGE = 60 * 60 * 8;

export type AppSession = {
  kind: "demo" | "user";
  name: string;
  email: string;
  role: string;
  restaurantName: string;
};
