# ion-progress-bar

URL: https://ionicframework.com/docs/api/progress-bar

Version: v8

[shadow](/docs/reference/glossary#shadow)

Progress bars inform users about the status of ongoing processes, such as loading an app, submitting a form, or saving updates. There are two types of progress bars: `determinate` and `indeterminate`.

## Determinate

Determinate is the default type. It should be used when the percentage of an operation is known. The progress is represented by setting the `value` property. This can be used to show the progress increasing from 0 to 100% of the track.

**React**

```tsx
import React, { useEffect, useState } from 'react';
import { IonProgressBar } from '@ionic/react';

function Example() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prevProgress) => prevProgress + 0.01);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  if (progress > 1) {
    setTimeout(() => {
      setProgress(0);
    }, 1000);
  }

  return <IonProgressBar value={progress}></IonProgressBar>;
}
export default Example;
```

### Buffer

If the `buffer` property is set, a buffer stream will show with animated circles to indicate activity. The value of the `buffer` property will also be represented by how much visible track there is. If the value of `buffer` is less than the `value` property, there will be no visible track. If `buffer` is equal to `1` then the buffer stream will be hidden.

**React**

```tsx
import React, { useEffect, useState } from 'react';
import { IonProgressBar } from '@ionic/react';

function Example() {
  const [buffer, setBuffer] = useState(0.06);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuffer((prevBuffer) => prevBuffer + 0.06);
      setProgress((prevProgress) => prevProgress + 0.06);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (progress > 1) {
    setTimeout(() => {
      setBuffer(0.06);
      setProgress(0);
    }, 1000);
  }

  return <IonProgressBar buffer={buffer} value={progress}></IonProgressBar>;
}
export default Example;
```

## Indeterminate

The indeterminate type should be used when it is unknown how long the process will take. The progress bar is not tied to the `value`, instead it continually slides along the track until the process is complete.

**React**

```tsx
import React from 'react';
import { IonProgressBar } from '@ionic/react';

function Example() {
  return <IonProgressBar type="indeterminate"></IonProgressBar>;
}
export default Example;
```

## Progress Bars in Toolbars

{/* Reuse the playground from the Toolbar directory */}

**React**

```tsx
import React from 'react';
import { IonHeader, IonProgressBar, IonTitle, IonToolbar } from '@ionic/react';

function Example() {
  return (
    <IonHeader>
      <IonToolbar>
        <IonTitle>Toolbar</IonTitle>
        <IonProgressBar type="indeterminate"></IonProgressBar>
      </IonToolbar>
    </IonHeader>
  );
}
export default Example;
```

## Theming

### Colors

**React**

```tsx
import React from 'react';
import { IonProgressBar } from '@ionic/react';

function Example() {
  return (
    <>
      <IonProgressBar type="indeterminate" color="primary"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="secondary"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="tertiary"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="success"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="warning"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="danger"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="light"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="medium"></IonProgressBar>
      <IonProgressBar type="indeterminate" color="dark"></IonProgressBar>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonProgressBar } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonProgressBar value={0.25} buffer={0.5}></IonProgressBar>
      <IonProgressBar type="indeterminate"></IonProgressBar>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-progress-bar {
  --background: #f3e895;
  --progress-background: #09c567;
}
```

### CSS Shadow Parts

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonProgressBar } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonProgressBar value={0.25} buffer={0.5}></IonProgressBar>
      <IonProgressBar type="indeterminate"></IonProgressBar>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-progress-bar::part(track) {
  background: #f3e895;
}

ion-progress-bar::part(progress) {
  background: #09c567;
}

ion-progress-bar::part(stream) {
  background-image: radial-gradient(ellipse at center, #e475f3 0%, #e475f3 30%, transparent 30%);
}
```

## Properties

### buffer

| | |
| --- | --- |
| **Description** | If the buffer and value are smaller than 1, the buffer circles will show. The buffer should be between [0, 1]. |
| **Attribute** | `buffer` |
| **Type** | `number` |
| **Default** | `1` |

### color

| | |
| --- | --- |
| **Description** | The color to use from your application's color palette. Default options are: `"primary"`, `"secondary"`, `"tertiary"`, `"success"`, `"warning"`, `"danger"`, `"light"`, `"medium"`, and `"dark"`. For more information on colors, see [theming](/docs/theming/basics). |
| **Attribute** | `color` |
| **Type** | `"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined` |
| **Default** | `undefined` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

### reversed

| | |
| --- | --- |
| **Description** | If true, reverse the progress bar direction. |
| **Attribute** | `reversed` |
| **Type** | `boolean` |
| **Default** | `false` |

### type

| | |
| --- | --- |
| **Description** | The state of the progress bar, based on if the time the process takes is known or not. Default options are: `"determinate"` (no animation), `"indeterminate"` (animate from left to right). |
| **Attribute** | `type` |
| **Type** | `"determinate" ｜ "indeterminate"` |
| **Default** | `'determinate'` |

### value

| | |
| --- | --- |
| **Description** | The value determines how much of the active bar should display when the `type` is `"determinate"`. The value should be between [0, 1]. |
| **Attribute** | `value` |
| **Type** | `number` |
| **Default** | `0` |

## Events

No events available for this component.

## Methods

No public methods available for this component.

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `progress` | The progress bar that shows the current value when `type` is `"determinate"` and slides back and forth when `type` is `"indeterminate"`. |
| `stream` | The animated circles that appear while buffering. This only shows when `buffer` is set and `type` is `"determinate"`. |
| `track` | The track bar behind the progress bar. If the `buffer` property is set and `type` is `"determinate"` the track will be the width of the `buffer` value. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--background` | Background of the progress track, or the buffer bar if `buffer` is set |
| `--progress-background` | Background of the progress bar representing the current value |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the progress track, or the buffer bar if `buffer` is set |
| `--progress-background` | Background of the progress bar representing the current value |

## Slots

No slots available for this component.
