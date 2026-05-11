"use client";

import { useState, useEffect } from 'react';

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

  // PHASE 2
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
          "Oops! Backend issue. Please try again."
        );
      }

    } catch {

      setErrorMsg(
        "Error connecting to the server."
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

    <div className="min-h-screen bg-gray-50 py-10 px-5">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            Creato AI
          </h1>

          <p className="text-gray-500">
            Cinematic AI Content Generator
          </p>

        </div>

        <div className="space-y-6">

          {/* CATEGORY */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Category 📌
            </label>

            <select
              className="w-full p-3 border rounded-lg"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >

              {Object.keys(categoriesData).map((cat) => (

                <option
                  key={cat}
                  value={cat}
                >
                  {cat}
                </option>

              ))}

            </select>

          </div>

          {/* TOPIC */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Main Topic 🎯
            </label>

            <input
              type="text"
              placeholder="Enter topic..."
              className="w-full p-3 border rounded-lg"
              value={topic}
              onChange={(e) =>
                setTopic(e.target.value)
              }
            />

            <div className="mt-3 flex flex-wrap gap-2">

              {suggestions.map((sug, idx) => (

                <button
                  key={idx}
                  onClick={() =>
                    setTopic(sug)
                  }
                  className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full"
                >
                  {sug}
                </button>

              ))}

            </div>

          </div>

          {/* FORMAT */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>

              <label className="block text-sm font-semibold mb-2">
                Format 🎨
              </label>

              <select
                className="w-full p-3 border rounded-lg"
                value={format}
                onChange={(e) =>
                  setFormat(e.target.value)
                }
              >

                <option>
                  Infographic
                </option>

                <option>
                  Poster
                </option>

              </select>

            </div>

            <div>

              <label className="block text-sm font-semibold mb-2">
                Aspect Ratio 📐
              </label>

              <select
                className="w-full p-3 border rounded-lg"
                value={aspectRatio}
                onChange={(e) =>
                  setAspectRatio(e.target.value)
                }
              >

                <option>
                  1:1 (Square)
                </option>

                <option>
                  4:5 (Portrait)
                </option>

                <option>
                  9:16 (Story/Reels)
                </option>

                <option>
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
              placeholder="Brand name..."
              className="w-full p-3 border rounded-lg"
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
              className="w-full p-3 border rounded-lg"
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value)
              }
            >

              <option>
                English
              </option>

              <option>
                Sinhala
              </option>

            </select>

          </div>

          {/* STYLE PRESET */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Style Preset 🎬
            </label>

            <select
              className="w-full p-3 border rounded-lg"
              value={stylePreset}
              onChange={(e) =>
                setStylePreset(e.target.value)
              }
            >

              <option>Cinematic</option>
              <option>Luxury</option>
              <option>Cyberpunk</option>
              <option>Minimal</option>
              <option>Warzone</option>
              <option>Sports</option>
              <option>Dark</option>

            </select>

          </div>

          {/* QUALITY */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Quality Level 💎
            </label>

            <select
              className="w-full p-3 border rounded-lg"
              value={qualityLevel}
              onChange={(e) =>
                setQualityLevel(e.target.value)
              }
            >

              <option>Standard</option>
              <option>Premium</option>
              <option>Ultra</option>
              <option>Insane Cinematic</option>

            </select>

          </div>

          {/* PLATFORM */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Platform 🚀
            </label>

            <select
              className="w-full p-3 border rounded-lg"
              value={platformPreset}
              onChange={(e) =>
                setPlatformPreset(e.target.value)
              }
            >

              <option>Instagram</option>
              <option>Facebook</option>
              <option>TikTok</option>
              <option>LinkedIn</option>
              <option>Pinterest</option>

            </select>

          </div>

          {/* BUTTON */}

          <button
            onClick={generateContent}
            disabled={loading || !topic}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl font-bold"
          >

            {loading
              ? '✨ Generating...'
              : '🚀 Generate Content'}

          </button>

          {/* ERROR */}

          {errorMsg && (

            <div className="p-4 bg-red-50 text-red-600 rounded-xl">

              {errorMsg}

            </div>

          )}

          {/* RESULT */}

          {result && (

            <div className="space-y-6 mt-10">

              {/* IMAGE PROMPT */}

              {result.imagePrompt && (

                <div className="bg-blue-50 p-5 rounded-xl">

                  <div className="flex justify-between items-center mb-3">

                    <h4 className="font-bold">
                      🖼️ Image Prompt
                    </h4>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.imagePrompt!,
                          'imagePrompt'
                        )
                      }
                    >

                      {copiedSection === 'imagePrompt'
                        ? '✅'
                        : '📋'}

                    </button>

                  </div>

                  <p className="whitespace-pre-wrap">
                    {result.imagePrompt}
                  </p>

                </div>

              )}

              {/* CAPTION */}

              {result.caption && (

                <div className="bg-purple-50 p-5 rounded-xl">

                  <div className="flex justify-between items-center mb-3">

                    <h4 className="font-bold">
                      📝 Caption
                    </h4>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.caption!,
                          'caption'
                        )
                      }
                    >

                      {copiedSection === 'caption'
                        ? '✅'
                        : '📋'}

                    </button>

                  </div>

                  <p className="whitespace-pre-wrap">
                    {result.caption}
                  </p>

                </div>

              )}

              {/* HASHTAGS */}

              {result.hashtags && (

                <div className="bg-gray-100 p-5 rounded-xl">

                  <div className="flex justify-between items-center mb-3">

                    <h4 className="font-bold">
                      🏷️ Hashtags
                    </h4>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.hashtags!,
                          'hashtags'
                        )
                      }
                    >

                      {copiedSection === 'hashtags'
                        ? '✅'
                        : '📋'}

                    </button>

                  </div>

                  <p>
                    {result.hashtags}
                  </p>

                </div>

              )}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}