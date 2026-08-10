import Link from "next/link";

export default function home(){
    return(
      <>
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl animate-pulse"/>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl animate-pulse [animation-delay:1s]"/>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-pulse [animation-delay:2s]"/>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>
          available for projects
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="text-white">Halo Saya</span>
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent"> Jennifer Fortune </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Siswa XII RPL1 yang passionate dalam{''}
            <span className="text-indigo-300">
              web development
            </span>
            . membangun pengalaman melalui proyek nyata dan terus belajar teknologi baru.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/portofolio" className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold hover:from-indigo-400 hover:to-violet-400 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5">
              Lihat Portofolio
            </Link>
            <Link href="/contact" className="px-8 py-3 rounded-xl border border-gray-700 text-gray-300 font-semibold hover:bg-gray-800/50 hover:border-gray-60 transition-all duration-300 hover:-translate-y-0.5"> Hubungi Saya</Link>
          </div>
        </div>

      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:-4xl font-bold text-white mb-4"> Apa yan g saya lakukan</h2>
            <p className=" text-gray-400 max-w-xl mx-auto"> Beberapa keahlian dan bidang yang saya tekuni di jurusan rpl</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group p-6 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-indigo-500/30 transition-all duration 300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-all duration-300">
            <span className="text-2xl">💻</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">frontend developer</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Membuat tampilan web yang menarik dan responsif menggunakan teknologi terkini.</p>
            </div>

            <div className="group p-6 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors duration-300">
            <span className="text-2xl">⚙️</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">backend developer</h3>
            <p className="text-gray-400 text-sm leading-relaxed"> Mengembangkan API dan server-side logic dengan express.js dan mengelola database mysql</p>
            </div>

            <div className="group p-6 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors duration-300">
            <span className="text-2xl">🖌️</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">UI/UX designer</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Mendesain antarmuka yang intuitif dan pengalaman pengguna yang menyenangkan menggunakan figma.</p>
            </div>
          </div>
        </div>
      </section>
      </>
    )
}