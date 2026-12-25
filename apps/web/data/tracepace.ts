// Case study shown at /projects/tracepace.
export const tracepace = {
    title: "TracePace",
    tagline: "Momentum turned into modern art.",
    intro: "A watch records thousands of data points on every run, and most of them never leave an app. TracePace turns that file into a poster: one clean line for the route, and the numbers that matter around it.",
    meta: "Solo project · First deployed March 2026",
    url: "https://tracepace.app",
    sampleUrl: "https://tracepace.app/en/try",
    status: "The sample run needs no account. Sign up to use your own .fit or .gpx file.",
    stack: ["Next.js", "TypeScript", "Go", "GraphQL", "Supabase", "PostgreSQL", "Vercel"],

    poster: {
        src: "/projects/tracepace-poster.webp",
        alt: "TracePace poster of a 10.6 km night race in Kuala Lumpur, with the route, pace, splits and conditions",
        caption: "A poster exported from TracePace, made from a friend's run.",
    },

    steps: [
        {
            title: "1. Read the file",
            text: "A Go service decodes .fit files, which are binary, and .gpx files, which are XML. Watch brands store the same metric differently, so COROS, Garmin and Amazfit each have their own reader.",
        },
        {
            title: "2. Clean the route",
            text: "The Ramer-Douglas-Peucker algorithm drops every point that doesn't change the shape of the line. My 2025 marathon file goes from 17,894 records to 919 route points.",
        },
        {
            title: "3. Add the conditions",
            text: "The start time and place are used to look up the weather and the local time zone. If one weather provider fails, the next one is tried.",
        },
        {
            title: "4. Draw and export",
            text: "The route is scaled to fit and drawn as a single SVG path. The browser then exports the poster as an image, 1,200 pixels wide, in 3:4, 1:1 or 9:16.",
        },
    ],

    decision: {
        title: "The hard part: how much did you climb?",
        paragraphs: [
            "Altitude readings are noisy. Add up every small rise and a flat run starts to look like a hill session.",
            "Many watches measure climb with a barometer and save their own total, so TracePace uses that number whenever the file has one. It only works out the climb itself when the total is missing.",
            "In that case it ignores changes too small to trust: under 1 metre on hilly routes, and under 0.3 metres on flat ones, so a gentle rise still counts. The rest is smoothed before it is added up.",
        ],
        stats: [
            { value: "253 m", label: "climb saved by my watch, 2025 marathon" },
            { value: "276 m", label: "climb worked out from the same file" },
        ],
        takeaway:
            "The two numbers are about 9% apart. That gap is why the watch's total comes first and my own calculation is the backup.",
    },
};
