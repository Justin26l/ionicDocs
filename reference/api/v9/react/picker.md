# ion-picker

URL: https://ionicframework.com/docs/api/picker

Version: v9

[shadow](/docs/reference/glossary#shadow)

A Picker displays one or more columns with options for users to choose from.

**React**

```tsx
import React from 'react';
import { IonPicker, IonPickerColumn, IonPickerColumnOption } from '@ionic/react';

function Example() {
  return (
    <>
      <IonPicker>
        <IonPickerColumn value="javascript">
          <IonPickerColumnOption value="" disabled={true}>
            --
          </IonPickerColumnOption>
          <IonPickerColumnOption value="javascript">Javascript</IonPickerColumnOption>
          <IonPickerColumnOption value="typescript">Typescript</IonPickerColumnOption>
          <IonPickerColumnOption value="rust">Rust</IonPickerColumnOption>
          <IonPickerColumnOption value="c#">C#</IonPickerColumnOption>
        </IonPickerColumn>
      </IonPicker>
    </>
  );
}

export default Example;
```

## Prefix & Suffix Content

Use the `prefix` and `suffix` slots to add additional content to the picker.

**React**

```tsx
import React from 'react';
import { IonPicker, IonPickerColumn, IonPickerColumnOption } from '@ionic/react';

function Example() {
  return (
    <>
      <IonPicker>
        <IonPickerColumn value={1}>
          <div slot="prefix">$</div>
          <IonPickerColumnOption value="" disabled={true}>
            --
          </IonPickerColumnOption>
          <IonPickerColumnOption value={1}>1</IonPickerColumnOption>
          <IonPickerColumnOption value={2}>2</IonPickerColumnOption>
          <IonPickerColumnOption value={3}>3</IonPickerColumnOption>
          <IonPickerColumnOption value={4}>4</IonPickerColumnOption>
          <IonPickerColumnOption value={5}>5</IonPickerColumnOption>
          <div slot="suffix">USD</div>
        </IonPickerColumn>
      </IonPicker>
    </>
  );
}

export default Example;
```

## Theming

### CSS Variables

The picker highlight and fade can be customized using CSS variables on `ion-picker`. Developers can customize the individual appearance of `ion-picker-column-options` by targeting them directly and using host level styling.

**React · `src/main.tsx`**

```tsx
import React from 'react';

import { IonPicker, IonPickerColumn, IonPickerColumnOption } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonPicker>
        <IonPickerColumn value="red">
          <IonPickerColumnOption value="" disabled={true}>
            --
          </IonPickerColumnOption>
          <IonPickerColumnOption value="red">Red</IonPickerColumnOption>
          <IonPickerColumnOption value="blue">Blue</IonPickerColumnOption>
          <IonPickerColumnOption value="green">Green</IonPickerColumnOption>
        </IonPickerColumn>
      </IonPicker>
    </>
  );
}

export default Example;
```

**React · `src/main.css`**

```css
ion-picker {
  --highlight-background: var(--ion-color-dark);
  --highlight-border-radius: 50px;

  --fade-background-rgb: var(--ion-color-light-rgb);
}

ion-picker-column-option {
  text-transform: uppercase;
  background-size: auto auto;
  background-clip: border-box;
  background-size: 200% auto;
  color: #fff;
  background-clip: text;
  text-fill-color: transparent;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: textclip 2s linear infinite;
}

ion-picker-column-option[value='red'] {
  background-image: linear-gradient(-225deg, #231557 0%, #44107a 29%, #ff1361 67%, #fff800 100%);
}
ion-picker-column-option[value='blue'] {
  background-image: linear-gradient(-225deg, #2cd8d5 0%, #c5c1ff 56%, #ffbac3 100%);
}
ion-picker-column-option[value='green'] {
  background-image: linear-gradient(-225deg, #11998e 0%, #38ef7d 48%, #40e0d0 100%);
}

@keyframes textclip {
  to {
    background-position: 200% center;
  }
}
```

## Picker in Modal

Pickers can be displayed inside of overlays, such as `ion-modal` to create a picker experience with confirmation or cancellation buttons.

**React · `src/main.tsx`**

```tsx
import React, { useRef, useState } from 'react';
import {
  IonModal,
  IonToolbar,
  IonButtons,
  IonButton,
  IonPicker,
  IonPickerColumn,
  IonPickerColumnOption,
} from '@ionic/react';

import './main.css';

function Example() {
  const modal = useRef<HTMLIonModalElement>(null);
  const [value, setValue] = useState<string | number | undefined>('javascript');

  return (
    <>
      <IonButton id="open-modal">Open modal</IonButton>
      <IonModal
        ref={modal}
        trigger="open-modal"
        isOpen={true}
        onDidDismiss={({ detail }) => console.log('didDismiss', JSON.stringify(detail))}
      >
        <IonToolbar>
          <IonButtons>
            <IonButton onClick={() => modal.current!.dismiss(null, 'cancel')}>Cancel</IonButton>
          </IonButtons>
          <IonButtons slot="end">
            <IonButton onClick={() => modal.current!.dismiss(value, 'confirm')}>Done</IonButton>
          </IonButtons>
        </IonToolbar>
        <IonPicker>
          <IonPickerColumn value={value} onIonChange={({ detail }) => setValue(detail.value)}>
            <IonPickerColumnOption value="" disabled={true}>
              --
            </IonPickerColumnOption>
            <IonPickerColumnOption value="javascript">Javascript</IonPickerColumnOption>
            <IonPickerColumnOption value="typescript">Typescript</IonPickerColumnOption>
            <IonPickerColumnOption value="rust">Rust</IonPickerColumnOption>
            <IonPickerColumnOption value="c#">C#</IonPickerColumnOption>
          </IonPickerColumn>
        </IonPicker>
      </IonModal>
    </>
  );
}

export default Example;
```

**React · `src/main.css`**

```css
ion-modal {
  --height: auto;

  align-items: end;
}

ion-picker {
  margin-bottom: var(--ion-safe-area-bottom);
}
```

## Accessibility

### Screen Readers

Picker supports navigation using a screen reader by implementing the [`slider` role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/slider_role) on each [Picker Column](./picker-column.mdx). The following gestures can be used to navigate the Picker.

| Gesture | Function |
| --- | --- |
| Swipe Left | Move focus to the previous Picker Column. |
| Swipe Right | Move focus to the next Picker Column. |
| Swipe Up | Select the next option in the Picker Column. |
| Swipe Down | Select the previous option in the Picker Column. |
| Double Tap and Slide Up/Down | Adjust the selected option in the Picker Column. Can be used as an alternative to swiping up and down. |

:::caution

The Swipe Up and Swipe Down gestures rely on the correct key events being synthesized as noted on the [`slider` documentation](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/slider_role). [Chromium-based browsers do not synthesize keyboard events correctly](https://issues.chromium.org/issues/40816094), but the "Double Tap and Slide Up/Down" gesture can be used as an alternative until this has been implemented in Chromium-based browsers.

:::

### Keyboard Interactions

Each [Picker Column](./picker-column.mdx) can be navigated using the keyboard when focused.

| Key                  | Description                          |
| -------------------- | ------------------------------------ |
| <kbd>ArrowUp</kbd>   | Scroll to the previous option.       |
| <kbd>ArrowDown</kbd> | Scroll to the next option.           |
| <kbd>PageUp</kbd>    | Scroll up by more than one option.   |
| <kbd>PageDown</kbd>  | Scroll down by more than one option. |
| <kbd>Home</kbd>      | Scroll to the first option.          |
| <kbd>End</kbd>       | Scroll to the last option.           |

## Properties

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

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
| `--fade-background-rgb` | Background of the gradient covering non-selected items in rgb format |
| `--highlight-background` | Background of the picker highlight for the selected item |
| `--highlight-border-radius` | Border radius of the picker highlight for the selected item |

**MD**

| Name | Description |
| --- | --- |
| `--fade-background-rgb` | Background of the gradient covering non-selected items in rgb format |
| `--highlight-background` | Background of the picker highlight for the selected item |
| `--highlight-border-radius` | Border radius of the picker highlight for the selected item |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
