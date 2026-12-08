# ion-grid

URL: https://ionicframework.com/docs/api/grid

Version: v9

[shadow](/docs/reference/glossary#shadow)

The grid is a powerful mobile-first flexbox system for building custom layouts. It is composed of three units — a grid, [row(s)](./row.mdx) and [column(s)](./col.mdx). Columns will expand to fill the row, and will resize to fit additional columns. It is based on a 12 column layout with different breakpoints based on the screen size. The number of columns can be customized using CSS.

## Overview

- Grids act as a container for all rows and columns. Grids take up the full width of their container, but adding the `fixed` property will set the width based on the screen size, refer to [Fixed Grid](#fixed-grid) below.
- Rows are horizontal groups of columns that line the columns up properly.
- Content should be placed within columns, and only columns may be immediate children of rows.
- The `size` property indicates the number of columns to use out of the default 12 per row. So, `size="4"` can be added to a column in order to take up 1/3 of the grid, or 4 of the 12 columns.
- Columns without a value for size will automatically have equal widths. For example, four columns will each automatically be 25% wide.
- Column widths are set as a percentage, so they’re always fluid and sized relative to their parent element.
- There is padding between individual columns. However, the padding can be removed from the grid and columns by adding the `ion-no-padding` class to the grid. Refer to the [CSS Utilities](../layout/css-utilities.mdx) for more styles that can be applied to the grid.
- There are five grid tiers, one for each responsive breakpoint: all breakpoints (extra small), small, medium, large, and extra large.
- Grid tiers are based on minimum widths, meaning they apply to their tier and all those larger than them (e.g., `size-sm="4"` applies to small, medium, large, and extra large devices).
- Grids can be customized via CSS variables. Refer to [Customizing the Grid](#customizing-the-grid).

## Default Breakpoints

The default breakpoints for the grid and the corresponding properties are defined in the table below. Breakpoint values can not be customized at this time. For more information on why they can't be customized, refer to [Variables in Media Queries](../theming/advanced.mdx#variables-in-media-queries).

| Name | Value | Width Property | Offset Property | Push Property | Pull Property | Description |
| --- | --- | --- | --- | --- | --- | --- |
| xs | 0 | `size` | `offset` | `push` | `pull` | Set columns when (min-width: 0) |
| sm | 576px | `sizeSm` | `offsetSm` | `pushSm` | `pullSm` | Set columns when (min-width: 576px) |
| md | 768px | `sizeMd` | `offsetMd` | `pushMd` | `pullMd` | Set columns when (min-width: 768px) |
| lg | 992px | `sizeLg` | `offsetLg` | `pushLg` | `pullLg` | Set columns when (min-width: 992px) |
| xl | 1200px | `sizeXl` | `offsetXl` | `pushXl` | `pullXl` | Set columns when (min-width: 1200px) |

## Basic Usage

By default, columns will take up equal width inside of a row for all devices and screen sizes.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
        </IonRow>
      </IonGrid>

      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
          <IonCol>4</IonCol>
          <IonCol>5</IonCol>
          <IonCol>6</IonCol>
        </IonRow>
      </IonGrid>

      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
          <IonCol>4</IonCol>
          <IonCol>5</IonCol>
          <IonCol>6</IonCol>
          <IonCol>7</IonCol>
          <IonCol>8</IonCol>
          <IonCol>9</IonCol>
          <IonCol>10</IonCol>
          <IonCol>11</IonCol>
          <IonCol>12</IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

## Fixed Grid

Grids take up 100% width of their container. By adding the `fixed` property to the grid, the width will be set based on the screen size. The width of the grid for each breakpoint is listed in the table below, but it can be customized. For more information, refer to [Customizing the Grid](#customizing-the-grid). Open the below example in StackBlitz and resize the screen to observe how the grid width changes.

| Name | Value  | Description                                       |
| ---- | ------ | ------------------------------------------------- |
| xs   | 100%   | Width is 100% for xs screens                      |
| sm   | 540px  | Set grid width to 540px when (min-width: 576px)   |
| md   | 720px  | Set grid width to 720px when (min-width: 768px)   |
| lg   | 960px  | Set grid width to 960px when (min-width: 992px)   |
| xl   | 1140px | Set grid width to 1140px when (min-width: 1200px) |

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonGrid fixed={true}>
      <IonRow>
        <IonCol>1</IonCol>
        <IonCol>2</IonCol>
        <IonCol>3</IonCol>
      </IonRow>
    </IonGrid>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

## Column Size

Columns can be set to specific sizes to take up a certain number out of the total number of columns, or resize their width based on the content. The default number of columns is 12, but this can be customized. Refer to the [Number of Columns](#number-of-columns) section below for more information.

### Content-based size

By setting the `size` to `"auto"` the column can size itself based on the natural width of its content. This is necessary when setting a column to an absolute width, such as a specific number of pixels. The columns next to the auto-width column will resize to fill the row.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonInput, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>
        Column 1 has <code>size</code> set to <code>"auto"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol size="auto">1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Column 3 contains an input and has <code>size</code> set to <code>"auto"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol size="auto">
            <IonInput placeholder="3"></IonInput>
          </IonCol>
          <IonCol>4</IonCol>
          <IonCol>5</IonCol>
          <IonCol>6</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Column 2 has <code>size</code> set to <code>"auto"</code> and a defined width
      </b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol size="auto">
            <div style={{ width: '150px' }}>2</div>
          </IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
}
```

### Specified size

Set the `size` of a column and the others will automatically resize around it. If a size is specified on all of the columns and it doesn't add up to the total number of columns, there will be empty space after the columns.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>
        Column 2 has <code>size</code> set to <code>"8"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol size="8">2</IonCol>
          <IonCol>3</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Columns 3 & 4 have <code>size</code> set to <code>"3"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol size="3">3</IonCol>
          <IonCol size="3">4</IonCol>
          <IonCol>5</IonCol>
          <IonCol>6</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Columns 1 & 2 have <code>size</code> set to <code>"4"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol size="4">1</IonCol>
          <IonCol size="4">2</IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

### Responsive size

The `size` property will change the column width for all [breakpoints](#default-breakpoints). Column also provides several size properties with the breakpoint name appended to the end of "size". These properties can be used to change the width of the column based on the screen size. Open the below example in StackBlitz and resize the screen to observe how the column widths change.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>Stacked for xs breakpoint, equal width for sm and up</b>
      <IonGrid>
        <IonRow>
          <IonCol size="12" size-sm="3">
            1
          </IonCol>
          <IonCol size="12" size-sm="3">
            2
          </IonCol>
          <IonCol size="12" size-sm="3">
            3
          </IonCol>
          <IonCol size="12" size-sm="3">
            4
          </IonCol>
        </IonRow>
      </IonGrid>

      <b>Equal width until md breakpoint, last column takes full width for md and up</b>
      <IonGrid>
        <IonRow>
          <IonCol size-md="6">1</IonCol>
          <IonCol size-md="6">2</IonCol>
          <IonCol size-md="12">3</IonCol>
        </IonRow>
      </IonGrid>

      <b>2 per row until md breakpoint, 3 per row for md, equal width for lg and up</b>
      <IonGrid>
        <IonRow>
          <IonCol size="6" size-md="4" size-lg="2">
            1
          </IonCol>
          <IonCol size="6" size-md="4" size-lg="2">
            2
          </IonCol>
          <IonCol size="6" size-md="4" size-lg="2">
            3
          </IonCol>
          <IonCol size="6" size-md="4" size-lg="2">
            4
          </IonCol>
          <IonCol size="6" size-md="4" size-lg="2">
            5
          </IonCol>
          <IonCol size="6" size-md="4" size-lg="2">
            6
          </IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

## Column Offset

Columns can be offset to shift to the right by a certain number of columns out of the total number of columns.

### Specified offset

Columns can be moved to the right by using the `offset` property. This property increases the left margin of the column by the number of specified columns. It also shifts the columns to the right of it, if any exist.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>
        Column 2 has <code>offset</code> set to <code>"3"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol offset="3">2</IonCol>
          <IonCol>3</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Column 5 has <code>offset</code> set to <code>"2"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
          <IonCol>4</IonCol>
          <IonCol offset="2">5</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Column 1 has <code>offset</code> set to <code>"4"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol size="2" offset="4">
            1
          </IonCol>
          <IonCol size="2">2</IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

### Responsive offset

The `offset` property will change the column's left margin for all [breakpoints](#default-breakpoints). Column also provides several offset properties with the breakpoint name appended to the end of "offset". These properties can be used to change the offset of the column based on the screen size. Open the below example in StackBlitz and resize the screen to observe how the column offsets change.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>No offset for xs breakpoint, offset 1st column for sm and up</b>
      <IonGrid>
        <IonRow>
          <IonCol offset-sm="2">1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
          <IonCol>4</IonCol>
          <IonCol>5</IonCol>
        </IonRow>
      </IonGrid>

      <b>No offset for xs breakpoint, offset last 3 columns for md and up</b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol offset-md="2">2</IonCol>
          <IonCol offset-md="2">3</IonCol>
          <IonCol offset-md="2">4</IonCol>
        </IonRow>
      </IonGrid>

      <b>Offset all columns by 6 for xs breakpoint, offset by 4 for md, offset by 2 for lg and up</b>
      <IonGrid>
        <IonRow>
          <IonCol offset="6" offset-md="4" offset-lg="2">
            1
          </IonCol>
          <IonCol offset="6" offset-md="4" offset-lg="2">
            2
          </IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

## Column Push & Pull

Columns can be pushed to to the right or pulled to the left by a certain number of columns out of the total number of columns.

### Specified push & pull

Reorder the columns by adding the `push` and `pull` properties. These properties adjust the `left` and `right` of the columns by the specified number of columns making it easy to reorder columns. This will cause columns to overlap if they are shifted to where another column is positioned.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>
        Column 1 has <code>push</code> set to <code>"4"</code> and column 2 has <code>pull</code> set to{' '}
        <code>"4"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol push="4">1</IonCol>
          <IonCol pull="4">2</IonCol>
          <IonCol>3</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Column 2 has <code>push</code> set to <code>"4"</code> and column 3 & 4 have <code>pull</code> set to{' '}
        <code>"2"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol push="4">2</IonCol>
          <IonCol pull="2">3</IonCol>
          <IonCol pull="2">4</IonCol>
          <IonCol>5</IonCol>
          <IonCol>6</IonCol>
        </IonRow>
      </IonGrid>

      <b>
        Column 1 has <code>push</code> set to <code>"3"</code> and column 2 has <code>pull</code> set to{' '}
        <code>"9"</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol size="9" push="3">
            1
          </IonCol>
          <IonCol size="3" pull="9">
            2
          </IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

### Responsive push & pull

The `push` and `pull` properties will change the column's position for all [breakpoints](#default-breakpoints). Column also provides several `push` and `pull` properties with the breakpoint name appended to the end of "push" / "pull". These properties can be used to change the position of the column based on the screen size. Open the below example in StackBlitz and resize the screen to observe how the column positions change.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>No change for xs breakpoint, push 1st column & pull 2nd column for sm and up</b>
      <IonGrid>
        <IonRow>
          <IonCol push-sm="6">1</IonCol>
          <IonCol pull-sm="6">2</IonCol>
        </IonRow>
      </IonGrid>

      <b>No change for xs breakpoint, push middle columns & pull last column for md and up</b>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol push-md="3">2</IonCol>
          <IonCol push-md="3">3</IonCol>
          <IonCol pull-md="6">4</IonCol>
        </IonRow>
      </IonGrid>

      <b>Switch first and last 3 columns for xs breakpoints, reverse columns for lg and up</b>
      <IonGrid>
        <IonRow>
          <IonCol push="6" push-lg="10">
            1
          </IonCol>
          <IonCol push="6" push-lg="6">
            2
          </IonCol>
          <IonCol push="6" push-lg="2">
            3
          </IonCol>
          <IonCol pull="6" pull-lg="2">
            4
          </IonCol>
          <IonCol pull="6" pull-lg="6">
            5
          </IonCol>
          <IonCol pull="6" pull-lg="10">
            6
          </IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

## Alignment

### Vertical Alignment

All columns can be vertically aligned inside of a row by adding different classes to the row. For a list of available classes, refer to [css utilities](../layout/css-utilities.mdx#flex-container-properties).

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>Columns aligned at the top</b>
      <IonGrid>
        <IonRow className="ion-align-items-start">
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
          <IonCol>
            4 <br /># <br /># <br /># <br />
          </IonCol>
        </IonRow>
      </IonGrid>

      <b>Columns aligned at the center</b>
      <IonGrid>
        <IonRow className="ion-align-items-center">
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
          <IonCol>
            4 <br /># <br /># <br /># <br />
          </IonCol>
        </IonRow>
      </IonGrid>

      <b>Columns aligned at the bottom</b>
      <IonGrid>
        <IonRow className="ion-align-items-end">
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
          <IonCol>
            4 <br /># <br /># <br /># <br />
          </IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

### Horizontal Alignment

All columns can be horizontally aligned inside of a row by adding different classes to the row. For a list of available classes, refer to [css utilities](../layout/css-utilities.mdx#flex-container-properties).

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>Columns aligned at the start</b>
      <IonGrid>
        <IonRow className="ion-justify-content-start">
          <IonCol size="3">1</IonCol>
          <IonCol size="3">2</IonCol>
        </IonRow>
      </IonGrid>

      <b>Columns aligned at the center</b>
      <IonGrid>
        <IonRow className="ion-justify-content-center">
          <IonCol size="3">1</IonCol>
          <IonCol size="3">2</IonCol>
        </IonRow>
      </IonGrid>

      <b>Columns aligned at the end</b>
      <IonGrid>
        <IonRow className="ion-justify-content-end">
          <IonCol size="3">1</IonCol>
          <IonCol size="3">2</IonCol>
        </IonRow>
      </IonGrid>

      <b>Columns aligned with space around</b>
      <IonGrid>
        <IonRow className="ion-justify-content-around">
          <IonCol size="3">1</IonCol>
          <IonCol size="3">2</IonCol>
        </IonRow>
      </IonGrid>

      <b>Columns aligned with space between</b>
      <IonGrid>
        <IonRow className="ion-justify-content-between">
          <IonCol size="3">1</IonCol>
          <IonCol size="3">2</IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

## Customizing the Grid

Using our built-in CSS variables, it’s possible to customize the predefined grid attributes. Change the values of the padding, the number of columns, and more.

### Fixed Width

The width of a fixed grid can be set for all breakpoints with the `--ion-grid-width` CSS variable. To override individual breakpoints, use the `--ion-grid-width-{breakpoint}` CSS variables. The default value for each of the breakpoints can be found in the [Fixed Grid](#fixed-grid) section. Open the below example in StackBlitz and resize the screen to observe how the grid width changes.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonGrid fixed={true}>
      <IonRow>
        <IonCol>1</IonCol>
        <IonCol>2</IonCol>
        <IonCol>3</IonCol>
      </IonRow>
    </IonGrid>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-grid {
  --ion-grid-width: 50%;

  --ion-grid-width-xs: 50%;
  --ion-grid-width-sm: 288px;
  --ion-grid-width-md: 384px;
  --ion-grid-width-lg: 480px;
  --ion-grid-width-xl: 570px;
}

ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

### Number of Columns

The number of grid columns can be modified with the `--ion-grid-columns` CSS variable. By default there are 12 grid columns, but this can be changed to any positive integer and be used to calculate the width of each individual column.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <b>
        Total number of columns is set to <code>6</code>, column <code>size</code> is set to <code>1</code>
      </b>
      <IonGrid>
        <IonRow>
          <IonCol size="1">1</IonCol>
          <IonCol size="1">2</IonCol>
          <IonCol size="1">3</IonCol>
          <IonCol size="1">4</IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-grid {
  --ion-grid-columns: 6;
}

ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

### Padding

The padding on the grid container can be set for all breakpoints with the `--ion-grid-padding` CSS variable. To override individual breakpoints, use the `--ion-grid-padding-{breakpoint}` CSS variables.

The padding on the columns can be set for all breakpoints with the `--ion-grid-column-padding` CSS variable. To override individual breakpoints, use the `--ion-grid-column-padding-{breakpoint}` CSS variables.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonCol, IonGrid, IonRow } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonGrid>
        <IonRow>
          <IonCol>1</IonCol>
          <IonCol>2</IonCol>
          <IonCol>3</IonCol>
        </IonRow>
      </IonGrid>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-grid {
  --ion-grid-padding: 20px;

  --ion-grid-padding-xs: 20px;
  --ion-grid-padding-sm: 20px;
  --ion-grid-padding-md: 20px;
  --ion-grid-padding-lg: 20px;
  --ion-grid-padding-xl: 20px;

  --ion-grid-column-padding: 30px;

  --ion-grid-column-padding-xs: 30px;
  --ion-grid-column-padding-sm: 30px;
  --ion-grid-column-padding-md: 30px;
  --ion-grid-column-padding-lg: 30px;
  --ion-grid-column-padding-xl: 30px;
}

ion-col {
  background-color: #135d54;
  border: solid 1px #fff;
  color: #fff;
  text-align: center;
}
```

## Properties

### fixed

| | |
| --- | --- |
| **Description** | If `true`, the grid will have a fixed width based on the screen size. |
| **Attribute** | `fixed` |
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
| `--ion-grid-padding` | Padding for the Grid |
| `--ion-grid-padding-lg` | Padding for the Grid on lg screens |
| `--ion-grid-padding-md` | Padding for the Grid on md screens |
| `--ion-grid-padding-sm` | Padding for the Grid on sm screens |
| `--ion-grid-padding-xl` | Padding for the Grid on xl screens |
| `--ion-grid-padding-xs` | Padding for the Grid on xs screens |
| `--ion-grid-width` | Width of the fixed Grid |
| `--ion-grid-width-lg` | Width of the fixed Grid on lg screens |
| `--ion-grid-width-md` | Width of the fixed Grid on md screens |
| `--ion-grid-width-sm` | Width of the fixed Grid on sm screens |
| `--ion-grid-width-xl` | Width of the fixed Grid on xl screens |
| `--ion-grid-width-xs` | Width of the fixed Grid on xs screens |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
