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

import { VideoApi } from '@a2ui/web_core/v0_9/basic_catalog';
import type { CSSProperties } from 'vue';
import { defineComponent } from 'vue';
import type { ResolveProps } from '../../adapter';
import { createComponentImplementation } from '../../adapter';
import { getBaseLeafStyle, useBasicCatalogStyles } from '../utils';

export type VideoProps = ResolveProps<typeof VideoApi>;

export const Video = createComponentImplementation(
  VideoApi,
  defineComponent<VideoProps>({
    name: 'Video',
    inheritAttrs: false,
    props: {
      url: String,
    },
    setup(props) {
      useBasicCatalogStyles();

      const style: CSSProperties = {
        ...getBaseLeafStyle(),
        width: '100%',
        height: 'auto',
        borderRadius: 'var(--a2ui-video-border-radius, 0)',
      };

      return () => <video src={props.url} controls style={style} />;
    },
  }),
);
