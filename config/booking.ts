
/* RIGHT COLUMN — form card */
/* ===================================================
AUREX — Booking Page Content
=================================================== */

export const BOOKING_CONTENT = {
    meta: {
        title: "Book an Appointment",
        description:
            "Book a PPF, ceramic coating or detailing appointment with AUREX. Fill the form — our team will contact you to confirm.",
    },

    /* FULL-WIDTH HEADER */
    header: {
        eyebrow: "Book an Appointment",
        title: {
            prefix: "Reserve your",
            accent: "slot",
            suffix: ".",
        },
        lede:
            "Fill the form and our team will personally reach out to confirm your appointment, answer any questions and guide you through the next step.",
    },

    /* LEFT COLUMN — info */
    left: {
        points: [
            {
                title: "We contact you",
                detail:
                    "A specialist calls or emails within 3 working hours to confirm your slot and answer any questions.",
            },
            {
                title: "No deposit required",
                detail:
                    "Nothing to pay until the day of your appointment. Full pricing confirmed before we begin.",
            },
            {
                title: "Free consultation",
                detail:
                    "We inspect your car's paint, measure clear coat and recommend the right service before booking.",
            },
        ],

        hours: {
            label: "Studio hours",
            value: "Mon – Sat · 10:00 AM – 10:00 PM",
            note: "Closed Sundays & public holidays",
        },

        contact: {
            label: "Prefer to talk?",
            title: "Reach the studio directly",
            note: "Call, email or message us — we usually reply within an hour during studio hours.",

            phoneLabel: "Call or WhatsApp",
            emailLabel: "Email",
            addressLabel: "Studio",
            socialLabel: "Follow",
        },
    },

    /* RIGHT COLUMN — form card */
    form: {
        label: "Booking request",
        ticketNo: "REQ · 001",

        services: [
            { id: "ppf", label: "Paint Protection Film", price: "From $2,400" },
            { id: "ceramic", label: "Ceramic Coating", price: "From $900" },
            { id: "correction", label: "Paint Correction", price: "From $500" },
            { id: "interior", label: "Interior Detailing", price: "From $350" },
            { id: "tint", label: "Window Tinting", price: "From $450" },
            { id: "maintenance", label: "Maintenance Wash", price: "From $120" },
        ],

        /* 10:00 AM → 10:00 PM */
        timeSlots: [
            "10:00 AM",
            "11:00 AM",
            "12:00 PM",
            "1:00 PM",
            "2:00 PM",
            "3:00 PM",
            "4:00 PM",
            "5:00 PM",
            "6:00 PM",
            "7:00 PM",
            "8:00 PM",
            "9:00 PM",
            "10:00 PM",
        ],

        /* Field labels — simple + international */
        labels: {
            service: "Service",
            brand: "Car brand",
            model: "Car model",
            year: "Year",
            date: "Preferred date",
            time: "Preferred time",
            name: "Full name",
            phone: "Phone number",
            email: "Email address",
            notes: "Notes",
        },

        placeholders: {
            service: "Select a service",
            brand: "Porsche, BMW, Audi…",
            model: "911 Turbo S, M4, RS6…",
            year: "2024",
            date: "Pick a date",
            time: "Pick a time",
            name: "Omar Al-Farsi",
            phone: "+971 50 000 0000",
            email: "you@email.com",
            notes:
                "Anything we should know? Paint condition, prior wraps, special requests…",
        },

        optional: "optional",

        submit: {
            label: "Request appointment",
            note: "By submitting you agree to be contacted by our team. No deposit required.",
        },
    },
} as const;