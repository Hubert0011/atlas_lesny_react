import { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeSection from './components/HomeSection';
import AtlasGallery from './components/AtlasGallery';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { floraData, faunaData } from './data/data';

const floraCategories = [
  { id: 'all', label: 'Wszystko' },
  { id: 'typy', label: 'Typy lasów' },
  { id: 'drzewa', label: 'Drzewa' },
  { id: 'krzewy', label: 'Krzewy' },
  { id: 'rosliny', label: 'Rośliny runa' },
  { id: 'grzyby', label: 'Grzyby' },
];

const faunaCategories = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'duze-ssaki', label: 'Duże ssaki' },
  { id: 'male-ssaki', label: 'Małe i średnie ssaki' },
  { id: 'ptaki', label: 'Ptaki' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState(() => localStorage.getItem('atlas-theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('atlas-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        {activeTab === 'home' && <HomeSection setActiveTab={setActiveTab} />}

        {activeTab === 'flora' && (
          <AtlasGallery
            title="Flora i Grzyby polskich lasów"
            subtitle="Użyj poniższych przycisków lub wyszukiwarki, aby przefiltrować atlas."
            categories={floraCategories}
            items={floraData}
          />
        )}

        {activeTab === 'fauna' && (
          <AtlasGallery
            title="Fauna polskich lasów"
            subtitle="Poznaj zwierzęta zamieszkujące nasze lasy. Wybierz kategorię lub wpisz nazwę poniżej."
            categories={faunaCategories}
            items={faunaData}
          />
        )}

        {activeTab === 'kontakt' && <ContactSection />}
      </main>

      <Footer />
    </>
  );
}