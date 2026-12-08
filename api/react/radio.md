# ion-radio

URL: https://ionicframework.com/docs/api/radio

Version: v8

[shadow](/docs/reference/glossary#shadow)

Radios should be used inside of a [radio group](./radio-group.mdx). Pressing a radio will check it and uncheck the previously selected radio, if there is one. They can also be checked programmatically by setting the value property of the parent radio group to the value of the radio.

When radios are inside of a radio group, only one radio will be checked at any time. If more than one item should be selected, [checkboxes](./checkbox.mdx) should be used instead. Radios can be disabled within a group to prevent interaction with them.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonRadio, IonRadioGroup } from '@ionic/react';

function Example() {
  return (
    <IonRadioGroup value="strawberries">
      <IonRadio value="grapes">Grapes</IonRadio>
      <br />
      <IonRadio value="strawberries">Strawberries</IonRadio>
      <br />
      <IonRadio value="pineapple">Pineapple</IonRadio>
      <br />
      <IonRadio value="cherries">Cherries</IonRadio>
    </IonRadioGroup>
  );
}
export default Example;
```

## Label Placement

Developers can use the `labelPlacement` property to control how the label is placed relative to the control. This property mirrors the flexbox `flex-direction` property.

**React**

```tsx
import React from 'react';
import { IonRadio, IonRadioGroup } from '@ionic/react';

function Example() {
  return (
    <>
      <IonRadioGroup value="start">
        <IonRadio value="start" labelPlacement="start">
          Label at the Start
        </IonRadio>
      </IonRadioGroup>

      <br />

      <IonRadioGroup value="end">
        <IonRadio value="end" labelPlacement="end">
          Label at the End
        </IonRadio>
      </IonRadioGroup>

      <br />

      <IonRadioGroup value="fixed">
        <IonRadio value="fixed" labelPlacement="fixed">
          Fixed Width Label
        </IonRadio>
      </IonRadioGroup>

      <br />

      <IonRadioGroup value="stacked">
        <IonRadio value="stacked" labelPlacement="stacked">
          Stacked Label
        </IonRadio>
      </IonRadioGroup>
    </>
  );
}
export default Example;
```

## Label Wrapping

Regardless of label placement, long text will not wrap by default. If the width of the radio is constrained, overflowing text will be truncated with an ellipsis. You can enable text wrapping by adding the `ion-text-wrap` class to a wrapper around the radio text or styling the `label` shadow part using the `::part()` selector.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonList, IonItem, IonRadio, IonRadioGroup } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonList>
      <IonRadioGroup value="truncated">
        <IonItem>
          <IonRadio value="truncated">Truncated with ellipsis by default</IonRadio>
        </IonItem>
        <IonItem>
          <IonRadio value="wrapped-part" className="wrapped">
            Wrapping with text-wrap applied to label shadow part
          </IonRadio>
        </IonItem>
        <IonItem>
          <IonRadio value="wrapped-div">
            <div className="ion-text-wrap">Wrapping with ion-text-wrap class applied wrapper element</div>
          </IonRadio>
        </IonItem>
      </IonRadioGroup>
    </IonList>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-list {
  width: 250px;
}

ion-radio.wrapped::part(label) {
  white-space: normal;
}
```

## Object Value References

By default, the radio group uses strict equality (`===`) to determine if an option is selected. This can be overridden by providing a property name or a function to the `compareWith` property.

**React**

```tsx
import React from 'react';
import { IonItem, IonList, IonRadio, IonRadioGroup } from '@ionic/react';

interface Food {
  id: number;
  name: string;
  type: string;
}

const foods: Food[] = [
  {
    id: 1,
    name: 'Apples',
    type: 'fruit',
  },
  {
    id: 2,
    name: 'Carrots',
    type: 'vegetable',
  },
  {
    id: 3,
    name: 'Cupcakes',
    type: 'dessert',
  },
];

const compareWith = (o1: Food, o2: Food) => {
  return o1.id === o2.id;
};

function Example() {
  return (
    <IonList>
      <IonRadioGroup
        compareWith={compareWith}
        onIonChange={(event) => console.log('Current value:', JSON.stringify(event.detail.value))}
      >
        {foods.map((food) => (
          <IonItem>
            <IonRadio key={food.id} value={food}>
              {food.name}
            </IonRadio>
          </IonItem>
        ))}
      </IonRadioGroup>
    </IonList>
  );
}
export default Example;
```

## Alignment

Developers can use the `alignment` property to control how the label and control are aligned on the cross axis. This property mirrors the flexbox `align-items` property.

:::note

Stacked radios can be aligned using the `alignment` property. This can be useful when the label and control need to be centered horizontally.

:::

**React**

```tsx
import React from 'react';
import { IonItem, IonList, IonRadio, IonRadioGroup } from '@ionic/react';

function Example() {
  return (
    <IonList>
      <IonRadioGroup value="start">
        <IonItem>
          <IonRadio value="start" labelPlacement="stacked" alignment="start">
            Aligned to the Start
          </IonRadio>
        </IonItem>
      </IonRadioGroup>

      <IonRadioGroup value="center">
        <IonItem>
          <IonRadio value="center" labelPlacement="stacked" alignment="center">
            Aligned to the Center
          </IonRadio>
        </IonItem>
      </IonRadioGroup>
    </IonList>
  );
}
export default Example;
```

## Justification

Developers can use the `justify` property to control how the label and control are packed on a line. This property mirrors the flexbox `justify-content` property.

**React**

```tsx
import React from 'react';
import { IonItem, IonList, IonRadio, IonRadioGroup } from '@ionic/react';

function Example() {
  return (
    <IonList>
      <IonRadioGroup value="start">
        <IonItem>
          <IonRadio value="start" justify="start">
            Packed at the Start of Line
          </IonRadio>
        </IonItem>
      </IonRadioGroup>

      <IonRadioGroup value="end">
        <IonItem>
          <IonRadio value="end" justify="end">
            Packed at the End of Line
          </IonRadio>
        </IonItem>
      </IonRadioGroup>

      <IonRadioGroup value="space-between">
        <IonItem>
          <IonRadio value="space-between" justify="space-between">
            Space Between Label and Control
          </IonRadio>
        </IonItem>
      </IonRadioGroup>
    </IonList>
  );
}
export default Example;
```

:::note

`ion-item` is only used in the demos to emphasize how `justify` works. It is not needed in order for `justify` to function correctly.

:::

## Deselecting Radios

By default, once a radio is selected it cannot be deselected; pressing it again will keep it selected. This behavior can be modified by using the `allowEmptySelection` property on the parent radio group, which enables the radios to be deselected.

**React**

```tsx
import React from 'react';
import { IonRadio, IonRadioGroup } from '@ionic/react';

function Example() {
  return (
    <IonRadioGroup allowEmptySelection={true} value="turtles">
      <IonRadio value="dogs">Dogs</IonRadio>
      <br />
      <IonRadio value="cats">Cats</IonRadio>
      <br />
      <IonRadio value="turtles">Turtles</IonRadio>
      <br />
      <IonRadio value="fish">Fish</IonRadio>
      <br />
    </IonRadioGroup>
  );
}
export default Example;
```

## Helper & Error Text

Helper and error text can be used inside of a radio group with the `helperText` and `errorText` property. The error text will not be displayed unless the `ion-invalid` and `ion-touched` classes are added to the `ion-radio-group`. This ensures errors are not shown before the user has a chance to enter data.

In Angular, this is done automatically through form validation. In JavaScript, React and Vue, the class needs to be manually added based on your own validation.

**React**

```tsx
import React, { useRef, useState } from 'react';
import { IonRadioGroup, IonRadio, IonButton, RadioGroupCustomEvent } from '@ionic/react';

function Example() {
  const [isTouched, setIsTouched] = useState<boolean>(false);
  const [isValid, setIsValid] = useState<boolean | undefined>();

  const favFruitRef = useRef<HTMLIonRadioGroupElement>(null);

  const validateRadioGroup = (event: RadioGroupCustomEvent<{ value: string }>) => {
    setIsTouched(true);
    setIsValid(event.detail.value ? true : false);
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (favFruitRef.current) {
      validateRadioGroup({ detail: { value: favFruitRef.current.value } } as RadioGroupCustomEvent<{
        value: string;
      }>);
    }
  };

  return (
    <>
      <form onSubmit={submit}>
        <IonRadioGroup
          ref={favFruitRef}
          className={`${isValid ? 'ion-valid' : ''} ${isValid === false ? 'ion-invalid' : ''} ${
            isTouched ? 'ion-touched' : ''
          }`}
          helperText="Select your favorite fruit"
          errorText="This field is required"
          onIonChange={(event) => validateRadioGroup(event)}
        >
          <IonRadio value="grapes">Grapes</IonRadio>
          <br />
          <IonRadio value="strawberries">Strawberries</IonRadio>
          <br />
          <IonRadio value="pineapple">Pineapple</IonRadio>
          <br />
          <IonRadio value="cherries">Cherries</IonRadio>
        </IonRadioGroup>

        <br />

        <IonButton type="submit" size="small">
          Submit
        </IonButton>
      </form>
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
import { IonRadio, IonRadioGroup } from '@ionic/react';

function Example() {
  return (
    <>
      <IonRadioGroup value="primary">
        <IonRadio aria-label="Primary" color="primary" value="primary"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="secondary">
        <IonRadio aria-label="Secondary" color="secondary" value="secondary"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="tertiary">
        <IonRadio aria-label="Tertiary" color="tertiary" value="tertiary"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="success">
        <IonRadio aria-label="Success" color="success" value="success"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="warning">
        <IonRadio aria-label="Warning" color="warning" value="warning"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="danger">
        <IonRadio aria-label="Danger" color="danger" value="danger"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="light">
        <IonRadio aria-label="Light" color="light" value="light"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="medium">
        <IonRadio aria-label="Medium" color="medium" value="medium"></IonRadio>
      </IonRadioGroup>
      <IonRadioGroup value="dark">
        <IonRadio aria-label="Dark" color="dark" value="dark"></IonRadio>
      </IonRadioGroup>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonRadio, IonRadioGroup } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonRadioGroup value="custom-checked">
      <IonRadio value="custom" aria-label="Custom checkbox"></IonRadio>
      <IonRadio value="custom-checked" aria-label="Custom checkbox that is checked"></IonRadio>
    </IonRadioGroup>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-radio {
  --border-radius: 4px;
  --inner-border-radius: 4px;

  --color: #ddd;
  --color-checked: #6815ec;
}

ion-radio.ios::part(container) {
  width: 20px;
  height: 20px;

  border: 2px solid #ddd;
  border-radius: 4px;
}

.radio-checked.ios::part(container) {
  border-color: #6815ec;
}
```

### CSS Shadow Parts

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonRadio, IonRadioGroup } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonRadioGroup value="custom-checked">
      <IonRadio value="custom" aria-label="Custom checkbox"></IonRadio>
      <IonRadio value="custom-checked" aria-label="Custom checkbox that is checked"></IonRadio>
    </IonRadioGroup>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-radio::part(container) {
  width: 30px;
  height: 30px;

  border-radius: 8px;
  border: 2px solid #ddd;
}

ion-radio::part(mark) {
  background: none;
  transition: none;
  transform: none;
  border-radius: 0;
}

ion-radio.radio-checked::part(container) {
  background: #6815ec;
  border-color: transparent;
}

ion-radio.radio-checked::part(mark) {
  width: 6px;
  height: 10px;

  border-width: 0px 2px 2px 0px;
  border-style: solid;
  border-color: #fff;

  transform: rotate(45deg);
}
```

## Properties

### alignment

| | |
| --- | --- |
| **Description** | How to control the alignment of the radio and label on the cross axis. `"start"`: The label and control will appear on the left of the cross axis in LTR, and on the right side in RTL. `"center"`: The label and control will appear at the center of the cross axis in both LTR and RTL. Setting this property will change the radio `display` to `block`. |
| **Attribute** | `alignment` |
| **Type** | `"center" ｜ "start" ｜ undefined` |
| **Default** | `undefined` |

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
| **Description** | If `true`, the user cannot interact with the radio. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

### justify

| | |
| --- | --- |
| **Description** | How to pack the label and radio within a line. `"start"`: The label and radio will appear on the left in LTR and on the right in RTL. `"end"`: The label and radio will appear on the right in LTR and on the left in RTL. `"space-between"`: The label and radio will appear on opposite ends of the line with space between the two elements. Setting this property will change the radio `display` to `block`. |
| **Attribute** | `justify` |
| **Type** | `"end" ｜ "space-between" ｜ "start" ｜ undefined` |
| **Default** | `undefined` |

### labelPlacement

| | |
| --- | --- |
| **Description** | Where to place the label relative to the radio. `"start"`: The label will appear to the left of the radio in LTR and to the right in RTL. `"end"`: The label will appear to the right of the radio in LTR and to the left in RTL. `"fixed"`: The label has the same behavior as `"start"` except it also has a fixed width. Long text will be truncated with ellipses ("..."). `"stacked"`: The label will appear above the radio regardless of the direction. The alignment of the label can be controlled with the `alignment` property. |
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

### value

| | |
| --- | --- |
| **Description** | the value of the radio. |
| **Attribute** | `value` |
| **Type** | `any` |
| **Default** | `undefined` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionBlur`  | Emitted when the radio button loses focus. | `true` |
| `ionFocus`  | Emitted when the radio button has focus. | `true` |

## Methods

No public methods available for this component.

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `container` | The container for the radio mark. |
| `label` | The label text describing the radio. |
| `mark` | The checkmark or dot used to indicate the checked state. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the radio |
| `--color` | Color of the radio |
| `--color-checked` | Color of the checked radio |
| `--inner-border-radius` | Border radius of the inner checked radio |

**MD**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the radio |
| `--color` | Color of the radio |
| `--color-checked` | Color of the checked radio |
| `--inner-border-radius` | Border radius of the inner checked radio |

## Slots

| Name | Description |
| --- | --- |
|  | The label text to associate with the radio. Use the "labelPlacement" property to control where the label is placed relative to the radio. |
