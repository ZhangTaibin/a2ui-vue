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
import { defineComponent, type PropType } from 'vue';
import { DeferredChild } from '../../A2uiSurface';

export const ChildList = defineComponent({
  name: 'ChildList',
  inheritAttrs: false,
  props: {
    childList: {
      type: Array as PropType<Array<unknown>>,
    },
    context: {
      type: Object as PropType<ComponentContext>,
      required: true,
    },
  },
  setup(props) {
    return () => {
      if (!Array.isArray(props.childList)) {
        return null;
      }

      const { surface, path: parentPath } = props.context.dataContext;
      return (
        <>
          {props.childList.map((item: unknown, i: number) => {
            // The new binder outputs objects like { id: string, basePath: string } for arrays of structural nodes
            if (item && typeof item === 'object' && 'id' in item) {
              const node = item as { id: string; basePath?: string };
              return (
                <DeferredChild
                  key={`${node.id}-${i}`}
                  surface={surface}
                  id={node.id}
                  basePath={node.basePath ?? parentPath}
                />
              );
            }

            // Fallback for static string lists
            if (typeof item === 'string') {
              return (
                <DeferredChild
                  key={`${item}-${i}`}
                  surface={surface}
                  id={item}
                  basePath={parentPath}
                />
              );
            }

            return null;
          })}
        </>
      );
    };
  },
});
