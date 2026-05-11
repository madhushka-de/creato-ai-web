"use client";

import { useState, useEffect } from 'react';

import { motion } from 'framer-motion';

import {
  Sparkles,
  Rocket,
  Copy,
} from 'lucide-react';

const categoriesData: Record<string, string[]> = {

  "Technology": [
    "New AI Tools",
    "Smartphone Hacks",
    "Future of Web3",
    "Coding Tips",
    "Tech Gadgets 2026",
    "Cybersecurity Basics",
    "Cloud Computing Trends",
    "Software Engineering"
  ],

  "Business": [
    "Startup Mistakes",
    "Leadership Skills",
    "Passive Income",
    "Entrepreneurship",
    "Sales Strategies",
    "Business Growth",
    "Team Building",
    "Market Trends"
  ],

  "Digital Marketing": [
    "SEO Hacks",
    "Instagram Growth",
    "Viral Hooks",
    "Email Marketing",
    "Content Strategy",
    "TikTok Trends",
    "Facebook Ads",
    "Copywriting Tips"
  ],

  "Motivation": [
    "Morning Routine",
    "Overcoming Failure",
    "Discipline",
    "Success Quotes",
    "Productivity Hacks",
    "Goal Setting",
    "Mindset Shift",
    "Stay Focused"
  ],

  "Psychology": [
    "Body Language",
    "Habit Building",
    "Human Behavior",
    "Mindset Shift",
    "Emotional Intelligence",
    "Overcoming Anxiety",
    "Dark Psychology",
    "Cognitive Biases"
  ],

  "ICT": [
    "Cloud Computing",
    "Cyber Security",
    "Networking Basics",
    "Tech Careers",
    "Database Management",
    "IoT Explained",
    "Server Setup",
    "IT Certifications"
  ],

  "Health & Fitness": [
    "Home Workouts",
    "Healthy Diet Hacks",
    "Mental Health",
    "Weight Loss Tips",
    "Muscle Building",
    "Yoga Basics",
    "Sleep Optimization",
    "Nutrition Myths"
  ],

  "Personal Finance": [
    "Crypto Updates",
    "Money Saving Tips",
    "Investing 101",
    "Stock Market",
    "Budgeting Hacks",
    "Financial Freedom",
    "Credit Score",
    "Real Estate"
  ],

  "Travel & Lifestyle": [
    "Hidden Gems",
    "Travel Hacks",
    "Minimalism",
    "Digital Nomad Life",
    "Solo Travel",
    "Packing Tips",
    "Budget Travel",
    "Photography Tips"
  ],

  "Sports": [
    "Football Highlights",
    "Cricket Match Update",
    "UFC Knockout",
    "NBA Finals",
    "Athlete Motivation",
    "Fitness Champion",
    "Sports Car Promo",
    "Extreme Training"
  ],

  "Military": [
    "F-22 Raptor",
    "Modern Warfare",
    "Special Forces",
    "Military Technology",
    "Tank Battle",
    "Airstrike Mission",
    "Naval Operations",
    "Combat Drone"
  ],

  "News": [
    "Breaking War Update",
    "Global Crisis",
    "Political Conflict",
    "Military Technology",
    "World Headlines",
    "Emergency Situation",
    "Economic Collapse",
    "International Tension"
  ],

  "Foods": [
    "Luxury Burger Ad",
    "Street Food Photography",
    "Healthy Meal Promotion",
    "Restaurant Launch",
    "Coffee Advertisement",
    "Dessert Campaign",
    "Fast Food Combo",
    "Premium Drink Visual"
  ],

  "Advertisements": [
    "Luxury Car Campaign",
    "Fashion Brand Promotion",
    "Tech Product Launch",
    "Fitness Brand Ad",
    "Premium Watch Commercial",
    "Perfume Advertisement",
    "Modern Billboard Design",
    "Social Media Ad Campaign"
  ]
};

type GeneratedResult = {
  imagePrompt?: string;
  caption?: string;
  hashtags?: string;
} | null;

export default function Home() {

  const [category, setCategory] =
    useState<string>('Technology');

  const [topic, setTopic] =
    useState<string>('');

  const [suggestions, setSuggestions] =
    useState<string[]>([]);

  const [format, setFormat] =
    useState<string>('Infographic');

  const [aspectRatio, setAspectRatio] =
    useState<string>('1:1 (Square)');

  const [brandName, setBrandName] =
    useState<string>('');

  const [language, setLanguage] =
    useState<string>('English');

  const [stylePreset, setStylePreset] =
    useState<string>('Cinematic');

  const [qualityLevel, setQualityLevel] =
    useState<string>('Ultra');

  const [platformPreset, setPlatformPreset] =
    useState<string>('Instagram');

  const [result, setResult] =
    useState<GeneratedResult>(null);

  const [loading, setLoading] =
    useState<boolean>(false);

  const [errorMsg, setErrorMsg] =
    useState<string>('');

  const [copiedSection, setCopiedSection] =
    useState<string>('');

  const getRandomSuggestions = (
    cat: string
  ) => {

    const allSuggestions =
      categoriesData[cat] || [];

    const shuffled =
      [...allSuggestions]
        .sort(() => 0.5 - Math.random());

    return shuffled.slice(0, 4);
  };

  useEffect(() => {

    setSuggestions(
      getRandomSuggestions(category)
    );

    setTopic('');

  }, [category]);

  const generateContent = async () => {

    setLoading(true);

    setResult(null);

    setErrorMsg('');

    try {

      const response =
        await fetch('/api/generate', {

          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            category,
            topic,
            format,
            aspectRatio,
            brandName,
            language,
            stylePreset,
            qualityLevel,
            platformPreset,
          }),
        });

      const data =
        await response.json();

      if (
        response.ok &&
        data.caption
      ) {

        setResult(data);

      } else {

        setErrorMsg(
          "Backend issue. Try again."
        );
      }

    } catch {

      setErrorMsg(
        "Connection error."
      );
    }

    setLoading(false);
  };

  const handleCopy = (
    text: string,
    section: string
  ) => {

    navigator.clipboard.writeText(text);

    setCopiedSection(section);

    setTimeout(() => {
      setCopiedSection('');
    }, 2000);
  };

  return (

    <div className="min-h-screen bg-[#0B0F19] text-white overflow-hidden relative">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px]" />

      <div className="relative z-10 py-10 px-5">

        <motion.div

          initial={{ opacity: 0, y: 30 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.6 }}

          className="
          max-w-6xl
          mx-auto
          backdrop-blur-xl
          bg-white/5
          border border-white/10
          rounded-[32px]
          shadow-2xl
          p-8
          "
        >

          {/* HEADER */}

          <div className="text-center mb-10">

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center mb-4"
            >

              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/30">

                <Sparkles size={40} />

              </div>

            </motion.div>

            <h1 className="text-5xl font-black bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent mb-3">

              Creato AI

            </h1>

            <p className="text-gray-400 text-lg">

              Cinematic AI Content Generator

            </p>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* LEFT PANEL */}

            <div className="space-y-5">

              {/* CATEGORY */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  Category 📌
                </label>

                <select
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl text-white outline-none"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                >

                  {Object.keys(categoriesData).map((cat) => (

                    <option
                      key={cat}
                      value={cat}
                      className="bg-[#111827]"
                    >
                      {cat}
                    </option>

                  ))}

                </select>

              </div>

              {/* TOPIC */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  Topic 🎯
                </label>

                <input
                  type="text"
                  placeholder="Enter topic..."
                  className="
                  w-full
                  p-4
                  bg-white/5
                  border border-white/10
                  rounded-2xl
                  backdrop-blur-xl
                  text-white
                  placeholder:text-gray-500
                  outline-none
                  "
                  value={topic}
                  onChange={(e) =>
                    setTopic(e.target.value)
                  }
                />

                <div className="flex flex-wrap gap-2 mt-3">

                  {suggestions.map((sug, idx) => (

                    <button
                      key={idx}
                      onClick={() =>
                        setTopic(sug)
                      }
                      className="
                      px-3
                      py-2
                      rounded-xl
                      bg-cyan-500/10
                      border border-cyan-500/20
                      text-cyan-300
                      text-xs
                      "
                    >
                      {sug}
                    </button>

                  ))}

                </div>

              </div>

              {/* FORMAT */}

              <div className="grid grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm font-semibold mb-2">
                    Format 🎨
                  </label>

                  <select
                    className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white"
                    value={format}
                    onChange={(e) =>
                      setFormat(e.target.value)
                    }
                  >

                    <option className="bg-[#111827]">
                      Infographic
                    </option>

                    <option className="bg-[#111827]">
                      Poster
                    </option>

                  </select>

                </div>

                <div>

                  <label className="block text-sm font-semibold mb-2">
                    Ratio 📐
                  </label>

                  <select
                    className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white"
                    value={aspectRatio}
                    onChange={(e) =>
                      setAspectRatio(e.target.value)
                    }
                  >

                    <option className="bg-[#111827]">
                      1:1 (Square)
                    </option>

                    <option className="bg-[#111827]">
                      4:5 (Portrait)
                    </option>

                    <option className="bg-[#111827]">
                      9:16 (Story/Reels)
                    </option>

                    <option className="bg-[#111827]">
                      16:9 (Landscape)
                    </option>

                  </select>

                </div>

              </div>

              {/* BRAND */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  Brand Name 🏷️
                </label>

                <input
                  type="text"
                  placeholder="Brand..."
                  className="
                  w-full
                  p-4
                  bg-white/5
                  border border-white/10
                  rounded-2xl
                  text-white
                  placeholder:text-gray-500
                  outline-none
                  "
                  value={brandName}
                  onChange={(e) =>
                    setBrandName(e.target.value)
                  }
                />

              </div>

              {/* LANGUAGE */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  Language 🌐
                </label>

                <select
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white"
                  value={language}
                  onChange={(e) =>
                    setLanguage(e.target.value)
                  }
                >

                  <option className="bg-[#111827]">
                    English
                  </option>

                  <option className="bg-[#111827]">
                    Sinhala
                  </option>

                </select>

              </div>

              {/* STYLE */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  Style 🎬
                </label>

                <select
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white"
                  value={stylePreset}
                  onChange={(e) =>
                    setStylePreset(e.target.value)
                  }
                >

                  <option className="bg-[#111827]">
                    Cinematic
                  </option>

                  <option className="bg-[#111827]">
                    Luxury
                  </option>

                  <option className="bg-[#111827]">
                    Cyberpunk
                  </option>

                  <option className="bg-[#111827]">
                    Minimal
                  </option>

                  <option className="bg-[#111827]">
                    Warzone
                  </option>

                  <option className="bg-[#111827]">
                    Sports
                  </option>

                  <option className="bg-[#111827]">
                    Dark
                  </option>

                </select>

              </div>

              {/* QUALITY */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  Quality 💎
                </label>

                <select
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white"
                  value={qualityLevel}
                  onChange={(e) =>
                    setQualityLevel(e.target.value)
                  }
                >

                  <option className="bg-[#111827]">
                    Standard
                  </option>

                  <option className="bg-[#111827]">
                    Premium
                  </option>

                  <option className="bg-[#111827]">
                    Ultra
                  </option>

                  <option className="bg-[#111827]">
                    Insane Cinematic
                  </option>

                </select>

              </div>

              {/* PLATFORM */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  Platform 🚀
                </label>

                <select
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white"
                  value={platformPreset}
                  onChange={(e) =>
                    setPlatformPreset(e.target.value)
                  }
                >

                  <option className="bg-[#111827]">
                    Instagram
                  </option>

                  <option className="bg-[#111827]">
                    Facebook
                  </option>

                  <option className="bg-[#111827]">
                    TikTok
                  </option>

                  <option className="bg-[#111827]">
                    LinkedIn
                  </option>

                  <option className="bg-[#111827]">
                    Pinterest
                  </option>

                </select>

              </div>

              {/* BUTTON */}

              <motion.button

                whileHover={{
                  scale: 1.02
                }}

                whileTap={{
                  scale: 0.98
                }}

                onClick={generateContent}

                disabled={loading || !topic}

                className="
                w-full
                bg-gradient-to-r
                from-purple-500
                via-cyan-500
                to-blue-500
                text-white
                p-5
                rounded-2xl
                font-bold
                text-lg
                shadow-2xl
                shadow-cyan-500/20
                transition-all
                "
              >

                <div className="flex items-center justify-center gap-3">

                  <Rocket />

                  {loading
                    ? 'Generating Cinematic Content...'
                    : 'Generate Viral Content'}

                </div>

              </motion.button>

              {/* ERROR */}

              {errorMsg && (

                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-300">

                  {errorMsg}

                </div>

              )}

            </div>

            {/* RIGHT PANEL */}

            <div className="space-y-5">

              {/* IMAGE PROMPT */}

              {result?.imagePrompt && (

                <div className="
                bg-white/5
                border border-white/10
                backdrop-blur-xl
                rounded-3xl
                p-6
                shadow-xl
                ">

                  <div className="flex justify-between items-center mb-4">

                    <h3 className="text-xl font-bold text-cyan-300">

                      🖼️ Image Prompt

                    </h3>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.imagePrompt!,
                          'imagePrompt'
                        )
                      }
                      className="
                      px-4
                      py-2
                      rounded-xl
                      bg-cyan-500/20
                      hover:bg-cyan-500/30
                      border border-cyan-400/20
                      transition-all
                      "
                    >

                      <Copy size={18} />

                    </button>

                  </div>

                  <p className="text-gray-300 whitespace-pre-wrap leading-8">

                    {result.imagePrompt}

                  </p>

                </div>

              )}

              {/* CAPTION */}

              {result?.caption && (

                <div className="
                bg-white/5
                border border-white/10
                backdrop-blur-xl
                rounded-3xl
                p-6
                shadow-xl
                ">

                  <div className="flex justify-between items-center mb-4">

                    <h3 className="text-xl font-bold text-purple-300">

                      📝 Caption

                    </h3>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.caption!,
                          'caption'
                        )
                      }
                      className="
                      px-4
                      py-2
                      rounded-xl
                      bg-purple-500/20
                      hover:bg-purple-500/30
                      border border-purple-400/20
                      transition-all
                      "
                    >

                      <Copy size={18} />

                    </button>

                  </div>

                  <p className="text-gray-300 whitespace-pre-wrap leading-8">

                    {result.caption}

                  </p>

                </div>

              )}

              {/* HASHTAGS */}

              {result?.hashtags && (

                <div className="
                bg-white/5
                border border-white/10
                backdrop-blur-xl
                rounded-3xl
                p-6
                shadow-xl
                ">

                  <div className="flex justify-between items-center mb-4">

                    <h3 className="text-xl font-bold text-pink-300">

                      🏷️ Hashtags

                    </h3>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.hashtags!,
                          'hashtags'
                        )
                      }
                      className="
                      px-4
                      py-2
                      rounded-xl
                      bg-pink-500/20
                      hover:bg-pink-500/30
                      border border-pink-400/20
                      transition-all
                      "
                    >

                      <Copy size={18} />

                    </button>

                  </div>

                  <p className="text-pink-300 leading-8">

                    {result.hashtags}

                  </p>

                </div>

              )}

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}