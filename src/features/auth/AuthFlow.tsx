"use client";
import { useReducer } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "./AuthLayout";
import { Pinned } from "./Pinned";
import { flowReducer, initialStep } from "./flow";
import { nextPath } from "./nextPath";
import { ProfileStep } from "./steps/ProfileStep";
import { IdentifyStep } from "./steps/IdentifyStep";
import { OtpStep } from "./steps/OtpStep";
import { PasswordStep } from "./steps/PasswordStep";
import { ResetStep } from "./steps/ResetStep";

export function AuthFlow() {
  const [step, dispatch] = useReducer(flowReducer, initialStep);
  const router = useRouter();

  return (
    <AuthLayout soft={step.name === "identify"}>
      {step.name === "identify" && step.method === "email" && (
        <Pinned top={174} className="max-w-[560px]">
          <IdentifyStep key="email" method="email" dispatch={dispatch} />
        </Pinned>
      )}
      {step.name === "identify" && step.method === "phone" && <IdentifyStep key="phone" method="phone" dispatch={dispatch} />}
      {step.name === "password" && (
        <Pinned top={step.isNew ? 267 : 251} className="max-w-[560px]">
          <PasswordStep email={step.email} isNew={step.isNew} dispatch={dispatch} onSignedIn={() => router.push(nextPath(location.search, "/bookings"))} />
        </Pinned>
      )}
      {(step.name === "reset" || step.name === "inbox") && (
        <Pinned top={251} className="max-w-[560px]">
          <ResetStep email={step.email} sent={step.name === "inbox"} dispatch={dispatch} />
        </Pinned>
      )}
      {step.name === "otp" && <OtpStep phone={step.phone} dispatch={dispatch} />}
      {step.name === "profile" && (
        <Pinned top={222} className="max-w-[440px]">
          <ProfileStep onDone={() => router.push(nextPath(location.search, "/welcome"))} />
        </Pinned>
      )}
    </AuthLayout>
  );
}
