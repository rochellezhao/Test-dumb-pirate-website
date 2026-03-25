/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ReactNode } from "react";
import { Anchor, Skull, Ship, Map, Compass, Sword, Waves } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a] z-10" />
          <img
            src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=2000"
            alt="Stormy Sea"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Skull className="w-20 h-20 mx-auto mb-6 text-yellow-500" />
            <h1 className="text-7xl md:text-9xl mb-4 text-yellow-500 drop-shadow-lg">
              The Pirate's Cove
            </h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-300 italic">
              "Ahoy, matey! Set sail for adventure and riches beyond yer wildest dreams. 
              Join the finest crew to ever roam the digital seas."
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-full transition-colors text-lg uppercase tracking-widest"
            >
              Join the Crew
            </motion.button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        >
          <Anchor className="w-8 h-8 text-gray-500" />
        </motion.div>
      </header>

      {/* Features Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FeatureCard 
            icon={<Ship className="w-10 h-10" />}
            title="Sturdy Vessels"
            description="Our ships are built with the finest oak and enchanted with the fastest winds."
          />
          <FeatureCard 
            icon={<Map className="w-10 h-10" />}
            title="Hidden Treasure"
            description="We've got maps to islands where the gold flows like rum at a victory feast."
          />
          <FeatureCard 
            icon={<Compass className="w-10 h-10" />}
            title="True North"
            description="Our compasses always point to adventure, never to a boring day at port."
          />
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 bg-yellow-900/10 border-y border-yellow-900/30">
        <div className="max-w-4xl mx-auto text-center px-4">
          <Waves className="w-12 h-12 mx-auto mb-8 text-yellow-600 opacity-50" />
          <h2 className="text-4xl md:text-6xl mb-8 italic text-gray-200">
            "The sea is a harsh mistress, but she rewards the bold with legends that never die."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-yellow-600" />
            <span className="text-yellow-600 font-pirate text-2xl uppercase tracking-widest">Captain Blackbeard</span>
            <div className="h-px w-12 bg-yellow-600" />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto bg-yellow-600/5 p-12 rounded-3xl border border-yellow-600/20">
          <Sword className="w-12 h-12 mx-auto mb-6 text-yellow-500" />
          <h2 className="text-5xl mb-6">Ready to Plunder?</h2>
          <p className="text-xl text-gray-400 mb-10">
            Don't let the tide leave ye behind. Sign yer name in blood (or just click the button) 
            and claim yer share of the bounty.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-lg transition-all">
              Sign Up Now
            </button>
            <button className="px-8 py-3 border border-yellow-600/50 hover:bg-yellow-600/10 text-yellow-500 font-bold rounded-lg transition-all">
              View the Map
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-900 text-center text-gray-600">
        <p className="font-pirate text-xl mb-2">© 1720 The Pirate's Cove. All rights reserved.</p>
        <p className="text-sm">No landlubbers allowed. Rum not included.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 bg-gray-900/50 rounded-2xl border border-gray-800 hover:border-yellow-600/30 transition-all"
    >
      <div className="text-yellow-600 mb-6">{icon}</div>
      <h3 className="text-3xl mb-4 text-gray-100">{title}</h3>
      <p className="text-gray-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
