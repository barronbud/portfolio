import { SocialIcon } from "react-social-icons";
import { Download, Mail } from "lucide-react";

export default function ContactCTA() {
    return (
        <section className="bg-blue-700 rounded-2xl px-6 py-12 lg:p-12 text-white text-center">
            <h2 className="text-3xl font-bold text-balance mb-3">Hiring an engineering manager? Let&apos;s talk.</h2>
            <p className="text-lg text-blue-100 mb-8">Sacramento, CA. Remote-first, and open to relocation.</p>

            <div className="flex flex-wrap gap-4 justify-center items-center">
                <a
                    href="mailto:me@jeffreybarron.dev"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold transition-colors focus-ring"
                >
                    <Mail className="w-5 h-5" />
                    me@jeffreybarron.dev
                </a>
                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white hover:bg-white hover:text-blue-700 px-6 py-3 rounded-xl font-semibold transition-colors focus-ring"
                >
                    <Download className="w-5 h-5" />
                    Resume
                </a>
                <div className="flex gap-3">
                    <SocialIcon
                        url="https://www.linkedin.com/in/jeffreyabarron/"
                        style={{ height: 44, width: 44 }}
                        bgColor="#ffffff"
                        fgColor="#1d4ed8"
                    />
                    <SocialIcon
                        url="https://github.com/barronbud"
                        style={{ height: 44, width: 44 }}
                        bgColor="#ffffff"
                        fgColor="#1d4ed8"
                    />
                </div>
            </div>
        </section>
    );
}
