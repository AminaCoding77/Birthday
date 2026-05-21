"use client";

import { useRouter } from "next/navigation";

const Page = () => {
  const { push } = useRouter();
  return (
    <div className="w-screen h-screen overflow-hidden">
      <div
        className="w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/736x/05/c1/f1/05c1f11916ad1dc7ebab4317bd0988d6.jpg')",
        }}
      >
        <button
          onClick={() => {
            push("/screen-2");
          }}
          className="
      absolute bottom-6 right-5

      px-7 py-3
      rounded-full

      bg-black/10
      backdrop-blur-xl
      border border-black/10

      text-black/70
      text-base font-medium tracking-wide

      shadow-[0_8px_25px_rgba(0,0,0,0.08)]

      active:scale-95
      transition-all duration-200

      overflow-hidden
    "
        >
          <span className="relative z-10 flex items-center gap-2">Open</span>

          <div
            className="
        absolute inset-0
        bg-gradient-to-b
        from-white/40
        to-transparent
        opacity-60
      "
          />
        </button>
      </div>
    </div>
  );
};

export default Page;
