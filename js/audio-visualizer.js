/**
 * CARE OS AI — Audio Waveform & Speech Visualizer
 * ================================================
 * Generates an animated, responsive sound wave visualizer for Mr.Doc.
 * - Idling: Gentle undulating resting wave
 * - Speaking: Dynamic vocal frequency equalizer with speech cadence
 * - Listening: Pulsing acoustic microphone capture wave
 */

(function () {
  'use strict';

  let containerEl = null;
  let barElements = [];
  let isSpeaking = false;
  let isListening = false;
  let animId = null;
  let phase = 0;

  const BAR_COUNT = 16;

  function init(container) {
    if (!container) return;
    containerEl = container;
    containerEl.className = 'ai-waveform-container';
    containerEl.innerHTML = '';

    barElements = [];
    for (let i = 0; i < BAR_COUNT; i++) {
      const bar = document.createElement('div');
      bar.className = 'waveform-bar';
      containerEl.appendChild(bar);
      barElements.push(bar);
    }

    if (animId) cancelAnimationFrame(animId);
    animate();
  }

  function setSpeaking(active) {
    isSpeaking = !!active;
    if (isSpeaking) isListening = false;
    updateStateClasses();
  }

  function setListening(active) {
    isListening = !!active;
    if (isListening) isSpeaking = false;
    updateStateClasses();
  }

  function updateStateClasses() {
    if (!containerEl) return;
    containerEl.classList.toggle('is-speaking', isSpeaking);
    containerEl.classList.toggle('is-listening', isListening);
  }

  function animate() {
    animId = requestAnimationFrame(animate);
    phase += 0.08;

    barElements.forEach((bar, i) => {
      let height = 6;

      if (isSpeaking) {
        // High-energy voice frequency simulation
        const freq1 = Math.sin(phase * 2.5 + i * 0.45);
        const freq2 = Math.cos(phase * 1.8 - i * 0.3);
        const centerWeight = 1 - Math.abs((i - BAR_COUNT / 2) / (BAR_COUNT / 2)) * 0.4;
        const raw = Math.abs(freq1 * 0.6 + freq2 * 0.4) * centerWeight;
        height = 6 + raw * 28;
      } else if (isListening) {
        // Rhythmic pulsing acoustic wave
        const wave = Math.sin(phase * 1.8 + i * 0.5);
        height = 8 + (wave + 1) * 8;
      } else {
        // Gentle resting breath wave
        const idleWave = Math.sin(phase * 0.8 + i * 0.35);
        height = 4 + (idleWave + 1) * 3;
      }

      bar.style.height = `${Math.max(4, Math.min(36, height))}px`;
    });
  }

  window.AudioVisualizer = {
    init,
    setSpeaking,
    setListening
  };
})();
