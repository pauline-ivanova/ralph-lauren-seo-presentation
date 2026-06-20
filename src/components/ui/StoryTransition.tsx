export function StoryTransition({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full h-full px-6 sm:px-10 lg:px-12">
      <p className="type-overline text-[#C5A059] mb-6 lg:mb-7">
        Next
      </p>
      <h2 className="type-transition font-serif text-[#041E3A] max-w-[22rem] sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-4xl leading-snug font-light italic">
        {text}
      </h2>
      <div className="mt-8 lg:mt-10 w-12 h-px bg-[#C5A059]/40" />
    </div>
  );
}
