## What comes next

**The short version:** Emergency calling is moving from copper voice lines to internet-protocol networks that can carry text, photos, video and precise location - Next Generation 911 in the US, NG112 in Europe - on deadlines set by the FCC in 2024 and by the EU for 2027.[^fal-fedreg][^fal-eena444] The old copper is going at the same time, which matters for care alarms, building fire alarm dialers and the last wired street boxes.[^fal-ofcom][^fal-mnsfm][^fal-manchester] Phones can now reach help by satellite, and Germany and the Netherlands are paying for new sirens.[^fal-apple][^fal-nlgov][^fal-bundestag]

### What is Next Generation 911?

Next Generation 911, or NG911, is a digital, IP-based 911 system that replaces the analog equipment many US call centers still run on.[^fal-911gov] It is meant to let "voice, photos, videos and text messages" flow from the public into the 911 network, to help centers cope with call overloads and disasters, and to transfer calls using the caller's location.[^fal-911gov] The federal program stresses that the change "involves much more than just new computer hardware and software."[^fal-911gov]

More than 217 million calls are made to 911 in the US each year.[^fal-fedreg] A 2018 federal cost study put the deployment bill at $9.5 billion to $12.7 billion over 10 years, or $12.8 billion to $16.9 billion in 2024 dollars.[^fal-crs] State progress in 2021 was uneven: of 46 states and territories that reported, four were still at the legacy stage and seven had reached the end state, with the rest in between.[^fal-crs]

### When will 911 handle texts, photos and video?

The FCC set the first binding steps on July 18, 2024, and its rules took effect on November 25, 2024.[^fal-fedreg] Phone companies do not have to move everyone at once; the clock starts when a state or local 911 authority asks.[^fal-fedreg]

| Phase | What the phone company must do | Time after a valid request |
|---|---|---|
| Phase 1 | Deliver 911 traffic "in IP-based Session Initiation Protocol (SIP) format" | Six months for nationwide wireless, VoIP and non-rural wireline carriers; one year for rural and smaller carriers |
| Phase 2 | Deliver SIP traffic that meets NG911 standards, with location carried in the call signaling | Same six-month and one-year windows |

The FCC describes the end state as a system that will "support the transmission of text, photos, videos, and data to PSAPs" - the public safety answering points that take the calls.[^fal-fedreg] Some compliance dates still wait on a later federal notice.[^fal-fedreg]

Federal agencies are behind the states in places. A GAO review in September 2024 found 11 federal agencies running several hundred 911 call centers; seven, all in the Defense Department, had begun planning or implementing NG911, and four had not.[^fal-gao] One official told GAO the benefits "may not justify the costs."[^fal-gao]

### What is NG112?

NG112 is Europe's version: an architecture that lets emergency services receive voice, location, real-time text, photos, video calls and other data over IP.[^fal-eena] It can route a call by the caller's location and language, spread calls across several centers when one is swamped, and let call takers work remotely; "Emergency services IP networks (ESInet) will be deployed for emergency centres."[^fal-eena] Six NG112 Plugtests interoperability events ran between 2016 and 2024.[^fal-eena]

The legal push is Delegated Regulation (EU) 2023/444, in force since March 5, 2023.[^fal-eena444] It requires member states to "implement Real Time Text and where appropriate, Total Conversation by 28 June 2027 at the latest."[^fal-eena444] Ireland became the first EU country to offer native real-time text, in 2025.[^fal-eena444] Emergency SMS for people with disabilities is more widespread already: all but four member states - Bulgaria, Germany, Italy and Poland - offer it.[^fal-eena444]

How 112 itself began is in [the emergency numbers chapter](/numbers/).

### What happens to alarms when copper phone lines are switched off?

Anything that dials out over an old landline has to be checked or replaced. In the UK, BT plans to retire its old landline network by January 31, 2027, moving calls onto broadband.[^fal-ofcom] Ofcom tells anyone with "a care alarm, health pendant, security alarm or other connected device that uses the telephone line" to tell their provider first, because a telecare device "might not work properly on a digital landline."[^fal-ofcom] Digital landlines also need mains power; for people who rely on one and have no mobile signal, providers must offer a free backup that "must last for at least one hour."[^fal-ofcom]

Building fire alarms face the same problem. Fire alarm panels have long reported to a monitoring center over two ordinary phone lines, and Minnesota's state fire marshal notes those lines have become unavailable or costly.[^fal-mnsfm] The 2016 edition of the NFPA 72 fire alarm code moved to a performance-based approach, so cellular, radio, mesh radio and IP paths can be used if they meet its requirements.[^fal-mnsfm] The same office calls VoIP "not recommended for transmitting fire alarm signals," because compression can change the data the panel sends.[^fal-mnsfm]

### Will street fire alarm boxes survive?

Some will and some have already gone; the deciding factor is usually the wire. Manchester, New Hampshire sent its last signal from a wired street box - Box 4647, the city's last master box - at 1 p.m. on May 1, 2026, ending a system that began in 1872 with 22 boxes.[^fal-manchester] A city technician said parts were "harder to get," and that one severed circuit "can take out one box or it can take out 50 boxes"; the city moved to a radio-based system that does not depend on the wiring.[^fal-manchester] Officials believe the last genuine alarm from a Manchester street box came in 2000.[^fal-manchester]

The wire is also the argument for keeping them. Boston's roughly 2,200 boxes run on "miles of low-voltage copper wire running in loops," and in 2013 the city asked vendors for ideas to add "multiple communication types" and two-way messaging to the existing boxes.[^fal-boston13] After the 2024 nationwide cell outage, neighboring Cambridge pointed out that its boxes are maintained by the city's own electrical department and do not depend on outside phone or data service.[^fal-cambridge] City-owned wire in general gets its own guide at [works.cold.fyi](https://works.cold.fyi/); the boxes themselves are in [the box chapter](/boxes/).

### How does satellite SOS on a phone work?

When there is no cell or Wi-Fi signal, some phones can send a short emergency message through satellites. Apple launched Emergency SOS via satellite on the iPhone 14 in the US and Canada on November 15, 2022, adding France, Germany, Ireland and the UK in December.[^fal-apple] The phone asks a short set of questions, then sends the answers with location, altitude, battery level and medical details if the user has set them up.[^fal-apple] Messages go to dispatchers who accept texts, or to "relay centers staffed by Apple-trained specialists" who call for help on the user's behalf.[^fal-apple] A message can take "as little as 15 seconds in clear conditions," and a few minutes otherwise.[^fal-apple]

Google followed on August 13, 2024 with Satellite SOS on the Pixel 9, US only at launch, using Skylo's satellite network and Garmin's emergency response service, free for the first two years.[^fal-pixel]

### How do official alerts reach apps and other screens?

In the US, every public alert sent through FEMA's Integrated Public Alert and Warning System is reposted on a free feed in the Common Alerting Protocol format.[^fal-ipaws] Approved companies can pass those alerts on to apps, websites, social media, digital signs and other devices, but cannot use the feed to start an alert or to advertise.[^fal-ipaws]

Germany calls its approach a warning mix: one federal system feeds radio and TV stations, digital display boards, warning apps such as NINA and cell broadcast, and many towns sound sirens and send out loudspeaker vans.[^fal-warntag26] Its national warning day falls on the second Thursday of September; the next is September 9, 2027 at 11:00.[^fal-warntag26] NINA only warns people who have installed it and chosen a location, and cell broadcast only reaches phones that are on, updated and out of airplane mode.[^fal-warntag26]

### Why are some countries bringing sirens back?

Phone alerts only work while the power and the network stay up.[^fal-dutchnews] Germany has run a federal siren funding program since its rules were published on October 1, 2021, with contracts due by the end of 2023, work allowed through 2028, and grants of up to 17,350 euros for a siren on its own mast.[^fal-bwsiren] In July 2026 the federal government said it was recording the country's current stock of sirens, planned to keep funding them with 8 million euros a year with no end date foreseen, and was working on a link so municipal sirens can be set off digitally through the federal warning system.[^fal-bundestag]

The Netherlands reversed course. A previous cabinet had announced its siren towers would be switched off; on June 9, 2026 the government announced a new national siren network linked to a Defence detection system, so that people are not reliant only on their phones.[^fal-nlgov][^fal-dutchnews] The current network of about 4,200 towers, last replaced in 1998 and tested at noon on the first Monday of each month, stays in service until 2028; its replacement will have a different sound.[^fal-nlgov][^fal-dutchnews] How those tests work is in [the siren chapter](/sirens/).

### What questions are still open?

Money comes first. Bills in Congress in 2023 proposed between $10 billion and $15 billion in NG911 grants, and one would have set aside $14.8 billion of spectrum auction proceeds, though the FCC's authority to hold those auctions expired on March 9, 2023.[^fal-crs] The Congressional Research Service also flagged the FCC's concern that "911 fee diversion and/or underfunding can result in inadequate funding."[^fal-crs] GAO's list for federal call centers adds interoperability with local centers, cybersecurity risks and the burden of handling more data.[^fal-gao]

The human questions are older. The FCC is still weighing how to keep people from switching off alerts out of "alert fatigue."[^fal-fcc2330] The National Academies' 2018 review asked "how best to make use of alerts and warnings in today's information-rich environments," and listed "strategies for coping with rumors and also false information" among the gaps.[^fal-nas] Whatever the network carries, in an emergency call your local emergency number.
