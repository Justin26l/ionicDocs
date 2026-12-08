# ion-thumbnail

URL: https://ionicframework.com/docs/api/thumbnail

Version: v8

[shadow](/docs/reference/glossary#shadow)

Thumbnails are square components that usually wrap an image or icon. They can be used to make it easier to display a group of larger images or provide a preview of the full-size image.

Thumbnails can be used by themselves or inside of any element. If placed inside of an `ion-item`, the thumbnail will resize to fit the parent component. To position a thumbnail on the left or right side of an item, set the slot to `start` or `end`, respectively.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonThumbnail } from '@ionic/react';

function Example() {
  return (
    <>
      <IonThumbnail>
        <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/thumbnail.svg" />
      </IonThumbnail>
    </>
  );
}
export default Example;
```

## Item Thumbnails

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel, IonThumbnail } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItem>
        <IonThumbnail slot="start">
          <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/thumbnail.svg" />
        </IonThumbnail>
        <IonLabel>Item Thumbnail</IonLabel>
      </IonItem>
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
import { IonThumbnail } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonThumbnail>
        <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/thumbnail.svg" />
      </IonThumbnail>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-thumbnail {
  --size: 140px;
  --border-radius: 14px;
}
```

## Properties

No properties available for this component.

## Events

No events available for this component.

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the thumbnail |
| `--size` | Size of the thumbnail |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
