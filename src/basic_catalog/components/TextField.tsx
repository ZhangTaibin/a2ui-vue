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

import { TextFieldApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { PropType } from 'vue';
import { defineComponent } from 'vue';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { useBasicCatalogStyles } from '../utils';
import styles from './TextField.module.css';

export type TextFieldProps = ResolveProps<typeof TextFieldApi>;
export type TextFieldVariant = 'number' | 'shortText' | 'longText' | 'obscured';

let idCounter = 0;
function useUniqueId() {
  return `a2ui-textfield-${idCounter++}`;
}

export const TextField = createComponentImplementation(
  TextFieldApi,
  defineComponent<TextFieldProps>({
    name: 'TextField',
    inheritAttrs: false,
    props: {
      label: String,
      value: String,
      variant: String as PropType<TextFieldVariant>,
      validationErrors: Array as PropType<string[]>,
      setValue: {
        type: Function as PropType<(v: string) => void>,
        required: true,
      },
    },
    setup(props) {
      useBasicCatalogStyles();

      const uniqueId = useUniqueId();

      const onInput = (e: Event) => {
        const target = e.target as HTMLInputElement | HTMLTextAreaElement;
        props.setValue(target.value);
      };

      return () => {
        const isLong = props.variant === 'longText';
        const type =
          props.variant === 'number'
            ? 'number'
            : props.variant === 'obscured'
              ? 'password'
              : 'text';

        const hasError =
          props.validationErrors && props.validationErrors.length > 0;
        const inputClasses = `${styles.input} ${hasError ? styles.invalid : ''}`;

        return (
          <div class={styles.host}>
            {props.label && (
              <label for={uniqueId} class={styles.label}>
                {props.label}
              </label>
            )}

            {isLong ? (
              <textarea
                id={uniqueId}
                class={inputClasses}
                value={props.value || ''}
                onInput={onInput}
              />
            ) : (
              <input
                id={uniqueId}
                type={type}
                class={inputClasses}
                value={props.value || ''}
                onInput={onInput}
              />
            )}

            {hasError && (
              <span class={styles.error}>{props.validationErrors?.[0]}</span>
            )}
          </div>
        );
      };
    },
  }),
);
