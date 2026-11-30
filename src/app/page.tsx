import TerminalHeader from '@/components/ui/TerminalHeader';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

const sections = [
  { id: 'hero', component: Hero },
  { id: 'about', component: About },
  { id: 'skills', component: Skills },
  { id: 'projects', component: Projects },
  { id: 'experience', component: Experience },
  { id: 'contact', component: Contact },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen pb-28">
      {/* Terminal Header */}
      <div className="px-4 pt-20 pb-8 sm:pt-8 max-w-6xl mx-auto w-full">
        <TerminalHeader />
      </div>

      {/* Sections */}
      {sections.map(({ id, component: Component }) => (
        <section key={id} id={id}>
          <Component />
        </section>
      ))}

      {/* Footer */}
      <Footer />
    </div>
  );
}