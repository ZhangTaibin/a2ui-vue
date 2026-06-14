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

import type { ComponentApi, SurfaceModel } from '@a2ui/web_core/v0_9';
import type { Component, PropType } from 'vue';
import { defineComponent, h } from 'vue';
import { useA2uiNode } from './useA2uiNode';

export interface VueComponentImplementation extends ComponentApi {
  component: Component;
}

export const DeferredChild = defineComponent({
  name: 'DeferredChild',

  props: {
    surface: {
      type: Object as PropType<SurfaceModel<VueComponentImplementation>>,
      required: true,
    },
    id: {
      type: String,
      required: true,
    },
    basePath: {
      type: String,
      required: true,
    },
  },

  setup(props) {
    const {
      api,
      context,
      props: nodeProps,
      status,
      type,
    } = useA2uiNode(props.surface, props.id, props.basePath);

    return () => {
      if (status.value === 'loading') {
        return (
          <div style={{ color: 'gray', padding: '4px' }}>
            [Loading {props.id}...]
          </div>
        );
      }

      if (status.value === 'unknown') {
        return (
          <div style={{ color: 'red' }}>Unknown component: {type.value}</div>
        );
      }

      const Comp = api.value?.component;

      if (!Comp) {
        return null;
      }

      return h(Comp, {
        ...nodeProps.value,
        context: context.value,
      });
    };
  },
});

export const A2uiSurface = defineComponent({
  name: 'A2uiSurface',

  props: {
    surface: {
      type: Object as PropType<SurfaceModel<VueComponentImplementation>>,
      required: true,
    },
  },

  setup(props) {
    return () => (
      <DeferredChild surface={props.surface} id="root" basePath="/" />
    );
  },
});
