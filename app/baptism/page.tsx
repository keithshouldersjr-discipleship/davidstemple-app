import type { Metadata } from "next";
import {
  BookOpen,
  Camera,
  Check,
  CircleCheck,
  Clock3,
  Droplets,
  Heart,
  MoonStar,
  Shirt,
  Sparkles,
  Users,
} from "lucide-react";
import { PrintGuideButton } from "@/components/baptism/print-guide-button";

export const metadata: Metadata = {
  title: "Baptism Day Guide | David's Temple",
  description:
    "What baptism candidates, family, and friends should bring, when to arrive, and what to expect on Baptism Day at David's Temple.",
  openGraph: {
    title: "Baptism Day: What to Expect",
    description:
      "A simple guide for baptism candidates, family, and friends at David's Temple Missionary Baptist Church.",
    url: "/baptism",
    images: ["/og-image.png"],
  },
};

const packingList = [
  "Shorts or swim trunks",
  "A modest T-shirt (dark colors recommended)",
  "Sandals or Crocs",
  "A towel — bring two if possible",
  "A change of clothes for worship after baptism",
  "A plastic bag for wet clothes",
];

const schedule = [
  {
    time: "8:45 AM",
    title: "Candidate check-in",
    description:
      "Arrive on time so there is space to settle in, receive instructions, and prepare together before the service begins.",
  },
  {
    time: "Before service",
    title: "Preparation and prayer",
    description:
      "Volunteers prepare the towels, robes, and water. Candidates, church mothers, and deacons gather for prayer, encouragement, and final instructions.",
  },
  {
    time: "9:10 AM",
    title: "Opening hymn and prayer",
    description:
      "The deacons lead the opening hymn and prayer, followed by a Scripture reading from the associate minister and an explanation of baptism from the pastor.",
  },
  {
    time: "9:20 AM",
    title: "Baptisms begin",
    description:
      "Candidates are baptized one at a time as the church witnesses and celebrates this public declaration of faith.",
  },
  {
    time: "9:35 AM",
    title: "Worship continues",
    description:
      "After the pastor closes the baptism service in prayer, candidates may dry off and change while worship continues with the opening song.",
  },
];

const faqs = [
  {
    icon: Users,
    title: "Can family and friends attend?",
    body: "Absolutely. Family and friends are encouraged to attend, celebrate, and take photos. Each candidate may designate one person to enter the choir stand for photos or video.",
  },
  {
    icon: Camera,
    title: "May we take photos or video?",
    body: "Yes. We want loved ones to remember this joyful moment. To help the service flow smoothly, please choose one designated person for photos or video from the choir stand.",
  },
  {
    icon: Droplets,
    title: "What happens right after baptism?",
    body: "The pastor closes in prayer, and candidates have time to dry off and change. Volunteers will be nearby to help and to make sure everything is in order.",
  },
  {
    icon: Heart,
    title: "What is the purpose of baptism?",
    body: "Baptism is a public declaration of faith in Jesus Christ. It pictures dying to the old life and being raised to new life in Him, and it is a joyful step of obedience among the fellowship of believers.",
  },
];

export default function BaptismPage() {
  return (
    <main className="overflow-hidden bg-[#f8f6f1]">
      <section className="relative isolate overflow-hidden bg-[var(--brand-navy)] text-white">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[3rem] border-white/[0.04]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-36 left-1/3 h-80 w-80 rounded-full bg-[#8a001f]/35 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#f1c6d0]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              A joyful day of new beginnings
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-6xl">
              Baptism Day
              <span className="mt-2 block font-serif font-normal italic text-white/75">
                What to expect
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
              A simple guide for candidates, family, and friends so everyone can arrive prepared,
              feel at ease, and fully celebrate this special step of faith.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#day-of-schedule"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold !text-[var(--brand-navy)] transition hover:bg-white/90 print:hidden"
              >
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                See the morning schedule
              </a>
              <PrintGuideButton />
            </div>
          </div>

          <blockquote className="relative rounded-[2rem] border border-white/15 bg-white/[0.08] p-7 shadow-2xl shadow-black/10 backdrop-blur sm:p-9">
            <BookOpen className="h-7 w-7 text-[#f1c6d0]" aria-hidden="true" />
            <p className="mt-5 font-serif text-2xl leading-9 text-white sm:text-[1.75rem]">
              “We were buried therefore with him by baptism into death … that we too might walk in
              newness of life.”
            </p>
            <footer className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Romans 6:4
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-6 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#e1d9c8] bg-white shadow-xl shadow-[#002f5f]/10 sm:grid-cols-[auto_1fr]">
          <div className="flex items-center justify-center bg-[var(--brand-burgundy)] px-6 py-5 text-white">
            <Clock3 className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="px-6 py-5 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-burgundy)]">
              Candidate arrival
            </p>
            <p className="mt-1 text-xl font-semibold text-[var(--brand-navy)] sm:text-2xl">
              Check-in begins at 8:45 AM
            </p>
            <p className="mt-1 text-sm leading-6 text-[var(--brand-muted)]">
              Please arrive on time so we can pray and prepare together before the service begins.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(19rem,0.85fr)] lg:gap-16">
          <section id="day-of-schedule" aria-labelledby="schedule-title" className="scroll-mt-28">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--brand-burgundy)]">
              The morning at a glance
            </p>
            <h2 id="schedule-title" className="mt-3 text-3xl font-semibold text-[var(--brand-navy)] sm:text-4xl">
              From check-in to worship
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--brand-muted)]">
              You will receive clear direction throughout the morning. Here is the flow so you and
              your loved ones know what comes next.
            </p>

            <ol className="relative mt-10 space-y-8 before:absolute before:bottom-4 before:left-[1.15rem] before:top-4 before:w-px before:bg-[#d8cfc0]">
              {schedule.map((item, index) => (
                <li key={item.time} className="relative grid grid-cols-[2.4rem_1fr] gap-4 sm:gap-5">
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#f8f6f1] bg-[var(--brand-navy)] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <div className="pb-2">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-burgundy)]">
                      {item.time}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-[var(--brand-navy)]">{item.title}</h3>
                    <p className="mt-2 leading-7 text-[var(--brand-muted)]">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <aside aria-labelledby="packing-title">
            <div className="sticky top-28 rounded-[2rem] border border-[#dfd5c4] bg-white p-6 shadow-lg shadow-[#002f5f]/[0.06] sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f7e8ec] text-[var(--brand-burgundy)]">
                <Shirt className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-[var(--brand-burgundy)]">
                Candidate checklist
              </p>
              <h2 id="packing-title" className="mt-2 text-3xl font-semibold text-[var(--brand-navy)]">
                What should I bring?
              </h2>
              <ul className="mt-6 space-y-4">
                {packingList.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--brand-text)] sm:text-base">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8f1ec] text-[#24633d]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl bg-[#f3efe7] p-4">
                <p className="flex gap-3 text-sm leading-6 text-[#544a3a]">
                  <MoonStar className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-burgundy)]" aria-hidden="true" />
                  <span>
                    <strong className="text-[var(--brand-navy)]">Pack the night before.</strong>{" "}
                    You will arrive feeling ready, relaxed, and able to enjoy the moment.
                  </span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="border-y border-[#e4dccf] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--brand-burgundy)]">
              Frequently asked questions
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--brand-navy)] sm:text-4xl">
              A few more things to know
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--brand-muted)]">
              We want candidates and loved ones to feel informed, welcomed, and free to celebrate.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {faqs.map(({ icon: Icon, title, body }) => (
              <article key={title} className="rounded-3xl border border-[#e4dccf] bg-[#fcfbf8] p-6 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand-navy)] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[var(--brand-navy)]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--brand-muted)] sm:text-base">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--brand-burgundy)] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[auto_1fr] lg:items-center lg:px-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[var(--brand-burgundy)]">
            <CircleCheck className="h-8 w-8" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/65">Come ready to celebrate</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">This is a beautiful step of faith.</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">
              Baptism is more than a moment in the water. It is a public witness that you belong to
              Jesus—and a joyful occasion for the whole church family to celebrate God&apos;s grace with you.
            </p>
            <p className="mt-5 font-serif text-xl italic text-white/90">
              “Those who received his word were baptized.” — Acts 2:41
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
