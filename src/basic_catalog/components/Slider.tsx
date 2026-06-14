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

import { SliderApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { CSSProperties, PropType } from 'vue';
import { defineComponent } from 'vue';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { useBasicCatalogStyles } from '../utils';

export type SliderProps = ResolveProps<typeof SliderApi>;

let idCounter = 0;
function useUniqueId() {
  return `a2ui-slider-${idCounter++}`;
}

export const Slider = createComponentImplementation(
  SliderApi,
  defineComponent<SliderProps>({
    name: 'Slider',
    inheritAttrs: false,
    props: {
      label: String,
      value: Number,
      min: Number,
      max: Number,
      setValue: {
        type: Function as PropType<(v: number) => void>,
        required: true,
      },
    },
    setup(props) {
      useBasicCatalogStyles();

      const uniqueId = useUniqueId();

      const containerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--a2ui-spacing-xs, 0.25rem)',
        margin: 'var(--a2ui-slider-margin, var(--a2ui-spacing-m))',
      };

      const headerStyle: CSSProperties = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      };

      const labelStyle: CSSProperties = {
        fontSize:
          'var(--a2ui-slider-label-font-size, var(--a2ui-label-font-size, var(--a2ui-font-size-s)))',
        fontWeight:
          'var(--a2ui-slider-label-font-weight, var(--a2ui-label-font-weight, bold))',
      };

      const valueStyle: CSSProperties = {
        fontSize: 'var(--a2ui-font-size-xs, 0.75rem)',
        color: 'var(--a2ui-text-caption-color, light-dark(#666, #aaa))',
      };

      const inputStyle: CSSProperties = {
        width: '100%',
        cursor: 'pointer',
        accentColor:
          'var(--a2ui-slider-thumb-color, var(--a2ui-color-primary, #007bff))',
        background:
          'var(--a2ui-slider-track-color, var(--a2ui-color-secondary, #e9ecef))',
      };

      const onInput = (e: Event) => {
        const target = e.target as HTMLInputElement;
        props.setValue(Number(target.value));
      };

      return () => (
        <div style={containerStyle}>
          <div style={headerStyle}>
            {props.label && (
              <label for={uniqueId} style={labelStyle}>
                {props.label}
              </label>
            )}
            <span style={valueStyle}>{props.value}</span>
          </div>

          <input
            id={uniqueId}
            type="range"
            min={props.min ?? 0}
            max={props.max}
            value={props.value ?? 0}
            onInput={onInput}
            style={inputStyle}
          />
        </div>
      );
    },
  }),
);
