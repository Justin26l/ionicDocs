# ion-skeleton-text

URL: https://ionicframework.com/docs/api/skeleton-text

Version: v8

[shadow](/docs/reference/glossary#shadow)

Skeleton Text is a component for rendering placeholder content. The element will render a gray block at the specified width.

## Basic Usage

**React**

```tsx
import React, { useState } from 'react';
import {
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonSkeletonText,
  IonThumbnail,
} from '@ionic/react';
import { musicalNotes } from 'ionicons/icons';
function Example() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {loaded && (
        <IonList>
          <IonListHeader>Albums</IonListHeader>
          <IonItem>
            <IonThumbnail slot="start">
              <IonIcon style={{ width: '100%', height: '100%' }} icon={musicalNotes}></IonIcon>
            </IonThumbnail>
            <IonLabel>
              <h3>Abbey Road</h3>
              <p>The Beatles</p>
              <p>1969</p>
            </IonLabel>
          </IonItem>
        </IonList>
      )}
      {!loaded && (
        <IonList>
          <IonListHeader>
            <IonSkeletonText animated={true} style={{ width: '80px' }}></IonSkeletonText>
          </IonListHeader>
          <IonItem>
            <IonThumbnail slot="start">
              <IonSkeletonText animated={true}></IonSkeletonText>
            </IonThumbnail>
            <IonLabel>
              <h3>
                <IonSkeletonText animated={true} style={{ width: '80%' }}></IonSkeletonText>
              </h3>
              <p>
                <IonSkeletonText animated={true} style={{ width: '60%' }}></IonSkeletonText>
              </p>
              <p>
                <IonSkeletonText animated={true} style={{ width: '30%' }}></IonSkeletonText>
              </p>
            </IonLabel>
          </IonItem>
        </IonList>
      )}
      <IonButton onClick={() => setLoaded(!loaded)}>Toggle</IonButton>
    </>
  );
}
export default Example;
```

## Theming

### CSS Custom Properties

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonItem, IonLabel, IonList, IonListHeader, IonSkeletonText, IonThumbnail } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonList>
      <IonListHeader>
        <IonSkeletonText animated={true} style={{ width: '80px' }}></IonSkeletonText>
      </IonListHeader>
      <IonItem>
        <IonThumbnail slot="start">
          <IonSkeletonText animated={true}></IonSkeletonText>
        </IonThumbnail>
        <IonLabel>
          <h3>
            <IonSkeletonText animated={true} style={{ width: '80%' }}></IonSkeletonText>
          </h3>
          <p>
            <IonSkeletonText animated={true} style={{ width: '60%' }}></IonSkeletonText>
          </p>
          <p>
            <IonSkeletonText animated={true} style={{ width: '30%' }}></IonSkeletonText>
          </p>
        </IonLabel>
      </IonItem>
    </IonList>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-skeleton-text {
  --border-radius: 9999px;
  --background: rgba(188, 0, 255, 0.065);
  --background-rgb: 188, 0, 255;
}
```

## Properties

### animated

| | |
| --- | --- |
| **Description** | If `true`, the skeleton text will animate. |
| **Attribute** | `animated` |
| **Type** | `boolean` |
| **Default** | `false` |

## Events

No events available for this component.

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

| Name | Description |
| --- | --- |
| `--background` | Background of the skeleton text |
| `--background-rgb` | Background of the skeleton text in rgb format |
| `--border-radius` | Border radius of the skeleton text |

## Slots

No slots available for this component.
