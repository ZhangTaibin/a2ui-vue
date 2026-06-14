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
import { TabsApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { CSSProperties, PropType } from 'vue';
import { defineComponent, ref } from 'vue';
import { DeferredChild } from '../../A2uiSurface';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { useBasicCatalogStyles } from '../utils';

export type TabsProps = ResolveProps<typeof TabsApi>;

export const Tabs = createComponentImplementation(
  TabsApi,
  defineComponent<TabsProps>({
    name: 'Tabs',
    inheritAttrs: false,
    props: {
      context: {
        type: Object as PropType<ComponentContext>,
        required: true,
      },
      tabs: Array as PropType<TabsProps['tabs']>,
    },
    setup(props) {
      useBasicCatalogStyles();

      const selectedIndex = ref(0);

      const tabsContainer: CSSProperties = {
        display: 'block',
      };

      const tabsHeaders: CSSProperties = {
        display: 'flex',
        gap: 'var(--a2ui-spacing-xs, 0.25rem)',
        borderBottom:
          'var(--a2ui-tabs-border, var(--a2ui-border-width, 1px) solid var(--a2ui-color-border, #ccc))',
        marginBottom: 'var(--a2ui-spacing-m, 0.5rem)',
      };

      const tabsHeaderBase: CSSProperties = {
        padding: 'var(--a2ui-spacing-m, 0.5rem) var(--a2ui-spacing-l, 1rem)',
        background: 'var(--a2ui-tabs-header-background, transparent)',
        color: 'var(--a2ui-tabs-header-color, var(--a2ui-color-on-surface))',
        border: 'none',
        borderRadius:
          'var(--a2ui-border-radius, 0.25rem) var(--a2ui-border-radius, 0.25rem) 0 0',
        cursor: 'pointer',
        fontFamily: 'inherit',
      };

      const tabsHeaderActive: CSSProperties = {
        background:
          'var(--a2ui-tabs-header-background-active, var(--a2ui-color-secondary, #eee))',
        color:
          'var(--a2ui-tabs-header-color-active, var(--a2ui-color-on-secondary, #333))',
      };

      const content: CSSProperties = {
        padding:
          'var(--a2ui-tabs-content-padding, 0 var(--a2ui-spacing-m, 0.5rem))',
      };

      return () => {
        const { surface, path: parentPath } = props.context.dataContext;

        const activeTab = props.tabs[selectedIndex.value];

        return (
          <div style={tabsContainer}>
            <div style={tabsHeaders}>
              {props.tabs.map((tab, i) => (
                <button
                  key={i}
                  onClick={() => (selectedIndex.value = i)}
                  style={{
                    ...tabsHeaderBase,
                    ...(selectedIndex.value === i ? tabsHeaderActive : {}),
                  }}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            <div style={content}>
              {activeTab && (
                <DeferredChild
                  surface={surface}
                  id={activeTab.child}
                  basePath={parentPath}
                />
              )}
            </div>
          </div>
        );
      };
    },
  }),
);
