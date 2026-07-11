"use client";


import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import {
    Calendar,
    dateFnsLocalizer
} from "react-big-calendar";

import {
    format,
    parse,
    startOfWeek,
    getDay
} from "date-fns";

import { fr } from "date-fns/locale/fr";

import "react-big-calendar/lib/css/react-big-calendar.css";
import "./calendar.css";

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

const locales = {
    fr: fr
};
const formats = {
    monthHeaderFormat: "MMMM yyyy",
    dayHeaderFormat: "EEEE dd MMMM",
    dayRangeHeaderFormat: ({ start, end }: any) =>
        `${format(start, "dd MMMM yyyy", { locale: fr })} - ${format(end, "dd MMMM yyyy", { locale: fr })}`,
};


const localizer = dateFnsLocalizer({

    format,
    parse,
    startOfWeek,
    getDay,
    locales

});



export default function AgendaPage() {


    const [events, setEvents] = useState<any[]>([]);
    const [selectedBooking, setSelectedBooking] = useState<any>(null);

    async function updateStatus(
        id: number,
        status: string
    ) {

        const { error } = await supabase
            .from("booking")
            .update({
                statut: status
            })
            .eq(
                "id",
                id
            );


        if (error) {

            alert(
                "Erreur : " + error.message
            );

            return;

        }


        // recharge le calendrier

        loadBookings();

    }

    async function loadBookings() {


        const { data, error } = await supabase

            .from("bookings")

            .select("*");



        if (error) {

            console.log(error);
            return;

        }



        const formatted = data.map(
            booking => ({

                title: booking.nom,

                start:
                    new Date(
                        `${booking.date}T${booking.heure}`
                    ),

                end:
                    new Date(
                        `${booking.date}T${booking.heure}`
                    ),

                statut: booking.statut,

                service: booking.service_id,

                heure: booking.heure,

                details: booking

            })
        );



        setEvents(formatted);


    }




    useEffect(() => {

        loadBookings();

    }, []);


    function eventStyleGetter(event: any) {

        let background = "#7b1e35"; // bordeaux par défaut


        if (event.statut === "confirmed") {
            background = "#166534"; // vert
        }


        if (event.statut === "refused") {
            background = "#991b1b"; // rouge
        }


        if (event.statut === "pending") {
            background = "#9a6500"; // or
        }


        return {

            style: {
                backgroundColor: background,
                borderRadius: "12px",
                color: "white",
                border: "none",
                padding: "5px",
                fontWeight: "500"
            }

        };

    }
    function EventComponent({
        event,
        getServiceName
    }: any) {

        return (

            <div>

                <div className="font-semibold">

                    {event.title}

                </div>


                <div className="text-xs">

                    💄 {getServiceName(event.service)}
                </div>


                <div className="text-xs">

                    ⏰ {event.heure}

                </div>


            </div>

        );

    }

    function handleSelectEvent(event: any) {

        setSelectedBooking(event.details);

    }

    function getServiceName(id: number) {

        const service = services.find(
            service => service.id === id
        );


        return service
            ? service.name
            : "Service inconnu";

    }

    return (

        <main className="
min-h-screen
bg-[#faf7f2]
p-8
">


            <h1 className="
text-4xl
font-serif
text-[#7b1e35]
mb-8
">

                Agenda Maison RK 📅

            </h1>



            <div className="
bg-white
rounded-3xl
p-6
shadow-lg
">


                <Calendar

                    localizer={localizer}

                    events={events}

                    startAccessor="start"

                    endAccessor="end"

                    culture="fr"

                    messages={{

                        today: "Aujourd'hui",

                        previous: "Précédent",

                        next: "Suivant",

                        month: "Mois",

                        week: "Semaine",

                        day: "Jour",

                        agenda: "Agenda",

                        date: "Date",

                        time: "Heure",

                        event: "Rendez-vous",

                        noEventsInRange: "Aucune réservation"

                    }}
                    components={{
                        event: (props: any) =>
                            <EventComponent
                                {...props}
                                getServiceName={getServiceName}
                            />
                    }}

                    eventPropGetter={eventStyleGetter}

                    onSelectEvent={handleSelectEvent}

                    style={{
                        height: 700
                    }}

                />


            </div>

            {selectedBooking && (

                <div className="
fixed
inset-0
bg-black/40
flex
items-center
justify-center
px-6
z-50
">


                    <div className="
bg-white
rounded-3xl
shadow-2xl
p-8
max-w-md
w-full
">


                        <h2 className="
text-3xl
font-serif
text-[#7b1e35]
">

                            {selectedBooking.nom}

                        </h2>



                        <div className="
mt-6
space-y-3
text-[#4a1f2b]
">


                            <p>
                                💄 Service : {getServiceName(selectedBooking.service_id)}
                            </p>

                            <p>
                                📅 Date : {selectedBooking.date}
                            </p>


                            <p>
                                ⏰ Heure : {selectedBooking.heure}
                            </p>


                            <p>
                                📍 Lieu : {selectedBooking.lieu}
                            </p>


                            <p>
                                👥 Personnes : {selectedBooking.personnes}
                            </p>


                            <p>
                                📞 Téléphone : {selectedBooking.telephone}
                            </p>


                            <p>
                                📧 Email : {selectedBooking.email}
                            </p>


                            <p>
                                📝 Commentaire : {selectedBooking.commentaire}
                            </p>


                        </div>



                        <div className="
mt-8
flex
gap-3
">


                            <button

                                onClick={() => {

                                    updateStatus(
                                        selectedBooking.id,
                                        "confirmed"
                                    );

                                    setSelectedBooking(null);

                                }}

                                className="
flex-1
bg-green-600
text-white
p-3
rounded-full
"

                            >

                                🟢 Confirmer

                            </button>



                            <button

                                onClick={() => {

                                    updateStatus(
                                        selectedBooking.id,
                                        "refused"
                                    );

                                    setSelectedBooking(null);

                                }}

                                className="
flex-1
bg-red-600
text-white
p-3
rounded-full
"

                            >

                                🔴 Refuser

                            </button>


                        </div>



                        <button

                            onClick={() => setSelectedBooking(null)}

                            className="
mt-4
w-full
bg-[#7b1e35]
text-white
p-3
rounded-full
"

                        >

                            Fermer

                        </button>



                    </div>


                </div>

            )}

        </main>

    );


}