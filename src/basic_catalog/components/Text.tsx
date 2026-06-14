/**
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { TextApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { CSSProperties, PropType } from 'vue';
import { computed, defineComponent } from 'vue';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { useMarkdown } from '../hooks/useMarkdown';
import {
  getBaseLeafStyle,
  getWeightStyle,
  useBasicCatalogStyles,
} from '../utils';
import styles from './Text.module.css';

export type TextProps = ResolveProps<typeof TextApi>;

export type TextAariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'caption' | 'body';

/**
 * Wraps the plain text with appropriate Markdown syntax based on the requested variant.
 *
 * @param text The plain text to be wrapped.
 * @param variant The typography variant (e.g., 'h1', 'caption').
 * @returns The text wrapped in Markdown syntax.
 */
const handleVariant = (text: string, variant?: string): string => {
  switch (variant) {
    case 'h1':
      return `# ${text}`;
    case 'h2':
      return `## ${text}`;
    case 'h3':
      return `### ${text}`;
    case 'h4':
      return `#### ${text}`;
    case 'h5':
      return `##### ${text}`;
    case 'caption':
      return `*${text}*`;
    default:
      return text;
  }
};

export const Text = createComponentImplementation(
  TextApi,
  defineComponent<TextProps>({
    name: 'Text',
    inheritAttrs: false,
    props: {
      text: String,
      variant: String as PropType<TextAariant>,
      weight: Number,
    },
    setup(props) {
      useBasicCatalogStyles();

      const markdownText = computed(() => {
        const text =
          typeof props.text === 'string'
            ? props.text
            : String(props.text ?? '');
        return handleVariant(text, props.variant);
      });

      const htmlRef = useMarkdown(markdownText);

      return () => {
        const style: CSSProperties = {
          ...getBaseLeafStyle(),
          ...getWeightStyle(props.weight),
        };

        const isCaption = props.variant === 'caption';
        const classes = [
          styles.a2uiText,
          isCaption ? styles.a2uiCaption : props.variant || 'body',
        ];

        if (htmlRef.value === null) {
          classes.push('no-markdown-renderer');
        }

        if (isCaption) {
          return htmlRef.value !== null ? (
            <span
              class={classes.join(' ')}
              style={style}
              innerHTML={htmlRef.value}
            />
          ) : (
            <span class={classes.join(' ')} style={style}>
              {markdownText.value}
            </span>
          );
        }

        return htmlRef.value !== null ? (
          <div
            class={classes.join(' ')}
            style={style}
            innerHTML={htmlRef.value}
          />
        ) : (
          <div class={classes.join(' ')} style={style}>
            {markdownText.value}
          </div>
        );
      };
    },
  }),
);
