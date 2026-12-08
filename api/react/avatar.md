# ion-avatar

URL: https://ionicframework.com/docs/api/avatar

Version: v8

[shadow](/docs/reference/glossary#shadow)

Avatars are circular components that usually wrap an image or icon. They can be used to represent a person or an object.

Avatars can be used by themselves or inside of any element. If placed inside of an `ion-chip` or `ion-item`, the avatar will resize to fit the parent component. To position an avatar on the left or right side of an item, set the slot to `start` or `end`, respectively.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonAvatar } from '@ionic/react';

function Example() {
  return (
    <>
      <IonAvatar>
        <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
      </IonAvatar>
    </>
  );
}
export default Example;
```

## Chip Avatar

**React**

```tsx
import React from 'react';
import { IonAvatar, IonChip, IonLabel } from '@ionic/react';
function Example() {
  return (
    <>
      <IonChip>
        <IonAvatar>
          <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
        </IonAvatar>
        <IonLabel>Chip Avatar</IonLabel>
      </IonChip>
    </>
  );
}
export default Example;
```

## Item Avatar

**React**

```tsx
import React from 'react';
import { IonAvatar, IonItem, IonLabel } from '@ionic/react';
function Example() {
  return (
    <>
      <IonItem>
        <IonAvatar slot="start">
          <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
        </IonAvatar>
        <IonLabel>Item Avatar</IonLabel>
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
import { IonAvatar } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonAvatar>
        <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
      </IonAvatar>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-avatar {
  --border-radius: 4px;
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

**iOS**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the avatar and inner image |

**MD**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the avatar and inner image |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
