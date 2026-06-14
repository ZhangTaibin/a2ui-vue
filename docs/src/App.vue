<script setup>
import { renderMarkdown } from '@a2ui/markdown-it';
import {
  A2uiSurface,
  basicCatalog,
  provideMarkdownRenderer,
  useSurfaces,
} from '@taibin/a2ui-vue';
import { onMounted, onUnmounted, shallowRef } from 'vue';

const agentMessages = shallowRef([]);

provideMarkdownRenderer(renderMarkdown);

const surfaces = useSurfaces(basicCatalog, agentMessages);

// Simulate streaming output messages - split into independent messages
const sampleAgentMessages = [
  // 1. First, create surface
  {
    version: 'v0.9',
    createSurface: { surfaceId: 'main-chat', catalogId: basicCatalog.id },
  },
  // 2. Create root component Card
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'root',
          component: 'Card',
          child: 'main-column',
        },
      ],
    },
  },
  // 3. Create main layout Column
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'main-column',
          component: 'Column',
          children: [
            'header-row',
            'image',
            'greeting-text',
            'subtext',
            'divider',
            'button-row',
          ],
          align: 'center',
        },
      ],
    },
  },
  // 4. Create header-row
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'header-row',
          component: 'Row',
          children: ['icon', 'header-text'],
          align: 'center',
          justify: 'center',
        },
      ],
    },
  },
  // 5. Create icon and header-text
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'icon',
          component: 'Icon',
          name: 'favorite',
        },
        {
          id: 'header-text',
          component: 'Text',
          text: 'Welcome Message',
          variant: 'h3',
        },
      ],
    },
  },
  // 6. Create image
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'image',
          component: 'Image',
          url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
          fit: 'cover',
          variant: 'mediumFeature',
        },
      ],
    },
  },
  // 7. Create greeting-text
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'greeting-text',
          component: 'Text',
          text: 'Hello, welcome to A2UI!',
          variant: 'h2',
        },
      ],
    },
  },
  // 8. Create subtext
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'subtext',
          component: 'Text',
          text: 'This stylish greeting card includes an image, icon, and a button with an action.',
          variant: 'body',
        },
      ],
    },
  },
  // 9. Create divider
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'divider',
          component: 'Divider',
          axis: 'horizontal',
        },
      ],
    },
  },
  // 10. Create button-row
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'button-row',
          component: 'Row',
          children: ['ok-button'],
          justify: 'center',
        },
      ],
    },
  },
  // 11. Create button text and button
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'main-chat',
      components: [
        {
          id: 'ok-button-text',
          component: 'Text',
          text: 'OK',
        },
        {
          id: 'ok-button',
          component: 'Button',
          child: 'ok-button-text',
          action: {
            event: {
              name: 'okClicked',
            },
          },
        },
      ],
    },
  },
];

// Simulate streaming output: append each message every 300ms
let messageIndex = 0;
/** @type {ReturnType<typeof setInterval> | null} */
let streamTimer = null;

const startStreamSimulation = () => {
  if (streamTimer) return;

  streamTimer = setInterval(() => {
    if (messageIndex >= sampleAgentMessages.length) {
      if (streamTimer) {
        clearInterval(streamTimer);
        streamTimer = null;
      }
      return;
    }

    // Append new message to array
    agentMessages.value = [
      ...agentMessages.value,
      sampleAgentMessages[messageIndex],
    ];
    messageIndex++;
  }, 1000);
};

onMounted(() => {
  startStreamSimulation();
});

onUnmounted(() => {
  if (streamTimer) {
    clearInterval(streamTimer);
    streamTimer = null;
  }
});
</script>

<template>
  <div className="a2ui-container">
    <div v-if="!surfaces.length">Waiting for agent...</div>
    <A2uiSurface
      v-for="surface in surfaces"
      :key="surface.id"
      :surface="surface"
    />
  </div>
</template>
