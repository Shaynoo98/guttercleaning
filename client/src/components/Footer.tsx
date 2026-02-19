export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <div className="flex flex-col leading-none mb-6">
              <span className="text-3xl font-heading font-black text-white tracking-tighter">
                IN TOUCH
              </span>
              <span className="text-sm font-bold text-primary tracking-widest uppercase">
                Gutters
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Professional vacuum gutter cleaning services protecting homes and businesses across the Yarra Valley. Reliable, insured, and experienced.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold uppercase text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#areas" className="text-gray-400 hover:text-primary transition-colors">Service Areas</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold uppercase text-white mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="/services/domestic-gutter-cleaning" className="text-gray-400 hover:text-primary transition-colors">Domestic Cleaning</a></li>
              <li><a href="/services/commercial-gutter-cleaning" className="text-gray-400 hover:text-primary transition-colors">Commercial Cleaning</a></li>
              <li><a href="/services/vacuum-gutter-cleaning" className="text-gray-400 hover:text-primary transition-colors">Vacuum Cleaning</a></li>
              <li><a href="/services/gutter-guard-installation" className="text-gray-400 hover:text-primary transition-colors">Gutter Guard</a></li>
              <li><a href="/services/downpipe-cleaning" className="text-gray-400 hover:text-primary transition-colors">Downpipe Cleaning</a></li>
              <li><a href="/services/minor-roof-repairs" className="text-gray-400 hover:text-primary transition-colors">Minor Roof Repairs</a></li>
              <li><a href="/services/solar-panel-cleaning" className="text-gray-400 hover:text-primary transition-colors">Solar Panel Cleaning</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold uppercase text-white mb-6">Contact Info</h4>
            <div className="space-y-4">
              <p className="text-gray-400">
                <strong className="text-white block mb-1">Phone:</strong>
                <a href="tel:0491167007" className="hover:text-primary transition-colors">0491 167 007</a>
              </p>
              <p className="text-gray-400">
                <strong className="text-white block mb-1">Email:</strong>
                <a href="mailto:info@intouchgutters.com" className="hover:text-primary transition-colors">info@intouchgutters.com</a>
              </p>
              <p className="text-gray-400">
                <strong className="text-white block mb-1">Location:</strong>
                Yarra Valley, Victoria
              </p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} In Touch Gutters. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-2 md:mt-0">
            <a href="/admin/login" className="text-gray-500 hover:text-gray-400 transition-colors" data-testid="link-admin">Admin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
