/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Architecture from './components/Architecture';
import Exhibitions from './components/Exhibitions';
import STEAMTeaser from './components/STEAMTeaser';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-avgm-paper">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Architecture />
        <Exhibitions />
        <STEAMTeaser />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
