import Link from 'next/link'

export default function Impact() {
  return (
    <section className="py-20 bg-gradient-primary text-white mb-0">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Infrastructure Today, Champions Tomorrow
          </h2>
          <p className="text-lg mb-8">
            Your support today builds champions for tomorrow. Donate now and be the reason they rise.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Better Training, Better Results</h3>
              <p className="text-sm">
                Without proper stadiums, gyms, and tracks, students cannot perform at their best. Your support builds modern facilities that improve fitness, safety, and performance.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Long-Term Impact</h3>
              <p className="text-sm">
                A one-time donation creates infrastructure that lasts for decades. The Indoor Stadium and Gym you help build today will train thousands of students for years to come.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Equal Opportunities for All</h3>
              <p className="text-sm">
                Many gifted athletes come from financially weak families. Your donation provides scholarships, hostel facilities, nutrition, and physiotherapy so every child has a fair chance to succeed.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Be Part of Success Stories</h3>
              <p className="text-sm">
                Every champion has a supporter behind them. By donating, you become part of every medal, every victory, and every life transformed through sports.
              </p>
            </div>
          </div>
          <Link
            href="/donate"
            className="mt-12 inline-block bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Donate Today
          </Link>
        </div>
      </div>
    </section>
  )
}




