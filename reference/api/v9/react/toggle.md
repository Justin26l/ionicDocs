# ion-toggle

URL: https://ionicframework.com/docs/api/toggle

Version: v9

[shadow](/docs/reference/glossary#shadow)

Toggles are switches that change the state of a single option. They can be switched on or off by pressing or swiping them. Toggles can also be checked programmatically by setting the `checked` property.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonToggle } from '@ionic/react';

function Example() {
  return (
    <>
      <IonToggle>Default Toggle</IonToggle>
      <br />
      <br />
      <IonToggle checked={true}>Checked Toggle</IonToggle>
      <br />
      <br />
      <IonToggle disabled={true}>Disabled Toggle</IonToggle>
      <br />
      <br />
      <IonToggle checked={true} disabled={true}>
        Disabled Checked Toggle
      </IonToggle>
    </>
  );
}
export default Example;
```

## On / Off Labels

Toggles can enable on/off labels by setting the `enableOnOffLabels` property. This is important for accessibility as it makes it easier to differentiate between a checked and unchecked toggle.

**React**

```tsx
import React from 'react';
import { IonToggle } from '@ionic/react';

function Example() {
  return <IonToggle enableOnOffLabels={true}>Enable Notifications</IonToggle>;
}
export default Example;
```

## Toggles in a List

Toggles can also be used in a list view by using the [Item](./item.mdx) and [List](./list.mdx) components.

**React**

```tsx
import React from 'react';
import { IonItem, IonList, IonToggle } from '@ionic/react';

function Example() {
  return (
    <IonList>
      <IonItem>
        <IonToggle>Receive Push Notifications</IonToggle>
      </IonItem>
      <IonItem>
        <IonToggle>Receive Emails</IonToggle>
      </IonItem>
      <IonItem>
        <IonToggle>Receive Text Messages</IonToggle>
      </IonItem>
    </IonList>
  );
}
export default Example;
```

## Label Placement

Developers can use the `labelPlacement` property to control how the label is placed relative to the control.

**React**

```tsx
import React from 'react';
import { IonToggle } from '@ionic/react';

function Example() {
  return (
    <>
      <IonToggle labelPlacement="start">Label at the Start</IonToggle>
      <br />
      <br />
      <IonToggle labelPlacement="end">Label at the End</IonToggle>
      <br />
      <br />
      <IonToggle labelPlacement="fixed">Fixed Width Label</IonToggle>
      <br />
      <br />
      <IonToggle labelPlacement="stacked">Stacked Label</IonToggle>
    </>
  );
}
export default Example;
```

## Alignment

Developers can use the `alignment` property to control how the label and control are aligned on the cross axis. This property mirrors the flexbox `align-items` property.

:::note

Stacked toggles can be aligned using the `alignment` property. This can be useful when the label and control need to be centered horizontally.

:::

**React**

```tsx
import React from 'react';
import { IonToggle } from '@ionic/react';

function Example() {
  return (
    <>
      <IonToggle labelPlacement="stacked" alignment="start">
        Aligned to the Start
      </IonToggle>
      <br />
      <br />
      <IonToggle labelPlacement="stacked" alignment="center">
        Aligned to the Center
      </IonToggle>
    </>
  );
}
export default Example;
```

## Justification

Developers can use the `justify` property to control how the label and control are packed on a line.

**React**

```tsx
import React from 'react';
import { IonItem, IonList, IonToggle } from '@ionic/react';

function Example() {
  return (
    <IonList>
      <IonItem>
        <IonToggle justify="start">Packed at the Start of Line</IonToggle>
      </IonItem>
      <IonItem>
        <IonToggle justify="end">Packed at the End of Line</IonToggle>
      </IonItem>
      <IonItem>
        <IonToggle justify="space-between">Space Between Label and Control</IonToggle>
      </IonItem>
    </IonList>
  );
}
export default Example;
```

## Helper & Error Text

Helper and error text can be used inside of a toggle with the `helperText` and `errorText` property. The error text will not be displayed unless the `ion-invalid` and `ion-touched` classes are added to the `ion-toggle`. This ensures errors are not shown before the user has a chance to enter data.

In Angular, this is done automatically through form validation. In JavaScript, React and Vue, the class needs to be manually added based on your own validation.

**React**

```tsx
import React, { useRef, useState } from 'react';
import { IonToggle, ToggleCustomEvent } from '@ionic/react';

function Example() {
  const wifiRef = useRef<HTMLIonToggleElement>(null);

  const [isTouched, setIsTouched] = useState<boolean>(false);
  const [isValid, setIsValid] = useState<boolean | undefined>();
  const [isChecked, setIsChecked] = useState<boolean>(true);

  const validateToggle = (event: ToggleCustomEvent<{ checked: boolean }>) => {
    setIsTouched(true);
    setIsChecked(event.detail.checked);
    setIsValid(event.detail.checked);
  };

  return (
    <>
      <IonToggle
        ref={wifiRef}
        className={`${isValid ? 'ion-valid' : ''} ${isValid === false ? 'ion-invalid' : ''} ${
          isTouched ? 'ion-touched' : ''
        }`}
        helperText="Enable to connect to available networks"
        errorText="Must be enabled to access the internet"
        justify="space-between"
        checked={isChecked}
        onIonChange={(event) => validateToggle(event)}
      >
        Wi-Fi
      </IonToggle>
    </>
  );
}

export default Example;
```

## Theming

### Colors

**React**

```tsx
import React from 'react';
import { IonToggle } from '@ionic/react';

function Example() {
  return (
    <>
      <IonToggle aria-label="Primary toggle" color="primary" checked={true}></IonToggle>
      <IonToggle aria-label="Secondary toggle" color="secondary" checked={true}></IonToggle>
      <IonToggle aria-label="Tertiary toggle" color="tertiary" checked={true}></IonToggle>
      <IonToggle aria-label="Success toggle" color="success" checked={true}></IonToggle>
      <IonToggle aria-label="Warning toggle" color="warning" checked={true}></IonToggle>
      <IonToggle aria-label="Danger toggle" color="danger" checked={true}></IonToggle>
      <IonToggle aria-label="Light toggle" color="light" checked={true}></IonToggle>
      <IonToggle aria-label="Medium toggle" color="medium" checked={true}></IonToggle>
      <IonToggle aria-label="Dark toggle" color="dark" checked={true}></IonToggle>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

CSS custom properties can be combined with standard CSS to target different parts of a toggle. We can modify the `width` and `height` of the toggle directly to change the size of the track, while using the `--handle-width` and `--handle-height` custom properties to customize the handle size.

**React · `src/main.css`**

```css
ion-toggle {
  padding: 12px;

  --track-background: #ddd;
  --track-background-checked: #ddd;

  --handle-background: #eb7769;
  --handle-background-checked: #95c34e;

  --handle-width: 25px;
  --handle-height: 27px;
  --handle-max-height: auto;
  --handle-spacing: 6px;

  --handle-border-radius: 4px;
  --handle-box-shadow: none;
}

ion-toggle::part(track) {
  height: 10px;
  width: 65px;

  /* Required for iOS handle to overflow the height of the track */
  overflow: visible;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonToggle } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonToggle aria-label="Enable Notifications"></IonToggle>
      <IonToggle checked={true} aria-label="Enable Notifications"></IonToggle>
    </>
  );
}
export default Example;
```

### CSS Shadow Parts

We can further customize toggle by targeting specific shadow parts that are exposed. Any CSS property on these parts can be styled and they can also be combined with CSS custom properties.

**React · `src/main.css`**

```css
ion-toggle {
  padding: 12px;

  --handle-width: 25px;
  --handle-height: 27px;
  --handle-max-height: auto;
  --handle-spacing: 6px;

  contain: none;
}

ion-toggle::part(track),
ion-toggle.toggle-checked::part(track) {
  height: 10px;
  width: 65px;

  background: #ddd;

  /* Required for iOS handle to overflow the height of the track */
  overflow: visible;
}

ion-toggle::part(handle) {
  background: #eb7769;

  border-radius: 4px;
  box-shadow: none;
}

ion-toggle.toggle-checked::part(handle) {
  background: #95c34e;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonToggle } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonToggle aria-label="Enable Notifications"></IonToggle>
      <IonToggle checked={true} aria-label="Enable Notifications"></IonToggle>
    </>
  );
}
export default Example;
```

## Interfaces

### ToggleChangeEventDetail

```typescript
interface ToggleChangeEventDetail<T = any> {
  value: T;
  checked: boolean;
}
```

### ToggleCustomEvent

While not required, this interface can be used in place of the `CustomEvent` interface for stronger typing with Ionic events emitted from this component.

```typescript
interface ToggleCustomEvent<T = any> extends CustomEvent {
  detail: ToggleChangeEventDetail<T>;
  target: HTMLIonToggleElement;
}
```

## Properties

### alignment

| | |
| --- | --- |
| **Description** | How to control the alignment of the toggle and label on the cross axis. `"start"`: The label and control will appear on the left of the cross axis in LTR, and on the right side in RTL. `"center"`: The label and control will appear at the center of the cross axis in both LTR and RTL. Setting this property will change the toggle `display` to `block`. |
| **Attribute** | `alignment` |
| **Type** | `"center" ｜ "start" ｜ undefined` |
| **Default** | `undefined` |

### checked

| | |
| --- | --- |
| **Description** | If `true`, the toggle is selected. |
| **Attribute** | `checked` |
| **Type** | `boolean` |
| **Default** | `false` |

### color

| | |
| --- | --- |
| **Description** | The color to use from your application's color palette. Default options are: `"primary"`, `"secondary"`, `"tertiary"`, `"success"`, `"warning"`, `"danger"`, `"light"`, `"medium"`, and `"dark"`. For more information on colors, see [theming](/docs/theming/basics). |
| **Attribute** | `color` |
| **Type** | `"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined` |
| **Default** | `undefined` |

### disabled

| | |
| --- | --- |
| **Description** | If `true`, the user cannot interact with the toggle. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

### enableOnOffLabels

| | |
| --- | --- |
| **Description** | Enables the on/off accessibility switch labels within the toggle. |
| **Attribute** | `enable-on-off-labels` |
| **Type** | `boolean ｜ undefined` |
| **Default** | `config.get('toggleOnOffLabels')` |

### errorText

| | |
| --- | --- |
| **Description** | Text that is placed under the toggle label and displayed when an error is detected. |
| **Attribute** | `error-text` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### helperText

| | |
| --- | --- |
| **Description** | Text that is placed under the toggle label and displayed when no error is detected. |
| **Attribute** | `helper-text` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### justify

| | |
| --- | --- |
| **Description** | How to pack the label and toggle within a line. `"start"`: The label and toggle will appear on the left in LTR and on the right in RTL. `"end"`: The label and toggle will appear on the right in LTR and on the left in RTL. `"space-between"`: The label and toggle will appear on opposite ends of the line with space between the two elements. Setting this property will change the toggle `display` to `block`. |
| **Attribute** | `justify` |
| **Type** | `"end" ｜ "space-between" ｜ "start" ｜ undefined` |
| **Default** | `undefined` |

### labelPlacement

| | |
| --- | --- |
| **Description** | Where to place the label relative to the input. `"start"`: The label will appear to the left of the toggle in LTR and to the right in RTL. `"end"`: The label will appear to the right of the toggle in LTR and to the left in RTL. `"fixed"`: The label has the same behavior as `"start"` except it also has a fixed width. Long text will be truncated with ellipses ("..."). `"stacked"`: The label will appear above the toggle regardless of the direction. The alignment of the label can be controlled with the `alignment` property. |
| **Attribute** | `label-placement` |
| **Type** | `"end" ｜ "fixed" ｜ "stacked" ｜ "start"` |
| **Default** | `'start'` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

### name

| | |
| --- | --- |
| **Description** | The name of the control, which is submitted with the form data. |
| **Attribute** | `name` |
| **Type** | `string` |
| **Default** | `this.inputId` |

### required

| | |
| --- | --- |
| **Description** | If true, screen readers will announce it as a required field. This property works only for accessibility purposes, it will not prevent the form from submitting if the value is invalid. |
| **Attribute** | `required` |
| **Type** | `boolean` |
| **Default** | `false` |

### value

| | |
| --- | --- |
| **Description** | The value of the toggle does not mean if it's checked or not, use the `checked` property for that.<br /><br />The value of a toggle is analogous to the value of a `<input type="checkbox">`, it's only used when the toggle participates in a native `<form>`. |
| **Attribute** | `value` |
| **Type** | `null ｜ string ｜ undefined` |
| **Default** | `'on'` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionBlur`  | Emitted when the toggle loses focus. | `true` |
| `ionChange`  | Emitted when the user switches the toggle on or off.<br /><br />This event will not emit when programmatically setting the `checked` property. | `true` |
| `ionFocus`  | Emitted when the toggle has focus. | `true` |

## Methods

No public methods available for this component.

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `error-text` | Supporting text displayed beneath the toggle label when the toggle is invalid and touched. |
| `handle` | The toggle handle, or knob, used to change the checked state. |
| `helper-text` | Supporting text displayed beneath the toggle label when the toggle is valid. |
| `label` | The label text describing the toggle. |
| `supporting-text` | Supporting text displayed beneath the toggle label. |
| `track` | The background track of the toggle. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the toggle track |
| `--handle-background` | Background of the toggle handle |
| `--handle-background-checked` | Background of the toggle handle when checked |
| `--handle-border-radius` | Border radius of the toggle handle |
| `--handle-box-shadow` | Box shadow of the toggle handle |
| `--handle-height` | Height of the toggle handle |
| `--handle-max-height` | Maximum height of the toggle handle |
| `--handle-spacing` | Horizontal spacing around the toggle handle |
| `--handle-transition` | Transition of the toggle handle |
| `--handle-width` | Width of the toggle handle |
| `--track-background` | Background of the toggle track |
| `--track-background-checked` | Background of the toggle track when checked |

**MD**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the toggle track |
| `--handle-background` | Background of the toggle handle |
| `--handle-background-checked` | Background of the toggle handle when checked |
| `--handle-border-radius` | Border radius of the toggle handle |
| `--handle-box-shadow` | Box shadow of the toggle handle |
| `--handle-height` | Height of the toggle handle |
| `--handle-max-height` | Maximum height of the toggle handle |
| `--handle-spacing` | Horizontal spacing around the toggle handle |
| `--handle-transition` | Transition of the toggle handle |
| `--handle-width` | Width of the toggle handle |
| `--track-background` | Background of the toggle track |
| `--track-background-checked` | Background of the toggle track when checked |

## Slots

| Name | Description |
| --- | --- |
|  | The label text to associate with the toggle. Use the "labelPlacement" property to control where the label is placed relative to the toggle. |
