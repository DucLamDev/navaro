import Image from 'next/image'

export default function TrustedCompanies() {
  const companies = [
    { name: 'ROBERTS', logo: 'https://cdn.acumatica.com/media/2020/10/roberts-glass-logo-for-web.jpg' },
    { name: 'Boulder Creek', logo: 'https://cdn.acumatica.com/media/2017/03/Boulder-Creek-Stone-Logo.png' },
    { name: 'SMG', logo: 'https://cdn.acumatica.com/media/2020/06/safety-management-group-for-web.jpg' },
    { name: 'REMCAN', logo: 'https://cdn.acumatica.com/media/2019/05/Curran-Young-Logo.png' },
  ]

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-acumatica-navy">
          Trusted by top construction companies
        </h2>

        {/* Company logos */}
        <div className="flex flex-wrap justify-center items-center gap-12 mb-16">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center w-40 h-20 grayscale hover:grayscale-0 transition-all"
            >
              <Image
                src={company.logo}
                alt={company.name}
                width={160}
                height={80}
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Badge */}
          <div className="flex justify-center">
            <div className="relative">
              <Image
                src="https://www.acumatica.com/media/2024/12/G2BestSoftware2025-GlobalCompanies-100.png"
                alt="G2 Best Software 2025"
                width={250}
                height={250}
                className="object-contain"
              />
            </div>
          </div>

          {/* Text content */}
          <div>
            <h3 className="text-3xl font-bold mb-4">
              Building the future of business,{' '}
              <span className="text-acumatica-cyan">together.</span>
            </h3>
            <p className="text-gray-700 text-lg">
              Community is our foundation. It drives innovation, empowers individuals, 
              and enables growth. Our customers, our partners, our people – it takes all of us.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
