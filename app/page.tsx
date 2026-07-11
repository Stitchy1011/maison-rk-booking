"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Home() {

  return (
    <main className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-6">

      <div className="max-w-md w-full text-center">

        {/* Logo temporaire */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          src="/logo.jpeg"
          alt="Maison RK"
          className="w-32 h-32 mx-auto rounded-full object-cover shadow-xl"
        />

        {/* Nom */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="
          mt-6
          text-4xl
          font-serif
          text-[#7b1e35]
          "
        >
          Maison RK
        </motion.h1>


        <p className="
          mt-3
          text-gray-600
          text-sm
        ">
          Makeup Artist ✨
          <br />
          Création beauté & élégance
        </p>



        {/* Chat */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="
          mt-8
          bg-white
          rounded-3xl
          shadow-lg
          p-6
          text-left
          "
        >

          <div className="
          bg-[#7b1e35]
          text-white
          rounded-2xl
          p-4
          inline-block
          "
          >
            Bonjour 👋
            <br /><br />

            Bienvenue chez
            <b> Maison RK</b>.
            <br /><br />

            Je vais vous accompagner
            pour votre réservation ✨

          </div>


        </motion.div>

        {/* Bouton réservation */}
        <Link
          href="/booking"
          className="
mt-8
block
w-full
bg-[#7b1e35]
text-white
py-4
rounded-full
shadow-lg
"
        >
          Commencer ma réservation
        </Link>



        {/* Réseaux */}
        <div className="
flex
justify-center
gap-6
mt-8
text-[#7b1e35]
">

          <a
            href="https://linktr.ee/Maisonrk_"
            target="_blank"
            className="hover:scale-110 transition"
          >
            Instagram
          </a>


          <a
            href="https://linktr.ee/Maisonrk_"
            target="_blank"
            className="hover:scale-110 transition"
          >
            <span className="font-bold text-lg">
              f
            </span>
          </a>


          <a
            href="https://linktr.ee/Maisonrk_"
            target="_blank"
            className="hover:scale-110 transition"
          >
            <MessageCircle />
          </a>

        </div>

        <p className="
        mt-8
        text-xs
        text-gray-400
        ">
          © Maison RK
        </p>
      </div>
    </main>
  );
}