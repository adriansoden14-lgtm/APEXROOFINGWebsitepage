export function BottomCTA() {
  return (
    <section className="flex flex-col md:flex-row">
      <div className="md:w-1/3">
        <img 
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
          alt="Happy Homeowners" 
          className="w-full h-full object-cover min-h-[400px]"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="md:w-2/3 bg-accent-500 p-8 md:p-16 flex flex-col justify-center items-center text-center">
        <h3 className="text-xl font-bold text-white mb-2">Roof need repairs? Worried about the cost?</h3>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">NOW OFFERING<br/>FINANCING</h2>
        <h4 className="text-2xl font-bold text-white mb-6">WITH EASY MONTHLY PAYMENT OPTIONS</h4>
        <p className="text-white font-medium max-w-2xl text-lg">
          We understand that a new roof can be an unexpected expense. Don't stress! We now offer many deferral and payment options! Get the roof you need today and pay tomorrow, some repairs should not wait *O.A.C.
        </p>
      </div>
    </section>
  );
}
