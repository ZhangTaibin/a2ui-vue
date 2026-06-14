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
import { ListApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { CSSProperties, PropType } from 'vue';
import { defineComponent } from 'vue';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { mapAlign, useBasicCatalogStyles } from '../utils';
import { ChildList } from './ChildList';

export type ListProps = ResolveProps<typeof ListApi>;

export const List = createComponentImplementation(
  ListApi,
  defineComponent<ListProps>({
    name: 'List',
    inheritAttrs: false,
    props: {
      context: {
        type: Object as PropType<ComponentContext>,
        required: true,
      },
      children: {
        type: Array as PropType<Array<unknown>>,
        default: () => [],
      },
      direction: String,
      align: String,
    },
    setup(props) {
      useBasicCatalogStyles();

      return () => {
        const isHorizontal = props.direction === 'horizontal';

        const style: CSSProperties = {
          display: 'flex',
          flexDirection: isHorizontal ? 'row' : 'column',
          alignItems: mapAlign(props.align),
          overflowX: isHorizontal ? 'auto' : 'hidden',
          overflowY: isHorizontal ? 'hidden' : 'auto',
          gap: 'var(--a2ui-list-gap, var(--a2ui-spacing-s))',
          padding: 'var(--a2ui-list-padding, 0)',
        };
        return (
          <div style={style}>
            <ChildList context={props.context} childList={props.children} />
          </div>
        );
      };
    },
  }),
);
