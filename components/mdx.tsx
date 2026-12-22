import defaultComponents from 'fumadocs-ui/mdx';
import { APIPage } from 'fumadocs-openapi/ui';
import { ImageLightbox } from './lightbox';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultComponents,
    APIPage,
    img: (props) => {
      const thumbnail = <defaultComponents.img {...props} />;
      // Fumadocs imports local Markdown images as Next.js static image data.
      const source: unknown = props.src;
      const src = source && typeof source === 'object' && 'src' in source ? source.src : source;
      if (!props.alt || typeof src !== 'string') return thumbnail;
      return <ImageLightbox src={src} alt={props.alt}>{thumbnail}</ImageLightbox>;
    },
    ...components,
  };
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
