# ion-icon

URL: https://ionicframework.com/docs/api/icon

Version: v9

Icon is a universal container for displaying icons. While [Ionicons](https://ionic.io/ionicons) is included by default with all Ionic Framework applications, the component can display Ionicons, custom SVGs, font-based icon libraries, and other icon systems. It provides consistent styling and sizing regardless of where an icon comes from.

For Ionicons documentation, refer to [ionic.io/ionicons](https://ionic.io/ionicons).

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonIcon } from '@ionic/react';
import { logoIonic } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonIcon icon={logoIonic}></IonIcon>
      <IonIcon icon={logoIonic} size="large"></IonIcon>
      <IonIcon icon={logoIonic} color="primary"></IonIcon>
      <IonIcon icon={logoIonic} size="large" color="primary"></IonIcon>
    </>
  );
}
export default Example;
```

## Font Icons

Font-based icons from libraries such as Font Awesome, Bootstrap Icons, Remix Icons, and Phosphor Icons can be displayed by slotting them into Icon.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonButton, IonIcon } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <h2>Font Awesome Icons</h2>
      <div className="row">
        <IonIcon color="primary">
          <i className="fas fa-house"></i>
        </IonIcon>
        <IonIcon color="secondary">
          <i className="fas fa-heart"></i>
        </IonIcon>
        <IonIcon color="tertiary">
          <i className="fas fa-star"></i>
        </IonIcon>
        <IonIcon color="success">
          <i className="fas fa-circle-check"></i>
        </IonIcon>
        <IonIcon color="warning">
          <i className="fas fa-triangle-exclamation"></i>
        </IonIcon>
        <IonIcon color="danger">
          <i className="fas fa-trash"></i>
        </IonIcon>
      </div>
      <div className="row">
        <IonButton size="small" fill="outline">
          <IonIcon slot="start">
            <i className="fas fa-house"></i>
          </IonIcon>
          Home
        </IonButton>
        <IonButton size="small" fill="outline" color="tertiary">
          <IonIcon slot="start">
            <i className="fas fa-star"></i>
          </IonIcon>
          Save
        </IonButton>
        <IonButton size="small" fill="outline" color="danger">
          <IonIcon slot="start">
            <i className="fas fa-trash"></i>
          </IonIcon>
          Trash
        </IonButton>
      </div>

      <h2>Bootstrap Icons</h2>
      <div className="row">
        <IonIcon color="primary">
          <i className="bi bi-house-fill"></i>
        </IonIcon>
        <IonIcon color="secondary">
          <i className="bi bi-heart-fill"></i>
        </IonIcon>
        <IonIcon color="tertiary">
          <i className="bi bi-star-fill"></i>
        </IonIcon>
        <IonIcon color="success">
          <i className="bi bi-check-circle-fill"></i>
        </IonIcon>
        <IonIcon color="warning">
          <i className="bi bi-exclamation-triangle-fill"></i>
        </IonIcon>
        <IonIcon color="danger">
          <i className="bi bi-trash-fill"></i>
        </IonIcon>
      </div>
      <div className="row">
        <IonButton size="small" fill="outline">
          <IonIcon slot="start">
            <i className="bi bi-house-fill"></i>
          </IonIcon>
          Home
        </IonButton>
        <IonButton size="small" fill="outline" color="tertiary">
          <IonIcon slot="start">
            <i className="bi bi-star-fill"></i>
          </IonIcon>
          Save
        </IonButton>
        <IonButton size="small" fill="outline" color="danger">
          <IonIcon slot="start">
            <i className="bi bi-trash-fill"></i>
          </IonIcon>
          Trash
        </IonButton>
      </div>

      <h2>Remix Icons</h2>
      <div className="row">
        <IonIcon color="primary">
          <i className="ri-home-fill"></i>
        </IonIcon>
        <IonIcon color="secondary">
          <i className="ri-heart-fill"></i>
        </IonIcon>
        <IonIcon color="tertiary">
          <i className="ri-star-fill"></i>
        </IonIcon>
        <IonIcon color="success">
          <i className="ri-checkbox-circle-fill"></i>
        </IonIcon>
        <IonIcon color="warning">
          <i className="ri-alert-fill"></i>
        </IonIcon>
        <IonIcon color="danger">
          <i className="ri-delete-bin-fill"></i>
        </IonIcon>
      </div>
      <div className="row">
        <IonButton size="small" fill="outline">
          <IonIcon slot="start">
            <i className="ri-home-fill"></i>
          </IonIcon>
          Home
        </IonButton>
        <IonButton size="small" fill="outline" color="tertiary">
          <IonIcon slot="start">
            <i className="ri-star-fill"></i>
          </IonIcon>
          Save
        </IonButton>
        <IonButton size="small" fill="outline" color="danger">
          <IonIcon slot="start">
            <i className="ri-delete-bin-fill"></i>
          </IonIcon>
          Trash
        </IonButton>
      </div>

      <h2>Phosphor Icons</h2>
      <div className="row">
        <IonIcon color="primary">
          <i className="ph-fill ph-house"></i>
        </IonIcon>
        <IonIcon color="secondary">
          <i className="ph-fill ph-heart"></i>
        </IonIcon>
        <IonIcon color="tertiary">
          <i className="ph-fill ph-star"></i>
        </IonIcon>
        <IonIcon color="success">
          <i className="ph-fill ph-check-circle"></i>
        </IonIcon>
        <IonIcon color="warning">
          <i className="ph-fill ph-warning"></i>
        </IonIcon>
        <IonIcon color="danger">
          <i className="ph-fill ph-trash"></i>
        </IonIcon>
      </div>
      <div className="row">
        <IonButton size="small" fill="outline">
          <IonIcon slot="start">
            <i className="ph-fill ph-house"></i>
          </IonIcon>
          Home
        </IonButton>
        <IonButton size="small" fill="outline" color="tertiary">
          <IonIcon slot="start">
            <i className="ph-fill ph-star"></i>
          </IonIcon>
          Save
        </IonButton>
        <IonButton size="small" fill="outline" color="danger">
          <IonIcon slot="start">
            <i className="ph-fill ph-trash"></i>
          </IonIcon>
          Trash
        </IonButton>
      </div>
    </>
  );
}

export default Example;
```

**React · `src/main.css`**

```css
.row {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.row > ion-icon {
  font-size: 24px;
}
```

**React · `src/App.tsx`**

```tsx
import React from 'react';
import { setupIonicReact, IonApp, IonContent } from '@ionic/react';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Palette
 * -----------------------------------------------------
 * For more information, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

// import '@ionic/react/css/palettes/dark.always.css';
// import '@ionic/react/css/palettes/dark.class.css';
import '@ionic/react/css/palettes/dark.system.css';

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

import Example from './main';

setupIonicReact();

export default function App() {
  return (
    <IonApp>
      <IonContent className="ion-padding">
        <Example />
      </IonContent>
    </IonApp>
  );
}
```

## Custom SVGs

Custom SVGs can be displayed with Icon in two ways: by loading an external SVG file using the `src` property or by slotting SVG content directly into the component.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonIcon } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <h2>External SVG Files</h2>
      <div className="row">
        <IonIcon src="https://ionicframework.com/docs/img/demos/home.svg" color="primary"></IonIcon>
        <IonIcon src="https://ionicframework.com/docs/img/demos/star.svg" color="tertiary"></IonIcon>
        <IonIcon src="https://ionicframework.com/docs/img/demos/trash.svg" color="danger"></IonIcon>
      </div>

      <h2>Inline SVG Content</h2>
      <div className="row">
        <IonIcon color="primary">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </svg>
        </IonIcon>
        <IonIcon color="tertiary">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2l-2.81 6.63L2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        </IonIcon>
        <IonIcon color="danger">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-9l-1 1H5v2h14V4z" />
          </svg>
        </IonIcon>
      </div>
    </>
  );
}

export default Example;
```

**React · `src/main.css`**

```css
.row {
  display: flex;
  gap: 12px;
}

.row > ion-icon {
  font-size: 32px;
}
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
