export function Financing() {
  return (
    <section className="bg-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="md:w-1/3">
          <button className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 px-8 rounded shadow-md transition-colors text-lg">
            LEARN MORE
          </button>
        </div>
        <div className="md:w-2/3 text-center md:text-left">
          <h3 className="text-2xl text-gray-500 uppercase tracking-widest mb-2 font-bold">EASY FINANCING OPTIONS</h3>
          <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-4">APPLY TODAY FAST AND EASY!</h2>
          <p className="text-xl text-gray-700 font-medium">
            Pick the loan terms that best fit your needs. No obligation to apply.
          </p>
        </div>
      </div>
    </section>
  );
}
