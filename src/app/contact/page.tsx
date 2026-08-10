export default function contactPage() {
    return (
    <>
    <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
                <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Contact{""}
                    <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Me</span>
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto">Punya petanyaan atau ingin berkolaborasi? Jangan ragu untuk menghubungi saya!</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="p-6 sm:p-8 rounded-2xl bg-gray-900/50 border border-gray-800/50">
                <h2 className="text-xl font-bold text-white mb-6">Kirim Pesan</h2>
                <form className="space-y-5">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1.5">Nama Lengkap</label>
                        <input type="text" id="name" name="name" placeholder="MAsukkan Nama Anda" className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700/50 text-white placeholder:text-gray-500 focus:outline"/>
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
                        <input type="email" id="email" name="email" placeholder="contoh@email.com" className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:outline"/>
                    </div>

                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1.5">Subject</label>
                        <input type="text" id="subject" name="subject" placeholder="Tentang Apa?" className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:outline"/>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1.5">Pesan</label>
                        <textarea id="message" name="message" rows={5} placeholder="Tulis Pesan Anda..." className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:outline"/>
                    </div>

                    <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold hover:from-indigo-600">
                        Kirim Pesan
                    </button>
                </form>

                <p className="text-gray-500 text-xs mt-4 text-center"></p>
                </div>

                <div className="space-y-6">
                    {[
                        {icon: "📧",
                        title: "Email", 
                        value: "jenniferfilemon88@email.com",
                        description: "Silakan hubungi saya melalui email untuk pertanyaan, kolaborasi, atau diskusi lebih lanjut."},
                        
                        {icon: "📱",
                        title: "Telepon",
                        value: "+62 812-8964-8877",
                        description: "Jika Anda ingin berbicara langsung, jangan ragu untuk menghubungi saya melalui telepon."},

                        {icon:"📍",
                        title: "Lokasi",
                        value: "Makassar, Indonesia",
                        description: "Saya tinggal di Makassar, Indonesia. Jika Anda berada di kota ini, saya senang untuk bertemu Anda secara langsung."},
                    ].map((item) => (
                        <div key={item.title} className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-indigo-500/30 transition-all duration-300">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/20">
                                <span className="text-2xl">{item.icon}</span>
                                </div>

                                <div>
                                    <h3 className="text-white font-semibold">{item.title}</h3>
                                    <p className="text-indigo-300 text-sm mt-0.5">{item.value}</p>
                                    <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800/50">
                        <h3 className="text-white font-semibold mb-4">Sosial Media</h3>
                        <div className="flex gap-3">
                            {[{
        name: "GitHub",
        link: "https://github.com/jennifer-fortune",
    },
    {
        name: "LinkedIn",
        link: "https://www.linkedin.com/in/jennifer-fortune-filemon-644108344/",
    },
    {
        name: "Instagram",
        link: "https://www.instagram.com/jnniferfortune/",
    },
].map((social) => (
    <a
        key={social.name}
        href={social.link}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 rounded-xl bg-gray-800/50 border border-gray-700/50 text-gray-400 text-sm hover:text-white hover:border-indigo-500/30"
    >
        {social.name}
    </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
    )
}