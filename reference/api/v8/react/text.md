# ion-text

URL: https://ionicframework.com/docs/api/text

Version: v8

[shadow](/docs/reference/glossary#shadow)

The text component is a simple component that can be used to style the text color of any element. The `ion-text` element should wrap the element in order to change the text color of that element.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonText, IonIcon } from '@ionic/react';
import { warning } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonText color="primary">
        <h1>H1: The quick brown fox jumps over the lazy dog</h1>
      </IonText>

      <IonText color="secondary">
        <h2>H2: The quick brown fox jumps over the lazy dog</h2>
      </IonText>

      <IonText color="tertiary">
        <h3>H3: The quick brown fox jumps over the lazy dog</h3>
      </IonText>

      <p>
        <IonText color="warning">
          <IonIcon icon={warning}></IonIcon>
        </IonText>
        I saw a werewolf with a Chinese menu in his hand. Walking through the{' '}
        <IonText color="success">
          <sub>streets</sub>
        </IonText>{' '}
        of Soho in the rain. He{' '}
        <IonText color="medium">
          <i>was</i>
        </IonText>{' '}
        looking for a place called Lee Ho Fook's. Gonna get a{' '}
        <IonText color="danger">big dish of beef chow mein.</IonText>
      </p>
    </>
  );
}
export default Example;
```

## Theming

The text component can be customized by changing any of the default [colors](../theming/colors.mdx) Ionic provides.

## Properties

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

## Events

No events available for this component.

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

No CSS custom properties available for this component.

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
