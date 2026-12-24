// Case study shown at /projects/courtsite. Work for a past employer, so keep it to what
// any customer could see and how I think about the work. No internal tools, numbers, business
// information or security details.
export const courtsite = {
    title: "Owning products at Courtsite",
    tagline: "Four small stories about looking past the happy path.",
    intro: "Courtsite is a Malaysian app for finding and booking sports venues. I worked there as a software engineer from 2023 to 2026. These are four things I worked on that players could see and use, and what each one taught me about owning a product.",

    products: [
        {
            title: "Finding a court in the first place",
            paragraphs: [
                "Most people arrive with three questions: which sport, where, and what time. Booking should feel like getting those answered, not like filling in a form.",
                "I worked on the part of the app where players search, filter and reserve. The slots on screen have to be the ones you can really book, because nothing loses trust faster than picking a time that turns out to be gone.",
            ],
            lesson: "The simplest screen often needs the most care.",
        },
        {
            title: "Fair access to popular courts",
            paragraphs: [
                "Popular courts go fast, and on any booking site a bot can be faster than a person. A quick security check at checkout helps keep things fair.",
                "Nobody enjoys clicking on traffic lights when they just want to play. I cared most about the players who had done nothing wrong, so the check had to be something most of them would barely notice.",
            ],
            lesson: "Security is part of the customer experience.",
        },
        {
            title: "A court and a ball machine, together",
            paragraphs: [
                "Players wanted to book a court and a ball machine in one go. It sounds simple until a venue has many courts and only one machine.",
                "So the questions came first. What if the machine is taken but a court is free? What if someone already has a court and wants to add the machine later? Each one needed an answer that made sense to the player.",
            ],
            lesson: "Write down the odd cases before building the normal one.",
        },
        {
            title: "Lights that follow the booking",
            paragraphs: [
                "I also worked on court lights that switch on from the booking schedule. It was my favourite kind of problem, because the result is a real court and not a screen.",
                "It changes how you think about mistakes. A slow page is annoying. A dark court means people standing around with rackets and nowhere to play.",
            ],
            lesson: "Software feels different when someone is standing in the result.",
        },
    ],

    ownership: [
        {
            title: "Start with the person affected",
            text: "Usually that is a player who just wants to book and go.",
        },
        {
            title: "Ask what could go wrong",
            text: "Edge cases are where people lose trust in a product.",
        },
        {
            title: "Leave it clear for the next person",
            text: "Explain it so that people outside engineering can follow it too.",
        },
    ],
};
