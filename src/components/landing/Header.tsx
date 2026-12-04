import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLeadForm } from "./LeadForm";
import logo from "@/assets/logo-imobhub.png";

const CALENDLY_LINK = "https://calendly.com/artur-terprise/30min";

const navItems = [
  { label: "Funcionalidades", href: "#features" },
  { label: "Novidades", href: "#novidades" },
  { label: "IA", href: "#ia", highlight: true },
  { label: "Integrações", href: "#integrations" },
  { label: "Planos", href: "#planos" },
  { label: "Sobre", href: "/sobre" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { open: openLeadForm } = useLeadForm();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /**
   * Navega para uma seção da home (#features, #planos, etc.) funcionando em
   * qualquer página: se já estamos na home, rola suave; se estamos numa página
   * interna (/sobre, /blog…), navega para a home com a âncora (o scroll é feito
   * pelo Index ao ler o hash).
   */
  const goToSection = (hash: string) => {
    const id = hash.replace(/^#/, "");
    setIsMobileMenuOpen(false);
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="ImobHub" className="h-12 md:h-14 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              item.highlight ? (
                <a
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goToSection(item.href);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {item.label}
                </a>
              ) : item.href.startsWith("#") ? (
                <a
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goToSection(item.href);
                  }}
                  className="nav-link text-sm"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  className="nav-link text-sm"
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              className="font-medium"
              onClick={() => openLeadForm({ source: "header" })}
            >
              Fale Conosco
            </Button>
            <Button className="btn-accent text-sm px-6 py-2 h-auto rounded-full" asChild>
              <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">
                Agendar Demo
              </a>
            </Button>
          </div>

          {/* Mobile: botão IA fixo + menu */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href="/#ia"
              onClick={(e) => {
                e.preventDefault();
                goToSection("#ia");
              }}
              className="inline-flex items-center gap-1 rounded-full border border-violet-300 bg-violet-50 px-3 py-1.5 text-sm font-semibold text-violet-600"
            >
              <Sparkles className="w-3.5 h-3.5" />
              IA
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border"
          >
            <div className="container-custom py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                item.highlight ? (
                  <a
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection(item.href);
                    }}
                    className="inline-flex items-center gap-1.5 text-lg py-2 font-semibold text-violet-600"
                  >
                    <Sparkles className="w-4 h-4" />
                    {item.label}
                  </a>
                ) : item.href.startsWith("#") ? (
                  <a
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection(item.href);
                    }}
                    className="nav-link text-lg py-2"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="nav-link text-lg py-2"
                  >
                    {item.label}
                  </Link>
                )
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-border">
                <Button
                  variant="ghost"
                  className="w-full justify-center"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openLeadForm({ source: "header_mobile" });
                  }}
                >
                  Fale Conosco
                </Button>
                <Button className="btn-accent w-full justify-center rounded-full" asChild>
                  <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">
                    Agendar Demo
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
