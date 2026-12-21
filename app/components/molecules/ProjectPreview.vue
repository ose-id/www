<script setup lang="ts">
defineProps<{
  id: string;
}>();

// 29 bars for a smooth travelling harmonic wave
const waveBars = Array.from({ length: 29 }, (_, i) => {
  const centerDist = Math.abs(i - 14) / 14;
  const baseHeight = Math.round(18 + (1 - centerDist * centerDist) * 78);
  const isAccent = i >= 10 && i <= 18;
  return {
    height: baseHeight,
    delay: `${(i * -0.11).toFixed(2)}s`,
    isAccent,
  };
});

// Seamless 35mm filmstrip sprockets per set (duplicated twice for infinite loop)
const sprocketsPerSet = Array.from({ length: 12 }, (_, i) => i);
</script>

<template>
  <!-- Lingua: vermilion acoustic wave on warm charcoal -->
  <div
    v-if="id === 'lingua'"
    class="relative w-full h-full min-h-[300px] lg:min-h-[340px] flex items-center justify-center bg-[#121110] overflow-hidden select-none"
    aria-hidden="true"
  >
    <!-- Travelling harmonic waveform -->
    <div class="relative w-full px-8 sm:px-14 flex items-center justify-center">
      <div class="absolute inset-x-0 h-px bg-[#292524]" />
      <div class="relative flex items-center justify-between w-full max-w-xs h-32">
        <span
          v-for="(bar, i) in waveBars"
          :key="i"
          class="w-[3px] rounded-full lingua-bar"
          :class="bar.isAccent ? 'bg-[#e85d3a]' : 'bg-[#a8a29e]'"
          :style="{
            height: `${bar.height}%`,
            animationDelay: bar.delay,
          }"
        />
      </div>
    </div>
  </div>

  <!-- Reel: steel-blue 35mm filmstrip continuously scrolling under fixed gate -->
  <div
    v-else-if="id === 'reel'"
    class="relative w-full h-full min-h-[300px] lg:min-h-[340px] flex items-center justify-center bg-[#0e1218] overflow-hidden select-none"
    aria-hidden="true"
  >
    <!-- Moving filmstrip band -->
    <div class="relative w-full border-y border-[#1f2a38] bg-[#131922]/70 overflow-hidden">
      <div class="reel-track flex w-[200%]">
        <div
          v-for="copy in 2"
          :key="copy"
          class="w-1/2 shrink-0"
        >
          <!-- Top sprockets -->
          <div class="flex items-center justify-around py-2 border-b border-[#1c2633]">
            <span
              v-for="s in sprocketsPerSet"
              :key="`t-${copy}-${s}`"
              class="w-3 h-2 rounded-[1px] border border-[#2b3b50] bg-[#0e1218]"
            />
          </div>

          <!-- Frames -->
          <div class="grid grid-cols-3 divide-x divide-[#1f2a38]">
            <div
              v-for="f in 3"
              :key="`f-${copy}-${f}`"
              class="aspect-4/3 flex items-center justify-center bg-[#0f141c]"
            >
              <span class="font-mono text-[10px] tracking-[0.18em] text-[#2b3b50]">
                0{{ f }}
              </span>
            </div>
          </div>

          <!-- Bottom sprockets -->
          <div class="flex items-center justify-around py-2 border-t border-[#1c2633]">
            <span
              v-for="s in sprocketsPerSet"
              :key="`b-${copy}-${s}`"
              class="w-3 h-2 rounded-[1px] border border-[#2b3b50] bg-[#0e1218]"
            />
          </div>
        </div>
      </div>

      <!-- Fixed center optical gate -->
      <div class="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[34%] border-x border-[#4f9cf9]/60 flex items-center justify-center">
        <div class="relative w-12 h-12">
          <span class="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#4f9cf9]" />
          <span class="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#4f9cf9]" />
          <span class="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#4f9cf9]" />
          <span class="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#4f9cf9]" />
          <span class="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-[#4f9cf9]/80" />
          <span class="absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-[#4f9cf9]/80" />
        </div>
      </div>
    </div>
  </div>

  <!-- Booth: analog darkroom crimson dual viewfinder with alternating shutter capture -->
  <div
    v-else-if="id === 'booth'"
    class="relative w-full h-full min-h-[300px] lg:min-h-[340px] flex items-center justify-center bg-[#141010] overflow-hidden select-none"
    aria-hidden="true"
  >
    <!-- Split contact sheet frames -->
    <div class="grid grid-cols-2 gap-4 w-full max-w-xs px-6">
      <div
        v-for="frame in 2"
        :key="frame"
        class="relative aspect-3/4 border border-[#332424] bg-[#1a1414] flex items-center justify-center overflow-hidden"
      >
        <!-- Subtle shutter exposure sweep -->
        <div
          class="absolute inset-0 bg-[#f5ebe6] booth-flash"
          :style="{ animationDelay: frame === 1 ? '0s' : '2.2s' }"
        />

        <!-- Registration marks -->
        <span
          class="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l booth-corner"
          :style="{ animationDelay: frame === 1 ? '0s' : '2.2s' }"
        />
        <span
          class="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r booth-corner"
          :style="{ animationDelay: frame === 1 ? '0s' : '2.2s' }"
        />
        <span
          class="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l booth-corner"
          :style="{ animationDelay: frame === 1 ? '0s' : '2.2s' }"
        />
        <span
          class="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r booth-corner"
          :style="{ animationDelay: frame === 1 ? '0s' : '2.2s' }"
        />

        <!-- Aperture ring -->
        <div
          class="relative w-12 h-12 rounded-full border border-[#523939] flex items-center justify-center booth-ring"
          :style="{ animationDelay: frame === 1 ? '0s' : '2.2s' }"
        >
          <span class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-px bg-[#e05252]" />
          <div class="w-2 h-2 rounded-full bg-[#e05252]" />
        </div>
      </div>
    </div>
  </div>

  <!-- Fallback -->
  <div
    v-else
    class="w-full h-full min-h-[300px] flex items-center justify-center text-neutral-600 bg-neutral-950 font-mono text-xs uppercase tracking-widest"
  >
    Coming Soon
  </div>
</template>

<style scoped>
/* Lingua: travelling harmonic wave */
@keyframes lingua-wave {
  0%, 100% {
    transform: scaleY(0.32);
    opacity: 0.45;
  }
  50% {
    transform: scaleY(1);
    opacity: 1;
  }
}

.lingua-bar {
  transform-origin: center;
  animation: lingua-wave 1.8s ease-in-out infinite;
  will-change: transform, opacity;
}

/* Reel: seamless horizontal 35mm transport */
@keyframes reel-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.reel-track {
  animation: reel-scroll 10s linear infinite;
  will-change: transform;
}

/* Booth: alternating darkroom shutter & aperture capture */
@keyframes booth-flash {
  0%, 6%, 100% {
    opacity: 0;
  }
  2% {
    opacity: 0.18;
  }
}

@keyframes booth-ring {
  0%, 100% {
    transform: scale(1) rotate(0deg);
    border-color: #523939;
  }
  12% {
    transform: scale(0.84) rotate(24deg);
    border-color: #e05252;
  }
  30% {
    transform: scale(1) rotate(24deg);
    border-color: #523939;
  }
}

@keyframes booth-corner {
  0%, 100% {
    border-color: #6b4b4b;
  }
  6%, 22% {
    border-color: #e05252;
  }
}

.booth-flash {
  opacity: 0;
  animation: booth-flash 4.4s ease-out infinite;
  pointer-events: none;
}

.booth-ring {
  animation: booth-ring 4.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

.booth-corner {
  border-color: #6b4b4b;
  animation: booth-corner 4.4s ease-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .lingua-bar,
  .reel-track,
  .booth-flash,
  .booth-ring,
  .booth-corner {
    animation: none;
  }
}
</style>
