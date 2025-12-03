'use client'

import { useState } from 'react'

interface PlanItem {
  id: number;
  date: string;
  title: string;
  description: string;
  completed: boolean;
}

const initialPlans: PlanItem[] = [
   {
    id: 1,
    date: "Juni 2025",
    title: "Ujian Tengah semester mendapatkan nilai yang bagus.",
    description: "Mendapatkan nilia yang bagus di tengah semester.",
    completed: false
  },
  {
    id: 2,
    date: "Juni 20275",
    title: "Menyiapkan Ujian UKL.",
    description: "Mempersiapkan ujian ukl/Ulangan kenaikan level.",
    completed: false
  },
  {
    id: 3,
    date: "Agustus 2025",
    title: "Mendapatkan nilai ujian kenaikan level dengan bagus.",
    description: "Mendapatkan nilai ujian kenaikan level dengan bagus.",
    completed: false
  },
  {
    id: 4,
    date: "Maret 2028",
    title: "Mempersiapkan pengambilan rapot.",
    description: "Mempersiapkan pengambilan rapot dan melaksanakan presentasi didepan wali murid  .",
    completed: false
  },
  {
    id: 5,
    date: "Januari 2029",
    title: "Mendaftar kuliah jurusan Informatika di universitas ternama.",
    description: "Melanjutkan studi formal di bidang Informatika untuk memperdalam pengetahuan.",
    completed: false
  },
  {
    id: 6,
    date: "Juni 2030",
    title: "Mendapatkan beasiswa untuk studi lanjut ke luar negeri.",
    description: "Mengikuti program beasiswa untuk studi di luar negeri guna memperluas wawasan.",
    completed: false
  },
  {
    id: 7,
    date: "Oktober 2031",
    title: "Mulai karier di luar negeri atau perusahaan multinasional di bidang teknologi.",
    description: "Berkarier di lingkungan internasional untuk pengalaman yang lebih global.",
    completed: false
  }
];

export default function Planning() {
  const [plans, setPlans] = useState<PlanItem[]>(initialPlans);

  const togglePlanStatus = (id: number) => {
    setPlans(plans.map(plan => 
      plan.id === id ? { ...plan, completed: !plan.completed } : plan
    ));
  };

  const completedCount = plans.filter(plan => plan.completed).length;
  const progressPercentage = (completedCount / plans.length) * 100;

  return (
    <div className="max-w-6xl">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8">
          <h1 className="text-4xl font-bold mb-2">Rencana dan Tujuan Saya</h1>
          <p className="text-purple-100 text-lg">
            Berikut adalah rencana masa depan saya dari setelah lulus hingga mencapai impian studi 
            dan karier di luar negeri. Kamu bisa ubah status setiap agenda sesuai progressnya.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700 font-medium">Progress Rencana</span>
            <span className="text-gray-600">{completedCount} dari {plans.length} diselesaikan</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-green-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <div 
            key={plan.id} 
            className={`bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-2 ${
              plan.completed ? 'border-green-200' : 'border-gray-100'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${
                  plan.completed 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {plan.date}
                </span>
                <h3 className={`text-lg font-semibold mb-2 ${
                  plan.completed ? 'text-gray-500 line-through' : 'text-gray-800'
                }`}>
                  {plan.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{plan.description}</p>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${
                  plan.completed ? 'bg-green-500' : 'bg-gray-300'
                }`}></div>
                <span className={`text-sm ${
                  plan.completed ? 'text-green-600 font-medium' : 'text-gray-500'
                }`}>
                  {plan.completed ? 'Telah Diselesaikan' : 'Belum Dimulai'}
                </span>
              </div>
              <button 
                onClick={() => togglePlanStatus(plan.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  plan.completed
                    ? 'bg-gray-500 text-white hover:bg-gray-600'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {plan.completed ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Ringkasan Rencana</h3>
        <div className="grid md:grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{plans.length}</div>
            <div className="text-gray-600">Total Rencana</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{completedCount}</div>
            <div className="text-gray-600">Telah Selesai</div>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">{plans.length - completedCount}</div>
            <div className="text-gray-600">Dalam Proses</div>
          </div>
        </div>
      </div>
    </div>
  )
}