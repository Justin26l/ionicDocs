# ion-icon

URL: https://ionicframework.com/docs/api/icon

Version: v9

Icon is a universal container for displaying icons. While [Ionicons](https://ionic.io/ionicons) is included by default with all Ionic Framework applications, the component can display Ionicons, custom SVGs, font-based icon libraries, and other icon systems. It provides consistent styling and sizing regardless of where an icon comes from.

For Ionicons documentation, refer to [ionic.io/ionicons](https://ionic.io/ionicons).

## Basic Usage

**Vue**

```vue
<template>
  <ion-icon :icon="logoIonic"></ion-icon>
  <ion-icon :icon="logoIonic" size="large"></ion-icon>
  <ion-icon :icon="logoIonic" color="primary"></ion-icon>
  <ion-icon :icon="logoIonic" size="large" color="primary"></ion-icon>
</template>

<script setup lang="ts">
import { IonIcon } from '@ionic/vue';
import { logoIonic } from 'ionicons/icons';
</script>
```

## Font Icons

Font-based icons from libraries such as Font Awesome, Bootstrap Icons, Remix Icons, and Phosphor Icons can be displayed by slotting them into Icon.

**Vue · `src/components/Example.vue`**

```vue
<template>
  <h2>Font Awesome Icons</h2>
  <div class="row">
    <ion-icon color="primary">
      <i class="fas fa-house"></i>
    </ion-icon>
    <ion-icon color="secondary">
      <i class="fas fa-heart"></i>
    </ion-icon>
    <ion-icon color="tertiary">
      <i class="fas fa-star"></i>
    </ion-icon>
    <ion-icon color="success">
      <i class="fas fa-circle-check"></i>
    </ion-icon>
    <ion-icon color="warning">
      <i class="fas fa-triangle-exclamation"></i>
    </ion-icon>
    <ion-icon color="danger">
      <i class="fas fa-trash"></i>
    </ion-icon>
  </div>
  <div class="row">
    <ion-button size="small" fill="outline">
      <ion-icon slot="start">
        <i class="fas fa-house"></i>
      </ion-icon>
      Home
    </ion-button>
    <ion-button size="small" fill="outline" color="tertiary">
      <ion-icon slot="start">
        <i class="fas fa-star"></i>
      </ion-icon>
      Save
    </ion-button>
    <ion-button size="small" fill="outline" color="danger">
      <ion-icon slot="start">
        <i class="fas fa-trash"></i>
      </ion-icon>
      Trash
    </ion-button>
  </div>

  <h2>Bootstrap Icons</h2>
  <div class="row">
    <ion-icon color="primary">
      <i class="bi bi-house-fill"></i>
    </ion-icon>
    <ion-icon color="secondary">
      <i class="bi bi-heart-fill"></i>
    </ion-icon>
    <ion-icon color="tertiary">
      <i class="bi bi-star-fill"></i>
    </ion-icon>
    <ion-icon color="success">
      <i class="bi bi-check-circle-fill"></i>
    </ion-icon>
    <ion-icon color="warning">
      <i class="bi bi-exclamation-triangle-fill"></i>
    </ion-icon>
    <ion-icon color="danger">
      <i class="bi bi-trash-fill"></i>
    </ion-icon>
  </div>
  <div class="row">
    <ion-button size="small" fill="outline">
      <ion-icon slot="start">
        <i class="bi bi-house-fill"></i>
      </ion-icon>
      Home
    </ion-button>
    <ion-button size="small" fill="outline" color="tertiary">
      <ion-icon slot="start">
        <i class="bi bi-star-fill"></i>
      </ion-icon>
      Save
    </ion-button>
    <ion-button size="small" fill="outline" color="danger">
      <ion-icon slot="start">
        <i class="bi bi-trash-fill"></i>
      </ion-icon>
      Trash
    </ion-button>
  </div>

  <h2>Remix Icons</h2>
  <div class="row">
    <ion-icon color="primary">
      <i class="ri-home-fill"></i>
    </ion-icon>
    <ion-icon color="secondary">
      <i class="ri-heart-fill"></i>
    </ion-icon>
    <ion-icon color="tertiary">
      <i class="ri-star-fill"></i>
    </ion-icon>
    <ion-icon color="success">
      <i class="ri-checkbox-circle-fill"></i>
    </ion-icon>
    <ion-icon color="warning">
      <i class="ri-alert-fill"></i>
    </ion-icon>
    <ion-icon color="danger">
      <i class="ri-delete-bin-fill"></i>
    </ion-icon>
  </div>
  <div class="row">
    <ion-button size="small" fill="outline">
      <ion-icon slot="start">
        <i class="ri-home-fill"></i>
      </ion-icon>
      Home
    </ion-button>
    <ion-button size="small" fill="outline" color="tertiary">
      <ion-icon slot="start">
        <i class="ri-star-fill"></i>
      </ion-icon>
      Save
    </ion-button>
    <ion-button size="small" fill="outline" color="danger">
      <ion-icon slot="start">
        <i class="ri-delete-bin-fill"></i>
      </ion-icon>
      Trash
    </ion-button>
  </div>

  <h2>Phosphor Icons</h2>
  <div class="row">
    <ion-icon color="primary">
      <i class="ph-fill ph-house"></i>
    </ion-icon>
    <ion-icon color="secondary">
      <i class="ph-fill ph-heart"></i>
    </ion-icon>
    <ion-icon color="tertiary">
      <i class="ph-fill ph-star"></i>
    </ion-icon>
    <ion-icon color="success">
      <i class="ph-fill ph-check-circle"></i>
    </ion-icon>
    <ion-icon color="warning">
      <i class="ph-fill ph-warning"></i>
    </ion-icon>
    <ion-icon color="danger">
      <i class="ph-fill ph-trash"></i>
    </ion-icon>
  </div>
  <div class="row">
    <ion-button size="small" fill="outline">
      <ion-icon slot="start">
        <i class="ph-fill ph-house"></i>
      </ion-icon>
      Home
    </ion-button>
    <ion-button size="small" fill="outline" color="tertiary">
      <ion-icon slot="start">
        <i class="ph-fill ph-star"></i>
      </ion-icon>
      Save
    </ion-button>
    <ion-button size="small" fill="outline" color="danger">
      <ion-icon slot="start">
        <i class="ph-fill ph-trash"></i>
      </ion-icon>
      Trash
    </ion-button>
  </div>
</template>

<script setup lang="ts">
import { IonButton, IonIcon } from '@ionic/vue';
</script>

<style scoped>
.row {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.row > ion-icon {
  font-size: 24px;
}
</style>
```

**Vue · `src/main.ts`**

```ts
import { createApp } from 'vue';
import { IonicVue } from '@ionic/vue';

import App from './App.vue';

/* Core CSS required for Ionic components to work properly */
import '@ionic/vue/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';

/**
 * Ionic Dark Palette
 * -----------------------------------------------------
 * For more information, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

// import '@ionic/vue/css/palettes/dark.always.css';
// import '@ionic/vue/css/palettes/dark.class.css';
import '@ionic/vue/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

/* Font Awesome Icons */
import '@fortawesome/fontawesome-free/css/all.min.css';

/* Bootstrap Icons */
import 'bootstrap-icons/font/bootstrap-icons.css';

/* Remix Icon */
import 'remixicon/fonts/remixicon.css';

/* Phosphor Icons */
import '@phosphor-icons/web/fill/style.css';

createApp(App).use(IonicVue).mount('#app');
```

## Custom SVGs

Custom SVGs can be displayed with Icon in two ways: by loading an external SVG file using the `src` property or by slotting SVG content directly into the component.

**Vue**

```vue
<template>
  <h2>External SVG Files</h2>
  <div class="row">
    <ion-icon src="https://ionicframework.com/docs/img/demos/home.svg" color="primary"></ion-icon>
    <ion-icon src="https://ionicframework.com/docs/img/demos/star.svg" color="tertiary"></ion-icon>
    <ion-icon src="https://ionicframework.com/docs/img/demos/trash.svg" color="danger"></ion-icon>
  </div>

  <h2>Inline SVG Content</h2>
  <div class="row">
    <ion-icon color="primary">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    </ion-icon>
    <ion-icon color="tertiary">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2l-2.81 6.63L2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    </ion-icon>
    <ion-icon color="danger">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-9l-1 1H5v2h14V4z" />
      </svg>
    </ion-icon>
  </div>
</template>

<script setup lang="ts">
import { IonIcon } from '@ionic/vue';
</script>

<style scoped>
.row {
  display: flex;
  gap: 12px;
}

.row > ion-icon {
  font-size: 32px;
}
</style>
```

## Accessibility

Icons that are purely decorative content should have <code>aria-hidden="true"</code>. This will not visually hide the icon, but it will hide the element from assistive technology.

```html
<!-- Ionicon -->
<ion-icon name="heart" aria-hidden="true"></ion-icon>

<!-- Font-based icon -->
<ion-icon aria-hidden="true">
  <i class="fas fa-heart"></i>
</ion-icon>
```

If the icon is interactive, it should have alternate text defined by adding an <code>aria-label</code>.

```html
<!-- Ionicon -->
<ion-icon name="heart" aria-label="Favorite"></ion-icon>

<!-- Font-based icon -->
<ion-icon aria-label="Favorite">
  <i class="fas fa-heart"></i>
</ion-icon>
```

Alternatively, if the icon is inside of another element that it is describing, that element should have the <code>aria-label</code> added to it, and the icon should be hidden using <code>aria-hidden</code>.

```html
<!-- Ionicon -->
<ion-button aria-label="Favorite">
  <ion-icon name="heart" aria-hidden="true"></ion-icon>
</ion-button>

<!-- Font-based icon -->
<ion-button aria-label="Favorite">
  <ion-icon aria-hidden="true">
    <i class="fas fa-heart"></i>
  </ion-icon>
</ion-button>
```
