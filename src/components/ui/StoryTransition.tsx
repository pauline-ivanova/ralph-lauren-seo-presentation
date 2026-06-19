export function StoryTransition({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full h-full px-8 md:px-16">
      <p className="type-overline text-[#C5A059] mb-8">
        Next
      </p>
      <h2 className="type-title font-serif text-[#041E3A] max-w-3xl leading-snug font-light italic">
        {text}
      </h2>
      <div className="mt-12 w-12 h-px bg-[#C5A059]/40" />
    </div>
  );
}
