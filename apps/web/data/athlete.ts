// Single source of truth for /athlete and the home page teaser.
// Lists render in the order given here; keep the timeline newest first.

export const athlete = {
    name: "Uzair Zahari",
    kicker: "Athlete portfolio · 2026",
    tagline: "Self-taught hybrid athlete, documenting growth through sport",
    location: "Based in Malaysia",
    clubs: "Clubs: KJRC, WCC",
    socials: [
        {
            platform: "Instagram",
            handle: "@uzairzahari",
            href: "https://www.instagram.com/uzairzahari/",
        },
        {
            platform: "TikTok",
            handle: "@uzair.zahari",
            href: "https://www.tiktok.com/@uzair.zahari",
        },
        { platform: "Medium", handle: "medium.com/@uz6r", href: "https://medium.com/@uz6r" },
    ],

    stats: [
        { value: "10–11", unit: "min/km", label: "where my first runs started" },
        { value: "23:15", label: "5K best" },
        { value: "52:53", label: "10K best, XTEP 10K 2026" },
        { value: "5:10 → 4:48", label: "threshold pace per km, through structured training" },
    ],

    personalBests: [
        { distance: "5K", time: "23:15", event: "KJRC time trial", date: "Jun 2026" },
        { distance: "10K", time: "52:53", event: "XTEP 10K", date: "May 2026" },
        {
            distance: "Half marathon",
            time: "2:09:50",
            event: "SCORE Marathon (Half)",
            date: "2025",
        },
        {
            distance: "Marathon",
            time: "4:58:29",
            event: "KL Standard Chartered Marathon",
            date: "Oct 2025",
        },
    ],

    timeline: [
        {
            date: "Dec 2026",
            text: "Started a 24-week hypertrophy and aerobic base block",
        },
        {
            date: "Dec 2026",
            text: "Penang Bridge International Marathon (Half), 2:17:15 in 93% humidity, finished alongside my training friends, my first race without stress",
        },
        {
            date: "Oct 2026",
            text: "First parkrun, Presint 18 Putrajaya, the start of my road to 25 parkruns",
        },
        {
            date: "Aug 2026",
            text: "VOLTRUN 10K, 53:56, 38th of 677, run while rebuilding after a five-week break",
        },
        { date: "Jun 2026", text: "5K time trial with KJRC, 23:15, my fastest 5K" },
        { date: "May 2026", text: "XTEP 10K, 52:53 on a hilly course, my official 10K best" },
        { date: "Oct 2025", text: "KL Standard Chartered Marathon, 42.2 km finished in 4:58:29" },
        { date: "2025", text: "SCORE Marathon (Half), 2:09:50, my half marathon best" },
    ],

    story: [
        {
            title: "From the weights room to the road",
            text: "Lifting gave me discipline before running gave me endurance. My first runs were short and slow, then 5Ks became 10Ks, 10Ks became half marathons, and in 2025 I finished a full marathon. By the end of 2026 I had run all three of Malaysia's big road events: KL Standard Chartered, SCORE and Penang Bridge.",
        },
        {
            title: "Running around a real life",
            text: "I train around office hours, early mornings, late nights, and on a treadmill in haze season. Setbacks taught me to back off, rebuild, and come back.",
        },
        {
            title: "What's next",
            text: "2027 is my year to build a proper aerobic base and enjoy the process, without chasing results.",
        },
    ],

    season: {
        title: "2026: the season that taught me patience",
        intro: "2026 was meant to be my breakthrough year. Instead, illness took the middle of it, and the second half became a lesson in rebuilding.",
        stats: [
            { value: "10 days", label: "in hospital" },
            { value: "~5 weeks", label: "off training" },
            { value: "4:48/km", label: "peak threshold pace" },
            { value: "3", label: "of Malaysia's big road events finished, 2025–2026" },
        ],
        phases: [
            {
                period: "Mar–Jul",
                title: "The build",
                text: "A 16-week block aiming for sub-1:52 at SCORE. My threshold pace dropped from 5:10/km to 4:48/km, and I was holding half marathon pace of 5:14–5:15/km in peak sessions. It was the fittest I'd ever been.",
            },
            {
                period: "Jul–Aug",
                title: "The setback",
                text: "In July, a third dengue infection put me in hospital for 10 days, and I missed SCORE. I rushed back, then caught chickenpox in August. Together they took about five weeks of training away, and my VO2max estimate fell from around 39.6 to 34.1.",
            },
            {
                period: "Aug–Oct",
                title: "The rebuild",
                text: "I came back slower and started again. Mid-rebuild I ran VOLTRUN 10K in 53:56, close to my best. Haze moved my long runs onto a treadmill, and an ankle niggle taught me to back off before it got worse.",
            },
            {
                period: "Nov–Dec",
                title: "Racing tired",
                text: "I was still getting over a cough, then lost long runs to stomach issues before Penang Bridge. I finished in 2:17:15 in 93% humidity, short of sub-2, but for the first time I raced without stress.",
            },
        ],
        closing: "Speed was never my problem. Endurance is. That's what 2027 is for.",
    },

    strength: {
        intro: "Lifting came before running, and it still sits alongside it. I've trained as a hybrid athlete for about two years, with an anterior/posterior hypertrophy split built around my running.",
        currentBlock:
            "A 24-week hypertrophy and aerobic base block, Dec 2026 to Jun 2027. Lifts logged in Hevy.",
        // Working sets, not 1-rep maxes.
        lifts: [
            { lift: "Hack squat (machine)", best: "85.8 kg × 12" },
            { lift: "Back squat (barbell)", best: "70 kg × 3 × 3" },
            { lift: "Romanian deadlift (barbell)", best: "64 kg × 8" },
            { lift: "Bench press", best: "85 kg × 3" },
            { lift: "Incline bench press (Smith)", best: "64 kg × 9" },
            { lift: "Iso-lateral row (machine)", best: "101 kg × 11" },
            { lift: "Hip thrust (machine)", best: "80.4 kg × 10" },
            { lift: "Lat pulldown", best: "50 kg × 12" },
            { lift: "Shoulder press (machine)", best: "46 kg × 9" },
        ],
        body: "175 cm, 73 kg.",
    },

    training: {
        title: "How I train",
        intro: "Norwegian singles, plus strength work in a hybrid running and gym block.",
        parts: [
            {
                title: "Sub-threshold runs",
                text: "Controlled sessions a few times a week, with paces set from a recent 5K and adjusted for heat and treadmill running.",
            },
            {
                title: "Easy runs",
                text: "Everything else is truly easy, with heart rate capped at 136 bpm.",
            },
            {
                title: "Lifting",
                text: "An anterior/posterior hypertrophy split built around my running. Every lift is programmed by reps in reserve (RIR) with planned progression.",
            },
            {
                title: "Putting them together",
                text: "I run first and lift after, so the two work together.",
            },
        ],
    },

    research: {
        title: "Built on the research",
        intro: "I'm self-taught in training the same way I'm self-taught in software: I go to the source. My training is built on the work of four people whose ideas I've read, tested on myself and kept.",
        references: [
            {
                name: "Marius Bakken — the Norwegian model",
                knownFor:
                    "Norwegian runner whose threshold-based training, built on lots of controlled work just under lactate threshold, shaped what's now called the Norwegian method.",
                took: "Fitness comes from repeatable, controlled threshold work, not from emptying the tank. Stay just under the line, often.",
            },
            {
                name: "James Copeland — Norwegian Singles Method",
                knownFor:
                    "Adapting the Norwegian model for everyday runners into single daily sessions (Norwegian Singles Method: Subthreshold Running Kept Simple, 2025).",
                took: "Sub-threshold sessions a few times a week, everything else truly easy, with paces set from a recent 5K and adjusted for heat and treadmill running.",
            },
            {
                name: "Bent Rønnestad — concurrent training",
                knownFor:
                    "Research on strength training for endurance athletes, and co-editor of Concurrent Aerobic and Strength Training (Schumann & Rønnestad, 2019).",
                took: "Running and lifting can work together if you manage the interference effect: heavy strength work supports running economy, and session order and recovery matter. That's why I run first and lift after.",
            },
            {
                name: "Eric Helms — The Muscle and Strength Pyramid",
                knownFor:
                    "Evidence-based lifting and nutrition, built as a pyramid from adherence up through volume, intensity, frequency and progression.",
                took: "Every lift is programmed by reps in reserve (RIR) with planned progression, and consistency comes first. A program I can stick to beats a perfect one I can't.",
            },
        ],
        closing:
            "The method matters less than doing it consistently. The research just helps me choose what's worth repeating.",
    },

    philosophy: {
        quote: "running taught me patience more than speed.",
        values: [
            {
                title: "Consistency",
                text: "Ordinary days, repeated, add up to more than any single big session.",
            },
            {
                title: "Patience",
                text: "Endurance grows quietly for weeks before it shows.",
            },
            {
                title: "Discipline in small things",
                text: "Easy days kept easy, enough sleep, and knowing when to stop.",
            },
            { title: "Humility", text: "I'm still learning, and I'm fine saying so." },
            {
                title: "Running for everyone",
                text: "I started at 10 minutes per kilometre. Every pace belongs at the start line.",
            },
            { title: "Joy over pressure", text: "JOMO over FOMO. I train because I love it." },
        ],
    },

    community: [
        {
            title: "Clubs",
            text: "member of Kelana Jaya Run Club (KJRC) and WCC; eased back from illness through social runs with Run and Roast and bulp.project.",
        },
        {
            title: "parkrun",
            text: "first run at Presint 18 Putrajaya in Oct 2026, working towards 25.",
        },
        {
            title: "Content",
            text: "honest, beginner-friendly training content on TikTok, Instagram and Medium.",
        },
    ],

    gear: "HOKA Mach 6 (favourite trainer of all time) and Mach X 2 (key sessions and races).",

    closing: "I stopped chasing quick results and started appreciating long-term progress.",
};
