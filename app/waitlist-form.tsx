"use client";

export default function WaitlistForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        placeholder="your@email.com"
        className="flex-1 rounded-full border border-parchment bg-cream-dark px-5 py-3 text-charcoal placeholder:text-brown-light focus:border-gold focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-gold px-8 py-3 font-medium text-cream transition-colors hover:bg-gold-light"
      >
        Notify Me
      </button>
    </form>
  );
}
