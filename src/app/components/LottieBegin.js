"use client";

import Lottie from "lottie-react";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";
import beginAnimation from "../../../public/begin.json";

// Đặt lại đúng theo tên State Machine & Input trong file mood-machine.riv của bạn
const STATE_MACHINE_NAME = "State Machine 1";
const INPUT_NAME = "Tap";

export default function LottieBegin() {
  const { rive, RiveComponent } = useRive({
    src: "/mood-machine.riv",
    stateMachines: [STATE_MACHINE_NAME],
    autoplay: true,
  });

  const input = useStateMachineInput(rive, STATE_MACHINE_NAME, INPUT_NAME);

  const handleClick = () => {
    if (!input) return;

    // Nếu là Trigger
    if ("fire" in input && typeof input.fire === "function") {
      input.fire();
      return;
    }

    // Nếu là Boolean
    if (typeof input.value === "boolean") {
      input.value = !input.value;
      return;
    }

    // Nếu là Number, ví dụ tăng 1 mỗi lần click
    if (typeof input.value === "number") {
      input.value = input.value + 1;
    }
  };

  return (
    <>
      {/* Mobile: dùng Lottie begin.json, không cần card hay click */}
      <div className="flex w-full items-center justify-center md:hidden">
        <Lottie
          animationData={beginAnimation}
          loop
          className="h-72 w-72 drop-shadow-[0_18px_60px_rgba(168,85,247,0.55)]"
        />
      </div>

      {/* Desktop / tablet: dùng Rive tương tác */}
      <div
        className="relative hidden w-full cursor-pointer items-center justify-center md:flex"
        onClick={handleClick}
      >
        <div className="relative h-[420px] w-[320px] drop-shadow-[0_18px_60px_rgba(168,85,247,0.55)] lg:h-[520px] lg:w-[380px]">
          <RiveComponent />
        </div>
      </div>
    </>
  );
}

