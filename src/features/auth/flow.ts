export type Method = "email" | "phone";

export type Step =
  | { name: "identify"; method: Method }
  | { name: "password"; email: string; isNew: boolean }
  | { name: "reset"; email: string }
  | { name: "inbox"; email: string }
  | { name: "otp"; phone: string }
  | { name: "profile" };

export type Action =
  | { type: "method"; method: Method }
  | { type: "email"; email: string; exists: boolean }
  | { type: "phone"; phone: string }
  | { type: "forgot" }
  | { type: "sent" }
  | { type: "verified" }
  | { type: "back" };

export const initialStep: Step = { name: "identify", method: "email" };

export function flowReducer(step: Step, action: Action): Step {
  switch (action.type) {
    case "method":
      return { name: "identify", method: action.method };
    case "email":
      return { name: "password", email: action.email, isNew: !action.exists };
    case "phone":
      return { name: "otp", phone: action.phone };
    case "forgot":
      return step.name === "password" ? { name: "reset", email: step.email } : step;
    case "sent":
      return step.name === "reset" ? { name: "inbox", email: step.email } : step;
    case "verified":
      return { name: "profile" };
    case "back":
      if (step.name === "reset" || step.name === "inbox") {
        return { name: "password", email: step.email, isNew: false };
      }
      return { name: "identify", method: step.name === "otp" ? "phone" : "email" };
  }
}
