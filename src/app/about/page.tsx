import Image from "next/image";
export default function aboutPage() {
    return (
    <>
    <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
                <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">About {" "}
                    <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Me</span>
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto">kenali lebih dekat siapa saya, apa yang saya pelajari, dan apa yang memotivasi saya</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="flex flex-col items-center lg:items-start gap-6">
                   <div className="w-48 h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-gray-800/50">
                        <Image
                            src="/profil.jpg"
                            alt="Jennifer Fortune"
                            width={192}
                            height={192}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="w-full space-y-3">
                        {[
                            {label: "Nama", value: "Jennifer Fortune"},
                            {label: "Kelas", value: "XII RPL 1"},
                            {label: "Jurusan", value: "Rekayasa Perangkat Lunak"},
                            {label: "Sekolah", value: "SMK Telkom Makassar"},
                            {label: "Lokasi", value: "Makassar, Indonesia"},
                        ].map((item)=>(
                            <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-gray-900/50 border border-gray-800/50">
                                <span className="text-gray-400 text-sm">{item.label}:</span>
                                <span className="text-white text-sm font-medium">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-3">Siapa saya?</h2>
                        <p className="text-gray-400 leading-relaxed">Halo! Saya Jennifer Fortune, seorang pelajar di SMK Telkom Makassar dengan jurusan RPL. Saya memiliki minat yang besar dalam dunia teknologi dan pengembangan perangkat lunak. Saya selalu bersemangat untuk belajar hal-hal baru dan mengembangkan keterampilan saya di bidang ini.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-white mb-3">
                            Perjalanan saya
                        </h2>
                        <p className="text-gray-400 leading-relaxed">Sejak kecil, saya telah tertarik dengan teknologi dan cara kerja perangkat lunak. Setelah memilih jurusan RPL, saya semakin mengasah kemampuan saya dalam pemrograman dan desain sistem. Saya percaya bahwa terus belajar dan beradaptasi adalah kunci untuk sukses di dunia teknologi yang terus berkembang.</p>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-3">
                            Tujuan saya
                        </h2>
                        <p className="text-gray-400 leading-relaxed">Tujuan saya adalah untuk menjadi seorang pengembang perangkat lunak yang handal dan dapat berkontribusi positif dalam dunia teknologi. Saya berharap dapat terus belajar dan berkembang dalam karier saya, serta membantu menciptakan solusi teknologi yang bermanfaat bagi masyarakat.</p>
                    </div>
                </div>
            </div>

           <div className="mt-20">
    <h2 className="text-3xl font-bold text-white text-center mb-10">
        Pendidikan
    </h2>

    <div className="max-w-2xl mx-auto space-y-6">

        <div className="relative pl-8 border-l-2 border-indigo-500/30">
            <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-indigo-500 border-4 border-gray-950" />
            <div className="p-5 rounded-xl bg-gray-900/50 border border-gray-800/50">
                <span className="text-xs text-indigo-400 font-medium">
                    2024 - Sekarang
                </span>
                <h3 className="text-white font-semibold mt-1">
                    SMK Telkom Makassar XII RPL 1
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                    Mempelajari pemrograman dan desain sistem.
                </p>
            </div>
        </div>

        <div className="relative pl-8 border-l-2 border-gray-800/50">
            <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-gray-700 border-4 border-gray-950" />
            <div className="p-5 rounded-xl bg-gray-900/50 border border-gray-800/50">
                <span className="text-xs text-gray-500 font-medium">
                    2021 - 2024
                </span>
                <h3 className="text-white font-semibold mt-1">
                    SMP Kalam Kudus
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                    Masa SMP dimana mulai tertarik dengan teknologi dan komputer.
                </p>
            </div>
        </div>

    </div>
</div>
        </div>
    </section>
    </>
    )
}