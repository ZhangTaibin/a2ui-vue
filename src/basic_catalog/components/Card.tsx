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

import type { ComponentContext } from '@a2ui/web_core/v0_9';
import { CardApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { PropType } from 'vue';
import { defineComponent } from 'vue';
import { DeferredChild } from '../../A2uiSurface';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import {
  getBaseContainerStyle,
  getWeightStyle,
  useBasicCatalogStyles,
} from '../utils';

export type CardProps = ResolveProps<typeof CardApi>;

export const Card = createComponentImplementation(
  CardApi,
  defineComponent<CardProps>({
    name: 'Card',
    inheritAttrs: false,
    props: {
      context: {
        type: Object as PropType<ComponentContext>,
        required: true,
      },
      child: {
        type: null,
      },
      weight: Number,
    },
    setup(props) {
      useBasicCatalogStyles();

      return () => {
        const { surface, path: parentPath } = props.context.dataContext;

        return (
          <div
            style={{
              ...getBaseContainerStyle(),
              ...getWeightStyle(props.weight),
              display: 'block',
              border: 'var(--a2ui-card-border, var(--a2ui-border))',
              borderRadius:
                'var(--a2ui-card-border-radius, var(--a2ui-border-radius, 8px))',
              padding: 'var(--a2ui-card-padding, var(--a2ui-spacing-m, 16px))',
              background:
                'var(--a2ui-card-background, var(--a2ui-color-surface, #fff))',
              color: 'var(--a2ui-color-on-surface, #333)',
              boxShadow:
                'var(--a2ui-card-box-shadow, 0 2px 4px rgba(0,0,0,0.1))',
              margin: 'var(--a2ui-card-margin, var(--a2ui-spacing-m))',
            }}
          >
            {props.child && (
              <DeferredChild
                surface={surface}
                id={props.child}
                basePath={parentPath}
              />
            )}
          </div>
        );
      };
    },
  }),
);
