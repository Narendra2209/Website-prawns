import { ArrowLeft } from "lucide-react";
import { whatsappMessages } from "@/config/site";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-deep relative flex min-h-[80svh] items-center pt-[76px] text-white">
      <div className="container-x py-24 text-center">
        <p className="font-display text-[7rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:2px_rgba(76,201,218,0.6)] sm:text-[10rem]">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">This page swam away</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="light" size="lg">
            <ArrowLeft className="h-5 w-5" /> Back to home
          </ButtonLink>
          <WhatsAppButton message={whatsappMessages.general} label="Ask us on WhatsApp" size="lg" />
        </div>
      </div>
    </section>
  );
}
