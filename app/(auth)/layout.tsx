import React from "react";
import Image from "next/image";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen">
      <section className="hidden w-1/3 flex-col justify-center gap-8 bg-brand px-10 py-10 text-white lg:flex xl:w-2/5">
        <div className="flex items-center gap-2">
          <Image
            src="/assets/icons/logo-full.svg"
            alt="Logo"
            width={220}
            height={80}
            className="h-auto w-[220px]"
            priority
          />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl text-white font-bold leading-tight">
            Manage your files the best way
          </h1>
          <p className="text-sm text-white/90">
            Store it is the best storage solution out there.
          </p>
        </div>

        <Image
          src="/assets/images/files.png"
          alt="Files illustration"
          width={280}
          height={280}
          className="mx-auto transition-transform duration-300 hover:scale-105 hover:rotate-2"
        />
      </section>

      <section className="flex flex-1 items-center justify-center p-8">
        {children}
      </section>
    </div>
  );
};

export default Layout;
