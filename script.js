// Sarcastic Telugu Pelli Simulator Data

const askers = {
  vadhina: {
    title: 'The Question: "Pelli Eppudu, CA Maridi?"',
    desc: 'Vadhina (Sister-in-law) blocks CA Ajit\'s path, demanding a heavy Kanchipuram Silk Saree and 5 Tolas of Gold. CA Ajit\'s reply: "Vadhina, these demands do not meet the arm\'s length transaction criteria under Section 92C. I am classifying this as an extraordinary loss on my capital accounts!"',
    brideThought: "Vadhina wants her gold and saree before she lets Ajit near the stage. She's got better auditing skills than him.",
    groomThought: "She wants a silk saree and 5 tolas of gold. I am checking if I can lease the saree on an EMI plan and amortize the gold cost over 5 financial years."
  },
  friend: {
    title: 'The Question: "Dei, party eppudu?"',
    desc: 'Your college gang demands a bachelor party. CA Ajit\'s reply: "The moment you return the ₹500 you borrowed for the semester exam fee back in 2020. I have logged it as an outstanding account receivable."',
    brideThought: "Party? They haven't even RSVP'd properly yet and they want free food.",
    groomThought: "They want a bachelor party, but their wedding gift will be a ₹200 casserole set. No chance."
  },
  parents: {
    title: 'The Question: "When will you settle down?"',
    desc: 'CA Ajit\'s parents dropping subtle hints. CA Ajit\'s reply: "As soon as gold prices fall back to 2012 levels, so we can balance our capital accounts and buy the jewelry without taking a loan."',
    brideThought: "My parents are planning to invite 1200 people. I only know 15 of them.",
    groomThought: "If my parents ask me one more time, I will tell them I am planning a destination wedding in Antarctica."
  },
  uncle: {
    title: 'The Question: "Avakaya ready, where is kalyanam?"',
    desc: 'Gossip Uncle seeking food dates. CA Ajit\'s reply: "The wedding date is officially December 31st, 2026. Please write it down so you don\'t call me every Sunday morning to audit my calendar."',
    brideThought: "He is only here for the free bobbatlu. He doesn't even know CA Ajit's last name.",
    groomThought: "I will make sure the Avakaya is extra spicy just to give him something real to talk about."
  }
};

const rituals = {
  mangalasnaanam: {
    title: "💦 Mangalasnaanam: The Turmeric Bath",
    desc: "Both are drenched in liters of cold water, milk, and turmeric paste by enthusiastic relatives. Bride looks like a golden goddess, while CA Ajit wonders if the cold water will trigger a sinus attack.",
    brideThought: "They've poured 10 buckets of turmeric water on me. I look like a glowing yellow minion. Please stop.",
    groomThought: "Wait... was I supposed to stand on a wooden plank? My feet are freezing on this wet floor."
  },
  jeelakarra: {
    title: "🧠 Jeelakarra Bellam: The Cranial Smash",
    desc: "The sacred moment where cumin and jaggery paste is placed on each other's heads. Bride applies the paste with surgical precision; CA Ajit wonders why the jaggery feels so sticky and warm.",
    brideThought: "I will press this jaggery paste so hard onto his head that he will remember this moment for life.",
    groomThought: "Why is she smiling so deviously while smashing sweet-and-spicy mortar onto my skull?"
  },
  talambralu: {
    title: "🌾 Talambralu: The Competitive Rice Fight",
    desc: "What starts as a peaceful pouring of turmeric-colored rice on each other's heads quickly escalates into a full-scale, competitive grain-throwing battle.",
    brideThought: "The priest said three cups, but I'm dumping the entire plate on his face. Victory will be mine!",
    groomThought: "Ow! A grain went straight into my eye! Is this a wedding or a dodgeball match?"
  },
  bhojanam: {
    title: "🍲 Bhojanam: The Feast & Handshake Marathon",
    desc: "A test of endurance. While 500 guests enjoy the spicy Gongura Pappu, Avakaya, and Bobbatlu, the couple stands on a stage with fake smiles, posing with distant relatives.",
    brideThought: "I can smell the hot pulihora from here. If Aunt Subbalakshmi talks to us for one more minute, I will scream.",
    groomThought: "My stomach is growling. Why are we the only ones not allowed to eat at our own pelli?"
  }
};

// Mode Switch Controls
const modeBtns = document.querySelectorAll('.mode-btn');
const askersControls = document.getElementById('askers-controls');
const ritualsControls = document.getElementById('rituals-controls');

modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const mode = btn.dataset.mode;
    if (mode === 'askers') {
      askersControls.classList.remove('hidden');
      ritualsControls.classList.add('hidden');
      // Trigger default asker click
      document.querySelector('[data-asker="vadhina"]').click();
    } else {
      askersControls.classList.add('hidden');
      ritualsControls.classList.remove('hidden');
      // Trigger default ritual click
      document.querySelector('[data-ritual="mangalasnaanam"]').click();
    }
  });
});

// Click Handlers for simulator sub-buttons
const timelineBtns = document.querySelectorAll('.timeline-btn');
const characterStage = document.getElementById('character-stage');
const phaseTitle = document.getElementById('phase-title');
const phaseDesc = document.getElementById('phase-desc');
const brideThought = document.getElementById('bride-thought');
const groomThought = document.getElementById('groom-thought');
const cameraFlash = document.getElementById('camera-flash');

let flashInterval = null;

function triggerFlashes() {
  if (flashInterval) clearInterval(flashInterval);
  
  // Random camera flash animation
  flashInterval = setInterval(() => {
    if (characterStage.classList.contains('bhojanam-active') || characterStage.classList.contains('uncle-active')) {
      cameraFlash.style.opacity = '0.8';
      setTimeout(() => {
        cameraFlash.style.opacity = '0';
      }, 80);
      
      // Secondary double-flash sometimes
      if (Math.random() > 0.5) {
        setTimeout(() => {
          cameraFlash.style.opacity = '0.9';
          setTimeout(() => {
            cameraFlash.style.opacity = '0';
          }, 60);
        }, 150);
      }
    }
  }, Math.random() * 2000 + 1500);
}

// Initial pop run on page load
window.addEventListener('DOMContentLoaded', () => {
  brideThought.classList.add('popping');
  groomThought.classList.add('popping');
});

timelineBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Determine active list (askers vs rituals) based on which button was clicked
    const controlsContainer = btn.parentElement;
    controlsContainer.querySelectorAll('.timeline-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const asker = btn.dataset.asker;
    const ritual = btn.dataset.ritual;
    
    let key = '';
    let db = null;
    
    if (asker) {
      key = asker;
      db = askers;
    } else if (ritual) {
      key = ritual;
      db = rituals;
    }
    
    // Update Stage Class for animations
    characterStage.className = `character-container ${key}-active`;

    // Update Content
    phaseTitle.innerText = db[key].title;
    phaseDesc.innerText = db[key].desc;
    
    // Clear and re-trigger popping animation
    brideThought.classList.remove('popping');
    groomThought.classList.remove('popping');
    
    void brideThought.offsetWidth; // Force reflow
    void groomThought.offsetWidth;  // Force reflow
    
    brideThought.innerText = db[key].brideThought;
    groomThought.innerText = db[key].groomThought;
    
    brideThought.classList.add('popping');
    groomThought.classList.add('popping');

    // Handle gossip uncle / bhojanam flash triggers
    if (key === 'uncle' || key === 'bhojanam') {
      triggerFlashes();
    } else {
      if (flashInterval) {
        clearInterval(flashInterval);
        flashInterval = null;
      }
      cameraFlash.style.opacity = '0';
    }
  });
});

// Honest RSVP Form Submission
function submitRSVP(event) {
  event.preventDefault();
  const name = document.getElementById('guest-name').value;
  const attendance = document.querySelector('input[name="attendance"]:checked').value;
  const gift = document.getElementById('gift-expectation').value;
  
  const resultDiv = document.getElementById('rsvp-result');
  resultDiv.classList.remove('hidden');

  let verdict = '';
  
  if (attendance === 'yes-food') {
    verdict = `Verdict Received, ${name}! We've reserved a banana leaf for you. The cooks have been warned to make the Avakaya pickle extra spicy. Please bring a valuable gift (not a ${gift === 'vendi' ? 'cheap Silver Tumbler' : 'standard box'}) to compensate for the heavy feast you will consume.`;
  } else if (attendance === 'yes-drama') {
    verdict = `Verdict Received, ${name}! You have been assigned a seat in the VIP Gossip Section next to Aunt Subbalakshmi. Wear your heaviest Kanchipuram silk saree or gold jewelry. Looking forward to your gift: ${gift === 'saree' ? 'that recycled saree box' : 'something shiny'}.`;
  } else if (attendance === 'no-cheap') {
    verdict = `Verdict Received, ${name}! Cowardly, but acceptable. We will inspect the shagun envelope closely when it arrives. If the value is below ₹1116, you will be muted on WhatsApp status updates.`;
  } else if (attendance === 'no-honest') {
    verdict = `Verdict Received, ${name}! Honestly, we respect the afternoon nap. Your banana leaf will be cleared for the food-lovers. We'll send you photos of Bobbatlu to make you feel guilty.`;
  }

  resultDiv.innerText = verdict;
}

// Rating System
const ratingFeedback = document.getElementById('rating-feedback');
let ratings = { drama: 0, paneer: 0 };

document.querySelectorAll('.stars').forEach(starsContainer => {
  const category = starsContainer.dataset.category;
  const stars = starsContainer.querySelectorAll('.star');

  stars.forEach(star => {
    star.addEventListener('click', () => {
      const value = parseInt(star.dataset.value);
      ratings[category] = value;
      
      // Update star coloring
      stars.forEach(s => {
        const val = parseInt(s.dataset.value);
        if (val <= value) {
          s.style.opacity = '1';
          s.classList.add('active');
        } else {
          s.style.opacity = '0.3';
          s.classList.remove('active');
        }
      });
      
      // Generate Sarcastic Feedback
      updateRatingFeedback();
    });
  });
});

function updateRatingFeedback() {
  const d = ratings.drama;
  const p = ratings.paneer;
  let text = '';

  if (d > 0 && p > 0) {
    if (d >= 4 && p >= 4) {
      text = "High-speed gossip and super spicy Avakaya? You want the true Telugu experience! Bring your digestive pills.";
    } else if (d >= 4 && p < 4) {
      text = "Ah, here solely to inspect the Kanchipuram sarees and gossip about old relatives. Excellent choice.";
    } else if (d < 4 && p >= 4) {
      text = "Low gossip, high spice? Impossible. Gossip is the fuel of a Telugu wedding, and it is served hotter than the pappu!";
    } else {
      text = "Low expectations on everything. You've definitely attended many Telugu Pelli ceremonies before.";
    }
    ratingFeedback.innerText = text;
  } else {
    ratingFeedback.innerText = "Cast both ratings to receive your custom sarcasm!";
  }
}
