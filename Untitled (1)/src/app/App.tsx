import { useState } from 'react';
import Navbar from './components/Navbar';
import FloatingCallButton from './components/FloatingCallButton';
import ServiceCard from './components/ServiceCard';
import FeatureCard from './components/FeatureCard';
import TestimonialCard from './components/TestimonialCard';
import ImageWithFallback from './components/ImageWithFallback';
import {
  Zap, Car, Gauge, Home, Lightbulb, WrenchIcon, Building2,
  FileCheck, Camera, Bell, Wifi, Shield, Award, Clock,
  TrendingUp, Users, CheckCircle, Phone, Mail, MapPin,
  Facebook, Instagram, Linkedin
} from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Takk for din henvendelse! Vi kontakter deg snart.');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const services = [
    {
      icon: Car,
      title: 'Elbillader',
      description: 'Profesjonell installasjon av elbilladere for hjemmet og bedrifter. Vi hjelper deg med alt fra produktvalg til ferdig installasjon.',
      details: 'Vi installerer alle typer elbilladere og sørger for at anlegget er korrekt dimensjonert. Vi hjelper også med søknad om støtte fra Enova.'
    },
    {
      icon: Gauge,
      title: 'Sikringsskap',
      description: 'Oppgradering og modernisering av sikringsskap. Vi sørger for at ditt elektriske anlegg er trygt og oppdatert.',
      details: 'Moderne sikringsskap med automatsikringer og jordfeilbryter. Vi utfører også elektrisk tilstandsrapport.'
    },
    {
      icon: Home,
      title: 'Smarthus',
      description: 'Gjør hjemmet ditt smartere med moderne løsninger. Styring av lys, varme og sikkerhet fra mobilen din.',
      details: 'Installasjon av smarthusløsninger som intelligente lysstyrere, termostatregulering og integrerte sikkerhetssystemer.'
    },
    {
      icon: Lightbulb,
      title: 'Belysning',
      description: 'Profesjonell planlegging og installasjon av innendørs og utendørs belysning som skaper den perfekte atmosfæren.',
      details: 'Fra energieffektiv LED-belysning til komplette belysningsløsninger for hele hjemmet eller bedriften.'
    },
    {
      icon: WrenchIcon,
      title: 'Feilsøking',
      description: 'Rask og effektiv feilsøking av elektriske problemer. Vi finner kilden til problemet og løser det på en trygg måte.',
      details: 'Vi har utstyr og kompetanse til å finne og utbedre alle typer elektriske feil, både i boliger og næringsbygg.'
    },
    {
      icon: Building2,
      title: 'Næring',
      description: 'Komplette elektriske løsninger for bedrifter, kontorer og industribygg. Skreddersydde løsninger for dine behov.',
      details: 'Prosjektering, installasjon og vedlikehold av elektriske anlegg for næringslokaler og industri.'
    },
    {
      icon: FileCheck,
      title: 'Serviceavtaler',
      description: 'Forutsigbare kostnader med serviceavtale. Regelmessig vedlikehold sikrer trygg og pålitelig drift.',
      details: 'Med serviceavtale får du prioritert service, årlig kontroll og faste priser på vedlikehold.'
    },
    {
      icon: Camera,
      title: 'Kameraovervåkning',
      description: 'Moderne overvåkningssystemer for økt sikkerhet. Vi installerer og konfigurerer komplette systemer.',
      details: 'IP-baserte kamerasystemer med fjernoppfølging via mobil eller PC. Både for privat og næring.'
    },
    {
      icon: Bell,
      title: 'Brannalarm',
      description: 'Installasjon og vedlikehold av brannalarmanlegg som oppfyller alle krav og forskrifter.',
      details: 'Komplett brannvarslingsanlegg i henhold til gjeldende forskrifter. Vi tilbyr også service og vedlikehold.'
    },
    {
      icon: Wifi,
      title: 'Nettverk og fiber',
      description: 'Profesjonell installasjon av nettverkskabler og fiberoptikk for optimal internettforbindelse.',
      details: 'Strukturert nettverksanlegg med CAT6/CAT7 kabler og fiber. Vi sørger for optimal dekning i hele bygget.'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Autoriserte elektrikere',
      description: 'Alle våre elektrikere er autoriserte og godkjente av DSB med fortløpende oppdatering av kompetanse.'
    },
    {
      icon: Award,
      title: 'Gratis befaring',
      description: 'Vi tilbyr gratis og uforpliktende befaring slik at du får et nøyaktig pristilbud før vi starter.'
    },
    {
      icon: Clock,
      title: 'Rask responstid',
      description: 'Vi prioriterer raske løsninger og kan ofte komme samme dag ved akutte oppdrag.'
    },
    {
      icon: TrendingUp,
      title: 'Konkurransedyktige priser',
      description: 'Kvalitetsarbeid til fornuftige priser. Vi gir deg alltid et transparent og rettferdig tilbud.'
    },
    {
      icon: CheckCircle,
      title: 'Fokus på kvalitet',
      description: 'Vi bruker kun kvalitetsprodukter og har høye krav til utførelse på alle våre oppdrag.'
    },
    {
      icon: Users,
      title: 'Lokal ekspertise',
      description: 'Som lokalt firma kjenner vi området og er alltid i nærheten når du trenger oss.'
    }
  ];

  const testimonials: { name: string; text: string; rating: number }[] = [];

  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      title: 'Elbillader installasjon'
    },
    {
      image: 'https://images.unsplash.com/photo-1635335874521-7987db781153?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      title: 'Moderne sikringsskap'
    },
    {
      image: 'https://images.unsplash.com/photo-1666585607888-3f6fe0b323d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      title: 'Premium belysning'
    },
    {
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      title: 'Smarthus løsning'
    },
    {
      image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      title: 'Profesjonell installasjon'
    },
    {
      image: 'https://images.unsplash.com/photo-1642976975710-1d8890dbf5ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      title: 'Moderne belysningsdesign'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <FloatingCallButton />

      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1660330589693-99889d60181e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
            alt="Profesjonell elektriker i arbeid"
            className="w-full h-full object-cover brightness-50"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="mb-8 flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
              <Shield className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Autorisert installatør</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Rask responstid</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Gratis befaring</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Lokal ekspertise</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
            Din lokale elektriker –<br />
            <span className="text-yellow-400">raske og trygge løsninger</span>
          </h1>

          <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto">
            Profesjonelle elektriske tjenester for privat og næring.
            Vi leverer kvalitet, sikkerhet og moderne løsninger.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('befaring')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-2xl hover:shadow-blue-500/50 hover:scale-105"
            >
              Bestill gratis befaring
            </button>
            <button
              onClick={() => document.getElementById('tjenester')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-8 py-4 rounded-xl text-lg hover:bg-white/20 transition-all"
            >
              Se våre tjenester
            </button>
          </div>
        </div>
      </section>

      <section id="tjenester" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Våre tjenester
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Vi tilbyr komplette elektriske løsninger for både privat og næring.
              Alle våre tjenester utføres av autoriserte elektrikere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} onClick={() => setSelectedService(selectedService === index ? null : index)}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={selectedService === index ? service.details : service.description}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="befaring" className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-6">
              Få gratis befaring
            </h2>
            <p className="text-xl text-blue-100">
              Fyll ut skjemaet så kontakter vi deg innen 24 timer for å avtale befaring.
              Du får et nøyaktig pristilbud før vi starter jobben.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg p-8 md:p-10 rounded-2xl border border-white/20 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block mb-2 text-sm">Navn</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  placeholder="Ditt fulle navn"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm">Telefonnummer</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  placeholder="123 45 678"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block mb-2 text-sm">E-post</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="din@epost.no"
              />
            </div>

            <div className="mb-8">
              <label className="block mb-2 text-sm">Hva trenger du hjelp med?</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                placeholder="Beskriv kort hva du trenger hjelp til..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 text-blue-900 px-8 py-4 rounded-xl text-lg hover:bg-yellow-300 transition-all shadow-lg hover:shadow-xl"
            >
              Send forespørsel
            </button>
          </form>
        </div>
      </section>

      <section id="om-oss" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
                Om Austrheim Elektro
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Austrheim Elektro AS er et lokalt elektrikerfirma med base i Austrheim kommune.
                Vi leverer trygge og moderne elektriske løsninger for privat og næring i hele regionen.
                Vårt fokus er å levere kvalitet, sikkerhet og moderne løsninger til konkurransedyktige priser.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Med vårt team av autoriserte elektrikere sikrer vi at alle oppdrag utføres
                profesjonelt og i henhold til gjeldende forskrifter. Vi er stolte av å være
                en pålitelig partner for både privatpersoner og bedrifter i Austrheim og omegn.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <div className="text-4xl mb-2 text-blue-600">Erfaring</div>
                  <div className="text-gray-600">Lang erfaring</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <div className="text-4xl mb-2 text-blue-600">100+</div>
                  <div className="text-gray-600">utførte oppdrag</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <div className="text-4xl mb-2 text-blue-600">Lokal</div>
                  <div className="text-gray-600">i Austrheim</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <div className="text-4xl mb-2 text-blue-600">100%</div>
                  <div className="text-gray-600">autorisert</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
                alt="Elektriker i arbeid"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
                alt="Elbillader"
                className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1635335874521-7987db781153?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
                alt="Sikringsskap"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1666585607888-3f6fe0b323d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
                alt="Moderne belysning"
                className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Hvorfor velge oss?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Vi kombinerer erfaring, kvalitet og moderne løsninger for å gi deg best mulig service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
                Hva kundene sier
              </h2>
              <p className="text-xl text-gray-600">
                Vi er stolte av tilbakemeldingene fra våre fornøyde kunder
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  name={testimonial.name}
                  text={testimonial.text}
                  rating={testimonial.rating}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="prosjekter" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Våre prosjekter
            </h2>
            <p className="text-xl text-gray-600">
              Se eksempler på arbeid vi har utført
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl">{project.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section id="kontakt" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Kontakt oss
            </h2>
            <p className="text-xl text-gray-600">
              Vi er klare til å hjelpe deg med dine elektriske behov
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">Telefon</h3>
              <a href="tel:+4756162600" className="text-blue-600 text-lg hover:underline">
                +47 56 16 26 00
              </a>
              <p className="text-sm text-gray-600 mt-2">Man-Fre: 07:00-17:00</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">E-post</h3>
              <a href="mailto:post@austrheim-elektro.no" className="text-blue-600 text-lg hover:underline break-all">
                post@austrheim-elektro.no
              </a>
              <p className="text-sm text-gray-600 mt-2">Svar innen 24 timer</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">Adresse</h3>
              <p className="text-gray-700">Austrheim</p>
              <p className="text-gray-700">Vestland</p>
              <p className="text-sm text-gray-600 mt-2">Besøk etter avtale</p>
            </div>
          </div>

          <div className="bg-gray-200 h-96 rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31624.5!2d5.1!3d60.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNjDCsDQyJzAwLjAiTiA1wrAwNicwMC4wIkU!5e0!3m2!1sen!2sno!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Austrheim Elektro kart"
            />
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="mb-4">
                <span className="text-xl">Austrheim Elektro</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Din lokale elektriker for profesjonelle og trygge elektriske løsninger.
              </p>
            </div>

            <div>
              <h3 className="text-lg mb-4">Hurtiglenker</h3>
              <ul className="space-y-2">
                <li><button onClick={() => document.getElementById('tjenester')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">Tjenester</button></li>
                <li><button onClick={() => document.getElementById('om-oss')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">Om oss</button></li>
                <li><button onClick={() => document.getElementById('prosjekter')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">Prosjekter</button></li>
                <li><button onClick={() => document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">Kontakt</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg mb-4">Kontakt</h3>
              <ul className="space-y-2 text-gray-400">
                <li>+47 56 16 26 00</li>
                <li>post@austrheim-elektro.no</li>
                <li>Austrheim, Vestland</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg mb-4">Følg oss</h3>
              <div className="flex gap-4">
                <a href="#" className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 Austrheim Elektro AS. Alle rettigheter reservert.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Personvern</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Vilkår</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}