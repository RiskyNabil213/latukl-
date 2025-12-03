"use client";

import { useState } from 'react';

interface EducationItem {
  id: number;
  name: string;
  location: string;
  period: string;
  description: string;
  image?: string;
}

const educationData: EducationItem[] = [
  {
    id: 1,
    name: "TK Dharma Wanita",
    location: "Mojokerto, Jawa Timur",
    period: "2012-2014",
    description: "Pendidikan taman kanak-kanak pertama saya yang membangun dasar-dasar sosial dan kreativitas.",
    image: "/TK.jpg" // Contoh path gambar
  },
  {
    id: 2,
    name: "SDN Pralon 1",
    location: "Mojokerto, Jawa Timur",
    period: "2014-2020",
    description: "Sekolah dasar yang memberikan fondasi kuat dalam pendidikan dasar dan pengembangan karakter.",
    image: "/SDN.jpg"
  },
  {
    id: 3,
    name: "Mts Al-Amin",
    location: "Mojokerto, Jawa Timur",
    period: "2020-2021",
    description: "Melanjutkan pendidikan dasar dengan fokus pada pengembangan minat dan bakat.",
    image: "/MTS.jpg"
  },
  {
    id: 4,
    name: "SMK Telkom Malang",
    location: "Malang, Jawa Timur",
    period: "2021-Sekarang",
    description: "Sekarang saya bersekolah di SMK Telkom Malang, mengambil jurusan Rekayasa Perangkat Lunak (RPL). Di sini saya semakin fokus belajar dunia teknologi, pemrograman, dan pengembangan sistem.",
    image: "/SMK.jpg"
  }
];

// Modal Component dengan Upload Foto
function EducationModal({ isOpen, onClose, education }) {
  const [selectedImage, setSelectedImage] = useState(education.image || null);
  const [isUploading, setIsUploading] = useState(false);

  if (!isOpen) return null;

  // Fungsi untuk handle upload gambar
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsUploading(true);
      
      // Simulasi proses upload
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  // Fungsi untuk menghapus gambar
  const handleRemoveImage = () => {
    setSelectedImage(null);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold mb-2">{education.name}</h2>
              <div className="flex items-center space-x-4 text-blue-100">
                <span className="flex items-center">
                  {education.location}
                </span>
                <span className="flex items-center">
                  {education.period}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:bg-opacity-20 transition-all"
            >
              ×
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-8">
          {/* School Image Section */}
          <div className="mb-8">
            {selectedImage ? (
              <div className="relative group">
                <img 
                  src={selectedImage} 
                  alt={education.name}
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all rounded-xl flex items-center justify-center">
                  <button
                    onClick={handleRemoveImage}
                    className="opacity-0 group-hover:opacity-100 bg-red-500 text-white px-4 py-2 rounded-lg transition-all hover:bg-red-600"
                  >
                    Detail Lokasi
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-100 rounded-xl p-8 text-center border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium mb-2">
                  {education.name} - {education.location}
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Tambahkan foto sekolah untuk kenangan yang lebih berkesan
                </p>
                <label className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer font-medium inline-block">
                  {isUploading ? 'Mengupload...' : 'Pilih Foto'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Description Section */}
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Deskripsi Pendidikan</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {education.description}
            </p>
          </div>

          {/* Additional Info for SMK Telkom Malang */}
          {education.id === 4 && (
            <div className="mt-6 bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h3 className="text-xl font-semibold text-blue-800 mb-4">Fokus Pembelajaran</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">Rekayasa Perangkat Lunak (RPL)</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">Pengembangan Web dan Mobile</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">Database dan Sistem Informasi</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">Pemrograman Modern</span>
                </div>
              </div>
            </div>
          )}


          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Tutup
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}

// Component untuk ID 1
function EducationItem1() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const item = educationData.find(edu => edu.id === 1);
  if (!item) return null;
  
  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">1</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
              <div className="flex items-center mt-1 space-x-4">
                <span className="text-gray-600 flex items-center">
                  {item.location}
                </span>
                <span className="text-blue-600 font-medium flex items-center">
                  {item.period}
                </span>
              </div>
              <p className="text-gray-600 mt-3 leading-relaxed">{item.description}</p>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Lihat Detail
          </button>
        </div>
      </div>

      <EducationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        education={item}
      />
    </>
  );
}

// Component untuk ID 2
function EducationItem2() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const item = educationData.find(edu => edu.id === 2);
  if (!item) return null;
  
  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 font-bold text-lg">2</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
              <div className="flex items-center mt-1 space-x-4">
                <span className="text-gray-600 flex items-center">
                  {item.location}
                </span>
                <span className="text-green-600 font-medium flex items-center">
                  {item.period}
                </span>
              </div>
              <p className="text-gray-600 mt-3 leading-relaxed">{item.description}</p>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Lihat Detail
          </button>
        </div>
      </div>

      <EducationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        education={item}
      />
    </>
  );
}

// Component untuk ID 3
function EducationItem3() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const item = educationData.find(edu => edu.id === 3);
  if (!item) return null;
  
  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 font-bold text-lg">3</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
              <div className="flex items-center mt-1 space-x-4">
                <span className="text-gray-600 flex items-center">
                  {item.location}
                </span>
                <span className="text-purple-600 font-medium flex items-center">
                  {item.period}
                </span>
              </div>
              <p className="text-gray-600 mt-3 leading-relaxed">{item.description}</p>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
          >
            Lihat Detail
          </button>
        </div>
      </div>

      <EducationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        education={item}
      />
    </>
  );
}

// Component untuk ID 4
function EducationItem4() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const item = educationData.find(edu => edu.id === 4);
  if (!item) return null;
  
  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-orange-600 font-bold text-lg">4</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
              <div className="flex items-center mt-1 space-x-4">
                <span className="text-gray-600 flex items-center">
                  {item.location}
                </span>
                <span className="text-orange-600 font-medium flex items-center">
                  {item.period}
                </span>
              </div>
              <p className="text-gray-600 mt-3 leading-relaxed">{item.description}</p>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium"
          >
            Lihat Detail
          </button>
        </div>
      </div>

      <EducationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        education={item}
      />
    </>
  );
}

export default function Education() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-8">
          <div className="container mx-auto">
            <h1 className="text-4xl font-bold mb-2">My Education</h1>
            <p className="text-green-100 text-lg">20 November 2025 </p>
          </div>
        </div>
        
        <div className="container mx-auto p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Riwayat Pendidikan Saya
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Berikut adalah perjalanan pendidikan saya dari TK hingga SMK. Setiap sekolah memiliki 
            kenangan dan pengalaman berharga yang membentuk saya menjadi pribadi yang lebih baik.
          </p>
        </div>
      </div>

      {/* Education List */}
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <EducationItem1 />
          <EducationItem2 />
          <EducationItem3 />
          <EducationItem4 />
        </div>
      </div>
    </div>
  )
}