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
import { ChoicePickerApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { PropType } from 'vue';
import { computed, defineComponent, ref } from 'vue';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { useBasicCatalogStyles } from '../utils';
import styles from './ChoicePicker.module.css';

export type ChoicePickerProps = ResolveProps<typeof ChoicePickerApi>;

export const ChoicePicker = createComponentImplementation(
  ChoicePickerApi,
  defineComponent<ChoicePickerProps>({
    name: 'ChoicePicker',
    inheritAttrs: false,
    props: {
      context: {
        type: Object as PropType<ComponentContext>,
        required: true,
      },
      label: String,
      value: Array as PropType<string[]>,
      variant: String,
      filterable: Boolean,
      displayStyle: String,
      options: Array as PropType<ChoicePickerProps['options']>,
      setValue: {
        type: Function as PropType<(v: string[]) => void>,
        required: true,
      },
    },
    setup(props) {
      useBasicCatalogStyles();

      const filter = ref('');

      const values = computed(() => {
        return Array.isArray(props.value) ? props.value : [];
      });

      const isMutuallyExclusive = computed(() => {
        return props.variant === 'mutuallyExclusive';
      });

      const options = computed(() => {
        if (!Array.isArray(props.options)) return [];

        return props.options.filter(
          (opt) =>
            !props.filterable ||
            filter.value === '' ||
            String(opt.label)
              .toLowerCase()
              .includes(filter.value.toLowerCase()),
        );
      });

      const onToggle = (val: string) => {
        if (isMutuallyExclusive.value) {
          props.setValue([val]);
        } else {
          const newValues = values.value.includes(val)
            ? values.value.filter((v) => v !== val)
            : [...values.value, val];
          props.setValue(newValues);
        }
      };

      return () => {
        const listClasses = `${styles.options} ${
          props.displayStyle === 'chips' ? styles.chips : ''
        }`;

        return (
          <div class={styles.host}>
            {props.label && <strong class={styles.label}>{props.label}</strong>}

            {props.filterable && (
              <input
                type="text"
                placeholder="Filter options..."
                value={filter.value}
                onInput={(e) =>
                  (filter.value = (e.target as HTMLInputElement).value)
                }
                class={styles.filterInput}
              />
            )}

            <div class={listClasses}>
              {options.value.map((opt, i: number) => {
                const isSelected = values.value.includes(opt.value);

                if (props.displayStyle === 'chips') {
                  return (
                    <button
                      key={i}
                      onClick={() => onToggle(opt.value)}
                      class={`${styles.chip} ${isSelected ? styles.selected : ''}`}
                      aria-pressed={isSelected}
                    >
                      {opt.label}
                    </button>
                  );
                }

                return (
                  <label key={i} class={styles.optionLabel}>
                    <input
                      type={isMutuallyExclusive.value ? 'radio' : 'checkbox'}
                      checked={isSelected}
                      onChange={() => onToggle(opt.value)}
                      name={
                        isMutuallyExclusive.value
                          ? `choice-${props.context.componentModel.id}`
                          : undefined
                      }
                    />
                    <span class={styles.optionText}>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      };
    },
  }),
);
