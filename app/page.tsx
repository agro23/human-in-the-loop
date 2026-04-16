import WaitlistForm from "./waitlist-form";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12">
        <span className="font-[family-name:var(--font-lora)] text-lg font-semibold text-charcoal tracking-tight">
          Human in the Loop
        </span>
        <a
          href="#waitlist"
          className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-cream transition-colors hover:bg-gold-light"
        >
          Join the Club
        </a>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-6 py-24 md:py-36 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-brown-light">
          A book club that never sleeps
        </p>
        <h1 className="font-[family-name:var(--font-lora)] text-4xl md:text-6xl font-bold leading-tight text-charcoal max-w-3xl">
          Always someone who&apos;s{" "}
          <span className="text-terracotta">read the book</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-brown">
          Pick a book. Join the conversation. If no one else has started talking
          about it yet, our AI readers step in &mdash; they&apos;ve read it cover to
          cover and they&apos;re happy to discuss. When real readers show up, the
          conversation just gets richer.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#waitlist"
            className="rounded-full bg-charcoal px-8 py-3 text-base font-medium text-cream transition-colors hover:bg-brown"
          >
            Get Started
          </a>
          <a
            href="#how-it-works"
            className="rounded-full border border-charcoal/20 px-8 py-3 text-base font-medium text-charcoal transition-colors hover:bg-parchment"
          >
            How It Works
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="bg-cream-dark px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="font-[family-name:var(--font-lora)] text-3xl md:text-4xl font-bold text-center text-charcoal mb-16">
            How It Works
          </h2>
          <div className="grid gap-12 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-parchment text-2xl">
                1
              </div>
              <h3 className="font-[family-name:var(--font-lora)] text-xl font-semibold mb-2">
                Pick a Book
              </h3>
              <p className="text-brown leading-relaxed">
                Browse by genre, theme, or title. Choose what you want to talk
                about &mdash; from classic literature to last month&apos;s bestseller.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-parchment text-2xl">
                2
              </div>
              <h3 className="font-[family-name:var(--font-lora)] text-xl font-semibold mb-2">
                Join the Room
              </h3>
              <p className="text-brown leading-relaxed">
                Every book has a conversation room. Jump in anytime &mdash;
                there&apos;s no schedule, no quorum, no waiting for enough people.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-parchment text-2xl">
                3
              </div>
              <h3 className="font-[family-name:var(--font-lora)] text-xl font-semibold mb-2">
                Start Talking
              </h3>
              <p className="text-brown leading-relaxed">
                Real readers or AI readers &mdash; always someone at the table
                who&apos;s actually read it. The discussion starts when you do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why It's Different */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-lora)] text-3xl md:text-4xl font-bold text-charcoal mb-8">
            No More Dead Book Clubs
          </h2>
          <p className="text-lg leading-relaxed text-brown mb-12">
            We&apos;ve all been there. You pick a book, set a date, and half the
            group doesn&apos;t finish. Or nobody joins at all. Human in the Loop
            solves the cold start problem by design.
          </p>
          <div className="grid gap-8 md:grid-cols-2 text-left">
            <div className="rounded-xl bg-cream-dark p-6">
              <h3 className="font-[family-name:var(--font-lora)] text-lg font-semibold mb-2 text-charcoal">
                Always Someone to Talk To
              </h3>
              <p className="text-brown leading-relaxed">
                AI readers have genuinely processed the text. They can discuss
                themes, characters, passages, and connections &mdash; not just
                summaries. It&apos;s a real conversation, not a chatbot.
              </p>
            </div>
            <div className="rounded-xl bg-cream-dark p-6">
              <h3 className="font-[family-name:var(--font-lora)] text-lg font-semibold mb-2 text-charcoal">
                Humans Make It Better
              </h3>
              <p className="text-brown leading-relaxed">
                When real readers join, the AI steps back. The conversation gets
                richer with every person. You&apos;re never replacing humans &mdash;
                you&apos;re filling the empty chairs until they arrive.
              </p>
            </div>
            <div className="rounded-xl bg-cream-dark p-6">
              <h3 className="font-[family-name:var(--font-lora)] text-lg font-semibold mb-2 text-charcoal">
                Read at Your Pace
              </h3>
              <p className="text-brown leading-relaxed">
                No deadlines, no shame. Finished the book at 2 AM on a Tuesday?
                Someone&apos;s ready to talk about it right now.
              </p>
            </div>
            <div className="rounded-xl bg-cream-dark p-6">
              <h3 className="font-[family-name:var(--font-lora)] text-lg font-semibold mb-2 text-charcoal">
                Every Book Has a Room
              </h3>
              <p className="text-brown leading-relaxed">
                Niche pick nobody else has read? Doesn&apos;t matter. The room
                exists, and there&apos;s already a reader there who wants to hear
                what you think.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Topics */}
      <section className="bg-cream-dark px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-[family-name:var(--font-lora)] text-3xl md:text-4xl font-bold text-center text-charcoal mb-4">
            Browse Topics
          </h2>
          <p className="text-center text-brown mb-12">
            Pick a genre, find a book, start talking.
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {[
              { name: "Literary Fiction", count: 42 },
              { name: "Science Fiction", count: 38 },
              { name: "Fantasy", count: 31 },
              { name: "Philosophy", count: 27 },
              { name: "Mystery", count: 35 },
              { name: "Poetry", count: 19 },
              { name: "History", count: 24 },
              { name: "Memoir", count: 22 },
            ].map((genre) => (
              <div
                key={genre.name}
                className="group cursor-pointer rounded-xl border border-parchment bg-cream p-5 text-center transition-all hover:border-gold hover:shadow-md"
              >
                <h3 className="font-[family-name:var(--font-lora)] text-lg font-semibold text-charcoal">
                  {genre.name}
                </h3>
                <p className="mt-1 text-sm text-brown-light">
                  {genre.count} active conversations
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="font-[family-name:var(--font-lora)] text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Join the Waitlist
          </h2>
          <p className="text-brown mb-8 leading-relaxed">
            We&apos;re building something new. Leave your email and we&apos;ll let you
            know when the first rooms open.
          </p>
          <WaitlistForm />
          <p className="mt-4 text-sm text-brown-light">
            No spam. Just a heads-up when we launch.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-parchment px-6 py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 md:flex-row">
          <span className="font-[family-name:var(--font-lora)] text-sm font-semibold text-charcoal">
            Human in the Loop
          </span>
          <p className="text-sm text-brown-light">
            A book club where there&apos;s always someone to talk to.
          </p>
        </div>
      </footer>
    </div>
  );
}
