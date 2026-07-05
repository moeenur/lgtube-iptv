declare module '@enact/sandstone/Button' {
  import type { ButtonHTMLAttributes, ReactNode } from 'react';

  export default function Button(
    props: ButtonHTMLAttributes<HTMLButtonElement> & {
      children?: ReactNode;
      size?: 'small' | 'large';
    },
  ): JSX.Element;
}

declare module '@enact/sandstone/Input' {
  export default function Input(props: {
    'aria-label'?: string;
    placeholder?: string;
    value?: string;
    onChange?: (event: { value: string }) => void;
  }): JSX.Element;
}

declare module '@enact/sandstone/Item' {
  import type { HTMLAttributes, ReactNode } from 'react';

  export default function Item(
    props: HTMLAttributes<HTMLDivElement> & {
      children?: ReactNode;
    },
  ): JSX.Element;
}

declare module '@enact/sandstone/Scroller' {
  import type { HTMLAttributes, ReactNode } from 'react';

  export default function Scroller(
    props: HTMLAttributes<HTMLDivElement> & {
      children?: ReactNode;
    },
  ): JSX.Element;
}

declare module '@enact/sandstone/styles/skin.less';
