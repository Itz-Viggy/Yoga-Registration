import Image from "next/image";
import Link from "next/link";
import PracticeTabs from "./PracticeTabs";

export const metadata = {
  title: "SKY Exercise Handbook | SKY Yoga",
};

export default function HandbookPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <header className="w-full py-4 border-b relative" style={{ borderColor: "#a57d6b", backgroundColor: "white" }}>
        <Link href="/" className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <Image
            src="/Vethathri-Maharishi-1-removebg-preview.png"
            alt="SKY Yoga home"
            width={48}
            height={48}
          />
        </Link>
        <h1 className="text-2xl font-bold text-center text-black px-16">
          SKY Exercise <br />
          Handbook
        </h1>
      </header>

      <main className="p-4 md:p-12">
        <PracticeTabs />
      </main>
    </div>
  );
}
