import type * as React from "react";

type IconifyIconProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  icon: string;
  width?: string | number;
  height?: string | number;
  inline?: boolean | string;
  mode?: string;
  flip?: string;
  rotate?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "iconify-icon": IconifyIconProps;
    }
  }
}

export {};
