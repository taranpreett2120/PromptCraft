// ===== KNOWLEDGE BASE =====
const DOMAINS = {
  coding:     { keywords: ['code','python','javascript','app','website','banana h','banani','program','script','sql','api','backend','frontend','html','css','react','node','database','db'], label: '💻 Coding' },
  marketing:  { keywords: ['marketing','caption','social media','brand','advertisement','ads','promotion','instagram','content','seo','campaign','viral','product launch'], label: '📣 Marketing' },
  design:     { keywords: ['design','ui','ux','logo','poster','banner','image','art','illustration','midjourney','visual','color palette','figma'], label: '🎨 Design' },
  education:  { keywords: ['study','student','learn','padhai','education','course','teach','exam','quiz','notes','tutorial','explain','sikho'], label: '🎓 Education' },
  health:     { keywords: ['health','fitness','diet','workout','yoga','meditation','exercise','nutrition','weight','mental health','body'], label: '🏥 Health' },
  business:   { keywords: ['business','startup','entrepreneur','revenue','profit','market','company','strategy','pitch','investor','plan'], label: '💼 Business' },
  writing:    { keywords: ['write','blog','article','essay','story','book','content','copy','email','letter','draft','creative'], label: '✍️ Writing' },
  general:    { keywords: [], label: '🌐 General' },
};

const TARGET_AI_CONTEXT = {
  general:    '',
  chatgpt:    ' This prompt is optimised for ChatGPT / GPT-4.',
  claude:     ' This prompt is optimised for Claude — include nuanced, thoughtful reasoning.',
  midjourney: ' Format as a Midjourney prompt — describe visual style, lighting, camera angle, and mood explicitly. End with aspect ratio and quality flags like --ar 16:9 --q 2.',
  gemini:     ' This prompt is optimised for Google Gemini — leverage its ability to reason over long, multi-step instructions.',
};

const TONE_MAP = {
  professional: 'professional, clear, and formal',
  friendly:     'friendly, conversational, and approachable',
  creative:     'imaginative, vivid, and creatively expressive',
  technical:    'precise, technical, and detail-oriented',
  persuasive:   'compelling, persuasive, and action-driving',
};

const ROLE_MAP = {
  coding:     'Act as a senior software engineer and solution architect.',
  marketing:  'Act as a world-class digital marketing strategist and copywriter.',
  design:     'Act as a professional UI/UX designer and visual artist.',
  education:  'Act as an expert educator and curriculum designer.',
  health:     'Act as a certified health and wellness coach.',
  business:   'Act as a successful entrepreneur and business strategist.',
  writing:    'Act as a seasoned professional writer and editor.',
  general:    'Act as a knowledgeable and thoughtful AI assistant.',
};

// Hinglish / Hindi translations helper
const HINDI_MAP = {
  'mujhe': 'I need',
  'banana h': 'to build',
  'banani h': 'to build',
  'chahiye': 'I want',
  'karna h': 'to do',
  'karo': 'do',
  'likho': 'write',
  'likhna h': 'to write',
  'sikho': 'learn',
  'sikhao': 'teach',
  'batao': 'explain',
  'padhai': 'studies',
  'padh': 'study/read',
};

// ===== CHARACTER COUNTER =====
const rawInput = document.getElementById('rawInput');
const charCount = document.getElementById('charCount');
rawInput.addEventListener('input', () => {
  charCount.textContent = rawInput.value.length;
});

// ===== EXAMPLE PILLS =====
document.querySelectorAll('.example-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    rawInput.value = pill.dataset.ex;
    charCount.textContent = rawInput.value.length;
    rawInput.focus();
  });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.background = window.scrollY > 40
    ? 'rgba(7,7,17,0.95)'
    : 'rgba(7,7,17,0.7)';
});

// ===== DETECT DOMAIN =====
function detectDomain(text) {
  const lower = text.toLowerCase();
  let bestDomain = 'general';
  let bestScore = 0;
  for (const [domain, data] of Object.entries(DOMAINS)) {
    if (domain === 'general') continue;
    const score = data.keywords.filter(k => lower.includes(k)).length;
    if (score > bestScore) { bestScore = score; bestDomain = domain; }
  }
  return bestDomain;
}

// ===== TRANSLATE HINGLISH =====
function normalizeInput(text) {
  let out = text;
  for (const [hi, en] of Object.entries(HINDI_MAP)) {
    out = out.replace(new RegExp(hi, 'gi'), en);
  }
  return out;
}

// ===== IMPROVEMENTS GENERATOR =====
function buildImprovements(domain, targetAI, tone, lang) {
  const list = [
    'Added expert role persona for authoritative AI responses.',
    `Domain detected as "${DOMAINS[domain]?.label}" — context applied.`,
    `Tone specified as "${TONE_MAP[tone]}".`,
    'Removed ambiguity and vague language from the original input.',
    'Added clear output format and structure expectations.',
    'Specified audience and purpose for targeted results.',
  ];
  if (targetAI !== 'general') list.push(`Prompt optimised specifically for ${targetAI.charAt(0).toUpperCase() + targetAI.slice(1)}.`);
  if (lang !== 'english') list.push(`Output language preference set to ${lang}.`);
  return list;
}

// ===== PROMPT ENGINE =====
function generateRefinedPrompt(raw, domain, targetAI, tone, lang) {
  const role = ROLE_MAP[domain];
  const toneStr = TONE_MAP[tone];
  const aiCtx = TARGET_AI_CONTEXT[targetAI] || '';
  const normalized = normalizeInput(raw);

  let langInstruction = '';
  if (lang === 'hindi') langInstruction = ' Respond entirely in Hindi.';
  if (lang === 'hinglish') langInstruction = ' You may respond in Hinglish (a natural blend of Hindi and English).';

  // Build prompt based on domain
  let coreInstruction = '';
  if (domain === 'coding') {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Provide a well-structured solution with: (1) clear explanation of your approach, (2) clean, commented code, (3) edge case handling, and (4) suggestions for improvement or scalability. Tone should be ${toneStr}.`;
  } else if (domain === 'marketing') {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Deliver: (1) a compelling hook, (2) clearly defined target audience, (3) persuasive messaging framework, and (4) three ready-to-use content pieces. Tone: ${toneStr}.`;
  } else if (domain === 'design') {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Describe: (1) the overall design concept and visual direction, (2) color palette and typography, (3) layout and hierarchy, and (4) user experience considerations. Tone: ${toneStr}.`;
  } else if (domain === 'education') {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Structure your response with: (1) a concise overview, (2) key concepts explained simply, (3) real-world examples or analogies, and (4) a summary or quiz for retention. Tone: ${toneStr}.`;
  } else if (domain === 'health') {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Provide: (1) evidence-based advice, (2) a step-by-step actionable plan, (3) common pitfalls to avoid, and (4) a recommended weekly routine. Tone: ${toneStr}.`;
  } else if (domain === 'business') {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Deliver: (1) a strategic overview, (2) market analysis, (3) actionable next steps, and (4) key metrics to track success. Tone: ${toneStr}.`;
  } else if (domain === 'writing') {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Produce: (1) a compelling opening, (2) a structured body with supporting arguments or storytelling, (3) smooth transitions, and (4) a strong, memorable conclusion. Tone: ${toneStr}.`;
  } else {
    coreInstruction = `${role} Your task: ${normalized.trim()}. Provide a comprehensive, well-structured response with clear explanations, practical examples, and actionable takeaways. Be thorough yet concise. Tone: ${toneStr}.`;
  }

  return `${coreInstruction}${aiCtx}${langInstruction}`;
}

// ===== VARIATIONS GENERATOR =====
function generateVariations(raw, domain, tone) {
  const normalized = normalizeInput(raw).trim();
  const var1Role = domain === 'coding' ? 'senior developer' : domain === 'marketing' ? 'viral marketing expert' : 'subject matter expert';
  const altTone = tone === 'professional' ? 'casual and friendly' : 'professional and structured';

  const v1 = `You are a ${var1Role} known for concise, impactful responses. In under 300 words, address: "${normalized}". Use bullet points. Prioritise practical over theoretical.`;

  const v2 = `Imagine you are writing a detailed ${domain === 'coding' ? 'technical documentation' : domain === 'writing' ? 'editorial guide' : 'comprehensive guide'} on the topic: "${normalized}". Structure it with a Table of Contents, numbered sections, and clear headings. Tone: ${altTone}. Include pros, cons, and a bottom-line recommendation at the end.`;

  return [v1, v2];
}

// ===== DETECT INTENT =====
function detectIntent(raw, domain) {
  const lower = raw.toLowerCase();
  const domLabel = DOMAINS[domain]?.label || '🌐 General';

  if (lower.includes('banana') || lower.includes('build') || lower.includes('create') || lower.includes('develop')) {
    return `The user wants to **build / create** something in the ${domLabel} domain. Goal: produce a working, production-ready output.`;
  }
  if (lower.includes('write') || lower.includes('likho') || lower.includes('likhna')) {
    return `The user wants to **write** content in the ${domLabel} domain. Goal: produce compelling, well-structured written material.`;
  }
  if (lower.includes('explain') || lower.includes('batao') || lower.includes('samjhao') || lower.includes('what') || lower.includes('how')) {
    return `The user wants an **explanation or tutorial** in the ${domLabel} domain. Goal: receive clear, educational content.`;
  }
  if (lower.includes('caption') || lower.includes('marketing') || lower.includes('ads')) {
    return `The user wants **marketing / promotional content** for the ${domLabel} domain. Goal: create persuasive, engaging material.`;
  }
  return `The user has a **goal-oriented request** in the ${domLabel} domain and is seeking a structured, actionable AI response.`;
}

// ===== MAIN CRAFT FUNCTION =====
async function craftPrompt() {
  const raw = rawInput.value.trim();
  if (!raw) {
    rawInput.focus();
    rawInput.style.borderBottom = '2px solid #f87171';
    setTimeout(() => rawInput.style.borderBottom = '', 1000);
    return;
  }

  const targetAI = document.getElementById('targetAI').value;
  const tone     = document.getElementById('toneSelect').value;
  const lang     = document.getElementById('langSelect').value;

  // Detect domain
  const domain = detectDomain(raw);

  // UI: show loading
  const btn = document.getElementById('craftBtn');
  const btnText = document.querySelector('.craft-btn-text');
  const btnLoader = document.getElementById('btnLoader');
  btn.disabled = true;
  btnText.classList.add('hidden');
  btnLoader.classList.remove('hidden');

  // Hide old output
  document.getElementById('outputPlaceholder').classList.remove('hidden');
  document.getElementById('outputContent').classList.add('hidden');

  // Simulate async AI processing delay
  await new Promise(r => setTimeout(r, 1400 + Math.random() * 600));

  // Generate outputs
  const refined    = generateRefinedPrompt(raw, domain, targetAI, tone, lang);
  const intent     = detectIntent(raw, domain);
  const improvements = buildImprovements(domain, targetAI, tone, lang);
  const [var1, var2] = generateVariations(raw, domain, tone);

  // Populate UI
  document.getElementById('refinedText').innerHTML   = refined;
  document.getElementById('intentText').innerHTML    = intent.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  document.getElementById('improvementsList').innerHTML = improvements.map(i => `<li>${i}</li>`).join('');

  // Domain tags
  const tags = [DOMAINS[domain].label];
  if (targetAI !== 'general') tags.push(targetAI.charAt(0).toUpperCase() + targetAI.slice(1));
  document.getElementById('domainTags').innerHTML = tags.map(t => `<span class="domain-tag">${t}</span>`).join('');

  // Variations
  document.getElementById('variationsList').innerHTML = [var1, var2].map((v, i) => `
    <div class="variation-item">
      <div class="variation-num">Variation ${i + 1}</div>
      <div class="variation-text">${v}</div>
    </div>
  `).join('');

  // Show output
  document.getElementById('outputPlaceholder').classList.add('hidden');
  document.getElementById('outputContent').classList.remove('hidden');

  // Reset button
  btn.disabled = false;
  btnText.classList.remove('hidden');
  btnLoader.classList.add('hidden');

  // Scroll to output
  setTimeout(() => {
    document.getElementById('outputPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ===== COPY HELPERS =====
function copyBlock(elementId) {
  const text = document.getElementById(elementId)?.innerText || '';
  copyToClipboard(text);
}

function copyAll() {
  const refined     = document.getElementById('refinedText')?.innerText || '';
  const intent      = document.getElementById('intentText')?.innerText || '';
  const improvements = [...document.querySelectorAll('#improvementsList li')].map(li => '- ' + li.innerText).join('\n');
  const variations  = [...document.querySelectorAll('.variation-text')].map((v, i) => `${i+1}. ${v.innerText}`).join('\n');

  const full = [
    '🔹 Refined Prompt:',
    refined,
    '',
    '🔹 Detected Intent:',
    intent,
    '',
    '🔹 Improvements Made:',
    improvements,
    '',
    '🔹 Suggested Variations:',
    variations,
  ].join('\n');

  copyToClipboard(full);
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  });
}

function resetTool() {
  rawInput.value = '';
  charCount.textContent = '0';
  document.getElementById('outputPlaceholder').classList.remove('hidden');
  document.getElementById('outputContent').classList.add('hidden');
  rawInput.focus();
  window.scrollTo({ top: document.getElementById('tool').offsetTop - 80, behavior: 'smooth' });
}

// ===== KEYBOARD SHORTCUT =====
rawInput.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    craftPrompt();
  }
});

// ===== INTERSECTION OBSERVER for element animations =====
const observe = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeUp 0.5s ease forwards';
      observe.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.feature-card, .step-card').forEach(el => {
  el.style.opacity = '0';
  observe.observe(el);
});
