import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect, useCallback } from "react";
import { createRoot } from "react-dom/client";
import { WebsimSocket, useQuery } from "@websim/use-query";
const room = new WebsimSocket();
const cyrb53 = (str, seed = 0) => {
  let h1 = 3735928559 ^ seed, h2 = 1103547991 ^ seed;
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507);
  h2 = Math.imul(h2 ^ h2 >>> 13, 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
};
const mulberry32 = (seed) => {
  let a = seed;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) | 0;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
const initialTemplates = {
  rap: {
    name: "Rap Vibes",
    template_data: {
      "character_name": null,
      "character_profile": {
        "age": null,
        "height": null,
        "build": null,
        "skin_tone": null,
        "hair": null,
        "eyes": null,
        "distinguishing_marks": null,
        "demeanour": null
      },
      "global_style": {
        "camera": null,
        "color_grade": null,
        "lighting": null,
        "outfit": null,
        "max_clip_duration_sec": 8,
        "aspect_ratio": "16:9",
        "mouth_shape_intensity": 0.85,
        "eye_contact_ratio": 0.7,
        "audio_defaults": { "format": "wav", "sample_rate_hz": 48e3, "channels": 2, "style": "trap-pop rap, 145 BPM, swung hats, sub-bass" }
      },
      "clips": [{
        "id": null,
        "shot": { "composition": null, "camera_motion": null, "frame_rate": "24 fps", "film_grain": 0.05 },
        "subject": { "description": null, "wardrobe": null },
        "scene": { "location": null, "time_of_day": null, "environment": null },
        "visual_details": { "action": null, "props": null },
        "cinematography": { "lighting": null, "tone": null },
        "audio_track": { "lyrics": null, "emotion": null, "flow": null, "wave_download_url": null, "youtube_reference": null, "audio_base64": null },
        "color_palette": null,
        "dialogue": { "character": null, "line": null, "subtitles": false },
        "performance": { "mouth_shape_intensity": 0.85, "eye_contact_ratio": 0.7 },
        "duration_sec": 8,
        "aspect_ratio": "16:9"
      }]
    }
  },
  fantasy: {
    name: "Fantasy Realm",
    template_data: {
      "character_name": null,
      "character_profile": {
        "age": null,
        "race": null,
        "class": null,
        "height": null,
        "build": null,
        "skin_tone": null,
        "hair": null,
        "eyes": null,
        "distinguishing_marks": null,
        "magical_abilities": null,
        "equipment": null
      },
      "global_style": {
        "camera": null,
        "color_grade": "epic fantasy, mythic tones, golden hour warmth",
        "lighting": null,
        "outfit": null,
        "max_clip_duration_sec": 10,
        "aspect_ratio": "21:9",
        "mouth_shape_intensity": 0.75,
        "eye_contact_ratio": 0.8,
        "audio_defaults": { "format": "wav", "sample_rate_hz": 48e3, "channels": 2, "style": "orchestral fantasy score, 120 BPM, ethereal choir, string sections" }
      },
      "clips": [{
        "id": null,
        "shot": { "composition": null, "camera_motion": null, "frame_rate": "24 fps", "film_grain": 0.1 },
        "subject": { "description": null, "wardrobe": null, "weapons": null, "armor": null },
        "scene": { "location": null, "time_of_day": null, "environment": null, "weather": null },
        "visual_details": { "action": null, "magic_effects": null, "creatures": null },
        "cinematography": { "lighting": null, "tone": null },
        "audio_track": { "description": null, "emotion": null, "instruments": null, "wave_download_url": null, "youtube_reference": null, "audio_base64": null },
        "color_palette": null,
        "dialogue": { "character": null, "line": null, "language": "Common Tongue", "subtitles": true },
        "performance": { "mouth_shape_intensity": 0.75, "eye_contact_ratio": 0.8 },
        "duration_sec": 10,
        "aspect_ratio": "21:9"
      }]
    }
  },
  liminality: {
    name: "Liminal Spaces",
    template_data: {
      "character_name": null,
      "character_profile": { "age": null, "appearance": "nondescript wanderer", "clothing": null, "state": "lost in transition", "memories": "fading" },
      "global_style": {
        "camera": "VHS handheld, security cam aesthetic",
        "color_grade": "washed out, fluorescent greens, sickly yellows",
        "lighting": "overhead fluorescents, flickering, harsh shadows",
        "outfit": "casual attire, slightly outdated",
        "max_clip_duration_sec": 12,
        "aspect_ratio": "4:3",
        "mouth_shape_intensity": 0.3,
        "eye_contact_ratio": 0.2,
        "audio_defaults": { "format": "wav", "sample_rate_hz": 44100, "channels": 2, "style": "ambient drone, 60 BPM, distant hums, flickering lights" }
      },
      "clips": [{
        "id": null,
        "shot": { "composition": "security camera angle, wide shot", "camera_motion": "static, occasional glitch", "frame_rate": "30 fps", "vhs_distortion": 0.8 },
        "subject": { "description": null, "movement": "unsettling, uncanny" },
        "scene": { "location": null, "level": null, "features": ["yellow walls", "wet carpet", "buzzing lights"], "exit_signs": "non-functional" },
        "visual_details": { "atmosphere": "oppressive silence", "anomalies": null, "geometry": "impossible" },
        "cinematography": { "lighting": "fluorescent flicker, pools of darkness", "tone": "unsettling, nostalgic horror" },
        "audio_track": { "description": "distant humming, fluorescent buzz, footsteps echo", "emotion": "isolation, dread", "wave_download_url": null, "youtube_reference": null, "audio_base64": null },
        "color_palette": "muddy yellows, sickly greens, off-white",
        "dialogue": { "character": null, "line": "[whispers] I need to find the exit...", "subtitles": false },
        "performance": { "mouth_shape_intensity": 0.3, "eye_contact_ratio": 0.2 },
        "duration_sec": 12,
        "aspect_ratio": "4:3"
      }]
    }
  },
  cars: {
    name: "Auto Dreams",
    template_data: {
      "character_name": null,
      "character_profile": { "driver": null, "car_model": null, "year": null, "modifications": null, "paint": null },
      "global_style": {
        "camera": "drone tracking, rolling shots, low angle",
        "color_grade": "sunset oranges, chrome reflections, deep blacks",
        "lighting": "golden hour, city lights, neon underglow",
        "outfit": "streetwear, racing jacket",
        "max_clip_duration_sec": 6,
        "aspect_ratio": "2.39:1",
        "mouth_shape_intensity": 0.6,
        "eye_contact_ratio": 0.9,
        "audio_defaults": { "format": "wav", "sample_rate_hz": 48e3, "channels": 2, "style": "synthwave, 128 BPM, bass-heavy, engine rev samples" }
      },
      "clips": [{
        "id": null,
        "shot": { "composition": "tracking shot, car profile", "camera_motion": "smooth pursuit, 120 fps slow-mo", "frame_rate": "120 fps", "motion_blur": 0.3 },
        "subject": { "description": null, "vehicle": null, "driver": null },
        "scene": { "location": null, "time": null, "road_type": null, "surroundings": null },
        "visual_details": { "action": "drifting, tire smoke, sparks", "effects": "motion blur, speed lines" },
        "cinematography": { "lighting": "neon reflections, city glow", "tone": "energetic, rebellious" },
        "audio_track": { "description": "engine rev, tire screech, synthwave bass", "emotion": "adrenaline, freedom", "wave_download_url": null, "youtube_reference": null, "audio_base64": null },
        "color_palette": "sunset orange, neon blue, chrome silver",
        "dialogue": { "character": null, "line": "Feel the rush of the night...", "subtitles": false },
        "performance": { "mouth_shape_intensity": 0.6, "eye_contact_ratio": 0.9 },
        "duration_sec": 6,
        "aspect_ratio": "2.39:1"
      }]
    }
  },
  drama: {
    name: "Drama Dialogue",
    template_data: {
      "character_name": null,
      "character_profile": { "name": null, "age": null, "occupation": null, "emotional_state": null, "motivation": null, "conflict": null },
      "global_style": {
        "camera": "intimate close-ups, handheld emotional",
        "color_grade": "cinematic drama, warm skin tones",
        "lighting": "cinematic three-point, window light",
        "outfit": "character appropriate wardrobe",
        "max_clip_duration_sec": 15,
        "aspect_ratio": "16:9",
        "mouth_shape_intensity": 0.95,
        "eye_contact_ratio": 0.85,
        "audio_defaults": { "format": "wav", "sample_rate_hz": 48e3, "channels": 2, "style": "orchestral drama, 90 BPM, emotional strings" }
      },
      "clips": [{
        "id": null,
        "shot": { "composition": "extreme close-up, emotional intensity", "camera_motion": "subtle handheld, breathing with emotion", "frame_rate": "24 fps", "bokeh": 0.8 },
        "subject": { "description": null, "expression": null, "gestures": null },
        "scene": { "location": null, "time": null, "setting": null, "props": null },
        "visual_details": { "action": "emotional delivery, tear formation", "microexpressions": "eye twitches, lip quiver" },
        "cinematography": { "lighting": "soft key light, catchlights in eyes", "tone": "intimate, vulnerable" },
        "audio_track": { "dialogue": null, "emotion": "raw, authentic", "pauses": "meaningful silence", "wave_download_url": null, "youtube_reference": null, "audio_base64": null },
        "color_palette": "warm ambers, deep shadows, golden highlights",
        "dialogue": { "character": null, "line": null, "subtext": null, "subtitles": false },
        "performance": { "mouth_shape_intensity": 0.95, "eye_contact_ratio": 0.85 },
        "duration_sec": 15,
        "aspect_ratio": "16:9"
      }]
    }
  },
  architecture: {
    name: "Architectural Visualization",
    template_data: {
      "character_name": null,
      "character_profile": {
        "architect_name": null,
        "firm": null,
        "specialty": null,
        "era": null,
        "philosophy": null
      },
      "global_style": {
        "camera": "cinematic drone, architectural photography, wide-angle 24mm",
        "color_grade": "crisp whites, concrete greys, natural wood tones",
        "lighting": "golden hour side-lighting, dramatic shadows, volumetric rays",
        "outfit": "modern minimalist attire, neutral colors",
        "max_clip_duration_sec": 12,
        "aspect_ratio": "16:9",
        "mouth_shape_intensity": 0.4,
        "eye_contact_ratio": 0.3,
        "audio_defaults": {
          "format": "wav",
          "sample_rate_hz": 48e3,
          "channels": 2,
          "style": "ambient soundscape, 80 BPM, reverb-heavy, architectural acoustics"
        }
      },
      "clips": [{
        "id": null,
        "shot": {
          "composition": "wide establishing shot, leading lines, rule of thirds",
          "camera_motion": "smooth drone fly-through, parallax reveal",
          "frame_rate": "24 fps",
          "depth_of_field": 0.7
        },
        "subject": {
          "description": null,
          "structure": null,
          "materials": null,
          "scale": null
        },
        "scene": {
          "location": null,
          "time_of_day": null,
          "weather": null,
          "surroundings": null
        },
        "visual_details": {
          "architecture": null,
          "textures": null,
          "light_play": null,
          "human_scale": null
        },
        "cinematography": {
          "lighting": "natural light, shadows defining form",
          "tone": "contemplative, monumental"
        },
        "audio_track": {
          "description": "wind through structures, distant city sounds, material sounds",
          "emotion": "awe, contemplation",
          "instruments": "piano, strings, ambient textures"
        },
        "color_palette": "warm concrete, cool glass, natural wood",
        "dialogue": {
          "character": null,
          "line": null,
          "subtitles": false
        },
        "performance": {
          "mouth_shape_intensity": 0.4,
          "eye_contact_ratio": 0.3
        },
        "duration_sec": 12,
        "aspect_ratio": "16:9"
      }]
    }
  },
  ugc_content: {
    name: "Social Media Content",
    template_data: {
      "character_name": null,
      "character_profile": {
        "creator_name": null,
        "niche": null,
        "followers": null,
        "platform": null,
        "personality": null
      },
      "global_style": {
        "camera": "phone vertical, selfie mode, quick cuts",
        "color_grade": "Instagram filters, saturated, pop colors",
        "lighting": "ring light, natural window light, LED panels",
        "outfit": "trendy casual, brand visible, color coordinated",
        "max_clip_duration_sec": 3,
        "aspect_ratio": "9:16",
        "mouth_shape_intensity": 0.9,
        "eye_contact_ratio": 0.95,
        "audio_defaults": {
          "format": "wav",
          "sample_rate_hz": 44100,
          "channels": 2,
          "style": "viral sounds, trending audio, upbeat pop"
        }
      },
      "clips": [{
        "id": null,
        "shot": {
          "composition": "vertical mobile framing, face-centered, quick transitions",
          "camera_motion": "handheld, snap zooms, whip pans",
          "frame_rate": "30 fps",
          "transitions": "jump cuts, match cuts"
        },
        "subject": {
          "description": null,
          "expression": null,
          "gestures": null,
          "props": null
        },
        "scene": {
          "location": null,
          "background": null,
          "aesthetic": null,
          "lighting": null
        },
        "visual_details": {
          "trend": null,
          "hashtags": null,
          "text_overlay": null,
          "filter": null
        },
        "cinematography": {
          "lighting": "ring light catchlights, soft glow",
          "tone": "authentic, relatable, energetic"
        },
        "audio_track": {
          "trending_sound": null,
          "original_audio": null,
          "text_overlay": null,
          "voiceover": null
        },
        "color_palette": "bright, saturated, Instagram aesthetic",
        "dialogue": {
          "character": null,
          "line": null,
          "call_to_action": null,
          "subtitles": false
        },
        "performance": {
          "mouth_shape_intensity": 0.9,
          "eye_contact_ratio": 0.95
        },
        "duration_sec": 3,
        "aspect_ratio": "9:16"
      }]
    }
  },
  podcast: {
    name: "Podcast Production",
    template_data: {
      "character_name": null,
      "character_profile": {
        "host_name": null,
        "show_title": null,
        "genre": null,
        "episode": null,
        "guest": null
      },
      "global_style": {
        "camera": "multi-cam setup, static angles, professional lighting",
        "color_grade": "warm, conversational, studio tones",
        "lighting": "three-point lighting, soft key, rim lighting",
        "outfit": "business casual, microphone visible",
        "max_clip_duration_sec": 180,
        "aspect_ratio": "16:9",
        "mouth_shape_intensity": 0.8,
        "eye_contact_ratio": 0.85,
        "audio_defaults": {
          "format": "wav",
          "sample_rate_hz": 48e3,
          "channels": 2,
          "style": "podcast quality, clean speech, background music"
        }
      },
      "clips": [{
        "id": null,
        "shot": {
          "composition": "medium shot, eye-level, rule of thirds",
          "camera_motion": "static, subtle breathing",
          "frame_rate": "30 fps",
          "multiple_angles": ["wide", "medium", "close-up"]
        },
        "subject": {
          "description": null,
          "microphone": null,
          "headphones": null,
          "setup": null
        },
        "scene": {
          "location": null,
          "studio": null,
          "acoustics": null,
          "branding": null
        },
        "visual_details": {
          "gestures": null,
          "reactions": null,
          "notes": null,
          "equipment": null
        },
        "cinematography": {
          "lighting": "key light, fill light, back light",
          "tone": "intimate, conversational, professional"
        },
        "audio_track": {
          "conversation": null,
          "intro_music": null,
          "outro_music": null,
          "ads": null
        },
        "color_palette": "warm neutrals, professional blues, soft whites",
        "dialogue": {
          "character": null,
          "line": null,
          "topic": null,
          "subtitles": false
        },
        "performance": {
          "mouth_shape_intensity": 0.8,
          "eye_contact_ratio": 0.85
        },
        "duration_sec": 180,
        "aspect_ratio": "16:9"
      }]
    }
  },
  enhanced_drama: {
    name: "Cinematic Dialogue",
    template_data: {
      "character_name": null,
      "character_profile": {
        "actor_name": null,
        "role": null,
        "backstory": null,
        "motivation": null,
        "conflict": null,
        "emotional_state": null
      },
      "global_style": {
        "camera": "cinematic close-ups, Steadicam, dolly shots",
        "color_grade": "filmic, dramatic contrast, warm skin tones",
        "lighting": "cinematic lighting, motivated sources, practicals",
        "outfit": "character wardrobe, period appropriate",
        "max_clip_duration_sec": 45,
        "aspect_ratio": "2.39:1",
        "mouth_shape_intensity": 0.95,
        "eye_contact_ratio": 0.9,
        "audio_defaults": {
          "format": "wav",
          "sample_rate_hz": 48e3,
          "channels": 2,
          "style": "cinematic dialogue, emotional score, subtle ambience"
        }
      },
      "clips": [{
        "id": null,
        "shot": {
          "composition": "extreme close-up, 85mm lens, shallow DOF",
          "camera_motion": "slow push-in, emotional dolly",
          "frame_rate": "24 fps",
          "cinematic": true
        },
        "subject": {
          "description": null,
          "performance": null,
          "blocking": null,
          "props": null
        },
        "scene": {
          "location": null,
          "set": null,
          "time": null,
          "atmosphere": null
        },
        "visual_details": {
          "performance": null,
          "tears": null,
          "microexpressions": null,
          "subtext": null
        },
        "cinematography": {
          "lighting": "key light, fill light, back light",
          "tone": "dramatic, emotional, cinematic"
        },
        "audio_track": {
          "dialogue": null,
          "score": null,
          "ambience": null,
          "foley": null
        },
        "color_palette": "cinematic warm, deep shadows, golden highlights",
        "dialogue": {
          "character": null,
          "line": null,
          "delivery": null,
          "subtext": null,
          "subtitles": false
        },
        "performance": {
          "mouth_shape_intensity": 0.95,
          "eye_contact_ratio": 0.9
        },
        "duration_sec": 45,
        "aspect_ratio": "2.39:1"
      }]
    }
  }
};
const initialInspirationsByType = {
  rap: [
    "A rooftop party with neon lights and flying money",
    "Underground rap battle in a parking garage",
    "Luxury car with gold rims and champagne",
    "Recording studio with LED panels and smoke"
  ],
  fantasy: [
    "Dragon-slaying warrior with glowing sword",
    "Forest elf casting nature magic",
    "Dark wizard summoning shadows",
    "Crystal caves with ancient runes"
  ],
  liminality: [
    "Endless office corridors with buzzing lights",
    "Abandoned mall with escalators to nowhere",
    "Empty swimming pool with broken tiles",
    "Parking garage that loops forever"
  ],
  cars: [
    "Midnight Tokyo drift scene",
    "Desert highway at sunset",
    "Underground parking with neon lights",
    "Mountain pass with cherry blossoms"
  ],
  drama: [
    "Breakup scene in the rain",
    "Deathbed confession",
    "Reunion after years apart",
    "Courtroom final statement"
  ],
  architecture: [
    "Futuristic eco-city with vertical gardens",
    "Brutalist concrete cathedral with light shafts",
    "Minimalist Japanese tea house with tatami floors",
    "Post-apocalyptic brutalist fortress"
  ],
  ugc_content: [
    "GRWM morning routine with products",
    "Story time about worst date ever",
    "POV you're the main character montage",
    "Rate my outfit 1-10 in comments"
  ],
  podcast: [
    "True crime deep dive on mysterious disappearances",
    "Tech startup founder origin story",
    "Mental health and wellness discussion",
    "Comedy roast of historical figures"
  ],
  enhanced_drama: [
    "Oscar-worthy monologue about lost love",
    "Courtroom closing argument that changes everything",
    "Death scene with final words of wisdom",
    "Reunion after 20 years apart"
  ]
};
function App() {
  const [currentTemplateType, setCurrentTemplateType] = useState("rap");
  const [ideaInput, setIdeaInput] = useState("");
  const [outputPromptText, setOutputPromptText] = useState("Click generate to create your VEO-3 prompt...");
  const [showCopyBtn, setShowCopyBtn] = useState(false);
  const [newInspirationText, setNewInspirationText] = useState("");
  const { data: templatesData, loading: templatesLoading } = useQuery(room.collection("template_v1"));
  const { data: inspirationsData, loading: inspirationsLoading } = useQuery(
    room.collection("inspiration_v1").filter({ template_type: currentTemplateType })
  );
  useEffect(() => {
    const populateInitialData = async () => {
      const existingTemplates = await room.collection("template_v1").getList();
      for (const key in initialTemplates) {
        const exists = existingTemplates.find((t) => t.id === key);
        if (!exists) {
          await room.collection("template_v1").upsert({
            id: key,
            name: initialTemplates[key].name,
            template_data: initialTemplates[key].template_data
          });
        }
      }
      const existingInspirations = await room.collection("inspiration_v1").getList();
      for (const type in initialInspirationsByType) {
        const inspirationsForType = initialInspirationsByType[type];
        for (const idea of inspirationsForType) {
          const ideaExists = existingInspirations.find((i) => i.template_type === type && i.idea_text === idea);
          if (!ideaExists) {
            await room.collection("inspiration_v1").create({
              template_type: type,
              idea_text: idea
            });
          }
        }
      }
    };
    populateInitialData();
  }, []);
  const currentTemplate = templatesData?.find((t) => t.id === currentTemplateType);
  const generatePrompt = useCallback(() => {
    if (!ideaInput.trim()) {
      alert("Please enter an idea first!");
      return;
    }
    if (!currentTemplate) {
      setOutputPromptText("Loading template...");
      return;
    }
    const template = currentTemplate.template_data;
    const filledPrompt = fillTemplate(template, ideaInput, currentTemplateType);
    setOutputPromptText(JSON.stringify(filledPrompt, null, 2));
    setShowCopyBtn(true);
    const outputContainer = document.querySelector(".output-container");
    if (outputContainer) {
      outputContainer.style.boxShadow = "0 0 30px rgba(255, 149, 0, 0.5)";
      setTimeout(() => {
        outputContainer.style.boxShadow = "";
      }, 1e3);
    }
  }, [ideaInput, currentTemplate, currentTemplateType]);
  const fillTemplate = useCallback((template, idea, templateType) => {
    const filled = JSON.parse(JSON.stringify(template));
    const ideaSeed = cyrb53(idea + templateType);
    const rand = mulberry32(ideaSeed);
    switch (templateType) {
      case "rap":
        filled.character_name = `${idea.split(" ")[0]} McFlow`;
        filled.character_profile.age = Math.floor(rand() * 15) + 20;
        filled.character_profile.build = "lean, confident swagger";
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Verse`;
        filled.clips[0].audio_track.lyrics = idea;
        filled.clips[0].scene.location = idea.includes("pool") ? "rooftop infinity pool" : "underground recording studio";
        break;
      case "fantasy":
        filled.character_name = `${idea.split(" ")[0]} the ${idea.split(" ").pop()}`;
        const races = ["Human", "Elf", "Dwarf", "Orc"];
        filled.character_profile.race = races[Math.floor(rand() * races.length)];
        const classes = ["Warrior", "Mage", "Rogue", "Paladin"];
        filled.character_profile.class = classes[Math.floor(rand() * classes.length)];
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Quest`;
        filled.clips[0].scene.location = idea.includes("forest") ? "enchanted forest" : "ancient ruins";
        break;
      case "liminality":
        filled.character_name = `Wanderer ${Math.floor(rand() * 999)}`;
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Loop`;
        filled.clips[0].scene.location = idea.includes("pool") ? "Level 37 poolrooms" : "endless corridor";
        filled.clips[0].audio_track.description = `distant echoes of ${idea}`;
        break;
      case "cars":
        filled.character_profile.driver = `Driver ${idea.split(" ")[0]}`;
        const carModels = ["Nissan GT-R", "Toyota Supra", "Mazda RX-7", "Subaru WRX"];
        filled.character_profile.car_model = carModels[Math.floor(rand() * carModels.length)];
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Drift`;
        filled.clips[0].scene.location = idea.includes("city") ? "neon-lit downtown" : "mountain pass";
        break;
      case "drama":
        filled.character_name = idea.split(" ")[0];
        const occupations = ["Detective", "Teacher", "Doctor", "Artist"];
        filled.character_profile.occupation = occupations[Math.floor(rand() * occupations.length)];
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Scene`;
        filled.clips[0].dialogue.line = idea;
        filled.clips[0].scene.location = ["bedroom", "hospital", "courtroom", "living room"][Math.floor(rand() * 4)];
        break;
      case "architecture":
        filled.character_profile.architect_name = `${idea.split(" ")[0]} Architect`;
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Architecture`;
        filled.clips[0].scene.location = idea.includes("city") ? "futuristic cityscape" : "brutalist cathedral";
        break;
      case "ugc_content":
        filled.character_profile.creator_name = `${idea.split(" ")[0]} Content Creator`;
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}UGC`;
        filled.clips[0].scene.location = idea.includes("city") ? "urban street" : "cozy living room";
        break;
      case "podcast":
        filled.character_profile.host_name = `${idea.split(" ")[0]} Host`;
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Podcast`;
        filled.clips[0].scene.location = idea.includes("crime") ? "investigation room" : "studio set";
        break;
      case "enhanced_drama":
        filled.character_profile.actor_name = `${idea.split(" ")[0]} Actor`;
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Drama`;
        filled.clips[0].scene.location = idea.includes("court") ? "courtroom" : "intimate setting";
        break;
      default:
        filled.clips[0].id = `${idea.replace(/\s+/g, "")}Clip`;
        filled.clips[0].audio_track.lyrics = idea;
        break;
    }
    return filled;
  }, []);
  const inspireMe = useCallback(() => {
    if (inspirationsLoading || !inspirationsData || inspirationsData.length === 0) {
      setIdeaInput("Loading inspirations...");
      return;
    }
    const randomInspiration = inspirationsData[Math.floor(Math.random() * inspirationsData.length)];
    setIdeaInput(randomInspiration.idea_text);
    const textarea = document.getElementById("ideaInput");
    if (textarea) {
      textarea.style.boxShadow = "0 0 20px rgba(0, 245, 255, 0.8)";
      setTimeout(() => {
        textarea.style.boxShadow = "";
      }, 500);
    }
  }, [inspirationsData, inspirationsLoading]);
  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(outputPromptText).then(() => {
      const btn = document.getElementById("copyBtn");
      if (btn) {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = "<span>COPIED! \u2713</span>";
        setTimeout(() => {
          btn.innerHTML = originalHtml;
        }, 2e3);
      }
    });
  }, [outputPromptText]);
  const addInspiration = useCallback(async () => {
    const text = newInspirationText.trim();
    if (!text) {
      alert("Please enter an idea to add!");
      return;
    }
    await room.collection("inspiration_v1").create({
      template_type: currentTemplateType,
      idea_text: text
    });
    setNewInspirationText("");
    alert("Inspiration added!");
  }, [newInspirationText, currentTemplateType]);
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0) translateX(0);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(100px);
                    opacity: 0;
                }
            }
        `;
    document.head.appendChild(style);
    const particleCount = 50;
    const container = document.body;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.style.position = "fixed";
      particle.style.width = "2px";
      particle.style.height = "2px";
      particle.style.backgroundColor = ["#ff006e", "#00f5ff", "#8b00ff"][Math.floor(Math.random() * 3)];
      particle.style.borderRadius = "50%";
      particle.style.pointerEvents = "none";
      particle.style.zIndex = "1";
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      const duration = 10 + Math.random() * 20;
      particle.style.left = x + "px";
      particle.style.top = y + "px";
      particle.style.animation = `float ${duration}s infinite ease-in-out`;
      container.appendChild(particle);
      particles.push(particle);
    }
    return () => {
      particles.forEach((p) => p.remove());
      style.remove();
    };
  }, []);
  if (templatesLoading) {
    return /* @__PURE__ */ jsxDEV("div", { className: "loading-screen", style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      fontFamily: "Orbitron, monospace",
      fontSize: "1.5rem",
      color: "#00f5ff"
    }, children: "Loading templates..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 764,
      columnNumber: 13
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "container", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "header", children: [
      /* @__PURE__ */ jsxDEV("h1", { className: "glitch", "data-text": "VEO-3 PROMPT GENERATOR", children: "VEO-3 PROMPT GENERATOR" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 781,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "subtitle", children: "Create stunning AI video prompts with vaporwave aesthetics" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 782,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 780,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "main-content", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "template-selector", children: [
        /* @__PURE__ */ jsxDEV("h2", { children: "Select Template" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 787,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "template-grid", children: templatesData?.map((template) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: `template-btn ${currentTemplateType === template.id ? "active" : ""}`,
            onClick: () => setCurrentTemplateType(template.id),
            children: [
              /* @__PURE__ */ jsxDEV("span", { className: "icon", children: [
                template.id === "rap" && "\u{1F3A4}",
                template.id === "fantasy" && "\u{1F409}",
                template.id === "liminality" && "\u{1F300}",
                template.id === "cars" && "\u{1F3CE}\uFE0F",
                template.id === "drama" && "\u{1F3AD}",
                template.id === "architecture" && "\u{1F3D7}\uFE0F",
                template.id === "ugc_content" && "\u{1F4F1}",
                template.id === "podcast" && "\u{1F399}\uFE0F",
                template.id === "enhanced_drama" && "\u{1F3AC}"
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 795,
                columnNumber: 33
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: template.name }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 806,
                columnNumber: 33
              }, this)
            ]
          },
          template.id,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 790,
            columnNumber: 29
          },
          this
        )) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 788,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 786,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "generator-panel", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "input-section", children: [
          /* @__PURE__ */ jsxDEV("h3", { children: [
            "Your Idea ",
            /* @__PURE__ */ jsxDEV("span", { className: "neon", children: "\u2728" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 814,
              columnNumber: 39
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 814,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ jsxDEV(
            "textarea",
            {
              id: "ideaInput",
              placeholder: "Enter your creative idea here... or let the AI inspire you!",
              rows: "3",
              value: ideaInput,
              onChange: (e) => setIdeaInput(e.target.value)
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 815,
              columnNumber: 25
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("button", { id: "generateBtn", className: "neon-btn", onClick: generatePrompt, children: /* @__PURE__ */ jsxDEV("span", { children: "GENERATE PROMPT" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 823,
            columnNumber: 29
          }, this) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 822,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ jsxDEV("button", { id: "inspireBtn", className: "inspire-btn", onClick: inspireMe, children: /* @__PURE__ */ jsxDEV("span", { children: "\u{1F3B2} INSPIRE ME" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 826,
            columnNumber: 29
          }, this) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 825,
            columnNumber: 25
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 813,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "output-section", children: [
          /* @__PURE__ */ jsxDEV("h3", { children: [
            "Generated Prompt ",
            /* @__PURE__ */ jsxDEV("span", { className: "neon", children: "\u{1F4CB}" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 831,
              columnNumber: 46
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 831,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "output-container", children: [
            /* @__PURE__ */ jsxDEV("pre", { id: "outputPrompt", children: outputPromptText }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 833,
              columnNumber: 29
            }, this),
            showCopyBtn && /* @__PURE__ */ jsxDEV("button", { id: "copyBtn", className: "copy-btn", onClick: copyToClipboard, children: /* @__PURE__ */ jsxDEV("span", { children: "COPY TO CLIPBOARD" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 836,
              columnNumber: 37
            }, this) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 835,
              columnNumber: 33
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 832,
            columnNumber: 25
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 830,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "input-section", style: { marginTop: "2rem" }, children: [
          /* @__PURE__ */ jsxDEV("h3", { children: [
            "Add New Inspiration ",
            /* @__PURE__ */ jsxDEV("span", { className: "neon", children: "\u{1F4A1}" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 844,
              columnNumber: 49
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 844,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ jsxDEV(
            "textarea",
            {
              placeholder: `Enter a new inspiration for ${currentTemplate?.name || "this template"}...`,
              rows: "2",
              value: newInspirationText,
              onChange: (e) => setNewInspirationText(e.target.value)
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 845,
              columnNumber: 25
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("button", { className: "neon-btn", style: { background: "linear-gradient(45deg, #00f5ff, #8b00ff)" }, onClick: addInspiration, children: /* @__PURE__ */ jsxDEV("span", { children: "ADD INSPIRATION" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 852,
            columnNumber: 29
          }, this) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 851,
            columnNumber: 25
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 843,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 812,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 785,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "footer", children: /* @__PURE__ */ jsxDEV("p", { children: "Powered by vaporwave dreams and neon nights \u2728" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 859,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 858,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 779,
    columnNumber: 9
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 866,
  columnNumber: 13
}));
