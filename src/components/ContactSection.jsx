import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";

export const ContactSection = () => {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:mishraanmol691@gmail.com?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="section-title mb-4 text-center">
          Get In <span className="text-primary"> Touch</span>
        </h2>

        <p className="body-copy text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="card-title mb-6">
              {" "}
              Contact Information
            </h3>
<div className="space-y-6">
  {/* Email */}
  <div className="flex items-center space-x-4">
    <div className="p-3 rounded-full bg-primary/10">
      <Mail className="h-6 w-6 text-primary" />
    </div>

    <a
      href="mailto:mishraanmol691@gmail.com"
      className="text-muted-foreground hover:text-primary transition-colors"
    >
      mishraanmol691@gmail.com
    </a>
  </div>

  {/* Phone */}
  <div className="flex items-center space-x-4">
    <div className="p-3 rounded-full bg-primary/10">
      <Phone className="h-6 w-6 text-primary" />
    </div>

    <a
      href="tel:+918081572280"
      className="text-muted-foreground hover:text-primary transition-colors"
    >
      +91 8081572280
    </a>
  </div>

  {/* Location */}
  <div className="flex items-center space-x-4">
    <div className="p-3 rounded-full bg-primary/10">
      <MapPin className="h-6 w-6 text-primary" />
    </div>

    <span className="text-muted-foreground">
      Lucknow, Uttar Pradesh, India
    </span>
  </div>
</div>

            <div className="pt-8">
              <h4 className="font-medium mb-4"> Connect With Me</h4>
              <div className="flex space-x-4 justify-center">
                <a href="https://www.linkedin.com/in/anmolmishraa/" target="_blank">
                  <Linkedin />
                </a>
                <a href="https://x.com/mishr9611?s=11" target="_blank">
                  <Twitter />
                </a>
                <a href="https://www.instagram.com/a.__anmol" target="_blank">
                  <Instagram />
                </a>
                {/* <a href="#" target="_blank">
                  <Twitch />
                </a> */}
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-xs">
            <h3 className="card-title mb-6"> Send a Message</h3>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden foucs:ring-2 focus:ring-primary"
                  placeholder="Enter Your Name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden foucs:ring-2 focus:ring-primary"
                  placeholder="Enter Your Email"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden foucs:ring-2 focus:ring-primary resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                className="cosmic-button w-full flex items-center justify-center gap-2"
              >
                Send Message
                <Send size={16} />
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Your email app will open with the message ready to send.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
