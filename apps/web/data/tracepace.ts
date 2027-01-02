// Case study shown at /projects/tracepace.
export const tracepace = {
    title: "TracePace",
    tagline: "Momentum turned into modern art.",
    intro: "A watch records thousands of data points on every run, and most of them never leave an app. TracePace turns that file into a poster: one clean line for the route, and the numbers that matter around it.",
    meta: "Solo project · First deployed March 2026 · Version 1.0.0 in January 2027",
    url: "https://tracepace.app",
    sampleUrl: "https://tracepace.app/en/try",
    status: "The sample run and the pace calculator need no account. Sign up to connect COROS or use your own .fit or .gpx file.",
    stack: ["Next.js", "TypeScript", "Go", "GraphQL", "Supabase", "PostgreSQL", "Vercel"],

    posters: [
        {
            src: "/projects/tracepace-poster.webp",
            alt: "TracePace poster of a 10.6 km night race in Kuala Lumpur, with the route, pace, splits and conditions",
            caption: "An early poster, made from a friend's run.",
            height: 1600,
        },
        {
            src: "/projects/tracepace-3d-km-poster.webp",
            alt: "TracePace poster of a made-up 10 km run, with a 3D model of the hills and buildings around the route and a bar for every km",
            caption:
                "A made-up sample run in today's editor, on a 3D map and with a bar for every km.",
            height: 1697,
        },
    ],

    steps: [
        {
            title: "1. Read the file",
            text: "A Go service decodes .fit files, which are binary, and .gpx files, which are XML. Not every watch saves the same details, so a missing total is worked out from the points it recorded.",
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
            text: "The route is scaled to fit and drawn as a single SVG path. The poster is drawn on the server, so the preview and the saved file look the same on every device. It saves at A3, 3,394 × 4,800 pixels, or as a PDF for print shops.",
        },
    ],

    features: [
        {
            title: "Straight from the watch",
            text: "Connect COROS, pick an activity, and it arrives with its original .fit file. There is a Strava connection too, but Strava limits how many people can use it for now.",
        },
        {
            title: "Maps, flat or in 3D",
            text: "Streets, parks and water behind the route, or the real hills around it in 3D: as satellite pictures, as a small model with buildings, or covered in snow.",
        },
        {
            title: "Numbers that suit the sport",
            text: "Rides show average speed. Trail runs put grade adjusted pace and elevation first, hikes show the climb, and pool swims show pace per 100. The smaller numbers stand in a grid, and you choose which ones are printed.",
        },
        {
            title: "Every km, drawn",
            text: "Each km is a bar, even in a marathon, and the fastest one stands out with its pace. A workout from a .fit file shows the watch's laps instead, each as wide as the time it took.",
        },
        {
            title: "Your own look",
            text: "Twelve themes, or your own colors for the background, route and text. The details come in the new style or in Classic, the one before it. Each poster remembers its settings, so it looks the same on every device.",
        },
        {
            title: "Race day, in print",
            text: "The official time, finishing place, course and World Athletics label can go on the poster, with a PB tag. You choose what is printed.",
        },
        {
            title: "Ready to share",
            text: "The same poster can be saved as a story, a post or a square, in front of its own route drawn very large.",
        },
        {
            title: "Your privacy",
            text: "A poster hangs on a wall for everyone to see, so the start and finish of the route can be hidden. Heart rate and calories are only saved if you say yes.",
        },
        {
            title: "No route, no problem",
            text: "A treadmill run, an indoor ride or a pool swim has no route to draw, so the poster shows a runner, a cyclist or a swimmer instead.",
        },
        {
            title: "A pace for the next run",
            text: "A free calculator turns one race into Norwegian singles training paces, adjusted for today's heat and altitude. It can plan the week too.",
        },
        {
            title: "English and Malay",
            text: "The whole site and the posters work in both languages.",
        },
        { title: "Free to use", text: "Every feature and the full-size file, with no watermark." },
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
