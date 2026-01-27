import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Mail, MessageCircle, Twitter } from "lucide-react"

const contactMethods = [
  {
    title: "Email",
    value: "hello@wizbe.com",
    description: "For product inquiries and support",
    icon: Mail,
    href: "mailto:hello@wizbe.com",
  },
  {
    title: "Live Chat",
    value: "Chat with us",
    description: "Available Mon-Fri, 9am-5pm EST",
    icon: MessageCircle,
    href: "#",
  },
  {
    title: "Social",
    value: "@wizbe_official",
    description: "Follow us for updates and tips",
    icon: Twitter,
    href: "#",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 text-gray-900">
      <Header />

      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl mb-6 transition-transform hover:scale-105 duration-300 cursor-default">
              Get In{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300">
                Touch
              </span>
            </h1>
            <p className="text-xl text-gray-600 transition-opacity hover:opacity-80 duration-300">
              Have a question? We'd love to hear from you. Reach out anytime.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-pink-200/50 hover:border-orange-300/50 transition-all hover:translate-y-[-8px] hover:shadow-xl duration-300 text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-200 to-yellow-200 flex items-center justify-center mx-auto mb-4 group-hover:from-pink-300 group-hover:via-orange-200 group-hover:to-yellow-300 transition-all group-hover:scale-110 group-hover:rotate-12 duration-300">
                  <method.icon className="w-6 h-6 text-orange-500 transition-transform group-hover:scale-110 duration-300" />
                </div>
                <h3 className="text-lg mb-1 text-gray-800">{method.title}</h3>
                <p className="text-orange-400 mb-2">{method.value}</p>
                <p className="text-gray-500 text-sm">{method.description}</p>
              </a>
            ))}
          </div>

          {/* Contact Form */}
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-pink-200/50 transition-all hover:border-orange-300/70 hover:shadow-lg duration-300">
            <h2 className="text-2xl mb-8 text-center text-gray-800">Send us a message</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm mb-2 text-gray-700">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl bg-white/80 border border-teal-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-200 transition-all hover:border-teal-300 duration-200"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm mb-2 text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl bg-white/80 border border-teal-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-200 transition-all hover:border-teal-300 duration-200"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm mb-2 text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 rounded-xl bg-white/80 border border-teal-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-200 transition-all hover:border-teal-300 duration-200"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm mb-2 text-gray-700">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/80 border border-teal-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-200 transition-all hover:border-teal-300 duration-200 resize-none"
                  placeholder="Tell us more..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-300 via-orange-200 to-yellow-300 text-gray-900 hover:opacity-90 hover:scale-[1.02] transition-all duration-200 active:scale-[0.98]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
