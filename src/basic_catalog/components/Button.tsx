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
import { ButtonApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { PropType } from 'vue';
import { defineComponent } from 'vue';
import { DeferredChild } from '../../A2uiSurface';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { useBasicCatalogStyles } from '../utils';
import styles from './Button.module.css';

export type ButtonProps = ResolveProps<typeof ButtonApi>;
export type ButtonVariant = 'default' | 'primary' | 'borderless';

export const Button = createComponentImplementation(
  ButtonApi,
  defineComponent<ButtonProps>({
    name: 'Button',
    inheritAttrs: false,
    props: {
      context: {
        type: Object as PropType<ComponentContext>,
        required: true,
      },
      child: String,
      variant: {
        type: String as PropType<ButtonVariant>,
        default: 'default',
      },
      isValid: {
        type: Boolean,
        default() {
          return null;
        },
      },
      action: Function,
    },
    setup(props) {
      useBasicCatalogStyles();

      return () => {
        const { surface, path: parentPath } = props.context.dataContext;

        const classes = [styles.button];

        if (props.variant === 'primary') {
          classes.push(styles.primary);
        } else if (props.variant === 'borderless') {
          classes.push(styles.borderless);
        }

        return (
          <button
            class={classes.join(' ')}
            disabled={props.isValid === false}
            onClick={props.action}
          >
            {props.child && (
              <DeferredChild
                surface={surface}
                id={props.child}
                basePath={parentPath}
              />
            )}
          </button>
        );
      };
    },
  }),
);
