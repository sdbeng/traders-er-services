import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <div className="max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-zinc-900">
          <h1 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-white">
            Welcome to Traders Emergency Services
          </h1>
          <p className="mb-6 text-zinc-700 dark:text-zinc-300">
            Licensed Traders Emergency Services demo application serving Berkeley
            and the East Bay. Tap to call us now!
          </p>
          <a
            href="tel:+1234567890"
            className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Call Now
          </a>
        </div>
      </main>
    </div>
  );
}
