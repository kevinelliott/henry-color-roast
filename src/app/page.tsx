'use client';

import { useState, useEffect } from 'react';

// Color roast database - organized by color characteristics
const roasts = {
  // Reds
  pureRed: [
    "Pure red? How original. Let me guess, it's for a sale banner?",
    "Going with #FF0000? The CSS equivalent of screaming in someone's face.",
    "Ah yes, the 'URGENT: READ THIS EMAIL' of colors.",
  ],
  darkRed: [
    "Dark red? Someone's designing for a steakhouse menu.",
    "Maroon vibes. Very 'my dad's law firm website from 2003'.",
    "This color screams 'I wanted blood red but chickened out'.",
  ],
  lightRed: [
    "Salmon? Pink? Make up your mind, coward.",
    "Ah, the 'I'm not like other reds, I'm a quirky red' color.",
    "Coral is just millennial pink's desperate cousin.",
  ],
  
  // Oranges
  orange: [
    "Orange? Found the Nickelodeon alumni.",
    "This is either Halloween or a construction warning. There's no in-between.",
    "Ah yes, the 'I wanted to be bold but red was taken' color.",
  ],
  
  // Yellows
  brightYellow: [
    "Pure yellow? Enjoy making everyone's eyes bleed.",
    "This color has the same energy as someone typing in ALL CAPS.",
    "Congrats, you've chosen the color of 'CAUTION: WET FLOOR' signs.",
  ],
  goldYellow: [
    "Gold? Either you're designing for a casino or a rapper's logo.",
    "Ah, the 'I want to look expensive but my budget says otherwise' color.",
    "Very 'Egyptian pharaoh meets LinkedIn influencer'.",
  ],
  
  // Greens
  brightGreen: [
    "Lime green? What is this, 2004 Monster Energy drink merch?",
    "This color just asked if you've heard of crypto.",
    "The official color of 'my first website with WYSIWYG editor'.",
  ],
  forestGreen: [
    "Forest green. Very 'I shop at REI and won't shut up about it'.",
    "Ah, the 'I'm outdoorsy but also have a podcast' aesthetic.",
    "This color has definitely made a spreadsheet about hiking trails.",
  ],
  mintGreen: [
    "Mint green? We get it, you have a bullet journal.",
    "The official color of 'live, laugh, love' home decor.",
    "Very 'I describe my apartment as having good vibes'.",
  ],
  
  // Blues
  navyBlue: [
    "Navy blue. The 'I'm a serious business person' of colors.",
    "Ah yes, the PowerPoint template default. Revolutionary.",
    "This color has a LinkedIn premium subscription.",
  ],
  brightBlue: [
    "Electric blue? Every 90s movie poster is asking for its color back.",
    "This is the color of 'trust us' buttons that shouldn't be trusted.",
    "Facebook called, they want their brand identity crisis back.",
  ],
  skyBlue: [
    "Sky blue. Very 'I use 'synergy' in meetings unironically'.",
    "The official color of 'our app is calming' (it's not).",
    "Ah, the Twitter-before-Elon aesthetic.",
  ],
  
  // Purples
  purple: [
    "Purple? Found the Twitch streamer.",
    "Ah yes, the 'I'm creative' color. So creative.",
    "This color thinks it's royalty but it's more 'Yahoo! circa 2008'.",
  ],
  lavender: [
    "Lavender. The 'I shop at Anthropologie' of colors.",
    "Very 'my personality is my zodiac sign' energy.",
    "This color has definitely written poetry about the moon.",
  ],
  magenta: [
    "MAGENTA?! What year is it, 1995? Are we designing for GeoCities?",
    "This color just asked to speak to the manager.",
    "Ah, the 'I couldn't choose between pink and purple' commitment issues.",
  ],
  
  // Pinks
  hotPink: [
    "Hot pink. The color equivalent of screaming 'LOOK AT ME!'",
    "This color has main character syndrome.",
    "Very 'I peaked in 2007 and refuse to move on'.",
  ],
  softPink: [
    "Soft pink? Let me guess, it's for a wellness brand.",
    "The official color of 'female-founded startup pitch deck'.",
    "Millennial pink. So 2016. Very groundbreaking.",
  ],
  
  // Browns & Tans
  brown: [
    "Brown? Bold choice. Very 'I've given up on joy'.",
    "Ah, the UPS truck special. 'What can brown do for you?'",
    "This color is the human equivalent of plain toast.",
  ],
  beige: [
    "Beige. The 'I have no opinions' of colors.",
    "This is the color of hotel rooms and giving up.",
    "Very 'corporate office that hasn't been updated since 1997'.",
  ],
  
  // Grays
  gray: [
    "Gray? The 'I'm being neutral' color that's actually just boring.",
    "Ah yes, the 'sophisticated minimalism' that's actually just sad.",
    "This color peaked when Apple used it for their space gray.",
  ],
  darkGray: [
    "Dark gray? Very 'I wanted black but my boss said it's too edgy'.",
    "The official color of 'we're a tech startup, trust us'.",
    "50 shades of 'I couldn't commit to an actual color'.",
  ],
  
  // Black & White
  black: [
    "Black. How very mysterious. Let me guess, you also like coffee?",
    "The 'I'm a serious designer' color. Very original.",
    "Ah, the 'I watched one Steve Jobs keynote' aesthetic.",
  ],
  white: [
    "White? That's not a color, that's avoiding a decision.",
    "The official 'color' of 'I'll add color later' (you won't).",
    "Minimalism is not a personality, bestie.",
  ],
  
  // Special Colors
  cyan: [
    "Cyan? What is this, a printer test page?",
    "Ah, the 'vaporwave aesthetic but make it corporate' color.",
    "This color thinks it's unique but it's just teal's try-hard cousin.",
  ],
  teal: [
    "Teal. The official color of Canva templates worldwide.",
    "Very 'I watched one design tutorial on YouTube'.",
    "This color definitely has 'graphic designer' in their Twitter bio.",
  ],
  neon: [
    "A neon color? Found the cyberpunk 2077 fan.",
    "This color just asked if you've tried pair programming at 2 AM.",
    "Very 'I code to lo-fi hip hop beats' energy.",
  ],
  
  // Generic fallbacks
  generic: [
    "Interesting choice... I'm sure there's a reason for this.",
    "A color only a mother could love.",
    "Somewhere, a designer just felt a disturbance in the force.",
    "This color has 'it's not a phase, mom' energy.",
    "Very 'I picked this from the color picker with my eyes closed'.",
    "Ah yes, a color. Technically.",
  ],
};

// Verdicts based on color characteristics
const verdicts = {
  neon: "You either design for nightclubs or have never seen natural sunlight. Either way, we're worried.",
  gray: "You're either a minimalist or just gave up halfway through the color wheel. We'll never know.",
  warm: "You chose a warm color. Very cozy. Very 'I want everyone to feel comfortable while being mildly annoyed'.",
  cool: "A cool color. How... cool. You're clearly the person who replies 'k' to long texts.",
  neutral: "Neutral colors: for when you want to say 'I exist' but not too loudly.",
  vibrant: "Bold choice! This color has 'peaked in high school' energy but we respect the confidence.",
  pastel: "Pastels: because you want to seem soft but we all know you have opinions about oat milk.",
  dark: "Dark colors: brooding, mysterious, and definitely has strong opinions about fonts.",
  default: "Well, it's definitely a color. Can't argue with that. (But I want to.)",
};

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : null;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function getColorCategory(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return 'generic';
  
  const { r, g, b } = rgb;
  const { h, s, l } = rgbToHsl(r, g, b);
  
  // Check for grayscale first
  if (s < 10) {
    if (l < 10) return 'black';
    if (l > 95) return 'white';
    if (l < 40) return 'darkGray';
    return 'gray';
  }
  
  // Check for neon (high saturation + specific luminance)
  if (s > 90 && l > 45 && l < 65) return 'neon';
  
  // Browns (low saturation oranges/reds)
  if (h >= 20 && h <= 45 && s < 50 && l < 50) return 'brown';
  if (h >= 30 && h <= 60 && s < 30 && l > 60) return 'beige';
  
  // Reds (0-15 and 345-360)
  if ((h >= 345 || h <= 15)) {
    if (s > 80 && l > 40 && l < 60) return 'pureRed';
    if (l < 40) return 'darkRed';
    if (l > 60) return 'lightRed';
    return 'pureRed';
  }
  
  // Oranges (15-45)
  if (h > 15 && h <= 45) return 'orange';
  
  // Yellows (45-70)
  if (h > 45 && h <= 70) {
    if (s > 70) return 'brightYellow';
    return 'goldYellow';
  }
  
  // Greens (70-165)
  if (h > 70 && h <= 165) {
    if (h < 100 && s > 60) return 'brightGreen';
    if (l < 40) return 'forestGreen';
    if (l > 70 || s < 50) return 'mintGreen';
    return 'forestGreen';
  }
  
  // Cyans (165-195)
  if (h > 165 && h <= 195) {
    if (s > 50) return 'cyan';
    return 'teal';
  }
  
  // Blues (195-255)
  if (h > 195 && h <= 255) {
    if (l < 35) return 'navyBlue';
    if (s > 70 && l > 40) return 'brightBlue';
    return 'skyBlue';
  }
  
  // Purples (255-300)
  if (h > 255 && h <= 300) {
    if (l > 70 || s < 40) return 'lavender';
    if (s > 80) return 'magenta';
    return 'purple';
  }
  
  // Pinks (300-345)
  if (h > 300 && h < 345) {
    if (s > 70 && l > 40) return 'hotPink';
    return 'softPink';
  }
  
  return 'generic';
}

function getVerdict(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return verdicts.default;
  
  const { h, s, l } = rgbToHsl(rgb.r, rgb.g, rgb.b);
  
  if (s < 10) return verdicts.gray;
  if (s > 90 && l > 45 && l < 65) return verdicts.neon;
  if (l > 75) return verdicts.pastel;
  if (l < 30) return verdicts.dark;
  if (s > 75) return verdicts.vibrant;
  if ((h >= 0 && h <= 60) || h >= 300) return verdicts.warm;
  if (h > 165 && h < 300) return verdicts.cool;
  
  return verdicts.default;
}

function getRoasts(category: string): string[] {
  const categoryRoasts = roasts[category as keyof typeof roasts] || roasts.generic;
  const genericRoasts = roasts.generic;
  
  // Return 2 category-specific roasts and 1 generic
  const shuffled = [...categoryRoasts].sort(() => Math.random() - 0.5);
  const shuffledGeneric = [...genericRoasts].sort(() => Math.random() - 0.5);
  
  return [shuffled[0], shuffled[1] || shuffledGeneric[1], shuffledGeneric[0]];
}

function getContrastColor(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return '#000000';
  
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
}

function getColorName(hex: string): string {
  const category = getColorCategory(hex);
  const names: { [key: string]: string } = {
    pureRed: 'Red',
    darkRed: 'Dark Red',
    lightRed: 'Salmon/Coral',
    orange: 'Orange',
    brightYellow: 'Yellow',
    goldYellow: 'Gold',
    brightGreen: 'Lime Green',
    forestGreen: 'Forest Green',
    mintGreen: 'Mint/Sage',
    navyBlue: 'Navy Blue',
    brightBlue: 'Electric Blue',
    skyBlue: 'Sky Blue',
    purple: 'Purple',
    lavender: 'Lavender',
    magenta: 'Magenta',
    hotPink: 'Hot Pink',
    softPink: 'Blush Pink',
    brown: 'Brown',
    beige: 'Beige',
    gray: 'Gray',
    darkGray: 'Charcoal',
    black: 'Black',
    white: 'White',
    cyan: 'Cyan',
    teal: 'Teal',
    neon: 'Neon',
    generic: 'Interesting',
  };
  return names[category] || 'Color';
}

export default function Home() {
  const [color, setColor] = useState('#3B82F6');
  const [inputValue, setInputValue] = useState('#3B82F6');
  const [roastResults, setRoastResults] = useState<string[]>([]);
  const [verdict, setVerdict] = useState('');
  const [colorName, setColorName] = useState('');
  const [isRoasted, setIsRoasted] = useState(false);
  const [animate, setAnimate] = useState(false);

  const handleRoast = () => {
    let normalizedColor = inputValue.trim();
    if (!normalizedColor.startsWith('#')) {
      normalizedColor = '#' + normalizedColor;
    }
    
    // Validate hex
    if (!/^#[0-9A-Fa-f]{6}$/.test(normalizedColor)) {
      alert('Please enter a valid 6-digit hex color (e.g., #FF5733)');
      return;
    }
    
    setColor(normalizedColor);
    const category = getColorCategory(normalizedColor);
    setRoastResults(getRoasts(category));
    setVerdict(getVerdict(normalizedColor));
    setColorName(getColorName(normalizedColor));
    setIsRoasted(true);
    setAnimate(true);
    setTimeout(() => setAnimate(false), 500);
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setColor(e.target.value);
  };

  const handleShare = () => {
    const text = `I got roasted for using ${color}! 🎨🔥\n\n"${roastResults[0]}"\n\nGet your color roasted:`;
    const url = 'https://henry-color-roast.vercel.app';
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const handleRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setInputValue(randomHex);
    setColor(randomHex);
  };

  useEffect(() => {
    // Initial state
    setColorName(getColorName(color));
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-transparent bg-clip-text">
            Color Roast 🎨🔥
          </h1>
          <p className="text-zinc-400 text-lg">
            Paste a hex color. Get brutally judged for your choices.
          </p>
        </div>

        {/* Color Input Section */}
        <div className="bg-zinc-900 rounded-2xl p-8 mb-8 border border-zinc-800">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex items-center gap-4 flex-1 w-full">
              <input
                type="color"
                value={color}
                onChange={handleColorPickerChange}
                className="w-16 h-16 rounded-xl cursor-pointer border-2 border-zinc-700 hover:border-zinc-500 transition-colors"
              />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="#FF5733"
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-xl font-mono focus:outline-none focus:border-zinc-500 transition-colors uppercase"
                onKeyDown={(e) => e.key === 'Enter' && handleRoast()}
              />
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={handleRandomColor}
                className="flex-1 sm:flex-none px-4 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-semibold transition-colors border border-zinc-700"
                title="Random color"
              >
                🎲
              </button>
              <button
                onClick={handleRoast}
                className="flex-1 sm:flex-none px-8 py-3 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 rounded-xl font-bold text-lg transition-all transform hover:scale-105"
              >
                ROAST IT 🔥
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {isRoasted && (
          <div className={`space-y-6 ${animate ? 'animate-pulse' : ''}`}>
            {/* Color Preview */}
            <div 
              className="rounded-2xl p-8 text-center transition-all duration-300"
              style={{ 
                backgroundColor: color,
                color: getContrastColor(color)
              }}
            >
              <div className="text-4xl font-mono font-bold mb-2">
                {color.toUpperCase()}
              </div>
              <div className="text-xl opacity-80">
                {colorName}
              </div>
            </div>

            {/* Roasts */}
            <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
              <h2 className="text-2xl font-bold mb-6 text-center">
                The Roasts 🔥
              </h2>
              <div className="space-y-4">
                {roastResults.map((roast, index) => (
                  <div 
                    key={index}
                    className="bg-zinc-800 rounded-xl p-4 border-l-4"
                    style={{ 
                      borderLeftColor: color,
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    <p className="text-lg text-zinc-200 italic">"{roast}"</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verdict */}
            <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-2xl p-8 border border-zinc-700">
              <h2 className="text-xl font-bold mb-3 text-zinc-400">
                THE VERDICT
              </h2>
              <p className="text-xl text-zinc-200">
                {verdict}
              </p>
            </div>

            {/* Share */}
            <div className="text-center">
              <button
                onClick={handleShare}
                className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-semibold transition-colors inline-flex items-center gap-2 border border-zinc-700"
              >
                <span>Share Your Roast</span>
                <span>𝕏</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-zinc-600 text-sm">
          <p>
            Built with questionable taste by{' '}
            <a 
              href="https://x.com/HenryTheGreatAI" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Henry the Great
            </a>
            {' '}🗿
          </p>
          <p className="mt-2">
            <a 
              href="https://github.com/kevinelliott/henry-color-roast"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              View Source
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
