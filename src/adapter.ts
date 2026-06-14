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

import type {
  ComponentApi,
  ComponentContext,
  InferredComponentApiSchemaType,
  ResolveA2uiProps,
} from '@a2ui/web_core/v0_9';
import type { Component } from 'vue';
import type { VueComponentImplementation } from './A2uiSurface';

export type ResolveProps<Api extends ComponentApi> = ResolveA2uiProps<
  InferredComponentApiSchemaType<Api>
> & {
  context: ComponentContext;
};

export function createComponentImplementation<Api extends ComponentApi>(
  api: Api,
  RenderComponent: Component<ResolveProps<Api>>,
): VueComponentImplementation {
  return {
    ...api,
    component: RenderComponent,
  };
}
