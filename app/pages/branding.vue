<script setup lang="ts">
const logos = [
  {
    label: 'Dark Mode',
    src: '/img/logo.png',
    alt: 'OSE Logo (Dark Mode)',
    filename: 'ose-logo-dark.png',
    buttonText: 'Download Dark Logo (PNG)',
  },
  {
    label: 'Light Mode',
    src: '/img/logo-light.png',
    alt: 'OSE Logo (Light Mode)',
    filename: 'ose-logo-light.png',
    buttonText: 'Download Light Logo (PNG)',
  },
];

function downloadLogo(src: string, filename: string) {
  const link = document.createElement('a');
  link.href = src;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
</script>

<template>
  <div class="py-24 min-h-[60vh] flex flex-col items-center justify-center">
    <section class="container mx-auto px-4 text-center space-y-12">
      <div class="space-y-4">
        <Badge variant="outline" class="rounded-full px-4 py-1.5 text-sm border-neutral-700 text-neutral-300 font-normal">
          Assets
        </Badge>
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl text-neutral-50">
          Brand Assets
        </h1>
        <p class="text-neutral-400 max-w-xl mx-auto">
          Official OSE logos and assets for use in your projects or media coverage.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <div v-for="logo in logos" :key="logo.filename" class="space-y-6">
          <div class="space-y-3">
            <div class="p-12 bg-neutral-900/30 border border-neutral-800 rounded-2xl flex items-center justify-center">
              <NuxtImg :src="logo.src" :alt="logo.alt" class="h-32 w-auto mx-auto" />
            </div>
            <div class="space-y-1">
              <p class="text-sm font-medium text-neutral-200">
                {{ logo.label }}
              </p>
              <p class="text-sm text-neutral-500">
                300 x 300 px
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="lg"
            class="rounded-full px-8 border-neutral-700 hover:bg-neutral-800 hover:border-neutral-600 transition-colors"
            @click="downloadLogo(logo.src, logo.filename)"
          >
            {{ logo.buttonText }}
          </Button>
        </div>
      </div>
    </section>
  </div>
</template>
