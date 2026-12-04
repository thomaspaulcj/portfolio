export const projects = [
  {
    id: "identify",
    name: "Identify.AI",
    kind: "Generative AI",
    tagline: "A written description becomes a face.",
    caption: "TEXT → FACE",
    description:
      "Turns a written eyewitness description into a forensic facial sketch, using Stable Diffusion with LoRA fine-tuning behind a Flask API and a React frontend. It took first place at the EmergeX Project Expo and was published on IEEE Xplore through ICEI 2026.",
    stack: ["Stable Diffusion", "LoRA", "Flask", "React"],
    credit: "With Manu Mathew, Nayif Nazar and Vidhusankar C H, guided by Neena Joseph.",
    links: [{ label: "Repository", href: "https://github.com/thomaspaulcj/Identify.ai" }],
  },
  {
    id: "echo",
    name: "EchoBI",
    kind: "Data / ML",
    tagline: "Spreadsheets that explain themselves.",
    caption: "DATA → PLAIN LANGUAGE",
    description:
      "Upload a spreadsheet and get chart picks, written insights and answers to questions in plain language. XGBoost recommends the chart and a local language model writes the summary, so the data stays on the machine.",
    stack: ["Python", "Streamlit", "XGBoost", "Local LLM"],
    credit: "With Vidhusankar C H, Nayif Nazar and Manu Mathew.",
    links: [{ label: "Repository", href: "https://github.com/thomaspaulcj/EchoBI" }],
  },
  {
    id: "calm",
    name: "Calm.ai",
    kind: "Web / AI",
    tagline: "A companion that reads the mood.",
    caption: "MOOD → RESPONSE",
    description:
      "Reads the tone of a journal entry and answers with music, activities and a running sense of mood. Built with a team at a generative AI hackathon in 2025. It is an educational prototype, not clinical care.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    credit: "With Vidhusankar C H, Manu Mathew and Nayif Nazar.",
    links: [{ label: "Repository", href: "https://github.com/thomaspaulcj/Calm.ai---Your-Mindful-Companion" }],
  },
  {
    id: "rain",
    name: "Will it rain?",
    kind: "Web / NASA Space Apps",
    tagline: "A forecast you can act on.",
    caption: "FORECAST → ADVICE",
    description:
      "A weather app built for the NASA Space Apps Challenge 2025. The scene follows the forecast, and Gemini turns the data into a practical suggestion for the day.",
    stack: ["JavaScript", "Gemini", "Weather data"],
    credit: "NASA International Space Apps Challenge 2025.",
    links: [{ label: "Repository", href: "https://github.com/thomaspaulcj/will-it-rain-on-my-parade-" }],
  },
  {
    id: "airdash",
    name: "Air Dash",
    kind: "Game / Computer vision",
    tagline: "Flappy Bird, steered by hand.",
    caption: "GESTURE → FLIGHT",
    description:
      "A Flappy Bird-style game in Unity that you steer with your hand. A Python and OpenCV process reads gestures from the webcam and passes them to the game as controls.",
    stack: ["Unity", "C#", "Python", "OpenCV"],
    credit: "",
    links: [{ label: "Repository", href: "https://github.com/thomaspaulcj/Flappy-Bird-Game-with-Hand-Detection" }],
  },
  {
    id: "krakens",
    name: "Krakens",
    kind: "Web / NASA Space Apps",
    tagline: "For a greener future.",
    caption: "CLIMATE · OCEAN · LAND",
    description:
      "A learning site that helps school students explore climate action, life below water and life on land (SDGs 13, 14 and 15). Built in a 36-hour NASA Space Apps Challenge.",
    stack: ["HTML", "CSS", "JavaScript"],
    credit: "With Ron Thomas Roy, Alex Kuriakose, Alex Titto Zacharias, Jayakrishnan K.V and Sebin Thomas.",
    links: [{ label: "Repository", href: "https://github.com/thomaspaulcj/Krakens-For-A-Greener-Future" }],
  },
];
