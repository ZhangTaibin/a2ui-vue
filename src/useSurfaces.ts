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
  A2uiMessage,
  A2uiMessageListWrapper,
  Catalog,
  ComponentApi,
} from '@a2ui/web_core/v0_9';
import { MessageProcessor } from '@a2ui/web_core/v0_9';
import type { ShallowRef } from 'vue';
import { onScopeDispose, shallowRef, watch } from 'vue';

export const useSurfaces = <T extends ComponentApi>(
  basicCatalog: Catalog<T>,
  message: ShallowRef<A2uiMessage[] | A2uiMessageListWrapper>,
) => {
  let processedCount = 0;
  const processNewMessages = () => {
    const messages = Array.isArray(message.value)
      ? message.value
      : message.value.messages;
    if (messages.length > processedCount) {
      const newMessages = messages.slice(processedCount);

      processor.processMessages(newMessages);

      processedCount = messages.length;
    }
  };

  const processor = new MessageProcessor([basicCatalog]);
  processNewMessages();

  const surfaces = shallowRef(Array.from(processor.model.surfacesMap.values()));

  const updateSurfaces = () => {
    surfaces.value = Array.from(processor.model.surfacesMap.values());
  };

  const subs = [
    processor.onSurfaceCreated(updateSurfaces),
    processor.onSurfaceDeleted(updateSurfaces),
  ];

  watch(
    () => message.value,
    () => {
      processNewMessages();
    },
  );

  onScopeDispose(() => {
    subs.forEach((s) => {
      s.unsubscribe();
    });
  });

  return surfaces;
};
