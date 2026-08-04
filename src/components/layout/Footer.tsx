import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-xl">
              O
            </div>
            <span className="font-outfit font-bold text-xl tracking-tight text-foreground">
              OrbitCRM
            </span>
          </Link>
          <p className="text-muted-foreground max-w-sm">
            The ultimate 360° CRM platform designed to help enterprise teams manage leads, HR, and invoicing all in one place.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold text-foreground mb-4">Product</h4>
          <ul className="flex flex-col gap-3">
            <li><Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link></li>
            <li><Link href="#integrations" className="text-muted-foreground hover:text-foreground transition-colors">Integrations</Link></li>
            <li><Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link></li>
            <li><Link href="#why-us" className="text-muted-foreground hover:text-foreground transition-colors">Why Choose Us</Link></li>
            <li><Link href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground mb-4">Company</h4>
          <ul className="flex flex-col gap-3">
            <li><Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact Us</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-border/50 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} OrbitCRM. All rights reserved.
        </p>
        <p className="text-sm text-muted-foreground">
          Designed with precision.
        </p>
      </div>
    </footer>
  );
}
