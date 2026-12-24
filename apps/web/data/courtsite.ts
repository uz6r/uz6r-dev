// Case study shown at /projects/courtsite. Work for a past employer, so keep it to what
// any customer could see, or what is already on the public resume. No internal tools,
// business information or security details.
export const courtsite = {
    title: "Owning products at Courtsite",
    tagline: "Seven small stories about looking past the happy path.",
    intro: [
        "Courtsite is a Malaysian app for finding and booking sports venues. I worked there as a software engineer from April 2023 to May 2026, while it grew from 97,000 to 800,000+ users.",
        "Booking a court sounds like a small thing. You pick a time, you pay, you play. But there is a real court at the end of it, with real people who took time off to be there. That is what makes it interesting to own.",
        "This isn't a technical write-up. It's about the parts players could see, the questions behind them, and what they taught me about owning a product.",
    ],

    products: [
        {
            title: "Finding a court",
            need: "Most people arrive with three questions: which sport, where, and what time. Booking should feel like getting those answered, not like filling in a form.",
            hard: "A free slot is only free until someone takes it. The list on screen has to match what you can really book, while many other people are looking at the same courts.",
            thinking:
                "I worked on the part of the app where players search, filter and reserve. The filters matter because they remove choices: every option a player doesn't have to read is a step closer to playing. And when a slot is gone, it's better to say so early than at the last step.",
            lesson: "The simplest screen often needs the most care.",
        },
        {
            title: "Fair access to popular courts",
            need: "Popular courts go fast, and on any booking site a bot can be faster than a person. Players want to know they had a fair chance.",
            hard: "The usual answer is a puzzle. It slows bots down, but it also punishes every genuine player, right when they are ready to pay.",
            thinking:
                "Nobody enjoys clicking on traffic lights when they just want to play. I cared most about the people who had done nothing wrong, so the security check at checkout had to be something most of them would barely notice.",
            lesson: "Security is part of the customer experience.",
        },
        {
            title: "A court and a ball machine, together",
            need: "Some players want to book a court and a ball machine in one go, with one payment.",
            hard: "It sounds simple until a venue has many courts and only one machine. A machine without a court is no use to anyone, but a court without a machine is still a good booking.",
            thinking:
                "So the questions came first. What if the machine is taken but a court is free? What if every court is taken but the machine isn't? What if someone already has a court and wants to add the machine later? Each one needed an answer that made sense to a player who has never thought about any of this.",
            lesson: "Write down the odd cases before building the normal one.",
        },
        {
            title: "When plans change",
            need: "People get sick, it rains, a friend cancels. A booking has to be able to move, or end, without a phone call.",
            hard: "Changing a booking is harder than making one. There is an old slot, a new slot and money in between, and the player should never be left with none of the three.",
            thinking:
                "I built parts of checkout, rescheduling, cancellations and refunds. For each step I asked the same thing: if it stops right here, what does the player have? If the answer was \"I'm not sure\", the step wasn't finished.",
            lesson: "How a product handles a change of plans is how people remember it.",
        },
        {
            title: "Taking payments",
            need: "Paying should be the most boring part of the whole thing. Press the button, get the court.",
            hard: 'Phones lose signal. Payment pages time out. People press the button twice. Sometimes the honest answer is "we don\'t know yet", and that is the moment people worry about their money.',
            thinking:
                "I worked on payment integrations, and most of that work was for the times things don't go to plan: trying again safely, keeping track of what happened, and giving a clear result.",
            lesson: "With money, being clear matters more than being clever.",
        },
        {
            title: "Lights that follow the booking",
            need: "You arrive for a night game and the court is lit, without having to look for someone with a switch.",
            hard: "The result is out in the real world, not on a screen. You can't ask a player to refresh the page when the court is dark.",
            thinking:
                "I designed and set up small controllers that switch the lights on from the booking schedule. It was a different way to think about mistakes. A slow page is annoying. A dark court means people standing around with rackets and nowhere to play.",
            lesson: "Software feels different when someone is standing in the result.",
        },
        {
            title: "Keeping it quick while it grew",
            need: "Players don't care how many other people use the app. They want it to be as quick as it was last year.",
            hard: "Growth finds the weak spots. Something that is fine for a few people can feel slow for many, and it usually gets slow a little at a time.",
            thinking:
                "I was one of the people who worked on this, and the app ended up more than 50% faster while the number of users kept growing. A lot of it was unglamorous: find the slow part, fix it, check that it helped, repeat.",
            lesson: "Speed is a feature, and it needs looking after like any other.",
        },
    ],

    ownership: [
        {
            title: "Start with the person affected",
            text: "Before how to build it, I want to know who it is for and what a good result looks like to them.",
        },
        {
            title: "Ask what could go wrong",
            text: "Edge cases are where people lose trust in a product. I'd rather find them on paper than hear about them from a player.",
        },
        {
            title: "Say no to the easy version",
            text: "The quick answer often moves the problem to the customer. Sometimes that's a fair trade, but it should be a choice.",
        },
        {
            title: "Stay after launch",
            text: "Shipping is when you start finding out if you were right.",
        },
        {
            title: "Leave it clear for the next person",
            text: "Explain it so that people outside engineering can follow it too, and help newer engineers understand why and not only how.",
        },
    ],

    closing:
        "I still think about products this way. Someone is on the other side of it, and they just want to play.",
};
