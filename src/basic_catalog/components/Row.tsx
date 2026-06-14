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
import { RowApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { PropType } from 'vue';
import { defineComponent } from 'vue';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import {
  getWeightStyle,
  mapAlign,
  mapJustify,
  useBasicCatalogStyles,
} from '../utils';
import { ChildList } from './ChildList';

export type RowProps = ResolveProps<typeof RowApi>;

export const Row = createComponentImplementation(
  RowApi,
  defineComponent<RowProps>({
    name: 'Row',
    inheritAttrs: false,
    props: {
      context: {
        type: Object as PropType<ComponentContext>,
        required: true,
      },
      children: {
        type: Object as PropType<Array<unknown>>,
        default() {
          return [];
        },
      },
      weight: Number,
      justify: String,
      align: String,
    },
    setup(props) {
      useBasicCatalogStyles();

      return () => (
        <div
          style={{
            ...getWeightStyle(props.weight),
            display: 'flex',
            flexDirection: 'row',
            justifyContent: mapJustify(props.justify),
            alignItems: mapAlign(props.align),
            gap: 'var(--a2ui-row-gap, var(--a2ui-spacing-m))',
          }}
        >
          <ChildList context={props.context} childList={props.children} />
        </div>
      );
    },
  }),
);
