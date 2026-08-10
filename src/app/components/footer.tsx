import Link from "next/link";

const quickLinks = [
    {href: "/", label:"home"},
    {href: "/about", label:"about"},
    {href: "/portofolio", label:"portofolio"},
    {href: "/contact", label:"contact"},
]

const socialLinks =[
    {href: "https://github.com/jennifer-fortune", label:"github"},
    {href: "https://www.linkedin.com/in/jennifer-fortune-filemon-644108344/", label:"linkedin"},
    {href: "https://www.instagram.com/jnniferfortune/", label:"instagram"},
]

export default function footer(){
    return(
        <footer className="bg-gray-950 border-t border-gray-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-3">
                            about
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Siswa xii rpl1 yang passionate di bidang web develpment membangun poengalanam melalui project nyata dan terus belajar teknologi baru
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-3">Quick links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link)=>(
                                <li key={link.href}>
                                    <Link href={link.href}
                                        className="text-gray-400 hover:text-indigo-400 text-sm transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-3">Social Media</h4>
                        <ul className="space-y-2">
                            {socialLinks.map((link)=>(
                                <li key={link.href}>
                                    <a href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-indigo-400 text-sm transition-colors duration-300"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-gray-600 text-sm">
                    {new Date().getFullYear()} myprtofolio. All rights reserved.
                </p>
                <p className="text-gray-600 text-xs">
                    built with next.js & tailwindcss
                </p>
                </div>
            </div>
        </footer>

    )
}