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

  // =========================
  // NEW CATEGORIES
  // =========================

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

  const [category, setCategory] = useState<string>('Technology');

  const [topic, setTopic] = useState<string>('');

  const [suggestions, setSuggestions] = useState<string[]>([]);

  const [format, setFormat] = useState<string>('Infographic');

  const [aspectRatio, setAspectRatio] =
    useState<string>('1:1 (Square)');

  const [brandName, setBrandName] =
    useState<string>('');

  const [language, setLanguage] =
    useState<string>('English');

  const [result, setResult] =
    useState<GeneratedResult>(null);

  const [loading, setLoading] =
    useState<boolean>(false);

  const [errorMsg, setErrorMsg] =
    useState<string>('');

  const [copiedSection, setCopiedSection] =
    useState<string>('');

  const getRandomSuggestions = (cat: string) => {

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
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            category,
            topic,
            format,
            aspectRatio,
            brandName,
            language
          }),
        });

      const data = await response.json();

      if (response.ok && data.caption) {

        setResult(data);

      } else {

        setErrorMsg(
          "Oops! Backend issue. Please try again."
        );
      }

    } catch (error) {

      setErrorMsg(
        "Error connecting to the server. Please check your internet or API key."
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

    <div className="min-h-screen bg-gray-50 py-10 px-5 font-sans text-gray-800">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            Creato AI
          </h1>

          <p className="text-gray-500">
            Your Ultimate Social Media Content Generator
          </p>

        </div>

        <div className="space-y-6">

          {/* CATEGORY */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Select Category 📌
            </label>

            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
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
              placeholder="E.g., How to use AI in daily life..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={topic}
              onChange={(e) =>
                setTopic(e.target.value)
              }
            />

            <div className="mt-3 flex flex-wrap gap-2 items-center">

              <span className="text-xs font-semibold text-gray-500 py-1">
                Suggestions:
              </span>

              {suggestions.map((sug, idx) => (

                <button
                  key={idx}
                  onClick={() => setTopic(sug)}
                  className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-100 transition font-medium border border-blue-100"
                >
                  {sug}
                </button>

              ))}

              <button
                onClick={() =>
                  setSuggestions(
                    getRandomSuggestions(category)
                  )
                }
                className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-gray-200 transition font-medium"
                title="Shuffle Suggestions"
              >
                🔀 Shuffle
              </button>

            </div>

          </div>

          {/* FORMAT + RATIO */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>

              <label className="block text-sm font-semibold mb-2">
                Content Format 🎨
              </label>

              <div className="flex bg-gray-100 rounded-lg p-1">

                {['Infographic', 'Poster'].map((fmt) => (

                  <button
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    className={`flex-1 py-2 text-sm rounded-md transition duration-200 ${
                      format === fmt
                        ? 'bg-white shadow font-bold text-blue-600'
                        : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {fmt}
                  </button>

                ))}

              </div>

            </div>

            <div>

              <label className="block text-sm font-semibold mb-2">
                Aspect Ratio 📐
              </label>

              <select
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 transition"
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

          {/* BRAND + LANGUAGE */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>

              <label className="block text-sm font-semibold mb-2">
                Brand Name 🏷️
              </label>

              <input
                type="text"
                placeholder="Enter your brand name"
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={brandName}
                onChange={(e) =>
                  setBrandName(e.target.value)
                }
              />

            </div>

            <div>

              <label className="block text-sm font-semibold mb-2">
                Language 🌐
              </label>

              <div className="flex bg-gray-100 rounded-lg p-1">

                {['English', 'Sinhala'].map((lang) => (

                  <button
                    key={lang}
                    onClick={() =>
                      setLanguage(lang)
                    }
                    className={`flex-1 py-2 text-sm rounded-md transition duration-200 ${
                      language === lang
                        ? 'bg-white shadow font-bold text-blue-600'
                        : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {lang}
                  </button>

                ))}

              </div>

            </div>

          </div>

          {/* BUTTON */}

          <button
            onClick={generateContent}
            disabled={loading || !topic}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl font-bold text-lg hover:opacity-90 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg shadow-blue-200"
          >

            {loading
              ? '✨ Generating Magical Content...'
              : '🚀 Generate Content'}

          </button>

          {/* ERROR */}

          {errorMsg && (

            <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-center font-medium">

              ⚠️ {errorMsg}

            </div>

          )}

          {/* OUTPUT */}

          {result && (

            <div className="mt-10 space-y-6 border-t pt-8">

              <h3 className="text-2xl font-bold text-center mb-6">
                🎉 Your Viral Content is Ready!
              </h3>

              {/* IMAGE PROMPT */}

              {result.imagePrompt && (

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">

                  <div className="flex justify-between items-center mb-3">

                    <h4 className="font-bold text-blue-800">
                      🖼️ Image Generation Prompt
                    </h4>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.imagePrompt!,
                          'imagePrompt'
                        )
                      }
                      className={`px-3 py-1 rounded-md text-sm font-semibold transition ${
                        copiedSection === 'imagePrompt'
                          ? 'bg-green-500 text-white'
                          : 'bg-blue-200 text-blue-800 hover:bg-blue-300'
                      }`}
                    >

                      {copiedSection === 'imagePrompt'
                        ? '✅ Copied!'
                        : '📋 Copy'}

                    </button>

                  </div>

                  <p className="text-gray-700">
                    {result.imagePrompt}
                  </p>

                </div>

              )}

              {/* CAPTION */}

              {result.caption && (

                <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">

                  <div className="flex justify-between items-center mb-3">

                    <h4 className="font-bold text-purple-800">
                      📝 Caption & Hook
                    </h4>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.caption!,
                          'caption'
                        )
                      }
                      className={`px-3 py-1 rounded-md text-sm font-semibold transition ${
                        copiedSection === 'caption'
                          ? 'bg-green-500 text-white'
                          : 'bg-purple-200 text-purple-800 hover:bg-purple-300'
                      }`}
                    >

                      {copiedSection === 'caption'
                        ? '✅ Copied!'
                        : '📋 Copy'}

                    </button>

                  </div>

                  <p className="text-gray-700 whitespace-pre-wrap">
                    {result.caption}
                  </p>

                </div>

              )}

              {/* HASHTAGS */}

              {result.hashtags && (

                <div className="bg-gray-100 border border-gray-300 rounded-xl p-5">

                  <div className="flex justify-between items-center mb-3">

                    <h4 className="font-bold text-gray-800">
                      🏷️ Hashtags
                    </h4>

                    <button
                      onClick={() =>
                        handleCopy(
                          result.hashtags!,
                          'hashtags'
                        )
                      }
                      className={`px-3 py-1 rounded-md text-sm font-semibold transition ${
                        copiedSection === 'hashtags'
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-300 text-gray-800 hover:bg-gray-400'
                      }`}
                    >

                      {copiedSection === 'hashtags'
                        ? '✅ Copied!'
                        : '📋 Copy'}

                    </button>

                  </div>

                  <p className="text-blue-600 font-medium">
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