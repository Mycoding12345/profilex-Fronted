// D:\profilex\profilex-fe\app\auth\signup\page.tsx
import Image from "next/image";
import ParticleBackground from "@/components/Auth/ParticleBackground";
import SignupForm from "@/components/Auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* BACKGROUND IMAGE - Dark city skyline */}
      <Image
        src="/images/images1.jpg"
        alt="bg"
        fill
        priority
        className="object-cover z-0 opacity-50"
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-[5]" />

      {/* PARTICLE ANIMATION */}
      <div className="absolute inset-0 z-10">
        <ParticleBackground />
      </div>

      {/* SIGNUP FORM - Centered */}
      <div className="relative z-20 min-h-screen flex items-center justify-center p-4">
        <SignupForm />
      </div>
    </div>
  );
}