"use client";


import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
    Check,
    X,
    Trash2
} from "lucide-react";

const services = [
    {
        id: 1,
        name: "👰 Maquillage Mariée"
    },
    {
        id: 2,
        name: "💋 Maquillage Invitée"
    },
    {
        id: 3,
        name: "📸 Shooting"
    },
    {
        id: 4,
        name: "🎉 Évènement"
    },
    {
        id: 5,
        name: "💄 Cours de maquillage"
    }
];

export default function AdminPage() {

    function getServiceName(id: number) {

        const service = services.find(
            service => service.id === id
        );

        return service
            ? service.name
            : "Service inconnu";

    }


    const [bookings, setBookings] = useState<any[]>([]);



    async function loadBookings() {


        const { data, error } = await supabase

            .from("bookings")

            .select(`
*
`)

            .order(
                "created_at",
                {
                    ascending: false
                }
            );



        if (error) {

            console.log(error);
            return;

        }


        setBookings(data || []);


    }




    useEffect(() => {

        loadBookings();

    }, []);





    async function updateStatus(
        id: number,
        status: string
    ) {


        await supabase

            .from("bookings")

            .update({

                statut: status

            })

            .eq(
                "id",
                id
            );



        loadBookings();


    }




    async function deleteBooking(id: number) {


        await supabase

            .from("bookings")

            .delete()

            .eq(
                "id",
                id
            );



        loadBookings();


    }




    return (

        <main className="
min-h-screen
bg-[#faf7f2]
p-8
">
            <a

                href="/agenda"

                className="
inline-block
mt-6
bg-[#7b1e35]
text-white
px-6
py-3
rounded-full
"

            >

                📅 Voir l'agenda

            </a>

            <div className="
max-w-6xl
mx-auto
">


                <h1 className="
text-4xl
font-serif
text-[#7b1e35]
">

                    Maison RK Dashboard

                </h1>


                <p className="
mt-2
text-gray-600
">

                    Gestion des réservations

                </p>




                <div className="
mt-8
bg-white
rounded-3xl
shadow-lg
overflow-hidden
">


                    <table className="
w-full
text-[#4a1f2b]
">


                        <thead
                            className="
bg-[#7b1e35]
text-white
"
                        >

                            <tr>

                                <th className="p-4 text-left">
                                    Cliente
                                </th>


                                <th className="p-4">
                                    Date
                                </th>


                                <th className="p-4">
                                    Heure
                                </th>


                                <th className="p-4">
                                    Service
                                </th>


                                <th className="p-4">
                                    Statut
                                </th>


                                <th className="p-4">
                                    Actions
                                </th>


                            </tr>

                        </thead>



                        <tbody>


                            {
                                bookings.map((booking) => (


                                    <tr
                                        key={booking.id}
                                        className="
border-b
border-[#ead8d2]
hover:bg-[#fff8f3]
transition
"

                                    >


                                        <td className="p-4">
                                            <p className="
font-semibold
text-[#7b1e35]
">

                                                {booking.nom}

                                            </p>


                                            <p className="
text-sm
text-[#8b6b72]
">

                                                {booking.email}

                                            </p>
                                        </td>




                                        <td className="
p-4
text-center
text-[#4a1f2b]
">
                                            {booking.date}

                                        </td>



                                        <td className="
p-4
text-center
text-[#4a1f2b]
">
                                            {booking.heure}

                                        </td>



                                        <td className="
p-4
text-center
text-[#4a1f2b]
">
                                            {getServiceName(booking.service_id)}
                                        </td>



                                        <td className="
p-4
text-center
text-[#4a1f2b]
">

                                            <span className="
px-4
py-2
rounded-full
bg-[#fff0d8]
text-[#9a6500]
text-sm
font-medium
">

                                                {booking.statut}

                                            </span>


                                        </td>




                                        <td className="
p-4
flex
gap-2
justify-center
">


                                            <button

                                                onClick={() => updateStatus(
                                                    booking.id,
                                                    "confirmed"
                                                )}

                                                className="
bg-green-600
text-white
p-2
rounded-full
"

                                            >

                                                <Check size={18} />

                                            </button>




                                            <button

                                                onClick={() => updateStatus(
                                                    booking.id,
                                                    "refused"
                                                )}

                                                className="
bg-red-600
text-white
p-2
rounded-full
"

                                            >

                                                <X size={18} />

                                            </button>




                                            <button

                                                onClick={() => deleteBooking(
                                                    booking.id
                                                )}

                                                className="
bg-gray-800
text-white
p-2
rounded-full
"

                                            >

                                                <Trash2 size={18} />

                                            </button>



                                        </td>


                                    </tr>


                                ))

                            }



                        </tbody>


                    </table>



                </div>



            </div>



        </main>

    );


}