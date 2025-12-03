export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-lg roumded-xl">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 ">
          <div className="container mx-auto ">
            <h1 className="text-4xl font-bold mb-2">My Profile</h1>
            <p className="text-blue-100 text-lg">20 November 2025</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Profil Pribadi */}
            <section className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Profil Pribadi</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Halaman ini berisi informasi lengkap mengenai data pribadi, latar belakang, serta perjalanan hidup saya.
              </p>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Risky Nabil Pahlevi</h3>
                <p className="text-gray-600 mb-4 italic">Pelajar | Calon Programmer | Calon Orang Sukses</p>
                
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="w-32 font-semibold text-gray-700">Tempat Lahir:</span>
                    <span className="text-gray-600">Mojokerto, Indonesia</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-32 font-semibold text-gray-700">Tanggal Lahir:</span>
                    <span className="text-gray-600">6 November 2008</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-32 font-semibold text-gray-700">Status:</span>
                    <span className="text-gray-600">Pelajar SMK jurusan Rekayasa Perangkat Lunak (RPL)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-32 font-semibold text-gray-700">Tujuan Hidup:</span>
                    <span className="text-gray-600">Mengembangkan diri di dunia teknologi, desain, dan pemrograman modern.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Tentang Saya */}
            <section className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Tentang Saya</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Saya adalah seorang pelajar yang lahir di Mojokerto pada tanggal 6 Januari 2008. 
                  Sejak kecil, saya memiliki ketertarikan besar terhadap dunia teknologi, terutama 
                  dalam bidang pengembangan perangkat lunak dan desain antarmuka.
                </p>
                <p>
                  Saya senang mempelajari hal baru, bereksperimen dengan kode, serta membangun 
                  proyek yang dapat bermanfaat bagi orang lain.
                </p>
                <p>
                  Dalam perjalanan belajar saya di bidang Rekayasa Perangkat Lunak (RPL), 
                  saya terus berusaha mengasah kemampuan di berbagai aspek seperti frontend, 
                  dan desain UI/UX. Saya percaya bahwa teknologi dapat menjadi jembatan 
                  untuk menciptakan solusi kreatif dan efisien di masa depan.
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar - Hobi & Minat */}
          <div className="lg:col-span-1">
            <section className="bg-white rounded-xl shadow-lg p-6 ">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Hobi & Minat</h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span className="text-gray-600">Belajar dan mengembangkan proyek pemrograman pribadi</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span className="text-gray-600">Mendengarkan musik dan mencari inspirasi dari berbagai genre</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span className="text-gray-600">Mendesain antarmuka dengan konsep minimalis dan modern</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}