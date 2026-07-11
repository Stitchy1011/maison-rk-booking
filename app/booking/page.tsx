"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";


const services = [
    {
        id: 1,
        name: "Maquillage Mariée",
        emoji: "👰"
    },
    {
        id: 2,
        name: "Maquillage Invitée",
        emoji: "💋"
    },
    {
        id: 3,
        name: "Shooting",
        emoji: "📸"
    },
    {
        id: 4,
        name: "Évènement",
        emoji: "🎉"
    },
    {
        id: 5,
        name: "Cours de maquillage",
        emoji: "💄"
    }
];


export default function BookingPage() {


    const [step, setStep] = useState(1);

    const [finished, setFinished] = useState(false);
    const [sent, setSent] = useState(false);

    const [booking, setBooking] = useState({

        service: "",
        serviceId: 0,

        date: "",
        heure: "",

        lieu: "",

        personnes: "",

        options: "",

        commentaire: "",

        nom: "",
        telephone: "",
        email: "",
        instagram: ""

    });



    function update(field: string, value: string) {

        setBooking({

            ...booking,

            [field]: value

        });

    }



    async function sendBooking() {
        if (!booking.date) {

            alert("Veuillez choisir une date 📅");
            return;

        }


        if (!booking.heure) {

            alert("Veuillez choisir une heure ⏰");
            return;

        }

        console.log(
            "ENVOI RESERVATION",
            booking
        );


        const { data, error } = await supabase
            .from("bookings")
            .insert({

                nom: booking.nom,

                telephone: booking.telephone,

                email: booking.email,

                instagram: booking.instagram,

                service_id: booking.serviceId,

                date: booking.date,

                heure: booking.heure,

                lieu: booking.lieu,

                personnes: Number(booking.personnes),

                options: {
                    details: booking.options
                },

                commentaire: booking.commentaire,

                statut: "pending"

            });



        console.log(
            "DATA :",
            data
        );


        console.log(
            "ERROR :",
            error
        );



        if (error) {

            alert(
                "Erreur : " + error.message
            );

            return;

        }
        setSent(true);
    }




    return (

        <main className="
        min-h-screen
        bg-[#faf7f2]
        px-6
        py-10
        ">


            <div className="
            max-w-xl
            mx-auto
            ">


                <h1 className="
                text-3xl
                font-serif
                text-[#7b1e35]
                text-center
                ">
                    Maison RK
                </h1>


                <p className="
                text-center
                text-gray-600
                mt-2
                ">
                    Réservation beauté ✨
                </p>



                <div className="
                mt-8
                text-sm
                text-gray-500
                text-center
                ">
                    Étape {step}/8
                </div>



                <div className="
                w-full
                bg-gray-200
                rounded-full
                h-2
                mt-2
                ">

                    <div

                        className="
                        bg-[#7b1e35]
                        h-2
                        rounded-full
                        transition-all
                        "

                        style={{
                            width: `${step / 8 * 100}%`
                        }}

                    />

                </div>



                <motion.div

                    initial={{
                        opacity: 0,
                        y: 20
                    }}

                    animate={{
                        opacity: 1,
                        y: 0
                    }}

                    className="
                    mt-8
                    bg-white
                    rounded-3xl
                    shadow-lg
                    p-6
                    "

                >


                    <div className="
                    bg-[#7b1e35]
                    text-white
                    rounded-2xl
                    p-4
                    ">

                        Bonjour 👋

                        <br /><br />

                        Bienvenue chez <b>Maison RK</b>

                        <br /><br />


                        {step === 1 && "Quelle prestation souhaitez-vous réserver ? ✨"}

                        {step === 2 && "Quelle date souhaitez-vous ? 📅"}

                        {step === 3 && "À quelle heure souhaitez-vous venir ? ⏰"}

                        {step === 4 && "Quel sera le lieu de la prestation ? 📍"}

                        {step === 5 && "Combien de personnes sont concernées ? 👥"}

                        {step === 6 && "Souhaitez-vous des options supplémentaires ? ✨"}

                        {step === 7 && "Un commentaire ou une précision ? 💬"}

                        {step === 8 && "Pour finaliser votre réservation, laissez-moi vos coordonnées 👤"}

                    </div>



                    <div className="mt-6">


                        {step === 1 && (

                            <div className="space-y-3">

                                {
                                    services.map(service => (

                                        <button

                                            key={service.id}

                                            onClick={() => {

                                                setBooking({

                                                    ...booking,

                                                    service: service.name,

                                                    serviceId: service.id

                                                });

                                                setStep(2);

                                            }}

                                            className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]
text-[#7b1e35]
font-medium
rounded-2xl
p-4
text-left
shadow-sm
hover:bg-[#7b1e35]
hover:text-white
transition-all
duration-300
"

                                        >

                                            {service.emoji}
                                            {" "}
                                            {service.name}

                                        </button>

                                    ))
                                }

                            </div>

                        )}



                        {step === 2 && (

                            <input

                                type="date"

                                onChange={(e) => update("date", e.target.value)}

                                className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"

                            />

                        )}



                        {step === 3 && (

                            <input

                                type="time"

                                onChange={(e) => update("heure", e.target.value)}

                                className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"

                            />

                        )}



                        {step === 4 && (

                            <input

                                placeholder="Adresse de la prestation"

                                onChange={(e) => update("lieu", e.target.value)}

                                className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"

                            />

                        )}



                        {step === 5 && (

                            <input

                                type="number"

                                placeholder="Nombre de personnes"

                                onChange={(e) => update("personnes", e.target.value)}

                                className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"

                            />

                        )}



                        {step === 6 && (

                            <input

                                placeholder="Faux cils, coiffure..."

                                onChange={(e) => update("options", e.target.value)}

                                className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"

                            />

                        )}



                        {step === 7 && (

                            <textarea

                                placeholder="Votre message..."

                                onChange={(e) => update("commentaire", e.target.value)}

                                className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
min-h-[120px]
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"

                            />

                        )}



                        {step === 8 && (

                            <div className="space-y-3">


                                <input
                                    placeholder="Votre nom"
                                    onChange={(e) => update("nom", e.target.value)}
                                    className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"                                />


                                <input
                                    placeholder="Téléphone"
                                    onChange={(e) => update("telephone", e.target.value)}
                                    className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"                                />


                                <input
                                    placeholder="Email"
                                    type="email"
                                    onChange={(e) => update("email", e.target.value)}
                                    className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"                                />


                                <input
                                    placeholder="Instagram"
                                    onChange={(e) => update("instagram", e.target.value)}
                                    className="
w-full
bg-[#fff8f3]
border
border-[#7b1e35]/30
text-[#7b1e35]
placeholder:text-[#9b6b75]
rounded-xl
p-4
outline-none
focus:border-[#7b1e35]
focus:ring-2
focus:ring-[#7b1e35]/20
transition
"                                />

                            </div>

                        )}



                        {step > 1 && step < 8 && (

                            <button

                                onClick={() => {


                                    if (step === 2 && !booking.date) {

                                        alert("Choisissez une date 📅");
                                        return;

                                    }


                                    if (step === 3 && !booking.heure) {

                                        alert("Choisissez une heure ⏰");
                                        return;

                                    }


                                    if (step === 4 && !booking.lieu) {

                                        alert("Indiquez le lieu 📍");
                                        return;

                                    }


                                    if (step === 5 && !booking.personnes) {

                                        alert("Indiquez le nombre de personnes 👥");
                                        return;

                                    }


                                    setStep(step + 1);


                                }}

                                className="
mt-6
w-full
bg-[#7b1e35]
text-white
p-4
rounded-full
"

                            >
                                Continuer
                            </button>

                        )}



                        {step === 8 && (

                            <button

                                onClick={() => setFinished(true)}

                                className="
                            mt-6
                            w-full
                            bg-[#7b1e35]
                            text-white
                            p-4
                            rounded-full
                            "

                            >

                                Voir ma réservation

                            </button>

                        )}



                    </div>


                </motion.div>



            </div>



            {finished && (

                <div className="
                fixed
                inset-0
                bg-black/30
                flex
                items-center
                justify-center
                px-6
                ">


                    <div className="
                    bg-white
                    rounded-3xl
                    p-6
                    max-w-md
                    w-full
                    ">


                        <h2 className="
                        text-2xl
                        text-[#7b1e35]
                        font-serif
                        ">
                            Votre demande ✨
                        </h2>


                        <div className="
mt-5
space-y-3
bg-[#fff8f3]
rounded-2xl
p-4
text-[#7b1e35]
">
                            <p>💄 {booking.service}</p>
                            <p>📅 {booking.date}</p>
                            <p>⏰ {booking.heure}</p>
                            <p>📍 {booking.lieu}</p>
                            <p>👥 {booking.personnes}</p>
                            <p>👤 {booking.nom}</p>
                            <p>📞 {booking.telephone}</p>
                            <p>📧 {booking.email}</p>

                        </div>


                        <button

                            onClick={sendBooking}

                            className="
                        mt-6
                        w-full
                        bg-[#7b1e35]
                        text-white
                        p-4
                        rounded-full
                        "

                        >

                            Envoyer ma demande ❤️

                        </button>


                    </div>


                </div>

            )}

            {sent && (

                <motion.div

                    initial={{
                        opacity: 0
                    }}

                    animate={{
                        opacity: 1
                    }}

                    className="
fixed
inset-0
bg-[#faf7f2]
flex
items-center
justify-center
px-6
z-50
"

                >

                    <div

                        className="
max-w-md
w-full
bg-white
rounded-[35px]
shadow-2xl
p-8
text-center
"

                    >


                        <div

                            className="
w-24
h-24
mx-auto
rounded-full
bg-[#7b1e35]
flex
items-center
justify-center
text-white
text-4xl
"

                        >

                            ✨

                        </div>


                        <h2

                            className="
mt-6
text-3xl
font-serif
text-[#7b1e35]
"

                        >

                            Merci {booking.nom} ❤️

                        </h2>



                        <p

                            className="
mt-4
text-gray-600
leading-relaxed
"

                        >

                            Votre demande de réservation a bien été reçue.

                            <br />

                            Maison RK revient vers vous très rapidement
                            pour confirmer votre prestation.

                        </p>



                        <div

                            className="
mt-6
bg-[#fff8f3]
rounded-2xl
p-5
text-left
text-[#7b1e35]
space-y-2
"

                        >

                            <p>
                                💄 {booking.service}
                            </p>

                            <p>
                                📅 {booking.date}
                            </p>

                            <p>
                                ⏰ {booking.heure}
                            </p>

                            <p>
                                📍 {booking.lieu}
                            </p>

                        </div>



                        <button

                            onClick={() => window.location.href = "/"}

                            className="
mt-8
w-full
bg-[#7b1e35]
text-white
p-4
rounded-full
shadow-lg
hover:bg-[#64152b]
transition
"

                        >

                            Retour à l'accueil

                        </button>



                    </div>


                </motion.div>

            )}
        </main>

    );

}