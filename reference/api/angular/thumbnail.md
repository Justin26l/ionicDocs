# ion-thumbnail

URL: https://ionicframework.com/docs/api/thumbnail

Version: v8

[shadow](/docs/reference/glossary#shadow)

Thumbnails are square components that usually wrap an image or icon. They can be used to make it easier to display a group of larger images or provide a preview of the full-size image.

Thumbnails can be used by themselves or inside of any element. If placed inside of an `ion-item`, the thumbnail will resize to fit the parent component. To position a thumbnail on the left or right side of an item, set the slot to `start` or `end`, respectively.

## Basic Usage

**Angular · `src/app/example.component.html`**

```html
<ion-thumbnail>
  <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/thumbnail.svg" />
</ion-thumbnail>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonThumbnail } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonThumbnail],
})
export class ExampleComponent {}
```

## Item Thumbnails

**Angular · `src/app/example.component.html`**

```html
<ion-item>
  <ion-thumbnail slot="start">
    <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/thumbnail.svg" />
  </ion-thumbnail>
  <ion-label>Item Thumbnail</ion-label>
</ion-item>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonItem, IonLabel, IonThumbnail } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonItem, IonLabel, IonThumbnail],
})
export class ExampleComponent {}
```

## Theming

### CSS Custom Properties

**Angular · `src/app/example.component.html`**

```html
<ion-thumbnail>
  <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/thumbnail.svg" />
</ion-thumbnail>
```

**Angular · `src/app/example.component.css`**

```css
ion-thumbnail {
  --size: 140px;
  --border-radius: 14px;
}
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonThumbnail } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonThumbnail],
})
export class ExampleComponent {}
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
