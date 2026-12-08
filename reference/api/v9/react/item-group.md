# ion-item-group

URL: https://ionicframework.com/docs/api/item-group

Version: v9

Item groups are containers that organize similar [items](./item.mdx) together. They can contain [item dividers](./item-divider.mdx) to divide the items into multiple sections. They can also be used to group [sliding items](./item-sliding.mdx).

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonItem, IonItemDivider, IonItemGroup, IonLabel } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItemGroup>
        <IonItemDivider>
          <IonLabel>A</IonLabel>
        </IonItemDivider>

        <IonItem>
          <IonLabel>Angola</IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel>Argentina</IonLabel>
        </IonItem>
        <IonItem lines="none">
          <IonLabel>Armenia</IonLabel>
        </IonItem>
      </IonItemGroup>

      <IonItemGroup>
        <IonItemDivider>
          <IonLabel>B</IonLabel>
        </IonItemDivider>

        <IonItem>
          <IonLabel>Bangladesh</IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel>Belarus</IonLabel>
        </IonItem>
        <IonItem lines="none">
          <IonLabel>Belgium</IonLabel>
        </IonItem>
      </IonItemGroup>
    </>
  );
}
export default Example;
```

## Sliding Items

**React**

```tsx
import React from 'react';
import {
  IonItem,
  IonItemDivider,
  IonItemGroup,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
} from '@ionic/react';

function Example() {
  return (
    <>
      <IonItemGroup>
        <IonItemDivider>
          <IonLabel>Fruits</IonLabel>
        </IonItemDivider>

        <IonItemSliding>
          <IonItem>
            <IonLabel>Grapes</IonLabel>
          </IonItem>
          <IonItemOptions>
            <IonItemOption>Favorite</IonItemOption>
          </IonItemOptions>
        </IonItemSliding>

        <IonItemSliding>
          <IonItem>
            <IonLabel>Apples</IonLabel>
          </IonItem>
          <IonItemOptions>
            <IonItemOption>Favorite</IonItemOption>
          </IonItemOptions>
        </IonItemSliding>

        <IonItemSliding>
          <IonItem lines="none">
            <IonLabel>Bananas</IonLabel>
          </IonItem>
          <IonItemOptions>
            <IonItemOption>Favorite</IonItemOption>
          </IonItemOptions>
        </IonItemSliding>
      </IonItemGroup>

      <IonItemGroup>
        <IonItemDivider>
          <IonLabel>Vegetables</IonLabel>
        </IonItemDivider>

        <IonItemSliding>
          <IonItem>
            <IonLabel>Carrots</IonLabel>
          </IonItem>
          <IonItemOptions>
            <IonItemOption>Favorite</IonItemOption>
          </IonItemOptions>
        </IonItemSliding>

        <IonItemSliding>
          <IonItem>
            <IonLabel>Broccoli</IonLabel>
          </IonItem>
          <IonItemOptions>
            <IonItemOption>Favorite</IonItemOption>
          </IonItemOptions>
        </IonItemSliding>

        <IonItemSliding>
          <IonItem lines="none">
            <IonLabel>Celery</IonLabel>
          </IonItem>
          <IonItemOptions>
            <IonItemOption>Favorite</IonItemOption>
          </IonItemOptions>
        </IonItemSliding>
      </IonItemGroup>
    </>
  );
}
export default Example;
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

No CSS custom properties available for this component.

## Slots

No slots available for this component.
