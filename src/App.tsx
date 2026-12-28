import { useEffect, useMemo, useState } from 'react';
import { BranchesSection } from './components/BranchesSection';
import { ContactToast } from './components/ContactToast';
import { FloatingContactDock } from './components/FloatingContactDock';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuickContactSection } from './components/QuickContactSection';
import { QuoteBagDrawer } from './components/QuoteBagDrawer';
import { SalesProgramsSection } from './components/SalesProgramsSection';
import { SalesShowroom } from './components/SalesShowroom';
import { ServiceRepairLab } from './components/ServiceRepairLab';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TradeInCalculator } from './components/TradeInCalculator';
import type { QuoteItem } from './types/quote';

export default function App() {
  const [bagItems, setBagItems] = useState<QuoteItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const bagIds = useMemo(() => new Set(bagItems.map((item) => item.id)), [bagItems]);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
  }, []);

  const handleToggleBagItem = (item: QuoteItem) => {
    setBagItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const handleRemoveBagItem = (id: string) => {
    setBagItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#050507] text-[#F5F5F7]">
      <Navbar bagCount={bagItems.length} onOpenBag={() => setBagOpen(true)} />

      <main>
        <HeroSection />
        <SalesShowroom bagIds={bagIds} onToggleBagItem={handleToggleBagItem} />
        <TradeInCalculator bagIds={bagIds} onToggleBagItem={handleToggleBagItem} />
        <SalesProgramsSection />
        <ServiceRepairLab bagIds={bagIds} onToggleBagItem={handleToggleBagItem} />
        <BranchesSection />
        <TestimonialsSection />
        <QuickContactSection />
      </main>

      <Footer />

      <FloatingContactDock
        bagCount={bagItems.length}
        onOpenBag={() => setBagOpen(true)}
      />

      <QuoteBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onRemoveItem={handleRemoveBagItem}
        onClearAll={() => setBagItems([])}
      />

      <ContactToast />
    </div>
  );
}
