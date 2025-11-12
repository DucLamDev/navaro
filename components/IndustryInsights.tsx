import Image from 'next/image'

export default function IndustryInsights() {
  const insights = [
    {
      date: 'November 10, 2025',
      title: 'Meet the Women Shaping the Future of Technology at Navaro',
      author: 'Anna Elizabeth Scott',
      authorAvatar: '👩',
      image: 'https://www.acumatica.com/media/2025/11/Blog-Graphics-47-720x270-c-default.jpg',
    },
    {
      date: 'November 7, 2025',
      title: 'Navaro Summit Session Spotlight: Distribution',
      author: 'Kelly Sgazzero',
      authorAvatar: '👨',
      image: 'https://www.acumatica.com/media/2025/11/Blog-Graphics-46-720x270-c-default.jpg',
    },
    {
      date: 'November 5, 2025',
      title: 'Navaro Summit Session Spotlight: Manufacturing',
      author: 'Debbie Baldwin',
      authorAvatar: '👩',
      image: 'https://www.acumatica.com/media/2025/11/Blog-Graphics-45-720x270-c-default.jpg',
    },
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
      <div className="container mx-auto">
        {/* Decorative dots */}
        <div className="absolute right-0 bottom-0 w-64 h-64 dot-pattern opacity-20"></div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-8 text-acumatica-navy">Industry Insights</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={insight.image}
                  alt={insight.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">{insight.date}</div>
                <h3 className="text-xl font-bold mb-4 text-acumatica-navy group-hover:text-acumatica-cyan transition-colors line-clamp-2">
                  {insight.title}
                </h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    {insight.authorAvatar}
                  </div>
                  <div className="text-sm text-gray-600">{insight.author}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold mb-4 text-acumatica-navy">
            See what's possible when you have growth-friendly technology and award-winning support behind you.
          </h3>
          <button className="bg-white border-2 border-acumatica-cyan text-acumatica-cyan px-8 py-3 rounded-lg hover:bg-acumatica-cyan hover:text-white transition-colors">
            Schedule a demo
          </button>
        </div>
      </div>
    </section>
  )
}
