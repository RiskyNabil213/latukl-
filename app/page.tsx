import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="text-center mb-16 py-12">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-200 rounded-full opacity-50 animate-pulse"></div>
          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-purple-200 rounded-full opacity-50 animate-pulse"></div>
          
          <h1 className="text-5xl font-bold text-gray-800 mb-2 leading-tight">
            Selamat Datang di{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Website Pribadi Saya
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-4xl mx-auto">
            Halo! Saya <strong className="text-blue-600">Risky Nabil Pahlevi</strong>, 
            seorang pelajar dari <strong>SMK Telkom Malang</strong> yang memiliki passion 
            mendalam dalam dunia teknologi dan pengembangan diri. Website ini merupakan 
            portofolio digital yang menceritakan perjalanan hidup, pencapaian, dan 
            aspirasi saya.
          </p>
          
          <div className="flex justify-center space-x-4">
            <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
              Calon Programmer
            </div>
            <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              Kreator Digital
            </div>
            <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
              Calon Orang Sukses
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Jelajahi Perjalanan Saya
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Temukan lebih banyak tentang latar belakang, pendidikan, dan rencana masa depan saya 
            melalui berbagai bagian yang telah saya siapkan.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {/* Profile Card */}
          <div className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Profile</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Jelajahi identitas dan latar belakang saya secara lengkap. Mulai dari data pribadi, 
                minat, hobi, hingga visi dan misi dalam karir teknologi.
              </p>
              <Link 
                href="/profile" 
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group/link"
              >
                <span>Lihat Profil Lengkap</span>
                
              </Link>
            </div>
          </div>

          {/* Education Card */}
          <div className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
             
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Pendidikan</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Telusuri perjalanan akademik saya dari TK hingga SMK. Setiap institusi pendidikan 
                memiliki cerita dan kontribusi unik dalam pembentukan karakter saya.
              </p>
              <Link 
                href="/education" 
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group/link"
              >
                <span>Jelajahi Pendidikan</span>
                
              </Link>
            </div>
          </div>

          {/* Planning Card */}
          <div className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-violet-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Rencana Masa Depan</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Ikuti roadmap perjalanan karir dan pendidikan saya ke depan. Dari lulus SMK hingga 
                mencapai impian berkarier di perusahaan teknologi global.
              </p>
              <Link 
                href="/planning" 
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group/link"
              >
                <span>Lihat Rencana</span>
                
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mb-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">3+</div>
              <div className="text-blue-100">Tahun Belajar Programming</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">10+</div>
              <div className="text-blue-100">Proyek Selesai</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">5+</div>
              <div className="text-blue-100">Teknologi Dikuasai</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Semangat Belajar</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <div className="bg-white rounded-2xl shadow-lg p-12 border border-gray-100">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Terima Kasih Telah Berkunjung!
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Website ini saya buat dengan penuh dedikasi untuk berbagi inspirasi dan perjalanan 
              perkembangan saya di dunia teknologi. Setiap halaman dirancang dengan hati untuk 
              menunjukkan evolusi kemampuan dan aspirasi saya.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/profile" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
              >
                Mulai Jelajahi 
              </Link>
              <Link 
                href="/planning" 
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1"
              >
                Lihat Rencana Saya
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Elements for Visual Appeal */}
      <div className="fixed top-1/4 left-10 w-4 h-4 bg-blue-300 rounded-full opacity-20 animate-bounce hidden lg:block"></div>
      <div className="fixed top-1/3 right-20 w-6 h-6 bg-purple-300 rounded-full opacity-30 animate-pulse hidden lg:block"></div>
      <div className="fixed bottom-1/4 left-20 w-3 h-3 bg-green-300 rounded-full opacity-40 animate-bounce delay-75 hidden lg:block"></div>
    </div>
  )
}