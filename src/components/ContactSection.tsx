import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

// Contact Section Component
const ContactSection: React.FC = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  // const [fortuneMessage, setFortuneMessage] = useState("");
  const email = "divyamsharmaworks@gmail.com";

  // const fortunes = [
  //   "Your next email could change your life!",
  //   "Good things come to those who click!",
  //   "The universe is waiting for your message!",
  //   "Don't be shy, say hi! 😊",
  //   "A new adventure begins with a single email!"
  // ];

  const handleEmailClick = () => {
    setIsSending(true);
    setTimeout(() => {
      navigator.clipboard.writeText(`mailto:${email}`);
      setEmailCopied(true);
      // setFortuneMessage(fortunes[Math.floor(Math.random() * fortunes.length)]);
      // setTimeout(() => {
      //   setEmailCopied(false);
      //   setIsSending(false);
      //   setFortuneMessage("");
      // }, 3000);
      window.location.href = `mailto:${email}`;
    }, 1000);
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-extrabold text-white">Get in Touch</h2>
        <motion.p
          className="mt-4 text-lg text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          I'm always open to discussing new projects and opportunities.
        </motion.p>
        
        {/* "Magic Mail" Button Animation with Bounce Effect */}
        <motion.div
          className="mt-6 inline-flex items-center cursor-pointer px-6 py-3 text-lg font-medium text-indigo-400 bg-gray-800 rounded-lg shadow-md hover:bg-gray-700 transition-colors relative"
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEmailClick}
        >
          <motion.div
            animate={isSending ? { y: [-2, 2, -2, 2, 0], rotate: [0, -10, 10, -10, 0] } : {}}
            transition={{ duration: 0.5, repeat: isSending ? Infinity : 0 }}
          >
            <Mail className="w-5 h-5 mr-2" />
          </motion.div>
          {isSending ? "Sending... ✈️" : "Write a Letter"}
        </motion.div>
        
        {emailCopied && <p className="mt-2 text-lg text-green-400">Let's go! 🚀</p>}
        {/* {fortuneMessage && <p className="mt-3 text-sm text-yellow-400">{fortuneMessage}</p>} */}
      </div>
    </section>
  );
};

// Surprise Section Component
const SurpriseSection: React.FC = () => {
  const [showCard, setShowCard] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const handleCardClick = () => {
    setShowCard(!showCard);
    setShowOverlay(!showOverlay);
  };

  return (
    <section id="surprise" className="text-center relative">
      <div className="max-w-3xl mx-auto -mt-13 -mb-5 px-4 flex justify-center gap-2 flex-wrap">
        <h2 className="text-2xl font-extrabold shiny-text  mb-6">
          You've Come So Far, A Lil Surprise for You! <br /> Click the Easter Bunny!
        </h2>

        <motion.div
          className="inline-flex items-center cursor-pointer text-5xl"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCardClick}
        >
          <span className="hopping-rabbit">🐇</span>
        </motion.div>

        {showCard && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <motion.div
              className="bg-gray-800 p-6 rounded-2xl shadow-xl max-w-lg text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xl text-indigo-100">
                <span className="text-red-400">
                  "Ouch! That hurts! I've been waiting for you since eternity. Hi, I'm Divit, I see, they were not wrong, you do look quite cute 😳!"
                </span>
                <br />
                Well well! Ignore that rabbit until you ahem ahem nvm!<br />
                As you scrolled so much, you get a reward! A game I built for a hackathon in San Francisco and ranked in the TOP 1% out of 60k+ participants! 🚀💪
              </p>
              <p className="mt-4 text-lg text-gray-300">
                Check out the game and challenge yourself:
              </p>
              <a
                href="https://divyam-sharma.itch.io/bunny-adventures"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 text-2xl font-semibold hover:underline hover:font-bold mt-4 block"
              >
                Play the Game 🎮
              </a>
              <button
                onClick={handleCardClick}
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export { ContactSection, SurpriseSection };
